import { StoryCluster } from '@/lib/clustering';

export default function NewsCard({ cluster }: { cluster: StoryCluster }) {
  return (
    <div className="bg-neutral-900 border border-neutral-800 rounded-2xl p-6 shadow-xl backdrop-blur-sm transition-all hover:border-neutral-700">
      
      {/* Top Header */}
      <div className="flex justify-between items-start mb-4">
        <h2 className="text-xl font-semibold text-neutral-100 leading-tight">
          {cluster.canonicalTitle}
        </h2>
        <span className="text-xs text-neutral-400 font-mono tracking-wider ml-4 shrink-0 mt-1">
          {new Date(cluster.publishedMax).toLocaleDateString()}
        </span>
      </div>

      <p className="text-sm text-neutral-400 mb-6 line-clamp-2">
        {cluster.summary}
      </p>

      {/* Bias Spread */}
      <div className="flex gap-2 mb-6">
        {Object.entries(cluster.biasBuckets).map(([bias, count]) => {
          if (count === 0) return null;
          
          let bgColor = "bg-neutral-800 text-neutral-300";
          if (bias === 'left') bgColor = "bg-blue-900/40 text-blue-300 border border-blue-800/50";
          if (bias === 'center') bgColor = "bg-purple-900/40 text-purple-300 border border-purple-800/50";
          if (bias === 'right') bgColor = "bg-red-900/40 text-red-300 border border-red-800/50";
          if (bias === 'global') bgColor = "bg-teal-900/40 text-teal-300 border border-teal-800/50";

          return (
            <span key={bias} className={`text-xs px-2.5 py-1 rounded-full font-medium ${bgColor} capitalize`}>
              {count} {bias}
            </span>
          );
        })}
      </div>

      <div className="h-px bg-neutral-800 mb-4" />

      {/* Raw Links */}
      <div>
        <h3 className="text-xs font-semibold text-neutral-500 uppercase tracking-wider mb-3">
          Read Originals
        </h3>
        <div className="flex flex-col gap-2">
          {cluster.sources.map((source, idx) => {
            
            // simple visual indicator for the link dot
            let dotColor = "bg-neutral-600";
            if (source.bias === 'left') dotColor = "bg-blue-500";
            if (source.bias === 'center') dotColor = "bg-purple-500";
            if (source.bias === 'right') dotColor = "bg-red-500";
            if (source.bias === 'global') dotColor = "bg-teal-500";

            return (
              <a 
                key={idx} 
                href={source.url} 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-sm text-neutral-300 hover:text-white group transition-colors"
                title={`${source.name} (${source.bias})`}
              >
                <span className={`w-1.5 h-1.5 rounded-full ${dotColor}`} />
                <span className="truncate">{source.name}</span>
                <span className="opacity-0 group-hover:opacity-100 transition-opacity ml-auto text-neutral-500">
                  ↗
                </span>
              </a>
            );
          })}
        </div>
      </div>
    </div>
  );
}
