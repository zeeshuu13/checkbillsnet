import type { Metadata } from "next";
import Link from "next/link";
import { CrossSubsidyEligibilityForm } from "@/components/css/CrossSubsidyEligibilityForm";
import { CrossSubsidyClusterBand } from "@/components/css/CrossSubsidyClusterBand";
import { PageSeoBlocks } from "@/components/seo/PageSeoBlocks";
import { CROSS_SUBSIDY_FAQ_BENEFITS } from "@/lib/content/crossSubsidyContent";
import { buildAlternates } from "@/lib/seo/hreflang";
import { publicIndexOgTwitter } from "@/lib/seo/ogTwitter";
import { getSiteUrl } from "@/lib/seo/siteUrl";

const PATH = "/cross-subsidy-program/benefits-and-savings";
const PAGE_TITLE =
  "Cross Subsidy Program Benefits & Savings — How Much Will You Save? | Pakistan";
const PAGE_DESC =
  "Plain-English breakdown of Cross Subsidy Program benefits: protected vs unprotected slab pricing, monthly bill savings examples, lower fixed charges, FPA pass-through, and how to keep your subsidy month after month.";

const base = getSiteUrl();

export const metadata: Metadata = {
  title: PAGE_TITLE,
  description: PAGE_DESC,
  other: { publisher: "CheckBills.net" },
  alternates: buildAlternates({ englishPath: PATH, hasUrdu: false }),
  ...publicIndexOgTwitter(PATH, PAGE_TITLE, PAGE_DESC, "article"),
};

export default function CrossSubsidyBenefitsPage() {
  return (
    <>
      <PageSeoBlocks
        path={PATH}
        name={PAGE_TITLE}
        description={PAGE_DESC}
        breadcrumb={[
          { name: "Home", path: "/" },
          { name: "Cross Subsidy Program", path: "/cross-subsidy-program" },
          { name: "Benefits and savings", path: PATH },
        ]}
        faq={CROSS_SUBSIDY_FAQ_BENEFITS}
      />
      <article className="css-page">
        <nav className="css-breadcrumb" aria-label="Breadcrumb">
          <ol>
            <li><Link href="/">Home</Link></li>
            <li><Link href="/cross-subsidy-program">Cross Subsidy Program</Link></li>
            <li aria-current="page">Benefits and savings</li>
          </ol>
        </nav>

        <section className="css-hero" aria-labelledby="bs-hero-title">
          <div>
            <span className="css-hero__eyebrow">💰 Savings Breakdown</span>
            <h1 id="bs-hero-title" className="css-hero__title">
              Cross Subsidy Program — benefits and expected monthly savings
            </h1>
            <p className="css-hero__lead">
              The Cross Subsidy Program does one financial thing very well: it moves you from the
              unprotected to the protected tariff slab. This page breaks down what that change is
              actually worth in rupees, line by line, for a typical low-usage household across all
              eleven PITC-billed DISCOs.
            </p>
          </div>
          <div>
            <CrossSubsidyEligibilityForm />
          </div>
        </section>


        <section className="css-section" aria-labelledby="bs-anatomy">
          <h2 id="bs-anatomy">Anatomy of a domestic bill — where the subsidy hits</h2>
          <p>
            Your monthly electricity bill is a stack of line items. Roughly in order of size:
          </p>
          <ul>
            <li>
              <strong>Energy charge</strong> — units consumed × per-unit slab rate. This is the
              largest line and the one CSS directly affects.
            </li>
            <li>
              <strong>Fixed / minimum charge</strong> — a small flat fee per month, sometimes
              waived entirely for protected slabs.
            </li>
            <li>
              <strong>FPA / FCA</strong> — Fuel Price Adjustment, recalculated monthly by NEPRA;
              protected slabs are often partially or fully exempted depending on the monthly
              notification.
            </li>
            <li>
              <strong>GST</strong> — General Sales Tax on the energy charge and FPA combined.
              Because GST is a percentage, a lower energy-charge base means a lower GST line.
            </li>
            <li>
              <strong>TV fee</strong> — flat statutory levy for PTV; unaffected by CSS.
            </li>
            <li>
              <strong>FC / Financing Cost</strong> — circular-debt servicing levy. Unaffected by
              CSS.
            </li>
            <li>
              <strong>Meter rent</strong> — small flat charge if you don't own your meter.
              Unaffected.
            </li>
          </ul>
          <p>
            The big lever CSS pulls is the <em>energy charge</em>, with a smaller secondary win
            from the percentage-based GST line shrinking automatically as the energy charge drops.
            For most households this combined effect produces savings in the range of a few
            hundred to a few thousand rupees per month.
          </p>
        </section>

        <section className="css-section" aria-labelledby="bs-examples">
          <h2 id="bs-examples">Worked examples (illustrative)</h2>
          <p>
            These examples use illustrative slab differentials. Real per-unit rates are notified by
            NEPRA and change periodically — always cross-check against the latest schedule and your
            actual bill before assuming a specific saving. Use the{" "}
            <Link href="/tools/electricity-bill-calculator">bill calculator</Link> to plug in your
            own units for a precise estimate.
          </p>
          <h3>Example 1 — 80 units/month (single fan + LED household)</h3>
          <p>
            A pensioner couple in a two-room rented apartment runs a single fan, three LEDs, a
            small fridge, and a 7-litre electric water heater for half an hour a day. Average
            monthly consumption: about 80 units, comfortably inside the lifeline 1–100 slab.
            Without CSS verification, the household might be billed at slab-mix rates due to a few
            high-consumption summer months pulling them out of the band. With verified CSS status,
            the household stays at the lifeline rate every month — savings of roughly Rs 800–Rs
            1,200 per bill compared to slab-mix billing.
          </p>
          <h3>Example 2 — 150 units/month (family of four, no AC)</h3>
          <p>
            A family of four with two fans, one fridge, a 1 kW iron used twice a week, an LED TV,
            and four phone chargers averages around 150 units across the year. They fall in the
            101–200 protected slab. The energy-charge differential between this protected slab and
            the equivalent unprotected slab is the largest in the residential tariff schedule —
            this household typically saves Rs 1,500–Rs 3,000 per bill with verified CSS status.
          </p>
          <h3>Example 3 — 220 units/month (family on the edge)</h3>
          <p>
            A small household with one window AC running 3 hours a night in summer averages 220
            units across the year — just past the protected threshold. Without intervention, they
            pay the unprotected rate every month. With a small lifestyle change (raising the AC
            thermostat by 2°C, switching to a more efficient inverter AC, deferring laundry to
            off-peak hours), they bring the rolling six-month average to 190 units. The savings
            jump from ~Rs 0 to ~Rs 2,500 per bill — most of which compounds because the new lower
            average then qualifies for protected slabs in every following cycle.
          </p>
          <div className="css-callout">
            The biggest CSS savings often come from households just outside the threshold that
            adjust usage to qualify. Run a simulation on the calculator before deciding whether
            it's worth chasing.
          </div>
        </section>


        <section className="css-section" aria-labelledby="bs-stack">
          <h2 id="bs-stack">How CSS savings stack with other relief</h2>
          <p>
            Pakistan's electricity tariff carries several time-bound relief mechanisms:
          </p>
          <ul>
            <li>
              <strong>Ramazan relief</strong> — sporadically announced during the holy month;
              typically a small per-unit reduction.
            </li>
            <li>
              <strong>Winter relief</strong> — encourages off-peak winter consumption with a
              discount on units above the prior-year winter average.
            </li>
            <li>
              <strong>IMF-conditional relief</strong> — case-by-case packages announced when the
              federal government negotiates targeted tariff support.
            </li>
            <li>
              <strong>Protected-slab FPA waiver</strong> — when NEPRA notifies a non-zero FPA,
              protected slabs are often exempted or partially exempted.
            </li>
          </ul>
          <p>
            These are <em>additive</em> to CSS savings unless a specific notification says
            otherwise. A protected-status household during a relief month typically sees the
            steepest discount in the year.
          </p>
        </section>

        <section className="css-section" aria-labelledby="bs-keep">
          <h2 id="bs-keep">How to keep your subsidy month after month</h2>
          <p>
            Once registered, the protected tariff doesn't reset automatically — but Rule 2 (the
            six-month rolling average) keeps running. Two or three heavy-usage months in a row
            will push you over, and the next bill returns to unprotected pricing. Some practical
            habits:
          </p>
          <ol>
            <li>
              <strong>Track your meter monthly.</strong> Note the reading on the same day each
              month. Multiply the previous month's units × 6/5 to project your six-month average.
            </li>
            <li>
              <strong>Shift heavy loads off-peak.</strong> Running the iron, washing machine, or
              electric heater outside peak hours (typically 6–10 PM) reduces total billed units
              for households on Time-of-Use meters and reduces wear-and-tear costs generally.
            </li>
            <li>
              <strong>Upgrade aging appliances.</strong> An inverter AC often uses 30–40% less
              energy than a same-class non-inverter unit. A modern energy-rated fridge can save
              15–25 units a month versus a 10-year-old one.
            </li>
            <li>
              <strong>Audit phantom loads.</strong> Set-top boxes, idle chargers, and constantly-on
              modems quietly burn 10–20 units a month. Power them off when not needed.
            </li>
            <li>
              <strong>Plan around summer.</strong> Set the AC to 26°C, use ceiling fans for
              circulation, and keep curtains drawn during peak sun hours.
            </li>
          </ol>
          <p>
            The{" "}
            <Link href="/blog/how-to-reduce-electricity-bill-pakistan">
              guide to reducing your electricity bill in Pakistan
            </Link>{" "}
            goes deeper into each lever, with appliance-by-appliance unit estimates.
          </p>
        </section>

        <CrossSubsidyClusterBand currentPath={PATH} />


        <section className="css-section" aria-labelledby="bs-pay">
          <h2 id="bs-pay">After you save — how to pay the smaller bill</h2>
          <p>
            Once CSS reflects on your bill, the way you pay doesn't change. Any of the standard
            Pakistan electricity payment rails work:
          </p>
          <ul>
            <li><Link href="/pay/jazzcash">JazzCash</Link></li>
            <li><Link href="/pay/easypaisa">Easypaisa</Link></li>
            <li><Link href="/pay/bank-app">Bank mobile apps</Link></li>
            <li><Link href="/pay/1link">1Link / branch counters</Link></li>
            <li><Link href="/pay/atm">ATMs and Post Office</Link></li>
          </ul>
          <p>
            The smaller monthly outflow is a real budget win for low-income households. Many CSS-
            registered families redirect the saved amount into a small monthly SIM top-up, a
            home-internet bill, or simply a buffer for the bigger summer cycles.
          </p>
        </section>

        <section className="css-section" aria-labelledby="bs-myths">
          <h2 id="bs-myths">CSS savings — common myths</h2>
          <h3>"CSS is a permanent rate cut."</h3>
          <p>
            No. CSS is a dynamic verification overlay. Your usage decides whether the protected
            tariff is applied each cycle. The registration itself is permanent; the subsidy is
            month-by-month.
          </p>
          <h3>"CSS pays my bill for me."</h3>
          <p>
            No. CSS does not pay your bill, refund money, or send cash. It changes the per-unit
            price applied to your meter so your normally-billed amount is lower.
          </p>
          <h3>"I have to pay a fee to register."</h3>
          <p>
            No. Registration is free on the official PITC portal. Anyone asking you to pay is
            running a scam. Report it via our{" "}
            <Link href="/contact">contact page</Link> or your{" "}
            <Link href="/complaints">DISCO complaint cell</Link>.
          </p>
          <h3>"CSS works the same for K-Electric."</h3>
          <p>
            No. K-Electric (Karachi) is a separate distribution licensee not billed through PITC.
            KE consumers cannot register on css.pitc.com.pk — they follow a separate but
            structurally similar subsidy mechanism through KE directly.
          </p>
        </section>

        <section className="css-section" aria-labelledby="bs-related">
          <h2 id="bs-related">Related reading</h2>
          <ul>
            <li>
              <Link href="/cross-subsidy-program">CSS overview &amp; lookup</Link>
            </li>
            <li>
              <Link href="/cross-subsidy-program/check-eligibility">
                Check eligibility online
              </Link>
            </li>
            <li>
              <Link href="/cross-subsidy-program/who-qualifies">Who qualifies</Link>
            </li>
            <li>
              <Link href="/cross-subsidy-program/how-to-register">How to register</Link>
            </li>
            <li>
              <Link href="/tariff">Tariff hub</Link> — current NEPRA-notified rates
            </li>
            <li>
              <Link href="/tools/electricity-bill-calculator">Bill calculator</Link> — simulate
              your specific savings
            </li>
          </ul>
        </section>

        <section className="css-faq" aria-labelledby="bs-faq-title">
          <h2 id="bs-faq-title">Benefits &amp; savings FAQs</h2>
          {CROSS_SUBSIDY_FAQ_BENEFITS.map((item) => (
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
