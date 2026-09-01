import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { getSiteUrl } from "@/lib/seo/siteUrl";
import { buildAlternates } from "@/lib/seo/hreflang";
import { ENC_COMPANIES, getEncCompanyById, encTrackLedeUr } from "@/lib/data/encServices";
import TrackApplicationClient from "@/components/enc/TrackApplicationClient";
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

  const title = `${company.urduAcronym} درخواست ٹریکنگ`;
  const desc = `اپنی ${company.urduAcronym} نئی بجلی کنکشن یا تبدیلی درخواست کا اسٹیٹس آن لائن چیک کریں۔ ٹریکنگ آئی ڈی یا شناختی کارڈ نمبر سے درخواست کا حال معلوم کریں۔`;

  return {
    title,
    description: desc,
    alternates: buildAlternates({ englishPath: `/${disco}-track-application`, isUrduPrimary: true }),
    openGraph: {
      images: ogImages(),
      title,
      description: desc,
      url: `${getSiteUrl()}/ur/${disco}-track-application`,
      locale: "ur_PK",
      type: "website",
    },
    robots: { index: true, follow: true },
  };
}

export default async function UrduTrackDiscoPage({ params }: Props) {
  const { disco } = await params;
  const company = getEncCompanyById(disco);
  if (!company) notFound();

  const faqs = [
    {
      question: `${company.urduAcronym} نئی کنکشن درخواست کیسے ٹریک کریں؟`,
      answer: `اوپر دی گئی ٹریکنگ ٹول میں درخواست کی قسم "نئی کنکشن" یا "تبدیلی درخواست" منتخب کریں۔ اگر آپ کے پاس ٹریکنگ آئی ڈی ہے تو اسے درج کریں، بصورت دیگر 13 ہندسوں والا شناختی کارڈ نمبر درج کریں۔ "ٹریک" بٹن پر کلک کریں اور اپنی درخواست کا موجودہ حال دیکھیں۔`,
    },
    {
      question: `${company.urduAcronym} ٹریکنگ آئی ڈی کیا ہوتی ہے؟`,
      answer: `${company.urduAcronym} ٹریکنگ آئی ڈی ایک 11 ہندسوں کا نمبر ہوتا ہے جو آپ کو درخواست جمع کرنے کے وقت دیا جاتا ہے۔ یہ نمبر ایس ایم ایس کے ذریعے آپ کے رجسٹرڈ موبائل نمبر پر بھیجا جاتا ہے۔ اگر آپ کی ٹریکنگ آئی ڈی گم ہو گئی ہے تو آپ شناختی کارڈ نمبر استعمال کر کے بھی ٹریک کر سکتے ہیں۔`,
    },
    {
      question: `"ڈیمانڈ نوٹس جاری" کا کیا مطلب ہے؟`,
      answer: `"ڈیمانڈ نوٹس جاری" کا مطلب ہے کہ ${company.urduAcronym} نے آپ کی درخواست کا سروے مکمل کر لیا ہے اور اب آپ کو ایک نوٹس دیا گیا ہے جس میں بجلی کا میٹر لگانے کی فیس درج ہے۔ آپ کو فوری طور پر ڈیمانڈ نوٹس پرنٹ کریں اور بینک میں ادا کریں، پھر رسید اپلوڈ کریں۔`,
    },
  ];

  return (
    <>
      <FaqJsonLd faqs={faqs} />
      <BreadcrumbJsonLd
        items={[
          { name: "ہوم", path: "/ur" },
          { name: "بجلی خدمات", path: "/ur/enc-services" },
          { name: `${company.urduAcronym} ٹریکنگ`, path: `/ur/${disco}-track-application` },
        ]}
      />

      <div style={{ padding: ".75rem 1.5rem", background: "var(--bg-alt)", borderBottom: "1px solid var(--border-2)", fontSize: ".82rem", color: "var(--text-3)", display: "flex", gap: ".5rem", flexWrap: "wrap", direction: "rtl" }}>
        <Link href="/ur" style={{ color: "var(--accent)" }}>ہوم</Link>
        <span>›</span>
        <Link href="/ur/enc-services" style={{ color: "var(--accent)" }}>بجلی خدمات</Link>
        <span>›</span>
        <span>{company.urduAcronym} ٹریکنگ</span>
      </div>

      {company.supportsEncTrack ? (
        <TrackApplicationClient
          defaultCompany={company.companyValue ?? ""}
          pageTitle={`${company.urduAcronym} درخواست ٹریکنگ`}
          pageDesc={`اپنی ${company.urduAcronym} نئی بجلی کنکشن یا تبدیلی درخواست کا اسٹیٹس چیک کریں۔ ٹریکنگ آئی ڈی یا شناختی کارڈ نمبر درج کریں۔`}
        />
      ) : (
        <div style={{ maxWidth: 680, margin: "0 auto", padding: "2rem 1.5rem 1rem", direction: "rtl" }}>
          <h1 className="section-title" style={{ fontFamily: "var(--font-urdu, var(--font-head))" }}><span aria-hidden="true">🔍</span>{" "}{company.urduAcronym} درخواست ٹریکنگ
          </h1>
          <div className="enc-info-box">
            <strong>{company.urduAcronym} الگ پورٹل استعمال کرتا ہے</strong>
            <p style={{ margin: ".5rem 0 .75rem", fontSize: ".9rem", lineHeight: 1.75 }}>{company.portalNote}</p>
            {company.alternatePortal && (
              <a href={company.alternatePortal} target="_blank" rel="noopener noreferrer" style={{ color: "var(--accent)", fontWeight: 600 }}>
                {company.alternatePortal} وزٹ کریں →
              </a>
            )}
          </div>
        </div>
      )}

      <div style={{ maxWidth: 820, margin: "0 auto", padding: "1.5rem 1.5rem 4rem", direction: "rtl", fontFamily: "var(--font-urdu, var(--font-head))" }}>
        <p style={{ color: "var(--text-2)", lineHeight: 1.9, fontSize: ".93rem", marginBottom: "1.25rem" }}>
          {encTrackLedeUr(company)}
        </p>

        <h2 style={{ fontFamily: "var(--font-urdu, var(--font-head))", fontSize: "1.2rem", fontWeight: 700, color: "var(--ink)", margin: "0 0 1rem", borderBottom: "2px solid var(--accent)", paddingBottom: ".5rem" }}>
          {company.urduAcronym} درخواست کا حال کیسے چیک کریں
        </h2>
        <ol style={{ paddingRight: "1.5rem", paddingLeft: 0, color: "var(--text-2)", lineHeight: 2.2, display: "flex", flexDirection: "column", gap: ".35rem", fontSize: ".95rem" }}>
          <li>درخواست کی قسم منتخب کریں: نئی کنکشن یا تبدیلی درخواست</li>
          <li>تلاش کا طریقہ منتخب کریں: ٹریکنگ آئی ڈی یا شناختی کارڈ</li>
          <li>11 ہندسوں والی ٹریکنگ آئی ڈی یا 13 ہندسوں والا شناختی کارڈ نمبر درج کریں</li>
          <li>ٹریک بٹن پر کلک کریں</li>
          <li>اپنی درخواست کا موجودہ اسٹیٹس دیکھیں</li>
        </ol>

        <h2 style={{ fontFamily: "var(--font-urdu, var(--font-head))", fontSize: "1.2rem", fontWeight: 700, color: "var(--ink)", margin: "2rem 0 1rem", borderBottom: "2px solid var(--accent)", paddingBottom: ".5rem" }}>
          درخواست کے مراحل اور ان کا مطلب
        </h2>
        {[
          { status: "درخواست موصول / جمع", meaning: `آپ کی درخواست ${company.urduAcronym} کے سسٹم میں محفوظ ہو گئی ہے۔ آپ کو ایک ٹریکنگ آئی ڈی دی جائے گی۔ فی الحال کوئی کارروائی ضروری نہیں۔` },
          { status: "دستاویزات کی جانچ", meaning: `${company.urduAcronym} کے افسران آپ کے جمع کردہ دستاویزات کی تصدیق کر رہے ہیں۔ یقینی بنائیں کہ آپ کا موبائل نمبر قابلِ رسائی ہو۔` },
          { status: "سروے شیڈول / میدانی سروے", meaning: `${company.urduAcronym} کی تکنیکی ٹیم آپ کی جائیداد کا معائنہ کرنے آئے گی۔ گھر پر ایک ذمہ دار فرد موجود رکھیں۔` },
          { status: "ڈیمانڈ نوٹس جاری", meaning: `${company.urduAcronym} نے آپ کے کنکشن کی لاگت کا حساب لگا لیا ہے۔ فوری ڈیمانڈ نوٹس پرنٹ کریں اور بینک میں ادا کریں۔` },
          { status: "ادائیگی وصول / رسید اپلوڈ", meaning: `ادائیگی کی تصدیق ہو گئی ہے۔ ${company.urduAcronym} میٹر لگانے کی تیاری شروع کرے گا۔` },
          { status: "کنکشن مکمل", meaning: `آپ کا بجلی میٹر لگ گیا ہے اور کنکشن فعال ہو گیا ہے۔ میٹر نمبر اور ابتدائی ریڈنگ نوٹ کریں۔` },
        ].map(({ status, meaning }) => (
          <div key={status} style={{ marginBottom: "1rem", padding: ".875rem 1.25rem", background: "var(--bg-alt)", borderRadius: "var(--r-sm)", borderRight: "3px solid var(--accent)" }}>
            <p style={{ fontWeight: 700, color: "var(--ink)", margin: "0 0 .3rem", fontSize: ".95rem" }}>{status}</p>
            <p style={{ color: "var(--text-2)", lineHeight: 1.75, margin: 0, fontSize: ".9rem" }}>{meaning}</p>
          </div>
        ))}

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


        <div style={{ marginTop: "2rem", padding: "1rem 1.25rem", background: "var(--bg-alt)", borderRadius: "var(--r-sm)", border: "1px solid var(--border)", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: ".75rem" }}>
          <Link href={`/${disco}-track-application`} style={{ color: "var(--accent)", fontWeight: 600, fontSize: ".9rem" }}>→ Read in English</Link>
          <span style={{ color: "var(--text-2)", fontSize: ".9rem" }}>انگریزی میں پڑھیں</span>
        </div>
      </div>
    </>
  );
}
