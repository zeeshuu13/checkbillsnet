import type { Metadata } from "next";
import { UrduSngplLanding } from "@/components/gas/UrduSngplLanding";
import { UrduSngplSeoContent, SNGPL_FAQ_ITEMS_UR } from "@/components/gas/UrduSngplSeoContent";
import { PageSeoBlocks } from "@/components/seo/PageSeoBlocks";
import { getSiteUrl } from "@/lib/seo/siteUrl";

const base = getSiteUrl();
const PATH = "/ur/sngpl-bill-check";
const title = `SNGPL گیس بل چیک ${new Date().getFullYear()} — مفت ڈپلیکیٹ بل، کنزیومر نمبر سے`;
const description =
  "SNGPL گیس بل آن لائن مفت چیک کریں — 11 ہندسوں کا کنزیومر نمبر درج کریں اور فوری ڈپلیکیٹ بل، آخری تاریخ اور چارجز دیکھیں۔";

const PAGE_KEYWORDS = [
  "SNGPL بل چیک",
  "SNGPL گیس بل آن لائن",
  "SNGPL ڈپلیکیٹ بل",
  "سوئی ناردرن گیس بل",
  "SNGPL کنزیومر نمبر",
  "گیس بل چیک",
  "SNGPL بل چیک آن لائن",
  "گیس بل آن لائن پاکستان",
  "SNGPL بل ڈاؤن لوڈ",
  "SNGPL بل 2025",
  "SNGPL ٹیرف ریٹس",
  "SNGPL سلیب ریٹس",
  "گیس بل آخری تاریخ",
  "SNGPL بل ادائیگی",
  "سوئی ناردرن گیس پائپ لائنز لمیٹڈ",
  "SNGPL بل ہسٹری",
  "SNGPL گیس چارجز",
  "پاکستان گیس بل چیک",
  "SNGPL میٹر ریڈنگ",
  "SNGPL سرچارج",
  "SNGPL ہیلپ لائن",
  "SNGPL شکایت",
  "SNGPL موبائل ایپ بل",
  "گیس بل کم کرنے کے طریقے",
  "SNGPL سروس ایریاز",
];

export const metadata: Metadata = {
  title,
  description,
  keywords: PAGE_KEYWORDS,
  alternates: {
    canonical: `${base}${PATH}`,
    languages: {
      en: `${base}/sngpl-bill-check`,
      ur: `${base}${PATH}`,
    },
  },
  openGraph: {
    title,
    description,
    url: `${base}${PATH}`,
    siteName: "CheckBills.net",
    locale: "ur_PK",
    alternateLocale: "en_PK",
    type: "website",
    images: [{ url: `${base}/Sngpl-bill-check.png`, width: 800, height: 600, alt: "SNGPL گیس بل چیک آن لائن" }],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: [`${base}/Sngpl-bill-check.png`],
  },
  other: {
    "article:section": "گیس بل",
    publisher: "CheckBills.net",
  },
};

/* ─── HowTo JSON-LD (Urdu) ─── */
function SngplHowToJsonLdUr() {
  const data = {
    "@context": "https://schema.org",
    "@type": "HowTo",
    name: "SNGPL گیس بل آن لائن کیسے چیک کریں",
    description:
      "اپنا 11 ہندسوں والا SNGPL کنزیومر نمبر استعمال کر کے CheckBills.net پر سرکاری گیس بل، آخری تاریخ، سلیب چارجز اور بلنگ ہسٹری دیکھیں۔",
    inLanguage: "ur",
    totalTime: "PT1M",
    tool: [{ "@type": "HowToTool", name: "11 ہندسوں والا SNGPL کنزیومر نمبر" }],
    step: [
      { "@type": "HowToStep", position: 1, name: "کنزیومر نمبر تلاش کریں", text: "اپنے SNGPL گیس بل کے اوپری بائیں حصے سے 11 ہندسوں والا کنزیومر نمبر دیکھیں۔" },
      { "@type": "HowToStep", position: 2, name: "SNGPL بل چیکر کھولیں", text: "CheckBills.net پر SNGPL بل چیک صفحہ کھولیں۔", url: `${base}${PATH}` },
      { "@type": "HowToStep", position: 3, name: "کنزیومر نمبر درج کریں", text: "تمام 11 ہندسے ان پٹ فیلڈ میں ٹائپ یا پیسٹ کریں۔" },
      { "@type": "HowToStep", position: 4, name: "بل دیکھیں", text: "'SNGPL بل چیک کریں' پر کلک کریں۔ سرکاری SNGPL پورٹل آپ کے چارجز، آخری تاریخ اور سلیب بریک ڈاؤن ظاہر کرے گا۔" },
      { "@type": "HowToStep", position: 5, name: "ڈاؤن لوڈ یا پرنٹ کریں", text: "Ctrl+P دبا کر 'Save as PDF' منتخب کریں اور ڈپلیکیٹ کاپی محفوظ کریں۔" },
    ],
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />;
}

export default async function UrduSngplBillCheckPage({
  searchParams,
}: {
  searchParams: Promise<{ consumer?: string | string[] }>;
}) {
  const sp = await searchParams;
  const raw = sp.consumer;
  const defaultConsumer = Array.isArray(raw) ? raw[0] ?? "" : raw ?? "";

  return (
    <>
      <PageSeoBlocks
        path={PATH}
        name={title}
        description={description}
        breadcrumb={[
          { name: "ہوم", path: "/ur" },
          { name: "گیس بل", path: "/ur/gas-bill-online" },
          { name: "SNGPL بل چیک", path: PATH },
        ]}
        faq={SNGPL_FAQ_ITEMS_UR}
      />
      <SngplHowToJsonLdUr />
      <UrduSngplLanding defaultConsumer={defaultConsumer} />
      <UrduSngplSeoContent />
    </>
  );
}
