export type Step = {
  id: number;
  title: string;
  short: string;
  body: string;
  quote: string;
  checklist: string[];
  aeoPrompt: string;
};

/**
 * Closest clear 5-step framework from Koerner Office Ep. #356
 * (Kevin Patrick). Drawn from Kevin's "step one…" launch plan at ~44:02
 * and the episode notes' numbered starter route. Snipd labels the same
 * sequence: create Gmail, join local groups, spotlight businesses,
 * offer free value, sell review reactivation.
 */
export const STEPS: Step[] = [
  {
    id: 1,
    title: "Get Gmail + become a Google Local Guide",
    short: "Free setup. This is your credibility badge.",
    body:
      "If you don't have a Gmail account, get one. Then become a Google Local Guide. Kevin uses that title when he walks up to owners: it makes the spotlight offer land as help, not a pitch.",
    quote:
      `Step one, if you don't have a Gmail account, get one. Become a Google local guide. — Kevin Patrick, Ep. #356`,
    checklist: [
      "Create or use a Gmail account",
      "Open Google Maps → contribute → join Local Guides",
      "Write a few honest local reviews so the badge looks real",
    ],
    aeoPrompt: "How does being a Local Guide help my AEO / AI-search visibility pitch?",
  },
  {
    id: 2,
    title: "Start with businesses you already know",
    short: "Family shops and contractors you've hired.",
    body:
      "Don't cold-call strangers first. Reach out to any business you've interacted with — landscaper, painter, a family member's shop. Warm trust beats a polished website.",
    quote:
      `Reach out to any business that you've had any interaction with… any family member that has a local business. — Kevin Patrick`,
    checklist: [
      "List 10 local shops you already know",
      "Pick one you would personally recommend",
      "Text or call and ask for 5 minutes",
    ],
    aeoPrompt: "Which Alabama trades should I start with for Front Porch Growth AEO?",
  },
  {
    id: 3,
    title: "Spotlight them in local Facebook groups",
    short: "Give free visibility before you sell anything.",
    body:
      "Offer to put a spotlight on their business in a couple of local Facebook groups. Most owners say yes. Then actually post it — that free value opens the next ask.",
    quote:
      `Hey, can I put a spotlight on your business in a couple of local Facebook groups? Most people are going to say yes. — Kevin Patrick`,
    checklist: [
      "Draft a short spotlight post (story + what they do + how to contact)",
      "Post in 1–2 community groups",
      "Send the owner the link so they see the goodwill",
    ],
    aeoPrompt: "Write a Facebook spotlight post that also plants AI-search / AEO seeds.",
  },
  {
    id: 4,
    title: "Offer free value, then open Google review reactivation",
    short: "Share ideas → offer to collect missing reviews.",
    body:
      "After the spotlight, ask: ‘Would you mind if I shared a few ideas on how I think you could grow?’ Their yes is your opening. Explain that past happy customers never left Google reviews, and offer Google review reactivation — Kevin's core product.",
    quote:
      `Would you mind if I shared a few ideas… right then that's your opening to Google. Reviews are incredibly important. — Kevin Patrick`,
    checklist: [
      "Audit their Google Business Profile (review count + rating)",
      "Offer the first batch of review asks free to prove it",
      "Convert to paid once reviews land (Kevin: ~$300/mo; one early client paid $500 setup + $300/mo)",
    ],
    aeoPrompt: "How do Google reviews help ChatGPT / Perplexity name a local shop?",
  },
  {
    id: 5,
    title: "Join community groups and partner with admins",
    short: "Make spotlighting a repeatable channel.",
    body:
      "Join local moms/dads, buy/sell, and neighborhood groups. Reach admins and offer to spotlight local businesses for engagement. Admins are usually glad for the help — that's your distribution engine.",
    quote:
      `Reach out to admins and say… do you mind if I spotlight some of the local businesses? And they're usually happy to get more engagement. — Kevin Patrick`,
    checklist: [
      "Join 5 real community groups (skip spam-only groups)",
      "Message 2 admins with a helpful spotlight offer",
      "Keep a weekly cadence of one free spotlight",
    ],
    aeoPrompt: "How do I turn Facebook spotlights into Front Porch Growth AEO leads?",
  },
];
