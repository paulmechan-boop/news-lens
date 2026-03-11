import NewsCard from '@/components/NewsCard';
import { StoryCluster } from '@/lib/clustering';

async function getTopStories() {
  // Read from our KV edge API (or absolute URL if needed, but since it's the same origin we can construct it if server components,
  // or just bypass and read KV directly if we want, but calling the route is simpler for now, except fetch in Next.js Server Components needs absolute URL).
  
  // For static generation in Cloudflare Pages we'll fetch from the deployed API
  // In dev, we can fallback to empty array or mock if the API isn't fully up yet.
  try {
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000'}/api/feed?section=world`, {
      next: { revalidate: 60 } // Revalidate every minute
    });
    if (!res.ok) return [];
    const data = await res.json();
    return data.clusters || [];
  } catch (e) {
    return [];
  }
}

export default async function Home() {
  const clusters: StoryCluster[] = await getTopStories();

  return (
    <div className="space-y-8">
      <header className="mb-10 text-center space-y-4 pt-10">
         <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight bg-gradient-to-r from-neutral-100 to-neutral-500 bg-clip-text text-transparent">
           Top Stories
         </h1>
         <p className="text-neutral-400 max-w-2xl mx-auto text-lg">
           See how the world's narratives differ. Compare reporting across the political spectrum.
         </p>
      </header>

      {clusters.length === 0 ? (
        <div className="text-center py-20 text-neutral-500">
           <p>No stories available (Cache might be building...).</p>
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
