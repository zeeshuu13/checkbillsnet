import type { Metadata } from "next";
import Link from "next/link";
import { BillCheckInterlinkBand } from "@/components/interlink/BillCheckInterlinkBand";
import { SiteWideFaqSection } from "@/components/layout/SiteWideFaqSection";
import { PageSeoBlocks } from "@/components/seo/PageSeoBlocks";
import { SITE_WIDE_FAQ_ITEMS } from "@/lib/content/siteWideFaq";
import { SOLAR_GUIDES } from "@/lib/content/solarGuides";
import { publicIndexOgTwitter } from "@/lib/seo/ogTwitter";
import { getSiteUrl } from "@/lib/seo/siteUrl";

const PAGE_TITLE = "Solar Electricity Guides — Tariffs, Net Metering & Savings | Pakistan";
const PAGE_DESC =
  "Educational guides on solar tariffs, commercial and industrial electricity categories, net metering policy, solar plates (panels), inverters, bill savings, and safety—aligned with how Pakistani DISCO bills work.";

const base = getSiteUrl();

export const metadata: Metadata = {
  title: PAGE_TITLE,
  description: PAGE_DESC,
  other: { publisher: "CheckBills.net" },
  alternates: { canonical: `${base}/guides/solar` },
  ...publicIndexOgTwitter("/guides/solar", PAGE_TITLE, PAGE_DESC, "website"),
};

const FAQ_LD = SITE_WIDE_FAQ_ITEMS.map((x) => ({
  question: x.question,
  answer: x.answer,
}));

export default function SolarGuidesHubPage() {
  const sorted = [...SOLAR_GUIDES].sort((a, b) => a.title.localeCompare(b.title));

  return (
    <>
      <PageSeoBlocks
        path="/guides/solar"
        name={PAGE_TITLE}
        description={PAGE_DESC}
        breadcrumb={[
          { name: "Home", path: "/" },
          { name: "Solar guides", path: "/guides/solar" },
        ]}
        faq={FAQ_LD}
      />
      <div className="resource-hub">
        <nav className="breadcrumb blog-post__breadcrumb" aria-label="Breadcrumb">
          <ol className="breadcrumb__list">
            <li>
              <Link href="/">Home</Link>
            </li>
            <li aria-current="page">Solar guides</li>
          </ol>
        </nav>
        <h1 className="resource-hub__title">Solar electricity guides for Pakistan</h1>
        <p className="resource-hub__lead">
          Independent, consumer-focused explainers on <strong>solar tariffs</strong>,{" "}
          <strong>commercial &amp; industrial</strong> bill logic, <strong>net metering</strong>,{" "}
          <strong>solar plates (panels)</strong>, inverters, savings, and safety. These pages are
          educational—always confirm rules with your DISCO and the latest NEPRA notifications before you
          buy equipment.
        </p>

        <div className="resource-hub__grid">
          {sorted.map((g) => (
            <Link key={g.slug} href={`/guides/solar/${g.slug}`} className="resource-hub__card">
              <h2 className="resource-hub__card-title">{g.title}</h2>
              <p className="resource-hub__card-desc">{g.description}</p>
              <span className="resource-hub__card-cta">Read guide →</span>
            </Link>
          ))}
        </div>
        <p className="legal-page__p" style={{ marginTop: "2rem" }}>
          <Link href="/resources">All resources</Link>
          {" · "}
          <Link href="/blog">Blog</Link>
          {" · "}
          <Link href="/#bill-search">Check your bill</Link>
        </p>
      </div>
      <BillCheckInterlinkBand />
      <SiteWideFaqSection />
    </>
  );
}
