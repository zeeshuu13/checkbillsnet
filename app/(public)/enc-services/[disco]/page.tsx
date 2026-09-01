import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { getSiteUrl } from "@/lib/seo/siteUrl";
import { buildAlternates } from "@/lib/seo/hreflang";
import { ENC_COMPANIES, getEncCompanyById, encHubLede } from "@/lib/data/encServices";
import { DISCOS } from "@/lib/data/discos";
import { FaqJsonLd } from "@/components/seo/FaqJsonLd";
import { EncServiceJsonLd } from "@/components/enc/EncServiceJsonLd";
import { BreadcrumbJsonLd } from "@/components/seo/BreadcrumbJsonLd";
import { ogImages } from "@/lib/seo/ogTwitter";

export async function generateStaticParams() {
  return ENC_COMPANIES.map((c) => ({ disco: c.id }));
}

export const dynamicParams = false;

type Props = { params: Promise<{ disco: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { disco } = await params;
  const company = getEncCompanyById(disco);
  if (!company) return {};

  const year = new Date().getFullYear();
  const title = `${company.acronym} ENC Portal ${year}`;
  const desc = `Apply for a ${company.acronym} new electricity connection online free, track your application, or pay your demand notice — official ENC portal.`;

  return {
    title,
    description: desc,
    alternates: buildAlternates({ englishPath: `/enc-services/${disco}` }),
    openGraph: {
      images: ogImages(),
      title,
      description: desc,
      url: `${getSiteUrl()}/enc-services/${disco}`,
      locale: "en_PK",
      type: "website",
    },
    robots: { index: true, follow: true },
  };
}

const REQUIRED_DOCS = [
  "Property Document Copy",
  "Attested CNIC Copy of Applicant",
  "Attested CNIC Copy of Witness",
  "Neighbour Electricity Bill Copy",
  "Wiring Contractor's Test Report",
];

export default async function EncCompanyHubPage({ params }: Props) {
  const { disco } = await params;
  const company = getEncCompanyById(disco);
  if (!company) notFound();

  const discoInfo = DISCOS.find((d) => d.id === disco);

  const services = [
    {
      href: `/${disco}-track-application`,
      icon: "🔍",
      title: "Track Application",
      desc: `Track your ${company.acronym} connection application status using your Tracking ID or CNIC.`,
      badge: company.supportsEncTrack ? null : "Separate Portal",
    },
    {
      href: `/${disco}-new-connection`,
      icon: "⚡",
      title: "Apply — New Connection",
      desc: `Submit a new ${company.acronym} electricity connection application online.`,
      badge: company.supportsEncNewConn ? null : "Separate Portal",
    },
    {
      href: `/${disco}-change-application`,
      icon: "🔄",
      title: "Change of Name / Tariff / Load",
      desc: `Apply for a change of name, tariff, or load on an existing ${company.acronym} connection.`,
      badge: company.supportsEncChange ? null : "Separate Portal",
    },
    {
      href: "/enc-services/print-demand-notice",
      icon: "📄",
      title: "Print Demand Notice",
      desc: `Print your ${company.acronym} Demand Notice using your Tracking ID.`,
      badge: null,
    },
    {
      href: "/enc-services/print-form",
      icon: "🖨️",
      title: "Print Application Form",
      desc: "Download and print your submitted application form.",
      badge: null,
    },
    {
      href: "/enc-services/upload-demand-notice",
      icon: "📤",
      title: "Upload Paid Notice",
      desc: "Upload your paid Demand Notice bank receipt to proceed.",
      badge: null,
    },
    ...(disco === "lesco"
      ? [
          {
            href: "/enc-services/pay-demand-notice",
            icon: "💳",
            title: "Pay Demand Notice",
            desc: "Pay your LESCO Demand Notice online (LESCO only).",
            badge: null,
          },
        ]
      : []),
  ];

  const faqs = [
    {
      question: `Which ${company.acronym} service do I need — new connection, tracking, or a demand notice tool?`,
      answer: company.supportsEncNewConn
        ? `Use the service cards above: 'Apply — New Connection' for a fresh meter, 'Track Application' if you already have a Tracking ID or CNIC, and the demand notice tools once you've received your DN. Most first-time visitors start with 'Apply — New Connection'.`
        : `${company.portalNote ?? `Visit ${company.alternatePortal} to apply for a new ${company.acronym} connection.`}`,
    },
    {
      question: `Do I need a Tracking ID or is CNIC enough to check my ${company.acronym} status here?`,
      answer: company.supportsEncTrack
        ? `Either works. The '${company.acronym} Track Application' card above accepts your 11-digit Tracking ID or your 13-digit CNIC (no dashes) — CNIC is useful if you've misplaced the Tracking ID SMS, since it pulls up every application filed under that identity number.`
        : `${company.portalNote ?? `Visit ${company.alternatePortal} to track your ${company.acronym} application.`}`,
    },
    {
      question: `What's the minimum paperwork to start a ${company.acronym} application from this page?`,
      answer: `Before opening any of the cards above, have these five ready: (1) Property Document Copy, (2) Attested CNIC Copy of Applicant, (3) Attested CNIC Copy of Witness, (4) Neighbour Electricity Bill Copy, (5) Wiring Contractor's Test Report — all attested copies, not self-signed ones.`,
    },
    {
      question: `I got a ${company.acronym} Demand Notice — which tool on this page do I use next?`,
      answer: `Use 'Print Demand Notice' to get a clean printable copy, pay it at any listed bank, then use 'Upload Paid Notice' to submit the bank receipt. Uploading the receipt (rather than waiting for the bank to report it) is what actually moves your application to the next stage.`,
    },
    {
      question: `Who do I call if a service on this ${company.acronym} hub page isn't working as expected?`,
      answer: company.helpline
        ? `Call ${company.acronym} customer care at ${company.helpline} — quote your Tracking ID if you have one. For portal or tool-specific issues on CheckBills.net itself, the individual service pages linked above have more detailed troubleshooting.`
        : `Contact ${company.acronym} customer support through their official website for helpline numbers.`,
    },
  ];

  return (
    <>
      {/* Breadcrumb */}
      <nav
        aria-label="Breadcrumb"
        style={{
          padding: ".75rem 1.5rem",
          background: "var(--bg-alt)",
          borderBottom: "1px solid var(--border-2)",
          fontSize: ".82rem",
          color: "var(--text-3)",
          display: "flex",
          gap: ".5rem",
          flexWrap: "wrap",
          alignItems: "center",
        }}
      >
        <Link href="/" style={{ color: "var(--accent)" }}>Home</Link>
        <span>›</span>
        <Link href="/enc-services" style={{ color: "var(--accent)" }}>
          ENC Services
        </Link>
        <span>›</span>
        <span>{company.acronym}</span>
      </nav>

      <div style={{ maxWidth: 920, margin: "0 auto", padding: "2rem 1.5rem 4rem" }}>
        <span className="eyebrow">ENC Portal</span>
        <h1 className="section-title"><span aria-hidden="true">⚡</span>{" "}{company.acronym} ENC Services</h1>
        <p className="section-deck">{encHubLede(company)}</p>

        {/* Alternate portal notice */}
        {company.portalNote && (
          <div
            className="enc-info-box"
            style={{ marginBottom: "1.75rem" }}
          >
            <strong><span aria-hidden="true">ℹ️</span>{" "}Note for {company.acronym} Customers</strong>
            <p style={{ margin: ".4rem 0 .5rem", color: "var(--text-2)", fontSize: ".9rem", lineHeight: 1.65 }}>
              {company.portalNote}
            </p>
            {company.alternatePortal && (
              <a
                href={company.alternatePortal}
                target="_blank"
                rel="noopener noreferrer"
                style={{ color: "var(--accent)", fontWeight: 600, fontSize: ".88rem" }}
              >
                {company.alternatePortal} →
              </a>
            )}
          </div>
        )}

        {/* Service Cards */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))",
            gap: "1rem",
            marginBottom: "2.5rem",
          }}
        >
          {services.map((svc) => (
            <Link
              key={svc.href + svc.title}
              href={svc.href}
              style={{
                background: "var(--surface)",
                border: "1.5px solid var(--border)",
                borderRadius: "var(--r-md)",
                padding: "1.25rem",
                textDecoration: "none",
                display: "flex",
                flexDirection: "column",
                gap: ".4rem",
                boxShadow: "var(--sh-xs)",
                position: "relative",
              }}
            >
              {svc.badge && (
                <span
                  style={{
                    position: "absolute",
                    top: ".6rem",
                    right: ".75rem",
                    background: "#fef3c7",
                    color: "#92400e",
                    fontSize: ".7rem",
                    fontWeight: 700,
                    padding: ".15rem .45rem",
                    borderRadius: "999px",
                    border: "1px solid #f59e0b",
                  }}
                >
                  {svc.badge}
                </span>
              )}
              <span aria-hidden="true" style={{ fontSize: "1.75rem", lineHeight: 1 }}>{svc.icon}</span>
              <h2
                style={{
                  fontFamily: "var(--font-head)",
                  fontWeight: 700,
                  color: "var(--ink)",
                  fontSize: "1rem",
                  margin: 0,
                }}
              >
                {svc.title}
              </h2>
              <p
                style={{
                  fontSize: ".86rem",
                  color: "var(--text-2)",
                  margin: 0,
                  lineHeight: 1.5,
                }}
              >
                {svc.desc}
              </p>
            </Link>
          ))}
        </div>


        {/* Company Info */}
        {discoInfo && (
          <div
            style={{
              background: "var(--bg-alt)",
              borderRadius: "var(--r-md)",
              padding: "1.25rem 1.5rem",
              marginBottom: "2rem",
              border: "1px solid var(--border)",
            }}
          >
            <h2
              style={{
                fontFamily: "var(--font-head)",
                fontWeight: 700,
                color: "var(--ink)",
                fontSize: "1.05rem",
                margin: "0 0 .75rem",
              }}
            >
              About {company.name}
            </h2>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fill, minmax(220px,1fr))",
                gap: ".75rem",
                fontSize: ".88rem",
                color: "var(--text-2)",
              }}
            >
              <div>
                <strong style={{ color: "var(--text)" }}>Service Areas</strong>
                <p style={{ margin: ".25rem 0 0", lineHeight: 1.6 }}>
                  {discoInfo.regions.join(", ")}
                </p>
              </div>
              {company.helpline && (
                <div>
                  <strong style={{ color: "var(--text)" }}>Customer Helpline</strong>
                  <p style={{ margin: ".25rem 0 0" }}>{company.helpline}</p>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Required Documents */}
        {company.supportsEncNewConn && (
          <>
            <h2
              style={{
                fontFamily: "var(--font-head)",
                fontWeight: 700,
                color: "var(--ink)",
                fontSize: "1.1rem",
                margin: "2rem 0 .75rem",
              }}
            >
              Documents Required for New Connection
            </h2>
            <ul style={{ listStyle: "none", margin: "0 0 2rem", padding: 0, display: "flex", flexDirection: "column", gap: ".45rem" }}>
              {REQUIRED_DOCS.map((d) => (
                <li
                  key={d}
                  style={{
                    background: "var(--bg-alt)",
                    borderRadius: "var(--r-sm)",
                    padding: ".55rem 1rem",
                    fontSize: ".9rem",
                    color: "var(--text)",
                    display: "flex",
                    gap: ".5rem",
                    alignItems: "center",
                  }}
                >
                  <span style={{ color: "var(--accent)" }}>✓</span>
                  {d}
                </li>
              ))}
            </ul>
          </>
        )}


        {/* FAQ */}
        <h2
          style={{
            fontFamily: "var(--font-head)",
            fontWeight: 700,
            color: "var(--ink)",
            fontSize: "1.15rem",
            margin: "2rem 0 1rem",
          }}
        >
          Frequently Asked Questions
        </h2>
        <div style={{ display: "flex", flexDirection: "column", gap: ".75rem" }}>
          {faqs.map((faq) => (
            <details
              key={faq.question}
              style={{
                background: "var(--bg-alt)",
                borderRadius: "var(--r-sm)",
                border: "1px solid var(--border)",
              }}
            >
              <summary
                style={{
                  padding: ".75rem 1rem",
                  fontWeight: 600,
                  cursor: "pointer",
                  color: "var(--ink)",
                  fontSize: ".9rem",
                  lineHeight: 1.5,
                }}
              >
                {faq.question}
              </summary>
              <p
                style={{
                  padding: ".75rem 1rem",
                  margin: 0,
                  color: "var(--text-2)",
                  fontSize: ".88rem",
                  lineHeight: 1.65,
                  borderTop: "1px solid var(--border)",
                }}
              >
                {faq.answer}
              </p>
            </details>
          ))}
        </div>


        {/* Footer links */}
        <div
          style={{
            marginTop: "2.5rem",
            paddingTop: "1.5rem",
            borderTop: "1px solid var(--border)",
            fontSize: ".85rem",
            display: "flex",
            gap: "1rem",
            flexWrap: "wrap",
          }}
        >
          <Link href="/enc-services" style={{ color: "var(--accent)" }}>
            ← All ENC Services
          </Link>
          <Link href={`/${disco}-bill-check`} style={{ color: "var(--accent)" }}>
            Check {company.acronym} Bill
          </Link>
          <Link href="/ur/enc-services" style={{ color: "var(--accent)" }}>
            اردو میں دیکھیں
          </Link>
        </div>
      </div>

      <EncServiceJsonLd
        name={`${company.acronym} ENC Services — CheckBills.net`}
        description={`Apply for ${company.acronym} new electricity connection, track ${company.acronym} application, print demand notice via ENC portal.`}
        url={`${getSiteUrl()}/enc-services/${disco}`}
        serviceType="Electricity Connection Services"
        regions={company.regions}
      />
      <FaqJsonLd faqs={faqs} />
      <BreadcrumbJsonLd
        items={[
          { name: "Home", path: "/" },
          { name: "ENC Services", path: "/enc-services" },
          { name: company.acronym, path: `/enc-services/${disco}` },
        ]}
      />
    </>
  );
}
