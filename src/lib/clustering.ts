import { getBias } from './biasMap';

export interface Article {
  title: string;
  url: string;
  sourceName: string;
  publishedAt: string;
}

export type Bias = 'left' | 'center' | 'right' | 'global' | 'unknown';

export interface ClusterSource {
  name: string;
  url: string;
  bias: Bias;
}

export interface StoryCluster {
  id: string;
  canonicalTitle: string;
  summary: string;
  sources: ClusterSource[];
  biasBuckets: Record<Bias, number>;
  publishedMin: string;
  publishedMax: string;
  topicTags: string[];
}

// Simple Jaccard similarity for headlines
function textSimilarity(a: string, b: string): number {
  const setA = new Set(a.toLowerCase().split(/\W+/));
  const setB = new Set(b.toLowerCase().split(/\W+/));
  
  const intersection = new Set([...setA].filter(x => setB.has(x)));
  const union = new Set([...setA, ...setB]);
  
  return intersection.size / union.size;
}

const SIMILARITY_THRESHOLD = 0.35; // Lower threshold as headlines differ

export function clusterArticles(articles: Article[]): StoryCluster[] {
  const clusters: StoryCluster[] = [];

  for (const article of articles) {
    let matchedCluster = clusters.find(c => textSimilarity(c.canonicalTitle, article.title) > SIMILARITY_THRESHOLD);

    const sourceBias = getBias(article.url);

    if (matchedCluster) {
      if (!matchedCluster.sources.some(s => s.url === article.url)) {
        matchedCluster.sources.push({
          name: article.sourceName,
          url: article.url,
          bias: sourceBias
        });
        
        matchedCluster.biasBuckets[sourceBias] = (matchedCluster.biasBuckets[sourceBias] || 0) + 1;
        
        // Update time ranges
        if (new Date(article.publishedAt) < new Date(matchedCluster.publishedMin)) {
          matchedCluster.publishedMin = article.publishedAt;
        }
        if (new Date(article.publishedAt) > new Date(matchedCluster.publishedMax)) {
          matchedCluster.publishedMax = article.publishedAt;
        }
      }
    } else {
      clusters.push({
        id: Math.random().toString(36).substring(2, 9),
        canonicalTitle: article.title,
        summary: "Multiple outlets are reporting on this event.", // Placeholder for AI summary if added later
        sources: [{
          name: article.sourceName,
          url: article.url,
          bias: sourceBias
        }],
        biasBuckets: {
          left: sourceBias === 'left' ? 1 : 0,
          center: sourceBias === 'center' ? 1 : 0,
          right: sourceBias === 'right' ? 1 : 0,
          global: sourceBias === 'global' ? 1 : 0,
          unknown: sourceBias === 'unknown' ? 1 : 0,
        },
        publishedMin: article.publishedAt,
        publishedMax: article.publishedAt,
        topicTags: []
      });
    }
  }

  // Sort clusters by outlet diversity, then total sources, then recency
  return clusters.sort((a, b) => {
    const diversityA = Object.values(a.biasBuckets).filter(v => v > 0).length;
    const diversityB = Object.values(b.biasBuckets).filter(v => v > 0).length;
    
    if (diversityA !== diversityB) return diversityB - diversityA;
    if (a.sources.length !== b.sources.length) return b.sources.length - a.sources.length;
    
    return new Date(b.publishedMax).getTime() - new Date(a.publishedMax).getTime();
  });
}
