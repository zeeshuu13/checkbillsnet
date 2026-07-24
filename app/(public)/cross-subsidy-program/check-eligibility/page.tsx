import type { Metadata } from "next";
import Link from "next/link";
import { CssQrForm } from "@/components/css/CssQrForm";
import { CrossSubsidyClusterBand } from "@/components/css/CrossSubsidyClusterBand";
import { PageSeoBlocks } from "@/components/seo/PageSeoBlocks";
import { CROSS_SUBSIDY_FAQ_ELIGIBILITY } from "@/lib/content/crossSubsidyContent";
import { buildAlternates } from "@/lib/seo/hreflang";
import { publicIndexOgTwitter } from "@/lib/seo/ogTwitter";
import { getSiteUrl } from "@/lib/seo/siteUrl";

const PATH = "/cross-subsidy-program/check-eligibility";
const PAGE_TITLE =
  "Check Eligibility — Cross Subsidy Program (css.pitc.com.pk) | Pakistan";
const PAGE_DESC =
  "Enter your 14-digit electricity reference number to check your Cross Subsidy Program eligibility on the official PITC portal. Learn what the eligibility check verifies, which reference numbers are accepted, and how to fix common errors.";

const base = getSiteUrl();

export const metadata: Metadata = {
  title: PAGE_TITLE,
  description: PAGE_DESC,
  other: { publisher: "CheckBills.net" },
  alternates: buildAlternates({ englishPath: PATH, hasUrdu: false }),
  ...publicIndexOgTwitter(PATH, PAGE_TITLE, PAGE_DESC, "article"),
};

export default function CrossSubsidyCheckEligibilityPage() {
  return (
    <>
      <PageSeoBlocks
        path={PATH}
        name={PAGE_TITLE}
        description={PAGE_DESC}
        breadcrumb={[
          { name: "Home", path: "/" },
          { name: "Cross Subsidy Program", path: "/cross-subsidy-program" },
          { name: "Check eligibility", path: PATH },
        ]}
        faq={CROSS_SUBSIDY_FAQ_ELIGIBILITY}
      />
      <article className="css-page">
        <nav className="css-breadcrumb" aria-label="Breadcrumb">
          <ol>
            <li><Link href="/">Home</Link></li>
            <li><Link href="/cross-subsidy-program">Cross Subsidy Program</Link></li>
            <li aria-current="page">Check eligibility</li>
          </ol>
        </nav>

        <section className="css-hero" aria-labelledby="ce-hero-title">
          <div>
            <span className="css-hero__eyebrow">🔍 Eligibility Check · Reference Number Only</span>
            <h1 id="ce-hero-title" className="css-hero__title">
              Check Cross Subsidy Eligibility with Reference Number Only
            </h1>
            <p className="css-hero__lead">
              Enter your 10–14 digit electricity reference number to open the official PITC portal
              at{" "}
              <span className="css-form__mono">css.pitc.com.pk/check-eligibility?refno=</span> with
              your reference pre-filled. No copy-paste, no extra steps. PITC will instantly tell
              you whether you qualify for the protected tariff.
            </p>
            <div className="css-hero__badges">
              <span className="css-hero__badge">✓ Enter reference number</span>
              <span className="css-hero__badge">✓ Direct PITC redirect</span>
            </div>
          </div>
          <div>
            <CssQrForm />
          </div>
        </section>


        <section className="css-section" aria-labelledby="ce-what">
          <h2 id="ce-what">There is no separate "eligibility" page — what really happens</h2>
          <p>
            Many guides describe a multi-screen "eligibility check" but the PITC portal itself
            does not have one. The homepage at{" "}
            <span className="css-form__mono">css.pitc.com.pk</span> contains a single reference-
            number form. When you submit, the form POSTs to the URL{" "}
            <span className="css-form__mono">/check-eligibility</span> — that URL is just the
            server-side handler, not a page. The server runs three deterministic checks against
            the PITC consumer master (the same database that powers your monthly{" "}
            <Link href="/#bill-search">duplicate bill lookup</Link>) and immediately decides
            between two outcomes:
          </p>
          <ul>
            <li>
              <strong>Eligible</strong> → server returns an HTTP 302 redirect to{" "}
              <span className="css-form__mono">https://css.pitc.com.pk/register</span>. Your
              browser follows the redirect and shows you the register page with your meter owner
              details and the CNIC + mobile form for the OTP step.
            </li>
            <li>
              <strong>Ineligible</strong> → server keeps you on the homepage and shows an inline
              error (usage above threshold, non-domestic tariff, duplicate CNIC, or reference not
              found).
            </li>
          </ul>
          <p className="css-callout">
            So when this guide talks about "the eligibility check", it really means the
            instantaneous decision the server makes in step 1 — and whether you end up on{" "}
            <span className="css-form__mono">/register</span> or back on the homepage tells you
            the result.
          </p>
          <h3>What the three deterministic checks are</h3>
          <p>
            The portal performs three checks in sequence against the PITC consumer master:
          </p>
          <ol>
            <li>
              <strong>Tariff class</strong> — the meter must be flagged as a domestic-tariff
              connection. Commercial (A2), industrial (B), agricultural (D), and bulk-supply
              meters are excluded by design; they have their own tariff stacks and are not part of
              the protected-slab framework.
            </li>
            <li>
              <strong>Rolling six-month average</strong> — the system sums the last six monthly
              metered units, divides by six, and checks the result against the protected threshold
              (typically 200 units/month, with two micro-slabs at 1–100 and 101–200). A single
              outlier month does not disqualify; the rolling average smooths it.
            </li>
            <li>
              <strong>One-occupant-one-meter</strong> — once you complete OTP registration, the
              system stores your CNIC as the verified occupant of this meter. Any attempt to use
              the same CNIC on a second live domestic connection elsewhere in the country will
              fail. This is the rule that closes the historical leakage where one household held
              several lifeline-priced meters.
            </li>
          </ol>
          <div className="css-callout">
            All three must pass simultaneously. If any one fails, the result page tells you the
            exact reason and how to fix it — usage drop, tariff conversion, or CNIC consolidation.
          </div>
        </section>


        <section className="css-section" aria-labelledby="ce-refno">
          <h2 id="ce-refno">Which reference numbers are accepted?</h2>
          <p>
            The CSS portal accepts both the older 14-digit reference number and the newer 10-digit
            consumer number that appears on SAP-based bills in some zones. The reference is the
            single most important identifier on your bill — usually printed in large type at the
            top, right below your DISCO logo and above the consumer name. It looks like a long
            block of digits, sometimes broken into 2-2-4-6 chunks for readability.
          </p>
          <ul>
            <li>
              <strong>14-digit reference</strong> — used by most legacy DISCOs (MEPCO, LESCO,
              IESCO, FESCO, GEPCO, PESCO, HESCO, SEPCO, QESCO, TESCO, HAZECO). Format:{" "}
              <span className="css-form__mono">XX XXXX XXXX XXXX</span>.
            </li>
            <li>
              <strong>10-digit consumer number</strong> — used by newer SAP-rolled zones inside the
              same DISCOs. The CSS portal autodetects which format you typed.
            </li>
            <li>
              <strong>Spaces and dashes</strong> — strip them before pasting. checkbills.net will
              also clean them automatically before forwarding to PITC.
            </li>
          </ul>
          <p>
            If your bill is damaged, faded, or you have moved house and cannot find your reference,
            try the{" "}
            <Link href="/help/electricity-problems-solutions">
              electricity problems &amp; solutions page
            </Link>{" "}
            for the most common ways to recover it — including the SMS service some DISCOs offer.
            You can also walk into your local subdivision office with your CNIC to print a fresh
            duplicate.
          </p>
        </section>


        <section className="css-section" aria-labelledby="ce-results">
          <h2 id="ce-results">What you see after submitting the reference</h2>
          <p>
            There are two destinations the PITC server can send you to. Which one your browser
            lands on tells you the result of the eligibility check:
          </p>
          <h3>1. Eligible — you are redirected to /register with your details visible</h3>
          <p>
            On a successful eligibility check, PITC redirects the browser to{" "}
            <span className="css-form__mono">https://css.pitc.com.pk/register</span>. The register
            page is a single screen with two stacked panels:
          </p>
          <ul>
            <li>
              <strong>Owner Details</strong> (read-only) — your reference number, tariff code,
              consumer name, father/husband, address, and sanctioned load. These come straight
              from the DISCO master record on file with PITC.
            </li>
            <li>
              <strong>Occupant Details</strong> (you fill these in) — your CNIC and mobile number.
              On mobile you can scan the QR code on the back of your physical CNIC to fill the
              field automatically.
            </li>
          </ul>
          <p>
            Click <strong>Send OTP to Mobile</strong> and PITC sends a 4–6 digit one-time password
            by SMS. Type the OTP on the next screen to finish. For the full walkthrough see{" "}
            <Link href="/cross-subsidy-program/how-to-register">how to register on CSS</Link>.
          </p>
          <h3>2. Ineligible — you stay on the homepage with an inline error</h3>
          <p>
            If any of the three deterministic checks fails, the server keeps you on the homepage
            and shows a red error banner. The most common failures are:
          </p>
          <ul>
            <li>
              <strong>Usage above threshold</strong> — your six-month rolling average has crept
              above the protected band. The easiest to fix: bring monthly usage down for a few
              cycles and re-run the check.
            </li>
            <li>
              <strong>Non-domestic tariff</strong> — the meter is commercial, industrial,
              agricultural, or bulk-supply. Apply for a domestic conversion at your DISCO
              subdivision before retrying.
            </li>
            <li>
              <strong>Duplicate CNIC / multiple live connections</strong> — the CNIC associated
              with the consumer record is already an occupant on another live connection. You will
              need to consolidate via the DISCO office and pick a single meter for the subsidy.
            </li>
            <li>
              <strong>Reference not found</strong> — the reference does not exist in the PITC
              consumer master. Likely you have typed the account number, customer ID, or billing
              cycle ID instead of the actual 10–14 digit reference at the top of the printed bill.
            </li>
          </ul>
        </section>


        <section className="css-section" aria-labelledby="ce-errors">
          <h2 id="ce-errors">Common eligibility errors and how to fix them</h2>
          <h3>"Reference number not found"</h3>
          <p>
            You may have typed your <em>account number</em>, <em>bill issue number</em>, or{" "}
            <em>customer ID</em> instead of the reference number. Look for the longest run of
            digits at the top of the bill — that is almost always the reference. Strip all spaces.
            If you still see this error, try the 10-digit consumer number printed below the
            reference (newer bills).
          </p>
          <h3>"Permanently disconnected"</h3>
          <p>
            The reference exists but the connection is marked permanently disconnected in the DISCO
            master. Visit your subdivision to either restore service or get a fresh reference on a
            new meter, then re-run the eligibility check.
          </p>
          <h3>"Server busy — try again later"</h3>
          <p>
            The PITC API occasionally rate-limits during peak hours (bill cycle endings, news
            announcements). Wait a few minutes and retry. checkbills.net does not control this — it
            is a load condition on the official PITC servers.
          </p>
          <h3>"Owner details do not match"</h3>
          <p>
            The consumer name on the meter is out of date — frequently after inheritance, sale, or
            a transfer the DISCO never processed. CSS itself cannot edit those fields; you must
            apply for a name change at the subdivision office and re-register on CSS once the
            update is live. Carry your CNIC, the old owner's CNIC (or death certificate), and a
            recent bill copy.
          </p>
        </section>


        <section className="css-section" aria-labelledby="ce-privacy">
          <h2 id="ce-privacy">Privacy: what checkbills.net does and does not see</h2>
          <p>
            checkbills.net is a thin funnel for the official PITC portal. The eligibility form on
            this page is a client-side HTML form whose <code>action</code> attribute points
            directly at <span className="css-form__mono">https://css.pitc.com.pk/check-eligibility</span>.
            When you click <strong>Check Eligibility</strong>, your browser submits the reference
            number to PITC over HTTPS in a new tab. We do not log the reference, store it in
            cookies, send it to analytics, or share it with advertisers. Read our{" "}
            <Link href="/privacy">privacy policy</Link> for the full picture.
          </p>
        </section>

        <CrossSubsidyClusterBand currentPath={PATH} />


        <section className="css-section" aria-labelledby="ce-related">
          <h2 id="ce-related">Related help</h2>
          <ul>
            <li>
              <Link href="/cross-subsidy-program/who-qualifies">Who qualifies for CSS</Link> —
              full rule sheet including tenants, joint meters, and solar net-metering.
            </li>
            <li>
              <Link href="/cross-subsidy-program/how-to-register">
                How to register (step-by-step screenshots)
              </Link>
            </li>
            <li>
              <Link href="/cross-subsidy-program/benefits-and-savings">
                Benefits &amp; expected savings
              </Link>
            </li>
            <li>
              <Link href="/tariff/protected-unprotected-consumer">
                Protected vs unprotected tariff
              </Link>{" "}
              — context for the slab framework CSS sits on top of.
            </li>
            <li>
              <Link href="/tools/electricity-bill-calculator">Bill calculator</Link> — see your
              expected savings before registering.
            </li>
          </ul>
        </section>

        <section className="css-faq" aria-labelledby="ce-faq-title">
          <h2 id="ce-faq-title">Eligibility check FAQs</h2>
          {CROSS_SUBSIDY_FAQ_ELIGIBILITY.map((item) => (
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
