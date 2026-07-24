import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import type { Metadata } from "next";
import { BillClient } from "@/app/bill/BillClient";
import { BillReadyPanel, type BillReadyLabels } from "@/components/billcheck/BillReadyPanel";
import { fetchPitcBill } from "@/lib/pitcBillFetch";
import { getDiscoBySlug } from "@/lib/data/discos";
import { discoIdFromBillCheckSegment, pitcGbillUrl } from "@/lib/seo/billCheck";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export const maxDuration = 100;
export const preferredRegion = ["bom1", "sin1", "hkg1"];

function digitsOnly(s: string) { return s.replace(/\D/g, ""); }
function refOk(ref: string) { return ref.length >= 10 && ref.length <= 14; }

type Props = {
  params: Promise<{ billCheck: string }>;
  searchParams: Promise<{ refno?: string | string[]; open?: string | string[] }>;
};

const UR_READY_LABELS: BillReadyLabels = {
  eyebrow: "بل تیار ہے",
  heading: "آپ کا {acronym} بل تیار ہے",
  subheading:
    "آفیشل ڈپلیکیٹ بل PITC پورٹل پر دیکھنے کے لیے بٹن دبائیں۔ ہر بار تازہ PITC سیشن کھولا جاتا ہے۔",
  refLabel: "ریفرنس نمبر",
  openBill: "بل کھولیں",
  sessionNote:
    "ہم آپ کا ریفرنس نمبر یا بل محفوظ نہیں کرتے۔ بل نئی ٹیب میں براہِ راست سرکاری PITC پورٹل (bill.pitc.com.pk) پر کھلتا ہے۔",
  officialFallback: "آفیشل PITC پورٹل کھولیں",
  changeRef: "مختلف ریفرنس استعمال کریں",
  newTabLabel: "نئی ٹیب میں کھلتا ہے",
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { billCheck } = await params;
  const id = discoIdFromBillCheckSegment(billCheck);
  const d = id ? getDiscoBySlug(id) : null;
  return {
    title: d
      ? `${d.acronym} بل نتیجہ | CheckBills.net`
      : "بل نتیجہ | CheckBills.net",
    robots: { index: false, follow: true },
  };
}

export default async function UrduBillPage({ params, searchParams }: Props) {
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
  const landingHref = `/ur/${billCheck}`;
  const openRaw = sp.open;
  const openFlag = Array.isArray(openRaw) ? openRaw[0] : openRaw;
  const shouldOpen = openFlag === "1";

  if (!refOk(initialRefno)) {
    redirect(landingHref);
  }

  const breadcrumb = (
    <nav className="breadcrumb company-bill-breadcrumb no-print" aria-label="بریڈ کرمب">
      <ol className="breadcrumb__list">
        <li>
          <Link href="/ur">ہوم</Link>
        </li>
        <li>
          <Link href={landingHref}>{disco.acronym}</Link>
        </li>
        <li aria-current="page">بل</li>
      </ol>
    </nav>
  );

  if (!shouldOpen) {
    return (
      <div className="company-bill-page" dir="rtl">
        <div className="company-bill-wrap company-bill-wrap--narrow">
          {breadcrumb}
          <BillReadyPanel
            disco={disco}
            refno={initialRefno}
            openHref={pitcGbillUrl(initialRefno)}
            changeHref={landingHref}
            pitcPortalUrl={`https://bill.pitc.com.pk/${pitcPath}`}
            labels={UR_READY_LABELS}
            dir="rtl"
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
