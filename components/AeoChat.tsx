"use client";

import { useEffect, useRef, useState } from "react";
import { AEO } from "@/lib/aeo";
import { STEPS } from "@/lib/steps";

type Msg = { role: "bot" | "user"; text: string };

export function AeoChat({ stepId }: { stepId: number }) {
  const step = STEPS.find((s) => s.id === stepId) ?? STEPS[0];
  const [msgs, setMsgs] = useState<Msg[]>([
    {
      role: "bot",
      text: `Hi, I'm your coach for the 5 steps. Ask me for a script, what to charge, or what to do next.\nYou're on step ${step.id}: ${step.title}`,
    },
  ]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const listRef = useRef<HTMLDivElement>(null);
  const firstStep = useRef(true);

  useEffect(() => {
    // Skip the first run so opening the page doesn't add a "switched" message.
    if (firstStep.current) {
      firstStep.current = false;
      return;
    }
    setMsgs((prev) => [
      ...prev,
      {
        role: "bot",
        text: `Switched to step ${step.id}: ${step.title}\nAsk: "${step.aeoPrompt}"`,
      },
    ]);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [stepId]);

  useEffect(() => {
    // Scroll only the message list, never the whole page (scrollIntoView jumped visitors past the hero).
    const el = listRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [msgs]);

  async function send(text: string) {
    const message = text.trim();
    if (!message || busy) return;
    setBusy(true);
    setInput("");
    setMsgs((m) => [...m, { role: "user", text: message }]);
    try {
      const res = await fetch("/api/aeo-chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message,
          stepId,
          history: msgs
            .slice(1)
            .filter((m) => !m.text.startsWith("Switched to step"))
            .map((m) => ({ role: m.role === "user" ? "user" : "assistant", content: m.text })),
        }),
      });
      const data = await res.json();
      setMsgs((m) => [...m, { role: "bot", text: data.reply ?? data.error ?? "No reply" }]);
    } catch {
      setMsgs((m) => [...m, { role: "bot", text: "Chat request failed. Try again." }]);
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="panel chat">
      <div className="chat-header">
        <div>
          <h2>Ask the coach</h2>
          <p className="sub" style={{ marginTop: 4 }}>
            Stuck? Ask for a script, pricing, or your next move.
          </p>
        </div>
        <a className="btn ghost" href={AEO.aiSearch} target="_blank" rel="noreferrer">
          AI Search Visibility
        </a>
      </div>

      <div className="chips">
        {["Give me a script", step.aeoPrompt, "Free audit", "Pricing"].map((c) => (
          <button key={c} type="button" className="chip" onClick={() => send(c)}>
            {c}
          </button>
        ))}
      </div>

      <div className="chat-msgs" ref={listRef}>
        {msgs.map((m, i) => (
          <div key={i} className={`msg ${m.role}`}>
            {m.text}
          </div>
        ))}
      </div>

      <form
        className="chat-form"
        onSubmit={(e) => {
          e.preventDefault();
          send(input);
        }}
      >
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask the coach…"
          aria-label="Message the coach"
        />
        <button className="btn primary" type="submit" disabled={busy}>
          {busy ? "…" : "Send"}
        </button>
      </form>
    </div>
  );
}
