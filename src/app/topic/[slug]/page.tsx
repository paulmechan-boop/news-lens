import NewsCard from '@/components/NewsCard';
import { StoryCluster } from '@/lib/clustering';

export const runtime = 'edge';

async function getStories(topic: string) {
  try {
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000'}/api/feed?topic=${topic}`, {
      next: { revalidate: 60 } // Revalidate every minute
    });
    if (!res.ok) return [];
    const data = await res.json();
    return data.clusters || [];
  } catch (e) {
    return [];
  }
}

export default async function TopicPage({ params }: { params: Promise<{ slug: string }> }) {
  const resolvedParams = await params;
  const slug = resolvedParams.slug;
  const clusters: StoryCluster[] = await getStories(slug);

  return (
    <div className="space-y-8">
      <header className="mb-10 text-center space-y-4 pt-4">
         <h1 className="text-3xl font-bold tracking-tight text-purple-300 capitalize">
           Investigation: {slug}
         </h1>
         <p className="text-neutral-400">Tracking long-running narratives and keyword packs across different outlets.</p>
      </header>
      
      {clusters.length === 0 ? (
        <div className="text-center py-20 text-neutral-500">
           No stories available for {slug}.
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {clusters.map(cluster => (
             <NewsCard key={cluster.id} cluster={cluster} />
          ))}
        </div>
      )}
    </div>
  );
}
