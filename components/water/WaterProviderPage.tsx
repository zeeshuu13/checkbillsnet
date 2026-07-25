import Link from "next/link";
import { ICON_MAP, IconBolt, IconBuilding, IconClipboard, IconDroplet, IconFlame, IconMail, IconMeter, IconPhone, IconPin, IconWifi } from "@/components/icons/SvgIcon";
import type { WaterProvider } from "@/lib/data/waterProviders";
import { WATER_PROVIDERS, waterProviderPath } from "@/lib/data/waterProviders";
import { WaterBillChecker } from "@/components/water/WaterBillChecker";
import { SiblingProviders } from "@/components/interlink/SiblingProviders";

function buildProviderFaqs(p: WaterProvider) {
  return [
    {
      question: `How do I check my ${p.name} water bill online?`,
      answer: `Visit CheckBills.net ${p.name} page and click the "Check Bill" button to open the official ${p.name} billing portal. Enter your ${p.accountNumberFormat} to view your current bill, due date, and charges.`,
    },
    {
      question: `What is the ${p.name} account number format?`,
      answer: `Your ${p.name} account number is a ${p.accountNumberDigits}-digit number printed on the top section of your water bill. It is also referred to as your connection number or meter number.`,
    },
    {
      question: `How do I pay my ${p.name} bill online?`,
      answer: `${p.name} bills can be paid through JazzCash, Easypaisa, bank mobile apps (HBL, UBL, MCB, Meezan, etc.), 1Link ATM network, and in some cases at designated bank branches. Visit the official ${p.name} portal for the most up-to-date payment channels.`,
    },
    {
      question: `What is the ${p.name} helpline number?`,
      answer: `You can reach ${p.name} customer support on ${p.helpline}. For billing disputes, meter complaints, or connection queries, have your account number ready before calling.`,
    },
    {
      question: `What charges appear on a ${p.name} water bill?`,
      answer: `A typical ${p.name} bill includes: Water Supply Charge (metered consumption × slab rate), Sewerage/Sanitation Charge (a percentage of the water charge), Meter Rent, and any unpaid Arrears from previous months. Commercial connections also attract 17% GST.`,
    },
    {
      question: `What's different about checking a ${p.name} bill compared to other water utilities?`,
      answer: p.distinguishingFact,
    },
  ];
}

export function WaterProviderPage({ provider }: { provider: WaterProvider }) {
  const faqs = buildProviderFaqs(provider);

  const HOW_TO_STEPS = [
    { step: 1, title: "Find Your Account Number", desc: `Locate your ${provider.accountNumberFormat} on the top section of a previous ${provider.name} bill, or at your local WASA customer service centre.` },
    { step: 2, title: "Open the Official Portal", desc: `Click the "Check My Water Bill" button below to open the official ${provider.name} billing portal in a new tab.` },
    { step: 3, title: "Enter Account Number", desc: `Type your ${provider.accountNumberDigits}-digit account number into the search field on the ${provider.name} portal.` },
    { step: 4, title: "View Your Bill", desc: `Your current bill details — including the due date, consumption, and charges — will be displayed on screen. ${provider.distinguishingFact}` },
    { step: 5, title: "Download or Print", desc: `Use your browser's print function (Ctrl+P) and choose 'Save as PDF' to keep a duplicate copy of your water bill.` },
  ];

  return (
    <>
      {/* ── Hero ── */}
      <section className="water-provider__hero" aria-labelledby="water-provider-title">
        <div className="water-provider__hero-inner">
          <nav className="breadcrumb" aria-label="Breadcrumb" style={{ marginBottom: "1.25rem" }}>
            <ol className="breadcrumb__list" style={{ color: "rgba(255,255,255,.7)" }}>
              <li><Link href="/" style={{ color: "rgba(255,255,255,.85)" }}>Home</Link></li>
              <li><Link href="/water-bill-check" style={{ color: "rgba(255,255,255,.85)" }}>Water Bill Check</Link></li>
              <li aria-current="page" style={{ color: "#fff" }}>{provider.name}</li>
            </ol>
          </nav>
          <div className="water-provider__hero-icon" aria-hidden>{(() => { const I = ICON_MAP[provider.icon]; return I ? <I size={20} /> : null; })()}</div>
          <p className="hp-hero__eyebrow" style={{ marginBottom: ".65rem" }}>{provider.province} — Water Bill Online</p>
          <h1 id="water-provider-title" className="water-provider__h1">
            {provider.name} Water Bill Check
          </h1>
          <p className="water-provider__lead">{provider.description}</p>
          <div className="water-provider__meta">
            <span><IconPin size={15} /> {provider.region}</span>
            <span><IconPhone size={15} /> {provider.helpline}</span>
            {provider.email && <span><IconMail size={15} /> {provider.email}</span>}
          </div>
          <WaterBillChecker mode="provider" provider={provider} />
        </div>
      </section>

      {/* ── How To Steps ── */}
      <section className="section" aria-labelledby="water-how-heading">
        <div className="section-inner" style={{ maxWidth: 860 }}>
          <div className="section-head section-head--center">
            <p className="eyebrow">Step by step</p>
            <h2 id="water-how-heading" className="section-title">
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
              Open {provider.name} Billing Portal →
            </a>
          </div>
        </div>
      </section>

      {/* ── Bill Components ── */}
      <section className="section section--alt" aria-labelledby="water-components-heading">
        <div className="section-inner" style={{ maxWidth: 900 }}>
          <div className="section-head section-head--center">
            <p className="eyebrow">Bill breakdown</p>
            <h2 id="water-components-heading" className="section-title">
              What&apos;s on Your {provider.name} Bill?
            </h2>
          </div>
          <div style={{ overflowX: "auto", marginTop: "2rem" }}>
            <table className="water-hub__table">
              <thead>
                <tr>
                  <th>Line Item</th>
                  <th>Description</th>
                  <th>Typical Amount</th>
                </tr>
              </thead>
              <tbody>
                <tr><td><IconDroplet size={15} /> Water Supply Charge</td><td>Metered consumption × slab rate (m³)</td><td>Varies by usage</td></tr>
                <tr><td><IconDroplet size={15} /> Sewerage Charge</td><td>25–40% of water supply charge</td><td>Fixed %</td></tr>
                <tr><td><IconMeter size={15} /> Meter Rent</td><td>Monthly meter maintenance fee</td><td>Rs 30–80</td></tr>
                <tr><td><IconClipboard size={15} /> Arrears</td><td>Unpaid amounts from prior months</td><td>As applicable</td></tr>
                <tr><td><IconBuilding size={15} /> GST (Commercial)</td><td>17% on commercial connections</td><td>Commercial only</td></tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* ── FAQ ── */}
      <section className="section" aria-labelledby="water-provider-faq-heading">
        <div className="section-inner" style={{ maxWidth: 820 }}>
          <div className="section-head section-head--center">
            <p className="eyebrow">FAQ</p>
            <h2 id="water-provider-faq-heading" className="section-title">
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
        heading="Other water utilities"
        lead="Billing portals and account-number formats differ by city, so each utility has its own page."
        siblings={WATER_PROVIDERS.filter((p) => p.id !== provider.id).map((p) => ({
          href: waterProviderPath(p.id),
          name: p.name,
          note: p.region,
        }))}
      />

      {/* ── Related ── */}
      <section className="section section--alt" aria-labelledby="water-provider-related-heading">
        <div className="section-inner">
          <div className="section-head section-head--center">
            <p className="eyebrow">More bill checks</p>
            <h2 id="water-provider-related-heading" className="section-title">Check Other Bills</h2>
          </div>
          <div className="water-hub__related-grid">
            <Link href="/water-bill-check" className="water-hub__related-card">
              <span className="water-hub__related-icon" aria-hidden><IconPin size={19} /></span>
              <div>
                <p className="water-hub__related-label">All Water Providers</p>
                <p className="water-hub__related-desc">WASA Lahore, Faisalabad, Rawalpindi, Multan, Gujranwala &amp; KWSB</p>
              </div>
            </Link>
            <Link href="/" className="water-hub__related-card">
              <span className="water-hub__related-icon" aria-hidden><IconBolt size={19} /></span>
              <div>
                <p className="water-hub__related-label">Electricity Bill Check</p>
                <p className="water-hub__related-desc">MEPCO, LESCO, FESCO, IESCO &amp; all 11 DISCOs</p>
              </div>
            </Link>
            <Link href="/internet-bill-check" className="water-hub__related-card">
              <span className="water-hub__related-icon" aria-hidden><IconWifi size={19} /></span>
              <div>
                <p className="water-hub__related-label">Internet Bill Check</p>
                <p className="water-hub__related-desc">PTCL, Nayatel, StormFiber, Transworld &amp; more</p>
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

export { buildProviderFaqs as buildWaterProviderFaqs };
