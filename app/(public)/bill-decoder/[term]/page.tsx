import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Link from "next/link";
import { BillCheckInterlinkBand } from "@/components/interlink/BillCheckInterlinkBand";
import { PageSeoBlocks } from "@/components/seo/PageSeoBlocks";
import {
  BILL_DECODER_TERMS,
  BILL_DECODER_CATEGORIES,
  getBillDecoderTerm,
} from "@/lib/content/billDecoderContent";
import { buildAlternates } from "@/lib/seo/hreflang";
import { ogImages } from "@/lib/seo/ogTwitter";
import { getSiteUrl } from "@/lib/seo/siteUrl";

type Props = { params: Promise<{ term: string }> };

export function generateStaticParams() {
  return BILL_DECODER_TERMS.map((t) => ({ term: t.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { term } = await params;
  const t = getBillDecoderTerm(term);
  if (!t) return { title: "Not found" };
  const title = `${t.term} on Your Electricity Bill — What It Means`;
  return {
    title,
    description: t.shortDefinition,
    other: { publisher: "CheckBills.net" },
    alternates: buildAlternates({ englishPath: `/bill-decoder/${t.slug}`, hasUrdu: false }),
    openGraph: { images: ogImages(), title, description: t.shortDefinition, type: "article" },
  };
}

export default async function BillDecoderTermPage({ params }: Props) {
  const { term } = await params;
  const t = getBillDecoderTerm(term);
  if (!t) notFound();

  const base = getSiteUrl();
  const categoryMeta = BILL_DECODER_CATEGORIES[t.category];
  const siblings = BILL_DECODER_TERMS.filter((x) => x.category === t.category && x.slug !== t.slug).slice(0, 5);

  const definedTermJsonLd = {
    "@context": "https://schema.org",
    "@type": "DefinedTerm",
    name: t.term,
    description: t.shortDefinition,
    inDefinedTermSet: `${base}/bill-decoder`,
    url: `${base}/bill-decoder/${t.slug}`,
  };

  return (
    <>
      <PageSeoBlocks
        path={`/bill-decoder/${t.slug}`}
        name={`${t.term} on your electricity bill`}
        description={t.shortDefinition}
        breadcrumb={[
          { name: "Home", path: "/" },
          { name: "Bill Decoder", path: "/bill-decoder" },
          { name: t.term, path: `/bill-decoder/${t.slug}` },
        ]}
        faq={t.faq}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(definedTermJsonLd) }}
      />
      <article className="legal-page">
        <nav className="breadcrumb blog-post__breadcrumb" aria-label="Breadcrumb">
          <ol className="breadcrumb__list">
            <li><Link href="/">Home</Link></li>
            <li><Link href="/bill-decoder">Bill Decoder</Link></li>
            <li aria-current="page">{t.term}</li>
          </ol>
        </nav>

        <span className="eyebrow">{categoryMeta.label} · printed as &ldquo;{t.billLabel}&rdquo;</span>
        <h1 className="legal-page__title">{t.term} on your electricity bill</h1>
        <p className="legal-page__p disco-lede"><strong>In short.</strong> {t.shortDefinition}</p>

        <h2 className="legal-page__h2">Where to find it on your bill</h2>
        <p className="legal-page__p">{t.whereOnBill}</p>

        {t.explanation.map((p, i) => (
          <p key={i} className="legal-page__p">{p}</p>
        ))}

        {t.variesByCompany && (
          <div className="enc-info-box" style={{ marginTop: "1rem" }}>
            <strong>Varies by DISCO</strong>
            <p style={{ margin: ".4rem 0 0", fontSize: ".9rem", lineHeight: 1.7 }}>{t.variesByCompany}</p>
          </div>
        )}

        {t.relatedArticle && (
          <p className="legal-page__p">
            For the full breakdown: {" "}
            <Link href={t.relatedArticle.path} className="seo-tool-page__link">{t.relatedArticle.label}</Link>.
          </p>
        )}

        {t.faq && t.faq.length > 0 && (
          <section id="faq">
            <h2 className="legal-page__h2">Frequently asked questions</h2>
            <div className="hp-faq" style={{ maxWidth: "100%" }}>
              {t.faq.map((f) => (
                <details key={f.question} className="hp-faq__item">
                  <summary className="hp-faq__q">{f.question}</summary>
                  <p className="hp-faq__a">{f.answer}</p>
                </details>
              ))}
            </div>
          </section>
        )}

        {siblings.length > 0 && (
          <>
            <h2 className="legal-page__h2">More {categoryMeta.label.toLowerCase()} fields</h2>
            <ul className="legal-page__list">
              {siblings.map((s) => (
                <li key={s.slug}>
                  <Link href={`/bill-decoder/${s.slug}`} className="seo-tool-page__link">{s.term}</Link>
                  {" — "}
                  {s.shortDefinition}
                </li>
              ))}
            </ul>
          </>
        )}

        <p className="legal-page__p">
          <Link href="/bill-decoder" className="seo-tool-page__link">← Back to the full bill decoder</Link>
        </p>
      </article>
      <BillCheckInterlinkBand />
    </>
  );
}
