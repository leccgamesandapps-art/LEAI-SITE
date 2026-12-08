"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

type Tab = "home" | "models" | "apikeys" | "playground";

interface UserInfo {
  id: string;
  username: string;
  email: string;
  createdAt: string;
}

interface Stats {
  totalRequests: number;
  activeKeys: number;
}

interface ApiKeyItem {
  id: string;
  name: string;
  keyPrefix: string;
  status: string;
  createdAt: string;
  lastUsedAt: string | null;
}

interface ChatMsg {
  role: "user" | "assistant";
  content: string;
}

export default function DashboardPage() {
  const router = useRouter();
  const [tab, setTab] = useState<Tab>("home");
  const [user, setUser] = useState<UserInfo | null>(null);
  const [stats, setStats] = useState<Stats | null>(null);
  const [keys, setKeys] = useState<ApiKeyItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [newKeySecret, setNewKeySecret] = useState<string | null>(null);
  const [keyName, setKeyName] = useState("Default");
  const [creating, setCreating] = useState(false);
  const [error, setError] = useState("");

  // Playground state
  const [playKey, setPlayKey] = useState("");
  const [playInput, setPlayInput] = useState("");
  const [playMessages, setPlayMessages] = useState<ChatMsg[]>([]);
  const [playLoading, setPlayLoading] = useState(false);
  const [playError, setPlayError] = useState("");

  useEffect(() => {
    const hash = window.location.hash.replace("#", "") as Tab;
    if (hash === "models" || hash === "apikeys" || hash === "home" || hash === "playground") {
      setTab(hash);
    }
  }, []);

  useEffect(() => {
    async function load() {
      try {
        const res = await fetch("/api/auth/me");
        if (res.status === 401) {
          router.push("/start#sign_in");
          return;
        }
        const data = await res.json();
        setUser(data.user);
        setStats(data.stats);

        const keysRes = await fetch("/api/keys");
        if (keysRes.ok) {
          const keysData = await keysRes.json();
          setKeys(keysData.keys || []);
        }
      } catch {
        setError("Failed to load account");
      } finally {
        setLoading(false);
      }
    }
    load();
  }, [router]);

  function switchTab(t: Tab) {
    setTab(t);
    window.location.hash = t;
  }

  async function handleSignOut() {
    await fetch("/api/auth/signout", { method: "POST" });
    router.push("/");
  }

  async function createKey() {
    setCreating(true);
    setError("");
    setNewKeySecret(null);
    try {
      const res = await fetch("/api/keys", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: keyName || "Default" }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Failed to create key");
        return;
      }
      setNewKeySecret(data.key.secret);
      setKeys((prev) => [
        {
          id: data.key.id,
          name: data.key.name,
          keyPrefix: data.key.keyPrefix,
          status: data.key.status,
          createdAt: data.key.createdAt,
          lastUsedAt: null,
        },
        ...prev,
      ]);
      if (stats) setStats({ ...stats, activeKeys: stats.activeKeys + 1 });
    } catch {
      setError("Network error");
    } finally {
      setCreating(false);
    }
  }

  async function revokeKey(id: string) {
    if (!confirm("Revoke this API key? This cannot be undone.")) return;
    const res = await fetch(`/api/keys/${id}`, { method: "DELETE" });
    if (res.ok) {
      setKeys((prev) =>
        prev.map((k) => (k.id === id ? { ...k, status: "revoked" } : k))
      );
      if (stats) setStats({ ...stats, activeKeys: Math.max(0, stats.activeKeys - 1) });
    }
  }

  async function sendPlayground() {
    if (!playInput.trim() || !playKey.trim()) {
      setPlayError("Enter an API key and a message");
      return;
    }
    setPlayError("");
    setPlayLoading(true);
    const userMsg: ChatMsg = { role: "user", content: playInput.trim() };
    const nextMessages = [...playMessages, userMsg];
    setPlayMessages(nextMessages);
    setPlayInput("");

    try {
      const res = await fetch("/api/v1/chat/completions", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${playKey.trim()}`,
        },
        body: JSON.stringify({
          model: "lexus-ai-1.0",
          messages: nextMessages.map((m) => ({ role: m.role, content: m.content })),
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setPlayError(data?.error?.message || data?.error || "Request failed");
        setPlayLoading(false);
        return;
      }
      const content = data?.choices?.[0]?.message?.content || "(empty response)";
      setPlayMessages((prev) => [...prev, { role: "assistant", content }]);
    } catch {
      setPlayError("Network error");
    } finally {
      setPlayLoading(false);
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center text-zinc-400">
        Loading dashboard...
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col">
      <header className="border-b border-zinc-800 bg-[#0a0a0f]/90 backdrop-blur sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-4 h-14 flex items-center justify-between">
          <Link href="/" className="font-semibold tracking-tight">
            <span className="text-blue-400">LEAI</span> SITE
          </Link>
          <div className="flex items-center gap-4 text-sm">
            <span className="text-zinc-400 hidden sm:inline">{user?.username}</span>
            <button
              onClick={handleSignOut}
              className="text-zinc-400 hover:text-white transition"
            >
              Sign out
            </button>
          </div>
        </div>
      </header>

      <div className="max-w-6xl mx-auto w-full px-4 py-8 flex flex-col md:flex-row gap-8">
        <aside className="md:w-48 shrink-0">
          <nav className="flex md:flex-col gap-1">
            {([
              ["home", "Home"],
              ["models", "Models"],
              ["apikeys", "API Keys"],
              ["playground", "Playground"],
            ] as const).map(([id, label]) => (
              <button
                key={id}
                onClick={() => switchTab(id)}
                className={`text-left px-3 py-2 rounded-lg text-sm transition ${
                  tab === id
                    ? "bg-blue-600/20 text-blue-300"
                    : "text-zinc-400 hover:text-white hover:bg-zinc-800/50"
                }`}
              >
                {label}
              </button>
            ))}
          </nav>
        </aside>

        <main className="flex-1 min-w-0">
          {error && (
            <p className="mb-4 text-sm text-red-400 bg-red-500/10 border border-red-500/20 rounded-lg px-3 py-2">
              {error}
            </p>
          )}

          {tab === "home" && (
            <div className="space-y-6">
              <div>
                <h1 className="text-2xl font-semibold">Welcome, {user?.username}</h1>
                <p className="text-zinc-400 text-sm mt-1">{user?.email}</p>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div className="rounded-xl border border-zinc-800 bg-[#12121a] p-5">
                  <p className="text-xs text-zinc-500 mb-1">Total API Requests</p>
                  <p className="text-3xl font-semibold">{stats?.totalRequests ?? 0}</p>
                </div>
                <div className="rounded-xl border border-zinc-800 bg-[#12121a] p-5">
                  <p className="text-xs text-zinc-500 mb-1">Active API Keys</p>
                  <p className="text-3xl font-semibold">{stats?.activeKeys ?? 0}</p>
                </div>
              </div>

              <div className="rounded-xl border border-zinc-800 bg-[#12121a] p-5">
                <h2 className="font-medium mb-2">Available Model</h2>
                <p className="text-blue-300 font-medium">LEXUS AI 1.0</p>
                <p className="text-sm text-zinc-400 mt-1">Model ID: lexus-ai-1.0</p>
                <button
                  onClick={() => switchTab("models")}
                  className="mt-3 text-sm text-blue-400 hover:underline"
                >
                  View model details →
                </button>
              </div>

              <div className="flex flex-wrap gap-3">
                <button
                  onClick={() => switchTab("apikeys")}
                  className="bg-blue-600 hover:bg-blue-500 text-white px-4 py-2 rounded-lg text-sm font-medium transition"
                >
                  Manage API Keys
                </button>
                <button
                  onClick={() => switchTab("playground")}
                  className="border border-zinc-700 hover:border-zinc-500 px-4 py-2 rounded-lg text-sm transition"
                >
                  Open Playground
                </button>
                <Link
                  href="/docs"
                  className="border border-zinc-700 hover:border-zinc-500 px-4 py-2 rounded-lg text-sm transition"
                >
                  Documentation
                </Link>
              </div>
            </div>
          )}

          {tab === "models" && (
            <div className="space-y-6">
              <h1 className="text-2xl font-semibold">Models</h1>
              <div className="rounded-xl border border-zinc-800 bg-[#12121a] p-6">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h2 className="text-lg font-medium text-blue-300">LEXUS AI 1.0</h2>
                    <p className="text-sm text-zinc-400 mt-1">Model ID: <code className="text-zinc-300">lexus-ai-1.0</code></p>
                  </div>
                  <span className="text-xs px-2 py-1 rounded-full bg-emerald-500/15 text-emerald-400 border border-emerald-500/20">
                    Available
                  </span>
                </div>
                <p className="text-sm text-zinc-400 mt-4 leading-relaxed">
                  LEXUS AI 1.0 is the flagship conversational model of LEAI SITE.
                  It supports multi-turn chat, configurable temperature and max tokens,
                  and is accessed exclusively through the LEAI OpenAI-compatible API.
                </p>
                <ul className="mt-4 text-sm text-zinc-400 space-y-1">
                  <li>• Text generation & conversational responses</li>
                  <li>• Context-aware multi-turn chat</li>
                  <li>• OpenAI-compatible request/response format</li>
                </ul>
                <p className="mt-4 text-xs text-zinc-500">
                  Note: Full independent inference requires an upstream provider key or a dedicated model server.
                  Set UPSTREAM_API_KEY in Vercel environment variables.
                </p>
              </div>
            </div>
          )}

          {tab === "apikeys" && (
            <div className="space-y-6">
              <h1 className="text-2xl font-semibold">API Keys</h1>

              <div className="rounded-xl border border-zinc-800 bg-[#12121a] p-5 space-y-3">
                <h2 className="font-medium">Create new key</h2>
                <div className="flex flex-col sm:flex-row gap-2">
                  <input
                    type="text"
                    value={keyName}
                    onChange={(e) => setKeyName(e.target.value)}
                    placeholder="Key name"
                    className="flex-1 rounded-lg bg-black/40 border border-zinc-700 px-3 py-2 text-sm focus:outline-none focus:border-blue-500"
                  />
                  <button
                    onClick={createKey}
                    disabled={creating}
                    className="bg-blue-600 hover:bg-blue-500 disabled:opacity-60 text-white px-4 py-2 rounded-lg text-sm font-medium transition"
                  >
                    {creating ? "Creating..." : "Create Key"}
                  </button>
                </div>

                {newKeySecret && (
                  <div className="mt-3 p-3 rounded-lg bg-amber-500/10 border border-amber-500/30">
                    <p className="text-xs text-amber-300 mb-1">
                      Copy this key now. It will not be shown again.
                    </p>
                    <code className="text-sm break-all text-amber-100">{newKeySecret}</code>
                  </div>
                )}
              </div>

              <div className="space-y-2">
                {keys.length === 0 && (
                  <p className="text-sm text-zinc-500">No API keys yet.</p>
                )}
                {keys.map((k) => (
                  <div
                    key={k.id}
                    className="rounded-xl border border-zinc-800 bg-[#12121a] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                  >
                    <div>
                      <p className="font-medium">{k.name}</p>
                      <p className="text-xs text-zinc-500 mt-0.5">
                        {k.keyPrefix}... · {k.status} · created {new Date(k.createdAt).toLocaleDateString()}
                      </p>
                    </div>
                    {k.status === "active" && (
                      <button
                        onClick={() => revokeKey(k.id)}
                        className="text-sm text-red-400 hover:text-red-300 transition"
                      >
                        Revoke
                      </button>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {tab === "playground" && (
            <div className="space-y-4">
              <h1 className="text-2xl font-semibold">Playground</h1>
              <p className="text-sm text-zinc-400">
                Test LEXUS AI 1.0 with one of your API keys. Create a key in the API Keys tab first.
              </p>

              <div>
                <label className="block text-xs text-zinc-500 mb-1">API Key</label>
                <input
                  type="password"
                  value={playKey}
                  onChange={(e) => setPlayKey(e.target.value)}
                  placeholder="leai_..."
                  className="w-full rounded-lg bg-black/40 border border-zinc-700 px-3 py-2 text-sm focus:outline-none focus:border-blue-500"
                />
              </div>

              <div className="rounded-xl border border-zinc-800 bg-[#12121a] p-4 min-h-[240px] max-h-[400px] overflow-y-auto space-y-3">
                {playMessages.length === 0 && (
                  <p className="text-sm text-zinc-500">No messages yet. Send a prompt below.</p>
                )}
                {playMessages.map((m, i) => (
                  <div
                    key={i}
                    className={`text-sm rounded-lg px-3 py-2 ${
                      m.role === "user"
                        ? "bg-blue-600/15 border border-blue-500/20 ml-8"
                        : "bg-zinc-800/60 border border-zinc-700/50 mr-8"
                    }`}
                  >
                    <span className="text-xs text-zinc-500 block mb-1">{m.role}</span>
                    <div className="whitespace-pre-wrap">{m.content}</div>
                  </div>
                ))}
                {playLoading && (
                  <p className="text-sm text-zinc-500">LEXUS AI is thinking...</p>
                )}
              </div>

              {playError && (
                <p className="text-sm text-red-400 bg-red-500/10 border border-red-500/20 rounded-lg px-3 py-2">
                  {playError}
                </p>
              )}

              <div className="flex gap-2">
                <input
                  type="text"
                  value={playInput}
                  onChange={(e) => setPlayInput(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && !e.shiftKey && sendPlayground()}
                  placeholder="Message LEXUS AI 1.0..."
                  className="flex-1 rounded-lg bg-black/40 border border-zinc-700 px-3 py-2.5 text-sm focus:outline-none focus:border-blue-500"
                  disabled={playLoading}
                />
                <button
                  onClick={sendPlayground}
                  disabled={playLoading}
                  className="bg-blue-600 hover:bg-blue-500 disabled:opacity-60 text-white px-4 py-2 rounded-lg text-sm font-medium transition"
                >
                  Send
                </button>
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
