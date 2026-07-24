import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { BillClient } from "@/app/bill/BillClient";
import { BillReadyPanel, type BillReadyLabels } from "@/components/billcheck/BillReadyPanel";
import { fetchPitcBill } from "@/lib/pitcBillFetch";
import { getDiscoBySlug } from "@/lib/data/discos";
import {
  billCheckLandingPath,
  discoIdFromBillCheckSegment,
  pitcGbillUrl,
} from "@/lib/seo/billCheck";
import { getSiteUrl } from "@/lib/seo/siteUrl";

/**
 * PITC is in Pakistan; default US/EU serverless regions often hit 10s limits and slow triple-fetch
 * (session + POST + redirect). Prefer South/Southeast Asia so production latency matches local PK/IN paths.
 *
 * Raise **Project → Settings → Functions → Function max duration** in Vercel (often defaults to 10s until
 * you change it, even on Pro). Code `maxDuration` cannot exceed that project cap.
 */
export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export const maxDuration = 100;
export const preferredRegion = ["bom1", "sin1", "hkg1"];

function digitsOnly(s: string) {
  return s.replace(/\D/g, "");
}

function refOk(ref: string) {
  return ref.length >= 10 && ref.length <= 14;
}

type Props = {
  params: Promise<{ billCheck: string }>;
  searchParams: Promise<{ refno?: string | string[]; open?: string | string[] }>;
};

const READY_LABELS: BillReadyLabels = {
  eyebrow: "Bill ready",
  heading: "Your {acronym} bill is ready",
  subheading:
    "Click the button to view your official duplicate bill on the PITC portal. A fresh PITC session is opened for every visit.",
  refLabel: "Reference number",
  openBill: "Open Bill",
  sessionNote:
    "We do not store your reference number or your bill. The bill opens directly on the official PITC portal (bill.pitc.com.pk) in a new tab.",
  officialFallback: "Open the official PITC portal",
  changeRef: "Use a different reference",
  newTabLabel: "opens in a new tab",
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { billCheck } = await params;
  const id = discoIdFromBillCheckSegment(billCheck);
  if (!id) return { title: "Bill" };
  const d = getDiscoBySlug(id);
  if (!d) return { title: "Bill" };
  const base = getSiteUrl();
  return {
    title: `${d.acronym} bill result | Pakistan Electricity Bills`,
    description: `View your ${d.acronym} electricity bill result (reference lookup).`,
    other: { publisher: "CheckBills.net" },
    robots: { index: false, follow: true },
    alternates: { canonical: `${base}/${billCheck}/bill` },
  };
}

export default async function BillCheckBillPage({ params, searchParams }: Props) {
  const { billCheck } = await params;
  const id = discoIdFromBillCheckSegment(billCheck);
  if (!id) notFound();
  const disco = getDiscoBySlug(id);
  if (!disco) notFound();

  const sp = await searchParams;
  const raw = sp.refno;
  const refStr = Array.isArray(raw) ? raw[0] ?? "" : raw ?? "";
  const initialRefno = digitsOnly(refStr);
  const pitcPath = disco.pitcBillPath;
  const landingHref = billCheckLandingPath(disco.id);
  const openRaw = sp.open;
  const openFlag = Array.isArray(openRaw) ? openRaw[0] : openRaw;
  const shouldOpen = openFlag === "1";

  const breadcrumb = (
    <nav className="breadcrumb company-bill-breadcrumb no-print" aria-label="Breadcrumb">
      <ol className="breadcrumb__list">
        <li>
          <Link href="/">Home</Link>
        </li>
        <li>
          <Link href={landingHref}>{disco.acronym}</Link>
        </li>
        <li aria-current="page">Bill</li>
      </ol>
    </nav>
  );

  if (!refOk(initialRefno)) {
    return (
      <div className="company-bill-page">
        <div className="company-bill-wrap company-bill-wrap--narrow">
          {breadcrumb}
          <div className="company-bill-card company-bill-card--message">
            <p className="company-bill-card__title">Reference required</p>
            <p className="company-bill-card__text">
              Enter a valid 10–14 digit reference on the{" "}
              <Link href={landingHref} className="bill-page-inline-link">
                {disco.acronym} bill check page
              </Link>
              .
            </p>
          </div>
        </div>
      </div>
    );
  }

  /* Intermediate confirmation — "Open Bill" opens PITC's gbill.aspx directly in a new tab. */
  if (!shouldOpen) {
    return (
      <div className="company-bill-page">
        <div className="company-bill-wrap company-bill-wrap--narrow">
          {breadcrumb}
          <BillReadyPanel
            disco={disco}
            refno={initialRefno}
            openHref={pitcGbillUrl(initialRefno)}
            changeHref={landingHref}
            pitcPortalUrl={`https://bill.pitc.com.pk/${pitcPath}`}
            labels={READY_LABELS}
          />
        </div>
      </div>
    );
  }

  try {
    const result = await fetchPitcBill(initialRefno, pitcPath);
    if (result.ok) {
      return (
        <div className="company-bill-page">
          <div className="company-bill-wrap">
            {breadcrumb}
            <BillClient
              initialRefno={initialRefno}
              initialHtml={result.html}
              pitcBillPath={pitcPath}
            />
          </div>
        </div>
      );
    }
    return (
      <div className="company-bill-page">
        <div className="company-bill-wrap">
          {breadcrumb}
          <BillClient
            initialRefno={initialRefno}
            initialError={result.error}
            pitcBillPath={pitcPath}
          />
        </div>
      </div>
    );
  } catch (e) {
    const msg = e instanceof Error ? e.message : "Network error";
    return (
      <div className="company-bill-page">
        <div className="company-bill-wrap">
          {breadcrumb}
          <BillClient
            initialRefno={initialRefno}
            initialError={msg}
            pitcBillPath={pitcPath}
          />
        </div>
      </div>
    );
  }
}
