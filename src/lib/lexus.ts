import { ChatMessage } from "./types";

const MODEL_ID = "lexus-ai-1.0";
const MODEL_NAME = "LEXUS AI 1.0";

export function getModelInfo() {
  const configured = Boolean(process.env.UPSTREAM_API_KEY);
  return {
    id: MODEL_ID,
    name: MODEL_NAME,
    version: "1.0",
    description:
      "LEXUS AI 1.0 is the flagship conversational model of LEAI SITE. It delivers context-aware text generation and is accessed exclusively through the LEAI SITE API.",
    status: configured ? "available" : "configuration_required",
    apiAvailable: configured,
    capabilities: [
      "text generation",
      "conversational responses",
      "context-aware chat",
      "configurable temperature and max_tokens",
    ],
    model: MODEL_ID,
  };
}

export async function runLexusInference(messages: ChatMessage[], options: {
  temperature?: number;
  max_tokens?: number;
} = {}) {
  const apiKey = process.env.UPSTREAM_API_KEY;
  const baseUrl = (process.env.UPSTREAM_BASE_URL || "https://api.x.ai/v1").replace(/\/$/, "");

  if (!apiKey) {
    throw new Error("LEXUS AI 1.0 is not configured. Set UPSTREAM_API_KEY in environment variables.");
  }

  const body = {
    model: process.env.UPSTREAM_MODEL || "grok-beta",
    messages,
    temperature: options.temperature ?? 0.7,
    max_tokens: options.max_tokens ?? 1024,
  };

  const res = await fetch(`${baseUrl}/chat/completions`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify(body),
  });

  if (!res.ok) {
    const text = await res.text();
    throw new Error(`Upstream inference failed: ${res.status} ${text}`);
  }

  const data = await res.json();

  return {
    id: data.id || `chatcmpl-lexus-${Date.now()}`,
    object: "chat.completion",
    created: data.created || Math.floor(Date.now() / 1000),
    model: MODEL_ID,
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
