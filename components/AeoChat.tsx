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
      text: `Front Porch Growth AEO chat ready.\nI'll walk Kevin's Local Google Guide steps with you and connect each one to AI-search visibility.\nYou're on step ${step.id}: ${step.title}\n\nFree audit: ${AEO.audit}`,
    },
  ]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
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
    endRef.current?.scrollIntoView({ behavior: "smooth" });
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
          <h2>AEO chat · Front Porch Growth</h2>
          <p className="sub" style={{ marginTop: 4 }}>
            Wired to{" "}
            <a href={AEO.audit} target="_blank" rel="noreferrer">
              Are you the answer?
            </a>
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

      <div className="chat-msgs">
        {msgs.map((m, i) => (
          <div key={i} className={`msg ${m.role}`}>
            {m.text}
          </div>
        ))}
        <div ref={endRef} />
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
          placeholder="Ask the AEO chat…"
          aria-label="Message AEO chat"
        />
        <button className="btn primary" type="submit" disabled={busy}>
          {busy ? "…" : "Send"}
        </button>
      </form>
    </div>
  );
}
