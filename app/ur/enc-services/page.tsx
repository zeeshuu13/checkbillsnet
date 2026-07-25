import type { Metadata } from "next";
import Link from "next/link";
import { getSiteUrl } from "@/lib/seo/siteUrl";
import { ENC_COMPANIES } from "@/lib/data/encServices";
import { FaqJsonLd } from "@/components/seo/FaqJsonLd";
import { ogImages } from "@/lib/seo/ogTwitter";

const TITLE = "ENC سروسز — درخواست اور ٹریکنگ";
const DESC =
  "نئے بجلی کنکشن کی درخواست آن لائن دیں، اپنی درخواست ٹریک کریں، یا ڈیمانڈ نوٹس ادا کریں — تمام پاکستانی ڈسکوز۔";

export const metadata: Metadata = {
  title: TITLE,
  description: DESC,
  alternates: {
    canonical: `${getSiteUrl()}/ur/enc-services`,
    languages: {
      en: `${getSiteUrl()}/enc-services`,
      ur: `${getSiteUrl()}/ur/enc-services`,
    },
  },
  openGraph: {
      images: ogImages(),
    title: TITLE,
    description: DESC,
    url: `${getSiteUrl()}/ur/enc-services`,
    locale: "ur_PK",
    type: "website",
  },
  robots: { index: true, follow: true },
};

const UR_SERVICES = [
  { href: "/track-application", icon: "🔍", title: "درخواست ٹریک کریں", desc: "اپنی نئے بجلی کنکشن یا تبدیلی کی درخواست کو ٹریکنگ آئی ڈی یا شناختی کارڈ سے چیک کریں۔" },
  { href: "/new-connection", icon: "⚡", title: "نئے کنکشن کی درخواست", desc: "LESCO، GEPCO، PESCO، HESCO، SEPCO، QESCO، TESCO اور HAZECO کے لیے نئے بجلی کنکشن کی آن لائن درخواست دیں۔" },
  { href: "/change-application", icon: "🔄", title: "نام / ٹیرف / لوڈ تبدیل کریں", desc: "موجودہ بجلی کنکشن پر نام، ٹیرف، یا سینکشنڈ لوڈ تبدیل کرنے کی درخواست آن لائن دیں۔" },
  { href: "/enc-services/print-demand-notice", icon: "📄", title: "ڈیمانڈ نوٹس پرنٹ کریں", desc: "اپنی ٹریکنگ آئی ڈی سے ڈیمانڈ نوٹس پرنٹ کریں۔" },
  { href: "/enc-services/print-form", icon: "🖨️", title: "درخواست فارم پرنٹ کریں", desc: "اپنی سبمٹ کی گئی درخواست کا فارم ڈاؤن لوڈ اور پرنٹ کریں۔" },
  { href: "/enc-services/pay-demand-notice", icon: "💳", title: "ڈیمانڈ نوٹس ادا کریں (LESCO)", desc: "LESCO صارفین آن لائن ڈیمانڈ نوٹس ادا کریں۔" },
  { href: "/enc-services/upload-demand-notice", icon: "📤", title: "ادا شدہ نوٹس اپ لوڈ کریں", desc: "بینک ادائیگی کی رسید اپ لوڈ کریں۔" },
];

const UR_FAQS = [
  {
    question: "ENC پورٹل کیا ہے؟",
    answer: "ENC (Electricity New Connection) پاکستان کا سرکاری آن لائن پورٹل ہے جہاں سے تمام بڑے ڈسکوز (LESCO، GEPCO، PESCO وغیرہ) کے لیے نئے بجلی کنکشن کی درخواست دی جا سکتی ہے، ٹریک کیا جا سکتا ہے، اور ڈیمانڈ نوٹس سے متعلق کام کیا جا سکتا ہے۔",
  },
  {
    question: "نئے بجلی کنکشن کے لیے کون سے کاغذات چاہئیں؟",
    answer: "نئے بجلی کنکشن کے لیے درکار دستاویزات: (1) پراپرٹی دستاویز کی کاپی، (2) درخواست دہندہ کا تصدیق شدہ شناختی کارڈ، (3) گواہ کا تصدیق شدہ شناختی کارڈ، (4) پڑوسی کے بجلی بل کی کاپی، (5) وائرنگ کنٹریکٹر کی ٹیسٹ رپورٹ۔",
  },
  {
    question: "ڈیمانڈ نوٹس کیا ہوتا ہے؟",
    answer: "ڈیمانڈ نوٹس (DN) ایک سرکاری دستاویز ہے جو بتاتی ہے کہ نئے کنکشن سے پہلے کتنی رقم ادا کرنی ہوگی۔ یہ رقم نزدیکی بینک میں جمع کروائیں اور رسید ENC پورٹل پر اپ لوڈ کریں۔",
  },
  {
    question: "اپنی درخواست کیسے ٹریک کریں؟",
    answer: "اپنی درخواست ٹریک کرنے کے لیے 'درخواست ٹریک کریں' پر کلک کریں۔ اپنی کمپنی منتخب کریں اور ٹریکنگ آئی ڈی (11 ہندسے) یا شناختی کارڈ نمبر (13 ہندسے) درج کریں۔",
  },
];

export default function UrduEncServicesPage() {
  return (
    <>
      <div style={{ maxWidth: 960, margin: "0 auto", padding: "2rem 1.5rem 4rem" }}>
        <span className="eyebrow">ENC پورٹل</span>
        <h1 className="section-title"><span aria-hidden="true">⚡</span>{" "}ENC سروسز</h1>
        <p className="section-deck">
          پاکستان کے تمام بجلی تقسیم کمپنیوں کے لیے ENC پورٹل سروسز — نئے کنکشن کی درخواست، ٹریکنگ،
          ڈیمانڈ نوٹس، اور مزید — ایک جگہ۔
        </p>

        {/* Urdu Service Cards */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(250px, 1fr))",
            gap: "1rem",
            marginBottom: "2.5rem",
          }}
        >
          {UR_SERVICES.map((svc) => (
            <Link
              key={svc.href}
              href={svc.href}
              style={{
                background: "var(--surface)",
                border: "1.5px solid var(--border)",
                borderRadius: "var(--r-md)",
                padding: "1.25rem",
                textDecoration: "none",
                display: "flex",
                flexDirection: "column",
                gap: ".4rem",
                boxShadow: "var(--sh-xs)",
              }}
            >
              <span aria-hidden="true" style={{ fontSize: "1.75rem", lineHeight: 1 }}>{svc.icon}</span>
              <h2
                style={{
                  fontFamily: "var(--font-urdu, var(--font-head))",
                  fontWeight: 700,
                  color: "var(--ink)",
                  fontSize: "1rem",
                  margin: 0,
                }}
              >
                {svc.title}
              </h2>
              <p style={{ fontSize: ".86rem", color: "var(--text-2)", margin: 0, lineHeight: 1.7 }}>
                {svc.desc}
              </p>
            </Link>
          ))}
        </div>

        {/* Per-Company Links */}
        <h2
          style={{
            fontFamily: "var(--font-urdu, var(--font-head))",
            fontWeight: 700,
            color: "var(--ink)",
            fontSize: "1.15rem",
            margin: "2rem 0 1rem",
          }}
        >
          کمپنی کے مطابق ENC سروسز
        </h2>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))",
            gap: ".75rem",
            marginBottom: "2.5rem",
          }}
        >
          {ENC_COMPANIES.map((company) => (
            <Link
              key={company.id}
              href={`/ur/enc-services/${company.id}`}
              style={{
                background: "var(--bg-alt)",
                border: "1px solid var(--border)",
                borderRadius: "var(--r-sm)",
                padding: ".75rem 1rem",
                textDecoration: "none",
                display: "flex",
                flexDirection: "column",
                gap: ".2rem",
              }}
            >
              <span
                style={{
                  fontWeight: 700,
                  color: "var(--accent)",
                  fontSize: "1rem",
                }}
              >
                {company.acronym}
              </span>
              <span style={{ color: "var(--text-2)", fontSize: ".8rem" }}>
                {company.urduAcronym}
              </span>
              <span style={{ color: "var(--text-3)", fontSize: ".75rem" }}>
                {company.regions[0]}
              </span>
            </Link>
          ))}
        </div>


        {/* FAQ */}
        <h2
          style={{
            fontFamily: "var(--font-urdu, var(--font-head))",
            fontWeight: 700,
            color: "var(--ink)",
            fontSize: "1.15rem",
            margin: "2rem 0 1rem",
          }}
        >
          اکثر پوچھے گئے سوالات
        </h2>
        <div style={{ display: "flex", flexDirection: "column", gap: ".75rem" }}>
          {UR_FAQS.map((faq) => (
            <details
              key={faq.question}
              style={{
                background: "var(--bg-alt)",
                borderRadius: "var(--r-sm)",
                border: "1px solid var(--border)",
              }}
            >
              <summary
                style={{
                  padding: ".75rem 1rem",
                  fontWeight: 600,
                  cursor: "pointer",
                  color: "var(--ink)",
                  fontSize: ".9rem",
                  lineHeight: 1.7,
                  fontFamily: "var(--font-urdu, var(--font-head))",
                }}
              >
                {faq.question}
              </summary>
              <p
                style={{
                  padding: ".75rem 1rem",
                  margin: 0,
                  color: "var(--text-2)",
                  fontSize: ".88rem",
                  lineHeight: 1.8,
                  borderTop: "1px solid var(--border)",
                  fontFamily: "var(--font-urdu, var(--font-head))",
                }}
              >
                {faq.answer}
              </p>
            </details>
          ))}
        </div>

        <div
          style={{
            marginTop: "2rem",
            paddingTop: "1.5rem",
            borderTop: "1px solid var(--border)",
            fontSize: ".85rem",
            display: "flex",
            gap: "1rem",
            flexWrap: "wrap",
          }}
        >
          <Link href="/enc-services" style={{ color: "var(--accent)" }}>
            English version
          </Link>
          <Link href="/ur" style={{ color: "var(--accent)" }}>
            ← اردو ہوم
          </Link>
        </div>
      </div>

      <FaqJsonLd faqs={UR_FAQS} />
    </>
  );
}
