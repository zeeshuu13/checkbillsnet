import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Link from "next/link";
import { BillCheckInterlinkBand } from "@/components/interlink/BillCheckInterlinkBand";
import { PageSeoBlocks } from "@/components/seo/PageSeoBlocks";
import { getDiscoBySlug } from "@/lib/data/discos";
import { allBillCheckSegments, discoIdFromBillCheckSegment, billCheckLandingPath } from "@/lib/seo/billCheck";
import { discoLoadSheddingLede } from "@/lib/seo/topicalAuthority";
import { buildAlternates } from "@/lib/seo/hreflang";
import { ogImages } from "@/lib/seo/ogTwitter";

type Props = { params: Promise<{ billCheck: string }> };

export function generateStaticParams() {
  return allBillCheckSegments().map((billCheck) => ({ billCheck }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { billCheck } = await params;
  const id = discoIdFromBillCheckSegment(billCheck);
  if (!id) return { title: "Not found" };
  const disco = getDiscoBySlug(id);
  if (!disco) return { title: "Not found" };

  const title = `${disco.acronym} Load Shedding Schedule — ${disco.regions[0]}`;
  const desc = `How ${disco.acronym} publishes its load shedding schedule, where to find timings for ${disco.regions.slice(0, 3).join(", ")} and how to report an outage.`;
  return {
    title,
    description: desc,
    other: { publisher: "CheckBills.net" },
    alternates: buildAlternates({ englishPath: `/${billCheck}/load-shedding`, hasUrdu: false }),
    openGraph: {
      images: ogImages(), title, description: desc, type: "article" },
  };
}

export default async function DiscoLoadSheddingPage({ params }: Props) {
  const { billCheck } = await params;
  const id = discoIdFromBillCheckSegment(billCheck);
  if (!id) notFound();
  const disco = getDiscoBySlug(id);
  if (!disco) notFound();

  const title = `${disco.acronym} load shedding schedule and outage reporting`;
  const desc = `Find ${disco.acronym} load shedding timings and report unplanned outages.`;

  return (
    <>
      <PageSeoBlocks
        path={`/${billCheck}/load-shedding`}
        name={title}
        description={desc}
        breadcrumb={[
          { name: "Home", path: "/" },
          { name: `${disco.acronym} bill check`, path: billCheckLandingPath(disco.id) },
          { name: "Load shedding", path: `/${billCheck}/load-shedding` },
        ]}
      />
      <article className="legal-page">
        <nav className="breadcrumb blog-post__breadcrumb" aria-label="Breadcrumb">
          <ol className="breadcrumb__list">
            <li><Link href="/">Home</Link></li>
            <li><Link href={billCheckLandingPath(disco.id)}>{disco.acronym} bill check</Link></li>
            <li aria-current="page">Load shedding</li>
          </ol>
        </nav>

        <h1 className="legal-page__title">{title}</h1>
        <p className="legal-page__p disco-lede">{discoLoadSheddingLede(disco.id)}</p>

        <h2 className="legal-page__h2">How {disco.acronym} schedules load shedding</h2>
        <p className="legal-page__p">
          Load shedding (planned power cuts to balance supply and demand) is published at the feeder level, not the
          city level. {disco.acronym} groups consumers by <strong>feeder loss category</strong>: low-loss feeders see
          minimal outages, high-loss feeders see longer cuts. Your feeder is tied to your meter — ask your{" "}
          sub-division office (SDO) which feeder serves you.
        </p>

        <h2 className="legal-page__h2">Where to find today's timings</h2>
        <p className="legal-page__p">
          Current timings are published on the official {disco.acronym} website, via SMS alerts for registered
          consumers, and through the DISCO's Facebook page. During peak summer, NEPRA requires DISCOs to announce any
          change at least 24 hours in advance. For a fresh bill while the power is out, use our{" "}
          <Link href={billCheckLandingPath(disco.id)} className="seo-tool-page__link">{disco.acronym} bill check</Link>{" "}
          from any mobile data connection.
        </p>


        <h2 className="legal-page__h2">Planned vs unplanned outages</h2>
        <p className="legal-page__p">
          Planned outages appear on the published schedule and have a clear start/end. Unplanned outages (tripped
          feeder, damaged transformer, weather) do not. Report unplanned outages on <strong>118</strong> or through
          the{" "}
          <Link href={`/complaints/${disco.id}`} className="seo-tool-page__link">{disco.acronym} complaint portal</Link>.
        </p>

        <h2 className="legal-page__h2">Reducing the impact</h2>
        <p className="legal-page__p">
          Solar with battery backup, an inverter-AC, and LED lighting all reduce your exposure to load shedding and
          cut your bill. See our <Link href="/guides/solar" className="seo-tool-page__link">residential solar guides</Link>{" "}
          for sizing, net metering, and payback.
        </p>


        <h2 className="legal-page__h2">Related {disco.acronym} topics</h2>
        <ul className="legal-page__list">
          <li>
            <Link href={`/${billCheck}/how-to-read`} className="seo-tool-page__link">
              How to read your {disco.acronym} bill
            </Link>
          </li>
          <li>
            <Link href={`/complaints/${disco.id}`} className="seo-tool-page__link">
              {disco.acronym} complaint helpline
            </Link>
          </li>
          <li>
            <Link href={`/offices/${disco.id}`} className="seo-tool-page__link">
              {disco.acronym} offices
            </Link>
          </li>
        </ul>
      </article>
      <BillCheckInterlinkBand currentDiscoId={disco.id} />
    </>
  );
}
