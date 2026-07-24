import type { Metadata } from "next";
import Link from "next/link";
import { CrossSubsidyEligibilityForm } from "@/components/css/CrossSubsidyEligibilityForm";
import { CrossSubsidyClusterBand } from "@/components/css/CrossSubsidyClusterBand";
import { PageSeoBlocks } from "@/components/seo/PageSeoBlocks";
import { CROSS_SUBSIDY_FAQ_REGISTER } from "@/lib/content/crossSubsidyContent";
import { buildAlternates } from "@/lib/seo/hreflang";
import { publicIndexOgTwitter } from "@/lib/seo/ogTwitter";
import { getSiteUrl } from "@/lib/seo/siteUrl";

const PATH = "/cross-subsidy-program/how-to-register";
const PAGE_TITLE =
  "How to Register on css.pitc.com.pk — Cross Subsidy Program Step-by-Step | Pakistan";
const PAGE_DESC =
  "Step-by-step Cross Subsidy Program registration guide: verify reference number, confirm occupant details, get OTP, and finish in under 2 minutes. Includes screenshots, mobile OTP troubleshooting, and what to do if details are wrong.";

const base = getSiteUrl();

export const metadata: Metadata = {
  title: PAGE_TITLE,
  description: PAGE_DESC,
  other: { publisher: "CheckBills.net" },
  alternates: buildAlternates({ englishPath: PATH, hasUrdu: false }),
  ...publicIndexOgTwitter(PATH, PAGE_TITLE, PAGE_DESC, "article"),
};

export default function CrossSubsidyHowToRegisterPage() {
  return (
    <>
      <PageSeoBlocks
        path={PATH}
        name={PAGE_TITLE}
        description={PAGE_DESC}
        breadcrumb={[
          { name: "Home", path: "/" },
          { name: "Cross Subsidy Program", path: "/cross-subsidy-program" },
          { name: "How to register", path: PATH },
        ]}
        faq={CROSS_SUBSIDY_FAQ_REGISTER}
      />
      <article className="css-page">
        <nav className="css-breadcrumb" aria-label="Breadcrumb">
          <ol>
            <li><Link href="/">Home</Link></li>
            <li><Link href="/cross-subsidy-program">Cross Subsidy Program</Link></li>
            <li aria-current="page">How to register</li>
          </ol>
        </nav>

        <section className="css-hero" aria-labelledby="reg-hero-title">
          <div>
            <span className="css-hero__eyebrow">📱 Step-by-step Guide</span>
            <h1 id="reg-hero-title" className="css-hero__title">
              How to register on the Cross Subsidy Program (step by step)
            </h1>
            <p className="css-hero__lead">
              The whole CSS registration on <span className="css-form__mono">css.pitc.com.pk</span>{" "}
              takes under two minutes once you have your reference number, CNIC, and a PTA-verified
              mobile in hand. This guide walks you through every screen, with troubleshooting for
              the three places people commonly get stuck.
            </p>
          </div>
          <div>
            <CrossSubsidyEligibilityForm />
          </div>
        </section>


        <section className="css-section" aria-labelledby="reg-need">
          <h2 id="reg-need">What you need before you start</h2>
          <p>
            Gather these three items first so you don't get stuck in the middle of registration:
          </p>
          <ol>
            <li>
              <strong>Your electricity reference number</strong> — printed at the top of any recent
              physical bill. 10–14 digits. Strip spaces and dashes. If you can't find it, see{" "}
              <Link href="/help/electricity-problems-solutions">
                electricity problems &amp; solutions
              </Link>{" "}
              for recovery options.
            </li>
            <li>
              <strong>Your CNIC</strong> — original 13-digit number. The CSS form accepts both the
              dashed format (<span className="css-form__mono">12345-6789012-3</span>) and the
              raw 13 digits. Keep your physical CNIC handy in case you want to scan the QR code
              instead of typing.
            </li>
            <li>
              <strong>A PTA biometric-verified mobile</strong> — the SIM must be registered in the
              same household member's name (ideally the same person as the CNIC you are
              registering with). The number must be reachable for SMS at the time of registration.
            </li>
          </ol>
          <div className="css-callout">
            If your mobile SIM is not biometric-verified, visit any Jazz, Telenor, Zong, or Ufone
            franchise with your CNIC — re-verification takes under five minutes and is free.
          </div>
        </section>

        <section className="css-section" aria-labelledby="reg-step1">
          <h2 id="reg-step1">Step 1 — Enter your reference on the PITC homepage</h2>
          <p>
            Open the form at the top of this page (we copy your reference to the clipboard and
            open <span className="css-form__mono">css.pitc.com.pk</span> in a new tab) or go to the
            PITC homepage directly. The homepage has a single input field — paste your reference
            and click submit. Type carefully: a single mistyped digit will return a not-found
            error.
          </p>
          <p>
            The portal auto-detects which DISCO bills the connection (MEPCO, LESCO, IESCO, FESCO,
            GEPCO, PESCO, HESCO, SEPCO, QESCO, TESCO, or HAZECO) so you do not have to select it.
            Submission posts to the server-side handler at{" "}
            <span className="css-form__mono">/check-eligibility</span> — there is no separate
            page for this; it is just the form's action URL. If your reference passes the
            eligibility check, the server immediately HTTP 302-redirects your browser to the{" "}
            <span className="css-form__mono">/register</span> page. If it fails, you stay on the
            homepage and see an inline error.
          </p>
        </section>

        <section className="css-section" aria-labelledby="reg-step2">
          <h2 id="reg-step2">Step 2 — The /register page opens with your details</h2>
          <p>
            On a successful eligibility check, you land on{" "}
            <span className="css-form__mono">https://css.pitc.com.pk/register</span>. This page
            has two stacked panels: <strong>Owner Details</strong> (read-only — the consumer record
            on your meter as held by the DISCO) and <strong>Occupant Details</strong> (editable —
            you fill these in).
          </p>
          <p>
            The Owner Details panel lists your reference number, the tariff code (01 means
            domestic), the consumer name, the father/husband name, the address, and the sanctioned
            load. Read these once carefully — if anything is meaningfully wrong (someone else's
            name, the wrong town, a sanctioned load that doesn't match your actual meter), pause
            here. CSS itself cannot fix DISCO master errors; you must apply for a correction at
            your subdivision first.
          </p>
          <p>
            If the Owner Details are correct, scroll down to the Occupant Details panel. This is
            where the household members actually living at the address identify themselves. Tenants
            register here with their own CNIC even when the owner name is the landlord's. Inherited
            meters work the same way — the current household head registers as the occupant.
          </p>
        </section>


        <section className="css-section" aria-labelledby="reg-step3">
          <h2 id="reg-step3">Step 3 — Enter your CNIC and mobile, then send OTP</h2>
          <p>
            Type your 13-digit CNIC in the first field. The portal auto-formats it to the standard
            <span className="css-form__mono">XXXXX-XXXXXXX-X</span> pattern as you type. On mobile,
            you can also tap the "📷 Scan" button to scan the QR code on the back of your physical
            CNIC — the camera reads the embedded CNIC string and fills the field automatically. The
            scan stays on your device and is not transmitted anywhere.
          </p>
          <p>
            Type your mobile number in the second field. The portal auto-formats to{" "}
            <span className="css-form__mono">03XX-XXXXXXX</span> regardless of whether you type it
            with the country code (92), a leading zero, or no prefix at all.
          </p>
          <p>
            Click <strong>Send OTP to Mobile</strong>. PITC dispatches a 4–6 digit one-time
            password via SMS. You should receive it within 15–30 seconds.
          </p>
          <h3>If the OTP never arrives</h3>
          <ul>
            <li>
              <strong>SIM not PTA-verified</strong> — biometric-verify your SIM at your operator's
              franchise.
            </li>
            <li>
              <strong>DND list</strong> — some SIMs are auto-enrolled in Do-Not-Disturb which
              blocks transactional SMS. Call your operator helpline to remove DND.
            </li>
            <li>
              <strong>Coverage issue</strong> — move to an area with better signal and click
              "Resend OTP" after two minutes.
            </li>
            <li>
              <strong>Number mistyped</strong> — go back and verify the number; one wrong digit
              sends the OTP to a stranger's phone.
            </li>
          </ul>
        </section>

        <section className="css-section" aria-labelledby="reg-step4">
          <h2 id="reg-step4">Step 4 — Enter OTP and finish</h2>
          <p>
            On the OTP screen, type the digits exactly as they appear in your SMS. The OTP is
            valid for 10 minutes. If you misread or it expires, click <strong>Resend OTP</strong>
            and a new one will be dispatched.
          </p>
          <p>
            Once the OTP matches, you'll be taken to the <strong>Done</strong> step — your CSS
            registration is now queued. PITC and your DISCO will run a back-end consolidation check
            (mostly to confirm Rule 3, the single-CNIC rule) and the protected tariff begins
            reflecting on your next monthly bill in most cases.
          </p>
          <div className="css-callout">
            Save a screenshot of the Done screen. It includes a reference acknowledgment you can
            quote later if anything goes wrong with your bill's tariff line.
          </div>
        </section>

        <section className="css-section" aria-labelledby="reg-verify">
          <h2 id="reg-verify">Verifying that CSS is actually applied</h2>
          <p>
            On your next bill, look for the tariff class line — it should show the protected slab.
            Run a fresh{" "}
            <Link href="/#bill-search">duplicate bill check</Link> on checkbills.net after the next
            billing cycle to confirm. If the bill still shows unprotected pricing despite a
            successful CSS registration:
          </p>
          <ol>
            <li>
              Confirm you registered before the DISCO's monthly cut-off date (usually around the
              25th–28th of the month). Registrations after the cut-off only affect the cycle
              <em> after </em> the next one.
            </li>
            <li>
              Confirm your six-month rolling average is genuinely under 200 units. A recent spike
              can push it over without you realising.
            </li>
            <li>
              Check the PITC portal again for any pending KYC or back-end flags — they sometimes
              show up after submission if the system needs additional verification.
            </li>
            <li>
              If everything looks right but the bill is still unprotected, file a complaint at your{" "}
              <Link href="/complaints">DISCO complaint cell</Link> with your CSS acknowledgment
              screenshot.
            </li>
          </ol>
        </section>

        <CrossSubsidyClusterBand currentPath={PATH} />


        <section className="css-section" aria-labelledby="reg-corrections">
          <h2 id="reg-corrections">Correcting wrong owner or occupant details later</h2>
          <p>
            CSS records can be re-registered any time a household genuinely changes. For example,
            when a tenant moves out and a new tenant moves in, the new tenant simply registers
            their own CNIC for the same reference number — the new registration overrides the old.
            For owner-name corrections (after inheritance, sale, transfer), the change must happen
            at the DISCO master first; once the DISCO master is updated, re-register on CSS to
            anchor the subsidy to the corrected owner record.
          </p>
        </section>

        <section className="css-section" aria-labelledby="reg-related">
          <h2 id="reg-related">Related help</h2>
          <ul>
            <li>
              <Link href="/cross-subsidy-program/check-eligibility">Check eligibility</Link> —
              full breakdown of the three rules CSS verifies.
            </li>
            <li>
              <Link href="/cross-subsidy-program/who-qualifies">Who qualifies</Link> — tenants,
              joint meters, solar, and disqualifications.
            </li>
            <li>
              <Link href="/cross-subsidy-program/benefits-and-savings">
                Benefits &amp; savings
              </Link>{" "}
              — what you actually save monthly.
            </li>
            <li>
              <Link href="/help/electricity-problems-solutions">
                Electricity problems &amp; solutions
              </Link>{" "}
              — fix common bill issues before registering.
            </li>
            <li>
              <Link href="/#bill-search">Check your current electricity bill</Link>.
            </li>
          </ul>
        </section>

        <section className="css-faq" aria-labelledby="reg-faq-title">
          <h2 id="reg-faq-title">Registration FAQs</h2>
          {CROSS_SUBSIDY_FAQ_REGISTER.map((item) => (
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
