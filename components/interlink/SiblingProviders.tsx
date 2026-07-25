import Link from "next/link";

type Sibling = { href: string; name: string; note: string };

/**
 * Sibling cross-links for water and broadband provider pages.
 *
 * Both provider templates had a "Check Other Bills" block that only linked *up* to the four
 * category hubs, never sideways to the other providers in the same category. Each provider
 * page therefore had exactly two inbound internal links (its hub and /sitemap), leaving the
 * deepest pages in those clusters with almost no internal link equity.
 *
 * Sideways links are also the genuinely useful ones here: someone comparing WASA
 * Rawalpindi and WASA Islamabad, or PTCL and StormFiber for the same address, is a real
 * visitor — not a crawler-only convenience.
 */
export function SiblingProviders({
  heading,
  lead,
  siblings,
}: {
  heading: string;
  lead: string;
  siblings: Sibling[];
}) {
  if (siblings.length === 0) return null;

  return (
    <section className="sibling-providers" aria-labelledby="sibling-providers-title">
      <div className="section-inner">
        <h2 id="sibling-providers-title" className="sibling-providers__title">
          {heading}
        </h2>
        <p className="sibling-providers__lead">{lead}</p>
        <nav className="sibling-providers__grid">
          {siblings.map((s) => (
            <Link key={s.href} href={s.href} className="sibling-providers__card">
              <span className="sibling-providers__name">{s.name}</span>
              <span className="sibling-providers__note">{s.note}</span>
            </Link>
          ))}
        </nav>
      </div>
    </section>
  );
}
