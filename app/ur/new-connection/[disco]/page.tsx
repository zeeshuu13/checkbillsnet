import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { getSiteUrl } from "@/lib/seo/siteUrl";
import { buildAlternates } from "@/lib/seo/hreflang";
import { ENC_COMPANIES, getEncCompanyById, getEncApplyUrl, encNewConnLedeUr } from "@/lib/data/encServices";
import { FaqJsonLd } from "@/components/seo/FaqJsonLd";
import { BreadcrumbJsonLd } from "@/components/seo/BreadcrumbJsonLd";
import { ogImages } from "@/lib/seo/ogTwitter";

export async function generateStaticParams() {
  return ENC_COMPANIES.map((c) => ({ disco: c.id }));
}

export const dynamicParams = false;

type Props = { params: Promise<{ disco: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { disco } = await params;
  const company = getEncCompanyById(disco);
  if (!company) return {};

  const title = `${company.urduAcronym} نیا بجلی کنکشن — درخواست گائیڈ`;
  const desc = `${company.urduAcronym} نئی بجلی کنکشن کے لیے آن لائن درخواست کا مکمل طریقہ، ضروری دستاویزات، فیس اور ٹائم لائن۔ ${company.regions.slice(0, 2).join("، ")} کے صارفین کے لیے۔`;

  return {
    title,
    description: desc,
    alternates: buildAlternates({ englishPath: `/${disco}-new-connection`, isUrduPrimary: true }),
    openGraph: {
      images: ogImages(),
      title,
      description: desc,
      url: `${getSiteUrl()}/ur/${disco}-new-connection`,
      locale: "ur_PK",
      type: "website",
    },
    robots: { index: true, follow: true },
  };
}

const REQUIRED_DOCS_UR = [
  "جائیداد کی دستاویز کی نقل (رجسٹری، فروختنامہ، یا الاٹمنٹ لیٹر)",
  "درخواست دہندہ کا تصدیق شدہ شناختی کارڈ",
  "گواہ کا تصدیق شدہ شناختی کارڈ",
  "پڑوسی کے بجلی بل کی نقل",
  "وائرنگ کنٹریکٹر کی ٹیسٹ رپورٹ",
];

export default async function UrduNewConnectionDiscoPage({ params }: Props) {
  const { disco } = await params;
  const company = getEncCompanyById(disco);
  if (!company) notFound();

  const applyUrl = getEncApplyUrl(company);

  const faqs = [
    {
      question: `${company.urduAcronym} نئی بجلی کنکشن کا طریقہ کار کیا ہے؟`,
      answer: `${company.urduAcronym} نئی کنکشن کا عمل چھ مراحل پر مشتمل ہے: (۱) سرکاری پورٹل پر تمام دستاویزات کے ساتھ درخواست جمع کریں۔ (۲) ٹریکنگ آئی ڈی محفوظ کریں۔ (۳) ${company.urduAcronym} ٹیم آپ کی جائیداد کا سروے کرے گی۔ (۴) ڈیمانڈ نوٹس جاری ہوگا۔ (۵) بینک میں ادائیگی کریں اور رسید اپلوڈ کریں۔ (۶) ${company.urduAcronym} میٹر لگائے گا۔`,
    },
    {
      question: `${company.urduAcronym} نئی کنکشن کے لیے کون سے دستاویزات چاہئیں؟`,
      answer: `پانچ ضروری دستاویزات: (۱) جائیداد کی دستاویز، (۲) درخواست دہندہ کا تصدیق شدہ شناختی کارڈ، (۳) گواہ کا تصدیق شدہ شناختی کارڈ، (۴) پڑوسی کے بجلی بل کی نقل، (۵) وائرنگ کنٹریکٹر کی ٹیسٹ رپورٹ۔ تمام شناختی کارڈ کاپیاں گزیٹڈ آفیسر سے تصدیق شدہ ہونی چاہئیں۔`,
    },
    {
      question: `${company.urduAcronym} نئی کنکشن کی فیس کتنی ہے؟`,
      answer: `${company.urduAcronym} نئی کنکشن کی فیس تکنیکی سروے کے بعد طے ہوتی ہے۔ یہ قریب ترین کھمبے سے فاصلے، نئے کھمبوں کی ضرورت، ٹرانسفارمر کے حصے اور منظور شدہ لوڈ پر منحصر ہے۔ ${company.regionalNoteUr} درست رقم ڈیمانڈ نوٹس میں درج ہوتی ہے۔`,
    },
    {
      question: `${company.urduAcronym} کنکشن لگانے میں کتنا وقت لگتا ہے؟`,
      answer: `عام طور پر درخواست سے میٹر لگنے تک 30 سے 60 دن لگتے ہیں: دستاویزات کی جانچ (3-7 دن)، سروے (7-15 دن)، ڈیمانڈ نوٹس (3-7 دن)، ادائیگی کے بعد 7-14 دن میں میٹر لگ جاتا ہے۔ جلد ادائیگی سے وقت کم ہوتا ہے۔`,
    },
  ];

  return (
    <>
      <FaqJsonLd faqs={faqs} />
      <BreadcrumbJsonLd
        items={[
          { name: "ہوم", path: "/ur" },
          { name: "بجلی خدمات", path: "/ur/enc-services" },
          { name: `${company.urduAcronym} نئی کنکشن`, path: `/ur/${disco}-new-connection` },
        ]}
      />

      <div style={{ padding: ".75rem 1.5rem", background: "var(--bg-alt)", borderBottom: "1px solid var(--border-2)", fontSize: ".82rem", color: "var(--text-3)", display: "flex", gap: ".5rem", flexWrap: "wrap", direction: "rtl" }}>
        <Link href="/ur" style={{ color: "var(--accent)" }}>ہوم</Link>
        <span>›</span>
        <Link href="/ur/enc-services" style={{ color: "var(--accent)" }}>بجلی خدمات</Link>
        <span>›</span>
        <span>{company.urduAcronym} نئی کنکشن</span>
      </div>

      <div style={{ maxWidth: 820, margin: "0 auto", padding: "2rem 1.5rem 4rem", direction: "rtl", fontFamily: "var(--font-urdu, var(--font-head))" }}>
        <span className="eyebrow">{company.urduAcronym} — نئی بجلی کنکشن</span>
        <h1 className="section-title" style={{ fontFamily: "var(--font-urdu, var(--font-head))" }}><span aria-hidden="true">⚡</span>{" "}{company.urduAcronym} نئی بجلی کنکشن — آن لائن درخواست
        </h1>
        <p className="section-deck" style={{ marginBottom: "2rem", fontFamily: "var(--font-urdu, var(--font-head))" }}>
          {encNewConnLedeUr(company)}
        </p>


        {/* CTA */}
        <div style={{ background: "linear-gradient(135deg, var(--ink) 0%, #1e40af 100%)", borderRadius: "var(--r)", padding: "2rem", marginBottom: "2.5rem", textAlign: "center", color: "#fff" }}>
          <p style={{ fontSize: "1.1rem", fontWeight: 700, margin: "0 0 .5rem", color: "#fff", fontFamily: "var(--font-urdu, var(--font-head))" }}>
            {company.urduAcronym} نئی کنکشن کے لیے ابھی درخواست دیں
          </p>
          <p style={{ fontSize: ".9rem", margin: "0 0 1.25rem", color: "rgba(255,255,255,.82)", lineHeight: 1.75, fontFamily: "var(--font-urdu, var(--font-head))" }}>
            {company.supportsEncNewConn
              ? `سرکاری پورٹل پر جا کر درخواست جمع کریں۔ اپنے دستاویزات پہلے سے تیار رکھیں۔`
              : company.portalNote ?? `سرکاری پورٹل پر جا کر درخواست جمع کریں۔`}
          </p>
          <a
            href={applyUrl}
            target="_blank"
            rel="noopener noreferrer"
            style={{ display: "inline-block", background: "#facc15", color: "#1e293b", padding: ".85rem 2rem", borderRadius: "var(--r-sm)", fontWeight: 700, fontSize: "1rem", textDecoration: "none" }}
          >
            سرکاری پورٹل پر درخواست دیں ←
          </a>
          <p style={{ fontSize: ".78rem", color: "rgba(255,255,255,.6)", margin: ".75rem 0 0", fontFamily: "var(--font-urdu, var(--font-head))" }}>
            آپ کو سرکاری درخواست پورٹل پر منتقل کیا جائے گا
          </p>
        </div>

        {/* Process */}
        <h2 style={{ fontFamily: "var(--font-urdu, var(--font-head))", fontSize: "1.2rem", fontWeight: 700, color: "var(--ink)", margin: "0 0 1rem", borderBottom: "2px solid var(--accent)", paddingBottom: ".5rem" }}>
          {company.urduAcronym} نئی کنکشن کا طریقہ کار
        </h2>
        {[
          { title: "مرحلہ ۱: دستاویزات تیار کریں", detail: "درخواست سے پہلے تمام ضروری کاغذات اکٹھے کریں: جائیداد کی دستاویز، تصدیق شدہ شناختی کارڈ، گواہ کا شناختی کارڈ، پڑوسی کا بجلی بل اور وائرنگ ٹیسٹ رپورٹ۔" },
          { title: "مرحلہ ۲: آن لائن درخواست جمع کریں", detail: "اوپر دیے گئے 'درخواست دیں' بٹن پر کلک کریں اور سرکاری پورٹل پر درخواست فارم پُر کریں۔ تمام دستاویزات اپلوڈ کریں اور فارم جمع کریں۔" },
          { title: "مرحلہ ۳: ٹریکنگ آئی ڈی محفوظ کریں", detail: "جمع کرنے کے بعد آپ کو ایک 11 ہندسوں کی ٹریکنگ آئی ڈی ملے گی۔ اسے فوری طور پر کہیں لکھ لیں۔ یہ نمبر آپ کو ہر مرحلے پر درکار ہوگا۔" },
          { title: "مرحلہ ۴: تکنیکی سروے", detail: `${company.urduAcronym} کی ٹیم آپ کی جائیداد کا معائنہ کرے گی۔ گھر پر ایک ذمہ دار فرد موجود رکھیں اور میٹر لگانے کی جگہ تک رسائی یقینی بنائیں۔` },
          { title: "مرحلہ ۵: ڈیمانڈ نوٹس ادا کریں", detail: "ڈیمانڈ نوٹس جاری ہونے پر فوری پرنٹ کریں، بینک میں جا کر مقررہ رقم ادا کریں، اور رسید اپلوڈ کریں۔ جلدی ادائیگی سے میٹر جلد لگتا ہے۔" },
          { title: "مرحلہ ۶: میٹر انسٹالیشن", detail: `ادائیگی کی تصدیق کے بعد ${company.urduAcronym} میٹر لگانے کی تاریخ طے کرے گا۔ میٹر لگنے کے دن میٹر نمبر اور ابتدائی ریڈنگ نوٹ کریں۔` },
        ].map(({ title, detail }, i) => (
          <div key={title} style={{ display: "flex", gap: "1rem", marginBottom: "1.25rem", alignItems: "flex-start", flexDirection: "row-reverse" }}>
            <div style={{ minWidth: 36, height: 36, borderRadius: "50%", background: "var(--accent)", color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 700, fontSize: ".9rem", flexShrink: 0 }}>
              {i + 1}
            </div>
            <div style={{ textAlign: "right" }}>
              <p style={{ fontWeight: 700, color: "var(--ink)", margin: "0 0 .3rem", fontSize: ".95rem" }}>{title}</p>
              <p style={{ color: "var(--text-2)", lineHeight: 1.8, margin: 0, fontSize: ".88rem" }}>{detail}</p>
            </div>
          </div>
        ))}


        {/* Required Docs */}
        <h2 style={{ fontFamily: "var(--font-urdu, var(--font-head))", fontSize: "1.2rem", fontWeight: 700, color: "var(--ink)", margin: "2rem 0 1rem", borderBottom: "2px solid var(--accent)", paddingBottom: ".5rem" }}>
          ضروری دستاویزات
        </h2>
        <ul style={{ paddingRight: "1.5rem", paddingLeft: 0, color: "var(--text-2)", lineHeight: 2.1, fontSize: ".95rem" }}>
          {REQUIRED_DOCS_UR.map((doc) => (
            <li key={doc}><span aria-hidden="true">✅</span>{" "}{doc}</li>
          ))}
        </ul>

        {/* FAQ */}
        <h2 style={{ fontFamily: "var(--font-urdu, var(--font-head))", fontSize: "1.2rem", fontWeight: 700, color: "var(--ink)", margin: "2rem 0 1rem", borderBottom: "2px solid var(--accent)", paddingBottom: ".5rem" }}>
          اکثر پوچھے جانے والے سوالات
        </h2>
        <div style={{ display: "flex", flexDirection: "column", gap: ".75rem" }}>
          {faqs.map((faq) => (
            <details key={faq.question} style={{ background: "var(--bg-alt)", borderRadius: "var(--r-sm)", border: "1px solid var(--border)" }}>
              <summary style={{ padding: ".75rem 1rem", fontWeight: 600, cursor: "pointer", color: "var(--ink)", fontSize: ".9rem", lineHeight: 1.65, textAlign: "right" }}>
                {faq.question}
              </summary>
              <p style={{ padding: ".5rem 1rem 1rem", color: "var(--text-2)", lineHeight: 1.85, margin: 0, fontSize: ".9rem", textAlign: "right" }}>
                {faq.answer}
              </p>
            </details>
          ))}
        </div>


        {/* English link */}
        <div style={{ marginTop: "2rem", padding: "1rem 1.25rem", background: "var(--bg-alt)", borderRadius: "var(--r-sm)", border: "1px solid var(--border)", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: ".75rem" }}>
          <Link href={`/${disco}-new-connection`} style={{ color: "var(--accent)", fontWeight: 600, fontSize: ".9rem" }}>→ Read in English</Link>
          <span style={{ color: "var(--text-2)", fontSize: ".9rem" }}>انگریزی میں پڑھیں</span>
        </div>
      </div>
    </>
  );
}
