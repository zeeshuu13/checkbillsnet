import type { Metadata } from "next";
import Link from "next/link";
import { BillCheckInterlinkBand } from "@/components/interlink/BillCheckInterlinkBand";
import { SiteWideFaqSection } from "@/components/layout/SiteWideFaqSection";
import { PageSeoBlocks } from "@/components/seo/PageSeoBlocks";
import { WebApplicationJsonLd } from "@/components/seo/WebApplicationJsonLd";
import { ElectricityBillCalculator } from "@/components/tools/ElectricityBillCalculator";
import { SITE_WIDE_FAQ_ITEMS } from "@/lib/content/siteWideFaq";
import { publicIndexOgTwitter } from "@/lib/seo/ogTwitter";
import { getSiteUrl } from "@/lib/seo/siteUrl";

const PAGE_TITLE = "Electricity Bill Calculator 2026 — Free Units to PKR Estimate";
const PAGE_DESC =
  "Free electricity bill calculator for Pakistan — enter kWh units for an instant PKR estimate with GST. Illustrative only; compare with your official bill.";

const base = getSiteUrl();

export const metadata: Metadata = {
  title: PAGE_TITLE,
  description: PAGE_DESC,
  other: { publisher: "CheckBills.net" },
  alternates: { canonical: `${base}/tools/electricity-bill-calculator` },
  ...publicIndexOgTwitter("/tools/electricity-bill-calculator", PAGE_TITLE, PAGE_DESC, "website"),
};

const FAQ_LD = SITE_WIDE_FAQ_ITEMS.map((x) => ({
  question: x.question,
  answer: x.answer,
}));

export default function ElectricityBillCalculatorPage() {
  return (
    <>
      <PageSeoBlocks
        path="/tools/electricity-bill-calculator"
        name={PAGE_TITLE}
        description={PAGE_DESC}
        breadcrumb={[
          { name: "Home", path: "/" },
          { name: "Resources", path: "/resources" },
          { name: "Bill calculator", path: "/tools/electricity-bill-calculator" },
        ]}
        faq={FAQ_LD}
      />
      <WebApplicationJsonLd />
      <article className="tool-page">
        <nav className="breadcrumb blog-post__breadcrumb" aria-label="Breadcrumb">
          <ol className="breadcrumb__list">
            <li>
              <Link href="/">Home</Link>
            </li>
            <li>
              <Link href="/resources">Resources</Link>
            </li>
            <li aria-current="page">Bill calculator</li>
          </ol>
        </nav>
        <h1 className="tool-page__title">Electricity bill calculator (estimate)</h1>
        <p className="tool-page__lead">
          Enter <strong>monthly units (kWh)</strong> to see a <strong>rough PKR estimate</strong> using
          progressive domestic-style slabs and illustrative taxes/surcharges. Your real bill also
          depends on your DISCO, meter type, TOU, exact NEPRA tariff, and monthly FPA — always use your{" "}
          <Link href="/#bill-search" className="seo-tool-page__link">
            official duplicate bill
          </Link>{" "}
          before paying.
        </p>
        <ElectricityBillCalculator />
        <div className="tool-page__disclaimer">
          <p>
            <strong>Important:</strong> This calculator uses <strong>illustrative slab rates and fixed fees</strong>{" "}
            for education only. NEPRA revises tariffs; FPA, FC surcharge, GST, TV fee, meter rent, and
            line items on your actual bill will differ. CheckBills.net does not guarantee accuracy. For
            disputes and exact amounts, contact your{" "}
            <Link href="/resources/electricity-customer-care">distribution company (DISCO)</Link>.
          </p>
          <p style={{ marginTop: "0.85rem", marginBottom: 0 }}>
            <Link href="/blog/understanding-electricity-bill-pakistan">How to read your bill →</Link>
            {" · "}
            <Link href="/resources">More resources →</Link>
          </p>
        </div>
      </article>
      <BillCheckInterlinkBand />
      <SiteWideFaqSection />
    </>
  );
}
