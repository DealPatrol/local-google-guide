import { FAQS } from "@/lib/faq";
import { GOOGLE_LOCAL_RANKING_SOURCE } from "@/lib/site";
import { STEPS } from "@/lib/steps";

/** Server-rendered copy of every step, so the whole playbook is readable without clicking (and by search engines). */
export function FullGuide() {
  return (
    <article className="longform" aria-labelledby="full-guide">
      <h2 id="full-guide">The full playbook: how to land Google review clients without cold calling</h2>
      <p className="lede">
        These are the five steps Kevin Patrick laid out on The Koerner Office, Ep. #356. Each one builds trust
        before you ask for anything, which is why the plan works for people who hate cold calls. Use the tracker
        above to tick them off as you go.
      </p>

      <ol className="longform-steps">
        {STEPS.map((step) => (
          <li key={step.id} id={`step-${step.id}`}>
            <h3>
              Step {step.id}: {step.title}
            </h3>
            <p>{step.body}</p>
            <blockquote className="quote">{step.quote}</blockquote>
            <h4>Checklist</h4>
            <ul>
              {step.checklist.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </li>
        ))}
      </ol>

      <section aria-labelledby="why-reviews">
        <h2 id="why-reviews">Why owners pay for more Google reviews</h2>
        <p>
          Google lists three things behind local results: relevance, distance, and prominence. For prominence,{" "}
          <a href={GOOGLE_LOCAL_RANKING_SOURCE} target="_blank" rel="noreferrer">
            Google says
          </a>{" "}
          review count and review score factor into local ranking. A shop with years of happy customers and a
          handful of reviews is leaving that on the table, and that gap is what step 4 sells.
        </p>
      </section>

      <section aria-labelledby="faq">
        <h2 id="faq">Questions people ask</h2>
        <div className="faq">
          {FAQS.map((item) => (
            <details key={item.q}>
              <summary>
                <h3>{item.q}</h3>
              </summary>
              <p>
                {item.a}
                {item.source ? (
                  <>
                    {" "}
                    <a href={item.source} target="_blank" rel="noreferrer">
                      Source: Google Business Profile Help
                    </a>
                  </>
                ) : null}
              </p>
            </details>
          ))}
        </div>
      </section>
    </article>
  );
}
