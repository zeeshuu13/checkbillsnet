import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Link from "next/link";
import { BillCheckInterlinkBand } from "@/components/interlink/BillCheckInterlinkBand";
import { PageSeoBlocks } from "@/components/seo/PageSeoBlocks";
import { getDiscoBySlug } from "@/lib/data/discos";
import { DISCO_OFFICES, getDiscoOffice } from "@/lib/content/officesContent";
import { buildAlternates } from "@/lib/seo/hreflang";
import { billCheckLandingPath } from "@/lib/seo/billCheck";
import { discoOfficesLede, regionForDiscoId } from "@/lib/seo/topicalAuthority";
import { ogImages } from "@/lib/seo/ogTwitter";

type Props = { params: Promise<{ discoId: string }> };

export function generateStaticParams() {
  return DISCO_OFFICES.map((o) => ({ discoId: o.discoId }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { discoId } = await params;
  const disco = getDiscoBySlug(discoId);
  if (!disco) return { title: "Not found" };
  const title = `${disco.acronym} Offices & Regional Directory`;
  const desc = `${disco.acronym} (${disco.name}) head office, operation circles, and regional offices with addresses and phone numbers.`;
  return {
    title,
    description: desc,
    other: { publisher: "CheckBills.net" },
    alternates: buildAlternates({ englishPath: `/offices/${disco.id}`, hasUrdu: false }),
    openGraph: {
      images: ogImages(), title, description: desc, type: "article" },
  };
}

export default async function DiscoOfficesPage({ params }: Props) {
  const { discoId } = await params;
  const disco = getDiscoBySlug(discoId);
  if (!disco) notFound();
  const profile = getDiscoOffice(disco.id);
  if (!profile) notFound();

  const region = regionForDiscoId(disco.id);
  const title = `${disco.acronym} offices — head office, circles and regional offices`;
  const desc = `Consumer-facing ${disco.acronym} (${disco.name}) offices across its service area.`;

  return (
    <>
      <PageSeoBlocks
        path={`/offices/${disco.id}`}
        name={title}
        description={desc}
        breadcrumb={[
          { name: "Home", path: "/" },
          { name: "DISCO offices", path: "/offices" },
          { name: `${disco.acronym} offices`, path: `/offices/${disco.id}` },
        ]}
      />
      <article className="legal-page">
        <nav className="breadcrumb blog-post__breadcrumb" aria-label="Breadcrumb">
          <ol className="breadcrumb__list">
            <li><Link href="/">Home</Link></li>
            <li><Link href="/offices">Offices</Link></li>
            <li aria-current="page">{disco.acronym}</li>
          </ol>
        </nav>

        <h1 className="legal-page__title">{title}</h1>
        <p className="legal-page__p disco-lede">{discoOfficesLede(disco.id)}</p>

        <h2 className="legal-page__h2">Head office</h2>
        <ul className="legal-page__list">
          <li>
            <strong>{profile.headOffice.name}</strong> — {profile.headOffice.address}
            {profile.headOffice.phone && (
              <>
                {" · "}
                <a href={`tel:${profile.headOffice.phone.replace(/[^\d+]/g, "")}`} className="seo-tool-page__link">
                  {profile.headOffice.phone}
                </a>
              </>
            )}
          </li>
        </ul>


        <h2 className="legal-page__h2">Operation circles and regional offices</h2>
        <ul className="legal-page__list">
          {profile.circles.map((o) => (
            <li key={o.name}>
              <strong>{o.name}</strong> <em>({o.type})</em> — {o.address}
              {o.phone && (
                <>
                  {" · "}
                  <a href={`tel:${o.phone.replace(/[^\d+]/g, "")}`} className="seo-tool-page__link">{o.phone}</a>
                </>
              )}
            </li>
          ))}
        </ul>

        <h2 className="legal-page__h2">Consumer services</h2>
        <p className="legal-page__p">{profile.consumerServicesNote}</p>
        <p className="legal-page__p">
          Before any in-person visit, print a fresh bill from our{" "}
          <Link href={billCheckLandingPath(disco.id)} className="seo-tool-page__link">{disco.acronym} bill check</Link>,
          and if your issue is purely billing, try the{" "}
          <Link href={`/complaints/${disco.id}`} className="seo-tool-page__link">{disco.acronym} complaint channels</Link>{" "}
          first.
        </p>

        {region.siblingIds.length > 0 && (
          <>
            <h2 className="legal-page__h2">Other DISCOs in {region.label}</h2>
            <ul className="legal-page__list">
              {region.siblingIds.map((id) => {
                const hasOffice = DISCO_OFFICES.some((o) => o.discoId === id);
                if (!hasOffice) return null;
                return (
                  <li key={id}>
                    <Link href={`/offices/${id}`} className="seo-tool-page__link">{id.toUpperCase()} offices</Link>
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
