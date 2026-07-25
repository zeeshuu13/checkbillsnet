import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Link from "next/link";
import { BillCheckInterlinkBand } from "@/components/interlink/BillCheckInterlinkBand";
import { PageSeoBlocks } from "@/components/seo/PageSeoBlocks";
import { DISCOS, getDiscoBySlug } from "@/lib/data/discos";
import {
  DISCO_COMPLAINTS,
  getDiscoComplaint,
  PMDU_PORTAL,
  WAPDA_PORTAL,
  NEPRA_PORTAL,
} from "@/lib/content/complaintsContent";
import { buildAlternates } from "@/lib/seo/hreflang";
import { billCheckLandingPath } from "@/lib/seo/billCheck";
import { discoComplaintsLede, regionForDiscoId } from "@/lib/seo/topicalAuthority";
import { ogImages } from "@/lib/seo/ogTwitter";

type Props = { params: Promise<{ discoId: string }> };

export function generateStaticParams() {
  return DISCO_COMPLAINTS.map((c) => ({ discoId: c.discoId }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { discoId } = await params;
  const disco = getDiscoBySlug(discoId);
  if (!disco) return { title: "Not found" };
  const title = `${disco.acronym} Complaint Helpline & Portal`;
  const desc = `Official ${disco.acronym} (${disco.name}) complaint helpline, WhatsApp, email, and web portal — plus PMDU and NEPRA escalation routes.`;
  return {
    title,
    description: desc,
    other: { publisher: "CheckBills.net" },
    alternates: buildAlternates({ englishPath: `/complaints/${disco.id}`, hasUrdu: false }),
    openGraph: {
      images: ogImages(), title, description: desc, type: "article" },
  };
}

export default async function DiscoComplaintPage({ params }: Props) {
  const { discoId } = await params;
  const disco = getDiscoBySlug(discoId);
  if (!disco) notFound();
  const c = getDiscoComplaint(disco.id);
  if (!c) notFound();

  const region = regionForDiscoId(disco.id);
  const title = `${disco.acronym} complaint helpline, email and online portal`;
  const description = `Official ${disco.acronym} (${disco.name}) complaint channels, plus escalation to PMDU, WAPDA and NEPRA.`;

  return (
    <>
      <PageSeoBlocks
        path={`/complaints/${disco.id}`}
        name={title}
        description={description}
        breadcrumb={[
          { name: "Home", path: "/" },
          { name: "Complaints & helplines", path: "/complaints" },
          { name: `${disco.acronym} complaints`, path: `/complaints/${disco.id}` },
        ]}
      />
      <article className="legal-page">
        <nav className="breadcrumb blog-post__breadcrumb" aria-label="Breadcrumb">
          <ol className="breadcrumb__list">
            <li><Link href="/">Home</Link></li>
            <li><Link href="/complaints">Complaints</Link></li>
            <li aria-current="page">{disco.acronym}</li>
          </ol>
        </nav>

        <h1 className="legal-page__title">{title}</h1>
        <p className="legal-page__p disco-lede">{discoComplaintsLede(disco.id)}</p>

        <h2 className="legal-page__h2">Direct channels</h2>
        <ul className="legal-page__list">
          <li>
            <strong>Emergency (24/7):</strong> Dial <a href="tel:118" className="seo-tool-page__link">118</a> from any Pakistani mobile.
          </li>
          {c.tollFree && (
            <li>
              <strong>Complaint helpline:</strong>{" "}
              <a href={`tel:${c.tollFree.replace(/[^\d+]/g, "")}`} className="seo-tool-page__link">{c.tollFree}</a>
            </li>
          )}
          {c.whatsApp && (
            <li>
              <strong>WhatsApp:</strong> {c.whatsApp}
            </li>
          )}
          {c.email && (
            <li>
              <strong>Email:</strong> <a href={`mailto:${c.email}`} className="seo-tool-page__link">{c.email}</a>
            </li>
          )}
          <li>
            <strong>Online complaint portal:</strong>{" "}
            <a href={c.webPortal} target="_blank" rel="noopener" className="seo-tool-page__link">{c.webPortal}</a>
          </li>
        </ul>


        <h2 className="legal-page__h2">What to have ready</h2>
        <p className="legal-page__p">
          Provide your <strong>14-digit reference number</strong> (top of any previous bill), the billing month you are
          disputing, and a short description of the problem (high bill, wrong meter reading, no supply, or faulty
          meter). A photo of the meter reading and the bill helps the complaint officer verify quickly. If you do not
          have a paper bill, get a fresh copy from our{" "}
          <Link href={billCheckLandingPath(disco.id)} className="seo-tool-page__link">{disco.acronym} bill check</Link>.
        </p>

        <h2 className="legal-page__h2">Escalation if {disco.acronym} does not respond</h2>
        <ul className="legal-page__list">
          <li>
            <a href={PMDU_PORTAL.url} target="_blank" rel="noopener" className="seo-tool-page__link">{PMDU_PORTAL.label}</a>
            {" — "}
            {PMDU_PORTAL.description}
          </li>
          <li>
            <a href={WAPDA_PORTAL.url} target="_blank" rel="noopener" className="seo-tool-page__link">{WAPDA_PORTAL.label}</a>
            {" — "}
            {WAPDA_PORTAL.description}
          </li>
          <li>
            <a href={NEPRA_PORTAL.url} target="_blank" rel="noopener" className="seo-tool-page__link">{NEPRA_PORTAL.label}</a>
            {" — "}
            {NEPRA_PORTAL.description}
          </li>
        </ul>

        {region.siblingIds.length > 0 && (
          <>
            <h2 className="legal-page__h2">Other DISCOs in {region.label}</h2>
            <ul className="legal-page__list">
              {region.siblingIds.map((id) => {
                const d = DISCOS.find((x) => x.id === id);
                if (!d) return null;
                return (
                  <li key={id}>
                    <Link href={`/complaints/${id}`} className="seo-tool-page__link">
                      {d.acronym} complaint helpline
                    </Link>
                  </li>
                );
              })}
            </ul>
          </>
        )}
      </article>
      <BillCheckInterlinkBand currentDiscoId={disco.id} />
    </>
  );
}
