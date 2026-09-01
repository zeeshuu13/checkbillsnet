import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { getSiteUrl } from "@/lib/seo/siteUrl";
import { buildAlternates } from "@/lib/seo/hreflang";
import { ENC_COMPANIES, getEncCompanyById, getEncChangeUrl, encChangeLede } from "@/lib/data/encServices";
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

  const title = `${company.acronym} Change of Name, Tariff or Load`;
  const desc = `Change the name, tariff category or sanctioned load on a ${company.acronym} connection: required documents, the online route, fees and how long each stage takes.`;

  return {
    title,
    description: desc,
    alternates: buildAlternates({ englishPath: `/${disco}-change-application` }),
    openGraph: {
      images: ogImages(),
      title,
      description: desc,
      url: `${getSiteUrl()}/${disco}-change-application`,
      locale: "en_PK",
      type: "website",
    },
    robots: { index: true, follow: true },
  };
}

export default async function ChangeApplicationDiscoPage({ params }: Props) {
  const { disco } = await params;
  const company = getEncCompanyById(disco);
  if (!company) notFound();

  const changeUrl = getEncChangeUrl(company);

  const faqs = [
    {
      question: `What is the process for ${company.acronym} change of name on an electricity meter?`,
      answer: `To change the name on a ${company.acronym} electricity meter, submit an online change application through the official portal. Fill in the current account details and the new owner's information. Attach the required documents including the new owner's CNIC, property transfer documents, and the current account holder's CNIC or a No Objection Certificate. After submission, ${company.acronym} will verify the documents, possibly conduct a survey, and issue a Demand Notice for applicable fees. Upon payment, the meter name is updated in the ${company.acronym} billing system.`,
    },
    {
      question: `What documents are needed for ${company.acronym} change of name application?`,
      answer: `For change of name, you typically need: (1) New owner's attested CNIC copy. (2) Property transfer documents (sale deed, gift deed, or court succession certificate for inherited property). (3) Original or attested copy of the current account holder's CNIC, OR a No Objection Certificate (NOC) from the current account holder if the property is being transferred without sale. (4) Copy of the latest ${company.acronym} electricity bill of the meter in question. (5) A witness's attested CNIC copy.`,
    },
    {
      question: `What is ${company.acronym} load enhancement and how do I apply?`,
      answer: `Load enhancement means increasing the sanctioned electricity load (in kW) on your existing connection — for example, increasing from 5 kW to 10 kW when you add a heavy air conditioner, industrial machine, or business equipment. To apply, submit a change application selecting "Change of Load" as the application type. ${company.acronym} will conduct a survey to assess transformer capacity and cable suitability. A Demand Notice is issued for the required upgrades. After payment, ${company.acronym} installs a new meter or replaces cables to support the higher load.`,
    },
    {
      question: `How long does a ${company.acronym} change application take to process?`,
      answer: `The processing time for a ${company.acronym} change application varies by type. Change of name typically takes 15–30 working days (document verification, possible survey, Demand Notice issuance, payment, and update in system). Change of load takes longer — 30–60 days — because it involves a technical survey and potentially infrastructure upgrades. Change of tariff (e.g., domestic to commercial) is processed faster, usually 10–20 days, as it mainly requires document verification. Track your application status regularly using your Tracking ID.`,
    },
    {
      question: `Is there a fee for changing the electricity meter name in ${company.acronym}?`,
      answer: `Yes, ${company.acronym} typically charges an administrative and processing fee for change of name applications. The exact fee depends on the type of change: simple name transfer (same family via succession certificate) may have a lower fee, while a commercial transfer may have higher charges. Any applicable arrears or outstanding dues on the meter must be cleared before the name change is processed. The Demand Notice issued after document verification will specify all applicable charges clearly.`,
    },
  ];

  const h2S: React.CSSProperties = { fontFamily: "var(--font-head)", fontSize: "1.25rem", fontWeight: 700, color: "var(--ink)", margin: "2.5rem 0 .6rem", paddingBottom: ".5rem", borderBottom: "2px solid var(--accent)" };
  const leadS: React.CSSProperties = { color: "var(--text-2)", lineHeight: 1.85, marginBottom: "1.25rem", fontSize: ".97rem" };
  const cCard: React.CSSProperties = { background: "var(--surface)", border: "1px solid var(--border-2)", borderRadius: "var(--r-md)", boxShadow: "var(--sh-xs)", padding: "1.25rem 1.5rem" };

  return (
    <>
      <EncServiceJsonLd
        name={`${company.acronym} Change Application — CheckBills.net`}
        url={`${getSiteUrl()}/${disco}-change-application`}
        description={`${company.acronym} change of name, tariff, and load application online`}
        serviceType="Electricity Connection Services"
        regions={company.regions}
      />
      <FaqJsonLd faqs={faqs} />
      <BreadcrumbJsonLd
        items={[
          { name: "Home", path: "/" },
          { name: "Change Application", path: "/change-application" },
          { name: company.acronym, path: `/${disco}-change-application` },
        ]}
      />

      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" style={{ padding: ".75rem 1.5rem", background: "var(--bg-alt)", borderBottom: "1px solid var(--border-2)", fontSize: ".82rem", color: "var(--text-3)", display: "flex", gap: ".4rem", flexWrap: "wrap", alignItems: "center" }}>
        <Link href="/" style={{ color: "var(--accent)" }}>Home</Link>
        <span>›</span>
        <Link href="/change-application" style={{ color: "var(--accent)" }}>Change Application</Link>
        <span>›</span>
        <span>{company.acronym}</span>
      </nav>

      <EncDiscoSpecifics company={company} flow="change-application" />

      {/* Hero Banner */}
      <div style={{ background: "linear-gradient(135deg, var(--accent-wash) 0%, rgba(37,99,235,.06) 100%)", borderBottom: "1px solid var(--border)" }}>
        <div style={{ maxWidth: 820, margin: "0 auto", padding: "2rem 1.5rem" }}>
          <span className="eyebrow">Change Application — {company.acronym}</span>
          <h1 className="section-title" style={{ marginBottom: ".6rem" }}><span aria-hidden="true">🔄</span>{" "}{company.acronym} Change Application — Name, Tariff &amp; Load</h1>
          <p className="section-deck">{encChangeLede(company)}</p>
          <div style={{ display: "flex", gap: ".75rem", marginTop: "1.25rem", flexWrap: "wrap" }}>
            {[
              { icon: "👤", fact: "Change of Name" },
              { icon: "📊", fact: "Change of Tariff" },
              { icon: "⚡", fact: "Load Enhancement" },
              { icon: "📞", fact: company.helpline ?? "Official helpline" },
            ].map(({ icon, fact }) => (
              <div key={fact} style={{ display: "flex", alignItems: "center", gap: ".4rem", background: "rgba(255,255,255,.75)", border: "1px solid var(--border)", borderRadius: "var(--r-full)", padding: ".3rem .85rem", fontSize: ".82rem", color: "var(--text-2)" }}>
                <span>{icon}</span><span>{fact}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div style={{ maxWidth: 820, margin: "0 auto", padding: "2rem 1.5rem 5rem" }}>

        {/* ── WHICH TYPE DO I NEED? ── */}
        <h2 style={h2S}>Which Change Application Do You Actually Need?</h2>
        <p style={leadS}>
          {company.acronym} processes three types of change applications, and each one has a different document set,
          fee structure, and processing timeline. Getting the type wrong wastes weeks. Here's a clear explanation
          of each — pick the one that matches your situation before going any further.
        </p>
        {[
          {
            title: "Change of Name — Ownership Transfer",
            icon: "👤",
            badge: "15–30 working days",
            badgeColor: "#dbeafe",
            badgeText: "#1e40af",
            desc: `This is a name transfer on the electricity meter — from the previous owner's name to yours. You need this when you've bought a property, inherited it after someone's death, received it as a gift, or when any other legal transfer of ownership has taken place. The old and new names in the ${company.acronym} billing system must match the ownership records. Any outstanding dues on the meter under the previous owner's name must be cleared before the name transfer can proceed — this is a hard requirement, not optional.`,
            when: ["You purchased a property and the meter is still in the previous owner's name", "You inherited property and the meter is in a deceased person's name", "Property transferred via gift deed or court order"],
          },
          {
            title: "Change of Tariff — Category Switch",
            icon: "📊",
            badge: "10–20 working days",
            badgeColor: "#d1fae5",
            badgeText: "#245840",
            desc: `A tariff change updates the billing category on your meter — most commonly from domestic to commercial (when you start a business from your home or commercial premises) or from commercial back to domestic (when a business closes). The tariff category is directly tied to your per-unit electricity rate. Using an incorrect tariff is treated by ${company.acronym} as a billing irregularity and can result in retrospective billing adjustments, fines, or meter disconnection. If your use has genuinely changed, apply promptly.`,
            when: ["You've opened a shop, salon, clinic, or other business from your home", "Your residential property is now used commercially", "You previously had a commercial connection and ceased business operations"],
          },
          {
            title: "Change of Load — Load Enhancement or Reduction",
            icon: "⚡",
            badge: "30–60 working days",
            badgeColor: "#fef9c3",
            badgeText: "#854d0e",
            desc: `Load enhancement increases the sanctioned kW limit on your existing connection. Every ${company.acronym} meter has an approved maximum load (e.g., 5 kW, 10 kW, 25 kW). If you add heavy equipment — industrial air conditioners, machinery, large commercial refrigerators, welding equipment — that exceeds this limit, you must apply for load enhancement before using that equipment. Running over your sanctioned load causes frequent tripping, damages equipment, and when detected during inspection leads to an overloading fine and forced reduction. Load reduction, while less common, reduces your security deposit and applicable charges.`,
            when: ["You're installing heavy industrial or commercial equipment", "Frequent tripping is occurring even without apparent overuse", "You want to reduce your meter's sanctioned load to lower security deposit"],
          },
        ].map(({ title, icon, badge, badgeColor, badgeText, desc, when }) => (
          <div key={title} style={{ ...cCard, marginBottom: "1.25rem", borderTop: `3px solid ${badgeText === "#1e40af" ? "#4C4079" : badgeText === "#245840" ? "var(--accent)" : "#f59e0b"}` }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: ".65rem", flexWrap: "wrap", gap: ".5rem" }}>
              <p style={{ fontWeight: 700, color: "var(--ink)", margin: 0, fontSize: "1rem" }}>{icon} {title}</p>
              <span style={{ background: badgeColor, color: badgeText, fontSize: ".72rem", fontWeight: 700, padding: ".2rem .65rem", borderRadius: "999px", whiteSpace: "nowrap" }}>⏱ {badge}</span>
            </div>
            <p style={{ color: "var(--text-2)", lineHeight: 1.8, margin: "0 0 .75rem", fontSize: ".9rem" }}>{desc}</p>
            <p style={{ fontWeight: 600, color: "var(--ink)", margin: "0 0 .4rem", fontSize: ".85rem" }}>You need this when:</p>
            <ul style={{ margin: 0, paddingLeft: "1.3rem", color: "var(--text-2)", lineHeight: 1.9, fontSize: ".85rem" }}>
              {when.map((w) => <li key={w}>{w}</li>)}
            </ul>
          </div>
        ))}

        {/* ── PRIMARY CTA ── */}
        <div style={{ background: "linear-gradient(135deg, var(--ink) 0%, #1e40af 100%)", borderRadius: "var(--r-md)", padding: "1.75rem 2rem", marginBottom: "2.5rem", textAlign: "center" }}>
          <p style={{ fontSize: "1rem", fontWeight: 700, margin: "0 0 .5rem", color: "#fff" }}>
            Found the right application type? Apply Online Now.
          </p>
          <p style={{ fontSize: ".88rem", margin: "0 0 1.25rem", color: "rgba(255,255,255,.8)", lineHeight: 1.6 }}>
            {company.supportsEncChange
              ? `Submit your change application directly on the official ${company.acronym} portal. Keep your meter/account number and CNIC handy.`
              : company.portalNote ?? `Visit the ${company.acronym} official portal to submit your application.`}
          </p>
          <a href={changeUrl} target="_blank" rel="noopener noreferrer" style={{ display: "inline-block", background: "#facc15", color: "#1e293b", padding: ".8rem 1.75rem", borderRadius: "var(--r-sm)", fontWeight: 700, fontSize: ".95rem", textDecoration: "none" }}>
            Apply at Official Portal →
          </a>
          <p style={{ fontSize: ".75rem", color: "rgba(255,255,255,.5)", margin: ".65rem 0 0" }}>Redirects to the official government portal.</p>
        </div>


        {/* ── STEP BY STEP ── */}
        <h2 style={h2S}>How to Submit Your {company.acronym} Change Application — Step by Step</h2>
        <p style={leadS}>
          The process is the same for all three change types, though the specific documents and fees differ.
          Work through these steps in order — skipping any step, especially document uploads or payment, causes the application to stall.
        </p>
        {[
          {
            owner: "You",
            step: "Step 1 — Identify Your Application Type",
            detail: `From the section above, confirm whether you need Change of Name, Change of Tariff, or Change of Load. If you're unsure — for example, your property was both sold and had outstanding dues — call the ${company.acronym} helpline at ${company.helpline ?? "the official helpline"} before applying. Selecting the wrong application type requires cancellation and resubmission, losing days.`,
            prep: "Have your meter account number and current bill ready before calling.",
          },
          {
            owner: "You",
            step: "Step 2 — Clear Any Outstanding Dues",
            detail: `Before the review stage, ${company.acronym} will check for unpaid bills on the meter. Outstanding dues are the #1 reason change applications (especially name changes) are rejected or indefinitely stalled. Check the meter's current outstanding balance from the bill or by calling the helpline. Clear all pending invoices before — or simultaneously with — submitting your application.`,
            prep: "Use CheckBills.net to download and print the current bill and confirm the balance.",
          },
          {
            owner: "You",
            step: "Step 3 — Gather and Prepare Documents",
            detail: `Collect the documents specific to your application type (see the table below). Pay special attention to CNIC attestation requirements — self-attested or stamp-only copies are rejected. For name changes, ensure property transfer documents clearly establish legal ownership. For load changes, the wiring contractor must be licensed by WAPDA.`,
            prep: "Scan documents at 300 DPI, JPEG or PDF, under 2MB per file.",
          },
          {
            owner: "You",
            step: "Step 4 — Submit Online Application",
            detail: `Log in to the ${company.acronym} official portal (link above), enter your existing meter/account reference number, and select the type of change application. Fill all required fields, upload your documents, and submit. Your Tracking ID will be delivered by SMS to your registered mobile number. Save it.`,
            prep: "Use the same mobile number your meter account is registered under.",
          },
          {
            owner: company.acronym,
            step: "Step 5 — Verification and Survey (if needed)",
            detail: `For name changes and tariff changes: ${company.acronym} verifies documents in 5–15 working days. For load enhancement: a technical field survey is required. The engineer checks whether the existing cables, service line, and area transformer can handle the increased load. A survey appointment may or may not be pre-communicated — keep someone at the property and keep the relevant area accessible.`,
            prep: "Track your application status every 3–4 days during this phase.",
          },
          {
            owner: "You",
            step: "Step 6 — Pay Demand Notice",
            detail: `After verification, ${company.acronym} issues a Demand Notice for any applicable charges — change processing fee, infrastructure upgrades (for load enhancement), or security deposit adjustment. Print it, pay at any designated bank, and upload the receipt the same day. Name changes and load enhancements typically attract a fee; straightforward tariff changes may or may not.`,
            prep: "Demand Notices have an expiry date — don't let them lapse.",
          },
          {
            owner: company.acronym,
            step: "Step 7 — Change Implemented",
            detail: `Once payment is confirmed, ${company.acronym} updates the billing system. For load enhancement, the crew may visit to upgrade cables, CT meter, or fuse capacity. Your next bill will reflect the updated name, tariff, or load. If it doesn't, call the helpline on the same day you receive the first post-change bill — corrections get harder the longer they wait.`,
            prep: "Check your first bill after the change and keep your Tracking ID handy.",
          },
        ].map(({ owner, step, detail, prep }, i) => (
          <div key={step} style={{ display: "flex", gap: "1.1rem", marginBottom: "1.5rem", alignItems: "flex-start" }}>
            <div style={{ flexShrink: 0, display: "flex", flexDirection: "column", alignItems: "center", gap: ".3rem" }}>
              <div style={{ width: 38, height: 38, borderRadius: "50%", background: owner === "You" ? "var(--accent)" : "var(--ink)", color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 800, fontSize: ".9rem" }}>{i + 1}</div>
              <span style={{ fontSize: ".65rem", fontWeight: 700, color: owner === "You" ? "var(--accent)" : "var(--ink)", background: owner === "You" ? "var(--accent-wash)" : "#e0e7f5", padding: ".1rem .5rem", borderRadius: "999px", whiteSpace: "nowrap" }}>{owner}</span>
            </div>
            <div style={{ flex: 1 }}>
              <p style={{ fontWeight: 700, color: "var(--ink)", margin: "0 0 .35rem", fontSize: ".95rem", lineHeight: 1.4 }}>{step}</p>
              <p style={{ color: "var(--text-2)", lineHeight: 1.8, margin: "0 0 .5rem", fontSize: ".9rem" }}>{detail}</p>
              <div style={{ background: "var(--accent-wash)", borderRadius: "var(--r-sm)", padding: ".4rem .75rem", fontSize: ".8rem", color: "var(--accent-deep)", lineHeight: 1.6 }}>
                <strong>Note:</strong> {prep}
              </div>
            </div>
          </div>
        ))}

        {/* ── OUTSTANDING DUES ── */}
        <div style={{ background: "#fef3c7", border: "1px solid #f59e0b", borderRadius: "var(--r-sm)", padding: "1.1rem 1.3rem", marginBottom: "1.5rem" }}>
          <p style={{ fontWeight: 700, color: "#92400e", margin: "0 0 .4rem", fontSize: ".95rem" }}><span aria-hidden="true">⚠️</span>{" "}Outstanding Dues — The Change Application Blocker</p>
          <p style={{ color: "#78350f", lineHeight: 1.8, margin: 0, fontSize: ".9rem" }}>
            {company.acronym} will not process a change of name application if the meter has <strong>any unpaid outstanding balance</strong>.
            This includes current month's bill, reconnection charges, and any penalty amounts. Before applying, check the
            current balance on the bill, pay all arrears, and keep the payment receipts. Even after online payment,
            allow 2–3 banking days for it to reflect in the {company.acronym} system before submitting your change application.
          </p>
        </div>


        {/* ── DOCUMENTS TABLE ── */}
        <h2 style={h2S}>Required Documents by Change Type</h2>
        <p style={leadS}>
          Use this table to cross-check exactly which documents you need for your specific application type.
          For all types, originals may be required at the office visit — bring them along with attested copies.
        </p>
        <div style={{ overflowX: "auto" }}>
          <table style={{ width: "100%", borderCollapse: "collapse", fontSize: ".87rem" }}>
            <thead>
              <tr style={{ background: "var(--ink)", color: "#fff" }}>
                <th style={{ padding: ".6rem .9rem", textAlign: "left", fontWeight: 600 }}>Document</th>
                <th style={{ padding: ".6rem .9rem", textAlign: "center" }}>👤 Name Change</th>
                <th style={{ padding: ".6rem .9rem", textAlign: "center" }}>📊 Tariff Change</th>
                <th style={{ padding: ".6rem .9rem", textAlign: "center" }}>⚡ Load Change</th>
              </tr>
            </thead>
            <tbody>
              {[
                ["Applicant's attested CNIC copy", "✅", "✅", "✅"],
                ["Latest electricity bill copy", "✅", "✅", "✅"],
                ["Witness attested CNIC copy", "✅", "—", "—"],
                ["Property transfer deed / sale deed", "✅", "—", "—"],
                ["Court succession certificate (inheritance)", "If applicable", "—", "—"],
                ["Current owner's CNIC or NOC", "✅", "—", "—"],
                ["Business registration (SECP/FBR)", "—", "✅", "—"],
                ["Affidavit of business closure (residential reversal)", "—", "If applicable", "—"],
                ["Wiring contractor test report", "—", "—", "✅"],
                ["Load assessment certificate (licensed contractor)", "—", "—", "✅"],
              ].map(([doc, ...vals], idx) => (
                <tr key={doc} style={{ background: idx % 2 === 0 ? "var(--bg-alt)" : "var(--surface)", borderBottom: "1px solid var(--border)" }}>
                  <td style={{ padding: ".5rem .9rem", color: "var(--text-2)", lineHeight: 1.55 }}>{doc}</td>
                  {vals.map((v, j) => (
                    <td key={j} style={{ padding: ".5rem .9rem", textAlign: "center", color: v === "✅" ? "#3A8760" : v === "—" ? "var(--text-3)" : "var(--accent)", fontWeight: v === "✅" ? 700 : 400 }}>{v}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* ── TIMELINE COMPARISON ── */}
        <h2 style={h2S}>Realistic Timelines — What to Expect</h2>
        <p style={leadS}>
          Change application timelines depend on the type, document completeness, and how quickly you respond at each stage.
          Here's an honest comparison table:
        </p>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(210px, 1fr))", gap: ".85rem" }}>
          {[
            { type: "Change of Name", icon: "👤", total: "15–30 working days", slow: "Missing property transfer docs, outstanding dues", fast: "Clean documents, zero outstanding bills" },
            { type: "Change of Tariff", icon: "📊", total: "10–20 working days", slow: "Conflicting evidence of usage type", fast: "Clear documentary proof of business/domestic status" },
            { type: "Change of Load", icon: "⚡", total: "30–60 working days", slow: "Survey delays, low transformer capacity area", fast: "Prompt DN payment, accessible property" },
          ].map(({ type, icon, total, slow, fast }) => (
            <div key={type} style={{ ...cCard }}>
              <p style={{ fontWeight: 700, color: "var(--ink)", margin: "0 0 .3rem", fontSize: ".93rem" }}>{icon} {type}</p>
              <p style={{ color: "var(--accent)", fontWeight: 700, fontSize: ".85rem", margin: "0 0 .6rem" }}>⏱ {total}</p>
              <p style={{ color: "var(--text-3)", fontSize: ".8rem", margin: "0 0 .25rem" }}><strong>Slow factors:</strong> {slow}</p>
              <p style={{ color: "var(--text-3)", fontSize: ".8rem", margin: 0 }}><strong>Fast factors:</strong> {fast}</p>
            </div>
          ))}
        </div>

        {/* ── ABOUT COMPANY ── */}
        <h2 style={h2S}>About {company.name} ({company.acronym})</h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))", gap: "1rem" }}>
          <div style={cCard}>
            <p style={{ fontWeight: 700, color: "var(--ink)", margin: "0 0 .4rem" }}><span aria-hidden="true">🏢</span>{" "}Overview</p>
            <p style={{ color: "var(--text-2)", lineHeight: 1.8, margin: 0, fontSize: ".9rem" }}>
              {company.name} ({company.acronym}) is a NEPRA-regulated electricity distribution company covering{" "}
              {company.regions.join(", ")} and surrounding districts. It is the sole licensed distributor for all
              residential, commercial, agricultural, and industrial consumers in its service territory.
            </p>
          </div>
          <div style={cCard}>
            <p style={{ fontWeight: 700, color: "var(--ink)", margin: "0 0 .4rem" }}><span aria-hidden="true">📋</span>{" "}Change Applications</p>
            <p style={{ color: "var(--text-2)", lineHeight: 1.8, margin: 0, fontSize: ".9rem" }}>
              {company.acronym} processes change applications for all consumers in its territory. Applications are submitted
              online through the official portal. Physical office visits are only required if {company.acronym} specifically
              requests additional documentation after review.
            </p>
          </div>
          {company.helpline && (
            <div style={{ ...cCard, background: "var(--accent-wash)", border: "1px solid rgba(14,165,164,.25)" }}>
              <p style={{ fontWeight: 700, color: "var(--ink)", margin: "0 0 .4rem" }}><span aria-hidden="true">📞</span>{" "}Customer Helpline</p>
              <p style={{ color: "var(--text-2)", lineHeight: 1.8, margin: "0 0 .5rem", fontSize: ".9rem" }}>
                Queries on application status, outstanding dues, or to escalate a stalled change application:
              </p>
              <a href={`tel:${company.helpline}`} style={{ color: "var(--accent)", fontWeight: 700, fontSize: "1.05rem" }}>{company.helpline}</a>
            </div>
          )}
        </div>

        {/* ── FAQ ── */}
        <h2 style={h2S}>Frequently Asked Questions</h2>
        <p style={leadS}>Common questions from {company.acronym} consumers about change applications, answered plainly.</p>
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
          <p style={{ fontWeight: 700, color: "#fff", margin: "0 0 .6rem", fontSize: "1rem" }}>
            Ready to submit your {company.acronym} change application?
          </p>
          <a href={changeUrl} target="_blank" rel="noopener noreferrer" style={{ display: "inline-block", background: "#facc15", color: "#1e293b", padding: ".75rem 1.75rem", borderRadius: "var(--r-sm)", fontWeight: 700, fontSize: ".95rem", textDecoration: "none" }}>
            Apply at Official Portal →
          </a>
        </div>

        {/* ── RELATED SERVICES ── */}
        <h2 style={h2S}>More {company.acronym} Services</h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(195px, 1fr))", gap: ".85rem" }}>
          {[
            { href: `/${disco}-track-application`, icon: "🔍", label: `Track ${company.acronym} Application`, desc: "Check live status" },
            { href: `/${disco}-new-connection`, icon: "⚡", label: `${company.acronym} New Connection`, desc: "Apply for a new meter" },
            { href: `/enc-services/print-demand-notice`, icon: "📄", label: "Print Demand Notice", desc: "Download your DN" },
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
          <Link href={`/ur/${disco}-change-application`} style={{ background: "var(--accent)", color: "#fff", padding: ".55rem 1.25rem", borderRadius: "var(--r-full)", fontWeight: 700, fontSize: ".88rem", textDecoration: "none", whiteSpace: "nowrap" }}>اردو →</Link>
        </div>
      </div>
    </>
  );
}
