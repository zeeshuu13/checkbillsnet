import type { Metadata } from "next";
import Link from "next/link";
import { BillCheckInterlinkBand } from "@/components/interlink/BillCheckInterlinkBand";
import { PageSeoBlocks } from "@/components/seo/PageSeoBlocks";
import { DISCOS } from "@/lib/data/discos";
import { DISCO_COMPLAINTS, NEPRA_PORTAL, PMDU_PORTAL, WAPDA_PORTAL } from "@/lib/content/complaintsContent";
import { COMPLAINTS_FAQ } from "@/lib/content/complaintsFaq";
import { buildAlternates } from "@/lib/seo/hreflang";
import { ogImages } from "@/lib/seo/ogTwitter";

const COMPLAINT_HOWTO = {
  "@context": "https://schema.org",
  "@type": "HowTo",
  name: "How to file an electricity complaint in Pakistan",
  description:
    "Step-by-step guide to escalating a billing, metering, or outage complaint through your DISCO, the Citizen Portal, WAPDA, and finally NEPRA.",
  totalTime: "PT10M",
  tool: [{ "@type": "HowToTool", name: "14-digit reference number from your electricity bill" }],
  step: [
    {
      "@type": "HowToStep",
      position: 1,
      name: "Call your DISCO helpline",
      text: "Dial 118 from any mobile — Pakistan's universal electricity emergency number — or call your DISCO's specific helpline printed on your bill. Describe the issue and ask for a complaint reference number. Most billing and metering disputes are resolved at this step.",
    },
    {
      "@type": "HowToStep",
      position: 2,
      name: "Escalate to the Citizen Portal (PMDU)",
      text: "If the DISCO does not resolve your complaint within 15–30 business days, file a tracked grievance on citizenportal.gov.pk or the Pakistan Citizen Portal app. Select Electricity, choose your DISCO, and submit details. PMDU enforces an official response timeline.",
    },
    {
      "@type": "HowToStep",
      position: 3,
      name: "Contact WAPDA for generation or line issues",
      text: "For issues related to the national transmission grid or generation — rather than your local DISCO — contact WAPDA through their helpline or portal. Routine billing disputes are handled by the DISCO, not WAPDA.",
    },
    {
      "@type": "HowToStep",
      position: 4,
      name: "File a petition with NEPRA",
      text: "If all earlier steps fail, file a formal consumer petition at nepra.org.pk. NEPRA is the federal electricity regulator and can direct the DISCO to resolve the issue or penalise them for non-compliance.",
    },
  ],
};

const PAGE_TITLE = "Electricity Complaint Helplines 2026";
const PAGE_DESC =
  "File your electricity complaint the right way: DISCO helplines, WhatsApp, Citizen Portal, WAPDA and NEPRA escalation steps, one page.";

export const metadata: Metadata = {
  title: PAGE_TITLE,
  description: PAGE_DESC,
  other: { publisher: "CheckBills.net" },
  alternates: buildAlternates({ englishPath: "/complaints", hasUrdu: false }),
  openGraph: {
      images: ogImages(), title: PAGE_TITLE, description: PAGE_DESC, type: "website" },
};

export default function ComplaintsHubPage() {
  return (
    <>
      <PageSeoBlocks
        path="/complaints"
        name={PAGE_TITLE}
        description={PAGE_DESC}
        breadcrumb={[
          { name: "Home", path: "/" },
          { name: "Complaints & helplines", path: "/complaints" },
        ]}
        faq={COMPLAINTS_FAQ}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(COMPLAINT_HOWTO) }}
      />
      <article className="legal-page">
        <nav className="breadcrumb blog-post__breadcrumb" aria-label="Breadcrumb">
          <ol className="breadcrumb__list">
            <li><Link href="/">Home</Link></li>
            <li aria-current="page">Complaints &amp; helplines</li>
          </ol>
        </nav>

        <h1 className="legal-page__title">Electricity complaint helplines and portals</h1>
        <p className="legal-page__p disco-lede">
          Pakistani electricity consumers can escalate a billing, metering, or outage problem in four steps: first,
          the local <strong>DISCO</strong> complaint cell; then the <strong>Citizen Portal (PMDU)</strong> for a
          tracked grievance; then <strong>WAPDA</strong> for generation issues; and finally{" "}
          <strong>NEPRA</strong> as the regulator of last resort. Every DISCO page below lists helplines, WhatsApp
          numbers, email, and the official web portal.
        </p>

        <h2 className="legal-page__h2">Universal emergency number</h2>
        <p className="legal-page__p">
          Every DISCO answers <strong>118</strong> for electricity emergencies (outages, sparking wires, fallen
          poles). Dial 118 from any mobile in Pakistan and your call is routed to the nearest DISCO control room.
        </p>


        <h2 className="legal-page__h2">Open your DISCO complaint page</h2>
        <ul className="legal-page__list">
          {DISCOS.map((d) => {
            const c = DISCO_COMPLAINTS.find((x) => x.discoId === d.id);
            return (
              <li key={d.id}>
                <Link href={`/complaints/${d.id}`} className="seo-tool-page__link">
                  {d.acronym} ({d.name}) — complaint helpline
                </Link>
                {c?.tollFree && <>{" — "}<span>{c.tollFree}</span></>}
              </li>
            );
          })}
        </ul>

        <h2 className="legal-page__h2">National escalation channels</h2>
        <ul className="legal-page__list">
          <li>
            <a href={PMDU_PORTAL.url} target="_blank" rel="noopener" className="seo-tool-page__link">
              {PMDU_PORTAL.label}
            </a>
            {" — "}
            {PMDU_PORTAL.description}
          </li>
          <li>
            <a href={WAPDA_PORTAL.url} target="_blank" rel="noopener" className="seo-tool-page__link">
              {WAPDA_PORTAL.label}
            </a>
            {" — "}
            {WAPDA_PORTAL.description}
          </li>
          <li>
            <a href={NEPRA_PORTAL.url} target="_blank" rel="noopener" className="seo-tool-page__link">
              {NEPRA_PORTAL.label}
            </a>
            {" — "}
            {NEPRA_PORTAL.description}
          </li>
        </ul>

        <p className="legal-page__p">
          Always have your 14-digit reference number ready — find it on your{" "}
          <Link href="/#bill-search" className="seo-tool-page__link">duplicate bill</Link>. For billing disputes,
          review the <Link href="/tariff" className="seo-tool-page__link">tariff components</Link> first so you can
          point to the exact line you believe is incorrect.
        </p>

        <section id="faq" aria-labelledby="complaints-faq-title">
          <h2 id="complaints-faq-title" className="legal-page__h2">
            Electricity complaint FAQs
          </h2>
          {COMPLAINTS_FAQ.map((item) => (
            <details key={item.question} className="css-faq__item">
              <summary className="css-faq__q">{item.question}</summary>
              <p className="css-faq__a">{item.answer}</p>
            </details>
          ))}
        </section>
      </article>
      <BillCheckInterlinkBand />
    </>
  );
}
