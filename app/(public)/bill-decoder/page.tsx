import type { Metadata } from "next";
import Link from "next/link";
import { BillCheckInterlinkBand } from "@/components/interlink/BillCheckInterlinkBand";
import { PageSeoBlocks } from "@/components/seo/PageSeoBlocks";
import {
  BILL_DECODER_TERMS,
  BILL_DECODER_CATEGORIES,
  getBillDecoderTermsByCategory,
  type BillDecoderTerm,
} from "@/lib/content/billDecoderContent";
import { BILL_DECODER_FAQ } from "@/lib/content/billDecoderFaq";
import { buildAlternates } from "@/lib/seo/hreflang";
import { ogImages } from "@/lib/seo/ogTwitter";

const PAGE_TITLE = "Electricity Bill Decoder — Every Field Explained";
const PAGE_DESC =
  "What every field on a Pakistani electricity bill means, in the order it appears — reference number, meter readings, FPA, arrears, LPS, and the final payable amount.";

export const metadata: Metadata = {
  title: PAGE_TITLE,
  description: PAGE_DESC,
  other: { publisher: "CheckBills.net" },
  alternates: buildAlternates({ englishPath: "/bill-decoder", hasUrdu: false }),
  openGraph: { images: ogImages(), title: PAGE_TITLE, description: PAGE_DESC, type: "website" },
};

const CATEGORY_ORDER: BillDecoderTerm["category"][] = [
  "identity",
  "period",
  "reading",
  "charges",
  "adjustments",
  "totals",
];

export default function BillDecoderHubPage() {
  return (
    <>
      <PageSeoBlocks
        path="/bill-decoder"
        name={PAGE_TITLE}
        description={PAGE_DESC}
        breadcrumb={[
          { name: "Home", path: "/" },
          { name: "Bill Decoder", path: "/bill-decoder" },
        ]}
        faq={BILL_DECODER_FAQ}
      />
      <article className="legal-page">
        <nav className="breadcrumb blog-post__breadcrumb" aria-label="Breadcrumb">
          <ol className="breadcrumb__list">
            <li><Link href="/">Home</Link></li>
            <li aria-current="page">Bill Decoder</li>
          </ol>
        </nav>

        <h1 className="legal-page__title">Electricity bill decoder — every field, explained</h1>
        <p className="legal-page__p disco-lede">
          A Pakistani electricity bill packs {BILL_DECODER_TERMS.length} distinct fields onto one page — identity
          numbers, two meter readings, a tariff code, six or more tax and surcharge lines, and a payable amount that
          isn't always the number you expect to pay. This page walks through every field in the order it typically
          appears on the bill. Pick the one you don't recognise, or open your own{" "}
          <Link href="/#bill-search" className="seo-tool-page__link">official duplicate bill</Link> alongside this
          page and match each line as you go.
        </p>

        {CATEGORY_ORDER.map((cat) => {
          const terms = getBillDecoderTermsByCategory(cat);
          const meta = BILL_DECODER_CATEGORIES[cat];
          return (
            <section key={cat} aria-labelledby={`cat-${cat}`}>
              <h2 id={`cat-${cat}`} className="legal-page__h2">{meta.label}</h2>
              <p className="legal-page__p">{meta.blurb}</p>
              <ul className="legal-page__list">
                {terms.map((t) => (
                  <li key={t.slug}>
                    <Link href={`/bill-decoder/${t.slug}`} className="seo-tool-page__link">
                      {t.term}
                    </Link>
                    {" "}
                    <span style={{ color: "var(--text-3)", fontSize: ".85em" }}>
                      ({t.billLabel})
                    </span>
                    {" — "}
                    {t.shortDefinition}
                  </li>
                ))}
              </ul>
            </section>
          );
        })}

        <h2 className="legal-page__h2">Related resources</h2>
        <p className="legal-page__p">
          <Link href="/reference-desk" className="seo-tool-page__link">Reference desk — every utility term, A to Z</Link>{" · "}
          <Link href="/tariff" className="seo-tool-page__link">Full tariff &amp; slab guide</Link>{" · "}
          <Link href="/help/electricity-problems-solutions" className="seo-tool-page__link">Bill problems &amp; troubleshooting</Link>{" · "}
          <Link href="/tools/electricity-bill-calculator" className="seo-tool-page__link">Bill calculator</Link>{" · "}
          <Link href="/pay" className="seo-tool-page__link">Ways to pay</Link>
        </p>

        <section id="faq" aria-labelledby="bill-decoder-faq-title">
          <h2 id="bill-decoder-faq-title" className="legal-page__h2">Bill decoder FAQs</h2>
          {BILL_DECODER_FAQ.map((item) => (
            <details key={item.question} className="css-faq__item">
              <summary className="css-faq__q">{item.question}</summary>
              <p className="css-faq__a">{item.answer}</p>
            </details>
          ))}
        </section>
      </article>
      <BillCheckInterlinkBand />
    </>
  );
}
