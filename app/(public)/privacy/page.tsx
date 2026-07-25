import type { Metadata } from "next";
import Link from "next/link";
import { SiteWideFaqSection } from "@/components/layout/SiteWideFaqSection";
import { PageSeoBlocks } from "@/components/seo/PageSeoBlocks";
import { SITE_WIDE_FAQ_ITEMS } from "@/lib/content/siteWideFaq";
import { publicIndexOgTwitter } from "@/lib/seo/ogTwitter";
import { getSiteUrl } from "@/lib/seo/siteUrl";

const PAGE_TITLE = "Privacy policy";
const PAGE_DESC =
  "What data this bill lookup site processes, cookies, third parties (PITC), and your choices.";

export const metadata: Metadata = {
  title: PAGE_TITLE,
  description: PAGE_DESC,
  other: { publisher: "CheckBills.net" },
  alternates: { canonical: `${getSiteUrl()}/privacy` },
  ...publicIndexOgTwitter("/privacy", PAGE_TITLE, PAGE_DESC, "website"),
};

const FAQ_LD = SITE_WIDE_FAQ_ITEMS.map((x) => ({
  question: x.question,
  answer: x.answer,
}));

export default function PrivacyPage() {
  return (
    <>
      <PageSeoBlocks
        path="/privacy"
        name={PAGE_TITLE}
        description={PAGE_DESC}
        breadcrumb={[
          { name: "Home", path: "/" },
          { name: "Privacy policy", path: "/privacy" },
        ]}
        faq={FAQ_LD}
      />
      <article className="legal-page">
        <h1 className="legal-page__title">Privacy policy</h1>
        <p className="legal-page__muted">Last updated: July 2026</p>

        <h2 className="legal-page__h2">The short version</h2>
        <p className="legal-page__p">
          Type a reference number, get a bill. That number travels to the official PITC billing
          portal so the document can be rendered back to you, and that is the whole transaction.
          There is nothing to sign up for, and this site carries no advertising network, no tag
          manager and no analytics product — so no third party is handed your browsing behaviour.
        </p>

        <h2 className="legal-page__h2">What actually gets processed</h2>
        <ul className="legal-page__ul">
          <li>
            <strong>The reference number you type.</strong> It is passed straight through to PITC to
            retrieve that bill and rendered in your browser. It is not stored in a database here.
          </li>
          <li>
            <strong>Ordinary server logs.</strong> Any web server records things like IP address,
            user agent and requested path. Ours is no exception. How long those logs live depends on
            the hosting configuration, and they are never joined to a reference number.
          </li>
          <li>
            <strong>Reference history, if you use it.</strong> Numbers you have looked up before can
            be remembered for convenience. That list is written to your own browser's local storage
            on your device — it is never transmitted to this server. Clearing your browser data
            erases it.
          </li>
          <li>
            <strong>Notification preferences, if you turn them on.</strong> Whether you want billing
            reminders or site-change notices, and a timestamp of the last reminder shown, are kept
            in local storage on your device. No subscription endpoint is registered with any push
            service and nothing about your choice reaches this server.
          </li>
        </ul>

        <h2 className="legal-page__h2">Notifications</h2>
        <p className="legal-page__p">
          If you allow them, this site can show you two things: a reminder roughly a month after
          your last lookup, when a new bill is likely to be available, and a note when something
          here changes. Both are decided by your own browser from data already on your device.
        </p>
        <p className="legal-page__p">
          What that means in practice is that we cannot tell you the moment a specific bill is
          issued. Doing so would require us to keep your reference number on a server and check it
          against PITC on your behalf — a standing record of your utility account, which is exactly
          what the section above says we do not create. We would rather the reminder be
          approximate than hold that data. Revoking permission in your browser settings stops it
          immediately.
        </p>

        <h2 className="legal-page__h2">Who else is involved</h2>
        <p className="legal-page__p">
          One party: PITC. Bill documents and their images come from <code>bill.pitc.com.pk</code>{" "}
          and related hosts run by PITC and the DISCOs, so your request necessarily reaches them.
          Their handling of that request is governed by their own policy, not ours.
        </p>

        <h2 className="legal-page__h2">Advertising, analytics and cookies</h2>
        <p className="legal-page__p">
          None of the three. This site does not run an advertising network, does not embed an
          analytics or tag-management script, and sets no tracking cookies of its own. Web fonts are
          served from this domain rather than a font CDN, so loading a page does not reveal your IP
          address to a font provider either. If that ever changes, this section changes with it and
          the date above moves.
        </p>

        <h2 className="legal-page__h2">Children</h2>
        <p className="legal-page__p">
          The service exists for adults administering a utility account. It is not aimed at
          children and we do not knowingly collect anything from them.
        </p>

        <h2 className="legal-page__h2">Revisions</h2>
        <p className="legal-page__p">
          When the site gains or loses a feature that touches data handling, this page is updated
          and the “Last updated” line above reflects it.
        </p>

        <p className="legal-page__p">
          <Link href="/contact">Contact</Link>
          {" · "}
          <Link href="/terms">Terms</Link>
          {" · "}
          <Link href="/#bill-search">Check bill</Link>
          {" · "}
          <Link href="/">Home</Link>
        </p>
      </article>
      <SiteWideFaqSection />
    </>
  );
}
