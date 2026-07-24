import type { Metadata } from "next";
import Link from "next/link";
import { CrossSubsidyEligibilityForm } from "@/components/css/CrossSubsidyEligibilityForm";
import { CrossSubsidyClusterBand } from "@/components/css/CrossSubsidyClusterBand";
import { PageSeoBlocks } from "@/components/seo/PageSeoBlocks";
import { CROSS_SUBSIDY_FAQ_WHO_QUALIFIES } from "@/lib/content/crossSubsidyContent";
import { buildAlternates } from "@/lib/seo/hreflang";
import { publicIndexOgTwitter } from "@/lib/seo/ogTwitter";
import { getSiteUrl } from "@/lib/seo/siteUrl";

const PATH = "/cross-subsidy-program/who-qualifies";
const PAGE_TITLE =
  "Who Qualifies for the Cross Subsidy Program — Protected Consumer Rules | Pakistan";
const PAGE_DESC =
  "Complete eligibility rules for Pakistan's Cross Subsidy Program: domestic tariff, 200-unit rolling average, single-CNIC rule, tenant and joint-meter cases, solar net-metering, and common disqualifications explained in plain English.";

const base = getSiteUrl();

export const metadata: Metadata = {
  title: PAGE_TITLE,
  description: PAGE_DESC,
  other: { publisher: "CheckBills.net" },
  alternates: buildAlternates({ englishPath: PATH, hasUrdu: false }),
  ...publicIndexOgTwitter(PATH, PAGE_TITLE, PAGE_DESC, "article"),
};

export default function CrossSubsidyWhoQualifiesPage() {
  return (
    <>
      <PageSeoBlocks
        path={PATH}
        name={PAGE_TITLE}
        description={PAGE_DESC}
        breadcrumb={[
          { name: "Home", path: "/" },
          { name: "Cross Subsidy Program", path: "/cross-subsidy-program" },
          { name: "Who qualifies", path: PATH },
        ]}
        faq={CROSS_SUBSIDY_FAQ_WHO_QUALIFIES}
      />
      <article className="css-page">
        <nav className="css-breadcrumb" aria-label="Breadcrumb">
          <ol>
            <li><Link href="/">Home</Link></li>
            <li><Link href="/cross-subsidy-program">Cross Subsidy Program</Link></li>
            <li aria-current="page">Who qualifies</li>
          </ol>
        </nav>

        <section className="css-hero" aria-labelledby="wq-hero-title">
          <div>
            <span className="css-hero__eyebrow">📋 Eligibility Rules</span>
            <h1 id="wq-hero-title" className="css-hero__title">
              Who qualifies for the Cross Subsidy Program?
            </h1>
            <p className="css-hero__lead">
              The Cross Subsidy Program targets <strong>genuine low-usage domestic households</strong>.
              Below is the complete rule sheet — including the protected slab cut-offs, six-month
              rolling average, single-CNIC rule, and the tenant, joint-meter, solar, and
              commercial-conversion exceptions consumers ask about most.
            </p>
          </div>
          <div>
            <CrossSubsidyEligibilityForm />
          </div>
        </section>


        <section className="css-section" aria-labelledby="wq-slabs">
          <h2 id="wq-slabs">The protected slab framework</h2>
          <p>
            Pakistan's domestic tariff is structured by NEPRA in progressive slabs — the cost per
            unit climbs as monthly consumption climbs. Within that structure, the lowest two
            slabs are formally labelled <strong>protected</strong>:
          </p>
          <ul>
            <li>
              <strong>Slab 1 (1–100 units/month)</strong> — the lifeline rate, designed for the
              smallest domestic users.
            </li>
            <li>
              <strong>Slab 2 (101–200 units/month)</strong> — the second protected slab; still
              meaningfully below the unprotected rates above it.
            </li>
          </ul>
          <p>
            Above 200 units the consumer transitions into the <em>unprotected</em> domestic slabs
            (201–300, 301–400, 401–500, 501–600, 601–700, 700+). The unprotected slabs not only
            charge a higher per-unit energy rate; they also carry a steeper FPA pass-through and
            usually a higher fixed-charge component. CSS does not change these slab definitions —
            it changes <em>who is allowed to use the protected ones</em>.
          </p>
          <div className="css-callout">
            Exact PKR/unit rates are notified periodically by NEPRA and vary between residential
            connections and Time-of-Use (TOU) meters. See the{" "}
            <Link href="/tariff">tariff hub</Link> for the latest schedule.
          </div>
        </section>

        <section className="css-section" aria-labelledby="wq-rule1">
          <h2 id="wq-rule1">Rule 1 — Domestic tariff category</h2>
          <p>
            The meter must be on a <strong>domestic tariff</strong>. In Pakistan's NEPRA-notified
            tariff schedule that means tariff class <strong>A-1</strong> (Residential). Other
            classes are excluded by design:
          </p>
          <ul>
            <li><strong>A-2 / A-3</strong> — Commercial and bulk supply</li>
            <li><strong>B-1 / B-2 / B-3 / B-4</strong> — Industrial (small, medium, large, special)</li>
            <li><strong>D-1 / D-2</strong> — Agricultural (tube wells, SCARP)</li>
            <li><strong>E-1 / E-2 / E-3</strong> — Public lighting, residential colonies, mosques</li>
            <li><strong>F</strong> — Railway traction</li>
          </ul>
          <p>
            If you run a small shop from your home on a commercial meter, that meter is
            ineligible. The simplest fix is to apply for conversion to a domestic tariff at your
            DISCO subdivision (most consumers can do this with a CNIC, property document, and a
            simple application). Once the conversion is on the DISCO master, re-run the{" "}
            <Link href="/cross-subsidy-program/check-eligibility">eligibility check</Link>.
          </p>
        </section>

        <section className="css-section" aria-labelledby="wq-rule2">
          <h2 id="wq-rule2">Rule 2 — Six-month rolling average</h2>
          <p>
            The system computes the average of your last six months of billed units. If that
            number is at or below the protected threshold (typically 200 units), Rule 2 passes.
            The reason CSS uses a <em>rolling</em> average rather than a single-month snapshot is
            simple: real households have lumpy consumption. Summer ACs, winter heaters, festive
            cooking, and out-of-town stretches all create month-to-month swings that should not
            instantly remove or grant subsidy status.
          </p>
          <p>
            Practical implications:
          </p>
          <ul>
            <li>
              <strong>One bad month is fine.</strong> A 350-unit summer spike in an otherwise
              80-unit household barely moves the rolling average and you stay eligible.
            </li>
            <li>
              <strong>Two-three bad months in a row is not.</strong> Consecutive heavy-usage
              months push the average over 200 and remove protected status the following cycle.
            </li>
            <li>
              <strong>Recovery is automatic.</strong> Reduce usage and the rolling average drops
              back; protected status returns without re-registration.
            </li>
            <li>
              <strong>New meters have a partial average.</strong> A meter with only two months of
              history is averaged across those two months, which can make brand-new connections
              over- or under-qualify temporarily.
            </li>
          </ul>
          <p>
            The cleanest way to plan around Rule 2 is to track your monthly units across the year
            with the <Link href="/tools/electricity-bill-calculator">bill calculator</Link> and
            simulate which months might push you over.
          </p>
        </section>


        <section className="css-section" aria-labelledby="wq-rule3">
          <h2 id="wq-rule3">Rule 3 — One CNIC, one protected meter</h2>
          <p>
            The third rule is the structural innovation of CSS: <strong>one CNIC can be the
            verified occupant of only one live domestic connection nationally</strong>. Before CSS,
            a single well-off household could keep multiple meters under different family members'
            names, each priced at protected slabs as long as each individual meter's usage stayed
            under the line. The single-CNIC rule closes that loophole.
          </p>
          <p>
            This is also why the registration flow asks for the <em>occupant</em> CNIC, not the
            legal owner's CNIC. The occupant is the person who actually uses the electricity. If a
            household head verifies meter A under their CNIC, that same CNIC cannot verify meter B
            elsewhere — the spouse or another family member must verify the second meter under
            their own CNIC.
          </p>
        </section>

        <section className="css-section" aria-labelledby="wq-tenants">
          <h2 id="wq-tenants">Tenants, landlords, and inherited meters</h2>
          <p>
            One of the most-asked CSS questions: <em>my landlord owns the meter, can I still
            qualify?</em> The answer is yes, and the design of CSS specifically anticipates this
            case. The portal separates the <strong>consumer name on the meter</strong> (which
            stays in the landlord's name) from the <strong>verified occupant</strong> (the
            tenant). The tenant enters their own CNIC and mobile, receives the OTP, and is
            registered as the active occupant. The subsidy then anchors to the tenant household
            for as long as they live there.
          </p>
          <p>
            When the tenant moves out and a new tenant moves in, the new tenant should re-register
            under their own CNIC. The previous registration ends automatically once a new occupant
            CNIC is verified for the same meter — there is no separate "deregister" step.
          </p>
          <p>
            Inherited meters work similarly: if the registered consumer is deceased and the
            family did not transfer the meter, the current occupant can still register as the
            verified occupant. To eventually clean up the meter records, apply for a transfer of
            ownership at your DISCO subdivision with the death certificate and the inheritor's
            CNIC.
          </p>
        </section>

        <section className="css-section" aria-labelledby="wq-joint">
          <h2 id="wq-joint">Joint meters and shared connections</h2>
          <p>
            Joint or shared meters are technically eligible, but practically they often fail Rule 2
            (the six-month average) because multiple families' combined consumption tends to
            exceed 200 units. Only one CNIC can be the verified occupant — usually the household
            head who pays the bill. Other families using the same meter are not separately
            registered.
          </p>
          <p>
            Where a single building hosts several distinct households, each household is much
            better off applying for a separate meter through the{" "}
            <Link href="/enc-services/new-connection">new connection (ENC)</Link> route. Each
            separate meter can then be CSS-registered under its own occupant CNIC.
          </p>
        </section>

        <section className="css-section" aria-labelledby="wq-solar">
          <h2 id="wq-solar">Solar net-metered homes</h2>
          <p>
            Net-metering changes how billed units appear on the bill: imports minus exports. If
            your <em>net</em> billed units stay below the protected threshold, Rule 2 still
            passes. However, most net-metered homes have a sanctioned load above 1 kW and the
            installed PV system suggests a non-lifeline household — DISCOs sometimes flag these
            for manual review. Run the{" "}
            <Link href="/cross-subsidy-program/check-eligibility">eligibility check</Link> to see
            your actual status. Read the{" "}
            <Link href="/guides/solar">solar guides hub</Link> for net-metering paperwork that may
            affect your tariff category independently.
          </p>
        </section>

        <CrossSubsidyClusterBand currentPath={PATH} />


        <section className="css-section" aria-labelledby="wq-disqualifications">
          <h2 id="wq-disqualifications">Common disqualifications at a glance</h2>
          <ul>
            <li>Average usage above 200 units/month over the rolling six-month window.</li>
            <li>Commercial, industrial, agricultural, or bulk-supply tariff on the meter.</li>
            <li>Same CNIC already registered as occupant on another live domestic connection.</li>
            <li>Meter status marked Permanently Disconnected or Pending in the DISCO master.</li>
            <li>Consumer name field empty or invalid in PITC records.</li>
            <li>
              Sanctioned load above the domestic-protected ceiling (uncommon for genuine
              residential meters but does appear after upgrade requests).
            </li>
          </ul>
        </section>

        <section className="css-faq" aria-labelledby="wq-faq-title">
          <h2 id="wq-faq-title">Eligibility rules FAQs</h2>
          {CROSS_SUBSIDY_FAQ_WHO_QUALIFIES.map((item) => (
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
