import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Link from "next/link";
import { BillCheckInterlinkBand } from "@/components/interlink/BillCheckInterlinkBand";
import { PageSeoBlocks } from "@/components/seo/PageSeoBlocks";
import { PAYMENT_ARTICLES, getPaymentArticle } from "@/lib/content/paymentContent";
import { buildAlternates } from "@/lib/seo/hreflang";
import { ogImages } from "@/lib/seo/ogTwitter";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return PAYMENT_ARTICLES.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const a = getPaymentArticle(slug);
  if (!a) return { title: "Not found" };
  return {
    title: a.title,
    description: a.description,
    other: { publisher: "CheckBills.net" },
    alternates: buildAlternates({ englishPath: `/pay/${a.slug}`, hasUrdu: false }),
    openGraph: {
      images: ogImages(), title: a.title, description: a.description, type: "article" },
  };
}

export default async function PaymentArticlePage({ params }: Props) {
  const { slug } = await params;
  const a = getPaymentArticle(slug);
  if (!a) notFound();

  const related = PAYMENT_ARTICLES.filter((x) => x.slug !== slug);

  return (
    <>
      <PageSeoBlocks
        path={`/pay/${a.slug}`}
        name={a.title}
        description={a.description}
        breadcrumb={[
          { name: "Home", path: "/" },
          { name: "Ways to pay", path: "/pay" },
          { name: a.title, path: `/pay/${a.slug}` },
        ]}
        faq={a.faq}
      />
      <article className="legal-page">
        <nav className="breadcrumb blog-post__breadcrumb" aria-label="Breadcrumb">
          <ol className="breadcrumb__list">
            <li><Link href="/">Home</Link></li>
            <li><Link href="/pay">Ways to pay</Link></li>
            <li aria-current="page">{a.title}</li>
          </ol>
        </nav>

        <h1 className="legal-page__title">{a.title}</h1>
        <p className="legal-page__p disco-lede"><strong>What it is.</strong> {a.definition}</p>

        <h2 className="legal-page__h2">Step by step</h2>
        <ol className="legal-page__list">
          {a.steps.map((s, i) => (
            <li key={i}>{s}</li>
          ))}
        </ol>


        <h2 className="legal-page__h2">Pros and cons</h2>
        <p className="legal-page__p"><strong>Pros:</strong></p>
        <ul className="legal-page__list">
          {a.pros.map((p, i) => <li key={i}>{p}</li>)}
        </ul>
        <p className="legal-page__p"><strong>Cons:</strong></p>
        <ul className="legal-page__list">
          {a.cons.map((c, i) => <li key={i}>{c}</li>)}
        </ul>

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


        <h2 className="legal-page__h2">Other ways to pay</h2>
        <ul className="legal-page__list">
          {related.map((r) => (
            <li key={r.slug}>
              <Link href={`/pay/${r.slug}`} className="seo-tool-page__link">{r.title}</Link>
            </li>
          ))}
        </ul>

        <p className="legal-page__p">
          Start by getting your bill from the{" "}
          <Link href="/#bill-search" className="seo-tool-page__link">bill checker</Link>, then open your preferred
          channel. Need help understanding the amount?{" "}
          <Link href="/tariff" className="seo-tool-page__link">Read the tariff guide</Link>.
        </p>
      </article>
      <BillCheckInterlinkBand />
    </>
  );
}
