import Link from "next/link";
import { redirect } from "next/navigation";
import type { Metadata } from "next";
import { SngplBillClient } from "@/components/gas/SngplBillClient";
import { digitsOnly, isValidSngplConsumer } from "@/lib/sngpl";
import { getSiteUrl } from "@/lib/seo/siteUrl";

const base = getSiteUrl();

export const metadata: Metadata = {
  title: "SNGPL بل نتیجہ | پاکستان گیس بل چیکر",
  description: "سرکاری SNGPL گیس بل ویو کھولنے سے پہلے بل نتیجہ صفحہ۔",
  alternates: { canonical: `${base}/ur/sngpl-bill-check/bill` },
  robots: { index: false, follow: true },
};

export default async function UrduSngplBillResultPage({
  searchParams,
}: {
  searchParams: Promise<{ consumer?: string | string[] }>;
}) {
  const sp = await searchParams;
  const raw = sp.consumer;
  const consumer = digitsOnly(Array.isArray(raw) ? raw[0] ?? "" : raw ?? "");

  if (!isValidSngplConsumer(consumer)) {
    redirect("/ur/sngpl-bill-check");
  }

  return (
    <div className="company-bill-page" dir="rtl">
      <div className="company-bill-wrap">
        <nav className="breadcrumb company-bill-breadcrumb no-print" aria-label="بریڈ کرمب">
          <ol className="breadcrumb__list">
            <li>
              <Link href="/ur">ہوم</Link>
            </li>
            <li>
              <Link href="/ur/sngpl-bill-check">SNGPL</Link>
            </li>
            <li aria-current="page">بل</li>
          </ol>
        </nav>
        <SngplBillClient consumer={consumer} locale="ur" landingHref="/ur/sngpl-bill-check" />
      </div>
    </div>
  );
}
