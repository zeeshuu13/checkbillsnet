import type { Metadata } from "next";
import Link from "next/link";
import { BillCheckInterlinkBand } from "@/components/interlink/BillCheckInterlinkBand";
import { SiteWideFaqSection } from "@/components/layout/SiteWideFaqSection";
import { PageSeoBlocks } from "@/components/seo/PageSeoBlocks";
import { SITE_WIDE_FAQ_ITEMS } from "@/lib/content/siteWideFaq";
import { publicIndexOgTwitter } from "@/lib/seo/ogTwitter";
import { getSiteUrl } from "@/lib/seo/siteUrl";

const PAGE_TITLE = "Pakistan Electricity Sector — WAPDA, DISCOs, NEPRA & PITC";
const PAGE_DESC =
  "Plain-language overview of generation, transmission, distribution, NEPRA tariffs, and the PITC bill portal—linked to CheckBills.net duplicate bill lookup.";

const base = getSiteUrl();

export const metadata: Metadata = {
  title: PAGE_TITLE,
  description: PAGE_DESC,
  other: { publisher: "CheckBills.net" },
  alternates: { canonical: `${base}/resources/pakistan-electricity-sector` },
  ...publicIndexOgTwitter("/resources/pakistan-electricity-sector", PAGE_TITLE, PAGE_DESC, "website"),
};

const FAQ_LD = SITE_WIDE_FAQ_ITEMS.map((x) => ({
  question: x.question,
  answer: x.answer,
}));

export default function PakistanElectricitySectorPage() {
  return (
    <>
      <PageSeoBlocks
        path="/resources/pakistan-electricity-sector"
        name={PAGE_TITLE}
        description={PAGE_DESC}
        breadcrumb={[
          { name: "Home", path: "/" },
          { name: "Resources", path: "/resources" },
          { name: "Electricity sector", path: "/resources/pakistan-electricity-sector" },
        ]}
        faq={FAQ_LD}
      />
      <article className="legal-page">
        <nav className="breadcrumb blog-post__breadcrumb" aria-label="Breadcrumb">
          <ol className="breadcrumb__list">
            <li>
              <Link href="/">Home</Link>
            </li>
            <li>
              <Link href="/resources">Resources</Link>
            </li>
            <li aria-current="page">Electricity sector</li>
          </ol>
        </nav>
        <h1 className="legal-page__title">Pakistan electricity sector (short guide)</h1>

        <h2 className="legal-page__h2">From power plant to your meter</h2>
        <p className="legal-page__p">
          Electricity is <strong>generated</strong> (hydro, thermal, renewables, etc.), sent over{" "}
          <strong>transmission</strong> lines, then delivered to homes and businesses by{" "}
          <strong>distribution companies (DISCOs)</strong>. Your monthly bill is produced under rules notified by{" "}
          <strong>NEPRA</strong> and implemented by your DISCO—including slab rates, surcharges, and taxes.
        </p>

        <h2 className="legal-page__h2">WAPDA in one sentence</h2>
        <p className="legal-page__p">
          <strong>WAPDA</strong> is closely associated with Pakistan&apos;s water &amp; power legacy and still
          matters for major hydropower and public-sector narratives—but everyday <strong>billing and customer
          service</strong> for most consumers happen through <strong>DISCOs</strong> and the{" "}
          <strong>PITC</strong> centralized bill system, not a single &quot;WAPDA counter&quot; for every city.
        </p>


        <h2 className="legal-page__h2">NEPRA &amp; tariffs</h2>
        <p className="legal-page__p">
          <strong>NEPRA</strong> (National Electric Power Regulatory Authority) sets and revises consumer
          tariffs and monitors performance. When people talk about <strong>slab rates</strong>,{" "}
          <strong>FPA</strong>, or <strong>protected vs unprotected</strong> domestic categories, those ideas
          come from NEPRA-style determinations that show up as line items on your bill.
        </p>

        <h2 className="legal-page__h2">PITC &amp; your duplicate bill</h2>
        <p className="legal-page__p">
          The <strong>Power Information Technology Company (PITC)</strong> runs the shared bill portal that
          DISCOs use. CheckBills.net forwards your <strong>reference number</strong> into that same ecosystem so
          you can open a <strong>duplicate bill</strong> quickly on mobile. Always verify amounts before paying.
        </p>

        <h2 className="legal-page__h2">Karachi note</h2>
        <p className="legal-page__p">
          <strong>K-Electric (KE)</strong> serves Karachi and adjoining areas and is <strong>not</strong> in the
          same PITC DISCO list as the 11 companies we cover on this site.
        </p>


        <h2 className="legal-page__h2">Explore</h2>
        <p className="legal-page__p">
          <Link href="/#bill-search" className="seo-tool-page__link">
            Check electricity bill
          </Link>
          {" · "}
          <Link href="/resources/wapda-offices-pakistan" className="seo-tool-page__link">
            WAPDA &amp; DISCO offices
          </Link>
          {" · "}
          <Link href="/tools/electricity-bill-calculator" className="seo-tool-page__link">
            Bill calculator
          </Link>
          {" · "}
          <Link href="/blog/understanding-electricity-bill-pakistan" className="seo-tool-page__link">
            Understand your bill
          </Link>
        </p>
      </article>
      <BillCheckInterlinkBand />
      <SiteWideFaqSection />
    </>
  );
}
