import Link from "next/link";
import Image from "next/image";
import { DISCOS } from "@/lib/data/discos";
import { billCheckLandingPath } from "@/lib/seo/billCheck";
import { getSitemapXmlUrl } from "@/lib/seo/siteUrl";

export function SiteFooter() {
  return (
    <footer className="site-footer no-print">
      <div className="site-footer__inner">
        <div className="site-footer__top">
          <div className="site-footer__brand">
            <Link href="/" className="site-footer__brand-link">
              <Image
                src="/checkbills-net-mark.svg"
                alt=""
                aria-hidden="true"
                width={34}
                height={34}
                className="site-footer__mark"
              />
              <span className="site-footer__wordmark">
                checkbills<span className="site-footer__wordmark-tld">.net</span>
              </span>
            </Link>
            <p className="site-footer__lead">
              A free way to pull the duplicate of an electricity bill anywhere in Pakistan — MEPCO,
              LESCO, FESCO, IESCO and the rest. Nothing to register for; the document itself is
              fetched from the official{" "}
              <a
                href="https://bill.pitc.com.pk/"
                target="_blank"
                rel="noopener noreferrer"
                className="site-footer__inline-link"
              >
                PITC
              </a>{" "}
              portal and shown to you as-is.
            </p>
          </div>

          <nav aria-label="Bill guides and tools">
            <h3 className="site-footer__heading">Bill &amp; guides</h3>
            <ul className="site-footer__links site-footer__links--stack">
              <li>
                <Link href="/#bill-search">Check bill</Link>
              </li>
              <li>
                <Link href="/blog">Guides &amp; articles</Link>
              </li>
              <li>
                <Link href="/tools/electricity-bill-calculator">Bill calculator</Link>
              </li>
              <li>
                <Link href="/resources">Resources</Link>
              </li>
              <li>
                <Link href="/help/electricity-problems-solutions">Problems &amp; solutions</Link>
              </li>
              <li>
                <Link href="/blog/how-to-reduce-electricity-bill-pakistan">Save on bills</Link>
              </li>
            </ul>
          </nav>

          <nav aria-label="Utility topics">
            <h3 className="site-footer__heading">Topics</h3>
            <ul className="site-footer__links site-footer__links--stack">
              <li>
                <Link href="/cross-subsidy-program">Cross Subsidy Program</Link>
              </li>
              <li>
                <Link href="/tariff">Tariff &amp; slabs</Link>
              </li>
              <li>
                <Link href="/pay">Ways to pay</Link>
              </li>
              <li>
                <Link href="/complaints">Complaints &amp; helplines</Link>
              </li>
              <li>
                <Link href="/offices">DISCO offices</Link>
              </li>
              <li>
                <Link href="/enc-services">New connection (ENC)</Link>
              </li>
              <li>
                <Link href="/track-application">Track application</Link>
              </li>
            </ul>
          </nav>

          <nav aria-label="Gas, water and internet bills">
            <h3 className="site-footer__heading">Gas bills</h3>
            <ul className="site-footer__links site-footer__links--stack">
              <li>
                <Link href="/gas-bill-online">Gas bill online</Link>
              </li>
              <li>
                <Link href="/sngpl-bill-check">SNGPL bill check</Link>
              </li>
              <li>
                <Link href="/tools/gas-bill-calculator">Gas bill calculator</Link>
              </li>
            </ul>
          </nav>

          <nav aria-label="All DISCO bill checkers">
            <h3 className="site-footer__heading">All bill checkers</h3>
            <ul className="site-footer__links site-footer__disco-grid">
              {DISCOS.map((d) => (
                <li key={d.id}>
                  <Link href={billCheckLandingPath(d.id)}>{d.acronym} bill check</Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Company information">
            <h3 className="site-footer__heading">Company</h3>
            <ul className="site-footer__links site-footer__links--stack">
              <li>
                <Link href="/about">About us</Link>
              </li>
              <li>
                <Link href="/about/editorial-team">Editorial team</Link>
              </li>
              <li>
                <Link href="/about/editorial-standards">Editorial standards</Link>
              </li>
              <li>
                <Link href="/contact">Contact</Link>
              </li>
            </ul>
          </nav>

          <nav aria-label="Legal and trust">
            <h3 className="site-footer__heading">Legal &amp; trust</h3>
            <ul className="site-footer__links site-footer__links--stack">
              <li>
                <Link href="/privacy">Privacy policy</Link>
              </li>
              <li>
                <Link href="/terms">Terms &amp; conditions</Link>
              </li>
              <li>
                <Link href="/disclaimer">Disclaimer</Link>
              </li>
              <li>
                <Link href="/sitemap">Sitemap</Link>
              </li>
              <li>
                <a href={getSitemapXmlUrl()}>XML sitemap</a>
              </li>
            </ul>
          </nav>
        </div>

        <div className="site-footer__bottom">
          <p className="site-footer__legal">
            © {new Date().getFullYear()} CheckBills.net. An independent bill-lookup tool — we are
            not a DISCO, not WAPDA, and not part of any government body. The reference number we
            ask for is the 10–14 digit figure printed on your own bill. Anything to do with your
            actual account — outages, a suspect meter, a disputed amount — has to go to your
            distribution company; we cannot change or see account records.
          </p>
        </div>
      </div>
    </footer>
  );
}
