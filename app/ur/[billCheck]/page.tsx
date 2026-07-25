import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getDiscoBySlug } from "@/lib/data/discos";
import { discoIdFromBillCheckSegment, allBillCheckSegments } from "@/lib/seo/billCheck";
import { UrduSeoElectricBillToolPage } from "@/components/seo/UrduSeoElectricBillToolPage";
import {
  allMonthlyBillSlugs,
  parseMonthlySlug,
  getMonthlyPageSections,
} from "@/lib/content/monthlyBillContent";
import { getSiteUrl } from "@/lib/seo/siteUrl";
import { buildAlternates } from "@/lib/seo/hreflang";
import { ogImages, twitterImages } from "@/lib/seo/ogTwitter";
import { UrduMonthlyBillPage } from "@/components/seo/UrduMonthlyBillPage";

type Props = {
  params: Promise<{ billCheck: string }>;
  searchParams: Promise<{ refno?: string | string[] }>;
};

export function generateStaticParams() {
  const discoParams = allBillCheckSegments().map((billCheck) => ({ billCheck }));
  const monthlyParams = allMonthlyBillSlugs().map((billCheck) => ({ billCheck }));
  return [...discoParams, ...monthlyParams];
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { billCheck } = await params;

  /* ── DISCO page ── */
  const id = discoIdFromBillCheckSegment(billCheck);
  if (id) {
    const d = getDiscoBySlug(id);
    if (!d) return { title: "Not found" };
    const urYear = new Date().getFullYear();
    const urTitle = `${d.acronym} بل چیک ${urYear} — مفت ڈپلیکیٹ بل`;
    const urDescription = `${d.acronym} کا بجلی کا بل مفت آن لائن چیک کریں — ریفرنس نمبر درج کریں اور فوری ڈپلیکیٹ بل دیکھیں، ڈاؤن لوڈ یا پرنٹ کریں۔ لاگ ان کی ضرورت نہیں۔`;
    return {
      title: urTitle,
      description: urDescription,
      other: { publisher: "CheckBills.net" },
      alternates: buildAlternates({ englishPath: `/${billCheck}`, isUrduPrimary: true }),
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
        title: `${d.acronym} بل چیک ${urYear}`,
        description: urDescription,
        url: `${getSiteUrl()}/ur/${billCheck}`,
        siteName: "CheckBills.net",
        locale: "ur_PK",
        type: "website",
        images: ogImages(),
      },
      twitter: {
        card: "summary_large_image",
        title: `${d.acronym} بل چیک ${urYear}`,
        description: urDescription,
        images: twitterImages(),
      },
    };
  }

  /* ── Monthly page ── */
  const parsed = parseMonthlySlug(billCheck);
  if (!parsed) return { title: "Not found" };

  const { month, year } = parsed;
  const Y = year ?? new Date().getFullYear();
  const base = getSiteUrl();
  const evergreenSlug = `${month.slug}-bill-check`;
  const pageSlug = `${month.slug}${year ? `-${year}` : ""}-bill-check`;
  const canonical = `${base}/ur/${evergreenSlug}`;
  const pageUrl = `${base}/ur/${pageSlug}`;

  const title = `${month.nameUr}${year ? " " + Y : ""} بجلی بل آن لائن چیک — پاکستان`;
  const description = `${month.nameUr}${year ? " " + Y : ""} کا بجلی بل کسی بھی ڈسکو کے لیے آن لائن چیک کریں — سرکاری ڈپلیکیٹ بل دیکھیں، ڈاؤن لوڈ یا پرنٹ کریں۔`;

  return {
    title,
    description,
    other: { publisher: "CheckBills.net" },
    alternates: buildAlternates({
      englishPath: `/${evergreenSlug}`,
      urduPath: `/ur/${evergreenSlug}`,
      isUrduPrimary: true,
    }),
    // Year-variant pages are near-duplicates of the evergreen page — keep
    // crawlable but out of the index; only the evergreen slug should rank.
    robots: {
      index: year === null,
      follow: true,
      googleBot: {
        index: year === null,
        follow: true,
        "max-video-preview": -1,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },
    openGraph: {
      title: `${month.nameUr}${year ? " " + Y : ""} بل چیک`,
      description,
      url: pageUrl,
      siteName: "CheckBills.net",
      locale: "ur_PK",
      type: "website",
      images: [
        {
          url: `${base}/checkbills-net-logo.png`,
          width: 1200,
          height: 630,
          alt: "CheckBills.net",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${month.nameUr}${year ? " " + Y : ""} بل چیک`,
      description,
      images: [`${base}/checkbills-net-logo.png`],
    },
  };
}

export default async function UrduBillCheckPage({ params, searchParams }: Props) {
  const { billCheck } = await params;

  /* ── DISCO page ── */
  const id = discoIdFromBillCheckSegment(billCheck);
  if (id) {
    const disco = getDiscoBySlug(id);
    if (!disco) notFound();
    const sp = await searchParams;
    const refno = typeof sp.refno === "string" ? sp.refno : undefined;
    return <UrduSeoElectricBillToolPage disco={disco} defaultRefno={refno} />;
  }

  /* ── Monthly page ── */
  const parsed = parseMonthlySlug(billCheck);
  if (!parsed) notFound();

  const { month, year } = parsed;
  const sections = getMonthlyPageSections(month, year);

  return <UrduMonthlyBillPage month={month} year={year} sections={sections} />;
}
