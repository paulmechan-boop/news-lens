import { NextResponse } from 'next/server';
import { clusterArticles } from '@/lib/clustering';

export const runtime = 'edge';

// Shared with feed route for local dev
let devCache: Record<string, string> = {};

async function generateNeutralSummary(headlines: string[], geminiApiKey: string) {
  try {
    const prompt = `Write a single, factual, completely neutral one-sentence summary describing the core event these news headlines are reporting on. Do not use names or loaded language if opinions differ. Headlines: ${headlines.join(" | ")}`;
    
    // Updated to Gemini 3.1 Flash-Lite (Latest March 2026) 
    const model = "gemini-3.1-flash-lite"; 
    const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${geminiApiKey}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contents: [{ parts: [{ text: prompt }] }],
        generationConfig: { temperature: 0.1, maxOutputTokens: 60 }
      })
    });
    
    if (response.ok) {
      const data = await response.json();
      return data.candidates?.[0]?.content?.parts?.[0]?.text?.trim() || "Multiple outlets are reporting on this event.";
    }
  } catch (e) {
    console.error("Gemini API Error", e);
  }
  return "Multiple outlets are reporting on this event.";
}

export async function GET(request: Request) {
  const authHeader = request.headers.get('authorization');
  const expectedAuth = process.env.CRON_SECRET; 
  
  // if (expectedAuth && authHeader !== `Bearer ${expectedAuth}`) {
  //   return new NextResponse('Unauthorized', { status: 401 });
  // }

  const apiKey = process.env.NEWS_API_KEY || process.env.NEWSDATA_API_KEY;
  const geminiKey = process.env.GEMINI_API_KEY;

  if (!apiKey && !geminiKey) {
    return NextResponse.json({ error: 'Missing API keys' }, { status: 500 });
  }

  try {
    // 1. Fetch from multiple sources: NewsAPI.ai, NewsData.io, Al Jazeera, and GDELT
    const [res, alJazeeraRes, gdeltRes, newsDataRes] = await Promise.all([
      apiKey ? fetch(`https://newsapi.ai/api/v1/article/getArticles?query=%7B%22%24query%22%3A%7B%22%24and%22%3A%5B%7B%22conceptUri%22%3A%22http%3A%2F%2Fen.wikipedia.org%2Fwiki%2FWorld_news%22%7D%2C%7B%22lang%22%3A%22eng%22%7D%5D%7D%7D&resultType=articles&articlesSortBy=date&articlesCount=100&apiKey=${apiKey}`).catch(() => null) : null,
      apiKey ? fetch(`https://newsapi.ai/api/v1/article/getArticles?query=%7B%22%24query%22%3A%7B%22sourceUri%22%3A%22aljazeera.com%22%7D%7D&resultType=articles&articlesCount=20&apiKey=${apiKey}`).catch(() => null) : null,
      fetch(`https://api.gdeltproject.org/api/v2/doc/doc?query=(world%20news)%20sourcelang:eng&mode=artlist&maxrecords=50&format=json`).catch(() => null),
      apiKey ? fetch(`https://newsdata.io/api/1/news?apikey=${apiKey}&q=world&language=en`).catch(() => null) : null
    ]);
    
    // Mock for free-tier dev
    const mockRes = {
        articles: [
            { title: "Nations Sign Historic Climate Pact in Paris", url: "https://www.reuters.com/world/climate-summit", source: { title: "Reuters"}, dateTimePub: new Date().toISOString() },
            { title: "Global Summit Reaches Sweeping Agreements on Emissions", url: "https://www.cnn.com/world/climate-accord-reached", source: { title: "CNN"}, dateTimePub: new Date().toISOString() },
            { title: "Costly New Climate Regulations Signed at Global Summit", url: "https://www.foxnews.com/world/nations-sign-climate-pact", source: { title: "Fox News"}, dateTimePub: new Date().toISOString() },
            { title: "Climate Summit: Global South Demands Fairer Terms", url: "https://www.aljazeera.com/news/climate-justice", source: { title: "Al Jazeera"}, dateTimePub: new Date().toISOString() },
        ]
    }

    let rawResults = [];
    if (res && res.ok) {
        const data = await res.json();
        rawResults = data.articles?.results || [];
    }
    
    if (alJazeeraRes && alJazeeraRes.ok) {
        const data = await alJazeeraRes.json();
        rawResults = [...rawResults, ...(data.articles?.results || [])];
    }

    if (gdeltRes?.ok) {
        try {
            const gdeltData = await gdeltRes.json();
            const gdeltArticles = (gdeltData.articles || []).map((ga: any) => ({
                title: ga.title,
                url: ga.url,
                source: { title: ga.sourcecountry || 'Global Source' },
                dateTimePub: ga.seendate
            }));
            rawResults = [...rawResults, ...gdeltArticles];
        } catch (e) {
            console.warn("GDELT parse error", e);
        }
    }

    if (newsDataRes?.ok) {
        try {
            const ndData = await newsDataRes.json();
            const ndArticles = (ndData.results || []).map((na: any) => ({
                title: na.title,
                url: na.link,
                source: { title: na.source_id },
                dateTimePub: na.pubDate
            }));
            rawResults = [...rawResults, ...ndArticles];
        } catch (e) {
            console.warn("NewsData handle error", e);
        }
    }

    if (rawResults.length === 0) {
        rawResults = mockRes.articles;
    }

    const unclusteredArticles = rawResults.map((d: any) => ({
      title: d.title,
      url: d.url,
      sourceName: d.source?.title || 'Unknown Source',
      publishedAt: d.dateTimePub || d.publishedAt || String(new Date().toISOString())
    }));

    // Cluster the articles
    const feed = clusterArticles(unclusteredArticles);

    // Apply Gemini AI summaries to the clusters
    if (geminiKey) {
      for (const cluster of feed) {
        // Collect all headlines in this cluster
        const headlines = cluster.sources.map(s => s.name + ": " + cluster.canonicalTitle); // Note: Simple baseline, actual title from source would be better but we don't store it per-source in the cluster currently
        cluster.summary = await generateNeutralSummary(headlines, geminiKey);
      }
    }

    // Cache in KV
    const kv = process.env.NEWS_CACHE as any;
    const kvKey = 'feed:section:world';
    const kvData = JSON.stringify({ clusters: feed });

    if (kv) {
       await kv.put(kvKey, kvData, { expirationTtl: 3600 });
    } else {
       // Fallback for npm run dev
       devCache[kvKey] = kvData;
    }

    return NextResponse.json({ success: true, count: feed.length, clusters: feed });
  } catch (error) {
     console.error('Refresh Cron Error:', error);
     return NextResponse.json({ error: 'Failed' }, { status: 500 });
  }
}
