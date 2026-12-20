import { FullGuide } from "@/components/FullGuide";
import { Guide } from "@/components/Guide";
import { FAQS } from "@/lib/faq";
import { SITE_DESCRIPTION, SITE_TITLE, SITE_URL } from "@/lib/site";
import { STEPS } from "@/lib/steps";

const howTo = {
  "@context": "https://schema.org",
  "@type": "HowTo",
  name: SITE_TITLE,
  description: SITE_DESCRIPTION,
  url: `${SITE_URL}/`,
  estimatedCost: { "@type": "MonetaryAmount", currency: "USD", value: "0" },
  tool: [{ "@type": "HowToTool", name: "A free Gmail account" }],
  step: STEPS.map((s) => ({
    "@type": "HowToStep",
    position: s.id,
    name: s.title,
    text: s.body,
    url: `${SITE_URL}/#step-${s.id}`,
    itemListElement: s.checklist.map((c) => ({ "@type": "HowToDirection", text: c })),
  })),
};

const faqPage = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQS.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
};

function JsonLd({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}

export default function HomePage() {
  return (
    <>
      <JsonLd data={howTo} />
      <JsonLd data={faqPage} />
      <Guide />
      <div className="app">
        <FullGuide />
      </div>
    </>
  );
}
