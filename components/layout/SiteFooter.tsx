import Link from "next/link";
import Image from "next/image";
import { NotifyOptIn } from "@/components/notify/NotifyOptIn";
import { IconArrowRight, IconExternal } from "@/components/icons/SvgIcon";
import { DISCOS } from "@/lib/data/discos";
import { billCheckLandingPath } from "@/lib/seo/billCheck";
import { getSitemapXmlUrl } from "@/lib/seo/siteUrl";
import { SITE_BUILD_ID, SITE_UPDATE_NOTE } from "@/lib/siteBuild";

/** Link groups, kept as data so the column layout can change without touching markup. */
const GROUPS: ReadonlyArray<{ heading: string; links: ReadonlyArray<{ href: string; label: string }> }> = [
  {
    heading: "Look up a bill",
    links: [
      { href: "/#bill-search", label: "Electricity" },
      { href: "/sngpl-bill-check", label: "Sui Northern gas" },
      { href: "/gas-bill-online", label: "Gas, all providers" },
      { href: "/water-bill-check", label: "Water (WASA, KWSB)" },
      { href: "/internet-bill-check", label: "Broadband" },
    ],
  },
  {
    heading: "Work out the cost",
    links: [
      { href: "/bill-decoder", label: "Bill decoder" },
      { href: "/tools/electricity-bill-calculator", label: "Electricity estimator" },
      { href: "/tools/gas-bill-calculator", label: "Gas estimator" },
      { href: "/tariff", label: "Rates & slab bands" },
      { href: "/cross-subsidy-program", label: "Protected tariff scheme" },
      { href: "/k-electric-subsidy", label: "K-Electric lifeline rate" },
    ],
  },
  {
    heading: "Get something done",
    links: [
      { href: "/discos", label: "DISCO directory" },
      { href: "/pay", label: "Paying the bill" },
      { href: "/enc-services", label: "Getting connected" },
      { href: "/track-application", label: "Track an application" },
      { href: "/complaints", label: "Raising a complaint" },
      { href: "/offices", label: "Office directory" },
    ],
  },
  {
    heading: "Read up",
    links: [
      { href: "/blog", label: "Articles" },
      { href: "/guides/solar", label: "Solar & net metering" },
      { href: "/resources", label: "Explained" },
      { href: "/reference-desk", label: "Reference desk" },
      { href: "/help/electricity-problems-solutions", label: "Troubleshooting" },
      { href: "/resources/pakistan-electricity-sector", label: "How the sector works" },
    ],
  },
];

const LEGAL: ReadonlyArray<{ href: string; label: string }> = [
  { href: "/privacy", label: "Privacy" },
  { href: "/terms", label: "Terms" },
  { href: "/disclaimer", label: "Disclaimer" },
  { href: "/about", label: "Who runs this" },
  { href: "/contact", label: "Contact" },
  { href: "/sitemap", label: "Site index" },
];

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer no-print">
      {/* Closing call to action, on its own band above the footer proper. */}
      <div className="site-footer__cta">
        <div className="site-footer__cta-inner">
          <p className="site-footer__cta-text">
            Reference number to hand? That is the whole requirement.
          </p>
          <Link href="/#bill-search" className="site-footer__cta-btn">
            Open a bill <IconArrowRight size={16} />
          </Link>
        </div>
      </div>

      {/* Company marks get their own row — eleven near-identical names are far easier to pick
          from as a visual grid than as another column of text links. */}
      <div className="site-footer__discos">
        <div className="site-footer__discos-inner">
          <p className="site-footer__discos-label">Every distribution company</p>
          <ul className="site-footer__discos-grid">
            {DISCOS.map((d) => (
              <li key={d.id}>
                <Link
                  href={billCheckLandingPath(d.id)}
                  className="site-footer__disco"
                  title={d.name}
                >
                  {/* 128x128 source rendered at 30px — let the optimizer resize it. */}
                  <Image src={`/disco/${d.id}.png`} alt="" aria-hidden="true" width={30} height={30} loading="lazy" />
                  <span>{d.acronym}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="site-footer__inner">
        <div className="site-footer__top">
          <div className="site-footer__brand">
            <Link href="/" className="site-footer__brand-link">
              <Image
                src="/checkbills-net-icon.png"
                alt=""
                aria-hidden="true"
                width={36}
                height={36}
                className="site-footer__mark"
              />
              <span className="site-footer__wordmark">
                checkbills<span className="site-footer__wordmark-tld">.net</span>
              </span>
            </Link>
            <p className="site-footer__lead">
              A free way to pull the duplicate of an electricity bill anywhere in Pakistan. Nothing
              to register for; the document is fetched from the official{" "}
              <a
                href="https://bill.pitc.com.pk/"
                target="_blank"
                rel="noopener noreferrer"
                className="site-footer__inline-link"
              >
                PITC portal <IconExternal size={13} />
              </a>{" "}
              and shown to you as-is.
            </p>

            <NotifyOptIn buildId={SITE_BUILD_ID} updateNote={SITE_UPDATE_NOTE} compact />
          </div>

          <div className="site-footer__cols">
            {GROUPS.map((g) => (
              <nav key={g.heading} aria-label={g.heading}>
                {/*
                  h2, not h3: these are top-level groups inside the footer landmark, and on
                  pages whose only other heading is the h1 (the ENC tool pages, where the
                  tool component owns the h1) an h3 here produced an h1 -> h3 skip.
                */}
                <h2 className="site-footer__heading">{g.heading}</h2>
                <ul className="site-footer__links">
                  {g.links.map((l) => (
                    <li key={l.href}>
                      <Link href={l.href}>{l.label}</Link>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
          </div>
        </div>

        <div className="site-footer__bottom">
          <p className="site-footer__legal">
            <strong>Not a government service.</strong> CheckBills.net is an independent tool with no
            affiliation to WAPDA, NEPRA, PITC, any distribution company or the Government of
            Pakistan. We display the bill the official system returns and cannot alter, dispute or
            access an account. Outages, metering faults and disputed amounts go to your own
            distribution company.
          </p>
          <ul className="site-footer__legal-links">
            {LEGAL.map((l) => (
              <li key={l.href}>
                <Link href={l.href}>{l.label}</Link>
              </li>
            ))}
            <li>
              <a href={getSitemapXmlUrl()}>XML sitemap</a>
            </li>
            <li>
              <Link href="/ur" hrefLang="ur" className="site-footer__legal-urdu">
                اردو
              </Link>
            </li>
          </ul>
          <p className="site-footer__copy">© {year} CheckBills.net</p>
        </div>
      </div>
    </footer>
  );
}
