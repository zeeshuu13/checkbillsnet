import type { Metadata } from "next";
import Link from "next/link";
import { ContactMailtoForm } from "@/components/contact/ContactMailtoForm";
import { SiteWideFaqSection } from "@/components/layout/SiteWideFaqSection";
import { FaqJsonLd } from "@/components/seo/FaqJsonLd";
import { ContactPageJsonLd } from "@/components/seo/ContactPageJsonLd";
import { SITE_WIDE_FAQ_ITEMS } from "@/lib/content/siteWideFaq";
import { publicIndexOgTwitter } from "@/lib/seo/ogTwitter";
import { getSiteUrl } from "@/lib/seo/siteUrl";

const PAGE_TITLE = "Contact Us";
const PAGE_DESC =
  "Contact CheckBills.net for website feedback, media, or general questions at info@checkbills.net. For outages, metering, and billing disputes, contact your DISCO using the helpline on your bill.";

export const metadata: Metadata = {
  title: PAGE_TITLE,
  description: PAGE_DESC,
  other: { publisher: "CheckBills.net" },
  alternates: { canonical: `${getSiteUrl()}/contact` },
  ...publicIndexOgTwitter("/contact", PAGE_TITLE, PAGE_DESC, "website"),
};

const FAQ_LD = SITE_WIDE_FAQ_ITEMS.map((x) => ({
  question: x.question,
  answer: x.answer,
}));

const INFO_EMAIL = "info@checkbills.net";
const MAILTO_INFO = `mailto:${INFO_EMAIL}?subject=${encodeURIComponent("CheckBills.net — inquiry")}`;

export default function ContactPage() {
  return (
    <>
      {/*
        ContactPageJsonLd already emits a ContactPage node (equivalent to WebPage) with its own
        breadcrumb at the same `#webpage` @id — PageSeoBlocks would duplicate/conflict with
        it, so only the FAQ block is added here.
      */}
      <ContactPageJsonLd />
      <FaqJsonLd faqs={FAQ_LD} />
      <div className="contact-page">
        <header className="contact-page__hero">
          <nav className="breadcrumb blog-post__breadcrumb contact-page__breadcrumb" aria-label="Breadcrumb">
            <ol className="breadcrumb__list">
              <li>
                <Link href="/">Home</Link>
              </li>
              <li aria-current="page">Contact</li>
            </ol>
          </nav>
          <p className="contact-page__eyebrow">We are here to help</p>
          <h1 className="contact-page__title">Contact CheckBills.net</h1>
          <p className="contact-page__lead">
            Reach our team for questions about this website, product feedback, media enquiries, or
            partnership ideas. We read genuine messages and aim to reply within a few business days.
          </p>
        </header>

        <div className="contact-page__layout">
          <aside className="contact-page__aside" aria-labelledby="disco-contact-heading">
            <div className="contact-card contact-card--warn">
              <h2 id="disco-contact-heading" className="contact-card__title">
                Bill, meter &amp; outage issues
              </h2>
              <p className="contact-card__text">
                <strong>CheckBills.net does not operate your electricity account.</strong> We cannot change
                readings, restore power, adjust amounts, or open formal complaints with your DISCO. For
                metering faults, wrong readings, new connections, prolonged outages, or billing disputes,
                use the <strong>helpline numbers and official channels printed on your physical bill</strong>{" "}
                or your distribution company&apos;s website.
              </p>
              <p className="contact-card__text contact-card__text--last">
                Need context first? See our{" "}
                <Link href="/resources/electricity-customer-care">customer care &amp; complaints</Link> guide
                and <Link href="/help/electricity-problems-solutions">problems &amp; solutions</Link> hub.
              </p>
            </div>

            <div className="contact-card contact-card--email">
              <h2 className="contact-card__title">Email us directly</h2>
              <p className="contact-card__label">General &amp; business inquiries</p>
              <a className="contact-card__email" href={MAILTO_INFO}>
                {INFO_EMAIL}
              </a>
              <p className="contact-card__fine">
                Use a clear subject line (for example &quot;Feedback&quot;, &quot;Media&quot;, or &quot;Partnership&quot;). Include
                your name and a short description so we can respond efficiently.
              </p>
            </div>
          </aside>

          <div className="contact-page__main">
            <section className="contact-page__intro" aria-labelledby="intro-heading">
              <h2 id="intro-heading" className="contact-page__h2">
                What we can help with
              </h2>
              <ul className="contact-page__bullets">
                <li>Questions about how CheckBills.net works and how we use the official PITC flow</li>
                <li>Feedback on the bill checker, guides, calculator, or accessibility</li>
                <li>Reporting incorrect or misleading content on our pages</li>
                <li>Media, collaboration, or partnership enquiries related to consumer education</li>
              </ul>
              <p className="contact-page__muted">
                We cannot access your account, retrieve a lost reference number from DISCO systems, or
                escalate individual bill disputes on your behalf.
              </p>
            </section>

            <ContactMailtoForm />

            <div style={{ paddingTop: "1rem", paddingBottom: "0.5rem", maxWidth: "min(720px, 100%)", margin: "0 auto" }}>
            </div>

            <footer className="contact-page__footer-links">
              <Link href="/about">About CheckBills.net</Link>
              {" · "}
              <Link href="/privacy">Privacy policy</Link>
              {" · "}
              <Link href="/#bill-search">Open bill checker</Link>
            </footer>
          </div>
        </div>
      </div>
      <SiteWideFaqSection />
    </>
  );
}
