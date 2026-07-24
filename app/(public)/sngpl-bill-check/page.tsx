import type { Metadata } from "next";
import { SngplLanding } from "@/components/gas/SngplLanding";
import { SngplSeoContent, SNGPL_FAQ_ITEMS } from "@/components/gas/SngplSeoContent";
import { PageSeoBlocks } from "@/components/seo/PageSeoBlocks";
import { getSiteUrl } from "@/lib/seo/siteUrl";

const base = getSiteUrl();
const PATH = "/sngpl-bill-check";
const PAGE_TITLE = `SNGPL Gas Bill Check ${new Date().getFullYear()} — Free Duplicate Bill by Consumer Number`;
const PAGE_DESC =
  "Check your SNGPL gas bill online free — enter your 11-digit consumer number for an instant official duplicate bill, due date, and charges.";

const PAGE_KEYWORDS = [
  "SNGPL bill check",
  "SNGPL gas bill online",
  "SNGPL duplicate bill",
  "Sui Northern Gas bill",
  "SNGPL consumer number",
  "check SNGPL bill",
  "SNGPL bill check online",
  "SNGPL gas bill check",
  "gas bill online Pakistan",
  "SNGPL bill download",
  "SNGPL bill 2025",
  "SNGPL bill by consumer number",
  "SNGPL tariff rates",
  "SNGPL slab rates",
  "gas bill due date",
  "SNGPL bill payment",
  "Sui Northern Gas Pipelines Limited",
  "SNGPL bill history",
  "SNGPL gas charges",
  "Pakistan gas bill check",
  "SNGPL duplicate gas bill",
  "SNGPL bill view",
  "gas bill checker",
  "SNGPL service areas",
  "SNGPL meter reading",
  "SNGPL arrears",
  "SNGPL surcharge",
  "SNGPL helpline",
  "SNGPL complaint",
  "SNGPL mobile app bill",
];

export const metadata: Metadata = {
  title: PAGE_TITLE,
  description: PAGE_DESC,
  keywords: PAGE_KEYWORDS,
  alternates: {
    canonical: `${base}${PATH}`,
    languages: { ur: `${base}/ur/sngpl-bill-check` },
  },
  openGraph: {
    title: PAGE_TITLE,
    description: PAGE_DESC,
    url: `${base}${PATH}`,
    siteName: "CheckBills.net",
    type: "website",
    locale: "en_PK",
    alternateLocale: "ur_PK",
    images: [{ url: `${base}/Sngpl-bill-check.png`, width: 800, height: 600, alt: "SNGPL Gas Bill Check Online" }],
  },
  twitter: {
    card: "summary_large_image",
    title: PAGE_TITLE,
    description: PAGE_DESC,
    images: [`${base}/Sngpl-bill-check.png`],
  },
  other: {
    "article:section": "Gas Bill",
    publisher: "CheckBills.net",
  },
};

/* ─── HowTo JSON-LD (rich snippet for "how to check SNGPL bill") ─── */
function SngplHowToJsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@type": "HowTo",
    name: "How to check SNGPL gas bill online",
    description:
      "Use your 11-digit SNGPL consumer number to view the official gas bill, due date, slab charges, and billing history on CheckBills.net.",
    totalTime: "PT1M",
    tool: [{ "@type": "HowToTool", name: "11-digit SNGPL consumer number from your printed bill or SMS." }],
    step: [
      {
        "@type": "HowToStep",
        position: 1,
        name: "Find your consumer number",
        text: "Locate the 11-digit consumer number on the top-left of your SNGPL gas bill, SMS alert, or SNGPL mobile app.",
      },
      {
        "@type": "HowToStep",
        position: 2,
        name: "Open the SNGPL bill checker",
        text: "Visit the SNGPL Bill Check page on CheckBills.net.",
        url: `${base}${PATH}`,
      },
      {
        "@type": "HowToStep",
        position: 3,
        name: "Enter the consumer number",
        text: "Type or paste all 11 digits into the consumer number input field.",
      },
      {
        "@type": "HowToStep",
        position: 4,
        name: "View your bill",
        text: "Click 'Check SNGPL Bill'. The official SNGPL billing portal will display your current charges, due date, consumption, and slab breakdown.",
      },
      {
        "@type": "HowToStep",
        position: 5,
        name: "Download or print",
        text: "Press Ctrl+P to open print dialog. Choose 'Save as PDF' to download a duplicate copy of your SNGPL gas bill.",
      },
    ],
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />;
}

/* ─── SoftwareApplication JSON-LD (gas bill checker tool) ─── */
function SngplAppJsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "SNGPL Gas Bill Checker — CheckBills.net",
    applicationCategory: "UtilitiesApplication",
    operatingSystem: "Web",
    browserRequirements: "Requires JavaScript",
    offers: { "@type": "Offer", price: "0", priceCurrency: "PKR" },
    url: `${base}${PATH}`,
    description: PAGE_DESC,
    provider: { "@id": `${base}/#organization` },
    isPartOf: { "@id": `${base}/#website` },
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />;
}

export default async function SngplBillCheckPage({
  searchParams,
}: {
  searchParams: Promise<{ consumer?: string | string[] }>;
}) {
  const sp = await searchParams;
  const raw = sp.consumer;
  const defaultConsumer = Array.isArray(raw) ? raw[0] ?? "" : raw ?? "";

  return (
    <>
      {/* Structured data: Breadcrumb + WebPage + FAQ + HowTo + App */}
      <PageSeoBlocks
        path={PATH}
        name={PAGE_TITLE}
        description={PAGE_DESC}
        breadcrumb={[
          { name: "Home", path: "/" },
          { name: "Gas Bill", path: "/gas-bill-online" },
          { name: "SNGPL Bill Check", path: PATH },
        ]}
        faq={SNGPL_FAQ_ITEMS}
      />
      <SngplHowToJsonLd />
      <SngplAppJsonLd />

      {/* Hero + search form (client component) */}
      <SngplLanding defaultConsumer={defaultConsumer} />

      <div style={{ maxWidth: 1100, margin: "1.5rem auto 0", padding: "0 1.5rem", display: "flex", justifyContent: "center" }}>
      </div>

      {/* 10 SEO content sections (server-rendered) */}
      <SngplSeoContent />

      <div style={{ maxWidth: 1100, margin: "0 auto", padding: "0 1.5rem 2.5rem" }}>
      </div>
    </>
  );
}
