import type { Metadata } from "next";
import Link from "next/link";
import { BillCheckInterlinkBand } from "@/components/interlink/BillCheckInterlinkBand";
import { PageSeoBlocks } from "@/components/seo/PageSeoBlocks";
import { DISCOS } from "@/lib/data/discos";
import { DISCO_OFFICES } from "@/lib/content/officesContent";
import { buildAlternates } from "@/lib/seo/hreflang";

const PAGE_TITLE = "DISCO Offices in Pakistan — LESCO, MEPCO, IESCO, FESCO and all DISCOs";
const PAGE_DESC =
  "Head offices, operation circles, and regional offices for every Pakistani electricity distribution company (DISCO). Use the per-DISCO directories to find the right office for your area.";

export const metadata: Metadata = {
  title: PAGE_TITLE,
  description: PAGE_DESC,
  other: { publisher: "CheckBills.net" },
  alternates: buildAlternates({ englishPath: "/offices", hasUrdu: false }),
  openGraph: { title: PAGE_TITLE, description: PAGE_DESC, type: "website" },
};

export default function OfficesHubPage() {
  return (
    <>
      <PageSeoBlocks
        path="/offices"
        name={PAGE_TITLE}
        description={PAGE_DESC}
        breadcrumb={[
          { name: "Home", path: "/" },
          { name: "DISCO offices", path: "/offices" },
        ]}
      />
      <article className="legal-page">
        <nav className="breadcrumb blog-post__breadcrumb" aria-label="Breadcrumb">
          <ol className="breadcrumb__list">
            <li><Link href="/">Home</Link></li>
            <li aria-current="page">DISCO offices</li>
          </ol>
        </nav>

        <h1 className="legal-page__title">DISCO offices in Pakistan</h1>
        <p className="legal-page__p disco-lede">
          Every Pakistani electricity distribution company (DISCO) is organised into a head office, operation circles,
          and regional/sub-divisional offices. Walk-in consumer services — new connections, meter replacement, billing
          disputes, load extensions — happen at the sub-division level; escalations move up through the circle to head
          office. The directory below links to the right office for each DISCO.
        </p>

        <h2 className="legal-page__h2">Per-DISCO office directories</h2>
        <ul className="legal-page__list">
          {DISCOS.map((d) => {
            const hasOffice = DISCO_OFFICES.some((o) => o.discoId === d.id);
            if (!hasOffice) return null;
            return (
              <li key={d.id}>
                <Link href={`/offices/${d.id}`} className="seo-tool-page__link">
                  {d.acronym} offices ({d.name})
                </Link>
              </li>
            );
          })}
        </ul>


        <h2 className="legal-page__h2">What to bring to a DISCO office</h2>
        <p className="legal-page__p">
          For any in-person visit, carry your <strong>14-digit reference number</strong>, a recent paid bill, and your{" "}
          CNIC. For a new connection application, also bring the property ownership document and a copy of the seller/
          landlord's CNIC. You can print a fresh bill from our{" "}
          <Link href="/#bill-search" className="seo-tool-page__link">bill checker</Link> before you go.
        </p>

        <h2 className="legal-page__h2">When to call instead of visiting</h2>
        <p className="legal-page__p">
          Many consumer issues do not require a visit. Use <Link href="/complaints" className="seo-tool-page__link">
          DISCO complaint helplines</Link> for billing disputes, WhatsApp channels for photo uploads, and the Citizen
          Portal (PMDU) when a written tracked complaint is useful.
        </p>
      </article>
      <BillCheckInterlinkBand />
    </>
  );
}
