import Link from "next/link";

export default function DocsPage() {
  return (
    <div className="min-h-screen">
      <header className="border-b border-zinc-800 bg-[#0a0a0f]/90 backdrop-blur sticky top-0 z-50">
        <div className="max-w-3xl mx-auto px-4 h-14 flex items-center justify-between">
          <Link href="/" className="font-semibold tracking-tight">
            <span className="text-blue-400">LEAI</span> SITE
          </Link>
          <Link href="/start#sign_up" className="text-sm text-blue-400 hover:underline">
            Get Started
          </Link>
        </div>
      </header>

      <main className="max-w-3xl mx-auto px-4 py-12 prose prose-invert prose-sm">
        <h1 className="text-3xl font-bold mb-2">Documentation</h1>
        <p className="text-zinc-400 mb-10">LEAI SITE API &mdash; LEXUS AI 1.0</p>

        <section className="mb-10">
          <h2 className="text-xl font-semibold mb-3">Authentication</h2>
          <p className="text-zinc-400 mb-3">
            All API requests require a Bearer token (your LEAI API key):
          </p>
          <pre className="bg-[#12121a] border border-zinc-800 rounded-lg p-4 text-sm overflow-x-auto">
Authorization: Bearer leai_xxxxxxxx...
          </pre>
          <p className="text-zinc-400 mt-3 text-sm">
            Create keys in the <Link href="/dashboard#apikeys" className="text-blue-400">dashboard</Link>.
          </p>
        </section>

        <section className="mb-10">
          <h2 className="text-xl font-semibold mb-3">Chat Completions</h2>
          <p className="text-zinc-400 mb-2">
            <code className="text-blue-300">POST /api/v1/chat/completions</code>
          </p>
          <p className="text-zinc-400 mb-3">OpenAI-compatible format. Only model available:</p>
          <ul className="text-zinc-400 list-disc pl-5 mb-4">
            <li><code className="text-blue-300">lexus-ai-1.0</code></li>
          </ul>

          <h3 className="font-medium mb-2">Example</h3>
          <pre className="bg-[#12121a] border border-zinc-800 rounded-lg p-4 text-xs sm:text-sm overflow-x-auto whitespace-pre-wrap">
{`curl https://leai-site.vercel.app/api/v1/chat/completions \\
  -H "Content-Type: application/json" \\
  -H "Authorization: Bearer YOUR_API_KEY" \\
  -d '{
    "model": "lexus-ai-1.0",
    "messages": [
      {"role": "user", "content": "Hello LEXUS AI!"}
    ],
    "temperature": 0.7,
    "max_tokens": 1024
  }'`}
          </pre>
        </section>

        <section className="mb-10">
          <h2 className="text-xl font-semibold mb-3">List Models</h2>
          <p className="text-zinc-400 mb-2">
            <code className="text-blue-300">GET /api/v1/chat/completions</code>
          </p>
          <p className="text-zinc-400 text-sm">Returns the available model list.</p>
        </section>

        <section>
          <h2 className="text-xl font-semibold mb-3">Errors</h2>
          <p className="text-zinc-400 text-sm">
            Errors follow a simple structure: <code>{`{ "error": { "message": "...", "type": "..." } }`}</code>
          </p>
        </section>
      </main>
    </div>
  );
}
