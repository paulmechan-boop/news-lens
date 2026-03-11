export default function SourcesPage() {
  return (
    <div className="max-w-3xl mx-auto space-y-8 bg-neutral-900 border border-neutral-800 rounded-2xl p-8 md:p-12 shadow-xl backdrop-blur-sm mt-10">
      <h1 className="text-3xl font-bold tracking-tight text-white mb-6">Source Protocol</h1>
      
      <div className="space-y-6 text-neutral-300">
        <p>
          We don't determine what is "true." Instead, we highlight the <strong>spread</strong> of coverage across the political spectrum. 
          By seeing how different outlets frame the identical event, you gain a clearer picture. We categorize sources into Left, Center, Right, and <strong>Global</strong> (Non-Western / Breaking).
        </p>

        <h2 className="text-xl font-semibold text-white mt-8 mb-4">How Bias is Rated</h2>
        <p>
          Our bias labels (Left, Center, Right) are seeded from public, third-party media bias tracking organizations such as AllSides and Ad Fontes Media. 
          The <strong>Global</strong> category includes non-Western outlets and specialized breaking news aggregators (e.g., Al Jazeera, SCMP, LiveUAMap) that provide critical alternative perspectives.
        </p>

        <h2 className="text-xl font-semibold text-white mt-8 mb-4">Current Transparent Mappings</h2>
        <p>
          Below are examples of how we currently map domains. This is fully transparent and updatable via our <code>sources.json</code> mapping repository.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6">
          <div className="bg-blue-900/20 border border-blue-900/50 p-4 rounded-lg">
             <h3 className="font-bold text-blue-400 mb-2 border-b border-blue-900/50 pb-2">Left</h3>
             <ul className="text-sm space-y-1 text-blue-200/80">
               <li>msnbc.com</li>
               <li>cnn.com</li>
               <li>nytimes.com</li>
               <li>vox.com</li>
             </ul>
          </div>
          <div className="bg-purple-900/20 border border-purple-900/50 p-4 rounded-lg">
             <h3 className="font-bold text-purple-400 mb-2 border-b border-purple-900/50 pb-2">Center</h3>
             <ul className="text-sm space-y-1 text-purple-200/80">
               <li>apnews.com</li>
               <li>reuters.com</li>
               <li>bbc.com</li>
               <li>wsj.com</li>
             </ul>
          </div>
          <div className="bg-red-900/20 border border-red-900/50 p-4 rounded-lg">
             <h3 className="font-bold text-red-400 mb-2 border-b border-red-900/50 pb-2">Right</h3>
             <ul className="text-sm space-y-1 text-red-200/80">
               <li>foxnews.com</li>
               <li>nypost.com</li>
               <li>dailywire.com</li>
               <li>newsmax.com</li>
             </ul>
          </div>
          <div className="bg-teal-900/20 border border-teal-900/50 p-4 rounded-lg">
             <h3 className="font-bold text-teal-400 mb-2 border-b border-teal-900/50 pb-2">Global</h3>
             <ul className="text-sm space-y-1 text-teal-200/80">
               <li>aljazeera.com</li>
               <li>liveuamap.com</li>
               <li>scmp.com</li>
               <li>reuters.com (intl)</li>
             </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
