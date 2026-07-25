import Link from "next/link";
import { ICON_MAP, IconCheckCircle, IconLightbulb, IconLock, IconPin, IconWifi } from "@/components/icons/SvgIcon";
import { INTERNET_PROVIDERS, internetProviderPath } from "@/lib/data/internetProviders";

export const INTERNET_FAQ_ITEMS = [
  {
    question: "How do I check my internet bill online in Pakistan?",
    answer:
      "Select your ISP from the provider list above. Each provider has a dedicated self-service portal where you can log in with your account ID or phone number to view the current bill, outstanding balance, and payment history. PTCL users can check bills at epay.ptcl.net.pk using their 10-digit landline number.",
  },
  {
    question: "How do I check my PTCL broadband bill online?",
    answer:
      "Visit epay.ptcl.net.pk or the PTCL self-care portal (my.ptcl.net.pk), enter your 10-digit landline number, and view your current bill. Alternatively, dial 1218 to reach the PTCL helpline and request your bill details over the phone.",
  },
  {
    question: "What taxes are charged on internet bills in Pakistan?",
    answer:
      "Internet and telecom bills in Pakistan include: Federal Excise Duty (FED) at 19.5%, Withholding Tax (WHT) — 12.5% for filers and 25% for non-filers on the active taxpayer list, Advance Income Tax (AIT), and in some cases provincial sales tax. These are statutory charges and apply to all licensed ISPs.",
  },
  {
    question: "Can I pay my internet bill through JazzCash or Easypaisa?",
    answer:
      "Yes. PTCL bills can be paid through JazzCash, Easypaisa, and most major bank apps. Nayatel, StormFiber, and Transworld also support payment via bank transfer and selected fintech wallets. Check your ISP's payment page for the full list of accepted channels.",
  },
  {
    question: "What is the difference between DSL, FTTH, and fixed wireless internet in Pakistan?",
    answer:
      "DSL (like PTCL EVO/DSL) uses the copper telephone line — widely available but slower (up to 20 Mbps). FTTH (Fibre-to-the-Home, offered by Nayatel, StormFiber, Transworld, Optix) uses glass-fibre cabling delivering speeds up to 1 Gbps with better reliability. Fixed Wireless (Wateen, Jazz) delivers internet via 4G LTE radio signals — requires no physical cable and is useful in areas without fibre or DSL infrastructure.",
  },
  {
    question: "What is FED on internet bills and how is it calculated?",
    answer:
      "FED (Federal Excise Duty) is a government levy on telecom and internet services, currently at 19.5% of the subscription amount (excluding other taxes). It is applied before withholding tax calculations. All licensed ISPs in Pakistan are legally required to collect and remit FED to FBR.",
  },
  {
    question: "What should I do if my internet bill is incorrect?",
    answer:
      "Contact your ISP's helpline with your account number and a description of the discrepancy. For PTCL, call 1218. For Nayatel, call 051-111-629-283. Most ISPs also have an online dispute form in their customer portal. Keep a record of the billing statement and your call reference number for follow-up.",
  },
  {
    question: "Which ISP is best for home internet in Islamabad or Lahore?",
    answer:
      "In Islamabad and Rawalpindi, Nayatel FTTH is widely regarded as the top choice for reliability and speed. In Lahore, StormFiber has strong coverage. PTCL is available in both cities as a fallback DSL option. Always check coverage at your specific address before subscribing, as availability varies by street and sector.",
  },
];

const BILL_COMPONENTS = [
  {
    icon: "wifi",
    title: "Subscription Charge",
    desc: "Your monthly broadband plan fee based on the speed tier selected. This is the largest line item — from an 8 Mbps DSL package to a 1 Gbps fibre plan, the cost varies widely.",
  },
  {
    icon: "phone",
    title: "Line Rent",
    desc: "Applies to PTCL DSL customers. A fixed monthly fee for maintaining the physical copper telephone line regardless of whether the voice service is actively used.",
  },
  {
    icon: "building",
    title: "FED + Withholding Tax",
    desc: "Federal Excise Duty (FED) at 19.5% plus Withholding Tax (12.5% for filers, 25% for non-filers) are statutory levies on all Pakistani telecom and internet bills.",
  },
  {
    icon: "clipboard",
    title: "Arrears & Late Fee",
    desc: "Any unpaid amounts from prior billing cycles carry forward as arrears. Most ISPs charge a late payment fee and may suspend service after two consecutive missed payments.",
  },
];

const TECH_COMPARISON = [
  { tech: "FTTH (Fibre)", speed: "Up to 1 Gbps", reliability: "Excellent", availability: "Major cities", example: "Nayatel, StormFiber, Optix, Transworld" },
  { tech: "DSL / ADSL", speed: "Up to 20 Mbps", reliability: "Good", availability: "Nationwide", example: "PTCL DSL" },
  { tech: "4G LTE Fixed Wireless", speed: "Up to 100 Mbps", reliability: "Variable", availability: "Nationwide", example: "Jazz, Wateen" },
  { tech: "VDSL", speed: "Up to 50 Mbps", reliability: "Very Good", availability: "Selected areas", example: "PTCL, LinkDotNet" },
];

export function InternetBillHubPage() {
  return (
    <>
      {/* ── Hero ── */}
      <section className="isp-hub__hero" aria-labelledby="isp-hub-title">
        <div className="isp-hub__hero-inner">
          <nav className="breadcrumb" aria-label="Breadcrumb" style={{ marginBottom: "1.25rem" }}>
            <ol className="breadcrumb__list" style={{ color: "rgba(255,255,255,.7)" }}>
              <li><Link href="/" style={{ color: "rgba(255,255,255,.85)" }}>Home</Link></li>
              <li aria-current="page" style={{ color: "#fff" }}>Internet Bill Check</li>
            </ol>
          </nav>
          <p className="hp-hero__eyebrow" style={{ marginBottom: ".65rem" }}>PTCL · Nayatel · StormFiber · Transworld &amp; more</p>
          <h1 id="isp-hub-title" className="isp-hub__h1">
            Internet Bill Check Online<br />
            <span className="isp-hub__h1-accent">Pakistan 2026</span>
          </h1>
          <p className="isp-hub__lead">
            Check your internet bill online — select your ISP below to access the official billing
            portal, view current charges, outstanding balance, FED, and payment history.
          </p>
          <div className="isp-hub__hero-badges">
            <span className="isp-hub__badge"><IconWifi size={15} /> 8 ISPs Covered</span>
            <span className="isp-hub__badge"><IconLock size={15} /> Official Portals Only</span>
            <span className="isp-hub__badge"><IconCheckCircle size={15} /> Free to Use</span>
          </div>
        </div>
      </section>

      {/* ── Provider Grid ── */}
      <section className="section" aria-labelledby="isp-providers-heading">
        <div className="section-inner">
          <div className="section-head section-head--center">
            <p className="eyebrow">Select your ISP</p>
            <h2 id="isp-providers-heading" className="section-title">
              Pakistan Internet Providers — Bill Portals
            </h2>
            <p className="section-deck">
              Each ISP manages its own billing system. Select your provider below to access
              the official portal and check your current internet or broadband bill.
            </p>
          </div>

          <div className="isp-hub__grid">
            {INTERNET_PROVIDERS.map((p) => (
              <Link
                key={p.id}
                href={internetProviderPath(p.id)}
                className="isp-hub__card"
                aria-label={`Check ${p.name} internet bill online`}
              >
                <div className="isp-hub__card-header">
                  <div className="isp-hub__card-icon" aria-hidden>{(() => { const I = ICON_MAP[p.icon]; return I ? <I size={20} /> : null; })()}</div>
                  <span className="isp-hub__card-type">{p.type}</span>
                </div>
                <h3 className="isp-hub__card-title">{p.name}</h3>
                <p className="isp-hub__card-sub">{p.fullName}</p>
                <p className="isp-hub__card-coverage"><IconPin size={15} /> {p.coverage} · Up to {p.maxSpeed}</p>
                <span className="isp-hub__card-cta" aria-hidden>Check Bill →</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── Understanding Bills ── */}
      <section className="section section--alt" aria-labelledby="isp-explained-heading">
        <div className="section-inner">
          <div className="section-head section-head--center">
            <p className="eyebrow">Know your bill</p>
            <h2 id="isp-explained-heading" className="section-title">
              What Every Pakistani Internet Bill Contains
            </h2>
            <p className="section-deck">
              Broadband bills in Pakistan share common line items across all ISPs.
              Here is a clear breakdown of each charge.
            </p>
          </div>
          <div className="water-hub__components-grid">
            {BILL_COMPONENTS.map((c) => (
              <div key={c.title} className="water-hub__component-card isp-hub__component-card">
                <div className="water-hub__component-icon" aria-hidden>{(() => { const I = ICON_MAP[c.icon]; return I ? <I size={20} /> : null; })()}</div>
                <h3 className="water-hub__component-title">{c.title}</h3>
                <p className="water-hub__component-desc">{c.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Technology Comparison ── */}
      <section className="section" aria-labelledby="isp-tech-heading">
        <div className="section-inner" style={{ maxWidth: 960 }}>
          <div className="section-head section-head--center">
            <p className="eyebrow">Technology guide</p>
            <h2 id="isp-tech-heading" className="section-title">
              Internet Technologies Available in Pakistan
            </h2>
            <p className="section-deck">
              Understanding your connection type helps you compare plans and resolve billing
              queries faster.
            </p>
          </div>
          <div style={{ overflowX: "auto", marginTop: "2rem" }}>
            <table className="water-hub__table">
              <thead>
                <tr>
                  <th>Technology</th>
                  <th>Max Speed</th>
                  <th>Reliability</th>
                  <th>Availability</th>
                  <th>Example ISPs</th>
                </tr>
              </thead>
              <tbody>
                {TECH_COMPARISON.map((r) => (
                  <tr key={r.tech}>
                    <td><strong>{r.tech}</strong></td>
                    <td>{r.speed}</td>
                    <td>{r.reliability}</td>
                    <td>{r.availability}</td>
                    <td>{r.example}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* ── Tax Guide ── */}
      <section className="section section--alt" aria-labelledby="isp-tax-heading">
        <div className="section-inner" style={{ maxWidth: 860 }}>
          <div className="section-head section-head--center">
            <p className="eyebrow">Taxes explained</p>
            <h2 id="isp-tax-heading" className="section-title">
              FED, WHT &amp; AIT on Internet Bills — Pakistan 2026
            </h2>
          </div>
          <div className="isp-hub__tax-grid">
            {[
              { label: "Federal Excise Duty (FED)", rate: "19.5%", note: "Applied on all telecom / internet services. A statutory government levy collected by all licensed ISPs." },
              { label: "Withholding Tax (WHT) — Filers", rate: "12.5%", note: "Filers on the FBR Active Taxpayer List (ATL) pay a lower WHT rate. Filing your tax return before the deadline reduces this charge." },
              { label: "Withholding Tax (WHT) — Non-filers", rate: "25%", note: "Non-filers are charged the higher rate. You can reduce this by filing your annual income tax return with FBR and appearing on the ATL." },
              { label: "Advance Income Tax (AIT)", rate: "Varies", note: "Additional income tax advance collected by ISPs on behalf of FBR. Rates vary by billing amount and taxpayer status." },
            ].map((t) => (
              <div key={t.label} className="isp-hub__tax-card">
                <div className="isp-hub__tax-rate">{t.rate}</div>
                <h3 className="isp-hub__tax-label">{t.label}</h3>
                <p className="isp-hub__tax-note">{t.note}</p>
              </div>
            ))}
          </div>
          <p className="isp-hub__tax-disclaimer"><IconLightbulb size={15} /> <strong>Tip:</strong> Filing your FBR tax return before the deadline and appearing on
            the Active Taxpayer List (ATL) reduces your WHT from 25% to 12.5%, saving you thousands
            on annual internet bills.
          </p>
        </div>
      </section>

      {/* ── FAQ ── */}
      <section className="section" aria-labelledby="isp-faq-heading">
        <div className="section-inner" style={{ maxWidth: 820 }}>
          <div className="section-head section-head--center">
            <p className="eyebrow">FAQ</p>
            <h2 id="isp-faq-heading" className="section-title">
              Internet Bills Pakistan — Common Questions
            </h2>
          </div>
          <div className="water-hub__faq">
            {INTERNET_FAQ_ITEMS.map((item) => (
              <details key={item.question} className="water-hub__faq-item">
                <summary className="water-hub__faq-q">{item.question}</summary>
                <p className="water-hub__faq-a">{item.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* ── Related ── */}
      <section className="section section--alt" aria-labelledby="isp-related-heading">
        <div className="section-inner">
          <div className="section-head section-head--center">
            <p className="eyebrow">More bill checks</p>
            <h2 id="isp-related-heading" className="section-title">Related Tools on CheckBills.net</h2>
          </div>
          <div className="water-hub__related-grid">
            {[
              { href: "/", label: "Electricity Bill Check", icon: "bolt", desc: "MEPCO, LESCO, FESCO, IESCO &amp; all 11 DISCOs" },
              { href: "/water-bill-check", label: "Water Bill Check", icon: "droplet", desc: "WASA Lahore, Faisalabad, Rawalpindi, Multan, Gujranwala &amp; KWSB" },
              { href: "/sngpl-bill-check", label: "SNGPL Gas Bill", icon: "flame", desc: "Sui Northern gas bill by consumer number" },
              { href: "/tools/electricity-bill-calculator", label: "Bill Calculator", icon: "gauge", desc: "Calculate monthly electricity bill by units" },
              { href: "/pay", label: "Ways to Pay Bills", icon: "wallet", desc: "JazzCash, Easypaisa, ATM, bank app &amp; more" },
            ].map((r) => (
              <Link key={r.href} href={r.href} className="water-hub__related-card">
                <span className="water-hub__related-icon" aria-hidden dangerouslySetInnerHTML={{ __html: r.icon }} />
                <div>
                  <p className="water-hub__related-label">{r.label}</p>
                  <p className="water-hub__related-desc" dangerouslySetInnerHTML={{ __html: r.desc }} />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
