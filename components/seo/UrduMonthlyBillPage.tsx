import Image from "next/image";
import Link from "next/link";
import type { MonthEntry, MonthSection } from "@/lib/content/monthlyBillContent";
import { MONTHS } from "@/lib/content/monthlyBillContent";
import { DISCOS } from "@/lib/data/discos";
import { billCheckSegmentForDiscoId } from "@/lib/seo/billCheck";
import { DISCO_URDU_NAMES } from "@/lib/content/urduContent";
import { HOME_IMAGES } from "@/lib/content/homeImages";
import { SEO_TOOL_SECTION_IMAGES } from "@/lib/content/seoToolImages";
import { SeoIllustratedCard } from "@/components/seo/SeoIllustratedCard";
import { OrganizationJsonLd } from "@/components/seo/OrganizationJsonLd";
import { IconCalendar, IconBolt, IconClipboard, IconCoins, IconSmartphone, IconLightbulb, IconBuilding, IconDocument, IconCheck, IconShield } from "@/components/icons/SvgIcon";

const SECTION_ICONS = [
  <IconCalendar key="cal" size={22} />,
  <IconClipboard key="clip" size={22} />,
  <IconBolt key="bolt" size={22} />,
  <IconDocument key="doc" size={22} />,
  <IconCoins key="coins" size={22} />,
  <IconBuilding key="bldg" size={22} />,
  <IconSmartphone key="phone" size={22} />,
  <IconLightbulb key="bulb" size={22} />,
  <IconShield key="shield" size={22} />,
  <IconCheck key="check" size={22} />,
];

const SECTION_IMAGES = [
  SEO_TOOL_SECTION_IMAGES.about,
  SEO_TOOL_SECTION_IMAGES.monthly,
  SEO_TOOL_SECTION_IMAGES.charges,
  SEO_TOOL_SECTION_IMAGES.anatomy,
  SEO_TOOL_SECTION_IMAGES.charges,
  SEO_TOOL_SECTION_IMAGES.about,
  SEO_TOOL_SECTION_IMAGES.payment,
  SEO_TOOL_SECTION_IMAGES.savings,
  SEO_TOOL_SECTION_IMAGES.knowledge,
  SEO_TOOL_SECTION_IMAGES.faq,
];

export function UrduMonthlyBillPage({
  month,
  year,
  sections,
}: {
  month: MonthEntry;
  year: number | null;
  sections: MonthSection[];
}) {
  const Y = year ?? new Date().getFullYear();
  const pageTitle = `${month.nameUr}${year ? " " + Y : ""} بل چیک`;

  const prevIdx = (month.num - 2 + 12) % 12;
  const nextIdx = month.num % 12;
  const prevMonth = MONTHS[prevIdx];
  const nextMonth = MONTHS[nextIdx];

  return (
    <>
      <OrganizationJsonLd />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "ہوم", item: "https://checkbills.net/ur" },
              { "@type": "ListItem", position: 2, name: pageTitle, item: `https://checkbills.net/ur/${month.slug}${year ? `-${year}` : ""}-bill-check` },
            ],
          }),
        }}
      />

      {sections[9] && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "FAQPage",
              mainEntity: sections[9].bodyUr
                .split(/سوال:\s+/)
                .filter(Boolean)
                .map((qa) => {
                  const [q, ...aParts] = qa.split(/\s+جواب:\s+/);
                  return {
                    "@type": "Question",
                    name: q?.trim(),
                    acceptedAnswer: { "@type": "Answer", text: aParts.join(" ").trim() },
                  };
                }),
            }),
          }}
        />
      )}

      {/* HERO */}
      <article className="company-page-header">
        <section className="hp-hero" aria-labelledby="monthly-hero-title-ur">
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
                  <li><Link href="/ur" style={{ color: "rgba(255,255,255,.85)" }}>ہوم</Link></li>
                  <li aria-current="page" style={{ color: "#fff" }}>{pageTitle}</li>
                </ol>
              </nav>
              <p className="hp-hero__eyebrow" style={{ background: "transparent", padding: 0, border: "none" }}>
                {month.seasonUr} {year ? Y : ""}
              </p>
              <h1 id="monthly-hero-title-ur" className="hp-hero__h1" style={{ fontSize: "clamp(1.8rem, 4vw, 2.8rem)" }}>
                {month.nameUr}{year ? ` ${Y}` : ""} بجلی بل چیک
              </h1>
              <p className="hp-hero__lead" style={{ maxWidth: "600px" }}>
                پاکستان میں کسی بھی ڈسکو کا {month.nameUr}{year ? ` ${Y}` : ""} بجلی بل چیک کریں۔
                اپنا ریفرنس نمبر درج کریں اور سرکاری ڈپلیکیٹ بل دیکھیں، ڈاؤن لوڈ کریں یا پرنٹ کریں۔
              </p>
            </div>
            <div className="hp-search-card" id="bill-search">
              <h2 className="hp-search-card__title">{month.nameUr} بل چیک کریں</h2>
              <p style={{ fontSize: ".9rem", color: "var(--text-3)", marginBottom: "1rem" }}>
                اپنی کمپنی منتخب کریں:
              </p>
              <nav className="seo-tool-other-discos__grid" style={{ gap: ".5rem" }}>
                {DISCOS.map((d) => {
                  const seg = billCheckSegmentForDiscoId(d.id);
                  return (
                    <Link
                      key={d.id}
                      href={`/ur/${seg}#company-bill-search`}
                      className="seo-tool-other-discos__link"
                      style={{ padding: ".6rem .75rem" }}
                    >
                      <span className="seo-tool-other-discos__acronym" style={{ fontSize: ".85rem" }}>{d.acronym}</span>
                    </Link>
                  );
                })}
              </nav>
              <p style={{ fontSize: ".82rem", color: "var(--text-3)", marginTop: "1rem" }}>
                یا <Link href="/ur#bill-search" style={{ fontWeight: 700, color: "var(--accent)" }}>ہوم بل چیکر</Link> استعمال کریں۔
              </p>
            </div>
          </div>
        </section>
      </article>

      {/* CONTENT SECTIONS */}
      <div className="seo-tool-page">
        <div className="seo-tool-page__inner">
          {sections.slice(0, 8).map((sec, i) => (
            <SeoIllustratedCard
              key={sec.id}
              title={sec.titleUr}
              icon={SECTION_ICONS[i]}
              imageSrc={SECTION_IMAGES[i]}
              imageAlt={sec.titleUr}
              imageRight={i % 2 === 1}
            >
              {sec.bodyUr.split("۔ ").reduce<string[]>((acc, sentence, si, arr) => {
                const chunkSize = Math.ceil(arr.length / 3);
                const chunkIdx = Math.floor(si / chunkSize);
                acc[chunkIdx] = (acc[chunkIdx] ?? "") + sentence + (si < arr.length - 1 ? "۔ " : "");
                return acc;
              }, []).map((para, pi) => (
                <p key={pi} className="seo-tool-page__p">{para}</p>
              ))}
            </SeoIllustratedCard>
          ))}

          {sections[8] && (
            <SeoIllustratedCard
              title={sections[8].titleUr}
              icon={SECTION_ICONS[8]}
              imageSrc={SECTION_IMAGES[8]}
              imageAlt={sections[8].titleUr}
            >
              <p className="seo-tool-page__p">{sections[8].bodyUr}</p>
            </SeoIllustratedCard>
          )}

          {sections[9] && (
            <article className="seo-tool-page__card seo-tool-page__card--faq-wide">
              <div className="seo-tool-faq-strip">
                <Image src={SEO_TOOL_SECTION_IMAGES.faq} alt="" fill className="seo-tool-faq-strip__img" sizes="100vw" loading="lazy" />
                <div className="seo-tool-faq-strip__overlay" />
                <p className="seo-tool-faq-strip__label">مدد</p>
                <h2 className="seo-tool-faq-strip__title">{sections[9].titleUr}</h2>
              </div>
              <div className="seo-tool-page__faq-list">
                {sections[9].bodyUr
                  .split(/سوال:\s+/)
                  .filter(Boolean)
                  .map((qa) => {
                    const [q, ...aParts] = qa.split(/\s+جواب:\s+/);
                    return (
                      <details key={q} className="seo-tool-page__faq-item">
                        <summary className="seo-tool-page__faq-q">{q?.trim()}</summary>
                        <p className="seo-tool-page__faq-a">{aParts.join(" ").trim()}</p>
                      </details>
                    );
                  })}
              </div>
            </article>
          )}

          {/* Other months */}
          <section className="seo-tool-other-discos" aria-labelledby="related-months-title-ur">
            <h2 id="related-months-title-ur" className="seo-tool-other-discos__title">
              دوسرے مہینوں کے بل چیک کریں
            </h2>
            <p className="seo-tool-other-discos__lead">
              سال کے ہر مہینے کے بجلی بل چیک صفحات دیکھیں، یا{" "}
              <Link className="seo-tool-page__link" href="/ur#bill-search">ہوم بل چیکر</Link> پر جائیں۔
            </p>
            <nav className="seo-tool-other-discos__grid">
              {MONTHS.filter((m) => m.slug !== month.slug).map((m) => (
                <Link key={m.slug} href={`/ur/${m.slug}-bill-check`} className="seo-tool-other-discos__link">
                  <span className="seo-tool-other-discos__acronym">{m.abbr}</span>
                  <span className="seo-tool-other-discos__name">{m.nameUr} بل چیک</span>
                </Link>
              ))}
            </nav>
          </section>

          {/* DISCO internal links */}
          <section className="seo-tool-other-discos" aria-labelledby="disco-links-title-ur" style={{ marginTop: "2rem" }}>
            <h2 id="disco-links-title-ur" className="seo-tool-other-discos__title">
              کمپنی کے حساب سے چیک کریں
            </h2>
            <nav className="seo-tool-other-discos__grid">
              {DISCOS.map((d) => {
                const seg = billCheckSegmentForDiscoId(d.id);
                return (
                  <Link key={d.id} href={`/ur/${seg}`} className="seo-tool-other-discos__link">
                    <span className="seo-tool-other-discos__acronym">{d.acronym}</span>
                    <span className="seo-tool-other-discos__name">{DISCO_URDU_NAMES[d.id] ?? d.name}</span>
                  </Link>
                );
              })}
            </nav>
          </section>

          {/* Prev/Next nav */}
          <nav style={{ display: "flex", justifyContent: "space-between", gap: "1rem", padding: "2rem 0", borderTop: "1px solid var(--border-2)", marginTop: "2rem" }}>
            <Link href={`/ur/${prevMonth.slug}${year ? `-${year}` : ""}-bill-check`} style={{ fontWeight: 600, color: "var(--accent)" }}>
              {prevMonth.nameUr}{year ? ` ${year}` : ""} بل چیک
            </Link>
            <Link href={`/ur/${nextMonth.slug}${year ? `-${year}` : ""}-bill-check`} style={{ fontWeight: 600, color: "var(--accent)" }}>
              {nextMonth.nameUr}{year ? ` ${year}` : ""} بل چیک
            </Link>
          </nav>
        </div>
      </div>
    </>
  );
}
