import type { Metadata } from "next";
import Link from "next/link";
import { PageSeoBlocks } from "@/components/seo/PageSeoBlocks";
import { GasBillCalculator } from "@/components/tools/GasBillCalculator";
import { getSiteUrl } from "@/lib/seo/siteUrl";
import { ogImages, twitterImages } from "@/lib/seo/ogTwitter";

const base = getSiteUrl();
const PATH = "/tools/gas-bill-calculator";
const PAGE_TITLE = `SNGPL Gas Bill Calculator ${new Date().getFullYear()}`;
const PAGE_DESC =
  "Free SNGPL gas bill calculator — enter monthly HCF units for an instant PKR estimate with slab rates and GST.";

const PAGE_KEYWORDS = [
  "gas bill calculator",
  "SNGPL bill calculator",
  "gas bill calculator Pakistan",
  "gass bill calculator",
  "gas bill estimate",
  "SNGPL gas bill estimate",
  "HCF to PKR",
  "gas slab calculator",
  "gas tariff calculator",
  "SNGPL tariff rates",
  "gas bill calculator online",
  "calculate gas bill Pakistan",
  "SNGPL slab rates calculator",
  "Sui Northern gas calculator",
  "domestic gas bill estimate",
  "Pakistan gas bill online",
  "OGRA gas tariff calculator",
  "monthly gas bill estimate",
  "gas charges calculator",
  "SNGPL HCF calculator",
];

export const metadata: Metadata = {
  title: PAGE_TITLE,
  description: PAGE_DESC,
  keywords: PAGE_KEYWORDS,
  alternates: { canonical: `${base}${PATH}` },
  openGraph: {
      images: ogImages(),
    title: PAGE_TITLE,
    description: PAGE_DESC,
    url: `${base}${PATH}`,
    siteName: "CheckBills.net",
    type: "website",
    locale: "en_PK",
  },
  twitter: {
      images: twitterImages(),
    card: "summary_large_image",
    title: PAGE_TITLE,
    description: PAGE_DESC,
  },
  other: { publisher: "CheckBills.net" },
};

const FAQ_ITEMS = [
  {
    question: "How does the SNGPL gas bill calculator work?",
    answer:
      "Enter your monthly gas consumption in HCF (Hecto Cubic Feet) and the calculator applies SNGPL domestic slab rates to estimate energy charges, adds meter rent and GST to give you an approximate total bill amount in PKR.",
  },
  {
    question: "What is HCF in gas billing?",
    answer:
      "HCF stands for Hecto Cubic Feet (100 cubic feet). It is the standard unit used by SNGPL to measure gas consumption on your bill. 1 HCF ≈ 2.83 cubic meters.",
  },
  {
    question: "Are the gas slab rates in this calculator official?",
    answer:
      "The rates are indicative and based on commonly referenced OGRA-approved domestic tariffs. OGRA revises gas tariffs periodically, so always verify with the latest OGRA notification or your actual SNGPL bill.",
  },
  {
    question: "Can I use this calculator for SSGC bills?",
    answer:
      "This calculator uses SNGPL (Sui Northern) slab rates. SSGC (Sui Southern) has different tariff slabs. For SSGC, the rates may differ — use this only as a rough reference.",
  },
  {
    question: "How can I reduce my gas bill?",
    answer:
      "Use instant geysers instead of storage ones, fix gas leaks, cook efficiently with pressure cookers, limit geyser run time, and insulate your home in winter. Keeping consumption under 2 HCF keeps you in cheaper slabs.",
  },
  {
    question: "What additional charges appear on my gas bill besides gas usage?",
    answer:
      "Your SNGPL gas bill includes meter rent (fixed monthly charge), GST (General Sales Tax) on all charges, and possibly arrears or late-payment surcharge from previous months.",
  },
];

/* ─── SoftwareApplication JSON-LD ─── */
function GasCalcAppJsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "Gas Bill Calculator (SNGPL Domestic Estimate) — CheckBills.net",
    applicationCategory: "UtilitiesApplication",
    operatingSystem: "Web",
    browserRequirements: "Requires JavaScript",
    offers: { "@type": "Offer", price: "0", priceCurrency: "PKR" },
    url: `${base}${PATH}`,
    description: PAGE_DESC,
    provider: { "@id": `${base}/#organization` },
    isPartOf: { "@id": `${base}/#website` },
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />;
}

export default function GasBillCalculatorPage() {
  return (
    <>
      <PageSeoBlocks
        path={PATH}
        name={PAGE_TITLE}
        description={PAGE_DESC}
        breadcrumb={[
          { name: "Home", path: "/" },
          { name: "Gas Bill", path: "/gas-bill-online" },
          { name: "Gas Bill Calculator", path: PATH },
        ]}
        faq={FAQ_ITEMS}
      />
      <GasCalcAppJsonLd />

      <article className="tool-page">
        <nav className="breadcrumb blog-post__breadcrumb" aria-label="Breadcrumb">
          <ol className="breadcrumb__list">
            <li><Link href="/">Home</Link></li>
            <li><Link href="/gas-bill-online">Gas Bill</Link></li>
            <li aria-current="page">Gas Bill Calculator</li>
          </ol>
        </nav>

        <h1 className="tool-page__title">Gas Bill Calculator — SNGPL Domestic Estimate</h1>
        <p className="tool-page__lead">
          Enter your <strong>monthly gas consumption in HCF</strong> to see a <strong>rough PKR estimate</strong>{" "}
          using SNGPL domestic slab-based tariff rates. Your actual bill also depends on meter rent, exact OGRA
          tariff revision, arrears, and surcharge — always verify with your{" "}
          <Link href="/sngpl-bill-check" className="seo-tool-page__link">official SNGPL bill</Link> before paying.
        </p>

        <GasBillCalculator />

        <div className="tool-page__disclaimer">
          <p>
            <strong>Important:</strong> This calculator uses <strong>illustrative SNGPL domestic slab rates</strong>{" "}
            for estimation only. OGRA revises gas tariffs periodically. Meter rent, GST percentage, arrears,
            and line items on your actual SNGPL bill may differ. CheckBills.net does not guarantee accuracy.
          </p>
          <p style={{ marginTop: "0.85rem", marginBottom: 0 }}>
            <Link href="/sngpl-bill-check">Check your actual SNGPL bill →</Link>
            {" · "}
            <Link href="/tools/electricity-bill-calculator">Electricity bill calculator →</Link>
          </p>
        </div>
      </article>

      {/* ── SEO content sections ── */}
      <div className="seo-tool-page">
        <div className="seo-tool-page__inner">

          <section className="seo-tool-page__card">
            <h2 className="seo-tool-page__h2">How This Gas Bill Calculator Works</h2>
            <p className="seo-tool-page__p">
              The calculator takes your monthly consumption in <strong>HCF (Hecto Cubic Feet)</strong> and applies
              the progressive SNGPL domestic slab rates. Each slab has a different per-HCF rate — as usage increases,
              higher-priced slabs kick in. The tool then adds meter rent and GST to estimate your total monthly gas bill.
            </p>
          </section>

          <section className="seo-tool-page__card">
            <h2 className="seo-tool-page__h2">Understanding SNGPL Gas Slab Rates</h2>
            <p className="seo-tool-page__p">
              SNGPL follows an <strong>incremental/progressive slab system</strong> for domestic consumers, approved by
              OGRA. The first 0.5 HCF is at the lowest rate (protected/lifeline), and rates increase as consumption rises.
              Consumers using above 5 HCF per month face the highest slab rate of approximately Rs 1,107/HCF.
            </p>
            <ul className="seo-tool-page__ul">
              <li><strong>Up to 0.5 HCF:</strong> Minimum / lifeline charges</li>
              <li><strong>0.5 – 1 HCF:</strong> Rs 121/HCF</li>
              <li><strong>1 – 2 HCF:</strong> Rs 300/HCF</li>
              <li><strong>2 – 3 HCF:</strong> Rs 553/HCF</li>
              <li><strong>3 – 5 HCF:</strong> Rs 738/HCF</li>
              <li><strong>Above 5 HCF:</strong> Rs 1,107/HCF</li>
            </ul>
          </section>

          <section className="seo-tool-page__card">
            <h2 className="seo-tool-page__h2">What Is HCF and How to Read Your Meter</h2>
            <p className="seo-tool-page__p">
              <strong>HCF (Hecto Cubic Feet)</strong> equals 100 cubic feet of gas. Your SNGPL gas meter displays a
              running total in cubic feet or cubic meters. To calculate monthly HCF: subtract the previous reading from
              the current reading, then divide by 100 if your meter reads in cubic feet (or multiply by 35.315 and divide
              by 100 if in cubic meters). Your bill already shows consumption in HCF.
            </p>
          </section>

          <section className="seo-tool-page__card">
            <h2 className="seo-tool-page__h2">Gas Bill Calculator vs. Actual SNGPL Bill</h2>
            <p className="seo-tool-page__p">
              This tool provides a <strong>rough estimate</strong>. Your actual SNGPL bill may differ because of:
            </p>
            <ul className="seo-tool-page__ul">
              <li>OGRA tariff revisions (rates change with government notifications)</li>
              <li>Estimated vs. actual meter readings</li>
              <li>Arrears or surcharge from previous unpaid bills</li>
              <li>Different consumer categories (commercial/industrial have different rates)</li>
              <li>Seasonal adjustments and gas pressure variations</li>
            </ul>
          </section>

          <section className="seo-tool-page__card">
            <h2 className="seo-tool-page__h2">Tips to Lower Your Monthly Gas Bill</h2>
            <ol className="seo-tool-page__ol">
              <li>Use instant (tankless) geysers — they consume far less gas than storage types.</li>
              <li>Fix all gas leaks at pipe joints and stove, even minor ones add up every month.</li>
              <li>Cook with pressure cookers and keep lids on pots to trap heat efficiently.</li>
              <li>Run the geyser only when needed — never leave it on for hours.</li>
              <li>Insulate your home in winter to reduce reliance on gas heaters.</li>
              <li>Keep monthly usage below 2 HCF to stay in the affordable slab brackets.</li>
            </ol>
          </section>


          <section className="seo-tool-page__card seo-tool-page__card--faq-wide">
            <h2 className="seo-tool-page__h2" style={{ padding: "1.25rem 1.5rem 0" }}>
              Frequently Asked Questions — Gas Bill Calculator
            </h2>
            <div className="seo-tool-page__faq-list">
              {FAQ_ITEMS.map((faq) => (
                <details key={faq.question} className="seo-tool-page__faq-item">
                  <summary className="seo-tool-page__faq-q">{faq.question}</summary>
                  <p className="seo-tool-page__faq-a">{faq.answer}</p>
                </details>
              ))}
            </div>
          </section>

          <section className="seo-tool-page__card" style={{ textAlign: "center" }}>
            <h2 className="seo-tool-page__h2">Check Your Actual SNGPL Bill</h2>
            <p className="seo-tool-page__p">
              Want to see the real bill instead of an estimate? Enter your consumer number on the SNGPL bill checker.
            </p>
            <nav style={{ display: "flex", flexWrap: "wrap", gap: ".65rem", justifyContent: "center", marginTop: "1rem" }}>
              <Link href="/sngpl-bill-check" className="seo-tool-other-discos__link" style={{ padding: ".65rem 1rem", fontWeight: 800 }}>SNGPL Bill Check</Link>
              <Link href="/gas-bill-online" className="seo-tool-other-discos__link" style={{ padding: ".65rem 1rem" }}>Gas Bill Online</Link>
              <Link href="/tools/electricity-bill-calculator" className="seo-tool-other-discos__link" style={{ padding: ".65rem 1rem" }}>Electricity Calculator</Link>
              <Link href="/" className="seo-tool-other-discos__link" style={{ padding: ".65rem 1rem" }}>Home</Link>
            </nav>
          </section>

        </div>
      </div>
    </>
  );
}
