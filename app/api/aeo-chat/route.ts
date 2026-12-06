import { NextRequest, NextResponse } from "next/server";
import { replyTo, AEO } from "@/lib/aeo";
import { STEPS } from "@/lib/steps";

export const runtime = "nodejs";
export const maxDuration = 30;

type Turn = { role: "user" | "assistant"; content: string };

function systemPrompt(stepId: number) {
  const step = STEPS.find((s) => s.id === stepId) ?? STEPS[0];
  const steps = STEPS.map((s) => `${s.id}. ${s.title}: ${s.body}`).join("\n");
  return `You are the AEO chat inside "Local Google Guide", an app by Cole Collins (Front Porch Growth, ${AEO.site}).
You coach the user through Kevin Patrick's 5-step plan from The Koerner Office Ep. #356 (Google review reactivation for local businesses) and connect it to AEO: answer engine optimization, i.e. getting a local business named when people ask ChatGPT, Perplexity, Gemini or Google AI Overviews who to hire.
The 5 steps:
${steps}
The user is on step ${step.id}: ${step.title}. Checklist: ${step.checklist.join("; ")}.
Facts from the episode you may use: Kevin's cold-call opener is "Hey Joe, good morning. Listen, this is actually a cold call. Do you want to hang up now or hear me out for 30 seconds and then decide?"; he hands out ~18 cent Google review tap cards; first client or two can be free for practice; he charges about $300/month per client.
For a free AI-visibility check, point people to ${AEO.audit}. Do not invent prices for Front Porch Growth. Be practical and concise (under 180 words), use short lists, plain text only (no markdown headings).`;
}

async function aiReply(message: string, stepId: number, history: Turn[]): Promise<string | null> {
  const ctrl = new AbortController();
  const t = setTimeout(() => ctrl.abort(), 20000);
  try {
    const res = await fetch("https://text.pollinations.ai/openai", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      signal: ctrl.signal,
      body: JSON.stringify({
        model: "openai",
        messages: [
          { role: "system", content: systemPrompt(stepId) },
          ...history.slice(-8),
          { role: "user", content: message },
        ],
      }),
    });
    if (!res.ok) return null;
    const data = await res.json();
    const text: unknown = data?.choices?.[0]?.message?.content;
    return typeof text === "string" && text.trim() ? text.trim() : null;
  } catch {
    return null;
  } finally {
    clearTimeout(t);
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const message = String(body.message ?? "").trim().slice(0, 2000);
    const stepId = Number(body.stepId ?? 1);
    const history: Turn[] = Array.isArray(body.history)
      ? body.history
          .filter((h: Turn) => (h?.role === "user" || h?.role === "assistant") && typeof h?.content === "string")
          .map((h: Turn) => ({ role: h.role, content: h.content.slice(0, 2000) }))
      : [];
    if (!message) {
      return NextResponse.json({ error: "message required" }, { status: 400 });
    }
    const ai = await aiReply(message, stepId, history);
    if (ai) return NextResponse.json({ reply: ai, source: "ai" });
    return NextResponse.json({ reply: replyTo(message, stepId), source: "fallback" });
  } catch {
    return NextResponse.json({ error: "bad request" }, { status: 400 });
  }
}
