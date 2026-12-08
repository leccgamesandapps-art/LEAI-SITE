import { NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth";
import { db } from "@/lib/db";

export const runtime = "nodejs";

export async function GET() {
  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json({ error: "Not authenticated" }, { status: 401 });
  }

  const totalRequests = db.getTotalRequests(user.id);
  const keys = db.getApiKeysByUser(user.id);

  return NextResponse.json({
    user: {
      id: user.id,
      username: user.username,
      email: user.email,
      createdAt: user.createdAt,
    },
    stats: {
      totalRequests,
      activeKeys: keys.filter((k) => k.status === "active").length,
    },
  });
}
