import Link from "next/link";
import { ICON_MAP, IconAlert, IconCheckCircle, IconDroplet, IconLock } from "@/components/icons/SvgIcon";
import { WATER_PROVIDERS, waterProviderPath } from "@/lib/data/waterProviders";
import { WaterBillChecker } from "@/components/water/WaterBillChecker";

const WATER_FAQ_ITEMS = [
  {
    question: "How do I check my WASA water bill online in Pakistan?",
    answer:
      "Select your city from the provider list above (WASA Lahore, WASA Faisalabad, WASA Rawalpindi, WASA Multan, WASA Gujranwala, or KWSB Karachi). Each WASA/KWSB has its own online portal where you can enter your consumer account number to view the current bill, due date, and payment history.",
  },
  {
    question: "What is a WASA consumer account number?",
    answer:
      "Your WASA consumer account number (also called connection number or meter number) is a unique identifier printed on the top section of your water bill. It is typically 8–10 digits and is required to look up your bill online. You can also find it at your WASA customer service centre if you've lost your bill.",
  },
  {
    question: "How is the water bill calculated in Pakistan?",
    answer:
      "WASA bills in Pakistan use a metered slab system. The main components are: (1) Water Supply Charge — based on cubic metres consumed × the applicable slab rate; (2) Sewerage / Sanitation Charge — a fixed percentage on the water supply charge; (3) Meter Rent — a small monthly maintenance fee; (4) Arrears from any unpaid previous months; (5) Government taxes (GST on commercial connections). Higher consumption moves you into higher-rate slabs.",
  },
  {
    question: "Can I pay my WASA water bill online?",
    answer:
      "Yes. Most WASA authorities and KWSB support online payment through JazzCash, Easypaisa, 1Link ATMs, internet banking, and mobile banking apps. WASA Lahore, WASA Faisalabad, and WASA Rawalpindi also accept payments at designated bank branches. Visit your specific WASA portal for all accepted payment channels.",
  },
  {
    question: "What if my water bill shows charges I did not use?",
    answer:
      "Inflated charges usually indicate a meter reading error, a hidden leak, or a billing adjustment from a prior period. Steps to resolve: (1) compare this month's meter reading with what's on the bill; (2) check for any leaking taps, pipes, or toilets at home; (3) contact your WASA helpline with your account number and a copy of the disputed bill. WASA Lahore, for example, has a dedicated Complaints Section you can visit in person.",
  },
  {
    question: "Which cities in Pakistan have online water bill checking?",
    answer:
      "As of 2026, the major Pakistani cities with online water bill portals are Lahore (WASA), Faisalabad (WASA), Rawalpindi (WASA), Multan (WASA), Gujranwala (WASA), Karachi (KWSB), Hyderabad (WASA), and Peshawar (WASA). Other smaller municipalities are gradually digitalising their billing systems.",
  },
  {
    question: "Is there a late payment surcharge on WASA water bills?",
    answer:
      "Yes. Every WASA and KWSB applies a late payment surcharge if the bill is not paid by the due date printed on the bill. Surcharge rates vary by authority — typically 5–10% of the current charges — and unpaid amounts carry over as arrears to the next bill. Consistent non-payment can result in disconnection of the water connection.",
  },
  {
    question: "Does KWSB Karachi have online bill checking?",
    answer:
      "KWSB (Karachi Water and Sewerage Board) provides an online portal at kwsb.com.pk where consumers can check outstanding balances and due amounts. However, KWSB still operates a significant portion of unmetered connections where billing is based on a fixed schedule rather than metered consumption.",
  },
];

const BILL_COMPONENTS = [
  {
    icon: "droplet",
    title: "Water Supply Charge",
    desc: "The metered consumption charge — cubic metres consumed multiplied by the applicable slab rate. The largest line item on any domestic WASA bill. Rates are reviewed by the respective provincial government.",
  },
  {
    icon: "droplet",
    title: "Sewerage & Sanitation",
    desc: "A fixed percentage (typically 25–40%) of the water supply charge, applied to cover wastewater collection and treatment infrastructure. Billed alongside the water supply charge on the same statement.",
  },
  {
    icon: "meter",
    title: "Meter Rent",
    desc: "A small monthly maintenance fee for the water meter installed at your premises. Some WASAs bundle this into the connection fee; others show it as a separate line. It does not vary with consumption.",
  },
  {
    icon: "clipboard",
    title: "Arrears & Taxes",
    desc: "Any amount unpaid from previous months is carried forward as arrears. GST at 17% applies to commercial connections. Domestic consumers may be fully or partially exempt depending on the WASA authority.",
  },
];

const SAVING_TIPS = [
  { icon: "meter", title: "Fix Leaks Immediately", desc: "A single dripping tap can waste 70+ litres per day. Fix taps, flush valves, and underground pipe leaks to avoid inflated meter readings." },
  { icon: "clock", title: "Water at Off-Peak Hours", desc: "Use washing machines and dishwashers at night or early morning. Some WASAs offer lower pressure at peak hours, meaning off-peak usage reads lower on the meter." },
  { icon: "chart", title: "Monitor Your Meter", desc: "Take monthly photographs of your meter reading before and after the WASA meter-reader visits. Disputes backed by your own meter photos are resolved faster." },
  { icon: "refresh", title: "Harvest Rainwater", desc: "Install a rooftop rainwater tank to supplement domestic uses like gardening and car-washing. This reduces metered consumption without affecting drinking water quality." },
];

export const WATER_FAQ_EXPORT = WATER_FAQ_ITEMS;

export function WaterBillHubPage() {
  return (
    <>
      {/* ── Hero ── */}
      <section className="water-hub__hero" aria-labelledby="water-hub-title">
        <div className="water-hub__hero-inner">
          <nav className="breadcrumb" aria-label="Breadcrumb" style={{ marginBottom: "1.25rem" }}>
            <ol className="breadcrumb__list" style={{ color: "rgba(255,255,255,.7)" }}>
              <li><Link href="/" style={{ color: "rgba(255,255,255,.85)" }}>Home</Link></li>
              <li aria-current="page" style={{ color: "#fff" }}>Water Bill Check</li>
            </ol>
          </nav>
          <p className="hp-hero__eyebrow" style={{ marginBottom: ".65rem" }}>WASA &amp; KWSB — All Cities</p>
          <h1 id="water-hub-title" className="water-hub__h1">
            Water Bill Check Online<br />
            <span className="water-hub__h1-accent">Pakistan 2026</span>
          </h1>
          <p className="water-hub__lead">
            Check your WASA or KWSB water bill online — select your city below to go directly
            to the official billing portal, view your current charges, due date, and payment history.
          </p>
          <div className="water-hub__hero-badges">
            <span className="water-hub__badge"><IconDroplet size={15} /> 8 Cities Covered</span>
            <span className="water-hub__badge"><IconLock size={15} /> Official Portals Only</span>
            <span className="water-hub__badge"><IconCheckCircle size={15} /> Free to Use</span>
          </div>
          <WaterBillChecker mode="hub" />
        </div>
      </section>

      {/* ── Provider Grid ── */}
      <section className="section" aria-labelledby="water-providers-heading">
        <div className="section-inner">
          <div className="section-head section-head--center">
            <p className="eyebrow">Select your city</p>
            <h2 id="water-providers-heading" className="section-title">
              WASA &amp; KWSB Water Bill Portals
            </h2>
            <p className="section-deck">
              Pakistan's major cities manage water supply through city-level WASAs and KWSB.
              Each authority maintains a separate billing system — choose your city to check your bill.
            </p>
          </div>

          <div className="water-hub__grid">
            {WATER_PROVIDERS.map((p) => (
              <Link
                key={p.id}
                href={waterProviderPath(p.id)}
                className="water-hub__card"
                aria-label={`Check ${p.name} water bill online`}
              >
                <div className="water-hub__card-icon" aria-hidden>
                  {(() => { const I = ICON_MAP[p.icon]; return I ? <I size={20} /> : null; })()}
                </div>
                <div className="water-hub__card-body">
                  <h3 className="water-hub__card-title">{p.acronym}</h3>
                  <p className="water-hub__card-sub">{p.fullName}</p>
                  <p className="water-hub__card-region">{p.region}</p>
                </div>
                <span className="water-hub__card-cta" aria-hidden>Check Bill →</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── Understanding Water Bills ── */}
      <section className="section section--alt" aria-labelledby="water-explained-heading">
        <div className="section-inner">
          <div className="section-head section-head--center">
            <p className="eyebrow">Know your bill</p>
            <h2 id="water-explained-heading" className="section-title">
              How Water Bills Are Calculated in Pakistan
            </h2>
            <p className="section-deck">
              WASA and KWSB use a metered consumption model with progressive slabs — the more you use,
              the higher the per-unit rate. Here is what each line item on your bill means.
            </p>
          </div>

          <div className="water-hub__components-grid">
            {BILL_COMPONENTS.map((c) => (
              <div key={c.title} className="water-hub__component-card">
                <div className="water-hub__component-icon" aria-hidden>{(() => { const I = ICON_MAP[c.icon]; return I ? <I size={20} /> : null; })()}</div>
                <h3 className="water-hub__component-title">{c.title}</h3>
                <p className="water-hub__component-desc">{c.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Tariff Slab Table ── */}
      <section className="section" aria-labelledby="water-slab-heading">
        <div className="section-inner" style={{ maxWidth: 860 }}>
          <div className="section-head section-head--center">
            <p className="eyebrow">Rate slabs</p>
            <h2 id="water-slab-heading" className="section-title">
              WASA Water Tariff Slabs — Domestic Consumers
            </h2>
            <p className="section-deck">
              WASA Lahore 2025–26 domestic slab rates (other WASAs have similar structures — check
              your specific city page for accurate rates).
            </p>
          </div>
          <div style={{ overflowX: "auto", marginTop: "2rem" }}>
            <table className="water-hub__table">
              <thead>
                <tr>
                  <th>Consumption (m³/month)</th>
                  <th>Rate per m³ (approx.)</th>
                  <th>Consumer Category</th>
                </tr>
              </thead>
              <tbody>
                <tr><td>0 – 5 m³</td><td>Rs 12 – 18</td><td>Lifeline / Low Income</td></tr>
                <tr><td>6 – 10 m³</td><td>Rs 22 – 28</td><td>Normal Domestic</td></tr>
                <tr><td>11 – 20 m³</td><td>Rs 35 – 48</td><td>Standard</td></tr>
                <tr><td>21 – 30 m³</td><td>Rs 55 – 70</td><td>Moderate High</td></tr>
                <tr><td>Above 30 m³</td><td>Rs 80 – 120</td><td>High Usage / Commercial</td></tr>
              </tbody>
            </table>
          </div>
          <p style={{ marginTop: "1rem", fontSize: ".85rem", color: "var(--text-3)", textAlign: "center" }}><IconAlert size={15} /> Tariff rates are indicative and subject to revision by provincial governments. Visit your
            city's WASA portal for the latest official rates.
          </p>
        </div>
      </section>

      {/* ── Saving Tips ── */}
      <section className="section section--alt" aria-labelledby="water-saving-heading">
        <div className="section-inner">
          <div className="section-head section-head--center">
            <p className="eyebrow">Reduce your bill</p>
            <h2 id="water-saving-heading" className="section-title">
              4 Ways to Lower Your Water Bill in Pakistan
            </h2>
          </div>
          <div className="water-hub__tips-grid">
            {SAVING_TIPS.map((t) => (
              <div key={t.title} className="water-hub__tip-card">
                <div className="water-hub__tip-icon" aria-hidden>{(() => { const I = ICON_MAP[t.icon]; return I ? <I size={20} /> : null; })()}</div>
                <h3 className="water-hub__tip-title">{t.title}</h3>
                <p className="water-hub__tip-desc">{t.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FAQ ── */}
      <section className="section" aria-labelledby="water-faq-heading">
        <div className="section-inner" style={{ maxWidth: 820 }}>
          <div className="section-head section-head--center">
            <p className="eyebrow">FAQ</p>
            <h2 id="water-faq-heading" className="section-title">
              Water Bills Pakistan — Common Questions
            </h2>
          </div>
          <div className="water-hub__faq">
            {WATER_FAQ_ITEMS.map((item) => (
              <details key={item.question} className="water-hub__faq-item">
                <summary className="water-hub__faq-q">{item.question}</summary>
                <p className="water-hub__faq-a">{item.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* ── Related Tools ── */}
      <section className="section section--alt" aria-labelledby="water-related-heading">
        <div className="section-inner">
          <div className="section-head section-head--center">
            <p className="eyebrow">More bill checks</p>
            <h2 id="water-related-heading" className="section-title">Related Tools on CheckBills.net</h2>
          </div>
          <div className="water-hub__related-grid">
            {[
              { href: "/", label: "Electricity Bill Check", icon: "bolt", desc: "Check MEPCO, LESCO, FESCO, IESCO & all DISCO bills" },
              { href: "/internet-bill-check", label: "Internet Bill Check", icon: "wifi", desc: "PTCL, Nayatel, StormFiber & other ISP bills" },
              { href: "/sngpl-bill-check", label: "SNGPL Gas Bill", icon: "flame", desc: "Check Sui Northern gas bill by consumer number" },
              { href: "/tools/electricity-bill-calculator", label: "Electricity Calculator", icon: "gauge", desc: "Calculate your monthly electricity bill by units" },
              { href: "/pay", label: "Ways to Pay Bills", icon: "wallet", desc: "JazzCash, Easypaisa, ATM, bank app, and more" },
            ].map((r) => (
              <Link key={r.href} href={r.href} className="water-hub__related-card">
                <span className="water-hub__related-icon" aria-hidden>{(() => { const I = ICON_MAP[r.icon]; return I ? <I size={20} /> : null; })()}</span>
                <div>
                  <p className="water-hub__related-label">{r.label}</p>
                  <p className="water-hub__related-desc">{r.desc}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
