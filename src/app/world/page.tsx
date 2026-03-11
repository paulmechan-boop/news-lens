import NewsCard from '@/components/NewsCard';
import { StoryCluster } from '@/lib/clustering';

async function getStories() {
  try {
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000'}/api/feed?section=world`, {
      next: { revalidate: 60 }
    });
    if (!res.ok) return [];
    const data = await res.json();
    return data.clusters || [];
  } catch (e) {
    return [];
  }
}

export default async function WorldNews() {
  const clusters: StoryCluster[] = await getStories();

  return (
    <div className="space-y-8">
      <header className="mb-10 text-center space-y-4 pt-4">
         <h1 className="text-3xl font-bold tracking-tight text-white">
           World News
         </h1>
      </header>
      
      {clusters.length === 0 ? (
        <div className="text-center py-20 text-neutral-500">No stories available.</div>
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
