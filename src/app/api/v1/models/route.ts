import { NextResponse } from "next/server";
import { getModelInfo } from "@/lib/lexus";

export const runtime = "nodejs";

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
