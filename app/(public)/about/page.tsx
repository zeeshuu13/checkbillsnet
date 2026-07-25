import type { Metadata } from "next";
import Link from "next/link";
import { SiteWideFaqSection } from "@/components/layout/SiteWideFaqSection";
import { FaqJsonLd } from "@/components/seo/FaqJsonLd";
import { AboutPageJsonLd } from "@/components/seo/AboutPageJsonLd";
import { SITE_WIDE_FAQ_ITEMS } from "@/lib/content/siteWideFaq";
import { publicIndexOgTwitter } from "@/lib/seo/ogTwitter";
import { getSiteUrl } from "@/lib/seo/siteUrl";

const PAGE_TITLE = "About CheckBills.net — Pakistan Electricity Bill Checker";
const PAGE_DESC =
  "Learn how CheckBills.net helps Pakistanis view official duplicate electricity bills via PITC, which DISCOs we cover, and how we combine free tools with independent consumer education.";

export const metadata: Metadata = {
  title: PAGE_TITLE,
  description: PAGE_DESC,
  other: { publisher: "CheckBills.net" },
  alternates: { canonical: `${getSiteUrl()}/about` },
  ...publicIndexOgTwitter("/about", PAGE_TITLE, PAGE_DESC, "website"),
};

const FAQ_LD = SITE_WIDE_FAQ_ITEMS.map((x) => ({
  question: x.question,
  answer: x.answer,
}));

export default function AboutPage() {
  return (
    <>
      {/*
        AboutPageJsonLd already emits an AboutPage node (equivalent to WebPage) with its own
        breadcrumb at the same `#webpage` @id — PageSeoBlocks would duplicate/conflict with
        it, so only the FAQ block is added here.
      */}
      <AboutPageJsonLd />
      <FaqJsonLd faqs={FAQ_LD} />
      <article className="about-page">
        <header className="about-page__hero">
          <p className="eyebrow">Independent · Consumer-first</p>
          <h1 className="about-page__title">About CheckBills.net</h1>
          <p className="about-page__lead">
            CheckBills.net is a free, mobile-friendly way to open your official duplicate electricity bill
            through the same centralized flow used across Pakistan&apos;s major distribution companies
            (DISCOs). We focus on speed, clarity, and honest boundaries: we show what the official portal
            returns—we do not replace your DISCO or change anything on your account.
          </p>
        </header>


        <section className="about-page__section" aria-labelledby="mission-heading">
          <h2 id="mission-heading" className="about-page__h2">
            Our mission
          </h2>
          <p className="about-page__p">
            Millions of households and businesses still hunt for reference numbers, wait for paper bills,
            or struggle with slow portals on tight due dates. Our mission is to reduce that friction: one
            clean entry point, clear instructions, and quick access to the{" "}
            <strong>authentic duplicate bill</strong> you need for banking, rent, and household planning—
            without forcing sign-ups or paid tiers.
          </p>
          <p className="about-page__p">
            Alongside the checker, we publish <Link href="/blog">guides</Link>, a{" "}
            <Link href="/tools/electricity-bill-calculator">units-to-PKR calculator</Link> (illustrative),
            and <Link href="/resources">resource pages</Link> that explain how WAPDA, DISCOs, NEPRA, and
            PITC fit together—so consumers can read a bill with confidence, not guesswork.
          </p>
        </section>

        <section className="about-page__section" aria-labelledby="values-heading">
          <h2 id="values-heading" className="about-page__h2">
            How we work
          </h2>
          <div className="about-page__grid">
            <div className="about-page__value">
              <h3>Transparency</h3>
              <p>
                We label what comes from PITC versus what is educational content. When something is an
                estimate—like slab-style calculator outputs—we say so up front.
              </p>
            </div>
            <div className="about-page__value">
              <h3>Independence</h3>
              <p>
                CheckBills.net is not a DISCO, not WAPDA, and not a government agency. We do not endorse
                tariffs or arbitrate disputes; we help you reach official data faster.
              </p>
            </div>
            <div className="about-page__value">
              <h3>Privacy-minded UX</h3>
              <p>
                No accounts are required to check a bill. Treat your reference number like a sensitive
                identifier—our <Link href="/privacy">privacy policy</Link> explains how we think about
                that responsibility.
              </p>
            </div>
          </div>
        </section>

        <section className="about-page__section" aria-labelledby="what-heading">
          <h2 id="what-heading" className="about-page__h2">
            What we do — and what we don&apos;t
          </h2>
          <p className="about-page__p">
            <strong>We do</strong> route your reference number through the official bill presentation flow
            so you can view, print, or save a duplicate bill on modern phones and desktops.{" "}
            <strong>We don&apos;t</strong>{" "}
            alter line items, guarantee payment clearance, or act as a
            substitute for your DISCO&apos;s helpline when power is out, the meter is wrong, or a bill
            dispute needs a formal trail.
          </p>
          <p className="about-page__p">
            For those situations, use the contacts printed on your bill and the educational pages we link
            from <Link href="/help/electricity-problems-solutions">Problems &amp; solutions</Link> and{" "}
            <Link href="/resources/electricity-customer-care">Customer care &amp; complaints</Link>.
          </p>
        </section>


        <section className="about-page__section" aria-labelledby="coverage-heading">
          <h2 id="coverage-heading" className="about-page__h2">
            Coverage across Pakistan
          </h2>
          <p className="about-page__p">
            The site supports lookups aligned with Pakistan&apos;s major{" "}
            <strong>11 distribution companies</strong>{" "}
            on the centralized bill system consumers know as
            the PITC duplicate flow. That includes consumers who still say &quot;WAPDA bill&quot; in everyday
            language—while technically their retailer is their DISCO.
          </p>
          <ul className="about-page__list">
            <li>
              <strong>MEPCO</strong> — Multan Electric Power Company (South Punjab)
            </li>
            <li>
              <strong>LESCO</strong> — Lahore Electric Supply Company
            </li>
            <li>
              <strong>FESCO</strong> — Faisalabad Electric Supply Company
            </li>
            <li>
              <strong>IESCO</strong> — Islamabad Electric Supply Company
            </li>
            <li>
              <strong>GEPCO</strong> — Gujranwala Electric Power Company
            </li>
            <li>
              <strong>PESCO</strong> — Peshawar Electric Supply Company
            </li>
            <li>
              <strong>HESCO</strong> — Hyderabad Electric Supply Company
            </li>
            <li>
              <strong>SEPCO</strong> — Sukkur Electric Power Company
            </li>
            <li>
              <strong>QESCO</strong> — Quetta Electric Supply Company
            </li>
            <li>
              <strong>TESCO</strong> — Tribal Electric Supply Company
            </li>
            <li>
              <strong>HAZECO</strong> — Hazara Electric Supply Company
            </li>
          </ul>
          <p className="about-page__p">
            Karachi&apos;s KE (K-Electric) operates on a different customer journey; our guides sometimes
            mention regional context, but the checker is built around the nationwide DISCO list above.
          </p>
        </section>

        <section className="about-page__section" aria-labelledby="editorial-heading">
          <h2 id="editorial-heading" className="about-page__h2">
            Editorial &amp; tools
          </h2>
          <p className="about-page__p">
            Our <Link href="/blog">blog</Link> covers FPA, slab rates, peak hours, JazzCash and Easypaisa
            payment patterns, and how to read taxes on a printed bill. The{" "}
            <Link href="/resources">resources hub</Link> links sector primers, customer-care expectations,
            and the calculator—each page is written to complement—not replace—official notices from NEPRA
            and your DISCO.
          </p>
        </section>


        <div className="about-page__note" role="note">
          <strong>Important:</strong>{" "}
          CheckBills.net is an independent service. It is not officially
          affiliated with any single DISCO, WAPDA, NEPRA, PITC, or the Government of Pakistan. For
          authoritative decisions on tariffs, outages, metering, and account adjustments, rely on your
          DISCO&apos;s official channels.
        </div>

        <div className="about-page__cta">
          <p>
            Questions about the website? Email{" "}
            <a href="mailto:info@checkbills.net">info@checkbills.net</a> or use our{" "}
            <Link href="/contact">contact page</Link>.
          </p>
          <Link href="/#bill-search" className="btn btn-primary">
            Check your bill
          </Link>
        </div>

        <p className="about-page__links">
          <Link href="/contact">Contact</Link>
          {" · "}
          <Link href="/privacy">Privacy policy</Link>
          {" · "}
          <Link href="/disclaimer">Disclaimer</Link>
          {" · "}
          <Link href="/terms">Terms</Link>
        </p>
      </article>
      <SiteWideFaqSection />
    </>
  );
}
