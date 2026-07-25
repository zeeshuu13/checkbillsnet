import type { Metadata } from "next";
import Link from "next/link";
import { getSiteUrl } from "@/lib/seo/siteUrl";
import { ogImages } from "@/lib/seo/ogTwitter";
import { PageSeoBlocks } from "@/components/seo/PageSeoBlocks";

const TITLE = "ENC Portal — Apply & Track Online";
const DESC =
  "Free ENC portal access — track your application by CNIC or Tracking ID, apply for a new connection, or pay your demand notice online.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESC,
  alternates: { canonical: `${getSiteUrl()}/enc-services` },
  openGraph: {
      images: ogImages(),
    title: TITLE,
    description: DESC,
    url: `${getSiteUrl()}/enc-services`,
    locale: "en_PK",
    type: "website",
  },
  robots: { index: true, follow: true },
};

const SERVICES = [
  {
    href: "/track-application",
    icon: "🔍",
    title: "Track Application",
    en: "Check the status of your new connection or change application using your Tracking ID or CNIC.",
  },
  {
    href: "/new-connection",
    icon: "⚡",
    title: "Apply — New Connection",
    en: "Submit a new electricity connection application online for LESCO, GEPCO, PESCO, HESCO, SEPCO, QESCO, TESCO or HAZECO.",
  },
  {
    href: "/change-application",
    icon: "🔄",
    title: "Change of Name / Tariff / Load",
    en: "Apply for a change of name, tariff, or load on an existing electricity connection.",
  },
  {
    href: "/enc-services/print-form",
    icon: "🖨️",
    title: "Print Application Form",
    en: "Download and print your new connection or change application form using your Tracking ID.",
  },
  {
    href: "/enc-services/print-demand-notice",
    icon: "📄",
    title: "Print Demand Notice",
    en: "Print your Demand Notice (DN) for a new connection or change application.",
  },
  {
    href: "/enc-services/pay-demand-notice",
    icon: "💳",
    title: "Pay Demand Notice (LESCO)",
    en: "Pay Demand Notice online. Available for LESCO customers only.",
  },
  {
    href: "/enc-services/upload-demand-notice",
    icon: "📤",
    title: "Upload Paid Demand Notice",
    en: "Upload your paid Demand Notice (bank receipt) for a new connection or change application.",
  },
];

export default function EncServicesPage() {
  return (
    <div className="enc-services-page">
      <PageSeoBlocks
        path="/enc-services"
        name={TITLE}
        description={DESC}
        breadcrumb={[
          { name: "Home", path: "/" },
          { name: "ENC services", path: "/enc-services" },
        ]}
      />
      {/* Hero */}
      <section className="enc-hero">
        <div className="enc-hero__inner">
          <span className="eyebrow">Official ENC Portal Integration</span>
          <h1 className="section-title" style={{ color: "#fff" }}>
            Electricity New Connection Services
          </h1>
          <p className="section-deck" style={{ color: "rgba(255,255,255,.82)" }}>
            Access all ENC portal services directly — apply for a new connection, track
            your application status, print or pay demand notices and more.
          </p>
          <p style={{ marginTop: "1rem", color: "rgba(255,255,255,.6)", fontSize: ".82rem" }}>
            Data is fetched in real-time from the official{" "}
            <a
              href="https://enc.com.pk"
              target="_blank"
              rel="noopener noreferrer"
              style={{ color: "#7DF4F3" }}
            >
              enc.com.pk
            </a>{" "}
            portal. MEPCO customers should use the MEPCO Smart App or visit a CFC.
          </p>
        </div>
      </section>

      <div style={{ maxWidth: 1100, margin: "2rem auto 0", padding: "0 1.5rem", display: "flex", justifyContent: "center", flexDirection: "column", alignItems: "center", gap: "1rem" }}>
      </div>

      {/* Services Grid */}
      <section className="enc-services-grid-section">
        <div className="enc-services-grid">
          {SERVICES.map((s) => (
            <Link key={s.href} href={s.href} className="enc-service-card">
              <span className="enc-service-card__icon" aria-hidden="true">{s.icon}</span>
              <h2 className="enc-service-card__title">{s.title}</h2>
              <p className="enc-service-card__desc">{s.en}</p>
              <span className="enc-service-card__cta">Open →</span>
            </Link>
          ))}
        </div>
      </section>

      <div style={{ maxWidth: 1100, margin: "0 auto", padding: "0 1.5rem 2rem" }}>
      </div>

      {/* Supported DISCOs */}
      <section className="enc-discos-section">
        <h2 className="section-title" style={{ textAlign: "center" }}>
          Supported Distribution Companies
        </h2>
        <p className="section-deck" style={{ textAlign: "center", marginBottom: "1.5rem" }}>
          ENC serves customers of the following DISCOs. IESCO and FESCO customers have
          dedicated portals.
        </p>
        <div className="enc-discos-row">
          {["LESCO", "GEPCO", "PESCO", "HESCO", "SEPCO", "QESCO", "TESCO", "HAZECO"].map(
            (d) => (
              <span key={d} className="enc-disco-badge">
                {d}
              </span>
            )
          )}
        </div>
      </section>

      <style>{`
        .enc-services-page { padding-bottom: 4rem; }

        /* Hero */
        .enc-hero {
          background: var(--grad-hero);
          padding: 4rem 1.5rem 3.5rem;
          text-align: center;
        }
        .enc-hero__inner { max-width: 700px; margin: 0 auto; }

        /* Grid */
        .enc-services-grid-section { max-width: 1100px; margin: 0 auto; padding: 3rem 1.5rem 2rem; }
        .enc-services-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
          gap: 1.25rem;
        }

        /* Card */
        .enc-service-card {
          background: var(--surface);
          border: 1.5px solid var(--border);
          border-radius: var(--r-md);
          padding: 1.75rem 1.5rem;
          display: flex; flex-direction: column; gap: .5rem;
          box-shadow: var(--sh-sm);
          transition: transform var(--dur) var(--ease), box-shadow var(--dur) var(--ease), border-color var(--dur);
          text-decoration: none !important;
          color: var(--text);
        }
        .enc-service-card:hover {
          transform: translateY(-4px);
          box-shadow: var(--sh-md);
          border-color: var(--accent);
          text-decoration: none !important;
        }
        .enc-service-card__icon { font-size: 2rem; line-height: 1; }
        .enc-service-card__title {
          font-family: var(--font-head);
          font-size: 1.05rem; font-weight: 700;
          color: var(--ink); margin: 0;
        }
        .enc-service-card__desc {
          font-size: .88rem; color: var(--text-2); line-height: 1.55; margin: 0; flex: 1;
        }
        .enc-service-card__cta {
          font-size: .83rem; font-weight: 600; color: var(--accent); margin-top: .25rem;
        }

        /* DISCOs */
        .enc-discos-section { max-width: 800px; margin: 0 auto; padding: 2rem 1.5rem 3rem; }
        .enc-discos-row { display: flex; flex-wrap: wrap; gap: .6rem; justify-content: center; }
        .enc-disco-badge {
          background: var(--accent-wash);
          color: var(--accent-deep);
          border: 1px solid var(--accent);
          border-radius: var(--r-full);
          padding: .35rem 1.1rem;
          font-size: .82rem; font-weight: 700;
          letter-spacing: .04em;
        }
      `}</style>
    </div>
  );
}
