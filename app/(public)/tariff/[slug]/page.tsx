import { notFound } from "next/navigation";
import { Fragment } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { BillCheckInterlinkBand } from "@/components/interlink/BillCheckInterlinkBand";
import { PageSeoBlocks } from "@/components/seo/PageSeoBlocks";
import { TARIFF_ARTICLES, getTariffArticle } from "@/lib/content/tariffContent";
import { buildAlternates } from "@/lib/seo/hreflang";
import { ogImages } from "@/lib/seo/ogTwitter";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return TARIFF_ARTICLES.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const a = getTariffArticle(slug);
  if (!a) return { title: "Not found" };
  return {
    title: a.title,
    description: a.description,
    other: { publisher: "CheckBills.net" },
    alternates: buildAlternates({ englishPath: `/tariff/${a.slug}`, hasUrdu: false }),
    openGraph: {
      images: ogImages(), title: a.title, description: a.description, type: "article" },
  };
}

export default async function TariffArticlePage({ params }: Props) {
  const { slug } = await params;
  const a = getTariffArticle(slug);
  if (!a) notFound();

  const related = TARIFF_ARTICLES.filter((x) => x.slug !== slug);

  return (
    <>
      <PageSeoBlocks
        path={`/tariff/${a.slug}`}
        name={a.title}
        description={a.description}
        breadcrumb={[
          { name: "Home", path: "/" },
          { name: "Tariff & bill components", path: "/tariff" },
          { name: a.title, path: `/tariff/${a.slug}` },
        ]}
        faq={a.faq}
      />
      <article className="legal-page">
        <nav className="breadcrumb blog-post__breadcrumb" aria-label="Breadcrumb">
          <ol className="breadcrumb__list">
            <li><Link href="/">Home</Link></li>
            <li><Link href="/tariff">Tariff</Link></li>
            <li aria-current="page">{a.title}</li>
          </ol>
        </nav>

        <h1 className="legal-page__title">{a.title}</h1>
        <p className="legal-page__p disco-lede"><strong>Definition.</strong> {a.definition}</p>
        <p className="legal-page__p">{a.description}</p>

        {a.sections.map((s, i) => {
          const midPoint = Math.floor(a.sections.length / 2);
          return (
            <Fragment key={s.heading}>
              <section>
                <h2 className="legal-page__h2">{s.heading}</h2>
                {s.body.map((p, j) => (
                  <p key={j} className="legal-page__p">{p}</p>
                ))}
              </section>
              {i === midPoint ? (
                <>
                </>
              ) : null}
            </Fragment>
          );
        })}

        <section id="faq">
          <h2 className="legal-page__h2">Frequently asked questions</h2>
          <div className="hp-faq" style={{ maxWidth: "100%" }}>
            {a.faq.map((f) => (
              <details key={f.question} className="hp-faq__item">
                <summary className="hp-faq__q">{f.question}</summary>
                <p className="hp-faq__a">{f.answer}</p>
              </details>
            ))}
          </div>
        </section>

        <h2 className="legal-page__h2">Related tariff topics</h2>
        <ul className="legal-page__list">
          {related.map((r) => (
            <li key={r.slug}>
              <Link href={`/tariff/${r.slug}`} className="seo-tool-page__link">{r.title}</Link>
            </li>
          ))}
        </ul>

        <p className="legal-page__p">
          Check your own numbers on the{" "}
          <Link href="/#bill-search" className="seo-tool-page__link">official duplicate bill</Link>, look up any
          other field in the{" "}
          <Link href="/bill-decoder" className="seo-tool-page__link">bill decoder</Link>, or try the{" "}
          <Link href="/tools/electricity-bill-calculator" className="seo-tool-page__link">bill calculator</Link>.
        </p>
      </article>
      <BillCheckInterlinkBand />
    </>
  );
}
