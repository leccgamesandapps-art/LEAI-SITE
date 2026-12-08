import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { hashApiKey } from "@/lib/auth";
import { runLexusInference, getModelInfo } from "@/lib/lexus";
import { ChatCompletionRequest } from "@/lib/types";

export const runtime = "nodejs";

async function authenticate(req: NextRequest) {
  const auth = req.headers.get("authorization");
  if (!auth || !auth.startsWith("Bearer ")) {
    return null;
  }
  const raw = auth.slice(7).trim();
  if (!raw.startsWith("leai_")) return null;
  const prefix = raw.slice(0, 12);
  const hash = hashApiKey(raw);
  const key = db.findApiKeyByPrefixAndHash(prefix, hash);
  if (!key || key.status !== "active") return null;
  return key;
}

export async function POST(req: NextRequest) {
  try {
    const key = await authenticate(req);
    if (!key) {
      return NextResponse.json(
        { error: { message: "Invalid or missing API key", type: "invalid_request_error" } },
        { status: 401 }
      );
    }

    const modelInfo = getModelInfo();
    if (!modelInfo.apiAvailable) {
      return NextResponse.json(
        {
          error: {
            message: "LEXUS AI 1.0 is not configured on this deployment. Contact the platform administrator.",
            type: "api_error",
          },
        },
        { status: 503 }
      );
    }

    const body = (await req.json()) as ChatCompletionRequest;

    if (!body.messages || !Array.isArray(body.messages) || body.messages.length === 0) {
      return NextResponse.json(
        { error: { message: "messages is required", type: "invalid_request_error" } },
        { status: 400 }
      );
    }

    if (body.model && body.model !== "lexus-ai-1.0") {
      return NextResponse.json(
        { error: { message: `Model '${body.model}' does not exist. Use lexus-ai-1.0`, type: "invalid_request_error" } },
        { status: 400 }
      );
    }

    const result = await runLexusInference(body.messages, {
      temperature: body.temperature,
      max_tokens: body.max_tokens,
    });

    const totalTokens = result.usage?.total_tokens || 0;
    db.addUsage({
      userId: key.userId,
      keyId: key.id,
      model: "lexus-ai-1.0",
      tokens: totalTokens,
      timestamp: new Date().toISOString(),
    });

    const k = db.getApiKeyById(key.id);
    if (k) {
      k.lastUsedAt = new Date().toISOString();
    }

    return NextResponse.json(result);
  } catch (err: any) {
    console.error("Chat completions error:", err);
    return NextResponse.json(
      { error: { message: err.message || "Internal server error", type: "api_error" } },
      { status: 500 }
    );
  }
}

export async function GET() {
  const info = getModelInfo();
  return NextResponse.json({
    object: "list",
    data: [
      {
        id: info.id,
        object: "model",
        created: 1730000000,
        owned_by: "leai",
        name: info.name,
        version: info.version,
        description: info.description,
        status: info.status,
        apiAvailable: info.apiAvailable,
        capabilities: info.capabilities,
      },
    ],
  });
}
