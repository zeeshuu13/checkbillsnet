import type { Metadata } from "next";
import Link from "next/link";
import { PageSeoBlocks } from "@/components/seo/PageSeoBlocks";
import { buildAlternates } from "@/lib/seo/hreflang";
import { getSiteUrl } from "@/lib/seo/siteUrl";
import { ogImages } from "@/lib/seo/ogTwitter";

const PAGE_TITLE = "Editorial Team";
const PAGE_DESC =
  "How the CheckBills.net editorial desk writes, reviews, and updates our Pakistan electricity bill guides, and how to reach us with corrections.";

export const metadata: Metadata = {
  title: PAGE_TITLE,
  description: PAGE_DESC,
  other: { publisher: "CheckBills.net" },
  alternates: buildAlternates({ englishPath: "/about/editorial-team", hasUrdu: false }),
  openGraph: {
      images: ogImages(), title: PAGE_TITLE, description: PAGE_DESC, type: "website" },
};

const TEAM = [
  {
    id: "lead-editor",
    name: "CheckBills.net Editorial Desk",
    role: "Lead Editor",
    bio: "Our editorial desk oversees every guide, tariff explainer, and DISCO page. Drafts are reviewed against NEPRA notifications, DISCO tariff schedules, and PITC bill formats before publication.",
    expertise: ["Pakistan electricity tariffs", "DISCO billing", "Consumer protection"],
  },
  {
    id: "tariff-reviewer",
    name: "Tariff Reviewer",
    role: "Tariff and Regulation Reviewer",
    bio: "Cross-checks every tariff, FPA, and slab claim against the latest NEPRA determination and the reverse of live PITC bills. Flags any numbers older than 90 days for refresh.",
    expertise: ["NEPRA tariff determinations", "Fuel Price Adjustment (FPA)", "Slab structure"],
  },
  {
    id: "field-reporter",
    name: "Consumer Experience Reporter",
    role: "Consumer Issues Reporter",
    bio: "Reports on real consumer cases — high-bill disputes, meter replacement waits, solar/net-metering problems — and collects DISCO helpline performance feedback.",
    expertise: ["Consumer complaints", "PMDU / Citizen Portal", "DISCO customer services"],
  },
];

export default function EditorialTeamPage() {
  const base = getSiteUrl();

  // Note: TEAM entries describe editorial roles/responsibilities, not named
  // individuals, so they are deliberately NOT marked up as schema.org Person —
  // doing so would assert real named authorship that doesn't exist.
  const team = {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    mainEntity: {
      "@type": "Organization",
      "@id": `${base}/#organization`,
      /* `name` and `url` repeated here on purpose: this page emits no other Organization
         node, so without them the node resolves to nothing more than an @id and a list of
         departments — an Organization with no name. */
      name: "CheckBills.net",
      url: base,
      department: TEAM.map((t) => ({
        "@type": "OrganizationRole",
        roleName: t.role,
        description: t.bio,
        knowsAbout: t.expertise,
      })),
    },
  };

  return (
    <>
      <PageSeoBlocks
        path="/about/editorial-team"
        name={PAGE_TITLE}
        description={PAGE_DESC}
        breadcrumb={[
          { name: "Home", path: "/" },
          { name: "About", path: "/about" },
          { name: "Editorial team", path: "/about/editorial-team" },
        ]}
      />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(team) }} />
      <article className="legal-page">
        <nav className="breadcrumb blog-post__breadcrumb" aria-label="Breadcrumb">
          <ol className="breadcrumb__list">
            <li><Link href="/">Home</Link></li>
            <li><Link href="/about">About</Link></li>
            <li aria-current="page">Editorial team</li>
          </ol>
        </nav>

        <h1 className="legal-page__title">Editorial team</h1>
        <p className="legal-page__p disco-lede">
          CheckBills.net is produced by a small editorial desk focused on Pakistani electricity consumers.
          Every guide is verified against NEPRA notifications, DISCO-published tariff schedules, and live
          PITC bill formats before publication. Content is reviewed by role — the responsibilities below
          describe how that review process works and who to contact about a specific kind of correction.
        </p>

        <h2 className="legal-page__h2">Why we built this</h2>
        <p className="legal-page__p">
          The team behind CheckBills.net has direct experience navigating Pakistani utility billing —
          tracking down reference numbers, decoding FPA surcharges, and dealing with DISCO complaint channels
          that are often opaque to ordinary consumers. That frustration drove the creation of a single,
          fast tool for the most common task: opening your official duplicate bill without the slow PITC
          portal screens or the confusion of picking among DISCO websites.
        </p>
        <p className="legal-page__p">
          The editorial content — guides, tariff explainers, how-to articles — exists because checking
          the bill is only part of the consumer&apos;s problem. Understanding what every line item means,
          knowing when to complain and how, and making sense of sector-level decisions that affect
          monthly costs — those require clear, Pakistan-specific writing that does not assume financial
          or technical expertise.
        </p>

        {TEAM.map((t) => (
          <section key={t.id} id={t.id}>
            <h2 className="legal-page__h2">{t.name}</h2>
            <p className="legal-page__p"><strong>{t.role}.</strong> {t.bio}</p>
            <p className="legal-page__p"><em>Areas of focus:</em> {t.expertise.join(", ")}.</p>
          </section>
        ))}

        <h2 className="legal-page__h2">How we verify</h2>
        <p className="legal-page__p">
          Every tariff table and surcharge claim is traced to the latest NEPRA notification before publication.
          DISCO helpline and portal links are tested monthly; broken links are flagged within 48 hours. When
          NEPRA issues a new tariff determination, affected pages are reviewed and updated — we track the
          notification gazette and public hearing outcomes directly from NEPRA&apos;s official website.
        </p>
        <p className="legal-page__p">
          We also cross-check against live PITC bill outputs: the fields, labels, and line items that
          appear on actual duplicate bills. When a bill format changes — as it occasionally does when NEPRA
          adds or removes a surcharge — we update our guides to match. If you spot a stale number or a
          broken official link, please tell us via{" "}
          <Link href="/contact" className="seo-tool-page__link">the contact page</Link>. Our{" "}
          <Link href="/about/editorial-standards" className="seo-tool-page__link">editorial standards</Link>{" "}
          page lays out the full review cadence and corrections policy.
        </p>

        <h2 className="legal-page__h2">What we cover — and what we don&apos;t</h2>
        <p className="legal-page__p">
          Our editorial scope is Pakistani consumer electricity billing: understanding bills, reducing
          consumption, filing complaints, making payments, and navigating the sector. We do not publish
          investment commentary on power stocks, predict future tariff levels, or provide services that
          only licensed engineers or legal professionals should give (meter certification, formal dispute
          arbitration). When a topic requires official expert advice, we say so and link to the appropriate
          authority.
        </p>
      </article>
    </>
  );
}
