"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function StartPage() {
  const router = useRouter();
  const [mode, setMode] = useState<"sign_up" | "sign_in">("sign_up");
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const hash = window.location.hash.replace("#", "");
    if (hash === "sign_in") setMode("sign_in");
    else setMode("sign_up");
  }, []);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      if (mode === "sign_up") {
        if (password !== confirm) {
          setError("Passwords do not match");
          setLoading(false);
          return;
        }
        if (password.length < 8) {
          setError("Password must be at least 8 characters");
          setLoading(false);
          return;
        }
        const res = await fetch("/api/auth/signup", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ username, email, password }),
        });
        const data = await res.json();
        if (!res.ok) {
          setError(data.error || "Sign up failed");
          setLoading(false);
          return;
        }
        router.push("/dashboard");
      } else {
        const res = await fetch("/api/auth/signin", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ login: email || username, password }),
        });
        const data = await res.json();
        if (!res.ok) {
          setError(data.error || "Sign in failed");
          setLoading(false);
          return;
        }
        router.push("/dashboard");
      }
    } catch {
      setError("Network error. Please try again.");
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-4">
      <Link href="/" className="mb-8 font-semibold text-lg">
        <span className="text-blue-400">LEAI</span> SITE
      </Link>

      <div className="w-full max-w-md rounded-2xl border border-zinc-800 bg-[#12121a] p-6 sm:p-8">
        <div className="flex gap-2 mb-6">
          <button
            type="button"
            onClick={() => {
              setMode("sign_up");
              window.location.hash = "sign_up";
            }}
            className={`flex-1 py-2 rounded-lg text-sm font-medium transition ${
              mode === "sign_up"
                ? "bg-blue-600 text-white"
                : "bg-zinc-800/60 text-zinc-400 hover:text-white"
            }`}
          >
            Sign Up
          </button>
          <button
            type="button"
            onClick={() => {
              setMode("sign_in");
              window.location.hash = "sign_in";
            }}
            className={`flex-1 py-2 rounded-lg text-sm font-medium transition ${
              mode === "sign_in"
                ? "bg-blue-600 text-white"
                : "bg-zinc-800/60 text-zinc-400 hover:text-white"
            }`}
          >
            Sign In
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {mode === "sign_up" && (
            <div>
              <label className="block text-xs text-zinc-400 mb-1.5">Username</label>
              <input
                type="text"
                required
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full rounded-lg bg-black/40 border border-zinc-700 px-3 py-2.5 text-sm focus:outline-none focus:border-blue-500"
                placeholder="yourname"
              />
            </div>
          )}

          <div>
            <label className="block text-xs text-zinc-400 mb-1.5">
              {mode === "sign_up" ? "Email" : "Email or Username"}
            </label>
            <input
              type={mode === "sign_up" ? "email" : "text"}
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full rounded-lg bg-black/40 border border-zinc-700 px-3 py-2.5 text-sm focus:outline-none focus:border-blue-500"
              placeholder={mode === "sign_up" ? "you@example.com" : "email or username"}
            />
          </div>

          <div>
            <label className="block text-xs text-zinc-400 mb-1.5">Password</label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full rounded-lg bg-black/40 border border-zinc-700 px-3 py-2.5 text-sm focus:outline-none focus:border-blue-500"
              placeholder="••••••••"
            />
          </div>

          {mode === "sign_up" && (
            <div>
              <label className="block text-xs text-zinc-400 mb-1.5">Confirm Password</label>
              <input
                type="password"
                required
                value={confirm}
                onChange={(e) => setConfirm(e.target.value)}
                className="w-full rounded-lg bg-black/40 border border-zinc-700 px-3 py-2.5 text-sm focus:outline-none focus:border-blue-500"
                placeholder="••••••••"
              />
            </div>
          )}

          {error && (
            <p className="text-sm text-red-400 bg-red-500/10 border border-red-500/20 rounded-lg px-3 py-2">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-blue-600 hover:bg-blue-500 disabled:opacity-60 text-white py-2.5 rounded-lg font-medium transition"
          >
            {loading ? "Please wait..." : mode === "sign_up" ? "Create Account" : "Sign In"}
          </button>
        </form>
      </div>

      <p className="mt-6 text-sm text-zinc-500">
        <Link href="/" className="hover:text-zinc-300">
          ← Back to home
        </Link>
      </p>
    </div>
  );
}
