import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { getSiteUrl } from "@/lib/seo/siteUrl";
import { buildAlternates } from "@/lib/seo/hreflang";
import { ENC_COMPANIES, getEncCompanyById, getEncChangeUrl, encChangeLedeUr } from "@/lib/data/encServices";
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

  const title = `${company.urduAcronym} تبدیلی درخواست — نام، ٹیرف، لوڈ`;
  const desc = `${company.urduAcronym} بجلی میٹر پر نام تبدیل، ٹیرف تبدیل یا لوڈ میں اضافے کے لیے آن لائن درخواست دیں۔ مطلوبہ دستاویزات، اقدامات اور فیس کی مکمل معلومات۔`;

  return {
    title,
    description: desc,
    alternates: buildAlternates({ englishPath: `/${disco}-change-application`, isUrduPrimary: true }),
    openGraph: {
      images: ogImages(),
      title,
      description: desc,
      url: `${getSiteUrl()}/ur/${disco}-change-application`,
      locale: "ur_PK",
      type: "website",
    },
    robots: { index: true, follow: true },
  };
}

export default async function UrduChangeApplicationDiscoPage({ params }: Props) {
  const { disco } = await params;
  const company = getEncCompanyById(disco);
  if (!company) notFound();

  const changeUrl = getEncChangeUrl(company);

  const faqs = [
    {
      question: `${company.acronym} ${company.urduAcronym} میں بجلی میٹر پر نام تبدیل کیسے کریں؟`,
      answer: `نام تبدیل کے لیے آفیشل ${company.acronym} پورٹل پر آن لائن تبدیلی درخواست جمع کروائیں۔ نئے مالک کا شناختی کارڈ، پراپرٹی منتقلی دستاویز، اور موجودہ بل کی کاپی ضروری ہے۔ تمام واجبات ادا کریں — نادہندہ بقایا ہونے پر ${company.acronym} نام تبدیل نہیں کرے گا۔ دستاویزات کی تصدیق کے بعد ڈیمانڈ نوٹس جاری ہوگا جو بینک میں ادا کریں۔`,
    },
    {
      question: `${company.acronym} تبدیلی درخواست کے لیے کون سے کاغذات چاہییں؟`,
      answer: `نام تبدیل کے لیے: (1) نئے مالک کا تصدیق شدہ شناختی کارڈ، (2) پراپرٹی منتقلی دستاویز (خریداری، ہبہ، وراثت)، (3) گواہ کا تصدیق شدہ شناختی کارڈ، (4) موجودہ ${company.acronym} بل کی کاپی۔ ٹیرف تبدیل کے لیے کاروبار کی دستاویزات ضروری ہیں۔ لوڈ تبدیل کے لیے لائسنس یافتہ وائرنگ کنٹریکٹر کی رپورٹ لازمی ہے۔`,
    },
    {
      question: `${company.acronym} لوڈ انہانسمنٹ کیا ہے اور کیسے اپلائی کریں؟`,
      answer: `لوڈ انہانسمنٹ کا مطلب ہے موجودہ کنکشن پر منظور شدہ بجلی کی مقدار (کلو واٹ) میں اضافہ — مثلاً 5 کلو واٹ سے 10 کلو واٹ۔ بھاری مشینیں، ایئر کنڈیشنرز، یا صنعتی آلات لگانے سے پہلے لوڈ بڑھوانا ضروری ہے۔ ${company.acronym} ٹیکنیکل سروے کرے گا اور ڈیمانڈ نوٹس جاری کرے گا۔ ادائیگی کے بعد میٹر یا کیبل اپ گریڈ کی جاتی ہے۔`,
    },
    {
      question: `${company.acronym} تبدیلی درخواست میں کتنا وقت لگتا ہے؟`,
      answer: `نام تبدیل میں عموماً 15 سے 30 کام کے دن لگتے ہیں۔ ٹیرف تبدیل میں 10 سے 20 دن اور لوڈ تبدیل میں 30 سے 60 دن لگ سکتے ہیں کیونکہ اس میں ٹیکنیکل سروے شامل ہوتا ہے۔ دستاویزات مکمل ہونے اور بقایا صفر ہونے کی صورت میں عمل تیز ہوتا ہے۔`,
    },
    {
      question: `کیا ${company.acronym} تبدیلی درخواست پر فیس لگتی ہے؟`,
      answer: `جی ہاں، ${company.acronym} تبدیلی درخواست پر انتظامی اور پروسیسنگ فیس وصول کرتا ہے۔ نام تبدیل کی فیس منتقلی کی نوعیت پر منحصر ہے۔ لوڈ انہانسمنٹ میں بنیادی ڈھانچے کی اپ گریڈیشن کی لاگت بھی شامل ہو سکتی ہے۔ تمام واجب الادا رقم ڈیمانڈ نوٹس میں واضح طور پر درج ہوگی۔`,
    },
  ];

  const headingS: React.CSSProperties = {
    fontFamily: "var(--font-urdu, var(--font-head))",
    fontWeight: 700,
    color: "var(--ink)",
    fontSize: "1.15rem",
    margin: "2.25rem 0 .75rem",
    paddingBottom: ".5rem",
    borderBottom: "2px solid var(--accent)",
  };
  const leadS: React.CSSProperties = {
    fontFamily: "var(--font-urdu, var(--font-head))",
    color: "var(--text-2)",
    lineHeight: 1.9,
    fontSize: ".93rem",
    marginBottom: "1.25rem",
  };

  return (
    <>
      <EncServiceJsonLd
        name={`${company.acronym} تبدیلی درخواست — CheckBills.net`}
        url={`${getSiteUrl()}/ur/${disco}-change-application`}
        description={`${company.acronym} نام، ٹیرف اور لوڈ تبدیلی سروسز`}
        serviceType="Electricity Connection Services"
        regions={company.regions}
      />
      <FaqJsonLd faqs={faqs} />
      <BreadcrumbJsonLd
        items={[
          { name: "ENC سروسز", path: "/ur/enc-services" },
          { name: company.acronym, path: `/ur/enc-services/${disco}` },
          { name: "تبدیلی درخواست", path: `/ur/${disco}-change-application` },
        ]}
      />

      {/* Breadcrumb */}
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
        <Link href={`/ur/enc-services/${disco}`} style={{ color: "var(--accent)" }}>{company.acronym}</Link>
        <span>›</span>
        <span>تبدیلی درخواست</span>
      </div>

      {/* Hero */}
      <div style={{ background: "linear-gradient(135deg, var(--accent-wash) 0%, rgba(37,99,235,.06) 100%)", borderBottom: "1px solid var(--border)" }}>
        <div style={{ maxWidth: 820, margin: "0 auto", padding: "2rem 1.5rem" }}>
          <span className="eyebrow">تبدیلی درخواست — {company.acronym}</span>
          <h1
            className="section-title"
            style={{ fontFamily: "var(--font-urdu, var(--font-head))", marginBottom: ".6rem", direction: "rtl" }}
          ><span aria-hidden="true">🔄</span>{" "}{company.acronym} تبدیلی درخواست — نام، ٹیرف اور لوڈ
          </h1>
          <p
            className="section-deck"
            style={{ fontFamily: "var(--font-urdu, var(--font-head))", lineHeight: 1.9, direction: "rtl" }}
          >
            {encChangeLedeUr(company)}
          </p>
        </div>
      </div>

      <div style={{ maxWidth: 820, margin: "0 auto", padding: "2rem 1.5rem 5rem" }}>

        {/* Application Types */}
        <h2 style={headingS}>تبدیلی درخواست کی اقسام</h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(230px, 1fr))", gap: "1rem", marginBottom: "1.75rem" }}>
          {[
            {
              icon: "👤",
              title: "نام تبدیل (ملکیت ٹرانسفر)",
              badge: "15–30 کام کے دن",
              badgeColor: "#dbeafe",
              badgeText: "#1e40af",
              desc: "جائیداد کی خریداری، ہبہ، یا وراثت کے بعد میٹر نام تبدیل کروائیں۔ تمام بقایا صفر ہونا ضروری ہے۔",
            },
            {
              icon: "📊",
              title: "ٹیرف تبدیل (کیٹیگری)",
              badge: "10–20 کام کے دن",
              badgeColor: "#d1fae5",
              badgeText: "#245840",
              desc: "گھریلو سے تجارتی یا تجارتی سے گھریلو ٹیرف کیٹیگری تبدیل کریں۔",
            },
            {
              icon: "⚡",
              title: "لوڈ انہانسمنٹ / کمی",
              badge: "30–60 کام کے دن",
              badgeColor: "#fef9c3",
              badgeText: "#854d0e",
              desc: "بھاری آلات کے لیے منظور شدہ بجلی کی حد بڑھائیں۔ ٹیکنیکل سروے لازمی ہے۔",
            },
          ].map(({ icon, title, badge, badgeColor, badgeText, desc }) => (
            <div
              key={title}
              style={{
                background: "var(--surface)",
                border: "1px solid var(--border-2)",
                borderRadius: "var(--r-md)",
                padding: "1.2rem",
                boxShadow: "var(--sh-xs)",
                direction: "rtl",
              }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: ".5rem", flexWrap: "wrap", gap: ".4rem" }}>
                <span style={{ fontSize: "1.6rem" }}>{icon}</span>
                <span style={{ background: badgeColor, color: badgeText, fontSize: ".7rem", fontWeight: 700, padding: ".18rem .6rem", borderRadius: "999px" }}>⏱ {badge}</span>
              </div>
              <p style={{ fontWeight: 700, color: "var(--ink)", margin: "0 0 .4rem", fontSize: ".95rem", fontFamily: "var(--font-urdu, var(--font-head))" }}>{title}</p>
              <p style={{ color: "var(--text-2)", fontSize: ".86rem", margin: 0, lineHeight: 1.8, fontFamily: "var(--font-urdu, var(--font-head))" }}>{desc}</p>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div style={{ background: "linear-gradient(135deg, var(--ink) 0%, #1e40af 100%)", borderRadius: "var(--r-md)", padding: "1.75rem 2rem", marginBottom: "2rem", textAlign: "center" }}>
          <p style={{ fontWeight: 700, color: "#fff", margin: "0 0 .5rem", fontFamily: "var(--font-urdu, var(--font-head))", fontSize: "1rem" }}>
            آن لائن تبدیلی درخواست ابھی جمع کروائیں
          </p>
          <p style={{ color: "rgba(255,255,255,.8)", fontSize: ".88rem", margin: "0 0 1.25rem", fontFamily: "var(--font-urdu, var(--font-head))", lineHeight: 1.7 }}>
            آفیشل {company.acronym} پورٹل پر اپنا میٹر نمبر اور شناختی کارڈ تیار رکھیں۔
          </p>
          <a
            href={changeUrl}
            target="_blank"
            rel="noopener noreferrer"
            style={{ display: "inline-block", background: "#facc15", color: "#1e293b", padding: ".8rem 1.75rem", borderRadius: "var(--r-sm)", fontWeight: 700, fontSize: ".95rem", textDecoration: "none" }}
          >
            آفیشل پورٹل پر درخواست دیں ←
          </a>
        </div>


        {/* Steps */}
        <h2 style={headingS}>مرحلہ وار رہنمائی</h2>
        <p style={leadS}>تمام تبدیلی درخواستوں کا عمل یکساں ہے — صرف دستاویزات اور فیس مختلف ہوتی ہے۔</p>
        {[
          { step: "مرحلہ 1 — درخواست کی قسم منتخب کریں", detail: `اوپر دی گئی تین اقسام میں سے اپنی ضرورت کے مطابق درخواست کی قسم چنیں۔ غلط قسم منتخب کرنے پر دوبارہ درخواست دینی پڑے گی اور وقت ضائع ہوگا۔ اگر یقین نہ ہو تو ${company.helpline ?? "آفیشل ہیلپ لائن"} پر رابطہ کریں۔` },
          { step: "مرحلہ 2 — تمام بقایا ادا کریں", detail: `${company.acronym} نام تبدیل کی درخواست اس وقت تک پروسیس نہیں کرتا جب تک میٹر پر کوئی بقایا باقی ہو۔ CheckBills.net سے موجودہ بل ڈاؤن لوڈ کریں اور تمام واجبات ادا کریں۔ آن لائن ادائیگی کے 2 سے 3 بینکنگ دن بعد درخواست جمع کروائیں۔` },
          { step: "مرحلہ 3 — دستاویزات تیار کریں", detail: `اپنی قسم کے مطابق دستاویزات اکٹھے کریں۔ شناختی کارڈ کی کاپی مصدقہ ہونی ضروری ہے — صرف دستخط شدہ کاپیاں منظور نہیں ہوتیں۔ دستاویزات 300 DPI پر اسکین کریں، JPEG یا PDF، ہر فائل 2 MB سے کم۔` },
          { step: "مرحلہ 4 — آن لائن درخواست جمع کروائیں", detail: `${company.acronym} آفیشل پورٹل پر لاگ ان کریں، موجودہ میٹر نمبر درج کریں، تبدیلی کی قسم منتخب کریں، دستاویزات اپ لوڈ کریں اور درخواست جمع کروائیں۔ ٹریکنگ آئی ڈی موبائل پر SMS کے ذریعے موصول ہوگی — محفوظ رکھیں۔` },
          { step: "مرحلہ 5 — تصدیق اور ڈیمانڈ نوٹس", detail: `${company.acronym} دستاویزات کی تصدیق کرے گا اور اگر ضروری ہو تو فیلڈ سروے کرے گا۔ تصدیق کے بعد ڈیمانڈ نوٹس جاری ہوگا جو نزدیکی بینک میں ادا کریں اور رسید پورٹل پر اپ لوڈ کریں۔ ادائیگی کے بعد ${company.acronym} نظام میں تبدیلی نافذ کردی جائے گی۔` },
        ].map(({ step, detail }, i) => (
          <div key={step} style={{ display: "flex", gap: "1rem", marginBottom: "1.25rem", direction: "rtl" }}>
            <div style={{ flexShrink: 0, width: 36, height: 36, borderRadius: "50%", background: "var(--accent)", color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 800, fontSize: ".9rem" }}>{i + 1}</div>
            <div>
              <p style={{ fontWeight: 700, color: "var(--ink)", margin: "0 0 .35rem", fontFamily: "var(--font-urdu, var(--font-head))", fontSize: ".95rem" }}>{step}</p>
              <p style={{ color: "var(--text-2)", lineHeight: 1.85, margin: 0, fontFamily: "var(--font-urdu, var(--font-head))", fontSize: ".9rem" }}>{detail}</p>
            </div>
          </div>
        ))}


        {/* FAQ */}
        <h2 style={headingS}>اکثر پوچھے گئے سوالات</h2>
        <div style={{ display: "flex", flexDirection: "column", gap: ".75rem" }}>
          {faqs.map((faq) => (
            <details
              key={faq.question}
              style={{ background: "var(--surface)", borderRadius: "var(--r-sm)", border: "1px solid var(--border-2)", boxShadow: "var(--sh-xs)" }}
            >
              <summary
                style={{
                  padding: ".85rem 1.1rem",
                  fontWeight: 600,
                  cursor: "pointer",
                  color: "var(--ink)",
                  fontSize: ".92rem",
                  lineHeight: 1.7,
                  fontFamily: "var(--font-urdu, var(--font-head))",
                  direction: "rtl",
                }}
              >
                {faq.question}
              </summary>
              <p
                style={{
                  padding: ".5rem 1.1rem 1rem",
                  margin: 0,
                  color: "var(--text-2)",
                  lineHeight: 1.85,
                  fontSize: ".9rem",
                  borderTop: "1px solid var(--border)",
                  fontFamily: "var(--font-urdu, var(--font-head))",
                  direction: "rtl",
                }}
              >
                {faq.answer}
              </p>
            </details>
          ))}
        </div>

        {/* Related links */}
        <div
          style={{
            marginTop: "2.5rem",
            paddingTop: "1.5rem",
            borderTop: "1px solid var(--border)",
            display: "flex",
            gap: "1rem",
            flexWrap: "wrap",
            fontSize: ".85rem",
          }}
        >
          <Link href={`/ur/enc-services/${disco}`} style={{ color: "var(--accent)" }}>← {company.acronym} ENC سروسز</Link>
          <Link href={`/ur/${disco}-track-application`} style={{ color: "var(--accent)" }}>درخواست ٹریک کریں</Link>
          <Link href={`/ur/${disco}-new-connection`} style={{ color: "var(--accent)" }}>نئے کنکشن کی درخواست</Link>
          <Link href={`/${disco}-change-application`} style={{ color: "var(--accent)" }}>English</Link>
        </div>

      </div>
    </>
  );
}
