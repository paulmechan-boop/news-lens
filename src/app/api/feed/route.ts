import { NextResponse } from 'next/server';

export const runtime = 'edge';

// Development mock cache to allow "npm run dev" to work without KV
let devCache: Record<string, string> = {};

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const section = searchParams.get('section') || 'world';
  const topic = searchParams.get('topic');

  try {
    // Determine the KV key based on section or topic
    const cacheKey = topic ? `feed:topic:${topic}` : `feed:section:${section}`;

    // Get the KV namespace
    const kv = process.env.NEWS_CACHE as any;

    if (!kv) {
        // Fallback for local development
        const data = devCache[cacheKey];
        if (data) {
            return new NextResponse(data, { headers: { 'Content-Type': 'application/json' } });
        }
        return NextResponse.json({ clusters: [], message: 'Development Mode: Run /api/refresh to fill this memory cache.' });
    }

    const cachedData = await kv.get(cacheKey);

    if (cachedData) {
      return new NextResponse(cachedData, {
        headers: {
          'Content-Type': 'application/json',
          'Cache-Control': 'public, max-age=60', // Add a slight browser cache
        },
      });
    }

    // If no cache, return empty for now. The cron job is responsible for populating it.
    return NextResponse.json({ clusters: [], message: 'Cache miss. Feed represents an initial or empty state.' });

  } catch (error) {
    console.error('Error serving feed:', error);
    return NextResponse.json({ error: 'Failed to fetch feed' }, { status: 500 });
  }
}
