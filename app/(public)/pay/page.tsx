import type { Metadata } from "next";
import Link from "next/link";
import { BillCheckInterlinkBand } from "@/components/interlink/BillCheckInterlinkBand";
import { PageSeoBlocks } from "@/components/seo/PageSeoBlocks";
import { PAYMENT_ARTICLES } from "@/lib/content/paymentContent";
import { PAY_FAQ } from "@/lib/content/payFaq";
import { buildAlternates } from "@/lib/seo/hreflang";
import { ogImages } from "@/lib/seo/ogTwitter";

const PAGE_TITLE = "How to Pay Your Pakistan Electricity Bill — All Channels";
const PAGE_DESC =
  "Every way to pay a DISCO electricity bill in Pakistan: JazzCash, Easypaisa, mobile banking apps, 1Link, ATM, and branch counter — with step-by-step guides for each.";

export const metadata: Metadata = {
  title: PAGE_TITLE,
  description: PAGE_DESC,
  other: { publisher: "CheckBills.net" },
  alternates: buildAlternates({ englishPath: "/pay", hasUrdu: false }),
  openGraph: {
      images: ogImages(), title: PAGE_TITLE, description: PAGE_DESC, type: "website" },
};

export default function PayHubPage() {
  return (
    <>
      <PageSeoBlocks
        path="/pay"
        name={PAGE_TITLE}
        description={PAGE_DESC}
        breadcrumb={[
          { name: "Home", path: "/" },
          { name: "Ways to pay", path: "/pay" },
        ]}
        faq={PAY_FAQ}
      />
      <article className="legal-page">
        <nav className="breadcrumb blog-post__breadcrumb" aria-label="Breadcrumb">
          <ol className="breadcrumb__list">
            <li><Link href="/">Home</Link></li>
            <li aria-current="page">Ways to pay</li>
          </ol>
        </nav>

        <h1 className="legal-page__title">How to pay your Pakistan electricity bill</h1>
        <p className="legal-page__p disco-lede">
          Every Pakistani electricity bill is identified by a <strong>14-digit reference number</strong> printed at the
          top of the paper bill and our online duplicate bill. That single number unlocks every payment channel below —
          pick the one that fits your morning routine.
        </p>

        <h2 className="legal-page__h2">Choose a channel</h2>
        <ul className="legal-page__list">
          {PAYMENT_ARTICLES.map((a) => (
            <li key={a.slug}>
              <Link href={`/pay/${a.slug}`} className="seo-tool-page__link">{a.title}</Link>
              {" — "}
              {a.description}
            </li>
          ))}
        </ul>


        <h2 className="legal-page__h2">Before you pay</h2>
        <p className="legal-page__p">
          Always verify the amount against the{" "}
          <Link href="/#bill-search" className="seo-tool-page__link">official duplicate bill</Link> so you are not
          overcharged if a stale bill is cached in any app. If the amount looks wrong, review the{" "}
          <Link href="/tariff" className="seo-tool-page__link">tariff components</Link> before contacting{" "}
          <Link href="/complaints" className="seo-tool-page__link">your DISCO complaint cell</Link>.
        </p>

        <section id="faq" aria-labelledby="pay-faq-title">
          <h2 id="pay-faq-title" className="legal-page__h2">
            Bill payment FAQs
          </h2>
          {PAY_FAQ.map((item) => (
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
