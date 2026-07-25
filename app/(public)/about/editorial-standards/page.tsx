import type { Metadata } from "next";
import Link from "next/link";
import { PageSeoBlocks } from "@/components/seo/PageSeoBlocks";
import { buildAlternates } from "@/lib/seo/hreflang";
import { ogImages } from "@/lib/seo/ogTwitter";

const PAGE_TITLE = "Editorial Standards and Corrections Policy";
const PAGE_DESC =
  "How CheckBills.net sources, verifies and updates its tariff tables and helpline data, plus the corrections policy.";

export const metadata: Metadata = {
  title: PAGE_TITLE,
  description: PAGE_DESC,
  other: { publisher: "CheckBills.net" },
  alternates: buildAlternates({ englishPath: "/about/editorial-standards", hasUrdu: false }),
  openGraph: {
      images: ogImages(), title: PAGE_TITLE, description: PAGE_DESC, type: "website" },
};

export default function EditorialStandardsPage() {
  return (
    <>
      <PageSeoBlocks
        path="/about/editorial-standards"
        name={PAGE_TITLE}
        description={PAGE_DESC}
        breadcrumb={[
          { name: "Home", path: "/" },
          { name: "About", path: "/about" },
          { name: "Editorial standards", path: "/about/editorial-standards" },
        ]}
      />
      <article className="legal-page">
        <nav className="breadcrumb blog-post__breadcrumb" aria-label="Breadcrumb">
          <ol className="breadcrumb__list">
            <li><Link href="/">Home</Link></li>
            <li><Link href="/about">About</Link></li>
            <li aria-current="page">Editorial standards</li>
          </ol>
        </nav>

        <h1 className="legal-page__title">Editorial standards and corrections policy</h1>
        <p className="legal-page__p disco-lede">
          CheckBills.net publishes guides and data that Pakistani consumers use to check and act on their electricity
          bills. We take accuracy seriously. These standards explain how we source, verify, and update content — and
          what to do if something looks wrong.
        </p>

        <h2 className="legal-page__h2">Sources we use</h2>
        <ul className="legal-page__list">
          <li><strong>NEPRA</strong> — tariff determinations, FPA approvals, public hearings.</li>
          <li><strong>CPPA-G</strong> — monthly fuel cost filings.</li>
          <li><strong>PITC</strong> — the live billing platform at bill.pitc.com.pk that every DISCO uses.</li>
          <li><strong>DISCO official websites and notifications</strong> — helplines, office lists, complaint portals.</li>
          <li><strong>WAPDA</strong> — parent-organisation statements on outages and generation.</li>
          <li><strong>Government of Pakistan Citizen Portal (PMDU)</strong> — escalation route.</li>
        </ul>

        <h2 className="legal-page__h2">Review cadence</h2>
        <ul className="legal-page__list">
          <li><strong>Tariff numbers:</strong> reviewed every time NEPRA issues a determination, and at minimum every 90 days.</li>
          <li><strong>DISCO helplines and offices:</strong> pinged monthly; broken links are flagged within 48 hours.</li>
          <li><strong>Guides and articles:</strong> reviewed quarterly; material changes trigger a fresh publication date.</li>
          <li><strong>Code and bill-check tool:</strong> tested against live PITC responses on every deployment.</li>
        </ul>

        <h2 className="legal-page__h2">Independence and funding</h2>
        <p className="legal-page__p">
          CheckBills.net is independent. We are not owned by, funded by, or affiliated with any DISCO, WAPDA, or PITC.
          We fetch bill data live from the official PITC portal without caching consumer data. There is no paywall,
          no login, and no sponsored placement in guides.
        </p>

        <h2 className="legal-page__h2" id="corrections">Corrections policy</h2>
        <p className="legal-page__p">
          If you believe any number, helpline, office address, or claim on CheckBills.net is out of date or incorrect,
          please tell us via <Link href="/contact" className="seo-tool-page__link">the contact page</Link>. We aim to
          review corrections within two business days and update the page with a dated note at the bottom of the
          article. Significant corrections are acknowledged in the article itself, not silently edited.
        </p>

        <h2 className="legal-page__h2">Who writes our guides</h2>
        <p className="legal-page__p">
          The roles and areas of focus are listed on our <Link href="/about/editorial-team" className="seo-tool-page__link">editorial team page</Link>.
          Every guide on CheckBills.net passes through the editorial desk for tariff and helpline verification before publication.
        </p>
      </article>
    </>
  );
}
