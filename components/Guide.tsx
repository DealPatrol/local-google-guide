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
          <span className="badge">Free 5-step playbook · No cold calls</span>
          <h1>Land your first Google review client without cold calling.</h1>
          <p className="sub">
            Start with businesses you already know, help them first with a free Facebook spotlight, then offer
            to bring in the Google reviews their happy customers never left. Kevin Patrick charges about
            $300/month per client for this. All you need is a Gmail account.
          </p>
          <ul className="promise">
            <li>Five short steps with a checklist for each</li>
            <li>Your progress saves in this browser</li>
            <li>A coach on the right for scripts and next moves</li>
          </ul>
        </div>
        <div className="hero-cta">
          <a className="btn primary" href="#tracker">
            Start step 1
          </a>
          <p className="hero-note">Free. No signup.</p>
        </div>
      </header>

      <div className="progress" aria-label={`Progress ${pct}%`}>
        <div className="progress-bar" style={{ width: `${pct}%` }} />
        <span className="progress-label">
          {doneItems}/{totalItems} tasks done · {pct}%
        </span>
      </div>

      <div className="grid" id="tracker">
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
        Source: The Koerner Office podcast, Ep. #356, with Kevin Patrick. Want to know if AI tools name your
        shop?{" "}
        <a href={AEO.audit} target="_blank" rel="noreferrer">
          Take the free Front Porch Growth audit
        </a>
        . The coach uses a free AI service and falls back to built-in answers if it is slow.
      </p>
    </div>
  );
}
