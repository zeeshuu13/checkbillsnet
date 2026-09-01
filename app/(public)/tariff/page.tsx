import type { Metadata } from "next";
import Link from "next/link";
import { BillCheckInterlinkBand } from "@/components/interlink/BillCheckInterlinkBand";
import { PageSeoBlocks } from "@/components/seo/PageSeoBlocks";
import { TARIFF_ARTICLES } from "@/lib/content/tariffContent";
import { TARIFF_FAQ } from "@/lib/content/tariffFaq";
import { buildAlternates } from "@/lib/seo/hreflang";
import { ogImages } from "@/lib/seo/ogTwitter";

const PAGE_TITLE = "Pakistan Electricity Tariff & Slab Guide";
const PAGE_DESC =
  "Understand every charge on your Pakistan electricity bill — slab rates, protected vs unprotected status, FPA, taxes and surcharges, explained in plain English.";

export const metadata: Metadata = {
  title: PAGE_TITLE,
  description: PAGE_DESC,
  other: { publisher: "CheckBills.net" },
  alternates: buildAlternates({ englishPath: "/tariff", hasUrdu: false }),
  openGraph: {
      images: ogImages(), title: PAGE_TITLE, description: PAGE_DESC, type: "website" },
};

export default function TariffHubPage() {
  return (
    <>
      <PageSeoBlocks
        path="/tariff"
        name={PAGE_TITLE}
        description={PAGE_DESC}
        breadcrumb={[
          { name: "Home", path: "/" },
          { name: "Tariff & bill components", path: "/tariff" },
        ]}
        faq={TARIFF_FAQ}
      />
      <article className="legal-page">
        <nav className="breadcrumb blog-post__breadcrumb" aria-label="Breadcrumb">
          <ol className="breadcrumb__list">
            <li><Link href="/">Home</Link></li>
            <li aria-current="page">Tariff &amp; bill components</li>
          </ol>
        </nav>

        <h1 className="legal-page__title">Pakistan electricity tariff, slabs and bill components</h1>
        <p className="legal-page__p disco-lede">
          A Pakistani electricity bill is not just units times rate. NEPRA sets slab tariffs that step up sharply after
          thresholds, CPPA-G recovers fuel cost through a monthly FPA, and both the federal and provincial governments
          add taxes and surcharges on top. This hub explains every component with examples so you can read your own
          bill line by line.
        </p>

        <h2 className="legal-page__h2">Start here</h2>
        <ul className="legal-page__list">
          {TARIFF_ARTICLES.map((a) => (
            <li key={a.slug}>
              <Link href={`/tariff/${a.slug}`} className="seo-tool-page__link">
                {a.title}
              </Link>
              {" — "}
              {a.description}
            </li>
          ))}
        </ul>


        <h2 className="legal-page__h2">How the tariff reaches your bill</h2>
        <p className="legal-page__p">
          DISCOs (LESCO, MEPCO, IESCO, FESCO, PESCO, GEPCO, HESCO, SEPCO, QESCO, HAZECO, TESCO) are the billing and
          distribution arms of Pakistan's power sector. NEPRA approves their tariffs; PITC generates the monthly bill
          document. For any number you don't recognise on your bill, open your{" "}
          <Link href="/#bill-search" className="seo-tool-page__link">official duplicate bill</Link> and match the label
          to the articles above.
        </p>

        <h2 className="legal-page__h2">Related tools</h2>
        <p className="legal-page__p">
          <Link href="/bill-decoder" className="seo-tool-page__link">Bill decoder — every field explained</Link>{" · "}
          <Link href="/tools/electricity-bill-calculator" className="seo-tool-page__link">Bill calculator</Link>{" · "}
          <Link href="/pay" className="seo-tool-page__link">Ways to pay</Link>{" · "}
          <Link href="/complaints" className="seo-tool-page__link">Complaints &amp; helplines</Link>
        </p>

        <section id="faq" aria-labelledby="tariff-faq-title">
          <h2 id="tariff-faq-title" className="legal-page__h2">
            Tariff &amp; bill components FAQs
          </h2>
          {TARIFF_FAQ.map((item) => (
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
