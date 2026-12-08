import Link from "next/link";

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col">
      {/* Nav */}
      <header className="border-b border-zinc-800/80 bg-[#0a0a0f]/90 backdrop-blur sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-4 h-14 flex items-center justify-between">
          <Link href="/" className="font-semibold tracking-tight text-lg">
            <span className="text-blue-400">LEAI</span> SITE
          </Link>
          <nav className="flex items-center gap-3 text-sm">
            <Link href="/docs" className="text-zinc-400 hover:text-white transition">
              Docs
            </Link>
            <Link
              href="/start#sign_in"
              className="text-zinc-300 hover:text-white transition px-3 py-1.5 rounded-md"
            >
              Sign In
            </Link>
            <Link
              href="/start#sign_up"
              className="bg-blue-600 hover:bg-blue-500 text-white px-3.5 py-1.5 rounded-md font-medium transition"
            >
              Get Started
            </Link>
          </nav>
        </div>
      </header>

      {/* Hero */}
      <main className="flex-1">
        <section className="max-w-6xl mx-auto px-4 pt-20 pb-16 text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-300 text-xs mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-blue-400 animate-pulse" />
            LEXUS AI 1.0 is live
          </div>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight mb-5">
            Build with <span className="text-blue-400">LEXUS AI 1.0</span>
          </h1>
          <p className="text-zinc-400 text-lg max-w-2xl mx-auto mb-8">
            LEAI SITE is an AI platform providing a single, focused model — LEXUS AI 1.0 —
            through a clean OpenAI-compatible API. Simple keys, clear usage, real responses.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <Link
              href="/start#sign_up"
              className="bg-blue-600 hover:bg-blue-500 text-white px-6 py-2.5 rounded-lg font-medium transition"
            >
              Create Account
            </Link>
            <Link
              href="/docs"
              className="border border-zinc-700 hover:border-zinc-500 text-zinc-200 px-6 py-2.5 rounded-lg font-medium transition"
            >
              View Documentation
            </Link>
          </div>
        </section>

        {/* Features */}
        <section className="max-w-6xl mx-auto px-4 py-16">
          <h2 className="text-2xl font-semibold text-center mb-10">Platform Features</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {[
              {
                title: "LEXUS AI 1.0",
                desc: "One focused conversational model with clear identity and OpenAI-compatible access.",
              },
              {
                title: "API Keys",
                desc: "Generate, list, and revoke keys from the dashboard. Authenticate every request securely.",
              },
              {
                title: "Usage Tracking",
                desc: "See request counts and token usage tied to your account and keys.",
              },
              {
                title: "Dashboard",
                desc: "Account info, model status, playground, and key management in one place.",
              },
              {
                title: "OpenAI Compatible",
                desc: "Use the same request format you already know. Point your tools at LEAI SITE.",
              },
              {
                title: "Secure Auth",
                desc: "Hashed passwords, HTTP-only session cookies, and proper API key hashing.",
              },
            ].map((f) => (
              <div
                key={f.title}
                className="rounded-xl border border-zinc-800 bg-[#12121a] p-5 hover:border-zinc-700 transition"
              >
                <h3 className="font-medium text-white mb-2">{f.title}</h3>
                <p className="text-sm text-zinc-400 leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* API intro */}
        <section className="max-w-6xl mx-auto px-4 py-12">
          <div className="rounded-2xl border border-zinc-800 bg-[#12121a] p-6 sm:p-8">
            <h2 className="text-xl font-semibold mb-3">Quick API Example</h2>
            <p className="text-zinc-400 text-sm mb-4">
              POST /api/v1/chat/completions · Model: <code className="text-blue-300">lexus-ai-1.0</code>
            </p>
            <pre className="bg-black/50 rounded-lg p-4 text-xs sm:text-sm overflow-x-auto text-zinc-300">
{`curl https://leai-site.vercel.app/api/v1/chat/completions \\
  -H "Content-Type: application/json" \\
  -H "Authorization: Bearer YOUR_API_KEY" \\
  -d '{
    "model": "lexus-ai-1.0",
    "messages": [{"role": "user", "content": "Hello LEXUS AI!"}]
  }'`}
            </pre>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-zinc-800 mt-auto">
        <div className="max-w-6xl mx-auto px-4 py-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-sm text-zinc-500">
          <div>
            <span className="text-blue-400 font-medium">LEAI</span> SITE · LEXUS AI 1.0
          </div>
          <div className="flex gap-5">
            <Link href="/docs" className="hover:text-zinc-300">Docs</Link>
            <Link href="/start#sign_in" className="hover:text-zinc-300">Sign In</Link>
            <a href="https://github.com/leccgamesandapps-art/LEAI-SITE" target="_blank" rel="noreferrer" className="hover:text-zinc-300">
              GitHub
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
