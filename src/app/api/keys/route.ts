import { NextRequest, NextResponse } from "next/server";
import { getCurrentUser, generateApiKey } from "@/lib/auth";
import { db } from "@/lib/db";

export const runtime = "nodejs";

export async function GET() {
  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json({ error: "Not authenticated" }, { status: 401 });
  }

  const keys = db.getApiKeysByUser(user.id).map((k) => ({
    id: k.id,
    name: k.name,
    keyPrefix: k.keyPrefix,
    status: k.status,
    createdAt: k.createdAt,
    lastUsedAt: k.lastUsedAt || null,
  }));

  return NextResponse.json({ keys });
}

export async function POST(req: NextRequest) {
  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json({ error: "Not authenticated" }, { status: 401 });
  }

  try {
    const body = await req.json();
    const name = (body.name || "Default").toString().slice(0, 64);

    const { raw, prefix, hash } = generateApiKey();
    const key = db.createApiKey({
      userId: user.id,
      name,
      keyHash: hash,
      keyPrefix: prefix,
    });

    return NextResponse.json({
      key: {
        id: key.id,
        name: key.name,
        keyPrefix: key.keyPrefix,
        status: key.status,
        createdAt: key.createdAt,
        // Only returned once at creation time
        secret: raw,
      },
    });
  } catch (err: any) {
    console.error("Create key error:", err);
    return NextResponse.json({ error: "Failed to create key" }, { status: 500 });
  }
}
