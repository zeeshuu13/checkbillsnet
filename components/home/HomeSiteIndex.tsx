import Link from "next/link";
import { getSitemapEntries } from "@/lib/seo/getSitemapEntries";
import { getSiteUrl } from "@/lib/seo/siteUrl";
import { getDiscoBySlug } from "@/lib/data/discos";
import { discoIdFromBillCheckSegment } from "@/lib/seo/billCheck";
import { parseMonthlySlug } from "@/lib/content/monthlyBillContent";

/**
 * Complete index of every indexable URL, rendered on the home page.
 *
 * Built from `getSitemapEntries()` rather than a hand-kept list, so a page that exists in the
 * sitemap cannot be missing here and vice versa — the two go out of sync the moment they are
 * maintained separately.
 *
 * ── Note on the trade-off ────────────────────────────────────────────────────
 * Putting several hundred links on the home page does give every page a path from the site's
 * strongest URL, which is the point. It also spreads that page's internal link equity thinly and
 * adds markup weight. The mitigation here is structure: links are grouped under real headings and
 * the whole block sits inside a collapsed `<details>`, so it costs a reader nothing while
 * remaining fully present in the HTML for a crawler — `<details>` content is parsed and followed
 * whether or not it is open.
 */

type Group = { heading: string; test: (p: string) => boolean };

/* Ordered — first matching group wins, so narrower tests must come first. */
const GROUPS: Group[] = [
  { heading: "Electricity bill check", test: (p) => /-bill-check$/.test(p) || p === "/" },
  { heading: "Company guides", test: (p) => /-bill-check\/(how-to-read|load-shedding|how-to-find-reference-number)$/.test(p) },
  { heading: "Monthly bill pages", test: (p) => /-bill-(january|february|march|april|may|june|july|august|september|october|november|december)/.test(p) },
  { heading: "New connections & applications", test: (p) => p.startsWith("/enc-services") || p.startsWith("/new-connection") || p.startsWith("/track-application") || p.startsWith("/change-application") || /-new-connection|-track-application|-change-application/.test(p) },
  { heading: "Complaints & offices", test: (p) => p.startsWith("/complaints") || p.startsWith("/offices") },
  { heading: "Tariff, subsidy & payment", test: (p) => p.startsWith("/tariff") || p.startsWith("/pay") || p.startsWith("/cross-subsidy-program") || p.startsWith("/k-electric-subsidy") || p.startsWith("/qr-code-cross-subsidy") },
  { heading: "Gas", test: (p) => p.includes("sngpl") || p.includes("gas-bill") },
  { heading: "Water", test: (p) => p.startsWith("/water-bill-check") },
  { heading: "Broadband", test: (p) => p.startsWith("/internet-bill-check") },
  { heading: "Calculators", test: (p) => p.startsWith("/tools") },
  { heading: "Solar & net metering", test: (p) => p.startsWith("/guides/solar") },
  { heading: "Articles", test: (p) => p.startsWith("/blog") },
  { heading: "Reference desk", test: (p) => p.startsWith("/resources") || p.startsWith("/help") },
  { heading: "Urdu (اردو)", test: (p) => p === "/ur" || p.startsWith("/ur/") },
  { heading: "About & legal", test: (p) => p.startsWith("/about") || p.startsWith("/contact") || p.startsWith("/privacy") || p.startsWith("/terms") || p.startsWith("/disclaimer") || p.startsWith("/sitemap") },
];

/**
 * Topic-style label for known page patterns — what the page is actually about, rather than a
 * mechanical title-case of its last URL segment. Falls back to {@link labelFor} for anything that
 * doesn't match a known pattern. The href stays exactly the path passed in either way.
 */
function topicLabelFor(path: string): string {
  const last = path.replace(/\/$/, "").split("/").filter(Boolean).pop() ?? "";

  const month = parseMonthlySlug(last);
  if (month) {
    return `${month.month.name}${month.year ? ` ${month.year}` : ""} electricity bill check`;
  }

  const discoBillCheckMatch = last.match(/^([a-z]+)-bill-check$/);
  if (discoBillCheckMatch) {
    const id = discoIdFromBillCheckSegment(last);
    const disco = id ? getDiscoBySlug(id) : null;
    if (disco) return `${disco.acronym} bill check — ${disco.name}`;
  }

  const guideMatch = path.match(/^\/([a-z]+)-bill-check\/(how-to-read|load-shedding|how-to-find-reference-number)$/);
  if (guideMatch) {
    const id = discoIdFromBillCheckSegment(`${guideMatch[1]}-bill-check`);
    const disco = id ? getDiscoBySlug(id) : null;
    if (disco) {
      if (guideMatch[2] === "how-to-read") return `How to read your ${disco.acronym} bill`;
      if (guideMatch[2] === "load-shedding") return `${disco.acronym} load shedding schedule`;
      return `Find your ${disco.acronym} reference number`;
    }
  }

  const perDiscoMatch = path.match(/^\/(complaints|offices|enc-services)\/([a-z]+)$/);
  if (perDiscoMatch) {
    const disco = getDiscoBySlug(perDiscoMatch[2]);
    if (disco) {
      const kind = perDiscoMatch[1] === "complaints" ? "complaints & helpline"
        : perDiscoMatch[1] === "offices" ? "office directory"
        : "new connection (ENC) services";
      return `${disco.acronym} ${kind}`;
    }
  }

  return labelFor(path);
}

/** Turns a path into a readable label without needing a per-URL title table. */
function labelFor(path: string): string {
  if (path === "/") return "Home";
  const last = path.replace(/\/$/, "").split("/").filter(Boolean).pop() ?? path;
  const words = last.replace(/-/g, " ").trim();
  /* Upper-case DISCO and provider acronyms rather than title-casing them into "Mepco". */
  return words
    .split(" ")
    .map((w) =>
      /^(mepco|lesco|fesco|iesco|gepco|pesco|hesco|sepco|qesco|tesco|hazeco|sngpl|ssgc|wasa|kwsb|ptcl|fpa|gst|css|enc|nepra|pitc|wapda|tou|lps|qr)$/i.test(w)
        ? w.toUpperCase()
        : w,
    )
    .join(" ")
    .replace(/^./, (c) => c.toUpperCase());
}

export function HomeSiteIndex() {
  const base = getSiteUrl();
  const paths = [
    ...new Set(
      getSitemapEntries()
        .map((e) => String(e.url).replace(base, ""))
        .map((p) => (p === "" ? "/" : p))
        /* Bill result pages carry noindex — linking them from here would contradict that. */
        .filter((p) => !/\/bill$/.test(p)),
    ),
  ].sort();

  const buckets = GROUPS.map((g) => ({ heading: g.heading, items: [] as string[] }));
  const other: string[] = [];

  for (const p of paths) {
    const i = GROUPS.findIndex((g) => g.test(p));
    if (i === -1) other.push(p);
    else buckets[i].items.push(p);
  }
  if (other.length) buckets.push({ heading: "Everything else", items: other });

  const total = paths.length;

  return (
    <section className="section hp-index" aria-labelledby="site-index-title">
      <div className="section-inner">
        <details className="hp-index__wrap">
          <summary className="hp-index__summary">
            <span className="hp-index__summary-text">
              <span className="eyebrow">Full index</span>
              <span id="site-index-title" className="hp-index__title">
                Every page on this site
              </span>
              <span className="hp-index__count">{total} pages, grouped by what they are for</span>
            </span>
            <span className="hp-index__chev" aria-hidden />
          </summary>

          <div className="hp-index__grid">
            {buckets
              .filter((b) => b.items.length)
              .map((b) => (
                <nav key={b.heading} className="hp-index__col" aria-label={b.heading}>
                  <h3 className="hp-index__heading">
                    {b.heading}
                    <span className="hp-index__n">{b.items.length}</span>
                  </h3>
                  <ul className="hp-index__list">
                    {b.items.map((p) => (
                      <li key={p}>
                        <Link href={p}>{topicLabelFor(p)}</Link>
                      </li>
                    ))}
                  </ul>
                </nav>
              ))}
          </div>
        </details>
      </div>
    </section>
  );
}
