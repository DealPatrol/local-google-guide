"use client";

import { useEffect, useMemo, useState } from "react";
import { AeoChat } from "@/components/AeoChat";
import { AEO } from "@/lib/aeo";
import { STEPS } from "@/lib/steps";

export function Guide() {
  const [active, setActive] = useState(1);
  const [done, setDone] = useState<Record<number, boolean[]>>({});
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem("lgg-progress");
      if (raw) {
        const saved = JSON.parse(raw);
        if (saved.done) setDone(saved.done);
        if (saved.active) setActive(saved.active);
      }
    } catch {}
    setLoaded(true);
  }, []);

  useEffect(() => {
    if (loaded) localStorage.setItem("lgg-progress", JSON.stringify({ done, active }));
  }, [done, active, loaded]);

  const totalItems = STEPS.reduce((n, s) => n + s.checklist.length, 0);
  const doneItems = Object.values(done).reduce((n, l) => n + l.filter(Boolean).length, 0);
  const pct = Math.round((doneItems / totalItems) * 100);

  const step = useMemo(() => STEPS.find((s) => s.id === active) ?? STEPS[0], [active]);

  function toggleCheck(stepId: number, idx: number) {
    setDone((prev) => {
      const list = prev[stepId] ? [...prev[stepId]] : STEPS.find((s) => s.id === stepId)!.checklist.map(() => false);
      list[idx] = !list[idx];
      return { ...prev, [stepId]: list };
    });
  }

  const checks = done[step.id] ?? step.checklist.map(() => false);
  const stepComplete = checks.length > 0 && checks.every(Boolean);

  return (
    <div className="app">
      <header className="header">
        <div>
          <span className="badge">Ep. #356 · Local Google Guide</span>
          <h1>Copy Kevin's 5 steps. Ship your first review client.</h1>
          <p className="sub">
            From The Koerner Office with Kevin Patrick — land a ~$300/mo Google review
            reactivation client with nothing but Gmail. AEO chat on the right is Front Porch
            Growth ({AEO.product}).
          </p>
        </div>
        <a className="btn primary" href={AEO.audit} target="_blank" rel="noreferrer">
          Free AEO audit
        </a>
      </header>

      <div className="progress" aria-label={`Progress ${pct}%`}>
        <div className="progress-bar" style={{ width: `${pct}%` }} />
        <span className="progress-label">
          {doneItems}/{totalItems} tasks done · {pct}%
        </span>
      </div>

      <div className="grid">
        <section className="panel">
          <div className="steps">
            {STEPS.map((s) => {
              const sChecks = done[s.id] ?? s.checklist.map(() => false);
              const complete = sChecks.length > 0 && sChecks.every(Boolean);
              return (
                <button
                  key={s.id}
                  type="button"
                  className={`step-tab ${active === s.id ? "active" : ""} ${complete ? "done" : ""}`}
                  onClick={() => setActive(s.id)}
                >
                  <span className="step-num">{complete ? "✓" : s.id}</span>
                  <span>
                    <p className="step-title">{s.title}</p>
                    <p className="step-blurb">{s.short}</p>
                  </span>
                </button>
              );
            })}
          </div>

          <div className="detail">
            <h2>
              Step {step.id}: {step.title}
            </h2>
            <p>{step.body}</p>
            <div className="quote">{step.quote}</div>
            <ul className="checklist">
              {step.checklist.map((item, idx) => (
                <li key={item}>
                  <input
                    type="checkbox"
                    checked={checks[idx] ?? false}
                    onChange={() => toggleCheck(step.id, idx)}
                    aria-label={item}
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <div className="actions">
              <button
                type="button"
                className="btn"
                disabled={active <= 1}
                onClick={() => setActive((n) => Math.max(1, n - 1))}
              >
                Back
              </button>
              <button
                type="button"
                className="btn primary"
                disabled={active >= STEPS.length}
                onClick={() => setActive((n) => Math.min(STEPS.length, n + 1))}
              >
                {stepComplete ? "Next step" : "Next"}
              </button>
            </div>
          </div>
        </section>

        <AeoChat stepId={active} />
      </div>

      <p className="footer">
        Source: Apple Podcasts Ep. #356. AEO product lives at frontporchgrowth.com (repo{" "}
        <a href={AEO.repo} target="_blank" rel="noreferrer">
          DealPatrol/AI-Business-Workforce
        </a>
        ). Free tools only: the chat uses a free, keyless AI endpoint and falls back to built-in answers.
      </p>
    </div>
  );
}
