import { notFound } from "next/navigation";
import { Fragment } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { BillCheckInterlinkBand } from "@/components/interlink/BillCheckInterlinkBand";
import { BlogArticleJsonLd } from "@/components/seo/BlogArticleJsonLd";
import { getSolarGuideBySlug, SOLAR_GUIDES } from "@/lib/content/solarGuides";
import { buildSolarGuideKeywords } from "@/lib/seo/keywords/solarGuidesKeywords";
import { publicIndexOgTwitter } from "@/lib/seo/ogTwitter";
import { getSiteUrl } from "@/lib/seo/siteUrl";
import { buildAlternates } from "@/lib/seo/hreflang";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return SOLAR_GUIDES.map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const guide = getSolarGuideBySlug(slug);
  if (!guide) return { title: "Guide" };
  const base = getSiteUrl();
  const path = `/guides/solar/${guide.slug}`;
  return {
    title: `${guide.title} | CheckBills.net`,
    description: guide.description,
    other: { publisher: "CheckBills.net" },
    alternates: buildAlternates({ englishPath: path, hasUrdu: false }),
    ...publicIndexOgTwitter(path, guide.title, guide.description, "article"),
  };
}

export default async function SolarGuidePage({ params }: Props) {
  const { slug } = await params;
  const guide = getSolarGuideBySlug(slug);
  if (!guide) notFound();

  const path = `/guides/solar/${guide.slug}`;
  const kw = buildSolarGuideKeywords(guide.title, guide.slug);

  const related = SOLAR_GUIDES.filter((g) => g.slug !== slug).slice(0, 4);

  return (
    <article className="blog-post">
      <BlogArticleJsonLd
        path={path}
        headline={guide.title}
        description={guide.description}
        datePublished={guide.datePublished}
        keywords={kw}
        articleSection="Solar & renewable energy — Pakistan"
      />

      <nav className="breadcrumb blog-post__breadcrumb" aria-label="Breadcrumb">
        <ol className="breadcrumb__list">
          <li>
            <Link href="/">Home</Link>
          </li>
          <li>
            <Link href="/guides/solar">Solar guides</Link>
          </li>
          <li aria-current="page">{guide.title}</li>
        </ol>
      </nav>

      <header className="blog-post__header">
        <p className="blog-post__date" style={{ marginBottom: "0.5rem" }}>
          <time dateTime={guide.datePublished}>{guide.datePublished}</time>
          {" · "}
          <span>Educational guide</span>
        </p>
        <h1 className="blog-post__title">{guide.title}</h1>
        <p className="blog-post__deck">{guide.description}</p>
      </header>

      <div className="blog-post__body">
        <p className="blog-post__p legal-page__muted" style={{ marginTop: 0 }}>
          <strong>Disclaimer:</strong> This page is general information only. Tariffs, net-metering
          rules, and DISCO procedures change—verify with your distribution company and official NEPRA
          materials before making purchase or wiring decisions.
        </p>
        {guide.sections.map((section, i) => {
          const midPoint = Math.floor(guide.sections.length / 2);
          return (
            <Fragment key={i}>
              <div>
                <h2 className="blog-post__h2">{section.heading}</h2>
                {section.paragraphs.map((p, j) => (
                  <p key={j} className="blog-post__p">
                    {p}
                  </p>
                ))}
              </div>
              {i === midPoint ? (
                <>
                </>
              ) : null}
            </Fragment>
          );
        })}
      </div>

      <footer className="blog-post__footer">
        <p className="blog-post__related">
          <strong>More solar guides:</strong>{" "}
          {related.map((g, i) => (
            <span key={g.slug}>
              {i > 0 && " · "}
              <Link href={`/guides/solar/${g.slug}`}>{g.title}</Link>
            </span>
          ))}
        </p>
        <p className="blog-post__related" style={{ marginTop: "0.75rem" }}>
          <Link href="/guides/solar">All solar guides</Link>
          {" · "}
          <Link href="/#bill-search">Check electricity bill</Link>
        </p>
      </footer>
      <BillCheckInterlinkBand />
    </article>
  );
}
