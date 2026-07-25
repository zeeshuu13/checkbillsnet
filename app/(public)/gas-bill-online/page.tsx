import type { Metadata } from "next";
import { GasSeoContentPage } from "@/components/gas/GasSeoContentPage";
import { getSiteUrl } from "@/lib/seo/siteUrl";
import { ogImages, twitterImages } from "@/lib/seo/ogTwitter";

const base = getSiteUrl();
const path = "/gas-bill-online";
const title = "Gas Bill Online in Pakistan | SNGPL Bill Check Guide";
const description = "Gas bill online page for SNGPL users. Learn the official process to check gas bill, verify due date, and open duplicate bill view.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: `${base}${path}` },
  openGraph: {
      images: ogImages(),
    title,
    description,
    url: `${base}${path}`,
    type: "website",
    locale: "en_PK",
  },
  twitter: {
      images: twitterImages(),
    card: "summary_large_image",
    title,
    description,
  },
};

export default function GasBillOnlinePage() {
  return (
    <GasSeoContentPage
      path={path}
      pageTitle={title}
      pageDescription={description}
      heroTitle="Gas bill online"
      heroLead="Use this gas bill online guide to understand the SNGPL consumer-number process and open your official duplicate gas bill in seconds."
    />
  );
}
