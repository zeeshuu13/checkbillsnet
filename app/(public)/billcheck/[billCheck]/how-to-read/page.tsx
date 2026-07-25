import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Link from "next/link";
import { BillCheckInterlinkBand } from "@/components/interlink/BillCheckInterlinkBand";
import { PageSeoBlocks } from "@/components/seo/PageSeoBlocks";
import { ZoomableInfographic } from "@/components/seo/ZoomableInfographic";
import { getDiscoBySlug } from "@/lib/data/discos";
import { allBillCheckSegments, discoIdFromBillCheckSegment, billCheckLandingPath } from "@/lib/seo/billCheck";
import { discoHowToReadLede } from "@/lib/seo/topicalAuthority";
import { buildAlternates } from "@/lib/seo/hreflang";
import { DISCO_HOW_TO_READ_INFOGRAPHIC } from "@/lib/content/howToReadInfographics";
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

  const title = `How to Read Your ${disco.acronym} Bill — Every Line Explained`;
  const desc = `Every field on a ${disco.acronym} electricity bill in plain English: reference number, units, tariff slab, FPA, taxes and due date.`;
  return {
    title,
    description: desc,
    other: { publisher: "CheckBills.net" },
    alternates: buildAlternates({ englishPath: `/${billCheck}/how-to-read`, hasUrdu: false }),
    openGraph: {
      images: ogImages(), title, description: desc, type: "article" },
  };
}

export default async function DiscoHowToReadPage({ params }: Props) {
  const { billCheck } = await params;
  const id = discoIdFromBillCheckSegment(billCheck);
  if (!id) notFound();
  const disco = getDiscoBySlug(id);
  if (!disco) notFound();

  const title = `How to read your ${disco.acronym} bill — every line explained`;
  const desc = `Every field on a ${disco.acronym} electricity bill in plain English.`;

  return (
    <>
      <PageSeoBlocks
        path={`/${billCheck}/how-to-read`}
        name={title}
        description={desc}
        breadcrumb={[
          { name: "Home", path: "/" },
          { name: `${disco.acronym} bill check`, path: billCheckLandingPath(disco.id) },
          { name: "How to read", path: `/${billCheck}/how-to-read` },
        ]}
      />
      <DiscoHowToJsonLd
        path={`/${billCheck}/how-to-read`}
        name={`How to read your ${disco.acronym} electricity bill`}
        description={desc}
        totalTime="PT3M"
        steps={[
          { name: "Find the consumer detail box", text: `Look at the top-left of the ${disco.acronym} bill for the consumer name, address, sub-division office, and tariff code.` },
          { name: "Check the reading and consumption block", text: "Locate Previous Reading, Current Reading, and Units Consumed to see what drove the bill." },
          { name: "Read the charges breakdown", text: "Review energy charge, FPA, electricity duty, TRS, GST, and the PTV fee — each is a separate line." },
          { name: "Confirm the payable amount and due date", text: "Check the payable-within-due-date amount against the payable-after-due-date amount and surcharge." },
          { name: "Check arrears and adjustments", text: "Look for arrears, adjustment, or instalment lines that explain a change from a typical month." },
        ]}
      />
      <article className="legal-page">
        <nav className="breadcrumb blog-post__breadcrumb" aria-label="Breadcrumb">
          <ol className="breadcrumb__list">
            <li><Link href="/">Home</Link></li>
            <li><Link href={billCheckLandingPath(disco.id)}>{disco.acronym} bill check</Link></li>
            <li aria-current="page">How to read</li>
          </ol>
        </nav>

        <h1 className="legal-page__title">{title}</h1>
        <p className="legal-page__p disco-lede">{discoHowToReadLede(disco.id)}</p>

        <div className="disco-quickanswer" role="note" aria-label="Quick answer">
          <p className="disco-quickanswer__label">Quick answer</p>
          <p className="disco-quickanswer__text">
            A {disco.acronym} bill reads top to bottom in five blocks: who the connection belongs to and its tariff
            code, the meter readings and units consumed, the charges breakdown (energy charge, FPA, duty, TRS, GST,
            PTV fee), the payable amount with its due date, and finally any arrears or adjustments.
          </p>
        </div>

        {DISCO_HOW_TO_READ_INFOGRAPHIC[disco.id] ? (
          <ZoomableInfographic
            src={DISCO_HOW_TO_READ_INFOGRAPHIC[disco.id]}
            alt={`Step-by-step infographic: how to read your ${disco.acronym} electricity bill and check it on the bill check website`}
            width={1024}
            height={1536}
            className="disco-howtoread__infographic"
          />
        ) : null}

        <h2 className="legal-page__h2">Top of the bill — who, where, when</h2>
        <p className="legal-page__p">
          The top of your {disco.acronym} bill shows the consumer name, mailing address, sub-division office, and the
          tariff code (A-1, A-1a, A-2, B-1, D-1, D-2) that decides which slab ladder applies. Next to the address, the
          <strong> reference number </strong>is a 14-digit identifier that every payment channel uses to look up the
          bill.
        </p>

        <h2 className="legal-page__h2">Reading and consumption block</h2>
        <p className="legal-page__p">
          Look for <strong>Previous Reading</strong>, <strong>Current Reading</strong>, and <strong>Units
          Consumed</strong>. The reading date is the day the meter reader visited; if you suspect a wrong reading, you
          can compare it to what your own meter shows today. Unit counts drive every downstream line.
        </p>


        <h2 className="legal-page__h2">Charges breakdown</h2>
        <p className="legal-page__p">
          <strong>Energy charge</strong> is units × tariff rate for each slab; <strong>FPA</strong> is the monthly
          fuel adjustment approved by NEPRA; <strong>Electricity Duty</strong> and{" "}
          <strong>TRS (Tariff Rationalization Surcharge)</strong> add to the base; <strong>GST</strong> is applied on
          top; and the <strong>PTV fee</strong> is a fixed monthly levy. See our{" "}
          <Link href="/tariff" className="seo-tool-page__link">tariff cluster</Link> for each line in depth.
        </p>

        <h2 className="legal-page__h2">Payable amount and due date</h2>
        <p className="legal-page__p">
          The <strong>Payable within due date</strong> is what you owe on or before the printed date; the{" "}
          <strong>Payable after due date</strong> includes a late-payment surcharge. Pay before the date using any
          channel on our <Link href="/pay" className="seo-tool-page__link">ways-to-pay hub</Link>.
        </p>

        <h2 className="legal-page__h2">Arrears, adjustments, and installments</h2>
        <p className="legal-page__p">
          <strong>Arrears</strong> are unpaid amounts from prior months. An <strong>Adjustment</strong> is a correction
          applied by {disco.acronym} (refund for wrong reading, credit for solar net metering, etc.). An{" "}
          <strong>Instalment</strong> line means a previous settlement is being billed over multiple months.
        </p>

        <h2 className="legal-page__h2">Barcode and payment stamp area</h2>
        <p className="legal-page__p">
          The barcode encodes the reference number plus payable amount — this is what a bank/ATM scanner reads.
          The stamp area at the bottom is where a bank teller stamps the consumer copy after a cash payment.
        </p>


        <h2 className="legal-page__h2">Still have questions?</h2>
        <p className="legal-page__p">
          Pull up your own live bill with the{" "}
          <Link href={billCheckLandingPath(disco.id)} className="seo-tool-page__link">
            {disco.acronym} bill checker
          </Link>{" "}
          and read this page alongside it. For a wrong amount, start with{" "}
          <Link href={`/complaints/${disco.id}`} className="seo-tool-page__link">
            {disco.acronym} complaint channels
          </Link>.
        </p>
      </article>
      <BillCheckInterlinkBand currentDiscoId={disco.id} />
    </>
  );
}
