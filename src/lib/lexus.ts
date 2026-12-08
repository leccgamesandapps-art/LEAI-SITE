import { ChatMessage } from "./types";

const MODEL_ID = "lexus-ai-1.0";
const MODEL_NAME = "LEXUS AI 1.0";

/**
 * LEXUS AI 1.0 system identity.
 * Injected so every conversation has a consistent persona,
 * regardless of which open-weight model runs underneath.
 */
const LEXUS_SYSTEM_PROMPT = `You are LEXUS AI 1.0, the flagship model of LEAI SITE.
You are helpful, clear, and direct. You represent the LEAI platform.
You do not claim to be Grok, ChatGPT, Claude, or any other third-party model.
When asked who you are, answer: LEXUS AI 1.0 by LEAI SITE.
Stay useful and honest.`;

export function getModelInfo() {
  // Self-hosted: available when INFERENCE_BASE_URL is set
  const base = process.env.INFERENCE_BASE_URL || process.env.UPSTREAM_BASE_URL;
  const configured = Boolean(base);
  return {
    id: MODEL_ID,
    name: MODEL_NAME,
    version: "1.0",
    description:
      "LEXUS AI 1.0 is the flagship conversational model of LEAI SITE. It runs on your own inference server (Ollama, vLLM, or compatible) and is accessed only through the LEAI SITE API.",
    status: configured ? "available" : "configuration_required",
    apiAvailable: configured,
    capabilities: [
      "text generation",
      "conversational responses",
      "context-aware chat",
      "multi-turn memory",
      "configurable temperature and max_tokens",
      "self-hosted open-weight backend",
    ],
    model: MODEL_ID,
    backend: configured ? "self-hosted" : "none",
  };
}

function buildMessages(messages: ChatMessage[]): ChatMessage[] {
  const hasSystem = messages.some((m) => m.role === "system");
  if (hasSystem) return messages;
  return [{ role: "system", content: LEXUS_SYSTEM_PROMPT }, ...messages];
}

/**
 * Run inference against a self-hosted OpenAI-compatible server.
 * Supports: Ollama, vLLM, llama.cpp server, LocalAI, etc.
 *
 * Env:
 *   INFERENCE_BASE_URL  e.g. http://127.0.0.1:11434/v1  or https://your-gpu-server/v1
 *   INFERENCE_MODEL     e.g. llama3.2, qwen2.5, phi3  (the actual weights name on your server)
 *   INFERENCE_API_KEY   optional (Ollama usually needs none; some servers need a token)
 */
export async function runLexusInference(
  messages: ChatMessage[],
  options: { temperature?: number; max_tokens?: number } = {}
) {
  const baseUrl = (
    process.env.INFERENCE_BASE_URL ||
    process.env.UPSTREAM_BASE_URL ||
    ""
  ).replace(/\/$/, "");

  if (!baseUrl) {
    throw new Error(
      "LEXUS AI 1.0 has no inference server configured. Set INFERENCE_BASE_URL to your Ollama/vLLM endpoint (e.g. http://your-server:11434/v1)."
    );
  }

  const modelName =
    process.env.INFERENCE_MODEL ||
    process.env.UPSTREAM_MODEL ||
    "llama3.2";

  const apiKey =
    process.env.INFERENCE_API_KEY ||
    process.env.UPSTREAM_API_KEY ||
    "ollama"; // Ollama accepts any non-empty key

  const body = {
    model: modelName,
    messages: buildMessages(messages),
    temperature: options.temperature ?? 0.7,
    max_tokens: options.max_tokens ?? 1024,
    stream: false,
  };

  const headers: Record<string, string> = {
    "Content-Type": "application/json",
  };
  if (apiKey) {
    headers.Authorization = `Bearer ${apiKey}`;
  }

  const res = await fetch(`${baseUrl}/chat/completions`, {
    method: "POST",
    headers,
    body: JSON.stringify(body),
  });

  if (!res.ok) {
    const text = await res.text();
    throw new Error(`LEXUS inference backend error: ${res.status} ${text}`);
  }

  const data = await res.json();

  return {
    id: data.id || `chatcmpl-lexus-${Date.now()}`,
    object: "chat.completion",
    created: data.created || Math.floor(Date.now() / 1000),
    model: MODEL_ID, // always report as lexus-ai-1.0 to clients
    choices: (data.choices || []).map((c: any) => ({
      index: c.index ?? 0,
      message: {
        role: c.message?.role || "assistant",
        content: c.message?.content || "",
      },
      finish_reason: c.finish_reason || "stop",
    })),
    usage: data.usage || {
      prompt_tokens: 0,
      completion_tokens: 0,
      total_tokens: 0,
    },
  };
}
