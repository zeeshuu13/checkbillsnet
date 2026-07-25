import type { Metadata } from "next";
import Link from "next/link";
import { getSiteUrl } from "@/lib/seo/siteUrl";
import { ENC_COMPANIES } from "@/lib/data/encServices";
import { ogImages } from "@/lib/seo/ogTwitter";
import { PageSeoBlocks } from "@/components/seo/PageSeoBlocks";

const TITLE = "Change Connection Name, Tariff or Load";
const DESC =
  "Apply for change of name, tariff category, or load online for your electricity connection — all Pakistan DISCOs.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESC,
  alternates: { canonical: `${getSiteUrl()}/change-application` },
  openGraph: {
      images: ogImages(),
    title: TITLE,
    description: DESC,
    url: `${getSiteUrl()}/change-application`,
    locale: "en_PK",
    type: "website",
  },
  robots: { index: true, follow: true },
};

export default function ChangeApplicationPage() {
  return (
    <>
      <PageSeoBlocks
        path="/change-application"
        name={TITLE}
        description={DESC}
        breadcrumb={[
          { name: "Home", path: "/" },
          { name: "Change application", path: "/change-application" },
        ]}
      />
      <div style={{ padding: ".75rem 1.5rem", background: "var(--bg-alt)", borderBottom: "1px solid var(--border-2)", fontSize: ".82rem", color: "var(--text-3)" }}>
        <Link href="/" style={{ color: "var(--accent)" }}>Home</Link>
        <span style={{ margin: "0 .4rem" }}>›</span>
        <span>Change Application</span>
      </div>

      <div style={{ maxWidth: 820, margin: "0 auto", padding: "2.5rem 1.5rem 4rem" }}>
        <span className="eyebrow">Change Application — Electricity Connection</span>
        <h1 className="section-title"><span aria-hidden="true">🔄</span>{" "}Change Application — Name, Tariff &amp; Load</h1>
        <p className="section-deck" style={{ marginBottom: "2.5rem" }}>
          Apply for a change on your existing electricity meter connection in Pakistan. Whether you need to transfer
          ownership, update the tariff category, or enhance your sanctioned load — select your electricity company
          below for a complete guide with the official application link.
        </p>

        <h2 style={{ fontFamily: "var(--font-head)", fontSize: "1.2rem", fontWeight: 700, color: "var(--ink)", margin: "0 0 1rem", borderBottom: "2px solid var(--accent)", paddingBottom: ".5rem" }}>
          Select Your Electricity Company
        </h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))", gap: "1rem", marginBottom: "2.5rem" }}>
          {ENC_COMPANIES.map((c) => (
            <Link
              key={c.id}
              href={`/${c.id}-change-application`}
              style={{ display: "block", padding: "1rem 1.25rem", background: "var(--bg-alt)", borderRadius: "var(--r-sm)", border: "1px solid var(--border)", color: "inherit", textDecoration: "none" }}
            >
              <p style={{ fontWeight: 700, color: "var(--ink)", margin: "0 0 .25rem", fontSize: ".95rem" }}><span aria-hidden="true">🔄</span>{" "}{c.acronym} Change Application</p>
              <p style={{ fontSize: ".8rem", color: "var(--text-3)", margin: "0 0 .5rem" }}>{c.regions.slice(0, 2).join(", ")}</p>
              <span style={{ fontSize: ".8rem", color: "var(--accent)", fontWeight: 600 }}>View Guide & Apply →</span>
            </Link>
          ))}
        </div>

        <h2 style={{ fontFamily: "var(--font-head)", fontSize: "1.2rem", fontWeight: 700, color: "var(--ink)", margin: "0 0 1rem", borderBottom: "2px solid var(--accent)", paddingBottom: ".5rem" }}>
          Types of Change Applications
        </h2>
        {[
          { title: "Change of Name", desc: "Transfer electricity meter ownership to a new person after property sale, inheritance, or gifting. Required documents include property transfer papers and the new owner's attested CNIC." },
          { title: "Change of Tariff", desc: "Change the tariff category of an existing connection — such as converting from domestic to commercial when starting a business. Documentary proof of business activity is required." },
          { title: "Change of Load", desc: "Increase or decrease the sanctioned electricity load (in kW) on your connection. Load enhancement requires a technical survey and a wiring contractor's load assessment report." },
        ].map(({ title, desc }) => (
          <div key={title} style={{ padding: "1rem 1.25rem", background: "var(--bg-alt)", borderRadius: "var(--r-sm)", border: "1px solid var(--border)", marginBottom: "1rem", borderLeft: "3px solid var(--accent)" }}>
            <p style={{ fontWeight: 700, color: "var(--ink)", margin: "0 0 .35rem" }}>{title}</p>
            <p style={{ color: "var(--text-2)", lineHeight: 1.75, margin: 0, fontSize: ".9rem" }}>{desc}</p>
          </div>
        ))}
      </div>
    </>
  );
}
