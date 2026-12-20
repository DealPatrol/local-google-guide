import { GOOGLE_LOCAL_RANKING_SOURCE } from "./site";

export type Faq = { q: string; a: string; source?: string };

/** Every answer restates the steps on this page, the episode, or Google's own published guidance. */
export const FAQS: Faq[] = [
  {
    q: "Do I have to cold call to get Google review clients?",
    a: "No. Step 2 starts with businesses you already know: a family member's shop or a contractor you've hired. Step 3 gives them a free spotlight in a local Facebook group, so your first ask comes after you've already helped.",
  },
  {
    q: "What is Google review reactivation?",
    a: "Most local businesses have happy past customers who never left a Google review. Review reactivation means reaching those customers and asking them for a review, so the business's review count catches up with the work it has already done.",
  },
  {
    q: "How much can I charge for Google review help?",
    a: "Kevin Patrick charges about $300 a month per client. One early client paid $500 to set up plus $300 a month. He suggests doing your first client or two for free, for practice and proof.",
  },
  {
    q: "Why become a Google Local Guide first?",
    a: "Local Guides is Google Maps' free contributor program. Kevin uses the title when he talks to owners, so the spotlight offer lands as help from a local reviewer instead of a sales pitch.",
  },
  {
    q: "Do Google reviews help a business show up higher on Google Maps?",
    a: "Google says review count and review score factor into local search ranking, and that more reviews and positive ratings can improve a business's local ranking. Relevance and distance count too, so reviews are one lever, not the only one.",
    source: GOOGLE_LOCAL_RANKING_SOURCE,
  },
  {
    q: "What does it cost to start?",
    a: "Nothing but time. You need a free Gmail account, a Local Guides profile, and membership in a few community Facebook groups. Kevin also hands out Google review tap cards that cost him about 18 cents each, which are optional.",
  },
];
