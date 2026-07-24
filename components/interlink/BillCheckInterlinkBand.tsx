import Link from "next/link";
import { billCheckLandingPath } from "@/lib/seo/billCheck";
import { DISCOS } from "@/lib/data/discos";
import { regionForDiscoId } from "@/lib/seo/topicalAuthority";

/**
 * Contextual interlink band for DISCO-adjacent pages.
 *
 * Previously this rendered a static block — the same "All 11 DISCOs" list and
 * "By province" grouping, in identical anchor text, on ~30 pages regardless of
 * topic (including legal/utility pages like privacy, terms, and contact where
 * it had no relevance). That's the boilerplate/repetitive-anchor-text pattern
 * Google's link-scheme guidance calls out, so it's been trimmed to just the
 * genuinely contextual piece: when the current page is about a specific DISCO,
 * link to the other DISCOs that share its region (a real "see also" for a
 * visitor in that area). Pages with no DISCO context get only the small set of
 * naturally-worded utility links, not a repeated link dump.
 */
export function BillCheckInterlinkBand({ currentDiscoId }: { currentDiscoId?: string } = {}) {
  const region = currentDiscoId ? regionForDiscoId(currentDiscoId) : null;

  return (
    <section className="bill-link-band" aria-labelledby="bill-link-band-title">
      <div className="bill-link-band__inner">
        <h2 id="bill-link-band-title" className="bill-link-band__title">
          Check any Pakistan DISCO electricity bill
        </h2>
        <p className="bill-link-band__text">
          Use your 14-digit reference number on the home checker, or jump straight to the DISCO that bills your address.
        </p>
        <div className="bill-link-band__actions">
          <Link href="/#bill-search" className="bill-link-band__cta">
            Open bill checker
          </Link>
          <Link href="/tariff" className="bill-link-band__ghost">
            Understand your bill
          </Link>
          <Link href="/pay" className="bill-link-band__ghost">
            Ways to pay
          </Link>
          <Link href="/tools/electricity-bill-calculator" className="bill-link-band__ghost">
            Estimate my bill
          </Link>
        </div>

        {region && region.siblingIds.length > 0 && (
          <div className="bill-link-band__group" aria-labelledby="bill-link-band-region">
            <h3 id="bill-link-band-region" className="bill-link-band__group-title">
              Other DISCOs in {region.label}
            </h3>
            <ul className="bill-link-band__list">
              {region.siblingIds.map((id) => {
                const d = DISCOS.find((x) => x.id === id);
                if (!d) return null;
                return (
                  <li key={id}>
                    <Link href={billCheckLandingPath(id)}>{d.acronym} bill check</Link>
                  </li>
                );
              })}
            </ul>
          </div>
        )}
      </div>
    </section>
  );
}
