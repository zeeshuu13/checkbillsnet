import type { Metadata } from "next";
import Link from "next/link";
import { getSiteUrl } from "@/lib/seo/siteUrl";
import TrackApplicationClient from "@/components/enc/TrackApplicationClient";
import { ENC_COMPANIES } from "@/lib/data/encServices";
import { ogImages } from "@/lib/seo/ogTwitter";
import { PageSeoBlocks } from "@/components/seo/PageSeoBlocks";

const TITLE = "Track Your Connection Application";
const DESC =
  "Track your electricity connection or change application status online by Tracking ID or CNIC — all Pakistan DISCOs.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESC,
  alternates: { canonical: `${getSiteUrl()}/track-application` },
  openGraph: {
      images: ogImages(),
    title: TITLE,
    description: DESC,
    url: `${getSiteUrl()}/track-application`,
    locale: "en_PK",
    type: "website",
  },
  robots: { index: true, follow: true },
};

export default function TrackApplicationPage() {
  return (
    <>
      <PageSeoBlocks
        path="/track-application"
        name={TITLE}
        description={DESC}
        breadcrumb={[
          { name: "Home", path: "/" },
          { name: "Track application", path: "/track-application" },
        ]}
      />
      <div style={{ padding: ".75rem 1.5rem", background: "var(--bg-alt)", borderBottom: "1px solid var(--border-2)", fontSize: ".82rem", color: "var(--text-3)" }}>
        <Link href="/" style={{ color: "var(--accent)" }}>Home</Link>
        <span style={{ margin: "0 .4rem" }}>›</span>
        <span>Track Application</span>
      </div>

      <TrackApplicationClient
        pageTitle="🔍 Track Electricity Connection Application"
        pageDesc="Check the real-time status of your new electricity connection or change application. Enter your Tracking ID or CNIC to see live status updates."
      />

      <div style={{ maxWidth: 820, margin: "0 auto", padding: "0 1.5rem 4rem" }}>
        <h2 style={{ fontFamily: "var(--font-head)", fontSize: "1.25rem", fontWeight: 700, color: "var(--ink)", margin: "2rem 0 1rem", borderBottom: "2px solid var(--accent)", paddingBottom: ".5rem" }}>
          Track Application by Electricity Company
        </h2>
        <p style={{ color: "var(--text-2)", lineHeight: 1.8, marginBottom: "1rem" }}>
          Select your electricity distribution company below to go to a dedicated tracking page that is pre-configured for your company.
          This makes it faster and easier to track your application without manually selecting your company each time.
        </p>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(180px, 1fr))", gap: ".75rem" }}>
          {ENC_COMPANIES.filter((c) => c.supportsEncTrack).map((c) => (
            <Link
              key={c.id}
              href={`/${c.id}-track-application`}
              style={{ display: "block", padding: ".75rem 1rem", background: "var(--bg-alt)", borderRadius: "var(--r-sm)", border: "1px solid var(--border)", color: "var(--accent)", fontWeight: 600, fontSize: ".9rem", textDecoration: "none" }}
            >
              🔍 {c.acronym} Tracking
              <span style={{ display: "block", fontSize: ".78rem", color: "var(--text-3)", fontWeight: 400 }}>{c.regions[0]}</span>
            </Link>
          ))}
        </div>
      </div>
    </>
  );
}
