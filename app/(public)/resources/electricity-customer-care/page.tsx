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

const PAGE_TITLE = "Electricity Customer Care & DISCO Complaints — Pakistan";
const PAGE_DESC =
  "How to contact your distribution company for outages, wrong meter readings, and billing disputes. Links to each DISCO bill check and official PITC portal context.";

const base = getSiteUrl();

export const metadata: Metadata = {
  title: PAGE_TITLE,
  description: PAGE_DESC,
  other: { publisher: "CheckBills.net" },
  alternates: { canonical: `${base}/resources/electricity-customer-care` },
  ...publicIndexOgTwitter("/resources/electricity-customer-care", PAGE_TITLE, PAGE_DESC, "website"),
};

const FAQ_LD = SITE_WIDE_FAQ_ITEMS.map((x) => ({
  question: x.question,
  answer: x.answer,
}));

export default function ElectricityCustomerCarePage() {
  return (
    <>
      <PageSeoBlocks
        path="/resources/electricity-customer-care"
        name={PAGE_TITLE}
        description={PAGE_DESC}
        breadcrumb={[
          { name: "Home", path: "/" },
          { name: "Resources", path: "/resources" },
          { name: "Customer care", path: "/resources/electricity-customer-care" },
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
            <li aria-current="page">Customer care</li>
          </ol>
        </nav>
        <h1 className="legal-page__title">Electricity customer care &amp; complaints</h1>

        <h2 className="legal-page__h2">What CheckBills.net cannot do</h2>
        <p className="legal-page__p">
          We help you <strong>view your official duplicate bill</strong> via the PITC flow. We do{" "}
          <strong>not</strong> change meter readings, restore power, or adjust bill amounts. For that, you need
          your <strong>DISCO</strong> (MEPCO, LESCO, etc.) using the channels printed on your bill.
        </p>

        <h2 className="legal-page__h2">Where to find official contact details</h2>
        <ul className="legal-page__ul">
          <li>
            <strong>Printed bill footer:</strong> helpline numbers, website, and often subdivision (SDO) names.
          </li>
          <li>
            <strong>SMS / email</strong> from your company (if you registered alerts).
          </li>
          <li>
            <strong>Official DISCO websites</strong> for complaint forms and office locators (search your DISCO
            name + &quot;official&quot;).
          </li>
        </ul>


        <h2 className="legal-page__h2">Quick links: bill check by DISCO</h2>
        <p className="legal-page__p">
          Open your company&apos;s page, then use your <strong>reference number</strong> at the top of this
          site or on the company landing form.
        </p>
        <div className="resource-table-wrap">
          <table className="resource-table">
            <thead>
              <tr>
                <th>DISCO</th>
                <th>Regions (summary)</th>
                <th>Bill check</th>
              </tr>
            </thead>
            <tbody>
              {DISCOS.map((d) => (
                <tr key={d.id}>
                  <td>
                    <strong>{d.acronym}</strong>
                  </td>
                  <td>{d.regions.join(", ")}</td>
                  <td>
                    <Link href={billCheckLandingPath(d.id)}>Open {d.acronym} checker</Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>


        <h2 className="legal-page__h2">More reading</h2>
        <p className="legal-page__p">
          <Link href="/resources/wapda-offices-pakistan" className="seo-tool-page__link">
            WAPDA offices &amp; DISCO areas
          </Link>
          {" · "}
          <Link href="/tools/electricity-bill-calculator" className="seo-tool-page__link">
            Bill calculator
          </Link>
          {" · "}
          <Link href="/blog/how-to-pay-electricity-bill-jazzcash-easypaisa" className="seo-tool-page__link">
            Pay via wallets
          </Link>
        </p>
      </article>
      <BillCheckInterlinkBand />
      <SiteWideFaqSection />
    </>
  );
}
