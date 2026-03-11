export default function MethodologyPage() {
  return (
    <div className="max-w-3xl mx-auto space-y-8 bg-neutral-900 border border-neutral-800 rounded-2xl p-8 md:p-12 shadow-xl backdrop-blur-sm mt-10">
      <h1 className="text-3xl font-bold tracking-tight text-white mb-6">Methodology</h1>
      
      <div className="space-y-6 text-neutral-300">
        <p>
          The News Lens is built to be a fast, disagreement-aware news reader for small communities. 
          Here is how we aggregate and present the news to minimize the risk of single-source propaganda.
        </p>

        <h2 className="text-xl font-semibold text-white mt-8 mb-4">1. Data Ingestion</h2>
        <p>
          We pull articles every 30 minutes from established broad-coverage APIs like The News API and GDELT. 
          We prioritize top stories to filter out unverified niche blogs, focusing only on widely reported events.
        </p>

        <h2 className="text-xl font-semibold text-white mt-8 mb-4">2. Clustering & Normalization</h2>
        <p>
          Our backend uses text similarity thresholds (Jaccard similarity) to determine if multiple outlets are reporting on the exact same event. 
          When a match occurs, we bundle those articles into a "Cluster".
        </p>

        <h2 className="text-xl font-semibold text-white mt-8 mb-4">3. Bias Mapping & Spread Analysis</h2>
        <p>
          Once clustered, we map the domains against our transparent source protocol. We then compute the "Spread." 
          If a story only has "Left" or only has "Right" sources, it represents a blindspot. We try to rank stories that have broad coverage across the spectrum higher.
        </p>

        <h2 className="text-xl font-semibold text-white mt-8 mb-4">4. AI Summarization</h2>
        <p>
          We use Google's free Gemini API purely to write a neutral, one-sentence summary based <em>only</em> on the incoming headlines. 
          The AI does not determine truth; it only provides a readable entry-point so you can decide which raw links to explore.
        </p>
      </div>
    </div>
  );
}
