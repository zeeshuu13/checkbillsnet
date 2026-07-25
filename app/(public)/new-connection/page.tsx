import type { Metadata } from "next";
import Link from "next/link";
import { getSiteUrl } from "@/lib/seo/siteUrl";
import { ENC_COMPANIES } from "@/lib/data/encServices";
import { ogImages } from "@/lib/seo/ogTwitter";
import { PageSeoBlocks } from "@/components/seo/PageSeoBlocks";

const TITLE = "Apply for a New Electricity Connection";
const DESC =
  "Apply for a new electricity connection online in Pakistan — step-by-step process and required documents, all DISCOs.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESC,
  alternates: { canonical: `${getSiteUrl()}/new-connection` },
  openGraph: {
      images: ogImages(),
    title: TITLE,
    description: DESC,
    url: `${getSiteUrl()}/new-connection`,
    locale: "en_PK",
    type: "website",
  },
  robots: { index: true, follow: true },
};

export default function NewConnectionPage() {
  return (
    <>
      <PageSeoBlocks
        path="/new-connection"
        name={TITLE}
        description={DESC}
        breadcrumb={[
          { name: "Home", path: "/" },
          { name: "New connection", path: "/new-connection" },
        ]}
      />
      <div style={{ padding: ".75rem 1.5rem", background: "var(--bg-alt)", borderBottom: "1px solid var(--border-2)", fontSize: ".82rem", color: "var(--text-3)" }}>
        <Link href="/" style={{ color: "var(--accent)" }}>Home</Link>
        <span style={{ margin: "0 .4rem" }}>›</span>
        <span>New Connection</span>
      </div>

      <div style={{ maxWidth: 820, margin: "0 auto", padding: "2.5rem 1.5rem 4rem" }}>
        <span className="eyebrow">Electricity New Connection — Pakistan</span>
        <h1 className="section-title"><span aria-hidden="true">⚡</span>{" "}Apply for New Electricity Connection Online</h1>
        <p className="section-deck" style={{ marginBottom: "2.5rem" }}>
          Apply for a new electricity meter connection from your local DISCO (distribution company) in Pakistan.
          Select your electricity company below for a complete guide with step-by-step process, required documents,
          fee information, and a direct link to the official application portal.
        </p>

        {/* Company grid */}
        <h2 style={{ fontFamily: "var(--font-head)", fontSize: "1.2rem", fontWeight: 700, color: "var(--ink)", margin: "0 0 1rem", borderBottom: "2px solid var(--accent)", paddingBottom: ".5rem" }}>
          Select Your Electricity Company
        </h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))", gap: "1rem", marginBottom: "2.5rem" }}>
          {ENC_COMPANIES.map((c) => (
            <Link
              key={c.id}
              href={`/${c.id}-new-connection`}
              style={{ display: "block", padding: "1rem 1.25rem", background: "var(--bg-alt)", borderRadius: "var(--r-sm)", border: "1px solid var(--border)", color: "inherit", textDecoration: "none", transition: "border-color .2s" }}
            >
              <p style={{ fontWeight: 700, color: "var(--ink)", margin: "0 0 .25rem", fontSize: ".95rem" }}><span aria-hidden="true">⚡</span>{" "}{c.acronym} New Connection</p>
              <p style={{ fontSize: ".8rem", color: "var(--text-3)", margin: "0 0 .5rem" }}>{c.regions.slice(0, 2).join(", ")}</p>
              <span style={{ fontSize: ".8rem", color: "var(--accent)", fontWeight: 600 }}>View Guide & Apply →</span>
            </Link>
          ))}
        </div>

        {/* General info */}
        <h2 style={{ fontFamily: "var(--font-head)", fontSize: "1.2rem", fontWeight: 700, color: "var(--ink)", margin: "0 0 1rem", borderBottom: "2px solid var(--accent)", paddingBottom: ".5rem" }}>
          How to Get a New Electricity Connection in Pakistan
        </h2>
        <p style={{ color: "var(--text-2)", lineHeight: 1.8, marginBottom: "1rem" }}>
          Getting a new electricity connection in Pakistan involves applying through your local electricity distribution
          company (DISCO). Pakistan has 11 major DISCOs — each serving a specific geographic region — including LESCO,
          GEPCO, FESCO, IESCO, MEPCO, PESCO, HAZECO, HESCO, SEPCO, QESCO, and TESCO.
        </p>
        <p style={{ color: "var(--text-2)", lineHeight: 1.8, marginBottom: "1rem" }}>
          Most DISCOs now offer an online application system, allowing you to submit your new connection request from
          the comfort of your home. The official application portal accepts applications for domestic, commercial,
          agricultural, and industrial connections. After submission, the DISCO assigns your application a Tracking ID
          and schedules a technical survey to assess the cost of connecting your premises to the electricity network.
        </p>

        <h2 style={{ fontFamily: "var(--font-head)", fontSize: "1.2rem", fontWeight: 700, color: "var(--ink)", margin: "2rem 0 1rem", borderBottom: "2px solid var(--accent)", paddingBottom: ".5rem" }}>
          General Documents Required
        </h2>
        <ul style={{ paddingLeft: "1.5rem", color: "var(--text-2)", lineHeight: 2 }}>
          <li>Property document copy (registry, sale deed, or allotment letter)</li>
          <li>Attested CNIC copy of the applicant</li>
          <li>Attested CNIC copy of a witness</li>
          <li>Copy of a neighbouring property&apos;s latest electricity bill</li>
          <li>Wiring Contractor&apos;s Test Report (from a licensed contractor)</li>
        </ul>
      </div>
    </>
  );
}
