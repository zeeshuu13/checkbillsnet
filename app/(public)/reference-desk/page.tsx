import type { Metadata } from "next";
import Link from "next/link";
import { BillCheckInterlinkBand } from "@/components/interlink/BillCheckInterlinkBand";
import { PageSeoBlocks } from "@/components/seo/PageSeoBlocks";
import { ReferenceDeskBrowser } from "@/components/reference/ReferenceDeskBrowser";
import { REFERENCE_DESK_TERMS } from "@/lib/content/referenceDeskTerms";
import { buildAlternates } from "@/lib/seo/hreflang";
import { ogImages } from "@/lib/seo/ogTwitter";
import { getSiteUrl } from "@/lib/seo/siteUrl";

const PAGE_TITLE = "Reference Desk — Pakistan Utility Terms, A to Z";
const PAGE_DESC =
  "Quick definitions for every DISCO, tariff, bill, and payment term used across Pakistani utility bills — FPA, LPS, NEPRA, PITC, slab, net metering, and more, each linked to the full explanation.";

export const metadata: Metadata = {
  title: PAGE_TITLE,
  description: PAGE_DESC,
  other: { publisher: "CheckBills.net" },
  alternates: buildAlternates({ englishPath: "/reference-desk", hasUrdu: false }),
  openGraph: { images: ogImages(), title: PAGE_TITLE, description: PAGE_DESC, type: "website" },
};

export default function ReferenceDeskPage() {
  const base = getSiteUrl();
  const definedTermSetJsonLd = {
    "@context": "https://schema.org",
    "@type": "DefinedTermSet",
    name: "CheckBills.net Reference Desk",
    description: PAGE_DESC,
    url: `${base}/reference-desk`,
    hasDefinedTerm: REFERENCE_DESK_TERMS.map((t) => ({
      "@type": "DefinedTerm",
      name: t.term,
      alternateName: t.alsoKnownAs ?? [],
      description: t.definition,
      url: `${base}/reference-desk#${t.slug}`,
    })),
  };

  return (
    <>
      <PageSeoBlocks
        path="/reference-desk"
        name={PAGE_TITLE}
        description={PAGE_DESC}
        breadcrumb={[
          { name: "Home", path: "/" },
          { name: "Reference Desk", path: "/reference-desk" },
        ]}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(definedTermSetJsonLd) }}
      />
      <article className="legal-page">
        <nav className="breadcrumb blog-post__breadcrumb" aria-label="Breadcrumb">
          <ol className="breadcrumb__list">
            <li><Link href="/">Home</Link></li>
            <li aria-current="page">Reference Desk</li>
          </ol>
        </nav>

        <h1 className="legal-page__title">Reference Desk — utility terms, A to Z</h1>
        <p className="legal-page__p disco-lede">
          {REFERENCE_DESK_TERMS.length} short, plain-English definitions for the regulators, charges,
          meter terms, and payment methods that show up across Pakistani electricity, gas, water, and
          internet bills. Each one links to the full explanation — the{" "}
          <Link href="/bill-decoder" className="seo-tool-page__link">Bill Decoder</Link>,{" "}
          <Link href="/tariff" className="seo-tool-page__link">tariff guide</Link>, or a DISCO-specific
          page — where a deeper resource already exists.
        </p>

        <ReferenceDeskBrowser />

        <h2 className="legal-page__h2">Related resources</h2>
        <p className="legal-page__p">
          <Link href="/bill-decoder" className="seo-tool-page__link">Bill Decoder</Link>{" · "}
          <Link href="/tariff" className="seo-tool-page__link">Tariff &amp; slab guide</Link>{" · "}
          <Link href="/help/electricity-problems-solutions" className="seo-tool-page__link">Bill problems &amp; troubleshooting</Link>{" · "}
          <Link href="/resources/pakistan-electricity-sector" className="seo-tool-page__link">How Pakistan's power sector works</Link>
        </p>
      </article>
      <BillCheckInterlinkBand />
    </>
  );
}
