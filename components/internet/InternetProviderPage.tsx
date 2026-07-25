import Link from "next/link";
import { ICON_MAP, IconBolt, IconBuilding, IconCalendar, IconChart, IconClipboard, IconDroplet, IconFlame, IconGauge, IconLightbulb, IconMail, IconPhone, IconPin, IconPlug, IconWallet, IconWifi } from "@/components/icons/SvgIcon";
import type { InternetProvider } from "@/lib/data/internetProviders";
import { INTERNET_PROVIDERS, internetProviderPath } from "@/lib/data/internetProviders";
import { SiblingProviders } from "@/components/interlink/SiblingProviders";

function buildProviderFaqs(p: InternetProvider) {
  return [
    {
      question: `How do I check my ${p.name} internet bill online?`,
      answer: `Visit the official ${p.name} billing portal at ${p.portalUrl}. Log in with your ${p.accountIdFormat} to view your current bill, outstanding balance, FED, withholding tax, and payment history.`,
    },
    {
      question: `What is my ${p.name} account ID or username?`,
      answer: `Your ${p.name} account ID is ${p.accountIdFormat}. It is printed on your contract, welcome email, or the paper bill from ${p.name}. You can also retrieve it by contacting the helpline at ${p.helpline}.`,
    },
    {
      question: `What taxes are included in my ${p.name} internet bill?`,
      answer: `Your ${p.name} bill includes: ${p.taxInfo}. These are statutory government levies and apply to all licensed ISPs in Pakistan. Filers on the FBR Active Taxpayer List (ATL) pay a lower withholding tax rate.`,
    },
    {
      question: `What is the maximum internet speed available from ${p.name}?`,
      answer: `${p.name} currently offers plans up to ${p.maxSpeed} using ${p.technology} technology. Available speed tiers depend on your location and the plan you have subscribed to. Contact ${p.name} at ${p.helpline} for package details in your area.`,
    },
    {
      question: `How do I pay my ${p.name} internet bill?`,
      answer: `${p.name} bills can be paid through the official ${p.name} portal, major bank apps (HBL, UBL, MCB, Meezan), JazzCash, Easypaisa, and 1Link ATMs. Some ISPs also accept credit/debit card payments directly on their portal. Refer to ${p.name}'s payment page for all accepted channels.`,
    },
    {
      question: `What should I do if my ${p.name} internet is slow but the bill is charged in full?`,
      answer: `First, run a speed test at fast.com or speedtest.net at different times of day. If the speed is consistently below your plan's guaranteed minimum, contact ${p.name} support on ${p.helpline} and request a formal speed complaint. Most ISPs resolve speed issues within 24–72 hours for residential customers.`,
    },
    {
      question: `What's different about checking a ${p.name} bill compared to other ISPs?`,
      answer: p.distinguishingFact,
    },
  ];
}

export function InternetProviderPage({ provider }: { provider: InternetProvider }) {
  const faqs = buildProviderFaqs(provider);

  const HOW_TO_STEPS = [
    { step: 1, title: "Find Your Account Details", desc: `Locate your ${provider.accountIdFormat}. This is on your ${provider.name} contract, welcome email, or a previous bill.` },
    { step: 2, title: "Open the Official Portal", desc: `Click the "Check My Bill" button below to open the official ${provider.name} billing portal — the same one ${provider.name} uses for its ${provider.technology} customers.` },
    { step: 3, title: "Log In or Enter Account ID", desc: `Enter your ${provider.accountIdFormat} and any required password or PIN on the ${provider.name} portal.` },
    { step: 4, title: "View Your Current Bill", desc: `Your bill, including subscription charge, FED, withholding tax, arrears, and due date, will be displayed. ${provider.distinguishingFact}` },
    { step: 5, title: "Download or Pay", desc: `Download a PDF of your bill for your records, or proceed to payment directly through the portal.` },
  ];

  return (
    <>
      {/* ── Hero ── */}
      <section className="isp-provider__hero" aria-labelledby="isp-provider-title">
        <div className="isp-provider__hero-inner">
          <nav className="breadcrumb" aria-label="Breadcrumb" style={{ marginBottom: "1.25rem" }}>
            <ol className="breadcrumb__list" style={{ color: "rgba(255,255,255,.7)" }}>
              <li><Link href="/" style={{ color: "rgba(255,255,255,.85)" }}>Home</Link></li>
              <li><Link href="/internet-bill-check" style={{ color: "rgba(255,255,255,.85)" }}>Internet Bill Check</Link></li>
              <li aria-current="page" style={{ color: "#fff" }}>{provider.name}</li>
            </ol>
          </nav>
          <div className="isp-provider__hero-icon" aria-hidden>{(() => { const I = ICON_MAP[provider.icon]; return I ? <I size={20} /> : null; })()}</div>
          <p className="hp-hero__eyebrow" style={{ marginBottom: ".65rem" }}>{provider.type} · {provider.coverage}</p>
          <h1 id="isp-provider-title" className="isp-provider__h1">
            {provider.name} Internet Bill Check
          </h1>
          <p className="isp-provider__lead">{provider.description}</p>
          <div className="isp-provider__meta">
            <span><IconPin size={15} /> {provider.cities}</span>
            <span><IconPhone size={15} /> {provider.helpline}</span>
            {provider.email && <span><IconMail size={15} /> {provider.email}</span>}
          </div>
          <div className="isp-provider__meta" style={{ marginTop: ".75rem" }}>
            <span><IconGauge size={15} /> Up to {provider.maxSpeed}</span>
            <span><IconCalendar size={15} /> {provider.billFrequency} billing</span>
            <span><IconPlug size={15} /> {provider.technology}</span>
          </div>
          <a
            href={provider.portalUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-white isp-provider__cta"
          >
            <IconWifi size={15} /> Check My {provider.name} Bill
          </a>
        </div>
      </section>

      {/* ── How To Steps ── */}
      <section className="section" aria-labelledby="isp-how-heading">
        <div className="section-inner" style={{ maxWidth: 860 }}>
          <div className="section-head section-head--center">
            <p className="eyebrow">Step by step</p>
            <h2 id="isp-how-heading" className="section-title">
              How to Check {provider.name} Bill Online
            </h2>
          </div>
          <ol className="water-provider__steps">
            {HOW_TO_STEPS.map((s) => (
              <li key={s.step} className="water-provider__step">
                <div className="water-provider__step-num" aria-hidden>{s.step}</div>
                <div>
                  <h3 className="water-provider__step-title">{s.title}</h3>
                  <p className="water-provider__step-desc">{s.desc}</p>
                </div>
              </li>
            ))}
          </ol>
          <div style={{ textAlign: "center", marginTop: "2.5rem" }}>
            <a
              href={provider.portalUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary"
            >
              Open {provider.name} Portal →
            </a>
          </div>
        </div>
      </section>

      {/* ── Bill Breakdown ── */}
      <section className="section section--alt" aria-labelledby="isp-breakdown-heading">
        <div className="section-inner" style={{ maxWidth: 900 }}>
          <div className="section-head section-head--center">
            <p className="eyebrow">Bill breakdown</p>
            <h2 id="isp-breakdown-heading" className="section-title">
              {provider.name} Bill — Line by Line
            </h2>
          </div>
          <div style={{ overflowX: "auto", marginTop: "2rem" }}>
            <table className="water-hub__table">
              <thead>
                <tr>
                  <th>Line Item</th>
                  <th>Description</th>
                  <th>Rate / Amount</th>
                </tr>
              </thead>
              <tbody>
                <tr><td><IconWifi size={15} /> Subscription Charge</td><td>Monthly plan fee for chosen speed tier</td><td>Per package</td></tr>
                {provider.type === "DSL" || provider.id === "ptcl" ? (
                  <tr><td><IconPhone size={15} /> Line Rent</td><td>Copper telephone line maintenance fee</td><td>Fixed monthly</td></tr>
                ) : null}
                <tr><td><IconBuilding size={15} /> Federal Excise Duty (FED)</td><td>Statutory government levy on telecom services</td><td>19.5%</td></tr>
                <tr><td><IconWallet size={15} /> Withholding Tax (WHT)</td><td>FBR filers: 12.5% · Non-filers: 25%</td><td>12.5% / 25%</td></tr>
                <tr><td><IconChart size={15} /> Advance Income Tax (AIT)</td><td>Income tax advance collected by ISP</td><td>Varies</td></tr>
                <tr><td><IconClipboard size={15} /> Arrears</td><td>Unpaid amounts from previous billing cycle</td><td>As applicable</td></tr>
              </tbody>
            </table>
          </div>
          <p style={{ marginTop: "1rem", fontSize: ".85rem", color: "var(--text-3)", textAlign: "center" }}><IconLightbulb size={15} /> File your FBR income tax return to get on the Active Taxpayer List and reduce WHT
            from 25% to 12.5%.
          </p>
        </div>
      </section>

      {/* ── FAQ ── */}
      <section className="section" aria-labelledby="isp-provider-faq-heading">
        <div className="section-inner" style={{ maxWidth: 820 }}>
          <div className="section-head section-head--center">
            <p className="eyebrow">FAQ</p>
            <h2 id="isp-provider-faq-heading" className="section-title">
              {provider.name} — Frequently Asked Questions
            </h2>
          </div>
          <div className="water-hub__faq">
            {faqs.map((item) => (
              <details key={item.question} className="water-hub__faq-item">
                <summary className="water-hub__faq-q">{item.question}</summary>
                <p className="water-hub__faq-a">{item.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* ── Sibling providers (sideways links, not just up to the hub) ── */}
      <SiblingProviders
        heading="Other broadband providers"
        lead="Account-number formats and billing cycles differ by ISP, so each one has its own page."
        siblings={INTERNET_PROVIDERS.filter((p) => p.id !== provider.id).map((p) => ({
          href: internetProviderPath(p.id),
          name: p.name,
          note: `${p.technology} · ${p.coverage}`,
        }))}
      />

      {/* ── Related ── */}
      <section className="section section--alt" aria-labelledby="isp-provider-related-heading">
        <div className="section-inner">
          <div className="section-head section-head--center">
            <p className="eyebrow">More bill checks</p>
            <h2 id="isp-provider-related-heading" className="section-title">Check Other ISP Bills</h2>
          </div>
          <div className="water-hub__related-grid">
            <Link href="/internet-bill-check" className="water-hub__related-card">
              <span className="water-hub__related-icon" aria-hidden><IconPin size={19} /></span>
              <div>
                <p className="water-hub__related-label">All Internet Providers</p>
                <p className="water-hub__related-desc">PTCL, Nayatel, StormFiber, Transworld, Wateen &amp; more</p>
              </div>
            </Link>
            <Link href="/" className="water-hub__related-card">
              <span className="water-hub__related-icon" aria-hidden><IconBolt size={19} /></span>
              <div>
                <p className="water-hub__related-label">Electricity Bill Check</p>
                <p className="water-hub__related-desc">MEPCO, LESCO, FESCO, IESCO &amp; all 11 DISCOs</p>
              </div>
            </Link>
            <Link href="/water-bill-check" className="water-hub__related-card">
              <span className="water-hub__related-icon" aria-hidden><IconDroplet size={19} /></span>
              <div>
                <p className="water-hub__related-label">Water Bill Check</p>
                <p className="water-hub__related-desc">WASA Lahore, Faisalabad, Rawalpindi, Multan &amp; KWSB</p>
              </div>
            </Link>
            <Link href="/sngpl-bill-check" className="water-hub__related-card">
              <span className="water-hub__related-icon" aria-hidden><IconFlame size={19} /></span>
              <div>
                <p className="water-hub__related-label">SNGPL Gas Bill</p>
                <p className="water-hub__related-desc">Sui Northern gas bill by consumer number</p>
              </div>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

export { buildProviderFaqs as buildInternetProviderFaqs };
