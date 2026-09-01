import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { getSiteUrl } from "@/lib/seo/siteUrl";
import { buildAlternates } from "@/lib/seo/hreflang";
import { ENC_COMPANIES, getEncCompanyById, encHubLedeUr } from "@/lib/data/encServices";
import { FaqJsonLd } from "@/components/seo/FaqJsonLd";
import { EncServiceJsonLd } from "@/components/enc/EncServiceJsonLd";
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

  const title = `${company.urduAcronym} ENC سروسز — نیا کنکشن اور ٹریکنگ`;
  const desc = `${company.urduAcronym} کے صارفین کے لیے ENC سروسز — نئے کنکشن کی درخواست، ٹریکنگ اور ڈیمانڈ نوٹس۔`;

  return {
    title,
    description: desc,
    alternates: buildAlternates({ englishPath: `/enc-services/${disco}`, isUrduPrimary: true }),
    openGraph: {
      images: ogImages(),
      title,
      description: desc,
      url: `${getSiteUrl()}/ur/enc-services/${disco}`,
      locale: "ur_PK",
      type: "website",
    },
    robots: { index: true, follow: true },
  };
}

export default async function UrduEncCompanyHubPage({ params }: Props) {
  const { disco } = await params;
  const company = getEncCompanyById(disco);
  if (!company) notFound();

  const services = [
    {
      href: `/ur/${disco}-track-application`,
      icon: "🔍",
      title: "درخواست ٹریک کریں",
      desc: `اپنی ${company.acronym} کنکشن درخواست کی موجودہ حالت ٹریکنگ آئی ڈی یا شناختی کارڈ سے دیکھیں۔`,
    },
    {
      href: `/ur/${disco}-new-connection`,
      icon: "⚡",
      title: "نئے کنکشن کی درخواست",
      desc: `${company.acronym} کے لیے آن لائن نئے بجلی کنکشن کی درخواست دیں۔`,
    },
    {
      href: `/ur/${disco}-change-application`,
      icon: "🔄",
      title: "نام / ٹیرف / لوڈ تبدیل کریں",
      desc: `موجودہ ${company.acronym} کنکشن پر تبدیلی کی درخواست دیں۔`,
    },
    {
      href: "/enc-services/print-demand-notice",
      icon: "📄",
      title: "ڈیمانڈ نوٹس پرنٹ کریں",
      desc: "اپنا ڈیمانڈ نوٹس ٹریکنگ آئی ڈی سے پرنٹ کریں۔",
    },
    {
      href: "/enc-services/upload-demand-notice",
      icon: "📤",
      title: "ادا شدہ نوٹس اپ لوڈ کریں",
      desc: "بینک رسید اپ لوڈ کریں۔",
    },
  ];

  const faqs = [
    {
      question: `${company.acronym} ${company.urduAcronym} کا نئے بجلی کنکشن کا عمل کیا ہے؟`,
      answer: company.supportsEncNewConn
        ? `اوپر دیا گیا آن لائن فارم بھریں اور جمع کروائیں۔ آپ کو ایک ٹریکنگ آئی ڈی ملے گی۔ ${company.acronym} آپ کی درخواست مکمل کرنے کے بعد ڈیمانڈ نوٹس جاری کرے گا جو بینک میں ادا کرنا ہوگی۔ رسید اپ لوڈ کے بعد میٹر نصب کردیا جائے گا۔`
        : company.portalNote ?? `${company.alternatePortal} پر جائیں۔`,
    },
    {
      question: `${company.acronym} کی درخواست کیسے ٹریک کریں؟`,
      answer: `درخواست ٹریک کرنے کا ٹول استعمال کریں۔ اپنی کمپنی منتخب کریں پھر 11 ہندسوں کی ٹریکنگ آئی ڈی یا 13 ہندسوں کا شناختی کارڈ نمبر درج کریں۔`,
    },
    {
      question: `نئے ${company.acronym} کنکشن کے لیے کون سے کاغذات لازمی ہیں؟`,
      answer: `ضروری دستاویزات: (1) پراپرٹی دستاویز، (2) درخواست دہندہ کا تصدیق شدہ قومی شناختی کارڈ، (3) گواہ کا تصدیق شدہ قومی شناختی کارڈ، (4) پڑوسی کے بجلی بل کی کاپی، (5) وائرنگ کنٹریکٹر کی ٹیسٹ رپورٹ۔`,
    },
    {
      question: `${company.acronym} ڈیمانڈ نوٹس کیا ہوتا ہے؟`,
      answer: `ڈیمانڈ نوٹس ایک سرکاری دستاویز ہے جس میں نئے کنکشن سے پہلے ادا کی جانے والی فیس درج ہوتی ہے۔ اسے نزدیکی بینک میں جمع کروائیں اور رسید ENC پورٹل پر اپ لوڈ کریں۔`,
    },
  ];

  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "ENC سروسز", path: "/ur/enc-services" },
          { name: company.acronym, path: `/ur/enc-services/${disco}` },
        ]}
      />
      <div
        style={{
          padding: ".75rem 1.5rem",
          background: "var(--bg-alt)",
          borderBottom: "1px solid var(--border-2)",
          fontSize: ".82rem",
          color: "var(--text-3)",
          display: "flex",
          gap: ".5rem",
          flexWrap: "wrap",
        }}
      >
        <Link href="/ur/enc-services" style={{ color: "var(--accent)" }}>ENC سروسز</Link>
        <span>›</span>
        <span>{company.acronym}</span>
      </div>

      <div style={{ maxWidth: 920, margin: "0 auto", padding: "2rem 1.5rem 4rem" }}>
        <span className="eyebrow">ENC پورٹل</span>
        <h1 className="section-title"><span aria-hidden="true">⚡</span>{" "}{company.acronym} ENC سروسز</h1>
        <p
          className="section-deck"
          style={{ fontFamily: "var(--font-urdu, var(--font-head))", lineHeight: 1.9 }}
        >
          {encHubLedeUr(company)}
        </p>

        {company.portalNote && (
          <div className="enc-info-box" style={{ marginBottom: "1.75rem" }}>
            <strong><span aria-hidden="true">ℹ️</span>{" "}{company.acronym} صارفین کے لیے اہم نوٹ</strong>
            <p
              style={{
                margin: ".4rem 0 .5rem",
                color: "var(--text-2)",
                fontSize: ".9rem",
                lineHeight: 1.8,
                fontFamily: "var(--font-urdu, var(--font-head))",
              }}
            >
              {company.portalNote}
            </p>
            {company.alternatePortal && (
              <a
                href={company.alternatePortal}
                target="_blank"
                rel="noopener noreferrer"
                style={{ color: "var(--accent)", fontWeight: 600, fontSize: ".88rem" }}
              >
                {company.alternatePortal} →
              </a>
            )}
          </div>
        )}

        {/* Service Cards */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(250px, 1fr))",
            gap: "1rem",
            marginBottom: "2.5rem",
          }}
        >
          {services.map((svc) => (
            <Link
              key={svc.href + svc.title}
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
              <p
                style={{
                  fontSize: ".86rem",
                  color: "var(--text-2)",
                  margin: 0,
                  lineHeight: 1.75,
                  fontFamily: "var(--font-urdu, var(--font-head))",
                }}
              >
                {svc.desc}
              </p>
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
          {faqs.map((faq) => (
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
                  lineHeight: 1.8,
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
                  lineHeight: 1.85,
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
            marginTop: "2.5rem",
            paddingTop: "1.5rem",
            borderTop: "1px solid var(--border)",
            fontSize: ".85rem",
            display: "flex",
            gap: "1rem",
            flexWrap: "wrap",
          }}
        >
          <Link href="/ur/enc-services" style={{ color: "var(--accent)" }}>← ENC سروسز</Link>
          <Link href={`/enc-services/${disco}`} style={{ color: "var(--accent)" }}>English</Link>
          <Link href={`/${disco}-bill-check`} style={{ color: "var(--accent)" }}>
            {company.acronym} بل چیک
          </Link>
        </div>
      </div>

      <EncServiceJsonLd
        name={`${company.acronym} ENC سروسز — CheckBills.net`}
        description={`${company.acronym} نئے بجلی کنکشن اور ٹریکنگ سروسز`}
        url={`${getSiteUrl()}/ur/enc-services/${disco}`}
        serviceType="Electricity Connection Services"
        regions={company.regions}
      />
      <FaqJsonLd faqs={faqs} />
    </>
  );
}
