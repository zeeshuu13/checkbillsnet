import { SITE_WIDE_FAQ_ITEMS } from "@/lib/content/siteWideFaq";

export function SiteWideFaqSection() {
  return (
    <section className="site-wide-faq section section--alt" aria-labelledby="site-wide-faq-title">
      <div className="section-inner">
        <div className="section-head section-head--center">
          <p className="eyebrow">FAQ</p>
          <h2 id="site-wide-faq-title" className="section-title">
            Common questions
          </h2>
          <p className="section-deck">Quick answers about bills, PITC, and how we help.</p>
        </div>
        <div className="site-wide-faq__list">
          {SITE_WIDE_FAQ_ITEMS.map((item) => (
            <details key={item.question} className="site-wide-faq__item">
              <summary className="site-wide-faq__q">{item.question}</summary>
              <p className="site-wide-faq__a">{item.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
