import Link from "next/link";

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col">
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
              Create Own AI
            </Link>
          </nav>
        </div>
      </header>

      <main className="flex-1">
        {/* Hero */}
        <section className="max-w-6xl mx-auto px-4 pt-16 pb-14 text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-300 text-xs mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-blue-400 animate-pulse" />
            Create your own AI — LEXUS AI 1.0
          </div>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight mb-5">
            Create <span className="text-blue-400">Own AI</span>
          </h1>
          <p className="text-zinc-400 text-lg max-w-2xl mx-auto mb-3">
            LEAI SITE lets you run <strong className="text-zinc-200">LEXUS AI 1.0</strong> —
            your model identity, your API keys, your playground.
          </p>
          <p className="text-zinc-500 text-sm max-w-xl mx-auto mb-8">
            Not a copy of ChatGPT or Grok. One focused model you control through LEAI:
            name, personality, keys, and usage — on an OpenAI-compatible API.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <Link
              href="/start#sign_up"
              className="bg-blue-600 hover:bg-blue-500 text-white px-6 py-2.5 rounded-lg font-medium transition"
            >
              Create Own AI Account
            </Link>
            <Link
              href="/docs"
              className="border border-zinc-700 hover:border-zinc-500 text-zinc-200 px-6 py-2.5 rounded-lg font-medium transition"
            >
              API Docs
            </Link>
          </div>
        </section>

        {/* How it works */}
        <section className="max-w-6xl mx-auto px-4 py-12">
          <h2 className="text-2xl font-semibold text-center mb-8">How Create Own AI works</h2>
          <div className="grid sm:grid-cols-3 gap-5">
            {[
              {
                step: "1",
                title: "Create account",
                desc: "Sign up on LEAI SITE. Your account owns keys, usage, and access to LEXUS AI 1.0.",
              },
              {
                step: "2",
                title: "Get API keys",
                desc: "Generate keys in the dashboard. Use them in apps, scripts, or the playground.",
              },
              {
                step: "3",
                title: "Call LEXUS AI 1.0",
                desc: "Send chat requests to model id lexus-ai-1.0. Responses use your LEXUS identity.",
              },
            ].map((s) => (
              <div
                key={s.step}
                className="rounded-xl border border-zinc-800 bg-[#12121a] p-5 text-left"
              >
                <div className="w-8 h-8 rounded-full bg-blue-600/20 text-blue-300 flex items-center justify-center text-sm font-semibold mb-3">
                  {s.step}
                </div>
                <h3 className="font-medium text-white mb-2">{s.title}</h3>
                <p className="text-sm text-zinc-400 leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* LEXUS card */}
        <section className="max-w-6xl mx-auto px-4 py-8">
          <div className="rounded-2xl border border-blue-500/20 bg-gradient-to-b from-blue-500/5 to-[#12121a] p-6 sm:p-8">
            <p className="text-xs text-blue-400 font-medium mb-2">YOUR MODEL</p>
            <h2 className="text-2xl font-semibold mb-2">LEXUS AI 1.0</h2>
            <p className="text-zinc-400 text-sm mb-4 max-w-2xl">
              Model ID: <code className="text-blue-300">lexus-ai-1.0</code>
              <br />
              Custom system identity on LEAI SITE. You customize how it presents itself,
              who can call it (your keys), and you can later point it at your own weights
              or fine-tuned backend — same API.
            </p>
            <ul className="text-sm text-zinc-400 space-y-1 mb-6">
              <li>• Own name and personality (not rebranded ChatGPT/Grok)</li>
              <li>• Your API keys and usage dashboard</li>
              <li>• OpenAI-compatible endpoint</li>
              <li>• Ready for self-hosted or free open-weight backends</li>
            </ul>
            <Link
              href="/start#sign_up"
              className="inline-block bg-blue-600 hover:bg-blue-500 text-white px-5 py-2 rounded-lg text-sm font-medium transition"
            >
              Start Create Own AI
            </Link>
          </div>
        </section>

        {/* Features */}
        <section className="max-w-6xl mx-auto px-4 py-14">
          <h2 className="text-2xl font-semibold text-center mb-10">Platform</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {[
              {
                title: "Create Own AI",
                desc: "LEXUS AI 1.0 is your model product on LEAI — identity, keys, and access under your control.",
              },
              {
                title: "API Keys",
                desc: "Create, list, and revoke keys. Every request is tied to your account.",
              },
              {
                title: "Playground",
                desc: "Test LEXUS AI 1.0 in the dashboard before integrating into your apps.",
              },
              {
                title: "OpenAI Compatible",
                desc: "Same chat completions format. Point existing tools at LEAI SITE.",
              },
              {
                title: "Custom backend ready",
                desc: "Connect Ollama, vLLM, or free open-weight APIs. Swap the brain; keep the name.",
              },
              {
                title: "Secure by default",
                desc: "Hashed passwords, HTTP-only sessions, hashed API keys.",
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

        {/* API */}
        <section className="max-w-6xl mx-auto px-4 py-10 pb-16">
          <div className="rounded-2xl border border-zinc-800 bg-[#12121a] p-6 sm:p-8">
            <h2 className="text-xl font-semibold mb-3">Call your AI</h2>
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

      <footer className="border-t border-zinc-800 mt-auto">
        <div className="max-w-6xl mx-auto px-4 py-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-sm text-zinc-500">
          <div>
            <span className="text-blue-400 font-medium">LEAI</span> SITE · Create Own AI · LEXUS AI 1.0
          </div>
          <div className="flex gap-5">
            <Link href="/docs" className="hover:text-zinc-300">Docs</Link>
            <Link href="/start#sign_in" className="hover:text-zinc-300">Sign In</Link>
            <a
              href="https://github.com/leccgamesandapps-art/LEAI-SITE"
              target="_blank"
              rel="noreferrer"
              className="hover:text-zinc-300"
            >
              GitHub
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
