import type { Metadata } from "next";
import { WaterBillHubPage, WATER_FAQ_EXPORT } from "@/components/water/WaterBillHubPage";
import { PageSeoBlocks } from "@/components/seo/PageSeoBlocks";
import { getSiteUrl } from "@/lib/seo/siteUrl";
import { ogImages, twitterImages } from "@/lib/seo/ogTwitter";

const base = getSiteUrl();
const PATH = "/water-bill-check";
const YEAR = new Date().getFullYear();
const PAGE_TITLE = `Water Bill Check Pakistan ${YEAR} — WASA & KWSB`;
const PAGE_DESC =
  "Check your WASA or KWSB water bill online — select your city (Lahore, Faisalabad, Rawalpindi, Multan, Gujranwala, Karachi) to view the current bill, due date, and payment history for free.";

const PAGE_KEYWORDS = [
  "water bill check online Pakistan",
  "WASA bill check",
  "KWSB bill check",
  "WASA Lahore bill check",
  "WASA Faisalabad bill check",
  "WASA Rawalpindi bill check",
  "WASA Multan bill check",
  "WASA Gujranwala bill check",
  "KWSB Karachi water bill",
  "online water bill Pakistan",
  "water bill by account number",
  "WASA online bill",
  "check water bill Pakistan",
  "WASA duplicate bill",
  "water bill due date Pakistan",
  "water bill payment online",
  "WASA consumer number",
  "water utility bill Pakistan",
  "WASA bill 2026",
  "water bill checker",
];

export const metadata: Metadata = {
  title: PAGE_TITLE,
  description: PAGE_DESC,
  keywords: PAGE_KEYWORDS,
  alternates: { canonical: `${base}${PATH}` },
  openGraph: {
      images: ogImages(),
    title: PAGE_TITLE,
    description: PAGE_DESC,
    url: `${base}${PATH}`,
    siteName: "CheckBills.net",
    type: "website",
    locale: "en_PK",
  },
  twitter: {
      images: twitterImages(),
    card: "summary_large_image",
    title: PAGE_TITLE,
    description: PAGE_DESC,
  },
  other: {
    "article:section": "Water Bill",
    publisher: "CheckBills.net",
  },
};

function WaterHubItemListJsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "WASA & KWSB Water Bill Check Portals — Pakistan",
    description: "Official online bill checking portals for major Pakistani water utilities",
    numberOfItems: 8,
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "WASA Lahore Water Bill Check", url: `${base}/water-bill-check/wasa-lahore` },
      { "@type": "ListItem", position: 2, name: "WASA Faisalabad Water Bill Check", url: `${base}/water-bill-check/wasa-faisalabad` },
      { "@type": "ListItem", position: 3, name: "WASA Rawalpindi Water Bill Check", url: `${base}/water-bill-check/wasa-rawalpindi` },
      { "@type": "ListItem", position: 4, name: "WASA Multan Water Bill Check", url: `${base}/water-bill-check/wasa-multan` },
      { "@type": "ListItem", position: 5, name: "WASA Gujranwala Water Bill Check", url: `${base}/water-bill-check/wasa-gujranwala` },
      { "@type": "ListItem", position: 6, name: "KWSB Karachi Water Bill Check", url: `${base}/water-bill-check/kwsb-karachi` },
      { "@type": "ListItem", position: 7, name: "WASA Hyderabad Water Bill Check", url: `${base}/water-bill-check/wasa-hyderabad` },
      { "@type": "ListItem", position: 8, name: "WASA Peshawar Water Bill Check", url: `${base}/water-bill-check/wasa-peshawar` },
    ],
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />;
}

export default function WaterBillCheckHubPage() {
  return (
    <>
      <PageSeoBlocks
        path={PATH}
        name={PAGE_TITLE}
        description={PAGE_DESC}
        breadcrumb={[
          { name: "Home", path: "/" },
          { name: "Water Bill Check", path: PATH },
        ]}
        faq={WATER_FAQ_EXPORT}
      />
      <WaterHubItemListJsonLd />
      <WaterBillHubPage />
    </>
  );
}
