export default function TestPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-ink text-bone p-8">
      <div className="max-w-2xl">
        <h1 className="font-serif text-6xl mb-8">Test Page</h1>
        
        <div className="space-y-4 text-lg">
          <p>✅ Next.js is working</p>
          <p>✅ Tailwind CSS is working</p>
          <p>✅ Fonts are loading</p>
          <p>✅ This page does not use the database</p>
        </div>

        <div className="mt-8 p-4 bg-night border border-smoke">
          <h2 className="font-mono text-gold mb-4">What to check:</h2>
          <ol className="list-decimal list-inside space-y-2">
            <li>Visit <code className="text-gold">/api/debug</code> to see environment variables</li>
            <li>Visit <code className="text-gold">/api/health</code> to check database</li>
            <li>Add DATABASE_URL to Vercel if missing</li>
            <li>Redeploy after adding env vars</li>
          </ol>
        </div>

        <div className="mt-8">
          <a 
            href="/api/debug" 
            className="inline-block px-6 py-3 bg-gold text-ink font-mono text-sm uppercase tracking-wider hover:bg-bone transition-colors"
          >
            Check Debug Info
          </a>
        </div>
      </div>
    </div>
  );
}
