import { NextRequest, NextResponse } from "next/server";
import { replyTo } from "@/lib/aeo";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const message = String(body.message ?? "").trim();
    const stepId = Number(body.stepId ?? 1);
    if (!message) {
      return NextResponse.json({ error: "message required" }, { status: 400 });
    }
    return NextResponse.json({ reply: replyTo(message, stepId) });
  } catch {
    return NextResponse.json({ error: "bad request" }, { status: 400 });
  }
}
