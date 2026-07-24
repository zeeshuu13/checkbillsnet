import Link from "next/link";

/* ─── FAQ data (exported so page.tsx can feed it to FaqJsonLd) ─── */
export const SNGPL_FAQ_ITEMS = [
  {
    question: "How can I check my SNGPL gas bill online?",
    answer:
      "Visit CheckBills.net SNGPL bill checker, enter your 11-digit consumer number, and click 'Check SNGPL Bill'. The official SNGPL bill viewer will display your current charges, due date, and billing history.",
  },
  {
    question: "Where do I find my SNGPL consumer number?",
    answer:
      "Your 11-digit consumer number is printed in the top-left section of your SNGPL bill under 'Consumer No.' It is also available in previous payment receipts, SNGPL SMS alerts, or your SNGPL mobile app profile.",
  },
  {
    question: "Can I download or print a duplicate SNGPL gas bill?",
    answer:
      "Yes. After the official SNGPL bill loads in your browser, press Ctrl+P (or Cmd+P on Mac) to open the print dialog. Choose 'Save as PDF' to download a duplicate copy.",
  },
  {
    question: "What details are shown on my SNGPL gas bill?",
    answer:
      "Your SNGPL bill includes the current amount due, due date, billing period, gas consumption in cubic meters (m³), slab-wise charges, GST, fixed charges, arrears, surcharge, and payment history.",
  },
  {
    question: "When is the SNGPL gas bill issued every month?",
    answer:
      "SNGPL issues gas bills on a monthly billing cycle. The exact issue date depends on your area and meter-reading schedule. Bills are typically issued 7-10 days after the meter is read.",
  },
  {
    question: "What is the SNGPL gas bill due date and late payment surcharge?",
    answer:
      "The due date is printed on your bill (usually ~20 days after the issue date). Payments made after the due date attract a surcharge as per OGRA-approved tariff regulations.",
  },
  {
    question: "How is the SNGPL gas tariff calculated?",
    answer:
      "SNGPL uses a slab-based tariff system set by OGRA. Domestic consumers are charged based on monthly consumption brackets (hecto cubic feet – HCF). Higher consumption moves you into higher-rate slabs, increasing the per-unit cost.",
  },
  {
    question: "Which areas does SNGPL serve in Pakistan?",
    answer:
      "SNGPL (Sui Northern Gas Pipelines Limited) serves Punjab (Lahore, Rawalpindi, Faisalabad, Multan, etc.), Khyber Pakhtunkhwa (Peshawar, Abbottabad, Mardan), Islamabad Capital Territory, and Azad Jammu & Kashmir.",
  },
  {
    question: "Is the SNGPL bill checker on CheckBills.net free?",
    answer:
      "Absolutely. CheckBills.net provides free access to the official SNGPL bill viewer. There are no charges, sign-ups, or hidden fees. We simply route your consumer number to the official SNGPL system.",
  },
  {
    question: "What should I do if my SNGPL bill shows incorrect readings?",
    answer:
      "If the meter reading or charges appear wrong, visit your nearest SNGPL Customer Service Centre with a copy of the bill and your CNIC. You can also call SNGPL helpline 1199 or use the SNGPL mobile app to lodge a complaint.",
  },
];

/* ─── Tariff table data ─── */
const DOMESTIC_SLABS = [
  { slab: "Up to 0.5 HCF", rate: "Minimum charges", note: "Protected / lifeline" },
  { slab: "0.5 – 1 HCF", rate: "121 Rs/HCF", note: "Low usage" },
  { slab: "1 – 2 HCF", rate: "300 Rs/HCF", note: "Standard" },
  { slab: "2 – 3 HCF", rate: "553 Rs/HCF", note: "Moderate" },
  { slab: "3 – 5 HCF", rate: "738 Rs/HCF", note: "Higher bracket" },
  { slab: "Above 5 HCF", rate: "1,107 Rs/HCF", note: "Peak slab" },
];

/* ─── Service areas data ─── */
const SERVICE_REGIONS = [
  { region: "Punjab", cities: "Lahore, Rawalpindi, Faisalabad, Multan, Gujranwala, Sialkot, Sargodha, Bahawalpur" },
  { region: "Khyber Pakhtunkhwa", cities: "Peshawar, Abbottabad, Mardan, Swabi, Haripur, Mansehra" },
  { region: "Islamabad Capital Territory", cities: "Islamabad, surrounding sectors and zones" },
  { region: "Azad Jammu & Kashmir", cities: "Muzaffarabad, Mirpur, Rawalakot, Bhimber" },
];

/* ────────────────────────────────────────────────────────────────── */
export function SngplSeoContent() {
  return (
    <div className="seo-tool-page">
      <div className="seo-tool-page__inner">

        {/* ── 1. What is SNGPL ── */}
        <section className="seo-tool-page__card" aria-labelledby="sngpl-what-is">
          <h2 id="sngpl-what-is" className="seo-tool-page__h2">1. What Is SNGPL?</h2>
          <p className="seo-tool-page__p">
            <strong>Sui Northern Gas Pipelines Limited (SNGPL)</strong> is the largest gas distribution and transmission
            company in Pakistan. Established in 1963, SNGPL supplies natural gas to over <strong>7 million</strong>{" "}
            domestic, commercial, and industrial consumers across <strong>Punjab, Khyber Pakhtunkhwa, Islamabad Capital Territory,
            and Azad Jammu &amp; Kashmir</strong>. It operates a network exceeding 136,000 km of transmission and
            distribution pipelines, making it a cornerstone of Pakistan&apos;s energy infrastructure.
          </p>
          <p className="seo-tool-page__p">
            SNGPL is listed on the Pakistan Stock Exchange (PSX: SNGP) and is regulated by the{" "}
            <strong>Oil &amp; Gas Regulatory Authority (OGRA)</strong>. Its tariff structure, billing cycle, and
            consumer-related policies are governed by OGRA directives, ensuring transparent and standardised gas pricing
            nationwide.
          </p>
        </section>

        {/* ── 2. How to Check SNGPL Gas Bill Online ── */}
        <section className="seo-tool-page__card" aria-labelledby="sngpl-how-to">
          <h2 id="sngpl-how-to" className="seo-tool-page__h2">2. How to Check SNGPL Gas Bill Online — Step by Step</h2>
          <p className="seo-tool-page__p">
            Checking your <strong>SNGPL gas bill online</strong> takes less than 60 seconds. Follow these steps to view
            and download your duplicate bill:
          </p>
          <ol className="seo-tool-page__ol">
            <li><strong>Locate your consumer number</strong> — Find the 11-digit number printed on the top of your SNGPL gas bill.</li>
            <li><strong>Open the SNGPL bill checker</strong> — Scroll to the form at the top of this page (or <a href="#sngpl-bill-search">click here</a>).</li>
            <li><strong>Enter the consumer number</strong> — Type or paste all 11 digits into the input field.</li>
            <li><strong>Click &ldquo;Check SNGPL Bill&rdquo;</strong> — The system routes your request to the official SNGPL billing portal.</li>
            <li><strong>Review your bill details</strong> — Current charges, due date, billing period, arrears, and slab breakdown are displayed.</li>
            <li><strong>Download or print</strong> — Use your browser&apos;s print dialog (Ctrl+P) to save a PDF or get a hard copy.</li>
          </ol>
          <p className="seo-tool-page__p" style={{ marginTop: ".75rem" }}>
            <strong>Tip:</strong> Bookmark this page for instant access every billing cycle.
          </p>
        </section>

        {/* ── 3. Understanding Your SNGPL Gas Bill ── */}
        <section className="seo-tool-page__card" aria-labelledby="sngpl-bill-understand">
          <h2 id="sngpl-bill-understand" className="seo-tool-page__h2">3. Understanding Your SNGPL Gas Bill</h2>
          <p className="seo-tool-page__p">
            A typical <strong>SNGPL gas bill</strong> contains several important components. Knowing what each section
            means helps you verify charges and avoid overpayment:
          </p>
          <ul className="seo-tool-page__ul">
            <li><strong>Consumer Number &amp; Name</strong> — Your unique 11-digit ID and registered name/address.</li>
            <li><strong>Billing Period</strong> — The start and end dates for the current billing cycle (typically one month).</li>
            <li><strong>Meter Reading (Previous &amp; Current)</strong> — Readings in cubic meters (m³) that determine your consumption.</li>
            <li><strong>Consumption (HCF)</strong> — Gas used, converted to Hecto Cubic Feet. This drives slab-wise charges.</li>
            <li><strong>Slab-wise Charges</strong> — Gas cost broken down by consumption slabs as per OGRA-approved tariff.</li>
            <li><strong>GST (General Sales Tax)</strong> — Tax applied on the gas charges as per government regulations.</li>
            <li><strong>Fixed / Meter Rent Charges</strong> — Monthly meter maintenance fee regardless of consumption.</li>
            <li><strong>Arrears &amp; Surcharge</strong> — Any unpaid balance from previous months plus late-payment penalty.</li>
            <li><strong>Total Amount Due &amp; Due Date</strong> — The final payable amount and the deadline to avoid surcharge.</li>
            <li><strong>Payment History</strong> — Recent payment records showing amounts paid and dates.</li>
          </ul>
        </section>

        {/* ── 4. SNGPL Consumer Number Explained ── */}
        <section className="seo-tool-page__card" aria-labelledby="sngpl-consumer-number">
          <h2 id="sngpl-consumer-number" className="seo-tool-page__h2">4. SNGPL Consumer Number — What It Is &amp; Where to Find It</h2>
          <p className="seo-tool-page__p">
            The <strong>SNGPL consumer number</strong> is an <strong>11-digit unique identifier</strong> assigned to
            every registered gas connection. It is the primary key used by the SNGPL billing system to retrieve your
            account details, billing history, and current charges.
          </p>
          <p className="seo-tool-page__p"><strong>Where to find your consumer number:</strong></p>
          <ul className="seo-tool-page__ul">
            <li>Printed on the <strong>top-left corner</strong> of your SNGPL gas bill.</li>
            <li>Available in <strong>SNGPL SMS alerts</strong> sent to your registered mobile number.</li>
            <li>Shown in the <strong>SNGPL mobile app</strong> under your profile or connection details.</li>
            <li>On any <strong>previous payment receipt</strong> from a bank or online payment portal.</li>
            <li>At your <strong>nearest SNGPL Customer Service Centre</strong> with your CNIC.</li>
          </ul>
          <p className="seo-tool-page__p" style={{ marginTop: ".5rem" }}>
            <strong>Important:</strong> Always enter all 11 digits including leading zeros. For example, if your
            consumer number is <code>00112345678</code>, enter it exactly as shown — do not skip the leading zeros.
          </p>
        </section>

        {/* ── 5. SNGPL Gas Tariff & Slab Rates ── */}
        <section className="seo-tool-page__card" aria-labelledby="sngpl-tariff">
          <h2 id="sngpl-tariff" className="seo-tool-page__h2">5. SNGPL Gas Tariff &amp; Slab Rates (Domestic)</h2>
          <p className="seo-tool-page__p">
            SNGPL uses an <strong>incremental slab-based tariff</strong> for domestic consumers, approved by OGRA. As
            your monthly gas consumption increases, the per-unit rate rises progressively. Below is an indicative
            reference table — always verify with the latest OGRA notification:
          </p>
          <div style={{ overflowX: "auto" }}>
            <table className="seo-tool-page__table" style={{ width: "100%", borderCollapse: "collapse", marginTop: ".75rem" }}>
              <thead>
                <tr style={{ background: "var(--bg-2, #f5f5f5)", textAlign: "left" }}>
                  <th style={{ padding: ".6rem .75rem", borderBottom: "2px solid var(--border, #ddd)" }}>Monthly Consumption</th>
                  <th style={{ padding: ".6rem .75rem", borderBottom: "2px solid var(--border, #ddd)" }}>Rate</th>
                  <th style={{ padding: ".6rem .75rem", borderBottom: "2px solid var(--border, #ddd)" }}>Category</th>
                </tr>
              </thead>
              <tbody>
                {DOMESTIC_SLABS.map((s) => (
                  <tr key={s.slab}>
                    <td style={{ padding: ".55rem .75rem", borderBottom: "1px solid var(--border, #eee)" }}>{s.slab}</td>
                    <td style={{ padding: ".55rem .75rem", borderBottom: "1px solid var(--border, #eee)" }}>{s.rate}</td>
                    <td style={{ padding: ".55rem .75rem", borderBottom: "1px solid var(--border, #eee)" }}>{s.note}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="seo-tool-page__p" style={{ fontSize: ".85rem", color: "var(--text-3)", marginTop: ".75rem" }}>
            * Rates are indicative and may change with OGRA notifications. GST and fixed charges apply separately.
          </p>
        </section>

        {/* ── 6. SNGPL Service Areas & Regions ── */}
        <section className="seo-tool-page__card" aria-labelledby="sngpl-service-areas">
          <h2 id="sngpl-service-areas" className="seo-tool-page__h2">6. SNGPL Service Areas &amp; Coverage Regions</h2>
          <p className="seo-tool-page__p">
            SNGPL provides piped natural gas to the northern half of Pakistan. If you reside in any of the following
            regions, your gas bill is issued by SNGPL:
          </p>
          <div style={{ overflowX: "auto" }}>
            <table className="seo-tool-page__table" style={{ width: "100%", borderCollapse: "collapse", marginTop: ".75rem" }}>
              <thead>
                <tr style={{ background: "var(--bg-2, #f5f5f5)", textAlign: "left" }}>
                  <th style={{ padding: ".6rem .75rem", borderBottom: "2px solid var(--border, #ddd)" }}>Region / Province</th>
                  <th style={{ padding: ".6rem .75rem", borderBottom: "2px solid var(--border, #ddd)" }}>Major Cities</th>
                </tr>
              </thead>
              <tbody>
                {SERVICE_REGIONS.map((r) => (
                  <tr key={r.region}>
                    <td style={{ padding: ".55rem .75rem", borderBottom: "1px solid var(--border, #eee)", fontWeight: 600 }}>{r.region}</td>
                    <td style={{ padding: ".55rem .75rem", borderBottom: "1px solid var(--border, #eee)" }}>{r.cities}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="seo-tool-page__p" style={{ marginTop: ".75rem" }}>
            For southern Pakistan (Sindh and Balochistan), the gas provider is <strong>SSGC (Sui Southern Gas Company)</strong>.
          </p>
        </section>

        {/* ── 7. SNGPL Bill Payment Methods ── */}
        <section className="seo-tool-page__card" aria-labelledby="sngpl-payment">
          <h2 id="sngpl-payment" className="seo-tool-page__h2">7. SNGPL Bill Payment Methods</h2>
          <p className="seo-tool-page__p">
            SNGPL offers multiple convenient ways to pay your gas bill on time:
          </p>
          <ul className="seo-tool-page__ul">
            <li><strong>Bank branches</strong> — Pay at any designated bank counter (HBL, MCB, UBL, NBP, etc.) with your bill copy.</li>
            <li><strong>Online banking</strong> — Use your bank&apos;s internet banking or mobile app to pay under &ldquo;Utility Bills&rdquo; &gt; &ldquo;SNGPL&rdquo;.</li>
            <li><strong>Mobile wallets</strong> — Pay via JazzCash, Easypaisa, or SadaPay by entering your consumer number.</li>
            <li><strong>ATM bill payment</strong> — Many ATMs support gas bill payments via the utility bill menu.</li>
            <li><strong>SNGPL mobile app</strong> — Download the official SNGPL app for one-tap bill payment and history.</li>
            <li><strong>Post offices</strong> — Pakistan Post offices in many areas accept SNGPL gas bill payments.</li>
          </ul>
          <p className="seo-tool-page__p" style={{ marginTop: ".5rem" }}>
            <strong>Pro tip:</strong> Set up auto-debit or a payment reminder to never miss the due date and avoid surcharge penalties.
          </p>
        </section>

        {/* ── 8. Common SNGPL Bill Issues & Solutions ── */}
        <section className="seo-tool-page__card" aria-labelledby="sngpl-issues">
          <h2 id="sngpl-issues" className="seo-tool-page__h2">8. Common SNGPL Bill Issues &amp; How to Resolve Them</h2>
          <p className="seo-tool-page__p">
            Gas billing problems are common. Here are the most frequent SNGPL bill issues and their solutions:
          </p>
          <ul className="seo-tool-page__ul">
            <li>
              <strong>Estimated bill / no meter reading</strong> — If the meter reader couldn&apos;t access your meter,
              an estimated bill is generated. Contact your area&apos;s SNGPL office to get a revised bill based on actual reading.
            </li>
            <li>
              <strong>Unusually high bill</strong> — Could indicate a gas leak, defective meter, or estimation error.
              Request a meter test from SNGPL. Also check for open pilot flames on geysers and stoves.
            </li>
            <li>
              <strong>Bill not received</strong> — Use this online checker to view your bill digitally. You can also
              register your mobile number with SNGPL for SMS alerts.
            </li>
            <li>
              <strong>Wrong consumer name/address</strong> — Visit the SNGPL Customer Service Centre with your CNIC and
              ownership documents to update your records.
            </li>
            <li>
              <strong>Duplicate payment showing</strong> — Keep your bank receipts. If a payment isn&apos;t reflected,
              file a complaint via the SNGPL helpline <strong>1199</strong> with transaction proof.
            </li>
            <li>
              <strong>Surcharge applied unfairly</strong> — If you paid on time but surcharge was added, submit your
              payment receipt at the SNGPL office or through the SNGPL complaint portal for reversal.
            </li>
          </ul>
        </section>

        {/* ── 9. Tips to Reduce Your SNGPL Gas Bill ── */}
        <section className="seo-tool-page__card" aria-labelledby="sngpl-save-tips">
          <h2 id="sngpl-save-tips" className="seo-tool-page__h2">9. Tips to Reduce Your SNGPL Gas Bill</h2>
          <p className="seo-tool-page__p">
            Gas prices keep rising. Here are practical, tested strategies to lower your monthly SNGPL gas bill:
          </p>
          <ol className="seo-tool-page__ol">
            <li><strong>Use energy-efficient geysers</strong> — Instant geysers consume significantly less gas than storage (tank) geysers. Consider solar-assisted water heating.</li>
            <li><strong>Fix gas leaks immediately</strong> — Even small leaks at pipe joints or stove connections waste gas continuously and inflate your bill.</li>
            <li><strong>Reduce geyser usage time</strong> — Limit geyser operation to peak need times. Turn it off when not in use — don&apos;t leave it running all day.</li>
            <li><strong>Cook efficiently</strong> — Use pressure cookers, keep lids on pots, and match burner size to pot size. Pre-soaking lentils and beans saves cooking gas.</li>
            <li><strong>Insulate your home in winter</strong> — Proper window sealing and curtains reduce the need for gas room heaters.</li>
            <li><strong>Check meter regularly</strong> — Monitor your meter reading between bills to detect abnormal consumption early.</li>
            <li><strong>Stay in lower slabs</strong> — SNGPL&apos;s slab tariff penalizes high usage. Keeping consumption below 2 HCF/month keeps you in affordable brackets.</li>
            <li><strong>Switch to alternatives where possible</strong> — Electric kettles for boiling water and microwave ovens for reheating use electricity which may be cheaper per task.</li>
          </ol>
        </section>

        {/* ── 10. FAQ ── */}
        <section className="seo-tool-page__card seo-tool-page__card--faq-wide" aria-labelledby="sngpl-faq">
          <h2 id="sngpl-faq" className="seo-tool-page__h2" style={{ padding: "1.25rem 1.5rem 0" }}>
            10. Frequently Asked Questions — SNGPL Gas Bill
          </h2>
          <div className="seo-tool-page__faq-list">
            {SNGPL_FAQ_ITEMS.map((faq) => (
              <details key={faq.question} className="seo-tool-page__faq-item">
                <summary className="seo-tool-page__faq-q">{faq.question}</summary>
                <p className="seo-tool-page__faq-a">{faq.answer}</p>
              </details>
            ))}
          </div>
        </section>

        {/* ── CTA / interlink band ── */}
        <section className="seo-tool-page__card" aria-labelledby="sngpl-cta" style={{ textAlign: "center" }}>
          <h2 id="sngpl-cta" className="seo-tool-page__h2">Check Your SNGPL Gas Bill Now</h2>
          <p className="seo-tool-page__p">
            Enter your 11-digit consumer number in the form above and view your official SNGPL duplicate gas bill instantly.
          </p>
          <nav aria-label="Related pages" style={{ display: "flex", flexWrap: "wrap", gap: ".65rem", justifyContent: "center", marginTop: "1rem" }}>
            <Link href="/gas-bill-online" className="seo-tool-other-discos__link" style={{ padding: ".65rem 1rem" }}>Gas Bill Online</Link>
            <Link href="/" className="seo-tool-other-discos__link" style={{ padding: ".65rem 1rem" }}>Electricity Bill Check</Link>
          </nav>
        </section>

      </div>
    </div>
  );
}
