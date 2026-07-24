import type { Metadata } from "next";
import Link from "next/link";
import { BillCheckInterlinkBand } from "@/components/interlink/BillCheckInterlinkBand";
import { SiteWideFaqSection } from "@/components/layout/SiteWideFaqSection";
import { PageSeoBlocks } from "@/components/seo/PageSeoBlocks";
import { SITE_WIDE_FAQ_ITEMS } from "@/lib/content/siteWideFaq";
import { publicIndexOgTwitter } from "@/lib/seo/ogTwitter";
import { getSiteUrl } from "@/lib/seo/siteUrl";

const PAGE_TITLE = "Electricity Bill Resources — WAPDA, DISCOs & Tools";
const PAGE_DESC =
  "Guides to WAPDA and DISCO offices, customer care, Pakistan’s power sector, and our electricity bill calculator. Linked to free duplicate bill check on CheckBills.net.";

const base = getSiteUrl();

export const metadata: Metadata = {
  title: PAGE_TITLE,
  description: PAGE_DESC,
  other: { publisher: "CheckBills.net" },
  alternates: { canonical: `${base}/resources` },
  ...publicIndexOgTwitter("/resources", PAGE_TITLE, PAGE_DESC, "website"),
};

const FAQ_LD = SITE_WIDE_FAQ_ITEMS.map((x) => ({
  question: x.question,
  answer: x.answer,
}));

const CARDS = [
  {
    href: "/resources/wapda-offices-pakistan",
    title: "WAPDA & regional offices",
    desc: "How WAPDA fits with DISCOs, where to look for subdivision (SDO) contacts, and city-level context.",
  },
  {
    href: "/resources/electricity-customer-care",
    title: "Customer care & complaints",
    desc: "How to reach your DISCO for outages, wrong readings, and billing — and what belongs on your printed bill.",
  },
  {
    href: "/resources/pakistan-electricity-sector",
    title: "Pakistan electricity sector",
    desc: "Short overview: generation, transmission, distribution (DISCOs), NEPRA, and the PITC bill portal.",
  },
  {
    href: "/guides/solar",
    title: "Solar tariffs, net metering & savings",
    desc: "22+ guides: commercial & industrial tariffs, NEPRA net metering, solar plates (panels), inverters, bill savings, and safety.",
  },
  {
    href: "/tools/electricity-bill-calculator",
    title: "Bill calculator (units → PKR)",
    desc: "Rough domestic estimate from kWh. Illustrative slabs — not a substitute for your official bill.",
  },
  {
    href: "/help/electricity-problems-solutions",
    title: "Problems & solutions",
    desc: "High bills, missing reference, load errors, FPA, outages — practical answers linked to official bill check.",
  },
  {
    href: "/blog",
    title: "Guides & articles",
    desc: "FPA, payment methods, slab rates, peak hours, and how to check bills online.",
  },
  {
    href: "/#bill-search",
    title: "Check your bill",
    desc: "Enter your reference number and open the official PITC duplicate for any major DISCO.",
  },
] as const;

export default function ResourcesHubPage() {
  return (
    <>
      <PageSeoBlocks
        path="/resources"
        name={PAGE_TITLE}
        description={PAGE_DESC}
        breadcrumb={[
          { name: "Home", path: "/" },
          { name: "Resources", path: "/resources" },
        ]}
        faq={FAQ_LD}
      />
      <div className="resource-hub">
        <nav className="breadcrumb blog-post__breadcrumb" aria-label="Breadcrumb">
          <ol className="breadcrumb__list">
            <li>
              <Link href="/">Home</Link>
            </li>
            <li aria-current="page">Resources</li>
          </ol>
        </nav>
        <h1 className="resource-hub__title">Electricity bill resources</h1>
        <p className="resource-hub__lead">
          Educational pages about <strong>WAPDA</strong>, <strong>DISCO</strong> offices,{" "}
          <strong>customer care</strong>, and tools like our <strong>units-based bill estimate</strong>. Every
          page links back to the free <Link href="/#bill-search" className="seo-tool-page__link">bill checker</Link>.
        </p>

        <div className="resource-hub__grid">
          {CARDS.map((c) => (
            <Link key={c.href} href={c.href} className="resource-hub__card">
              <h2 className="resource-hub__card-title">{c.title}</h2>
              <p className="resource-hub__card-desc">{c.desc}</p>
              <span className="resource-hub__card-cta">Open →</span>
            </Link>
          ))}
        </div>

      </div>
      <BillCheckInterlinkBand />
      <SiteWideFaqSection />
    </>
  );
}
