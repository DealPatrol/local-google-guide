import { STEPS } from "./steps";

export const AEO = {
  brand: "Front Porch Growth",
  product: "AEO Visibility / Are you the answer?",
  site: "https://frontporchgrowth.com",
  audit: "https://frontporchgrowth.com/are-you-the-answer",
  aiSearch: "https://frontporchgrowth.com/ai-search-visibility",
  repo: "https://github.com/DealPatrol/AI-Business-Workforce",
};

const BASE =
  "I'm the Front Porch Growth AEO chat inside Local Google Guide. I help you run Kevin Patrick's 5 steps and connect them to AI-search visibility (ChatGPT, Perplexity, Google AI Overviews, Gemini) for local Alabama trades.";

export function replyTo(message: string, stepId: number): string {
  const q = message.toLowerCase();
  const step = STEPS.find((s) => s.id === stepId) ?? STEPS[0];

  if (q.includes("audit") || q.includes("are you the answer") || q.includes("free report")) {
    return `${BASE}\n\nRun the free audit here: ${AEO.audit}\nEnter the shop, towns served, and website. We check 10 real local questions across four AI tools and email a one-page scorecard. No card required.`;
  }

  if (q.includes("price") || q.includes("cost") || q.includes("how much")) {
    return `${BASE}\n\nKevin charges about $300/mo per client for Google review reactivation (one early client paid $500 setup + $300/mo). He recommends doing your first client or two free for practice.\nFront Porch Growth AI-search plans: ${AEO.aiSearch}`;
  }

  if (q.includes("chatgpt") || q.includes("perplexity") || q.includes("gemini") || q.includes("ai overview") || q.includes("aeo") || q.includes("geo")) {
    return `${BASE}\n\nAEO = getting named when a homeowner asks AI who to call. Google reviews, a clean GBP, and cite-able site facts all feed that.\nOn step ${step.id} (${step.title}), pair Kevin's review work with the free Are you the answer? audit so the same shops get review growth and AI naming.\nStart: ${AEO.audit}`;
  }

  if (q.includes("alabama") || q.includes("cullman") || q.includes("hanceville") || q.includes("birmingham") || q.includes("trade") || q.includes("hvac") || q.includes("plumb")) {
    return `${BASE}\n\nBest first trades for this playbook + Front Porch Growth: HVAC, plumbing, electrical, septic, and similar home-service shops in Cullman / Hanceville / Birmingham.\nStart with a shop you already know (step 2), spotlight them (step 3), then free review reactivation + the AEO audit.`;
  }

  if (q.includes("script") || q.includes("say") || q.includes("opener") || q.includes("cold call")) {
    return `${BASE}\n\nKevin's cold-call opener:\n"Hey Joe. Good morning. Listen, this is actually a cold call. Do you want to hang up now or hear me out for 30 seconds and then decide?"\n\nIn person / warm lead: lead with Local Guide + free Facebook spotlight (steps 1–3), then open into missing Google reviews (step 4).\nWant the AI angle too? After reviews start landing, send them ${AEO.audit}.`;
  }

  if (q.includes("step") || q.includes("what next") || q.includes("help")) {
    return `${BASE}\n\nYou're on step ${step.id}: ${step.title}\n${step.body}\n\nChecklist:\n${step.checklist.map((c, i) => `${i + 1}. ${c}`).join("\n")}\n\nAsk me about scripts, pricing, Alabama trades, or the free AEO audit.`;
  }

  return `${BASE}\n\nCurrent step ${step.id}: ${step.title}\n${step.short}\n\nTry asking: "give me a script", "how does AEO fit", "Alabama trades", or "free audit".\nFree AI visibility audit: ${AEO.audit}`;
}
