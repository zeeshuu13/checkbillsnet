import type { Metadata } from "next";
import Link from "next/link";
import { SiteWideFaqSection } from "@/components/layout/SiteWideFaqSection";
import { PageSeoBlocks } from "@/components/seo/PageSeoBlocks";
import { SITE_WIDE_FAQ_ITEMS } from "@/lib/content/siteWideFaq";
import { publicIndexOgTwitter } from "@/lib/seo/ogTwitter";
import { getSiteUrl } from "@/lib/seo/siteUrl";

const PAGE_TITLE = "Terms & conditions";
const PAGE_DESC =
  "Terms of use for this Pakistan electricity bill lookup website and limitations of liability.";

export const metadata: Metadata = {
  title: PAGE_TITLE,
  description: PAGE_DESC,
  other: { publisher: "CheckBills.net" },
  alternates: { canonical: `${getSiteUrl()}/terms` },
  ...publicIndexOgTwitter("/terms", PAGE_TITLE, PAGE_DESC, "website"),
};

const FAQ_LD = SITE_WIDE_FAQ_ITEMS.map((x) => ({
  question: x.question,
  answer: x.answer,
}));

export default function TermsPage() {
  return (
    <>
      <PageSeoBlocks
        path="/terms"
        name={PAGE_TITLE}
        description={PAGE_DESC}
        breadcrumb={[
          { name: "Home", path: "/" },
          { name: "Terms & conditions", path: "/terms" },
        ]}
        faq={FAQ_LD}
      />
      <article className="legal-page">
        <h1 className="legal-page__title">Terms &amp; conditions</h1>
        <p className="legal-page__muted">Last updated: March 2025</p>

        <h2 className="legal-page__h2">Use of the service</h2>
        <p className="legal-page__p">
          By using this website you agree to these terms. The service is provided “as is” for
          convenience. You may not misuse the site (including automated scraping that harms PITC or
          this server), attempt unauthorised access, or use it for unlawful purposes.
        </p>

        <h2 className="legal-page__h2">No warranty</h2>
        <p className="legal-page__p">
          We do not guarantee uninterrupted access, error-free display, or that bill data will match
          every edge case. Official records and your physical bill remain authoritative.
        </p>

        <h2 className="legal-page__h2">Limitation of liability</h2>
        <p className="legal-page__p">
          To the fullest extent permitted by law, the operators are not liable for indirect or
          consequential losses arising from use of this site, including late payments based on
          displayed information. Always verify amounts and due dates before paying.
        </p>

        <h2 className="legal-page__h2">Third-party content</h2>
        <p className="legal-page__p">
          Bills are produced by PITC / your DISCO. This site is not endorsed by them unless
          explicitly stated.
        </p>

        <p className="legal-page__p">
          <Link href="/disclaimer">Disclaimer</Link>
          {" · "}
          <Link href="/privacy">Privacy</Link>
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
