import type { Metadata } from "next";
import { InternetBillHubPage, INTERNET_FAQ_ITEMS } from "@/components/internet/InternetBillHubPage";
import { PageSeoBlocks } from "@/components/seo/PageSeoBlocks";
import { getSiteUrl } from "@/lib/seo/siteUrl";
import { ogImages, twitterImages } from "@/lib/seo/ogTwitter";

const base = getSiteUrl();
const PATH = "/internet-bill-check";
const YEAR = new Date().getFullYear();
const PAGE_TITLE = `Internet Bill Check Pakistan ${YEAR}`;
const PAGE_DESC =
  "Check your internet or broadband bill online in Pakistan — select your ISP (PTCL, Nayatel, StormFiber, Transworld, Wateen, Optix) to view charges, FED, withholding tax, and due date for free.";

const PAGE_KEYWORDS = [
  "internet bill check online Pakistan",
  "PTCL bill check",
  "Nayatel bill check",
  "StormFiber bill check",
  "broadband bill check Pakistan",
  "internet bill Pakistan",
  "PTCL broadband bill",
  "Nayatel broadband bill",
  "Transworld bill check",
  "Wateen bill check",
  "check internet bill online",
  "ISP bill Pakistan",
  "PTCL online bill",
  "internet bill due date Pakistan",
  "broadband bill online Pakistan",
  "internet bill payment Pakistan",
  "FED on internet bill Pakistan",
  "WHT broadband bill",
  "PTCL bill 2026",
  "internet bill checker Pakistan",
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
    "article:section": "Internet Bill",
    publisher: "CheckBills.net",
  },
};

function InternetHubItemListJsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Pakistan Internet Provider Bill Check Portals",
    description: "Official self-service billing portals for major Pakistani ISPs and broadband providers",
    numberOfItems: 8,
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "PTCL Internet Bill Check", url: `${base}/internet-bill-check/ptcl` },
      { "@type": "ListItem", position: 2, name: "Nayatel Bill Check", url: `${base}/internet-bill-check/nayatel` },
      { "@type": "ListItem", position: 3, name: "StormFiber Bill Check", url: `${base}/internet-bill-check/stormfiber` },
      { "@type": "ListItem", position: 4, name: "Transworld Bill Check", url: `${base}/internet-bill-check/transworld` },
      { "@type": "ListItem", position: 5, name: "Wateen Bill Check", url: `${base}/internet-bill-check/wateen` },
      { "@type": "ListItem", position: 6, name: "Optix Bill Check", url: `${base}/internet-bill-check/optix` },
      { "@type": "ListItem", position: 7, name: "Jazz Broadband Bill Check", url: `${base}/internet-bill-check/jazz-broadband` },
      { "@type": "ListItem", position: 8, name: "LinkDotNet Bill Check", url: `${base}/internet-bill-check/linkdotnet` },
    ],
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />;
}

export default function InternetBillCheckHubPage() {
  return (
    <>
      <PageSeoBlocks
        path={PATH}
        name={PAGE_TITLE}
        description={PAGE_DESC}
        breadcrumb={[
          { name: "Home", path: "/" },
          { name: "Internet Bill Check", path: PATH },
        ]}
        faq={INTERNET_FAQ_ITEMS}
      />
      <InternetHubItemListJsonLd />
      <InternetBillHubPage />
    </>
  );
}
