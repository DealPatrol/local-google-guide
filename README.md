# Local Google Guide

Guided 5-step app from **The Koerner Office Ep. #356** (Kevin Patrick) — *He Makes $25K/Month From Google Reviews*, plus Cole's Front Porch Growth **AEO chat**.

## The 5 steps (from the episode, ~44:02–47:07)

1. Get a Gmail account and become a Google Local Guide.
2. Start with businesses you already know — a family member's company or a contractor you've hired.
3. Offer to spotlight the business in a local Facebook group, then ask permission to share ideas for growing it.
4. Explain that the business is probably missing reviews from happy past customers, and offer to collect them (Google review reactivation).
5. Join community Facebook groups and partner with admins so you can keep spotlighting local businesses.

Progress (checklists + current step) is saved in the browser (localStorage).

## AEO chat

`/api/aeo-chat` sends the question, the current step and recent history to a free, keyless AI endpoint (Pollinations, `text.pollinations.ai/openai`) with a Front Porch Growth AEO system prompt. If that is slow (>20s) or down, it falls back to the built-in rule-based answers in `lib/aeo.ts`. The response includes `source: "ai" | "fallback"`. No API keys are used or stored.

## Dev

```bash
npm install
npm run dev
```
