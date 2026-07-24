import type { Metadata } from "next";
import Link from "next/link";
import { SiteWideFaqSection } from "@/components/layout/SiteWideFaqSection";
import { PageSeoBlocks } from "@/components/seo/PageSeoBlocks";
import { SITE_WIDE_FAQ_ITEMS } from "@/lib/content/siteWideFaq";
import { publicIndexOgTwitter } from "@/lib/seo/ogTwitter";
import { getSiteUrl } from "@/lib/seo/siteUrl";

const PAGE_TITLE = "Disclaimer";
const PAGE_DESC =
  "Independent utility bill viewer: not official DISCO/PITC site; verify all bill data before paying.";

export const metadata: Metadata = {
  title: PAGE_TITLE,
  description: PAGE_DESC,
  other: { publisher: "CheckBills.net" },
  alternates: { canonical: `${getSiteUrl()}/disclaimer` },
  ...publicIndexOgTwitter("/disclaimer", PAGE_TITLE, PAGE_DESC, "website"),
};

const FAQ_LD = SITE_WIDE_FAQ_ITEMS.map((x) => ({
  question: x.question,
  answer: x.answer,
}));

export default function DisclaimerPage() {
  return (
    <>
      <PageSeoBlocks
        path="/disclaimer"
        name={PAGE_TITLE}
        description={PAGE_DESC}
        breadcrumb={[
          { name: "Home", path: "/" },
          { name: "Disclaimer", path: "/disclaimer" },
        ]}
        faq={FAQ_LD}
      />
      <article className="legal-page">
        <h1 className="legal-page__title">Disclaimer</h1>
        <p className="legal-page__p">
          This website is <strong>not</strong> an official website of any Pakistani electricity
          distribution company, WAPDA, or PITC. It is an independent interface that helps you open
          duplicate bill views using reference numbers, subject to the behaviour of the official PITC
          portal.
        </p>
        <p className="legal-page__p">
          Bill amounts, due dates, taxes, and consumer details must always be verified against your
          official bill, SMS, or DISCO channels before making payments or legal decisions. We are not
          responsible for payment errors, late fees, or discrepancies between this display and
          official records.
        </p>
        <div style={{ margin: "1.25rem auto", maxWidth: "min(720px, 100%)" }}>
        </div>
        <p className="legal-page__p">
          Articles and guides on this site are for general education only and are not legal,
          financial, or engineering advice.
        </p>
        <p className="legal-page__p">
          <Link href="/terms">Terms</Link>
          {" · "}
          <Link href="/about">About</Link>
          {" · "}
          <Link href="/#bill-search">Check bill</Link>
          {" · "}
          <Link href="/">Home</Link>
        </p>
      </article>
      <SiteWideFaqSection />
    </>
  );
}
