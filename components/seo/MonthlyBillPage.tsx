import { Fragment } from "react";
import Image from "next/image";
import Link from "next/link";
import type { MonthEntry, MonthSection } from "@/lib/content/monthlyBillContent";
import { MONTHS, BILL_CHECK_YEARS, getMonthlyPageSections, parseMonthlySlug } from "@/lib/content/monthlyBillContent";
import { DISCOS } from "@/lib/data/discos";
import { billCheckLandingPath } from "@/lib/seo/billCheck";
import { getSiteUrl } from "@/lib/seo/siteUrl";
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

export function MonthlyBillPage({
  month,
  year,
  sections,
}: {
  month: MonthEntry;
  year: number | null;
  sections: MonthSection[];
}) {
  const Y = year ?? new Date().getFullYear();
  const pageTitle = `${month.name}${year ? " " + Y : ""} Bill Check`;
  const base = getSiteUrl();

  /* Adjacent months for navigation */
  const prevIdx = (month.num - 2 + 12) % 12;
  const nextIdx = month.num % 12;
  const prevMonth = MONTHS[prevIdx];
  const nextMonth = MONTHS[nextIdx];

  /* Related month pages for internal linking */
  const relatedMonths = MONTHS.filter((m) => m.slug !== month.slug).slice(0, 6);

  return (
    <>
      <OrganizationJsonLd />

      {/* JSON-LD Breadcrumb */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Home", item: base },
              { "@type": "ListItem", position: 2, name: pageTitle, item: `${base}/${month.slug}${year ? `-${year}` : ""}-bill-check` },
            ],
          }),
        }}
      />

      {/* JSON-LD FAQ */}
      {sections[9] && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "FAQPage",
              mainEntity: sections[9].body
                .split(/Q:\s+/)
                .filter(Boolean)
                .map((qa) => {
                  const [q, ...aParts] = qa.split(/\s+A:\s+/);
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
        <section className="hp-hero" aria-labelledby="monthly-hero-title">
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
              <nav className="breadcrumb" aria-label="Breadcrumb" style={{ marginBottom: "1.5rem" }}>
                <ol className="breadcrumb__list" style={{ color: "rgba(255,255,255,.65)" }}>
                  <li><Link href="/" style={{ color: "rgba(255,255,255,.85)" }}>Home</Link></li>
                  <li aria-current="page" style={{ color: "#fff" }}>{pageTitle}</li>
                </ol>
              </nav>
              <p className="hp-hero__eyebrow" style={{ background: "transparent", padding: 0, border: "none" }}>
                {month.season} Season {year ? Y : ""}
              </p>
              <h1 id="monthly-hero-title" className="hp-hero__h1" style={{ fontSize: "clamp(1.8rem, 4vw, 2.8rem)" }}>
                {month.name}{year ? ` ${Y}` : ""} Electricity Bill Check
              </h1>
              <p className="hp-hero__lead" style={{ maxWidth: "600px" }}>
                Check your {month.name.toLowerCase()}{year ? ` ${Y}` : ""} electricity bill for any DISCO in Pakistan.
                Enter your reference number below to view, download, or print your official duplicate bill.
              </p>
            </div>
            <div className="hp-search-card" id="bill-search">
              <h2 className="hp-search-card__title">Check {month.name} Bill</h2>
              <p style={{ fontSize: ".9rem", color: "var(--text-3)", marginBottom: "1rem" }}>
                Select your company and enter your reference number:
              </p>
              <nav className="seo-tool-other-discos__grid" style={{ gap: ".5rem" }}>
                {DISCOS.map((d) => (
                  <Link
                    key={d.id}
                    href={`${billCheckLandingPath(d.id)}#company-bill-search`}
                    className="seo-tool-other-discos__link"
                    style={{ padding: ".6rem .75rem" }}
                  >
                    <span className="seo-tool-other-discos__acronym" style={{ fontSize: ".85rem" }}>{d.acronym}</span>
                  </Link>
                ))}
              </nav>
              <p style={{ fontSize: ".82rem", color: "var(--text-3)", marginTop: "1rem" }}>
                Or use the <Link href="/#bill-search" style={{ fontWeight: 700, color: "var(--accent)" }}>home bill checker</Link> for all companies.
              </p>
            </div>
          </div>
        </section>
      </article>

      {/* CONTENT SECTIONS */}
      <div className="seo-tool-page">
        <div className="seo-tool-page__inner">
          {sections.slice(0, 8).map((sec, i) => (
            <Fragment key={sec.id}>
              <SeoIllustratedCard
                title={sec.title}
                icon={SECTION_ICONS[i]}
                imageSrc={SECTION_IMAGES[i]}
                imageAlt={sec.title}
                imageRight={i % 2 === 1}
              >
                {sec.body.split(". ").reduce<string[]>((acc, sentence, si, arr) => {
                  const chunkSize = Math.ceil(arr.length / 3);
                  const chunkIdx = Math.floor(si / chunkSize);
                  acc[chunkIdx] = (acc[chunkIdx] ?? "") + sentence + (si < arr.length - 1 ? ". " : "");
                  return acc;
                }, []).map((para, pi) => (
                  <p key={pi} className="seo-tool-page__p">{para}</p>
                ))}
              </SeoIllustratedCard>
            </Fragment>
          ))}

          {/* Section 9: Common issues */}
          {sections[8] && (
            <SeoIllustratedCard
              title={sections[8].title}
              icon={SECTION_ICONS[8]}
              imageSrc={SECTION_IMAGES[8]}
              imageAlt={sections[8].title}
            >
              {sections[8].body.split(/(?=Bill not showing|Bill amount|Reference number|Due date|Arrears appearing)/).map((chunk, i) => (
                <p key={i} className="seo-tool-page__p">{chunk.trim()}</p>
              ))}
            </SeoIllustratedCard>
          )}

          {/* Section 10: FAQ */}
          {sections[9] && (
            <article className="seo-tool-page__card seo-tool-page__card--faq-wide">
              <div className="seo-tool-faq-strip">
                <Image src={SEO_TOOL_SECTION_IMAGES.faq} alt="" fill className="seo-tool-faq-strip__img" sizes="100vw" loading="lazy" />
                <div className="seo-tool-faq-strip__overlay" />
                <p className="seo-tool-faq-strip__label">Support</p>
                <h2 className="seo-tool-faq-strip__title">{sections[9].title}</h2>
              </div>
              <div className="seo-tool-page__faq-list">
                {sections[9].body
                  .split(/Q:\s+/)
                  .filter(Boolean)
                  .map((qa) => {
                    const [q, ...aParts] = qa.split(/\s+A:\s+/);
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

          {/* TOPICAL MAP — Internal linking to other months */}
          <section className="seo-tool-other-discos" aria-labelledby="related-months-title">
            <h2 id="related-months-title" className="seo-tool-other-discos__title">
              Check bills for other months
            </h2>
            <p className="seo-tool-other-discos__lead">
              Browse electricity bill check pages for every month of the year, or return to the{" "}
              <Link className="seo-tool-page__link" href="/#bill-search">home bill checker</Link>.
            </p>
            <nav className="seo-tool-other-discos__grid">
              {MONTHS.filter((m) => m.slug !== month.slug).map((m) => (
                <Link
                  key={m.slug}
                  href={`/${m.slug}-bill-check`}
                  className="seo-tool-other-discos__link"
                >
                  <span className="seo-tool-other-discos__acronym">{m.abbr}</span>
                  <span className="seo-tool-other-discos__name">{m.name} bill check</span>
                </Link>
              ))}
            </nav>
            {year && (
              <nav className="seo-tool-other-discos__grid" style={{ marginTop: "1.5rem" }}>
                {MONTHS.filter((m) => m.slug !== month.slug).slice(0, 6).map((m) => (
                  <Link
                    key={m.slug}
                    href={`/${m.slug}-${year}-bill-check`}
                    className="seo-tool-other-discos__link"
                  >
                    <span className="seo-tool-other-discos__acronym">{m.abbr}</span>
                    <span className="seo-tool-other-discos__name">{m.name} {year}</span>
                  </Link>
                ))}
              </nav>
            )}
          </section>

          {/* DISCO internal links */}
          <section className="seo-tool-other-discos" aria-labelledby="disco-links-title" style={{ marginTop: "2rem" }}>
            <h2 id="disco-links-title" className="seo-tool-other-discos__title">
              Check by company
            </h2>
            <p className="seo-tool-other-discos__lead">
              Jump to a specific DISCO bill check page for detailed company information and direct bill lookup.
            </p>
            <nav className="seo-tool-other-discos__grid">
              {DISCOS.map((d) => (
                <Link key={d.id} href={billCheckLandingPath(d.id)} className="seo-tool-other-discos__link">
                  <span className="seo-tool-other-discos__acronym">{d.acronym}</span>
                  <span className="seo-tool-other-discos__name">{d.name}</span>
                </Link>
              ))}
            </nav>
          </section>


          {/* Previous / Next month navigation */}
          <nav className="seo-tool-page__prev-next" style={{ display: "flex", justifyContent: "space-between", gap: "1rem", padding: "2rem 0", borderTop: "1px solid var(--border-2)", marginTop: "2rem" }}>
            <Link href={`/${prevMonth.slug}${year ? `-${year}` : ""}-bill-check`} style={{ fontWeight: 600, color: "var(--accent)" }}>
              {prevMonth.name}{year ? ` ${year}` : ""} bill check
            </Link>
            <Link href={`/${nextMonth.slug}${year ? `-${year}` : ""}-bill-check`} style={{ fontWeight: 600, color: "var(--accent)" }}>
              {nextMonth.name}{year ? ` ${year}` : ""} bill check
            </Link>
          </nav>
        </div>
      </div>
    </>
  );
}
