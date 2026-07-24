import type { Metadata } from "next";
import Link from "next/link";
import { BillCheckInterlinkBand } from "@/components/interlink/BillCheckInterlinkBand";
import { SiteWideFaqSection } from "@/components/layout/SiteWideFaqSection";
import { PageSeoBlocks } from "@/components/seo/PageSeoBlocks";
import { SITE_WIDE_FAQ_ITEMS } from "@/lib/content/siteWideFaq";
import { DISCOS } from "@/lib/data/discos";
import { billCheckLandingPath } from "@/lib/seo/billCheck";
import { publicIndexOgTwitter } from "@/lib/seo/ogTwitter";
import { getSiteUrl } from "@/lib/seo/siteUrl";

const PAGE_TITLE = "WAPDA Offices & DISCO Regional Offices — Pakistan";
const PAGE_DESC =
  "Understand WAPDA vs DISCOs, where subdivision offices fit in, and how to find your company’s service area. Links to each DISCO bill check on CheckBills.net.";

const base = getSiteUrl();

export const metadata: Metadata = {
  title: PAGE_TITLE,
  description: PAGE_DESC,
  other: { publisher: "CheckBills.net" },
  alternates: { canonical: `${base}/resources/wapda-offices-pakistan` },
  ...publicIndexOgTwitter("/resources/wapda-offices-pakistan", PAGE_TITLE, PAGE_DESC, "website"),
};

const FAQ_LD = SITE_WIDE_FAQ_ITEMS.map((x) => ({
  question: x.question,
  answer: x.answer,
}));

export default function WapdaOfficesPakistanPage() {
  return (
    <>
      <PageSeoBlocks
        path="/resources/wapda-offices-pakistan"
        name={PAGE_TITLE}
        description={PAGE_DESC}
        breadcrumb={[
          { name: "Home", path: "/" },
          { name: "Resources", path: "/resources" },
          { name: "WAPDA offices", path: "/resources/wapda-offices-pakistan" },
        ]}
        faq={FAQ_LD}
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
            <li aria-current="page">WAPDA offices</li>
          </ol>
        </nav>
        <h1 className="legal-page__title">WAPDA offices &amp; DISCO service areas</h1>

        <h2 className="legal-page__h2">WAPDA vs your DISCO</h2>
        <p className="legal-page__p">
          People often say &quot;WAPDA bill&quot; for any electricity bill. Today, <strong>metering, billing, and
          customer service</strong> for most of the country are handled by{" "}
          <strong>distribution companies (DISCOs)</strong> under NEPRA—not by visiting a single WAPDA front desk
          for every task. <strong>WAPDA</strong> remains a major name in Pakistan&apos;s power story (especially
          generation and transmission), but your <strong>duplicate bill</strong> and{" "}
          <strong>sub-division / SDO</strong> contacts are printed for your specific DISCO.
        </p>

        <h2 className="legal-page__h2">National reference</h2>
        <p className="legal-page__p">
          For official information about WAPDA&apos;s public role, use the{" "}
          <a href="https://www.wapda.gov.pk/" target="_blank" rel="noopener noreferrer">
            WAPDA website
          </a>
          . For <strong>bill amounts, due dates, and reference-number lookup</strong>, use the{" "}
          <a href="https://bill.pitc.com.pk/" target="_blank" rel="noopener noreferrer">
            PITC bill portal
          </a>{" "}
          or our{" "}
          <Link href="/#bill-search" className="seo-tool-page__link">
            CheckBills.net lookup
          </Link>
          .
        </p>


        <h2 className="legal-page__h2">DISCOs &amp; key cities (bill check)</h2>
        <p className="legal-page__p">
          Each row links to that company&apos;s <strong>bill check landing page</strong> on CheckBills.net. Your
          printed bill shows the <strong>sub-division / SDO</strong> and helpline for local office visits.
        </p>
        <div className="resource-table-wrap">
          <table className="resource-table">
            <thead>
              <tr>
                <th>DISCO</th>
                <th>Sample areas</th>
                <th>Bill check</th>
              </tr>
            </thead>
            <tbody>
              {DISCOS.map((d) => (
                <tr key={d.id}>
                  <td>
                    <strong>{d.acronym}</strong>
                    <br />
                    <span style={{ fontSize: "0.82rem", color: "var(--text-3)" }}>{d.name}</span>
                  </td>
                  <td>{d.regions.slice(0, 4).join(", ")}
                    {d.regions.length > 4 ? "…" : ""}
                  </td>
                  <td>
                    <Link href={billCheckLandingPath(d.id)}>{d.acronym} bill check</Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>


        <h2 className="legal-page__h2">Related tools</h2>
        <p className="legal-page__p">
          <Link href="/tools/electricity-bill-calculator" className="seo-tool-page__link">
            Electricity bill calculator (units estimate)
          </Link>
          {" · "}
          <Link href="/resources/electricity-customer-care" className="seo-tool-page__link">
            Customer care &amp; complaints
          </Link>
          {" · "}
          <Link href="/blog" className="seo-tool-page__link">
            Guides
          </Link>
        </p>
      </article>
      <BillCheckInterlinkBand />
      <SiteWideFaqSection />
    </>
  );
}
