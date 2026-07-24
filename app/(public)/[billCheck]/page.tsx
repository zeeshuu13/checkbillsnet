import { notFound } from "next/navigation";
import type { Metadata } from "next";
import {
  allMonthlyBillSlugs,
  parseMonthlySlug,
  getMonthlyPageSections,
} from "@/lib/content/monthlyBillContent";
import { getSiteUrl } from "@/lib/seo/siteUrl";
import { buildAlternates } from "@/lib/seo/hreflang";
import { MonthlyBillPage } from "@/components/seo/MonthlyBillPage";

type Props = {
  params: Promise<{ billCheck: string }>;
};

export function generateStaticParams() {
  return allMonthlyBillSlugs().map((billCheck) => ({ billCheck }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { billCheck } = await params;
  const parsed = parseMonthlySlug(billCheck);
  if (!parsed) return { title: "Not found" };

  const { month, year } = parsed;
  const Y = year ?? new Date().getFullYear();
  const base = getSiteUrl();
  const evergreenSlug = `${month.slug}-bill-check`;
  const pageSlug = `${month.slug}${year ? `-${year}` : ""}-bill-check`;
  const pageUrl = `${base}/${pageSlug}`;

  const title = `${month.name}${year ? " " + Y : ""} Electricity Bill Check Online — Pakistan`;
  const description = `Check your ${month.name}${year ? " " + Y : ""} electricity bill online for MEPCO, LESCO, FESCO, IESCO, PESCO, GEPCO, HESCO, SEPCO, QESCO, TESCO, HAZECO. View, download or print your official duplicate bill instantly.`;

  return {
    title,
    description,
    other: { publisher: "CheckBills.net" },
    alternates: buildAlternates({ englishPath: `/${evergreenSlug}` }),
    // Year-variant pages ("january-2025-bill-check") are near-duplicates of the
    // evergreen page — same 10 sections, only a few tokens differ. Keep them
    // crawlable (they redirect readers to the same useful content) but out of
    // the index; only the evergreen slug should rank.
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
      title: `${month.name}${year ? " " + Y : ""} Bill Check | CheckBills.net`,
      description,
      url: pageUrl,
      siteName: "CheckBills.net",
      locale: "en_PK",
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
      title: `${month.name}${year ? " " + Y : ""} Bill Check`,
      description,
      images: [`${base}/checkbills-net-logo.png`],
    },
  };
}

export default async function MonthlyBillCheckPage({ params }: Props) {
  const { billCheck } = await params;
  const parsed = parseMonthlySlug(billCheck);
  if (!parsed) notFound();

  const { month, year } = parsed;
  const sections = getMonthlyPageSections(month, year);

  return <MonthlyBillPage month={month} year={year} sections={sections} />;
}
