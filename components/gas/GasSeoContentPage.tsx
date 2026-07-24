import Image from "next/image";
import Link from "next/link";
import { PageSeoBlocks } from "@/components/seo/PageSeoBlocks";
import { HOME_IMAGES } from "@/lib/content/homeImages";

type Props = {
  path: string;
  pageTitle: string;
  pageDescription: string;
  heroTitle: string;
  heroLead: string;
};

const FAQ_ITEMS = [
  {
    question: "How do I check SNGPL gas bill online?",
    answer: "Open the SNGPL bill checker, enter your 11-digit consumer number, and continue to the official SNGPL bill view.",
  },
  {
    question: "Can I download or print my SNGPL duplicate bill?",
    answer: "Yes. After opening the official SNGPL bill page, use your browser print/download controls to save a copy.",
  },
  {
    question: "Which number is required for SNGPL bill check?",
    answer: "You need the 11-digit consumer number printed on your gas bill.",
  },
];

export function GasSeoContentPage({
  path,
  pageTitle,
  pageDescription,
  heroTitle,
  heroLead,
}: Props) {
  return (
    <>
      <PageSeoBlocks
        path={path}
        name={pageTitle}
        description={pageDescription}
        breadcrumb={[
          { name: "Home", path: "/" },
          { name: "Gas bill", path: "/gas-bill-online" },
          { name: heroTitle, path },
        ]}
        faq={FAQ_ITEMS}
      />

      <article className="company-page-header">
        <section className="hp-hero" aria-labelledby="gas-seo-hero-title">
          <Image
            src={HOME_IMAGES.electricBg}
            alt=""
            fill
            className="hp-hero__bg-img"
            priority
            fetchPriority="high"
            loading="eager"
            sizes="100vw"
            style={{ pointerEvents: "none" }}
          />
          <div className="hp-hero__inner">
            <div>
              <nav className="breadcrumb" aria-label="Breadcrumb" style={{ marginBottom: "1.5rem" }}>
                <ol className="breadcrumb__list" style={{ color: "rgba(255,255,255,.65)" }}>
                  <li>
                    <Link href="/" style={{ color: "rgba(255,255,255,.85)" }}>Home</Link>
                  </li>
                  <li>
                    <Link href="/gas-bill-online" style={{ color: "rgba(255,255,255,.85)" }}>Gas bill</Link>
                  </li>
                  <li aria-current="page" style={{ color: "#fff" }}>{heroTitle}</li>
                </ol>
              </nav>
              <p className="hp-hero__eyebrow" style={{ marginBottom: ".75rem" }}>SNGPL gas bill guide and checker</p>
              <h1 id="gas-seo-hero-title" className="hp-hero__h1">{heroTitle}</h1>
              <p className="hp-hero__lead" style={{ maxWidth: "640px" }}>{heroLead}</p>
              <ul className="hp-hero__badges" aria-label="Gas bill highlights">
                <li className="hp-hero__badge">? Official SNGPL flow</li>
                <li className="hp-hero__badge">? 11-digit consumer lookup</li>
                <li className="hp-hero__badge">? Duplicate bill support</li>
                <li className="hp-hero__badge">? Mobile friendly</li>
              </ul>
            </div>

            <div className="hp-search-card" id="gas-seo-quick-links">
              <h2 className="hp-search-card__title">Gas bill quick links</h2>
              <p style={{ fontSize: ".9rem", color: "var(--text-3)", marginBottom: "1rem" }}>
                Open any gas bill page or jump straight to SNGPL checker.
              </p>
              <nav className="seo-tool-other-discos__grid" style={{ gap: ".55rem" }}>
                <Link href="/gas-bill-online" className="seo-tool-other-discos__link" style={{ padding: ".65rem .8rem" }}>Gas bill online</Link>
                <Link href="/sngpl-bill-check" className="seo-tool-other-discos__link" style={{ padding: ".65rem .8rem", fontWeight: 800 }}>SNGPL bill check</Link>
                <Link href="/tools/gas-bill-calculator" className="seo-tool-other-discos__link" style={{ padding: ".65rem .8rem" }}>Gas bill calculator</Link>
              </nav>
            </div>
          </div>
        </section>
      </article>

      <div className="seo-tool-page">
        <div className="seo-tool-page__inner">

          <section className="seo-tool-page__card">
            <h2 className="seo-tool-page__h2">1. Official gas bill process</h2>
            <p className="seo-tool-page__p">
              SNGPL (Sui Northern Gas Pipelines Limited) supplies most of northern and central Pakistan, and
              publishes gas bills against an 11-digit consumer number. This guide walks through the official
              consumer-number lookup route so you can view your current bill, due date, and charges without
              digging through the SNGPL website's own navigation. SSGC (Sui Southern) coverage for Sindh and
              Balochistan is not included on this page yet.
            </p>
          </section>

          <section className="seo-tool-page__card">
            <h2 className="seo-tool-page__h2">2. Required consumer number</h2>
            <p className="seo-tool-page__p">
              Keep your 11-digit SNGPL consumer number ready. This is the main identifier required for gas bill lookup.
            </p>
          </section>

          <section className="seo-tool-page__card">
            <h2 className="seo-tool-page__h2">3. How to check bill online</h2>
            <ul className="seo-tool-page__ul">
              <li>Open the SNGPL checker page.</li>
              <li>Enter your 11-digit consumer number.</li>
              <li>Continue to the official SNGPL bill viewer.</li>
              <li>Verify issue date, due date, and total amount due.</li>
            </ul>
          </section>

          <section className="seo-tool-page__card">
            <h2 className="seo-tool-page__h2">4. Bill details you can verify</h2>
            <ul className="seo-tool-page__ul">
              <li>Current bill amount and due date</li>
              <li>Gas charges, fixed charges, and GST</li>
              <li>Arrears, adjustments, and surcharge lines</li>
              <li>Recent monthly usage and payment history</li>
            </ul>
          </section>


          <section className="seo-tool-page__card">
            <h2 className="seo-tool-page__h2">5. Duplicate bill download and print</h2>
            <p className="seo-tool-page__p">
              After opening the official bill view, use browser print controls to save PDF or print a duplicate bill copy.
            </p>
          </section>

          <section className="seo-tool-page__card">
            <h2 className="seo-tool-page__h2">6. Payment and record tips</h2>
            <ul className="seo-tool-page__ul">
              <li>Pay before due date to avoid surcharge.</li>
              <li>Keep a screenshot/PDF for records.</li>
              <li>Match consumer number and billing month before payment.</li>
            </ul>
          </section>

          <section className="seo-tool-page__card">
            <h2 className="seo-tool-page__h2">7. Fast action</h2>
            <p className="seo-tool-page__p">
              Ready to check? Open the live checker:
              <br />
              <Link href="/sngpl-bill-check" className="seo-tool-page__link">SNGPL bill check</Link>
            </p>
          </section>


          <section className="seo-tool-page__card seo-tool-page__card--faq-wide">
            <h2 className="seo-tool-page__h2" style={{ padding: "1.25rem 1.5rem 0" }}>8. Frequently asked questions</h2>
            <div className="seo-tool-page__faq-list">
              {FAQ_ITEMS.map((faq) => (
                <details key={faq.question} className="seo-tool-page__faq-item">
                  <summary className="seo-tool-page__faq-q">{faq.question}</summary>
                  <p className="seo-tool-page__faq-a">{faq.answer}</p>
                </details>
              ))}
            </div>
          </section>
        </div>
      </div>
    </>
  );
}

