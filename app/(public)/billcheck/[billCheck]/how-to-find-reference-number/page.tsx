import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Link from "next/link";
import { BillCheckInterlinkBand } from "@/components/interlink/BillCheckInterlinkBand";
import { PageSeoBlocks } from "@/components/seo/PageSeoBlocks";
import { ZoomableInfographic } from "@/components/seo/ZoomableInfographic";
import { getDiscoBySlug } from "@/lib/data/discos";
import { allBillCheckSegments, discoIdFromBillCheckSegment, billCheckLandingPath, billCheckBillPath } from "@/lib/seo/billCheck";
import { discoReferenceNumberLede } from "@/lib/seo/topicalAuthority";
import { buildAlternates } from "@/lib/seo/hreflang";
import { DISCO_REFERENCE_NUMBER_INFOGRAPHIC } from "@/lib/content/howToReadInfographics";
import { DiscoHowToJsonLd } from "@/components/seo/DiscoHowToJsonLd";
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

  const title = `How to Find Your ${disco.acronym} Reference Number`;
  const desc = `Where the 10–14 digit reference number sits on a ${disco.acronym} (${disco.name}) electricity bill, and how to use it to check your bill online.`;
  return {
    title,
    description: desc,
    other: { publisher: "CheckBills.net" },
    alternates: buildAlternates({ englishPath: `/${billCheck}/how-to-find-reference-number`, hasUrdu: false }),
    openGraph: {
      images: ogImages(), title, description: desc, type: "article" },
  };
}

export default async function DiscoReferenceNumberPage({ params }: Props) {
  const { billCheck } = await params;
  const id = discoIdFromBillCheckSegment(billCheck);
  if (!id) notFound();
  const disco = getDiscoBySlug(id);
  if (!disco) notFound();

  const title = `How to find your ${disco.acronym} reference number`;
  const desc = `Where the reference number sits on a ${disco.acronym} bill, and how to use it.`;
  const infographic = DISCO_REFERENCE_NUMBER_INFOGRAPHIC[disco.id];

  return (
    <>
      <PageSeoBlocks
        path={`/${billCheck}/how-to-find-reference-number`}
        name={title}
        description={desc}
        breadcrumb={[
          { name: "Home", path: "/" },
          { name: `${disco.acronym} bill check`, path: billCheckLandingPath(disco.id) },
          { name: "Find reference number", path: `/${billCheck}/how-to-find-reference-number` },
        ]}
      />
      <DiscoHowToJsonLd
        path={`/${billCheck}/how-to-find-reference-number`}
        name={`How to find your ${disco.acronym} reference number`}
        description={desc}
        totalTime="PT1M"
        steps={[
          { name: "Open the Consumer Detail box", text: `Look at the top-left of the ${disco.acronym} bill for the box headed "Consumer Detail".` },
          { name: "Find the Reference No. row", text: "The first row in that box is labelled Reference No. — 10 to 14 digits with no spaces or dashes." },
          { name: "Don't confuse it with the Consumer ID", text: "The shorter Consumer ID just below it identifies the connection, not this specific bill." },
          { name: "Enter it on the bill checker", text: `Type the digits into the ${disco.acronym} bill checker to open the duplicate bill.` },
        ]}
      />
      <article className="legal-page">
        <nav className="breadcrumb blog-post__breadcrumb" aria-label="Breadcrumb">
          <ol className="breadcrumb__list">
            <li><Link href="/">Home</Link></li>
            <li><Link href={billCheckLandingPath(disco.id)}>{disco.acronym} bill check</Link></li>
            <li aria-current="page">Find reference number</li>
          </ol>
        </nav>

        <h1 className="legal-page__title">{title}</h1>
        <p className="legal-page__p disco-lede">{discoReferenceNumberLede(disco.id)}</p>

        <div className="disco-quickanswer" role="note" aria-label="Quick answer">
          <p className="disco-quickanswer__label">Quick answer</p>
          <p className="disco-quickanswer__text">
            Look at the top-left <strong>Consumer Detail</strong> box on your {disco.acronym} bill for the row
            labelled <strong>Reference No.</strong>{" "}— a 10 to 14 digit number, no spaces or dashes. That&apos;s
            what you type into the {disco.acronym} bill checker.
          </p>
        </div>

        {infographic ? (
          <ZoomableInfographic
            src={infographic}
            alt={`How to find the reference number on a ${disco.acronym} electricity bill — step-by-step infographic`}
            width={1536}
            height={1024}
            className="disco-howtoread__infographic"
          />
        ) : null}

        <h2 className="legal-page__h2">Where it sits on the printed bill</h2>
        <p className="legal-page__p">
          Look at the top-left of the bill, inside the box headed <strong>Consumer Detail</strong>. The first row in
          that box is labelled <strong>Reference No.</strong> — a run of 10 to 14 digits with no spaces or dashes.
          It sits directly above the <strong>Consumer ID</strong>, a shorter number used for a different purpose;
          the two are printed close together and are easy to mix up on a first read.
        </p>

        <h2 className="legal-page__h2">Reference number vs. Consumer ID</h2>
        <p className="legal-page__p">
          {`The reference number identifies one specific bill for one billing month and is what ${disco.acronym}'s own barcode and QR code encode for payment.`}{" "}
          The <strong>Consumer ID</strong> identifies the connection itself and stays the same every month — it will
          not open a bill on its own on most duplicate-bill tools, this one included.
        </p>

        <h2 className="legal-page__h2">If you don&apos;t have a printed copy</h2>
        <p className="legal-page__p">
          {`A reference number from any ${disco.acronym} bill in the last few months still works`}
          {" "}— the digits don&apos;t expire, they just point at that month&apos;s statement. Check an old paper
          bill, a saved PDF, an SMS from {disco.acronym}, or a screenshot from a banking app you used to pay a past
          bill; the number is printed the same way on all of them.
        </p>

        <h2 className="legal-page__h2">Using it on this site</h2>
        <p className="legal-page__p">
          Enter the digits, without spaces or dashes, into the{" "}
          <Link href={billCheckLandingPath(disco.id)} className="seo-tool-page__link">
            {disco.acronym} bill checker
          </Link>{" "}
          to open the duplicate directly, or go straight to the{" "}
          <Link href={billCheckBillPath(disco.id)} className="seo-tool-page__link">
            bill lookup page
          </Link>{" "}
          if you already have the number ready.
        </p>

        <h2 className="legal-page__h2">Still can&apos;t find it?</h2>
        <p className="legal-page__p">
          If the printed copy is damaged, lost, or the box is smudged, {disco.acronym}&apos;s own subdivision office
          can reprint it against your Consumer ID or address. See{" "}
          <Link href={`/complaints/${disco.id}`} className="seo-tool-page__link">
            {disco.acronym} complaint channels
          </Link>{" "}
          or the{" "}
          <Link href={`/offices/${disco.id}`} className="seo-tool-page__link">
            {disco.acronym} office directory
          </Link>{" "}
          for the nearest one.
        </p>
      </article>
      <BillCheckInterlinkBand currentDiscoId={disco.id} />
    </>
  );
}
