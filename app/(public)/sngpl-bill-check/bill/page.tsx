import Link from "next/link";
import { redirect } from "next/navigation";
import type { Metadata } from "next";
import { SngplBillClient } from "@/components/gas/SngplBillClient";
import { digitsOnly, isValidSngplConsumer } from "@/lib/sngpl";
import { getSiteUrl } from "@/lib/seo/siteUrl";

const base = getSiteUrl();

export const metadata: Metadata = {
  title: "SNGPL bill result | Pakistan Gas Bill Checker",
  description: "Open your SNGPL gas bill result page before launching the official SNGPL bill viewer.",
  alternates: { canonical: `${base}/sngpl-bill-check/bill` },
  robots: { index: false, follow: true },
};

export default async function SngplBillResultPage({
  searchParams,
}: {
  searchParams: Promise<{ consumer?: string | string[] }>;
}) {
  const sp = await searchParams;
  const raw = sp.consumer;
  const consumer = digitsOnly(Array.isArray(raw) ? raw[0] ?? "" : raw ?? "");

  if (!isValidSngplConsumer(consumer)) {
    redirect("/sngpl-bill-check");
  }

  return (
    <div className="company-bill-page">
      <div className="company-bill-wrap">
        <nav className="breadcrumb company-bill-breadcrumb no-print" aria-label="Breadcrumb">
          <ol className="breadcrumb__list">
            <li>
              <Link href="/">Home</Link>
            </li>
            <li>
              <Link href="/sngpl-bill-check">SNGPL</Link>
            </li>
            <li aria-current="page">Bill</li>
          </ol>
        </nav>
        <SngplBillClient consumer={consumer} locale="en" landingHref="/sngpl-bill-check" />
      </div>
    </div>
  );
}
