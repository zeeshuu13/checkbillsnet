import type { Metadata } from "next";
import Link from "next/link";
import { SiteWideFaqSection } from "@/components/layout/SiteWideFaqSection";
import { PageSeoBlocks } from "@/components/seo/PageSeoBlocks";
import { BLOG_POSTS } from "@/lib/content/blogPosts";
import { SITE_WIDE_FAQ_ITEMS } from "@/lib/content/siteWideFaq";
import { SOLAR_GUIDES } from "@/lib/content/solarGuides";
import { DISCOS } from "@/lib/data/discos";
import { billCheckLandingPath } from "@/lib/seo/billCheck";
import { publicIndexOgTwitter } from "@/lib/seo/ogTwitter";
import { getSiteUrl, getSitemapXmlUrl } from "@/lib/seo/siteUrl";

const PAGE_TITLE = "Sitemap — All Pages";
const PAGE_DESC =
  "Browse every public page on CheckBills.net — bill checkers for all DISCOs, guides, tools, and legal pages.";

const base = getSiteUrl();
const sitemapXmlUrl = getSitemapXmlUrl();

export const metadata: Metadata = {
  title: PAGE_TITLE,
  description: PAGE_DESC,
  other: { publisher: "CheckBills.net" },
  alternates: { canonical: `${base}/sitemap` },
  ...publicIndexOgTwitter("/sitemap", PAGE_TITLE, PAGE_DESC, "website"),
};

const FAQ_LD = SITE_WIDE_FAQ_ITEMS.map((x) => ({
  question: x.question,
  answer: x.answer,
}));

const MAIN_LINKS = [
  { href: "/", label: "Home" },
  { href: "/#bill-search", label: "Bill checker (reference lookup)" },
  { href: "/about", label: "About us" },
  { href: "/about/editorial-team", label: "Editorial team" },
  { href: "/about/editorial-standards", label: "Editorial standards" },
  { href: "/contact", label: "Contact" },
] as const;

const TOOL_HELP = [
  { href: "/tools/electricity-bill-calculator", label: "Electricity bill calculator" },
  { href: "/tools/gas-bill-calculator", label: "Gas bill calculator" },
  { href: "/help/electricity-problems-solutions", label: "Problems & solutions" },
  { href: "/blog", label: "Blog — guides & articles" },
] as const;

const RESOURCE_LINKS = [
  { href: "/resources", label: "Resources hub" },
  { href: "/resources/wapda-offices-pakistan", label: "WAPDA & regional offices" },
  { href: "/resources/electricity-customer-care", label: "Customer care & complaints" },
  { href: "/resources/pakistan-electricity-sector", label: "Pakistan electricity sector" },
] as const;

const TARIFF_LINKS = [
  { href: "/tariff", label: "Tariff & slabs hub" },
  { href: "/tariff/protected-unprotected-consumer", label: "Protected vs unprotected consumer" },
  { href: "/tariff/slab-benefit-explained", label: "Slab benefit explained" },
  { href: "/tariff/fpa-fuel-price-adjustment", label: "FPA — fuel price adjustment" },
  { href: "/tariff/tv-fee-gst-trs", label: "TV fee, GST & TRS" },
] as const;

const PAY_LINKS = [
  { href: "/pay", label: "Ways to pay hub" },
  { href: "/pay/jazzcash", label: "JazzCash" },
  { href: "/pay/easypaisa", label: "Easypaisa" },
  { href: "/pay/bank-app", label: "Bank app" },
  { href: "/pay/1link", label: "1Link" },
  { href: "/pay/atm", label: "ATM" },
] as const;

const COMPLAINT_LINKS = [
  { href: "/complaints", label: "Complaints & helplines hub" },
  { href: "/offices", label: "DISCO offices hub" },
] as const;

const CONNECTION_LINKS = [
  { href: "/enc-services", label: "ENC services hub" },
  { href: "/new-connection", label: "New connection" },
  { href: "/enc-services/new-connection", label: "ENC — apply for new connection" },
  { href: "/change-application", label: "Change application" },
  { href: "/enc-services/change-application", label: "ENC — change application" },
  { href: "/track-application", label: "Track application" },
  { href: "/enc-services/track-application", label: "ENC — track application" },
  { href: "/enc-services/print-demand-notice", label: "Print demand notice" },
  { href: "/enc-services/pay-demand-notice", label: "Pay demand notice" },
  { href: "/enc-services/upload-demand-notice", label: "Upload demand notice" },
  { href: "/enc-services/print-form", label: "Print application form" },
] as const;

const GAS_LINKS = [
  { href: "/gas-bill-online", label: "Gas bill online" },
  { href: "/sngpl-bill-check", label: "SNGPL bill check" },
  { href: "/tools/gas-bill-calculator", label: "Gas bill calculator" },
] as const;

const LEGAL_LINKS = [
  { href: "/privacy", label: "Privacy policy" },
  { href: "/terms", label: "Terms & conditions" },
  { href: "/disclaimer", label: "Disclaimer" },
] as const;

export default function SitemapPage() {
  const blogSorted = [...BLOG_POSTS].sort((a, b) => a.title.localeCompare(b.title));
  const solarSorted = [...SOLAR_GUIDES].sort((a, b) => a.title.localeCompare(b.title));

  return (
    <>
      <PageSeoBlocks
        path="/sitemap"
        name={PAGE_TITLE}
        description={PAGE_DESC}
        breadcrumb={[
          { name: "Home", path: "/" },
          { name: "Sitemap", path: "/sitemap" },
        ]}
        faq={FAQ_LD}
      />
      <div className="sitemap-page">
        <nav className="breadcrumb blog-post__breadcrumb" aria-label="Breadcrumb">
          <ol className="breadcrumb__list">
            <li>
              <Link href="/">Home</Link>
            </li>
            <li aria-current="page">Sitemap</li>
          </ol>
        </nav>

        <header className="sitemap-page__hero">
          <h1 className="sitemap-page__title">Sitemap</h1>
          <p className="sitemap-page__lead">
            A curated index of every public page on CheckBills.net—bill checkers for all DISCOs, guides,
            solar explainers, tools, and legal documents. For crawlers and SEO tools, use the machine-readable{" "}
            <a href={sitemapXmlUrl} className="sitemap-page__xml-link">
              XML sitemap
            </a>
            .
          </p>
        </header>

        <div className="sitemap-page__cols">
          <section className="sitemap-page__section" aria-labelledby="sitemap-main">
            <h2 id="sitemap-main" className="sitemap-page__h2">
              Main
            </h2>
            <ul className="sitemap-page__list">
              {MAIN_LINKS.map((l) => (
                <li key={l.href}>
                  <Link href={l.href}>{l.label}</Link>
                </li>
              ))}
            </ul>
          </section>

          <section className="sitemap-page__section" aria-labelledby="sitemap-tools">
            <h2 id="sitemap-tools" className="sitemap-page__h2">
              Tools &amp; help
            </h2>
            <ul className="sitemap-page__list">
              {TOOL_HELP.map((l) => (
                <li key={l.href}>
                  <Link href={l.href}>{l.label}</Link>
                </li>
              ))}
            </ul>
          </section>

          <section className="sitemap-page__section" aria-labelledby="sitemap-resources">
            <h2 id="sitemap-resources" className="sitemap-page__h2">
              Resources
            </h2>
            <ul className="sitemap-page__list">
              {RESOURCE_LINKS.map((l) => (
                <li key={l.href}>
                  <Link href={l.href}>{l.label}</Link>
                </li>
              ))}
            </ul>
          </section>

          <section className="sitemap-page__section" aria-labelledby="sitemap-tariff">
            <h2 id="sitemap-tariff" className="sitemap-page__h2">
              Tariff &amp; slabs
            </h2>
            <ul className="sitemap-page__list">
              {TARIFF_LINKS.map((l) => (
                <li key={l.href}>
                  <Link href={l.href}>{l.label}</Link>
                </li>
              ))}
            </ul>
          </section>

          <section className="sitemap-page__section" aria-labelledby="sitemap-pay">
            <h2 id="sitemap-pay" className="sitemap-page__h2">
              Ways to pay
            </h2>
            <ul className="sitemap-page__list">
              {PAY_LINKS.map((l) => (
                <li key={l.href}>
                  <Link href={l.href}>{l.label}</Link>
                </li>
              ))}
            </ul>
          </section>

          <section className="sitemap-page__section" aria-labelledby="sitemap-complaints">
            <h2 id="sitemap-complaints" className="sitemap-page__h2">
              Complaints &amp; offices
            </h2>
            <p className="sitemap-page__note">
              Per-DISCO complaint helplines and office directories — one page per company.
            </p>
            <ul className="sitemap-page__list">
              {COMPLAINT_LINKS.map((l) => (
                <li key={l.href}>
                  <Link href={l.href}>{l.label}</Link>
                </li>
              ))}
              {DISCOS.map((d) => (
                <li key={`complaints-${d.id}`}>
                  <Link href={`/complaints/${d.id}`}>{d.acronym} complaints</Link>
                  {" · "}
                  <Link href={`/offices/${d.id}`}>{d.acronym} offices</Link>
                </li>
              ))}
            </ul>
          </section>


          <section className="sitemap-page__section" aria-labelledby="sitemap-enc">
            <h2 id="sitemap-enc" className="sitemap-page__h2">
              New connection &amp; ENC
            </h2>
            <ul className="sitemap-page__list">
              {CONNECTION_LINKS.map((l) => (
                <li key={l.href}>
                  <Link href={l.href}>{l.label}</Link>
                </li>
              ))}
            </ul>
            <p className="sitemap-page__note">Per-DISCO ENC pages:</p>
            <ul className="sitemap-page__list sitemap-page__list--compact">
              {DISCOS.map((d) => (
                <li key={`enc-${d.id}`}>
                  <Link href={`/enc-services/${d.id}`}>{d.acronym} ENC services</Link>
                </li>
              ))}
            </ul>
          </section>

          <section className="sitemap-page__section" aria-labelledby="sitemap-gas">
            <h2 id="sitemap-gas" className="sitemap-page__h2">
              Gas bills
            </h2>
            <ul className="sitemap-page__list">
              {GAS_LINKS.map((l) => (
                <li key={l.href}>
                  <Link href={l.href}>{l.label}</Link>
                </li>
              ))}
            </ul>
          </section>

          <section className="sitemap-page__section" aria-labelledby="sitemap-solar">
            <h2 id="sitemap-solar" className="sitemap-page__h2">
              Solar guides
            </h2>
            <p className="sitemap-page__note">
              <Link href="/guides/solar">Solar guides hub</Link> — {SOLAR_GUIDES.length} articles
            </p>
            <ul className="sitemap-page__list sitemap-page__list--compact">
              {solarSorted.map((g) => (
                <li key={g.slug}>
                  <Link href={`/guides/solar/${g.slug}`}>{g.title}</Link>
                </li>
              ))}
            </ul>
          </section>

          <section className="sitemap-page__section sitemap-page__section--wide" aria-labelledby="sitemap-blog">
            <h2 id="sitemap-blog" className="sitemap-page__h2">
              Blog articles
            </h2>
            <ul className="sitemap-page__list sitemap-page__list--two-col">
              {blogSorted.map((p) => (
                <li key={p.slug}>
                  <Link href={`/blog/${p.slug}`}>{p.title}</Link>
                </li>
              ))}
            </ul>
          </section>

          <section className="sitemap-page__section sitemap-page__section--wide" aria-labelledby="sitemap-disco">
            <h2 id="sitemap-disco" className="sitemap-page__h2">
              DISCO bill check pages
            </h2>
            <p className="sitemap-page__note">
              Open your company page, then enter your reference number. Duplicate bill lookup uses the official
              PITC flow. Each DISCO also has a <em>How to read your bill</em>, <em>Find reference number</em>, and{" "}
              <em>Load shedding schedule</em> sub-page.
            </p>
            <ul className="sitemap-page__list sitemap-page__list--disco">
              {DISCOS.map((d) => (
                <li key={d.id}>
                  <Link href={billCheckLandingPath(d.id)}>
                    <strong>{d.acronym}</strong>
                    <span className="sitemap-page__disco-name"> — {d.name}</span>
                  </Link>
                  {" · "}
                  <Link href={`${billCheckLandingPath(d.id)}/how-to-read`}>how to read</Link>
                  {" · "}
                  <Link href={`${billCheckLandingPath(d.id)}/how-to-find-reference-number`}>reference number</Link>
                  {" · "}
                  <Link href={`${billCheckLandingPath(d.id)}/load-shedding`}>load shedding</Link>
                </li>
              ))}
            </ul>
          </section>

          <section className="sitemap-page__section" aria-labelledby="sitemap-legal">
            <h2 id="sitemap-legal" className="sitemap-page__h2">
              Legal &amp; trust
            </h2>
            <ul className="sitemap-page__list">
              {LEGAL_LINKS.map((l) => (
                <li key={l.href}>
                  <Link href={l.href}>{l.label}</Link>
                </li>
              ))}
            </ul>
          </section>
        </div>

        <div className="sitemap-page__footer">
          <p className="sitemap-page__machine">
            <strong>Machine-readable sitemap:</strong>{" "}
            <a href={sitemapXmlUrl}>{sitemapXmlUrl}</a>
          </p>
        </div>
      </div>
      <SiteWideFaqSection />
    </>
  );
}
