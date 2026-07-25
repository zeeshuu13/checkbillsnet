import type { Metadata } from "next";
import Link from "next/link";
import { BillCheckInterlinkBand } from "@/components/interlink/BillCheckInterlinkBand";
import { PageSeoBlocks } from "@/components/seo/PageSeoBlocks";
import { getSiteUrl } from "@/lib/seo/siteUrl";
import { ogImages, twitterImages } from "@/lib/seo/ogTwitter";

const PATH = "/k-electric-subsidy";
const PAGE_TITLE =
  "K-Electric Subsidy & Lifeline Tariff";
const PAGE_DESC =
  "Complete guide to K-Electric (KE) subsidy and lifeline tariff in Karachi. Learn who qualifies, current tariff slabs, how to check your KE bill online at ke.com.pk, and how to file a K-Electric complaint.";

const base = getSiteUrl();

const KE_FAQ = [
  {
    question: "What is K-Electric (KE) and which areas does it serve?",
    answer:
      "K-Electric (formerly KESC — Karachi Electric Supply Company) is Pakistan's only private, vertically-integrated electricity utility. It generates, transmits, and distributes electricity across Karachi, Hyderabad, Lasbela (Hub), and surrounding areas of Sindh and Balochistan. K-Electric is NOT part of the PITC/DISCO system — it operates its own billing portal at ke.com.pk.",
  },
  {
    question: "What is the K-Electric lifeline tariff?",
    answer:
      "The K-Electric lifeline tariff is a subsidised electricity rate for domestic consumers whose monthly usage is very low — typically 50 units or fewer per month. NEPRA mandates this protected rate so low-income households in Karachi pay a fraction of the standard per-unit cost. Consumers using up to 100 units per month generally fall within the protected consumption band.",
  },
  {
    question: "Who qualifies for K-Electric subsidy?",
    answer:
      "Domestic (residential) K-Electric consumers qualify for protected or lifeline rates if: (1) their meter is on the B-1 domestic tariff category, (2) their monthly consumption is within the protected threshold (typically up to 100 units, or up to 50 units for the lifeline rate), and (3) the connection is a genuine residential premise. Commercial, industrial, and agricultural connections do not qualify.",
  },
  {
    question: "How do I check my K-Electric bill online?",
    answer:
      "Visit ke.com.pk and use the Bill Inquiry section. Enter your 13-digit K-Electric consumer number (printed on your physical bill) to view your current amount, due date, and billing history. You can also use the K-Electric app on the Google Play Store. Note: CheckBills.net does not support K-Electric bills because KE uses a separate system from the PITC network.",
  },
  {
    question: "What is a K-Electric consumer number?",
    answer:
      "The K-Electric consumer number (also called account number) is a 13-digit number printed at the top of your physical K-Electric bill. It uniquely identifies your connection. Unlike the 14-digit reference number used by PITC-connected DISCOs (MEPCO, LESCO, etc.), K-Electric uses its own 13-digit account numbering system.",
  },
  {
    question: "Does CheckBills.net support K-Electric bills?",
    answer:
      "No. CheckBills.net supports all 11 PITC-connected DISCOs (MEPCO, LESCO, FESCO, GEPCO, IESCO, PESCO, HESCO, SEPCO, QESCO, TESCO, HAZECO) and SNGPL gas bills. K-Electric operates its own billing platform at ke.com.pk, which is entirely separate from the PITC system. Karachi consumers should use ke.com.pk or the K-Electric app.",
  },
  {
    question: "What are K-Electric's current tariff slabs?",
    answer:
      "K-Electric's domestic (B-1) tariff follows NEPRA-approved progressive slabs: Lifeline tier (up to 50 units/month) has the lowest rate; the protected band (51–100 units/month) the next; followed by 101–200 units, 201–300 units, 301–700 units, and above 700 units at the highest slab. Exact per-unit rates (Rs/kWh) are reviewed by NEPRA periodically — visit nepra.org.pk or ke.com.pk for current approved figures.",
  },
  {
    question: "How do I file a complaint with K-Electric?",
    answer:
      "Call 118 (Pakistan's universal electricity emergency number — routed to K-Electric for Karachi) or K-Electric customer care at 021-99008. You can also submit a complaint at ke.com.pk or through the K-Electric app. For unresolved issues, escalate to the Citizen Portal (citizenportal.gov.pk) or file directly with NEPRA (nepra.org.pk), which regulates K-Electric's service standards.",
  },
  {
    question: "Is K-Electric regulated by NEPRA?",
    answer:
      "Yes. Even as a private company, K-Electric is regulated by NEPRA (National Electric Power Regulatory Authority) for its tariff structure and service standards. NEPRA approves K-Electric's Multi-Year Tariff (MYT) and enforces reliability, outage-duration, and consumer-protection standards that K-Electric must meet.",
  },
  {
    question: "Can K-Electric consumers use the Cross Subsidy Program (CSS)?",
    answer:
      "No. The Cross Subsidy Program (css.pitc.com.pk) is a federal initiative for the 11 PITC-connected DISCOs only. K-Electric consumers in Karachi are not part of the PITC network and cannot use the CSS portal. K-Electric has its own lifeline and protected tariff applied through NEPRA's approved Multi-Year Tariff for KE.",
  },
  {
    question: "How do I apply for a new K-Electric connection?",
    answer:
      "Apply online at ke.com.pk through the New Connection section, or visit a K-Electric customer service centre in Karachi. You will need your CNIC, property documents, and a demand notice from KE. The process includes a site inspection and meter installation. All charges are governed by NEPRA's approved tariff.",
  },
];

const KE_HOWTO = {
  "@context": "https://schema.org",
  "@type": "HowTo",
  name: "How to check your K-Electric bill online",
  description:
    "Check your current K-Electric (KE) electricity bill amount, due date, and billing history using your 13-digit consumer number on ke.com.pk.",
  totalTime: "PT2M",
  tool: [
    {
      "@type": "HowToTool",
      name: "K-Electric 13-digit consumer number (from your physical bill)",
    },
  ],
  step: [
    {
      "@type": "HowToStep",
      position: 1,
      name: "Find your K-Electric consumer number",
      text: "Locate the 13-digit account/consumer number printed at the top of your physical K-Electric bill. It may also appear in a KE SMS or email receipt.",
    },
    {
      "@type": "HowToStep",
      position: 2,
      name: "Visit ke.com.pk or open the K-Electric app",
      text: "Open ke.com.pk in your browser, or launch the K-Electric app from the Google Play Store. Navigate to the Bill Inquiry or Customer Care section.",
    },
    {
      "@type": "HowToStep",
      position: 3,
      name: "Enter your consumer number and submit",
      text: "Type or paste your 13-digit consumer number in the bill inquiry field and submit. The system will display your current bill amount, due date, and billing period.",
    },
    {
      "@type": "HowToStep",
      position: 4,
      name: "View, download, or pay your bill",
      text: "Review your bill on screen, download as PDF, or proceed to pay directly through ke.com.pk or any 1Link-enabled payment channel using your consumer number.",
    },
  ],
};

const KE_ENTITY = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": "https://ke.com.pk/#organization",
  name: "K-Electric",
  alternateName: ["KE", "KESC", "Karachi Electric Supply Company"],
  url: "https://ke.com.pk",
  description:
    "K-Electric (formerly KESC) is Pakistan's only private vertically-integrated power utility, generating, transmitting, and distributing electricity across Karachi, Hyderabad, Lasbela, and surrounding areas of Sindh and Balochistan.",
  areaServed: [
    { "@type": "City", name: "Karachi", addressCountry: "PK" },
    { "@type": "City", name: "Hyderabad", addressCountry: "PK" },
    { "@type": "City", name: "Hub", addressCountry: "PK" },
    { "@type": "City", name: "Lasbela", addressCountry: "PK" },
  ],
  sameAs: [
    "https://en.wikipedia.org/wiki/K-Electric",
    "https://ke.com.pk",
  ],
  contactPoint: [
    {
      "@type": "ContactPoint",
      telephone: "+92-21-99008",
      contactType: "customer service",
      areaServed: "PK",
      availableLanguage: ["Urdu", "English"],
    },
    {
      "@type": "ContactPoint",
      telephone: "118",
      contactType: "emergency",
      areaServed: "PK",
      availableLanguage: ["Urdu", "English"],
    },
  ],
};

export const metadata: Metadata = {
  title: PAGE_TITLE,
  description: PAGE_DESC,
  other: { publisher: "CheckBills.net" },
  alternates: { canonical: `${base}${PATH}` },
  openGraph: {
      images: ogImages(),
    title: PAGE_TITLE,
    description: PAGE_DESC,
    url: `${base}${PATH}`,
    locale: "en_PK",
    type: "article",
  },
  twitter: {
      images: twitterImages(),
    card: "summary_large_image",
    title: "K-Electric Subsidy & Lifeline Tariff — Karachi Guide",
    description:
      "Who qualifies for KE lifeline tariff, current tariff slabs, and how to check your K-Electric bill online.",
  },
  robots: { index: true, follow: true },
};

export default function KElectricSubsidyPage() {
  return (
    <>
      <PageSeoBlocks
        path={PATH}
        name={PAGE_TITLE}
        description={PAGE_DESC}
        breadcrumb={[
          { name: "Home", path: "/" },
          { name: "K-Electric Subsidy", path: PATH },
        ]}
        faq={KE_FAQ}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(KE_HOWTO) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(KE_ENTITY) }}
      />

      <article className="legal-page">
        <nav className="breadcrumb blog-post__breadcrumb" aria-label="Breadcrumb">
          <ol className="breadcrumb__list">
            <li>
              <Link href="/">Home</Link>
            </li>
            <li aria-current="page">K-Electric Subsidy</li>
          </ol>
        </nav>

        <h1 id="ke-title" className="legal-page__title">
          K-Electric subsidy &amp; lifeline tariff — Karachi electricity guide
        </h1>


        <p className="legal-page__p disco-lede">
          K-Electric (KE), formerly the Karachi Electric Supply Company (KESC), is Pakistan's only
          private vertically-integrated power utility. It serves{" "}
          <strong>Karachi, Hyderabad, Hub (Lasbela)</strong>, and surrounding areas of Sindh and
          Balochistan. Unlike the 11 PITC-connected DISCOs (MEPCO, LESCO, FESCO, etc.), K-Electric
          operates its own billing portal at <strong>ke.com.pk</strong> and is not part of the PITC
          system. NEPRA regulates K-Electric's tariff and service standards.
        </p>

        <h2 className="legal-page__h2">What is the K-Electric lifeline tariff?</h2>
        <p className="legal-page__p">
          NEPRA's approved tariff for K-Electric's domestic consumers (category <strong>B-1</strong>)
          is progressive — the more units you consume each month, the higher the per-unit rate you
          pay. At the lower end, NEPRA mandates a deeply discounted <strong>lifeline rate</strong>{" "}
          for households consuming very little electricity, and a <strong>protected band</strong> for
          moderate low-usage households. These subsidised slabs are designed to keep electricity
          affordable for low-income families in Karachi and surrounding areas.
        </p>
        <p className="legal-page__p">
          The lifeline slab applies to domestic consumers using{" "}
          <strong>up to approximately 50 units per month</strong> on a six-month rolling basis. A
          broader protected band covers consumers using up to around{" "}
          <strong>100 units per month</strong>. Consumers in these bands pay significantly lower
          per-unit rates than those in the higher slabs, and NEPRA frequently provides an additional
          buffer against the full FPA (Fuel Price Adjustment) pass-through for lifeline consumers.
        </p>


        <h2 className="legal-page__h2">K-Electric domestic tariff slabs (B-1 category)</h2>
        <p className="legal-page__p">
          K-Electric's domestic tariff follows NEPRA's approved Multi-Year Tariff (MYT). The slab
          structure for residential connections in 2025 is broadly:
        </p>
        <ul className="legal-page__list">
          <li>
            <strong>Lifeline (0–50 units/month):</strong> Lowest subsidised per-unit rate — designed
            for the most economically vulnerable households.
          </li>
          <li>
            <strong>Protected band (51–100 units/month):</strong> Reduced protected rate —
            households with moderate low usage pay less than the standard consumer.
          </li>
          <li>
            <strong>101–200 units/month:</strong> Standard lower-mid slab.
          </li>
          <li>
            <strong>201–300 units/month:</strong> Standard mid slab.
          </li>
          <li>
            <strong>301–700 units/month:</strong> Upper slab.
          </li>
          <li>
            <strong>Above 700 units/month:</strong> Highest domestic slab rate.
          </li>
        </ul>
        <p className="legal-page__p">
          NEPRA reviews and revises these rates under K-Electric's ongoing MYT proceedings. Always
          check{" "}
          <a
            href="https://nepra.org.pk"
            target="_blank"
            rel="noopener noreferrer"
            className="seo-tool-page__link"
          >
            nepra.org.pk
          </a>{" "}
          or{" "}
          <a
            href="https://ke.com.pk"
            target="_blank"
            rel="noopener noreferrer"
            className="seo-tool-page__link"
          >
            ke.com.pk
          </a>{" "}
          for the current approved per-unit rates in PKR/kWh.
        </p>


        <h2 className="legal-page__h2">Who qualifies for K-Electric lifeline tariff?</h2>
        <p className="legal-page__p">
          To receive the lifeline or protected tariff rate from K-Electric, a consumer must meet all
          of the following:
        </p>
        <ul className="legal-page__list">
          <li>
            <strong>Domestic (B-1) tariff category:</strong> The meter must be on a residential
            connection — not commercial, industrial, agricultural, or bulk-supply.
          </li>
          <li>
            <strong>Low monthly consumption:</strong> The six-month rolling average monthly units
            must stay within the protected threshold (up to 100 units for protected, or up to 50
            units for lifeline).
          </li>
          <li>
            <strong>Genuine residential premise:</strong> The connection must serve an actual
            residence, not a secondary meter of a higher-usage property, a commercial-as-residential
            conversion, or a vacant plot.
          </li>
        </ul>
        <p className="legal-page__p">
          Unlike the 11 PITC DISCOs — where consumers must register on{" "}
          <strong>css.pitc.com.pk</strong> under the Cross Subsidy Program — K-Electric's protected
          tariff is applied automatically based on your metered consumption history and NEPRA's
          approved billing rules. There is no separate CSS registration process for K-Electric
          consumers.
        </p>


        <h2 className="legal-page__h2">How to check your K-Electric bill online</h2>
        <p className="legal-page__p">
          CheckBills.net supports all 11 PITC DISCOs and SNGPL gas bills — but{" "}
          <strong>not K-Electric</strong>, because KE operates its own billing platform separate from
          PITC. To check your KE bill:
        </p>
        <ol className="legal-page__list">
          <li>
            <strong>Find your 13-digit consumer number</strong> — printed at the top of your
            physical K-Electric bill or in a KE SMS receipt.
          </li>
          <li>
            <strong>Open ke.com.pk</strong> in your browser or launch the K-Electric app (available
            on Google Play).
          </li>
          <li>
            <strong>Enter your consumer number</strong> in the Bill Inquiry section and submit.
          </li>
          <li>
            <strong>View, download, or pay</strong> — the portal shows your current amount and due
            date, and allows payment directly or through any 1Link-enabled channel.
          </li>
        </ol>


        <h2 className="legal-page__h2">How to pay your K-Electric bill</h2>
        <p className="legal-page__p">
          K-Electric bills can be paid through all major digital channels in Pakistan using your
          13-digit consumer number:
        </p>
        <ul className="legal-page__list">
          <li>
            <strong>JazzCash / Easypaisa:</strong> Open the app → Pay Bills → Electricity → enter
            your KE consumer number → confirm amount.
          </li>
          <li>
            <strong>Mobile banking apps:</strong> All major bank apps (HBL, UBL, MCB, Meezan, etc.)
            support 1Link utility bill payment. Select K-Electric from the utility list.
          </li>
          <li>
            <strong>ke.com.pk:</strong> Pay directly through the KE portal using a debit/credit
            card or bank transfer.
          </li>
          <li>
            <strong>ATM / 1Link:</strong> Insert your bank card, select Bill Payment → Electricity
            → K-Electric, enter your consumer number, and confirm.
          </li>
          <li>
            <strong>Bank branch or KE collection points:</strong> Pay at any bank or K-Electric
            designated collection point with your consumer number.
          </li>
        </ul>


        <h2 className="legal-page__h2">How to file a K-Electric complaint</h2>
        <p className="legal-page__p">
          If you have a billing, metering, or outage issue with K-Electric, use the following
          escalation path:
        </p>
        <ol className="legal-page__list">
          <li>
            <strong>Call 118</strong> (universal electricity emergency — routed to K-Electric in
            Karachi) or <strong>021-99008</strong> for K-Electric customer care.
          </li>
          <li>
            <strong>Submit online</strong> at ke.com.pk or through the K-Electric app.
          </li>
          <li>
            <strong>Citizen Portal (PMDU):</strong> If unresolved, escalate at{" "}
            citizenportal.gov.pk for a tracked grievance reference.
          </li>
          <li>
            <strong>NEPRA:</strong> As the final regulator, file a consumer petition at
            nepra.org.pk if K-Electric has not resolved your complaint through earlier channels.
          </li>
        </ol>


        <h2 className="legal-page__h2">K-Electric vs PITC DISCOs — key differences</h2>
        <p className="legal-page__p">
          Consumers moving between Karachi and other Pakistani cities are sometimes confused by the
          differences between K-Electric and the PITC-connected DISCOs:
        </p>
        <ul className="legal-page__list">
          <li>
            <strong>Ownership:</strong> K-Electric is a private company (listed on PSX); the 11
            PITC DISCOs are government-owned subsidiaries of WAPDA.
          </li>
          <li>
            <strong>Bill portal:</strong> KE uses ke.com.pk; PITC DISCOs use bill.pitc.com.pk
            (accessible through CheckBills.net).
          </li>
          <li>
            <strong>Consumer number format:</strong> KE uses a 13-digit account number; PITC DISCOs
            use a 14-digit reference number.
          </li>
          <li>
            <strong>Subsidy registration:</strong> PITC DISCO consumers register for the protected
            tariff at css.pitc.com.pk (Cross Subsidy Program); K-Electric's protected tariff is
            applied automatically based on metered usage.
          </li>
          <li>
            <strong>Coverage:</strong> K-Electric covers Karachi, Hyderabad, Hub, and Lasbela.
            Everything else in Pakistan is covered by a PITC DISCO.
          </li>
        </ul>


        {/* FAQ section — id="faq" targets the FaqJsonLd speakable selector */}
        <section aria-labelledby="ke-faq-heading" id="faq">
          <h2 id="ke-faq-heading" className="legal-page__h2">
            K-Electric frequently asked questions
          </h2>
          {KE_FAQ.map((item) => (
            <details key={item.question} className="css-faq__item">
              <summary className="css-faq__q">{item.question}</summary>
              <p className="css-faq__a">{item.answer}</p>
            </details>
          ))}
        </section>


        <h2 className="legal-page__h2">Check electricity bills for other DISCOs</h2>
        <p className="legal-page__p">
          If you are outside Karachi, use CheckBills.net to check bills for all 11 PITC-connected
          electricity distribution companies:
        </p>
        <ul className="legal-page__list">
          <li><Link href="/mepco-bill-check" className="seo-tool-page__link">MEPCO bill check</Link>{" — "}Multan, Bahawalpur, D.G. Khan, Sahiwal</li>
          <li><Link href="/lesco-bill-check" className="seo-tool-page__link">LESCO bill check</Link>{" — "}Lahore and surroundings</li>
          <li><Link href="/fesco-bill-check" className="seo-tool-page__link">FESCO bill check</Link>{" — "}Faisalabad, Sargodha, Jhang</li>
          <li><Link href="/iesco-bill-check" className="seo-tool-page__link">IESCO bill check</Link>{" — "}Islamabad, Rawalpindi, Attock</li>
          <li><Link href="/gepco-bill-check" className="seo-tool-page__link">GEPCO bill check</Link>{" — "}Gujranwala, Sialkot, Gujrat</li>
          <li><Link href="/pesco-bill-check" className="seo-tool-page__link">PESCO bill check</Link>{" — "}Peshawar and KPK</li>
          <li><Link href="/hesco-bill-check" className="seo-tool-page__link">HESCO bill check</Link>{" — "}Hyderabad and inner Sindh</li>
          <li><Link href="/sepco-bill-check" className="seo-tool-page__link">SEPCO bill check</Link>{" — "}Sukkur, Larkana, Mirpurkhas</li>
          <li><Link href="/qesco-bill-check" className="seo-tool-page__link">QESCO bill check</Link>{" — "}Quetta and Balochistan</li>
          <li><Link href="/tesco-bill-check" className="seo-tool-page__link">TESCO bill check</Link>{" — "}Tribal districts</li>
          <li><Link href="/hazeco-bill-check" className="seo-tool-page__link">HAZECO bill check</Link>{" — "}Hazara division</li>
        </ul>
        <p className="legal-page__p">
          For gas bills, use the{" "}
          <Link href="/sngpl-bill-check" className="seo-tool-page__link">
            SNGPL gas bill check
          </Link>{" "}
          for Punjab and KPK gas consumers.
        </p>
      </article>

      <BillCheckInterlinkBand />
    </>
  );
}
