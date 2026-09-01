import type { Metadata } from "next";
import Link from "next/link";
import { BillCheckInterlinkBand } from "@/components/interlink/BillCheckInterlinkBand";
import { PageSeoBlocks } from "@/components/seo/PageSeoBlocks";
import { ELECTRICITY_PROBLEMS_FAQ } from "@/lib/content/electricityProblemsFaq";
import { publicIndexOgTwitter } from "@/lib/seo/ogTwitter";
import { getSiteUrl } from "@/lib/seo/siteUrl";

const PAGE_TITLE = "Electricity Bill Problems & Solutions";
const PAGE_DESC =
  "Practical answers on high bills, missing reference numbers, PITC errors, FPA, outages and wrong readings — and when to call your DISCO.";

const base = getSiteUrl();

export const metadata: Metadata = {
  title: PAGE_TITLE,
  description: PAGE_DESC,
  other: { publisher: "CheckBills.net" },
  alternates: { canonical: `${base}/help/electricity-problems-solutions` },
  ...publicIndexOgTwitter("/help/electricity-problems-solutions", PAGE_TITLE, PAGE_DESC, "website"),
};

export default function ElectricityProblemsSolutionsPage() {
  const faqs = ELECTRICITY_PROBLEMS_FAQ.map((x) => ({
    question: x.question,
    answer: x.answer,
  }));

  return (
    <>
      <PageSeoBlocks
        path="/help/electricity-problems-solutions"
        name={PAGE_TITLE}
        description={PAGE_DESC}
        breadcrumb={[
          { name: "Home", path: "/" },
          { name: "Resources", path: "/resources" },
          { name: "Problems & solutions", path: "/help/electricity-problems-solutions" },
        ]}
        faq={faqs}
      />
      <article className="legal-page">
        <nav className="breadcrumb blog-post__breadcrumb" aria-label="Breadcrumb">
          <ol className="breadcrumb__list">
            <li>
              <Link href="/">Home</Link>
            </li>
            <li>
              <Link href="/resources">Resources</Link>
            </li>
            <li aria-current="page">Problems &amp; solutions</li>
          </ol>
        </nav>
        <h1 className="legal-page__title">Electricity bill problems &amp; solutions</h1>
        <p className="legal-page__p">
          Quick, practical guidance for the issues consumers ask about most. Always confirm amounts and due
          dates on your{" "}
          <Link href="/#bill-search" className="seo-tool-page__link">
            official duplicate bill
          </Link>{" "}
          before paying. For outages, metering, and formal disputes, use your{" "}
          <Link href="/resources/electricity-customer-care" className="seo-tool-page__link">
            DISCO&apos;s official channels
          </Link>
          .
        </p>


        <h2 className="legal-page__h2">Common questions</h2>
        <div className="hp-faq" style={{ maxWidth: "100%" }}>
          {ELECTRICITY_PROBLEMS_FAQ.map((item) => (
            <details key={item.question} className="hp-faq__item">
              <summary className="hp-faq__q">{item.question}</summary>
              <p className="hp-faq__a">{item.answer}</p>
            </details>
          ))}
        </div>


        <h2 className="legal-page__h2">More tools &amp; guides</h2>
        <p className="legal-page__p">
          <Link href="/bill-decoder" className="seo-tool-page__link">
            Don&apos;t recognise a charge? Decode every bill field
          </Link>
          {" · "}
          <Link href="/tools/electricity-bill-calculator" className="seo-tool-page__link">
            Bill calculator (units estimate)
          </Link>
          {" · "}
          <Link href="/blog" className="seo-tool-page__link">
            All guides
          </Link>
          {" · "}
          <Link href="/resources/pakistan-electricity-sector" className="seo-tool-page__link">
            Pakistan power sector overview
          </Link>
        </p>
      </article>
      <BillCheckInterlinkBand />
    </>
  );
}
