import type { Metadata } from "next";
import Link from "next/link";
import { CssQrForm } from "@/components/css/CssQrForm";
import { CrossSubsidyClusterBand } from "@/components/css/CrossSubsidyClusterBand";
import { PageSeoBlocks } from "@/components/seo/PageSeoBlocks";
import { CROSS_SUBSIDY_FAQ_LANDING } from "@/lib/content/crossSubsidyContent";
import { buildAlternates } from "@/lib/seo/hreflang";
import { publicIndexOgTwitter } from "@/lib/seo/ogTwitter";
import { getSiteUrl } from "@/lib/seo/siteUrl";

const PATH = "/cross-subsidy-program";
const PAGE_TITLE =
  "Cross Subsidy Program Pakistan: Registration & Eligibility";
const PAGE_DESC =
  "Check whether your domestic meter qualifies for Pakistan's protected tariff under the PITC Cross Subsidy Program, and how to register.";

const base = getSiteUrl();

const CSS_HOWTO = {
  "@context": "https://schema.org",
  "@type": "HowTo",
  name: "How to register for the Cross Subsidy Program (CSS) in Pakistan",
  description:
    "Register your domestic electricity meter for the protected lifeline tariff via the official PITC portal at css.pitc.com.pk. Free, takes under two minutes.",
  totalTime: "PT2M",
  estimatedCost: { "@type": "MonetaryAmount", currency: "PKR", value: "0" },
  tool: [
    { "@type": "HowToTool", name: "14-digit reference number from your electricity bill" },
    { "@type": "HowToTool", name: "Current occupant CNIC" },
    { "@type": "HowToTool", name: "PTA biometric-verified mobile SIM" },
  ],
  step: [
    {
      "@type": "HowToStep",
      position: 1,
      name: "Enter your reference number on the PITC portal",
      text: "Open css.pitc.com.pk and enter your 14-digit electricity reference number (or 10-digit consumer number for SAP-based meters) in the input field, then click submit. PITC runs the eligibility check instantly.",
      url: "https://css.pitc.com.pk",
    },
    {
      "@type": "HowToStep",
      position: 2,
      name: "Fill in the occupant registration form",
      text: "If eligible, PITC redirects you to the Register page (css.pitc.com.pk/register), which shows your meter owner details. Enter the current occupant's CNIC and the registered mobile number for OTP verification.",
    },
    {
      "@type": "HowToStep",
      position: 3,
      name: "Verify with OTP",
      text: "Click 'Send OTP'. A one-time password is sent by SMS to the mobile number you entered. The SIM must be a PTA biometric-verified number in the occupant's name. Enter the OTP to confirm your identity.",
    },
    {
      "@type": "HowToStep",
      position: 4,
      name: "Registration complete — protected tariff starts next cycle",
      text: "Your registration is queued for back-end verification by your DISCO and PITC. In most cases the protected tariff rate appears on your very next billing cycle. No DISCO visit or fee is required.",
    },
  ],
};

export const metadata: Metadata = {
  title: PAGE_TITLE,
  description: PAGE_DESC,
  other: { publisher: "CheckBills.net" },
  alternates: buildAlternates({ englishPath: PATH, hasUrdu: false }),
  ...publicIndexOgTwitter(PATH, PAGE_TITLE, PAGE_DESC, "website"),
};

export default function CrossSubsidyLandingPage() {
  return (
    <>
      <PageSeoBlocks
        path={PATH}
        name={PAGE_TITLE}
        description={PAGE_DESC}
        breadcrumb={[
          { name: "Home", path: "/" },
          { name: "Cross Subsidy Program", path: PATH },
        ]}
        faq={CROSS_SUBSIDY_FAQ_LANDING}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(CSS_HOWTO) }}
      />
      <article className="css-page">
        <nav className="css-breadcrumb" aria-label="Breadcrumb">
          <ol>
            <li>
              <Link href="/">Home</Link>
            </li>
            <li aria-current="page">Cross Subsidy Program</li>
          </ol>
        </nav>

        {/* HERO + lookup form */}
        <section className="css-hero" aria-labelledby="css-hero-title">
          <div>
            <span className="css-hero__eyebrow">🏛️ Government of Pakistan · PITC</span>
            <h1 id="css-hero-title" className="css-hero__title">
              Cross Subsidy Program — Check Eligibility with Reference Number
            </h1>
            <p className="css-hero__lead">
              The Cross Subsidy Program is a national initiative that links genuine low-usage
              domestic consumers to the protected (lifeline) electricity tariff, lowering the cost
              of every monthly bill. Enter your 14-digit reference number to check eligibility on
              the official PITC portal — registration is free and takes under two minutes.
            </p>
            <div className="css-hero__badges">
              <span className="css-hero__badge">✓ Enter reference number</span>
              <span className="css-hero__badge">✓ Official PITC portal</span>
              <span className="css-hero__badge">✓ OTP-verified</span>
            </div>
          </div>
          <div>
            <CssQrForm />
          </div>
        </section>


        {/* SEO content — ~1500 words split across H2 sections */}
        <section className="css-section" aria-labelledby="css-what-is">
          <h2 id="css-what-is">What is the Cross Subsidy Program?</h2>
          <p>
            The Cross Subsidy Program — abbreviated <strong>CSS</strong> and administered through
            the <strong>Power Information Technology Company (PITC)</strong> on{" "}
            <span className="css-form__mono">css.pitc.com.pk</span> — is a Government of Pakistan
            initiative to make sure the protected (lifeline) electricity tariff actually reaches the
            households it was designed for. The way the Pakistan electricity tariff is structured by{" "}
            <strong>NEPRA</strong> (National Electric Power Regulatory Authority), domestic users
            whose monthly consumption stays under a defined threshold — typically up to{" "}
            <strong>200 units</strong> per month — are entitled to a softer per-unit rate than
            households that use more. Without an identity check, however, the protected tariff was
            historically applied to any meter whose recent bills happened to fall under that line —
            including secondary meters of well-off households, vacant plot meters, and short-let
            commercial conversions. CSS uses CNIC and OTP-based occupant verification to make sure
            the subsidy stays inside the homes that need it most.
          </p>
          <p>
            Practically, that means a verified protected consumer pays meaningfully less for the
            same units consumed: the energy-charge slab is lower, the fixed-charge component is
            often waived, and the monthly <strong>FPA</strong> (fuel price adjustment) pass-through
            is frequently softened for protected slabs by NEPRA. For a typical 150-unit-a-month
            household across MEPCO, LESCO, IESCO, FESCO, GEPCO, PESCO, HESCO, SEPCO, QESCO, TESCO,
            and HAZECO, this can translate to a saving of several hundred to several thousand rupees
            on every bill — money that adds up to a full month's groceries over a year.
          </p>
        </section>


        <section className="css-section" aria-labelledby="css-how">
          <h2 id="css-how">How does the css.pitc.com.pk flow actually work?</h2>
          <p>
            The PITC portal is intentionally simple — there are <strong>only two pages</strong> the
            consumer actually sees, not four. checkbills.net handles the front of the funnel —
            validating that your reference number is the right shape (10–14 digits) and copying it
            to your clipboard — and then hands you off to the official PITC site for everything
            that involves your CNIC, OTP, and final registration. We do not store, log, or proxy
            any consumer data.
          </p>
          <ol>
            <li>
              <strong>Reference entry on the PITC homepage</strong> — there is a single input field
              on <span className="css-form__mono">css.pitc.com.pk</span>. You paste your 14-digit
              reference (or the 10-digit consumer number for newer SAP-based meters) and click
              submit. PITC's server runs the eligibility logic instantly — there is no dedicated
              "eligibility result" page.
            </li>
            <li>
              <strong>Register page shows your owner details</strong> — if the reference is valid
              and eligible, PITC redirects you to{" "}
              <span className="css-form__mono">https://css.pitc.com.pk/register</span>. This page
              displays your meter owner details (consumer name, father/husband, address,
              sanctioned load, tariff) and contains the occupant CNIC + mobile fields. The
              registered consumer on the meter is often different from the person actually living
              there — the portal explicitly asks for the <strong>current occupant's</strong> CNIC
              so the subsidy is anchored to the household paying the bill.
            </li>
            <li>
              <strong>OTP verification</strong> — clicking Send OTP triggers a one-time password
              by SMS to the mobile you entered. The number must be a PTA biometric-verified SIM in
              the same household's name. The OTP closes the loop between the meter, the CNIC, and
              the mobile.
            </li>
            <li>
              <strong>Done</strong> — your registration is queued for back-end checks by your DISCO
              and PITC. In most cases the protected tariff begins reflecting on your next billing
              cycle. If none of your last six bills crossed 200 units, you
              should see the lower per-unit rate immediately.
            </li>
          </ol>
          <div className="css-callout">
            <strong>Note:</strong>{" "}
            <span className="css-form__mono">/check-eligibility</span> is not a page you visit — it
            is just the form-handler URL that the PITC homepage POSTs to. The server immediately
            redirects you to the <span className="css-form__mono">/register</span> page if your
            reference is eligible, or shows an error on the homepage if it is not.
          </div>
        </section>


        <section className="css-section" aria-labelledby="css-who">
          <h2 id="css-who">Who qualifies (in plain language)</h2>
          <p>
            Cross Subsidy Program eligibility is computed on three intersecting tests. The
            household must satisfy <em>all three</em> for the protected tariff to be applied. For
            the full rule sheet — including tenant scenarios, joint-meter cases, and net-metered
            solar setups — read{" "}
            <Link href="/cross-subsidy-program/who-qualifies">who qualifies for CSS</Link>.
          </p>
          <ul>
            <li>
              <strong>Tariff category</strong> — the meter must be on a <em>domestic</em> tariff (not
              commercial, industrial, agricultural, or bulk supply).
            </li>
            <li>
              <strong>200-unit history</strong> — the meter must not have crossed 200 units in{" "}
              <em>any single month</em> of the last six billing cycles. One heavy month (say a
              250-unit July) is enough to keep the next six bills off the protected rate.
            </li>
            <li>
              <strong>Single live connection per CNIC</strong> — the same CNIC cannot appear as the
              registered consumer or verified occupant on more than one live domestic connection in
              the country.
            </li>
          </ul>
          <p>
            On top of the meter tests, PITC cross-checks the CNIC you enter against government
            records (including NADRA-linked data) to confirm the household is genuinely low-income
            and is not already excluded from subsidy schemes.
          </p>
          <div className="css-callout">
            If any of these three fails, the eligibility check will return an ineligible status
            with a specific reason. That is not the end of the road — for example, if usage is the
            blocker, reducing your monthly units below the threshold for six months restores
            eligibility automatically.
          </div>
        </section>


        <section className="css-section" aria-labelledby="css-fail">
          <h2 id="css-fail">Rejected or ineligible? What to do next</h2>
          <ul>
            <li>
              <strong>Name or CNIC mismatch</strong> — the meter is still in a previous owner's or
              landlord's name. Visit your nearest DISCO customer service centre with your CNIC and
              ownership or tenancy papers to correct the record, then register again.
            </li>
            <li>
              <strong>Usage above 200 units</strong> — nothing to file. Keep every month at or under
              200 units for six straight bills and the meter becomes eligible again on its own.
            </li>
            <li>
              <strong>OTP not arriving</strong> — the SIM must be biometric-verified and switched
              on. Try again after a few minutes, or use another verified number from the same
              household.
            </li>
            <li>
              <strong>Registered but bill still unprotected</strong> — give it one full billing
              cycle. If the next bill still shows the unprotected rate, raise it with your{" "}
              <Link href="/complaints">DISCO complaint cell</Link>.
            </li>
          </ul>
        </section>

        <section className="css-section" aria-labelledby="css-save">
          <h2 id="css-save">How much does the protected tariff actually save?</h2>
          <p>
            Quite a lot. Protected households pay roughly <strong>half</strong> the per-unit energy
            rate of unprotected households in both the 1–100 and 101–200 slabs. For a typical
            150-unit home, that gap works out to thousands of rupees a month, or tens of thousands
            a year, before taxes and adjustments are added.
          </p>
          <p>
            Two things the subsidy does <em>not</em> remove: the monthly Fuel Price Adjustment (FPA)
            still applies to protected homes, and GST and other duties are still charged on the bill.
            To see current slab rates and run your own numbers, use the{" "}
            <Link href="/tariff">tariff guide</Link> and the{" "}
            <Link href="/tools/electricity-bill-calculator">bill calculator</Link>.
          </p>
        </section>

        <section className="css-section" aria-labelledby="css-why">
          <h2 id="css-why">Why was the Cross Subsidy Program created?</h2>
          <p>
            Pakistan's electricity tariff has been progressive for decades — the more you consume,
            the higher the unit rate climbs. The intent has always been to keep electricity
            affordable for low-income households while letting heavier industrial and commercial
            users pay closer to the cost of generation, transmission, and distribution. In
            practice, however, the slab system was applied automatically based on each month's
            metered units, with no check that the cheaper slab was actually flowing to the household
            it was designed for. The result was leakage: secondary meters in wealthy homes
            (servant quarters, guest annexes), commercial-as-residential conversions, and even
            vacant plot meters all collected protected-slab pricing.
          </p>
          <p>
            CSS closes that leakage by overlaying a <strong>CNIC- and OTP-verified occupant</strong>{" "}
            on top of each domestic meter. Once a meter is registered, the system can trace
            protected status to a verified household head rather than to an anonymous reference
            number. In return for one short registration, the genuine low-usage household keeps the
            soft tariff month after month, with no paperwork, no fee, and no DISCO visit.
          </p>
        </section>


        <section className="css-section" aria-labelledby="css-bills">
          <h2 id="css-bills">How CSS connects with your monthly bill check</h2>
          <p>
            CSS is most useful when you check your bills regularly so you can see the protected
            tariff being applied. checkbills.net's{" "}
            <Link href="/#bill-search">duplicate bill checker</Link> reads the same PITC dataset
            that CSS uses, so once you are registered you can confirm — on every cycle — that the
            tariff line on your bill matches the protected slab. If your bill suddenly shows the
            unprotected rate, that is usually a sign that a single month has crept
            above the threshold; the{" "}
            <Link href="/tools/electricity-bill-calculator">bill calculator</Link> can help you
            simulate what reducing your usage by a defined number of units would do to your bill.
          </p>
          <p>
            Many CSS-registered households use the calculator before each summer to plan how heavily
            they can run their air-conditioning without losing protected status. Reading{" "}
            <Link href="/blog/understanding-electricity-bill-pakistan">
              how to understand your electricity bill
            </Link>{" "}
            and the{" "}
            <Link href="/tariff/slab-benefit-explained">slab-benefit explainer</Link> together gives
            you a clear mental model of how each kWh you save translates into a stable subsidy.
          </p>
        </section>


        <CrossSubsidyClusterBand currentPath={PATH} />


        <section className="css-section" aria-labelledby="css-disco">
          <h2 id="css-disco">Cross Subsidy Program across all 11 DISCOs</h2>
          <p>
            CSS is a federal program — it runs identically across every <strong>DISCO</strong>{" "}
            (distribution company) that bills through the PITC platform: MEPCO, LESCO, FESCO,
            IESCO, GEPCO, PESCO, HESCO, SEPCO, QESCO, TESCO, and HAZECO. Karachi consumers
            (K-Electric) follow a separate, similar mechanism not handled by PITC. Use the
            reference-number lookup at the top of this page no matter which DISCO bills your
            connection — the portal autodetects your DISCO from the reference. Once registered,
            cross-link to your specific DISCO's regular monthly bill check page for the official
            duplicate:
          </p>
          <ul>
            <li><Link href="/mepco-bill-check">MEPCO bill check</Link></li>
            <li><Link href="/lesco-bill-check">LESCO bill check</Link></li>
            <li><Link href="/fesco-bill-check">FESCO bill check</Link></li>
            <li><Link href="/iesco-bill-check">IESCO bill check</Link></li>
            <li><Link href="/gepco-bill-check">GEPCO bill check</Link></li>
            <li><Link href="/pesco-bill-check">PESCO bill check</Link></li>
            <li><Link href="/hesco-bill-check">HESCO bill check</Link></li>
            <li><Link href="/sepco-bill-check">SEPCO bill check</Link></li>
            <li><Link href="/qesco-bill-check">QESCO bill check</Link></li>
            <li><Link href="/tesco-bill-check">TESCO bill check</Link></li>
            <li><Link href="/hazeco-bill-check">HAZECO bill check</Link></li>
          </ul>
        </section>


        <section className="css-section" aria-labelledby="css-safety">
          <h2 id="css-safety">Is the eligibility lookup safe?</h2>
          <p>
            Yes. checkbills.net does not see, store, or transmit any of your data. The form on this
            page submits over HTTPS directly to the official{" "}
            <span className="css-form__mono">css.pitc.com.pk/check-eligibility</span> endpoint and
            opens in a new browser tab. Your CNIC and mobile are typed only on the official PITC
            screen. We never ask you to pay; neither does PITC. If anyone calls or messages you
            offering to "fast-track" your CSS registration for a fee, it is a scam — report it via
            our{" "}
            <Link href="/contact">contact page</Link> or directly to your{" "}
            <Link href="/complaints">DISCO complaint cell</Link>.
          </p>
        </section>

        {/* FAQ — must mirror JSON-LD above */}
        <section className="css-faq" aria-labelledby="css-faq-title">
          <h2 id="css-faq-title">Cross Subsidy Program FAQs</h2>
          {CROSS_SUBSIDY_FAQ_LANDING.map((item) => (
            <details key={item.question} className="css-faq__item">
              <summary className="css-faq__q">{item.question}</summary>
              <p className="css-faq__a">{item.answer}</p>
            </details>
          ))}
        </section>

      </article>
    </>
  );
}
