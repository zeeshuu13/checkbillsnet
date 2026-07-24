import Image from "next/image";
import Link from "next/link";
import { PageSeoBlocks } from "@/components/seo/PageSeoBlocks";
import { HOME_IMAGES } from "@/lib/content/homeImages";

type Props = {
  path: string;
  pageTitle: string;
  pageDescription: string;
  heroTitle: string;
  heroLead: string;
};

const FAQ_ITEMS = [
  {
    question: "SNGPL گیس بل آن لائن کیسے چیک کریں؟",
    answer: "SNGPL بل چیکر کھولیں، 11 ہندسوں کا کنزیومر نمبر درج کریں، پھر سرکاری SNGPL بل ویو پر جائیں۔",
  },
  {
    question: "کیا SNGPL ڈپلیکیٹ بل ڈاؤن لوڈ یا پرنٹ ہوسکتا ہے؟",
    answer: "جی ہاں، سرکاری بل صفحہ کھلنے کے بعد براؤزر کے پرنٹ/ڈاؤن لوڈ آپشن سے PDF محفوظ کی جا سکتی ہے۔",
  },
  {
    question: "SNGPL بل چیک کے لیے کون سا نمبر چاہیے؟",
    answer: "آپ کو بل پر درج 11 ہندسوں والا کنزیومر نمبر درکار ہوتا ہے۔",
  },
];

export function UrduGasSeoContentPage({
  path,
  pageTitle,
  pageDescription,
  heroTitle,
  heroLead,
}: Props) {
  return (
    <>
      <PageSeoBlocks
        path={path}
        name={pageTitle}
        description={pageDescription}
        breadcrumb={[
          { name: "ہوم", path: "/ur" },
          { name: "گیس بل", path: "/ur/gas-bill-online" },
          { name: heroTitle, path },
        ]}
        faq={FAQ_ITEMS}
      />

      <article className="company-page-header" dir="rtl">
        <section className="hp-hero" aria-labelledby="gas-seo-hero-title-ur">
          <Image
            src={HOME_IMAGES.electricBg}
            alt=""
            fill
            className="hp-hero__bg-img"
            priority
            fetchPriority="high"
            loading="eager"
            sizes="100vw"
            style={{ pointerEvents: "none" }}
          />
          <div className="hp-hero__inner">
            <div>
              <nav className="breadcrumb" aria-label="بریڈ کرمب" style={{ marginBottom: "1.5rem" }}>
                <ol className="breadcrumb__list" style={{ color: "rgba(255,255,255,.65)" }}>
                  <li>
                    <Link href="/ur" style={{ color: "rgba(255,255,255,.85)" }}>ہوم</Link>
                  </li>
                  <li>
                    <Link href="/ur/gas-bill-online" style={{ color: "rgba(255,255,255,.85)" }}>گیس بل</Link>
                  </li>
                  <li aria-current="page" style={{ color: "#fff" }}>{heroTitle}</li>
                </ol>
              </nav>
              <p className="hp-hero__eyebrow" style={{ marginBottom: ".75rem" }}>SNGPL گیس بل گائیڈ اور چیکر</p>
              <h1 id="gas-seo-hero-title-ur" className="hp-hero__h1">{heroTitle}</h1>
              <p className="hp-hero__lead" style={{ maxWidth: "640px" }}>{heroLead}</p>
              <ul className="hp-hero__badges" aria-label="اہم نکات">
                <li className="hp-hero__badge">✓ سرکاری SNGPL فلو</li>
                <li className="hp-hero__badge">✓ 11 ہندسوں کی تلاش</li>
                <li className="hp-hero__badge">✓ ڈپلیکیٹ بل سپورٹ</li>
                <li className="hp-hero__badge">✓ موبائل فرینڈلی</li>
              </ul>
            </div>

            <div className="hp-search-card" id="gas-seo-quick-links-ur" dir="rtl">
              <h2 className="hp-search-card__title">گیس بل فوری لنکس</h2>
              <p style={{ fontSize: ".9rem", color: "var(--text-3)", marginBottom: "1rem" }}>
                کسی بھی گیس بل صفحہ پر جائیں یا براہِ راست SNGPL چیکر کھولیں۔
              </p>
              <nav className="seo-tool-other-discos__grid" style={{ gap: ".55rem" }}>
                <Link href="/ur/gas-bill-online" className="seo-tool-other-discos__link" style={{ padding: ".65rem .8rem" }}>گیس بل آن لائن</Link>
                <Link href="/ur/sngpl-bill-check" className="seo-tool-other-discos__link" style={{ padding: ".65rem .8rem", fontWeight: 800 }}>SNGPL بل چیک</Link>
              </nav>
            </div>
          </div>
        </section>
      </article>

      <div className="seo-tool-page" dir="rtl">
        <div className="seo-tool-page__inner">
          <section className="seo-tool-page__card">
            <h2 className="seo-tool-page__h2">1. سرکاری گیس بل پراسیس</h2>
            <p className="seo-tool-page__p">
              SNGPL (سوئی ناردرن گیس پائپ لائنز لمیٹڈ) پاکستان کے شمالی اور وسطی علاقوں کو گیس فراہم کرتی ہے، اور 11 ہندسوں
              کے کنزیومر نمبر کے ذریعے بل جاری کرتی ہے۔ یہ گائیڈ آپ کو سرکاری کنزیومر-نمبر فلو کے ذریعے موجودہ بل، آخری تاریخ
              اور چارجز دیکھنے کا طریقہ بتاتی ہے۔ SSGC (سوئی سدرن) کی سندھ اور بلوچستان کوریج فی الحال اس صفحہ پر شامل نہیں۔
            </p>
          </section>

          <section className="seo-tool-page__card">
            <h2 className="seo-tool-page__h2">2. کنزیومر نمبر کی ضرورت</h2>
            <p className="seo-tool-page__p">
              SNGPL بل چیک کے لیے 11 ہندسوں کا کنزیومر نمبر ضروری ہے۔
            </p>
          </section>

          <section className="seo-tool-page__card">
            <h2 className="seo-tool-page__h2">3. بل چیک کرنے کا طریقہ</h2>
            <ul className="seo-tool-page__ul">
              <li>SNGPL بل چیکر کھولیں۔</li>
              <li>11 ہندسوں کا کنزیومر نمبر درج کریں۔</li>
              <li>سرکاری بل ویو پر جائیں۔</li>
              <li>رقم، تاریخ اجرا، اور آخری تاریخ چیک کریں۔</li>
            </ul>
          </section>

          <section className="seo-tool-page__card">
            <h2 className="seo-tool-page__h2">4. کن چیزوں کی تصدیق کریں</h2>
            <ul className="seo-tool-page__ul">
              <li>موجودہ بل اور آخری تاریخ</li>
              <li>گیس چارجز، فکسڈ چارجز، GST</li>
              <li>بقایا، ایڈجسٹمنٹ، سرچارج</li>
              <li>ماہانہ استعمال اور ادائیگی ہسٹری</li>
            </ul>
          </section>


          <section className="seo-tool-page__card">
            <h2 className="seo-tool-page__h2">5. ڈپلیکیٹ بل ڈاؤن لوڈ / پرنٹ</h2>
            <p className="seo-tool-page__p">
              سرکاری صفحہ کھلنے کے بعد براؤزر سے PDF محفوظ کریں یا پرنٹ نکالیں۔
            </p>
          </section>

          <section className="seo-tool-page__card">
            <h2 className="seo-tool-page__h2">6. ادائیگی کے نکات</h2>
            <ul className="seo-tool-page__ul">
              <li>آخری تاریخ سے پہلے ادائیگی کریں۔</li>
              <li>ریکارڈ کے لیے اسکرین شاٹ یا PDF رکھیں۔</li>
              <li>ادائیگی سے پہلے کنزیومر نمبر اور مہینہ میچ کریں۔</li>
            </ul>
          </section>

          <section className="seo-tool-page__card">
            <h2 className="seo-tool-page__h2">7. فوری لنک</h2>
            <p className="seo-tool-page__p">
              ابھی SNGPL چیکر کھولیں:
              <br />
              <Link href="/ur/sngpl-bill-check" className="seo-tool-page__link">SNGPL بل چیک</Link>
            </p>
          </section>

          <section className="seo-tool-page__card seo-tool-page__card--faq-wide">
            <h2 className="seo-tool-page__h2" style={{ padding: "1.25rem 1.5rem 0" }}>8. عام سوالات</h2>
            <div className="seo-tool-page__faq-list">
              {FAQ_ITEMS.map((faq) => (
                <details key={faq.question} className="seo-tool-page__faq-item">
                  <summary className="seo-tool-page__faq-q">{faq.question}</summary>
                  <p className="seo-tool-page__faq-a">{faq.answer}</p>
                </details>
              ))}
            </div>
          </section>
        </div>
      </div>
    </>
  );
}
