import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { getSiteUrl } from "@/lib/seo/siteUrl";
import { buildAlternates } from "@/lib/seo/hreflang";
import { ENC_COMPANIES, getEncCompanyById, getEncApplyUrl, encNewConnLede } from "@/lib/data/encServices";
import { EncServiceJsonLd } from "@/components/enc/EncServiceJsonLd";
import { FaqJsonLd } from "@/components/seo/FaqJsonLd";
import { BreadcrumbJsonLd } from "@/components/seo/BreadcrumbJsonLd";
import { ogImages } from "@/lib/seo/ogTwitter";
import { EncDiscoSpecifics } from "@/components/enc/EncDiscoSpecifics";

export async function generateStaticParams() {
  return ENC_COMPANIES.map((c) => ({ disco: c.id }));
}

export const dynamicParams = false;

type Props = { params: Promise<{ disco: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { disco } = await params;
  const company = getEncCompanyById(disco);
  if (!company) return {};

  const title = `${company.acronym} New Connection Application`;
  const desc = `Apply for a new ${company.acronym} electricity meter: the documents you need, what the demand notice covers, current fees and a realistic timeline for each stage.`;

  return {
    title,
    description: desc,
    alternates: buildAlternates({ englishPath: `/${disco}-new-connection` }),
    openGraph: {
      images: ogImages(),
      title,
      description: desc,
      url: `${getSiteUrl()}/${disco}-new-connection`,
      locale: "en_PK",
      type: "website",
    },
    robots: { index: true, follow: true },
  };
}

const REQUIRED_DOCS = [
  {
    doc: "Property Document Copy",
    detail: "A copy of your ownership documents (registry, sale deed, lease agreement, or allotment letter) that proves your legal right to the premises where the connection is required.",
  },
  {
    doc: "Attested CNIC Copy of Applicant",
    detail: "A clear photocopy of your 13-digit National Identity Card, attested by a gazetted officer or notary public. The attesting officer must sign, stamp, and write 'Attested True Copy' on the copy.",
  },
  {
    doc: "Attested CNIC Copy of Witness",
    detail: "Your application requires a witness whose attested CNIC copy must also be included. The witness can be a neighbour, local resident, or relative who can vouch for your identity and premises.",
  },
  {
    doc: "Neighbour's Electricity Bill Copy",
    detail: "A copy of the latest electricity bill of a neighbouring property helps the electricity company's survey team easily identify the location of your premises on their network maps.",
  },
  {
    doc: "Wiring Contractor's Test Report",
    detail: "A test report issued by a licensed and accredited electrical wiring contractor confirming that the internal wiring of your premises meets WAPDA and Pakistan Standards and Quality Control Authority (PSQCA) safety specifications.",
  },
];

export default async function NewConnectionDiscoPage({ params }: Props) {
  const { disco } = await params;
  const company = getEncCompanyById(disco);
  if (!company) notFound();

  const applyUrl = getEncApplyUrl(company);

  const faqs = [
    {
      question: `What is the step-by-step process for getting a new ${company.acronym} electricity connection?`,
      answer: `The process has six main steps: (1) Submit your application online at the official application portal with all required documents. (2) Receive your unique Tracking ID via SMS. (3) A ${company.acronym} technical survey team visits your premises to assess feasibility and cost. (4) A Demand Notice is issued with the exact fee payable. (5) Pay the Demand Notice amount at a designated bank and upload the receipt. (6) ${company.acronym} schedules and completes meter installation. The entire process typically takes 30–60 days from application to meter installation.`,
    },
    {
      question: `What documents are required for a ${company.acronym} new electricity connection?`,
      answer: `You need five key documents: (1) Property document showing ownership or legal right to the premises. (2) Attested CNIC copy of the applicant. (3) Attested CNIC copy of a witness. (4) Copy of a neighbouring property's latest electricity bill. (5) Wiring Contractor's Test Report certifying that internal electrical wiring meets safety standards. All CNIC copies must be attested by a gazetted officer.`,
    },
    {
      question: `How much does a ${company.acronym} new electricity connection cost?`,
      answer: `The cost of a ${company.acronym} new electricity connection varies based on several factors determined during the technical survey: the distance from the nearest electricity pole or feeder to your premises, the number of electricity poles required, whether a new transformer is needed, underground or overhead cabling requirements, the sanctioned load in kW, and the type of connection (single-phase or three-phase). ${company.regionalNote} The exact fee is shown in the Demand Notice issued after the survey — there is no fixed nationwide rate.`,
    },
    {
      question: `How long does ${company.acronym} take to install a new electricity meter?`,
      answer: `After submitting the application, the typical timeline is: Document review (3–7 days), Survey scheduling (7–15 days after review), Survey itself (1 day), Demand Notice issuance (3–7 days after survey), Payment processing (1–3 days after bank payment), Material procurement and work order (7–14 days), Meter installation (1–2 days). In total, the process takes approximately 30–90 days depending on ${company.acronym}'s workload, your location, and how promptly you complete each step on your end. Prompt payment of the Demand Notice significantly reduces overall wait time.`,
    },
    {
      question: `What is the difference between single-phase and three-phase ${company.acronym} connection?`,
      answer: `A single-phase connection delivers electricity through two wires (one live, one neutral) and is suitable for domestic homes with loads up to 5 kW — powering lights, fans, small appliances, and a few air conditioners. A three-phase connection delivers electricity via three live wires and is designed for commercial premises, industrial units, large residential properties, and agricultural pumps requiring more than 5 kW of power. When you apply, specify the type based on your actual load requirement. A licensed wiring contractor can advise you on the appropriate connection type.`,
    },
    {
      question: `Can I apply for ${company.acronym} new connection if I am a tenant?`,
      answer: `Yes, tenants can apply for a new electricity connection in their own name, but you must provide a copy of your tenancy agreement or NOC (No Objection Certificate) from the property owner as the property document. Some ${company.acronym} offices may require the owner's CNIC copy along with the tenancy documentation. It is advisable to check the latest requirements directly with ${company.acronym} by calling ${company.helpline ?? "the helpline"} before submitting your application.`,
    },
  ];

  const h2Sty: React.CSSProperties = { fontFamily: "var(--font-head)", fontSize: "1.25rem", fontWeight: 700, color: "var(--ink)", margin: "2.5rem 0 .6rem", paddingBottom: ".5rem", borderBottom: "2px solid var(--accent)" };
  const leadSty: React.CSSProperties = { color: "var(--text-2)", lineHeight: 1.85, marginBottom: "1.25rem", fontSize: ".97rem" };
  const bCard: React.CSSProperties = { background: "var(--surface)", border: "1px solid var(--border-2)", borderRadius: "var(--r-md)", boxShadow: "var(--sh-xs)", padding: "1.25rem 1.5rem" };

  return (
    <>
      <EncServiceJsonLd
        name={`${company.acronym} New Electricity Connection — CheckBills.net`}
        url={`${getSiteUrl()}/${disco}-new-connection`}
        description={`Apply for ${company.acronym} new electricity meter connection online`}
        serviceType="Electricity Connection Services"
        regions={company.regions}
      />
      <FaqJsonLd faqs={faqs} />
      <BreadcrumbJsonLd
        items={[
          { name: "Home", path: "/" },
          { name: "New Connection", path: "/new-connection" },
          { name: company.acronym, path: `/${disco}-new-connection` },
        ]}
      />

      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" style={{ padding: ".75rem 1.5rem", background: "var(--bg-alt)", borderBottom: "1px solid var(--border-2)", fontSize: ".82rem", color: "var(--text-3)", display: "flex", gap: ".4rem", flexWrap: "wrap", alignItems: "center" }}>
        <Link href="/" style={{ color: "var(--accent)" }}>Home</Link>
        <span>›</span>
        <Link href="/new-connection" style={{ color: "var(--accent)" }}>New Connection</Link>
        <span>›</span>
        <span>{company.acronym}</span>
      </nav>

      <EncDiscoSpecifics company={company} flow="new-connection" />

      {/* Hero banner */}
      <div style={{ background: "linear-gradient(135deg, var(--accent-wash) 0%, rgba(37,99,235,.06) 100%)", borderBottom: "1px solid var(--border)" }}>
        <div style={{ maxWidth: 820, margin: "0 auto", padding: "2rem 1.5rem" }}>
          <span className="eyebrow">{company.supportsEncNewConn ? "Official Application Portal" : "Application Guide"} — {company.acronym}</span>
          <h1 className="section-title" style={{ marginBottom: ".6rem" }}><span aria-hidden="true">⚡</span>{" "}{company.acronym} New Electricity Connection — Apply Online</h1>
          <p className="section-deck">{encNewConnLede(company)}</p>
          {/* Quick facts strip */}
          <div style={{ display: "flex", gap: ".75rem", marginTop: "1.25rem", flexWrap: "wrap" }}>
            {[
              { icon: "📋", fact: "5 documents needed" },
              { icon: "⏱️", fact: "30–90 day timeline" },
              { icon: "📞", fact: company.helpline ?? "Official helpline available" },
              { icon: "🌐", fact: "Online application" },
            ].map(({ icon, fact }) => (
              <div key={fact} style={{ display: "flex", alignItems: "center", gap: ".4rem", background: "rgba(255,255,255,.75)", border: "1px solid var(--border)", borderRadius: "var(--r-full)", padding: ".3rem .85rem", fontSize: ".82rem", color: "var(--text-2)" }}>
                <span>{icon}</span><span>{fact}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div style={{ maxWidth: 820, margin: "0 auto", padding: "2rem 1.5rem 5rem" }}>
        {/* Primary CTA — Apply Now */}
        <div style={{ background: "linear-gradient(135deg, var(--ink) 0%, #1e40af 100%)", borderRadius: "var(--r-md)", padding: "2rem", marginBottom: "2.5rem", textAlign: "center", color: "#fff" }}>
          <p style={{ fontSize: "1.1rem", fontWeight: 700, margin: "0 0 .5rem", color: "#fff" }}>
            Ready to Apply for {company.acronym} New Connection?
          </p>
          <p style={{ fontSize: ".9rem", margin: "0 0 1.25rem", color: "rgba(255,255,255,.82)", lineHeight: 1.6 }}>
            {company.supportsEncNewConn
              ? `Submit your application directly on the official ${company.acronym} portal. Have your CNIC, property documents, and wiring test report ready before you start.`
              : company.portalNote ?? `Visit the ${company.acronym} official portal to submit your application.`}
          </p>
          <a
            href={applyUrl}
            target="_blank"
            rel="noopener noreferrer"
            style={{ display: "inline-block", background: "#facc15", color: "#1e293b", padding: ".85rem 2rem", borderRadius: "var(--r-sm)", fontWeight: 700, fontSize: "1rem", textDecoration: "none" }}
          >
            Apply Now at Official Portal →
          </a>
          <p style={{ fontSize: ".78rem", color: "rgba(255,255,255,.55)", margin: ".75rem 0 0" }}>You will be redirected to the official government portal.</p>
        </div>

        {/* ── BEFORE-YOU-APPLY CHECKLIST ── */}
        <h2 style={h2Sty}>Before You Apply — Read This First</h2>
        <p style={leadSty}>
          Most {company.acronym} new connection applications that get delayed or rejected hit the same wall: missing or
          incorrectly attested documents. Before you sit down to fill the online form, run through this quick
          pre-application checklist to make sure you're genuinely ready.
        </p>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))", gap: ".9rem", marginBottom: "1.5rem" }}>
          {[
            { ok: "✅", item: "Property document is in your name", note: "If the property isn't in your name (e.g., inherited), you need an ownership transfer document or an NOC from the legal owner." },
            { ok: "✅", item: "CNIC copies are attested", note: "Attestation by a gazetted officer is mandatory. Self-attestation or stamp-only copies are rejected." },
            { ok: "✅", item: "Wiring contractor's report is signed", note: "The report must be issued by a licensed contractor registered with WAPDA. Unlicensed contractor reports are invalid." },
            { ok: "✅", item: "Load requirement is estimated", note: "Know the total kW of equipment you plan to run. An underestimated load leads to power issues; overestimated load raises costs." },
            { ok: "✅", item: "Mobile number is registered in your name", note: "Your Tracking ID, Demand Notice alerts, and survey notifications all go to the registered mobile. Use a SIM registered to your own CNIC." },
          ].map(({ ok, item, note }) => (
            <div key={item} style={bCard}>
              <p style={{ fontWeight: 700, color: "var(--ink)", margin: "0 0 .3rem", fontSize: ".9rem" }}>{ok} {item}</p>
              <p style={{ color: "var(--text-3)", lineHeight: 1.7, margin: 0, fontSize: ".82rem" }}>{note}</p>
            </div>
          ))}
        </div>

        {/* ── STEP-BY-STEP PROCESS ── */}
        <h2 style={h2Sty}>Step-by-Step: How to Get a New {company.acronym} Electricity Connection</h2>
        <p style={leadSty}>
          The {company.acronym} new connection process runs through six distinct stages. Each stage has a specific owner —
          sometimes it's you, sometimes it's {company.acronym}. Knowing who does what at each stage prevents the frustration
          of waiting when you should be acting, or acting when you should be waiting.
        </p>
        {[
          {
            owner: "You",
            step: "Step 1 — Gather & Prepare Documents",
            detail: `Before touching the online form, physically gather every document you need: your property document (original + clear copy), both CNICs (applicant + witness) with gazetted attestation, a copy of the most recent electricity bill from a neighbour whose property borders yours, and the wiring test report from a WAPDA-licensed contractor. Poor-quality scans or missing documents are the #1 reason ${company.acronym} applications sit in "review" for weeks.`,
            prep: "Property doc, attested CNICs × 2, neighbour bill copy, wiring report",
          },
          {
            owner: "You",
            step: "Step 2 — Submit Online Application",
            detail: `Open the ${company.acronym} portal (use the Apply button above), create an account with your CNIC and mobile number, and fill the new connection form. Specify your load requirement in kW, select single-phase or three-phase, enter the full property address, and upload clear photos or scans of all documents. Review everything carefully before submitting — editing after submission is not possible.`,
            prep: "Use a well-lit area for document photos. Files should be under 2MB in JPEG/PDF.",
          },
          {
            owner: "System",
            step: "Step 3 — Receive Tracking ID",
            detail: `Within minutes of a successful submission, ${company.acronym}'s system will send a unique 11-digit Tracking ID to your registered mobile number. This number is irreplaceable — screenshot it, write it on paper, and keep it in your phone notes. Every future interaction with ${company.acronym} (status checks, Demand Notice printing, receipt uploads, helpline calls) requires this ID.`,
            prep: "Save Tracking ID in 3 different places before closing the confirmation page.",
          },
          {
            owner: company.acronym,
            step: "Step 4 — Technical Survey",
            detail: `${company.acronym} assigns a field engineer who will call ahead (sometimes) and visit your property to assess the technical requirements for extending the power line. They measure the distance from the nearest existing pole to your meter board, check the local transformer's spare capacity, and determine whether new poles or cables are needed. Make sure the survey area is accessible. This survey is the basis for your Demand Notice amount.`,
            prep: "Keep an adult at the property. Clear the area near where the meter will go.",
          },
          {
            owner: "You",
            step: "Step 5 — Pay the Demand Notice",
            detail: `${company.acronym} issues a Demand Notice detailing the total connection fees — service line, poles, transformer share, meter security deposit, and registration. Print it using the Print Demand Notice tool on this site, take it to any listed bank, and pay the full amount. On the same day, photograph the bank receipt and upload it via the Upload Demand Notice tool. Uploading the receipt cuts the verification wait from 7 days down to 1–3 days.`,
            prep: "Do not let the Demand Notice expire — they typically have a 30-day validity.",
          },
          {
            owner: company.acronym,
            step: "Step 6 — Meter Installation",
            detail: `Once ${company.acronym} confirms payment, they procure materials (cable, poles, meter) and schedule the installation. A crew will visit your property to run the service line from the nearest pole to your meter board, install the electricity meter, and test the connection. On this day, take note of the meter serial number (printed on the meter body) and the initial reading. This protects you against billing errors in your first few bills.`,
            prep: "Keep your CNIC and Tracking ID ready for the installation crew.",
          },
        ].map(({ owner, step, detail, prep }, i) => (
          <div key={step} style={{ display: "flex", gap: "1.1rem", marginBottom: "1.5rem", alignItems: "flex-start" }}>
            <div style={{ flexShrink: 0, display: "flex", flexDirection: "column", alignItems: "center", gap: ".3rem" }}>
              <div style={{ width: 38, height: 38, borderRadius: "50%", background: owner === "You" ? "var(--accent)" : "var(--ink)", color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 800, fontSize: ".95rem" }}>{i + 1}</div>
              <span style={{ fontSize: ".65rem", fontWeight: 700, color: owner === "You" ? "var(--accent)" : "var(--ink)", background: owner === "You" ? "var(--accent-wash)" : "#e0e7f5", padding: ".1rem .5rem", borderRadius: "999px", whiteSpace: "nowrap" }}>{owner}</span>
            </div>
            <div style={{ flex: 1 }}>
              <p style={{ fontWeight: 700, color: "var(--ink)", margin: "0 0 .35rem", fontSize: ".97rem", lineHeight: 1.4 }}>{step}</p>
              <p style={{ color: "var(--text-2)", lineHeight: 1.8, margin: "0 0 .5rem", fontSize: ".9rem" }}>{detail}</p>
              <div style={{ background: "var(--accent-wash)", borderRadius: "var(--r-sm)", padding: ".4rem .75rem", fontSize: ".8rem", color: "var(--accent-deep)", lineHeight: 1.6 }}>
                <strong>Prepare:</strong> {prep}
              </div>
            </div>
          </div>
        ))}


        {/* ── REQUIRED DOCUMENTS ── */}
        <h2 style={h2Sty}>Required Documents — Full Checklist</h2>
        <p style={leadSty}>
          These are the five documents you must submit with every {company.acronym} new connection application.
          Read each description carefully — the "detail" matters as much as having the document itself.
        </p>
        <div style={{ display: "flex", flexDirection: "column", gap: ".9rem" }}>
          {REQUIRED_DOCS.map(({ doc, detail }) => (
            <div key={doc} style={{ ...bCard, borderLeft: "4px solid var(--accent)", borderRadius: "var(--r-sm)" }}>
              <p style={{ fontWeight: 700, color: "var(--ink)", margin: "0 0 .35rem", fontSize: ".95rem" }}><span aria-hidden="true">✅</span>{" "}{doc}</p>
              <p style={{ color: "var(--text-2)", lineHeight: 1.8, margin: 0, fontSize: ".9rem" }}>{detail}</p>
            </div>
          ))}
        </div>
        <div style={{ background: "#fef3c7", border: "1px solid #f59e0b", borderRadius: "var(--r-sm)", padding: ".9rem 1.1rem", marginTop: "1rem" }}>
          <p style={{ margin: 0, color: "#78350f", fontSize: ".88rem", lineHeight: 1.7 }}>
            <strong><span aria-hidden="true">⚠️</span>{" "}Important:</strong> If your property ownership documents are in someone else's name (e.g., a parent, a landlord, or a deceased family member), {company.acronym} requires either a NOC from the actual owner or a copy of the inheritance succession certificate. Don't assume a verbal agreement is sufficient — it's not.
          </p>
        </div>

        {/* ── TYPES OF CONNECTIONS ── */}
        <h2 style={h2Sty}>Types of {company.acronym} Electricity Connections</h2>
        <p style={leadSty}>
          Choosing the right connection type at the application stage is important. Changing it later requires a separate
          Change Application and additional fees. Here's a simple guide to the five main types:
        </p>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))", gap: "1rem" }}>
          {[
            { icon: "🏠", type: "Domestic Single-Phase", load: "Up to 5 kW", desc: "For homes running lights, fans, a fridge, TV, and 1–2 air conditioners. Most standard Pakistani homes use this." },
            { icon: "🏘️", type: "Domestic Three-Phase", load: "5 kW and above", desc: "For larger homes with multiple heavy appliances, industrial-grade inverters, or EV charging setups." },
            { icon: "🏢", type: "Commercial", load: "Any load", desc: "For shops, offices, restaurants, and businesses. Single-phase for small commercial loads, three-phase for larger ones." },
            { icon: "🌾", type: "Agricultural / Tube Well", load: "Pump-rated kW", desc: "For irrigation pumps and agricultural equipment. Billed under NEPRA's Agricultural Tariff (cheaper per unit)." },
            { icon: "🏭", type: "Industrial", load: "High load", desc: "For factories, processing plants, and large production units needing three-phase high-load supply." },
          ].map(({ icon, type, load, desc }) => (
            <div key={type} style={bCard}>
              <p style={{ fontSize: "1.4rem", margin: "0 0 .35rem", lineHeight: 1 }}>{icon}</p>
              <p style={{ fontWeight: 700, color: "var(--ink)", margin: "0 0 .15rem", fontSize: ".9rem" }}>{type}</p>
              <p style={{ color: "var(--accent)", fontWeight: 700, fontSize: ".78rem", margin: "0 0 .35rem" }}>{load}</p>
              <p style={{ color: "var(--text-2)", fontSize: ".82rem", lineHeight: 1.7, margin: 0 }}>{desc}</p>
            </div>
          ))}
        </div>

        {/* ── FEE STRUCTURE ── */}
        <h2 style={h2Sty}>What Does a {company.acronym} New Connection Actually Cost?</h2>
        <p style={leadSty}>
          There's no single fixed price — the {company.acronym} Demand Notice amount is calculated individually for every
          application after the technical survey. These are the components that go into your total:
        </p>
        <div style={{ overflowX: "auto" }}>
          <table style={{ width: "100%", borderCollapse: "collapse", fontSize: ".88rem" }}>
            <thead>
              <tr style={{ background: "var(--ink)", color: "#fff" }}>
                <th style={{ padding: ".6rem 1rem", textAlign: "left", fontWeight: 600 }}>Cost Component</th>
                <th style={{ padding: ".6rem 1rem", textAlign: "left", fontWeight: 600 }}>What It Covers</th>
                <th style={{ padding: ".6rem 1rem", textAlign: "left", fontWeight: 600 }}>Refundable?</th>
              </tr>
            </thead>
            <tbody>
              {[
                ["Service line (cable)", "Underground or overhead cable from pole to your meter board", "No"],
                ["Pole(s) installation", "New electricity poles if none exist near your property", "No"],
                ["Transformer share", "Your contribution to transformer capacity in your area", "No"],
                ["Meter cost", "The electricity meter unit itself", "No"],
                ["Security deposit", "Deposit based on sanctioned load and tariff category", "Yes — on connection closure"],
                ["Processing / registration fee", "Administrative charges for the new connection account", "No"],
              ].map(([comp, covers, refund], i) => (
                <tr key={comp as string} style={{ background: i % 2 === 0 ? "var(--bg-alt)" : "var(--surface)", borderBottom: "1px solid var(--border)" }}>
                  <td style={{ padding: ".55rem 1rem", fontWeight: 600, color: "var(--text)" }}>{comp}</td>
                  <td style={{ padding: ".55rem 1rem", color: "var(--text-2)", lineHeight: 1.55 }}>{covers}</td>
                  <td style={{ padding: ".55rem 1rem", color: (refund as string).startsWith("Yes") ? "#3A8760" : "#ef4444", fontWeight: 700 }}>{refund}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p style={{ ...leadSty, marginTop: "1rem", fontSize: ".88rem" }}>
          Typical domestic single-phase connections range from <strong>PKR 8,000 to PKR 60,000+</strong> depending on
          location, pole count, and distance — {company.acronym} does not publish a fixed per-DISCO fee, since the
          survey decides the actual figure. {company.regionalNote} The security deposit is separate and refundable
          when you permanently disconnect.
        </p>
        <div style={{ background: "var(--accent-wash)", border: "1px solid rgba(14,165,164,.25)", borderRadius: "var(--r-sm)", padding: ".9rem 1.1rem" }}>
          <p style={{ margin: 0, color: "var(--accent-deep)", fontSize: ".88rem", lineHeight: 1.7 }}>
            <strong><span aria-hidden="true">💡</span>{" "}Tip:</strong> You are not required to pay anything before the Demand Notice is issued. If anyone
            asks for advance fees at the {company.acronym} office or at the surveyor level, report it to the helpline at{" "}
            <strong>{company.helpline ?? "the official helpline"}</strong> — that is not a legitimate {company.acronym} charge.
          </p>
        </div>


        {/* ── ABOUT COMPANY ── */}
        <h2 style={h2Sty}>About {company.name} ({company.acronym})</h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))", gap: "1rem" }}>
          <div style={bCard}>
            <p style={{ fontWeight: 700, color: "var(--ink)", margin: "0 0 .4rem" }}><span aria-hidden="true">🏢</span>{" "}Who They Are</p>
            <p style={{ color: "var(--text-2)", lineHeight: 1.8, margin: 0, fontSize: ".9rem" }}>
              {company.name} is one of Pakistan's electricity distribution companies — a successor entity to WAPDA, now
              regulated by NEPRA. It holds the exclusive licence to distribute electricity across its territory.
            </p>
          </div>
          <div style={bCard}>
            <p style={{ fontWeight: 700, color: "var(--ink)", margin: "0 0 .4rem" }}><span aria-hidden="true">📍</span>{" "}Service Territory</p>
            <p style={{ color: "var(--text-2)", lineHeight: 1.8, margin: 0, fontSize: ".9rem" }}>
              {company.regions.join(", ")} and surrounding districts. All new connection applications in this territory
              must go through {company.acronym} — no alternate licensed distributor exists for this area.
            </p>
          </div>
          {company.helpline && (
            <div style={{ ...bCard, background: "var(--accent-wash)", border: "1px solid rgba(14,165,164,.25)" }}>
              <p style={{ fontWeight: 700, color: "var(--ink)", margin: "0 0 .4rem" }}><span aria-hidden="true">📞</span>{" "}Helpline</p>
              <p style={{ color: "var(--text-2)", lineHeight: 1.8, margin: "0 0 .5rem", fontSize: ".9rem" }}>
                For application queries, stalled cases, or to escalate a complaint:
              </p>
              <a href={`tel:${company.helpline}`} style={{ color: "var(--accent)", fontWeight: 700, fontSize: "1.05rem" }}>{company.helpline}</a>
            </div>
          )}
        </div>

        {/* ── FAQ ── */}
        <h2 style={h2Sty}>Frequently Asked Questions</h2>
        <p style={leadSty}>Straight answers to the questions {company.acronym} applicants ask most often.</p>
        <div style={{ display: "flex", flexDirection: "column", gap: ".6rem" }}>
          {faqs.map((faq) => (
            <details key={faq.question} style={{ background: "var(--surface)", borderRadius: "var(--r-sm)", border: "1px solid var(--border-2)", boxShadow: "var(--sh-xs)" }}>
              <summary style={{ padding: ".85rem 1.1rem", fontWeight: 600, cursor: "pointer", color: "var(--ink)", fontSize: ".92rem", lineHeight: 1.55, listStyle: "none", display: "flex", justifyContent: "space-between", alignItems: "center", gap: ".5rem" }}>
                <span>{faq.question}</span>
                <span style={{ color: "var(--accent)", flexShrink: 0 }}>+</span>
              </summary>
              <p style={{ padding: ".25rem 1.1rem 1rem", color: "var(--text-2)", lineHeight: 1.85, margin: 0, fontSize: ".9rem", borderTop: "1px solid var(--border)" }}>{faq.answer}</p>
            </details>
          ))}
        </div>

        {/* ── BOTTOM CTA ── */}
        <div style={{ marginTop: "2.5rem", background: "linear-gradient(135deg, var(--ink) 0%, #1e40af 100%)", borderRadius: "var(--r-md)", padding: "1.75rem 2rem", textAlign: "center" }}>
          <p style={{ fontWeight: 700, color: "#fff", margin: "0 0 .6rem", fontSize: "1.05rem" }}>
            Documents ready? Start your {company.acronym} application now.
          </p>
          <a href={applyUrl} target="_blank" rel="noopener noreferrer" style={{ display: "inline-block", background: "#facc15", color: "#1e293b", padding: ".75rem 1.75rem", borderRadius: "var(--r-sm)", fontWeight: 700, fontSize: ".95rem", textDecoration: "none" }}>
            Apply at Official Portal →
          </a>
        </div>

        {/* ── RELATED SERVICES ── */}
        <h2 style={h2Sty}>More {company.acronym} Services</h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(195px, 1fr))", gap: ".85rem" }}>
          {[
            { href: `/${disco}-track-application`, icon: "🔍", label: `Track ${company.acronym} Application`, desc: "Check live status" },
            { href: `/${disco}-change-application`, icon: "🔄", label: `${company.acronym} Change Application`, desc: "Name, load, or tariff" },
            { href: `/enc-services/print-demand-notice`, icon: "📄", label: "Print Demand Notice", desc: "Download & print DN" },
            { href: `/enc-services/pay-demand-notice`, icon: "💳", label: "Pay Demand Notice", desc: "Online payment (LESCO)" },
            { href: `/enc-services/upload-demand-notice`, icon: "📤", label: "Upload Receipt", desc: "After bank payment" },
            { href: `/enc-services`, icon: "🏠", label: "All ENC Services", desc: "Full directory" },
          ].map(({ href, icon, label, desc }) => (
            <Link key={href} href={href} style={{ display: "flex", flexDirection: "column", gap: ".2rem", padding: ".85rem 1rem", background: "var(--surface)", borderRadius: "var(--r-sm)", border: "1px solid var(--border-2)", textDecoration: "none", boxShadow: "var(--sh-xs)" }}>
              <span style={{ fontSize: "1.4rem", lineHeight: 1 }}>{icon}</span>
              <span style={{ color: "var(--ink)", fontWeight: 700, fontSize: ".88rem", lineHeight: 1.4 }}>{label}</span>
              <span style={{ color: "var(--text-3)", fontSize: ".78rem" }}>{desc}</span>
            </Link>
          ))}
        </div>

        {/* ── URDU LINK ── */}
        <div style={{ marginTop: "2.5rem", padding: "1.1rem 1.4rem", background: "var(--bg-alt)", borderRadius: "var(--r-sm)", border: "1px solid var(--border)", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: ".75rem" }}>
          <div>
            <p style={{ margin: "0 0 .2rem", fontWeight: 600, color: "var(--ink)", fontSize: ".92rem" }}>اردو میں پڑھیں</p>
            <p style={{ margin: 0, color: "var(--text-3)", fontSize: ".82rem" }}>This guide is also available in Urdu for {company.acronym} customers.</p>
          </div>
          <Link href={`/ur/${disco}-new-connection`} style={{ background: "var(--accent)", color: "#fff", padding: ".55rem 1.25rem", borderRadius: "var(--r-full)", fontWeight: 700, fontSize: ".88rem", textDecoration: "none", whiteSpace: "nowrap" }}>اردو →</Link>
        </div>
      </div>
    </>
  );
}
