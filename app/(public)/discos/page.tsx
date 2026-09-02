import type { Metadata } from "next";
import Link from "next/link";
import { BillCheckInterlinkBand } from "@/components/interlink/BillCheckInterlinkBand";
import { PageSeoBlocks } from "@/components/seo/PageSeoBlocks";
import { DISCOS } from "@/lib/data/discos";
import { getDiscoEntity, DISCO_REGIONS } from "@/lib/seo/topicalAuthority";
import { buildAlternates } from "@/lib/seo/hreflang";
import { ogImages } from "@/lib/seo/ogTwitter";

const PAGE_TITLE = "All 11 Pakistan DISCOs — Bills, Complaints, Connections & More";
const PAGE_DESC =
  "One directory for every Pakistani electricity distribution company — bill lookup, reference number help, complaints, offices, new connections, and tariff information for LESCO, MEPCO, FESCO, IESCO, GEPCO, PESCO, HESCO, SEPCO, QESCO, TESCO and HAZECO.";

export const metadata: Metadata = {
  title: PAGE_TITLE,
  description: PAGE_DESC,
  other: { publisher: "CheckBills.net" },
  alternates: buildAlternates({ englishPath: "/discos", hasUrdu: false }),
  openGraph: { images: ogImages(), title: PAGE_TITLE, description: PAGE_DESC, type: "website" },
};

export default function DiscosIndexPage() {
  return (
    <>
      <PageSeoBlocks
        path="/discos"
        name={PAGE_TITLE}
        description={PAGE_DESC}
        breadcrumb={[
          { name: "Home", path: "/" },
          { name: "DISCOs", path: "/discos" },
        ]}
      />
      <article className="legal-page">
        <nav className="breadcrumb blog-post__breadcrumb" aria-label="Breadcrumb">
          <ol className="breadcrumb__list">
            <li><Link href="/">Home</Link></li>
            <li aria-current="page">DISCOs</li>
          </ol>
        </nav>

        <h1 className="legal-page__title">Every Pakistani DISCO, one directory each</h1>
        <p className="legal-page__p disco-lede">
          Eleven distribution companies bill electricity across Pakistan, all through the same PITC
          platform but each with its own offices, helplines, and service territory. Pick yours below
          for a single page that links to bill lookup, reference number help, complaints, new
          connections, and every other resource CheckBills.net has for that company.
        </p>

        {Object.entries(DISCO_REGIONS).map(([key, region]) => (
          <section key={key} style={{ marginBottom: "1.75rem" }}>
            <h2 className="legal-page__h2">{region.label}</h2>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))", gap: ".9rem" }}>
              {region.discoIds.map((id) => {
                const disco = DISCOS.find((d) => d.id === id);
                const entity = getDiscoEntity(id);
                if (!disco || !entity) return null;
                return (
                  <Link
                    key={id}
                    href={`/discos/${id}`}
                    style={{
                      display: "block",
                      background: "var(--surface)",
                      border: "1px solid var(--border-2)",
                      borderRadius: "var(--r-md)",
                      boxShadow: "var(--sh-xs)",
                      padding: "1rem 1.15rem",
                      textDecoration: "none",
                    }}
                  >
                    <p style={{ fontWeight: 700, color: "var(--ink)", margin: "0 0 .25rem", fontSize: "1.02rem" }}>{disco.acronym}</p>
                    <p style={{ color: "var(--text-3)", margin: "0 0 .4rem", fontSize: ".82rem" }}>{disco.name}</p>
                    <p style={{ color: "var(--text-2)", margin: 0, fontSize: ".82rem" }}>
                      Headquarters: {entity.headquarters}
                    </p>
                  </Link>
                );
              })}
            </div>
          </section>
        ))}

        <h2 className="legal-page__h2">Not on PITC</h2>
        <p className="legal-page__p">
          K-Electric (Karachi) is not part of the PITC network these 11 DISCOs share — check a K-Electric
          bill directly at ke.com.pk using your 13-digit consumer number.
        </p>
      </article>
      <BillCheckInterlinkBand />
    </>
  );
}
