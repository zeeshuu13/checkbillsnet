import type { Metadata } from "next";
import { HomePage } from "@/components/home/HomePage";
import { DataCatalogJsonLd } from "@/components/seo/DataCatalogJsonLd";
import { FaqJsonLd } from "@/components/seo/FaqJsonLd";
import { HowToCheckBillJsonLd } from "@/components/seo/HowToCheckBillJsonLd";
import { OrganizationJsonLd } from "@/components/seo/OrganizationJsonLd";
import { WebPageJsonLd } from "@/components/seo/WebPageJsonLd";
import { WebSiteJsonLd } from "@/components/seo/WebSiteJsonLd";
import { BLOG_POSTS } from "@/lib/content/blogPosts";
import { HOME_FAQ_ITEMS } from "@/lib/content/homeFaq";
import { getSiteUrl } from "@/lib/seo/siteUrl";
import { DISCOS } from "@/lib/data/discos";
import { billCheckLandingPath } from "@/lib/seo/billCheck";
import { ogImages, twitterImages } from "@/lib/seo/ogTwitter";

const base = getSiteUrl();

const HOME_TITLE = "Electricity Bill Check Online Pakistan | MEPCO, LESCO and All DISCOs";
const HOME_DESC =
  "Enter the reference number from your bill and the official duplicate opens — every Pakistani DISCO. Read it, print it, save the PDF. No account, no fee.";

export const metadata: Metadata = {
  /* `absolute` bypasses the root layout's "%s | CheckBills.net" template — this title already
     carries the DISCO qualifier, and letting the template append the brand as well would push
     the tag past 85 characters. */
  title: { absolute: HOME_TITLE },
  description: HOME_DESC,
  other: { publisher: "CheckBills.net" },
  alternates: { canonical: base },
  openGraph: {
      images: ogImages(),
    title: "Electricity Bill Check Online Pakistan — Every DISCO",
    description:
      "One reference number opens the official duplicate bill for any Pakistani distribution company. Free, no registration, nothing to install.",
    url: base,
    locale: "en_PK",
    type: "website",
  },
  twitter: {
      images: twitterImages(),
    card: "summary_large_image",
    title: "Electricity Bill Check Online Pakistan",
    description: "Reference number in, official duplicate bill out — MEPCO, LESCO and every other DISCO.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function Home() {
  const faqs = HOME_FAQ_ITEMS.map((item) => ({
    question: item.question,
    answer: item.answer,
  }));

  const blogPreview = [...BLOG_POSTS]
    .sort((a, b) => b.date.localeCompare(a.date))
    .slice(0, 5)
    .map((p) => ({
      slug: p.slug,
      title: p.title,
      date: p.date,
      description: p.description,
    }));

  const base = getSiteUrl();

  // ItemList schema: enumerate every DISCO bill-check service for AI/GEO
  const discoItemList = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Pakistan Electricity Bill Check — All DISCOs",
    description: "Free online bill check pages for all 11 Pakistani electricity distribution companies (DISCOs) on CheckBills.net.",
    numberOfItems: DISCOS.length + 1,
    itemListElement: [
      ...DISCOS.map((d, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: `${d.acronym} Bill Check`,
        description: `Check and download a duplicate ${d.name} (${d.acronym}) electricity bill online by reference number. Free, no login.`,
        url: `${base}${billCheckLandingPath(d.id)}`,
      })),
      {
        "@type": "ListItem",
        position: DISCOS.length + 1,
        name: "SNGPL Gas Bill Check",
        description: "Check and download a duplicate Sui Northern Gas Pipelines (SNGPL) gas bill by 11-digit consumer number. Free, no login.",
        url: `${base}/sngpl-bill-check`,
      },
    ],
  };

  return (
    <>
      <HomePage blogPreview={blogPreview} />
      <WebPageJsonLd path="/" name={HOME_TITLE} description={HOME_DESC} />
      <OrganizationJsonLd />
      <WebSiteJsonLd />
      <FaqJsonLd faqs={faqs} />
      <HowToCheckBillJsonLd />
      <DataCatalogJsonLd />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(discoItemList) }}
      />
    </>
  );
}
