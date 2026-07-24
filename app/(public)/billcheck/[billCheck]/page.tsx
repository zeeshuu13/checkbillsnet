import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getDiscoBySlug } from "@/lib/data/discos";
import { SeoElectricBillToolPage } from "@/components/seo/SeoElectricBillToolPage";
import {
  allBillCheckSegments,
  discoIdFromBillCheckSegment,
} from "@/lib/seo/billCheck";
import { getSiteUrl } from "@/lib/seo/siteUrl";
import { buildAlternates } from "@/lib/seo/hreflang";

function digitsOnly(s: string) {
  return s.replace(/\D/g, "");
}

function refOk(ref: string) {
  return ref.length >= 10 && ref.length <= 14;
}

type Props = {
  params: Promise<{ billCheck: string }>;
  searchParams: Promise<{ refno?: string | string[] }>;
};

export function generateStaticParams() {
  return allBillCheckSegments().map((billCheck) => ({ billCheck }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { billCheck } = await params;
  const id = discoIdFromBillCheckSegment(billCheck);
  if (!id) return { title: "Not found" };
  const d = getDiscoBySlug(id);
  if (!d) return { title: "Not found" };
  const base = getSiteUrl();
  const canonical = `${base}/${billCheck}`;
  const year = new Date().getFullYear();
  const title = `${d.acronym} Online Bill Check ${year} — Free Duplicate Bill`;
  const description = `Check your ${d.acronym} electricity bill online free — enter your reference number and get an instant official duplicate bill. No login required.`;
  return {
    title,
    description,
    other: { publisher: "CheckBills.net" },
    alternates: buildAlternates({ englishPath: `/${billCheck}` }),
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
    openGraph: {
      title: `${d.acronym} Bill Check ${year} | CheckBills.net`,
      description,
      url: canonical,
      siteName: "CheckBills.net",
      locale: "en_PK",
      type: "website",
      images: [{ url: `${base}/checkbills-net-logo.png`, width: 1200, height: 630, alt: "CheckBills.net" }],
    },
    twitter: {
      card: "summary_large_image",
      title: `${d.acronym} Bill Check ${year} — Free`,
      description,
      images: [`${base}/checkbills-net-logo.png`],
    },
  };
}

export default async function BillCheckSeoPage({ params, searchParams }: Props) {
  const { billCheck } = await params;
  const id = discoIdFromBillCheckSegment(billCheck);
  if (!id) notFound();
  const disco = getDiscoBySlug(id);
  if (!disco) notFound();

  const sp = await searchParams;
  const raw = sp.refno;
  const refStr = Array.isArray(raw) ? raw[0] ?? "" : raw ?? "";
  const digits = digitsOnly(refStr);
  const defaultRefno = refOk(digits) ? digits : undefined;

  return <SeoElectricBillToolPage disco={disco} defaultRefno={defaultRefno} />;
}
