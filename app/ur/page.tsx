import type { Metadata } from "next";
import { UrduHomePage } from "@/components/home/UrduHomePage";
import { UR, URDU_FAQ_ITEMS } from "@/lib/content/urduContent";
import { FaqJsonLd } from "@/components/seo/FaqJsonLd";
import { HowToCheckBillJsonLd } from "@/components/seo/HowToCheckBillJsonLd";
import { OrganizationJsonLd } from "@/components/seo/OrganizationJsonLd";
import { WebPageJsonLd } from "@/components/seo/WebPageJsonLd";
import { WebSiteJsonLd } from "@/components/seo/WebSiteJsonLd";
import { ogImages, twitterImages } from "@/lib/seo/ogTwitter";

export const metadata: Metadata = {
  title: UR.homeTitle,
  description: UR.homeDesc,
  other: { publisher: "CheckBills.net" },
  alternates: {
    canonical: "https://checkbills.net/ur",
    languages: {
      en: "https://checkbills.net",
      ur: "https://checkbills.net/ur",
    },
  },
  openGraph: {
      images: ogImages(),
    title: UR.homeTitle,
    description: UR.homeDesc,
    url: "https://checkbills.net/ur",
    siteName: "CheckBills.net",
    locale: "ur_PK",
    type: "website",
  },
  twitter: {
      images: twitterImages(),
    card: "summary_large_image",
    title: UR.homeTitle,
    description: UR.homeDesc,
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

export default function UrduHome() {
  const faqs = URDU_FAQ_ITEMS.map((item) => ({
    question: item.question,
    answer: item.answer,
  }));

  return (
    <>
      <UrduHomePage />
      <WebPageJsonLd path="/ur" name={UR.homeTitle} description={UR.homeDesc} />
      <OrganizationJsonLd />
      <WebSiteJsonLd />
      <FaqJsonLd faqs={faqs} />
      <HowToCheckBillJsonLd />
    </>
  );
}
