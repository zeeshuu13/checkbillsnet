import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { getSiteUrl } from "@/lib/seo/siteUrl";
import { buildAlternates } from "@/lib/seo/hreflang";
import { ENC_COMPANIES, getEncCompanyById, encTrackLede } from "@/lib/data/encServices";
import TrackApplicationClient from "@/components/enc/TrackApplicationClient";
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

  const title = `Track Your ${company.acronym} Application Status`;
  const desc = `Check where a ${company.acronym} new-connection or change application has reached, using your Tracking ID or CNIC.`;

  return {
    title,
    description: desc,
    alternates: buildAlternates({ englishPath: `/${disco}-track-application` }),
    openGraph: {
      images: ogImages(),
      title,
      description: desc,
      url: `${getSiteUrl()}/${disco}-track-application`,
      locale: "en_PK",
      type: "website",
    },
    robots: { index: true, follow: true },
  };
}

export default async function TrackDiscoPage({ params }: Props) {
  const { disco } = await params;
  const company = getEncCompanyById(disco);
  if (!company) notFound();

  const faqs = [
    {
      question: `How do I track my ${company.acronym} new electricity connection application?`,
      answer: `To track your ${company.acronym} application, select "New Connection" as the application type from the dropdown above. Choose whether you want to search by Tracking ID or by CNIC. If you have your 11-digit Tracking ID, enter it in the field provided. Alternatively, enter your 13-digit CNIC number (without dashes). Press the Track button to instantly see your live application status, demand notice details, and progress stage.`,
    },
    {
      question: `What is a ${company.acronym} Tracking ID and where do I find it?`,
      answer: `Your ${company.acronym} Tracking ID is an 11-digit reference number that is generated automatically when you submit your new electricity connection or change application at the official portal. It is displayed on your confirmation screen and also sent via SMS to the mobile number you registered during application. Make sure to save this number — you will need it to track, print, pay, and upload demand notices. If you have lost your Tracking ID, you can still retrieve your application using your CNIC number.`,
    },
    {
      question: `What does "Demand Notice Issued" mean in ${company.acronym} application tracking?`,
      answer: `"Demand Notice Issued" means your ${company.acronym} new connection application has successfully passed the technical survey stage. The ${company.acronym} engineering team has assessed your premises, calculated the required materials (poles, cable, transformer share), and generated a Demand Notice (DN) stating the total fee payable by you. At this stage, you should print your Demand Notice using the Print Demand Notice tool and pay the stated amount at any designated bank listed on the notice. After payment, upload the receipt using the Upload Demand Notice tool.`,
    },
    {
      question: `My ${company.acronym} application status has not changed for several days. What should I do?`,
      answer: `Application processing times at ${company.acronym} vary depending on the volume of applications, technical survey availability, and regional workload. If your status has not changed for more than 10–15 working days, you should contact the ${company.acronym} helpline at ${company.helpline ?? "the official helpline"} and quote your application Tracking ID. You can also visit the nearest ${company.acronym} district office or subdivision office in person with a copy of your application form and CNIC. In many cases, delays are due to incomplete documentation or pending field surveys that can be expedited by following up.`,
    },
    {
      question: `Can I track my ${company.acronym} change application (change of name / load / tariff) using the same tracker?`,
      answer: `Yes. This tracker supports both new connection applications and change applications (change of name, change of tariff, and change of load). Select the appropriate application type from the dropdown — "New Connection" or "Change Application" — and enter your Tracking ID or CNIC. The status flow for change applications is similar: Application Received → Under Review → Survey (if load change) → Demand Notice Issued → Payment Received → Work Order Issued → Work Completed.`,
    },
    {
      question: `What happens after I upload the ${company.acronym} demand notice payment receipt?`,
      answer: `After you upload your Demand Notice payment receipt, ${company.acronym} will verify the payment with the bank (this usually takes 1–3 banking days). Once verified, your application status will update to "Payment Verified" or "Material Procurement" stage. ${company.acronym} will then issue a work order to the installation team. You will be contacted to confirm the meter installation date. Make sure someone is available at your premises on the scheduled installation day. After installation, the status will update to "Connection Done / Commercial" and you will receive your first electricity bill in the next billing cycle.`,
    },
  ];

  /* ── inline style helpers ── */
  const h2Style: React.CSSProperties = {
    fontFamily: "var(--font-head)", fontSize: "1.25rem", fontWeight: 700,
    color: "var(--ink)", margin: "2.5rem 0 .6rem",
    paddingBottom: ".5rem", borderBottom: "2px solid var(--accent)",
  };
  const leadStyle: React.CSSProperties = {
    color: "var(--text-2)", lineHeight: 1.85, marginBottom: "1.25rem", fontSize: ".97rem",
  };
  const cardStyle: React.CSSProperties = {
    background: "var(--surface)", border: "1px solid var(--border-2)",
    borderRadius: "var(--r-md)", boxShadow: "var(--sh-xs)",
    padding: "1.25rem 1.5rem", marginBottom: "1rem",
  };
  const tealAccentCard: React.CSSProperties = {
    ...cardStyle, borderLeft: "4px solid var(--accent)", borderRadius: "var(--r-sm)",
  };

  return (
    <>
      <EncServiceJsonLd
        name={`${company.acronym} Application Tracking — CheckBills.net`}
        url={`${getSiteUrl()}/${disco}-track-application`}
        description={`Track ${company.acronym} new connection and change application status online`}
        serviceType="Electricity Connection Services"
        regions={company.regions}
      />
      <FaqJsonLd faqs={faqs} />
      <BreadcrumbJsonLd
        items={[
          { name: "Home", path: "/" },
          { name: "Track Application", path: "/track-application" },
          { name: company.acronym, path: `/${disco}-track-application` },
        ]}
      />

      {/* ── Breadcrumb ── */}
      <nav aria-label="Breadcrumb" style={{ padding: ".75rem 1.5rem", background: "var(--bg-alt)", borderBottom: "1px solid var(--border-2)", fontSize: ".82rem", color: "var(--text-3)", display: "flex", gap: ".4rem", flexWrap: "wrap", alignItems: "center" }}>
        <Link href="/" style={{ color: "var(--accent)" }}>Home</Link>
        <span>›</span>
        <Link href="/track-application" style={{ color: "var(--accent)" }}>Track Application</Link>
        <span>›</span>
        <span>{company.acronym}</span>
      </nav>

      <EncDiscoSpecifics company={company} flow="track-application" />

      {/* ── Tracker Tool ── */}
      {company.supportsEncTrack ? (
        <TrackApplicationClient
          defaultCompany={company.companyValue ?? ""}
          pageTitle={`Track ${company.acronym} Application Status`}
          pageDesc={`Check the live status of your ${company.acronym} new electricity connection or change application. Enter your Tracking ID or CNIC — results appear in seconds.`}
        />
      ) : (
        <div style={{ maxWidth: 700, margin: "0 auto", padding: "2rem 1.5rem 1rem" }}>
          <span className="eyebrow">{company.acronym} — Application Tracking</span>
          <h1 className="section-title"><span aria-hidden="true">🔍</span>{" "}Track {company.acronym} Application</h1>
          <div style={{ background: "#fef3c7", border: "1px solid #f59e0b", borderRadius: "var(--r-sm)", padding: "1rem 1.25rem", marginBottom: "1.5rem" }}>
            <p style={{ fontWeight: 700, color: "#92400e", margin: "0 0 .4rem" }}><span aria-hidden="true">⚠️</span>{" "}{company.acronym} uses a separate portal</p>
            <p style={{ margin: "0 0 .6rem", color: "#78350f", fontSize: ".9rem", lineHeight: 1.65 }}>{company.portalNote}</p>
            {company.alternatePortal && (
              <a href={company.alternatePortal} target="_blank" rel="noopener noreferrer" style={{ color: "var(--accent)", fontWeight: 700, fontSize: ".9rem" }}>
                Visit Official Portal →
              </a>
            )}
          </div>
        </div>
      )}

      {/* ── Page intro banner ── */}
      <div style={{ background: "linear-gradient(135deg, var(--accent-wash) 0%, rgba(37,99,235,.06) 100%)", borderBottom: "1px solid var(--border)" }}>
        <div style={{ maxWidth: 820, margin: "0 auto", padding: "1.75rem 1.5rem" }}>
          <span className="eyebrow">Application Tracking Guide — {company.acronym}</span>
          {/* h2, not h1 — TrackApplicationClient above already owns this page's single h1. */}
          <h2 className="section-title" style={{ marginBottom: ".6rem" }}><span aria-hidden="true">🔍</span>{" "}{company.acronym} Application Tracking — Complete Guide
          </h2>
          <p className="section-deck">{encTrackLede(company)}</p>
          {company.helpline && (
            <div style={{ marginTop: "1rem", display: "inline-flex", alignItems: "center", gap: ".5rem", background: "var(--surface)", border: "1px solid var(--border)", borderRadius: "var(--r-full)", padding: ".4rem 1rem", fontSize: ".85rem", color: "var(--text-2)" }}>
              <span><span aria-hidden="true">📞</span>{" "}</span>
              <span>{company.acronym} Helpline:</span>
              <a href={`tel:${company.helpline}`} style={{ color: "var(--accent)", fontWeight: 700 }}>{company.helpline}</a>
            </div>
          )}
        </div>
      </div>

      {/* ── Main Content ── */}
      <div style={{ maxWidth: 820, margin: "0 auto", padding: "2rem 1.5rem 5rem" }}>

        {/* ── HOW TO TRACK ── */}
        <h2 style={h2Style}>How to Use the {company.acronym} Tracking Tool</h2>
        <p style={leadStyle}>
          Using the tracker above is quick and straightforward — no login required. Whether you saved your Tracking ID or
          only remember your CNIC, here's how to get your status in under a minute.
        </p>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))", gap: "1rem", marginBottom: "1.5rem" }}>
          {[
            { num: "1", title: "Pick Application Type", body: `Select "New Connection" for a fresh meter application, or "Change Application" for name, tariff, or load changes on an existing ${company.acronym} meter.` },
            { num: "2", title: "Choose Search Method", body: "Select Tracking ID if you have your 11-digit reference number, or CNIC to search with your 13-digit national identity card (no dashes needed)." },
            { num: "3", title: "Enter & Hit Track", body: "Type your number carefully and press Track. The system pulls live data from the official database and shows your current stage, demand notice, and next steps instantly." },
          ].map(({ num, title, body }) => (
            <div key={num} style={{ background: "var(--surface)", border: "1px solid var(--border-2)", borderRadius: "var(--r-md)", padding: "1.25rem", boxShadow: "var(--sh-xs)", display: "flex", flexDirection: "column", gap: ".5rem" }}>
              <div style={{ width: 36, height: 36, borderRadius: "50%", background: "var(--accent)", color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 800, fontSize: "1rem", flexShrink: 0 }}>{num}</div>
              <p style={{ fontWeight: 700, color: "var(--ink)", margin: 0, fontSize: ".95rem" }}>{title}</p>
              <p style={{ color: "var(--text-2)", lineHeight: 1.75, margin: 0, fontSize: ".88rem" }}>{body}</p>
            </div>
          ))}
        </div>
        <div style={{ background: "var(--accent-wash)", border: "1px solid rgba(14,165,164,.25)", borderRadius: "var(--r-sm)", padding: "1rem 1.25rem" }}>
          <p style={{ margin: 0, color: "var(--accent-deep)", fontSize: ".88rem", lineHeight: 1.7 }}>
            <strong><span aria-hidden="true">💡</span>{" "}Pro tip:</strong> If you can't find your Tracking ID, try your CNIC. The system links all applications submitted under your identity card number, so you'll see all pending and completed applications at once.
          </p>
        </div>

        {/* ── STATUS MEANINGS ── */}
        <h2 style={h2Style}>What Every {company.acronym} Application Status Actually Means</h2>
        <p style={leadStyle}>
          Ever stared at a status message and had no idea whether to celebrate or start worrying? You're not alone.
          Here's a plain-language breakdown of every status you'll encounter in the {company.acronym} tracking system,
          along with the action you should take at each one.
        </p>
        {[
          {
            status: "Application Submitted / Received",
            badge: "✅ No action needed",
            badgeColor: "#d1fae5",
            badgeText: "#245840",
            meaning: `Your application has been logged in the ${company.acronym} system and given a reference number. This is the first confirmation that your submission went through successfully. At this point, the data entry team is processing your documents. All you need to do is keep your Tracking ID somewhere safe — in your phone's notes, a photo, and written on paper as backup. Check back in 3–5 days.`,
          },
          {
            status: "Document Verification / Under Review",
            badge: "📋 Keep phone reachable",
            badgeColor: "#dbeafe",
            badgeText: "#1e40af",
            meaning: `${company.acronym} staff are going through the documents you submitted — verifying your CNIC, property ownership proof, witness details, and wiring test report. If anything looks incomplete, they may call or message you on the registered number. This typically takes 3–7 working days. Make sure your original documents are at hand in case you need to visit the office.`,
          },
          {
            status: "Survey Scheduled / Field Visit Pending",
            badge: "📅 Be at property on survey day",
            badgeColor: "#fef9c3",
            badgeText: "#854d0e",
            meaning: `A ${company.acronym} engineer has been assigned to visit your property for a technical inspection. They will measure the distance from the nearest electricity pole, check the existing transformer load in your area, and determine whether any new poles or cables are required. Make sure an adult is home that day and the pathway to the proposed meter location is clear. Missing the survey means rescheduling and days of delay.`,
          },
          {
            status: "Survey Completed / Report Submitted",
            badge: "⏳ Wait for Demand Notice",
            badgeColor: "#f3e8ff",
            badgeText: "#6b21a8",
            meaning: `The field engineer has finished the on-site inspection and submitted their technical report. This report details the materials needed, cost estimate, and feasibility assessment. ${company.acronym} staff now review this report internally and use it to prepare your Demand Notice. This stage can take anywhere from 5 to 14 working days depending on workload. There's nothing to do from your side at this point — just keep checking the status.`,
          },
          {
            status: "Demand Notice Issued",
            badge: "🔔 Print & pay immediately",
            badgeColor: "#fee2e2",
            badgeText: "#991b1b",
            meaning: `This is an important milestone — your Demand Notice (DN) is ready. It's a formal document listing the exact amount you need to pay before ${company.acronym} can install your meter. The DN covers the service line, poles, transformer contribution, security deposit, and registration fees. Use the Print Demand Notice tool on this site to download and print it. Then take it to any bank listed on the notice and pay the full amount. Demand Notices have an expiry date — don't sit on this.`,
          },
          {
            status: "Payment Received / DN Paid",
            badge: "🎉 Upload receipt now",
            badgeColor: "#d1fae5",
            badgeText: "#245840",
            meaning: `${company.acronym} has received confirmation of your Demand Notice payment. Your application is now moving to material procurement and work order issuance. But here's the thing — payment confirmation is faster when you upload your bank receipt through the Upload Demand Notice tool. Even if you paid at the bank, uploading the scanned receipt directly speeds up the verification step by 1–3 days. Don't skip it.`,
          },
          {
            status: "Work Order Issued / Installation Booked",
            badge: "👷 Someone must be home",
            badgeColor: "#fef9c3",
            badgeText: "#854d0e",
            meaning: `The ${company.acronym} installation crew has been assigned and your connection work is on the schedule. A ${company.acronym} field team will contact you (or simply show up) on the installation day. Make sure someone responsible is present at the property with access to the meter installation point. Have your CNIC and Tracking ID ready for verification. The installation itself usually takes a few hours.`,
          },
          {
            status: "Connection Done / Commercial",
            badge: "✅ You're live!",
            badgeColor: "#d1fae5",
            badgeText: "#245840",
            meaning: `Your electricity meter is installed and your new ${company.acronym} connection is active. The meter has been read and your account is now live in the ${company.acronym} billing system. Your first electricity bill will arrive in the next monthly billing cycle. On installation day, physically note down the meter serial number (printed on the meter body) and the initial reading shown on the display. This is your proof in case of any billing dispute later.`,
          },
        ].map(({ status, badge, badgeColor, badgeText, meaning }) => (
          <div key={status} style={{ ...tealAccentCard, marginBottom: "1.1rem" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: ".75rem", flexWrap: "wrap", marginBottom: ".5rem" }}>
              <p style={{ fontWeight: 700, color: "var(--ink)", margin: 0, fontSize: ".97rem" }}>{status}</p>
              <span style={{ background: badgeColor, color: badgeText, fontSize: ".75rem", fontWeight: 700, padding: ".2rem .65rem", borderRadius: "999px", whiteSpace: "nowrap" }}>{badge}</span>
            </div>
            <p style={{ color: "var(--text-2)", lineHeight: 1.8, margin: 0, fontSize: ".9rem" }}>{meaning}</p>
          </div>
        ))}


        {/* ── PROCESSING TIMES ── */}
        <h2 style={h2Style}>Realistic Timeline: How Long Each Stage Actually Takes</h2>
        <p style={leadStyle}>
          One of the most common frustrations is not knowing whether a delay is normal or something is actually wrong.
          Here are honest, realistic timeframes for each stage of a typical {company.acronym} application.
        </p>
        <div style={{ overflowX: "auto" }}>
          <table style={{ width: "100%", borderCollapse: "collapse", fontSize: ".88rem" }}>
            <thead>
              <tr style={{ background: "var(--ink)", color: "#fff" }}>
                <th style={{ padding: ".65rem 1rem", textAlign: "left", fontWeight: 600, whiteSpace: "nowrap" }}>Stage</th>
                <th style={{ padding: ".65rem 1rem", textAlign: "left", fontWeight: 600, whiteSpace: "nowrap" }}>Typical Duration</th>
                <th style={{ padding: ".65rem 1rem", textAlign: "left", fontWeight: 600 }}>What Affects Speed</th>
              </tr>
            </thead>
            <tbody>
              {[
                ["Application submission → Review", "3–7 working days", "Completeness and quality of documents submitted"],
                ["Review → Survey scheduling", "7–15 working days", "Availability of survey engineers in your area"],
                ["Survey → Demand Notice", "5–14 working days", "Complexity of connection, report backlog"],
                ["DN issuance → Payment processing", "1–3 working days after bank payment", "How quickly you upload the receipt"],
                ["Payment → Work Order", "7–14 working days", "Material availability, crew workload"],
                ["Work Order → Meter installation", "2–7 working days", "Crew schedule and site accessibility"],
              ].map(([stage, duration, factors], i) => (
                <tr key={stage} style={{ background: i % 2 === 0 ? "var(--bg-alt)" : "var(--surface)", borderBottom: "1px solid var(--border)" }}>
                  <td style={{ padding: ".6rem 1rem", color: "var(--text)", fontWeight: 500, lineHeight: 1.5 }}>{stage}</td>
                  <td style={{ padding: ".6rem 1rem", color: "var(--accent)", fontWeight: 700, whiteSpace: "nowrap" }}>{duration}</td>
                  <td style={{ padding: ".6rem 1rem", color: "var(--text-2)", lineHeight: 1.5 }}>{factors}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p style={{ ...leadStyle, marginTop: "1rem", fontSize: ".88rem" }}>
          The total process from submission to live connection typically takes <strong>45 to 90 days</strong> for a
          standard domestic connection — faster if you respond promptly at each step, slower if surveys are delayed or
          the demand notice sits unpaid. {company.regionalNote} Your own speed at the payment and upload stages is
          still the biggest factor you can personally control.
        </p>

        {/* ── WHAT TO DO AT EACH STAGE ── */}
        <h2 style={h2Style}>Your Action Checklist at Every Stage</h2>
        <p style={leadStyle}>
          Most delays in {company.acronym} applications are caused by the applicant missing a cue to act.
          Bookmark this checklist and go through it every time your status changes.
        </p>
        {[
          { stage: "Just submitted", icon: "📝", actions: [`Save your Tracking ID in your phone, a screenshot, and on paper`, `Confirm your registered mobile number is reachable — ${company.acronym} will call if documents need clarification`, "Check status again in 3–5 days"] },
          { stage: "Document review in progress", icon: "🔍", actions: ["Keep original CNIC, property documents, and neighbour's bill accessible", "If you receive a call from an unknown number, pick up — it may be the review officer", "Do not resubmit — wait for the status to change first"] },
          { stage: "Survey pending", icon: "🏗️", actions: ["Clear the area near your proposed meter location", "Make sure an adult representative will be home on the expected survey date", "If you have a large property, mark the boundary clearly"] },
          { stage: "Demand Notice issued", icon: "💸", actions: ["Print Demand Notice immediately (use the Print Demand Notice tool on this site)", "Go to the bank listed on the notice and pay the full amount shown", "After payment, photograph the receipt and upload it same day using the Upload DN tool"] },
          { stage: "Payment uploaded", icon: "📤", actions: ["Wait 1–3 banking days for payment verification", "If status doesn't update in 4 days, call the helpline with your Tracking ID", "Prepare your CNIC for the upcoming installation visit"] },
          { stage: "Work order issued", icon: "⚙️", actions: ["Ensure someone is always at the property — the team may arrive without advance notice", "Keep the CNIC and Tracking ID physically handy for the crew", "Clear obstructions from the outdoor meter location and the path from the pole to your board"] },
          { stage: "Connection done", icon: "✅", actions: ["Note the meter serial number and opening reading immediately", "Take a clear photo of the installed meter on day one", "Expect your first bill in the next billing cycle — check it against your reading"] },
        ].map(({ stage, icon, actions }) => (
          <div key={stage} style={{ ...cardStyle, marginBottom: ".9rem" }}>
            <p style={{ fontWeight: 700, color: "var(--ink)", margin: "0 0 .6rem", fontSize: ".97rem" }}>{icon} {stage}</p>
            <ul style={{ margin: 0, paddingLeft: "1.35rem", color: "var(--text-2)", lineHeight: 2, fontSize: ".88rem" }}>
              {actions.map((a) => <li key={a}>{a}</li>)}
            </ul>
          </div>
        ))}

        {/* ── COMMON PROBLEMS & FIXES ── */}
        <h2 style={h2Style}>Common Problems & How to Fix Them</h2>
        <p style={leadStyle}>
          Thousands of {company.acronym} applicants run into the same handful of issues every year.
          Here's what they are and exactly how to resolve each one.
        </p>
        {[
          {
            problem: "Status stuck for over 2 weeks with no change",
            fix: `Call the ${company.acronym} helpline at ${company.helpline ?? "the official helpline number"} and quote your Tracking ID. Ask which department is currently processing your case and the expected timeline. In many cases, a single follow-up call is enough to get things moving again.`,
          },
          {
            problem: "Got \"Documents Incomplete\" or application sent back",
            fix: "Re-read the rejection note carefully — it should specify the exact document or details that were missing. Re-submit only those corrected items. The most common issues are: CNIC copies not properly attested, blurry scans, or property documents that don't match the applicant's name exactly.",
          },
          {
            problem: "Survey team visited but no one was home",
            fix: `Contact ${company.acronym} through the helpline and request a re-survey. Provide your Tracking ID. A re-survey adds at least 7–14 days to your timeline, so register a secondary mobile number at the office in case of scheduling calls.`,
          },
          {
            problem: "Demand Notice expired before payment",
            fix: `Visit the nearest ${company.acronym} subdivision office with your original Tracking ID and CNIC. Request a fresh Demand Notice. This is a known situation and the office will re-issue it — but you may need to wait 3–7 days for the new DN to appear in the system.`,
          },
          {
            problem: "Payment made but status still shows \"DN Issued\" after 4 days",
            fix: `This usually means the payment receipt hasn't been uploaded yet. Log into the portal and upload your bank receipt via the Upload Demand Notice tool. If you already uploaded it and the status hasn't changed in 5 days, call the helpline with your payment date, bank name, and UTR/transaction number.`,
          },
        ].map(({ problem, fix }) => (
          <div key={problem} style={{ ...cardStyle, marginBottom: ".9rem", borderTop: "3px solid #f97316" }}>
            <p style={{ fontWeight: 700, color: "#7E2C22", margin: "0 0 .45rem", fontSize: ".93rem" }}>❌ Problem: {problem}</p>
            <p style={{ color: "var(--text-2)", lineHeight: 1.8, margin: 0, fontSize: ".88rem" }}><strong style={{ color: "var(--accent)" }}>✔ Fix:</strong> {fix}</p>
          </div>
        ))}


        {/* ── ABOUT COMPANY ── */}
        <h2 style={h2Style}>About {company.name} ({company.acronym})</h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))", gap: "1rem" }}>
          <div style={cardStyle}>
            <p style={{ fontWeight: 700, color: "var(--ink)", margin: "0 0 .4rem", fontSize: ".93rem" }}><span aria-hidden="true">🏢</span>{" "}Company Overview</p>
            <p style={{ color: "var(--text-2)", lineHeight: 1.8, margin: 0, fontSize: ".88rem" }}>
              {company.name} is one of Pakistan's electricity distribution companies operating as a WAPDA successor entity.
              Regulated by NEPRA, {company.acronym} is responsible for the supply, distribution, and connection services
              for domestic, commercial, industrial, and agricultural consumers across its territory.
            </p>
          </div>
          <div style={cardStyle}>
            <p style={{ fontWeight: 700, color: "var(--ink)", margin: "0 0 .4rem", fontSize: ".93rem" }}><span aria-hidden="true">📍</span>{" "}Service Areas</p>
            <p style={{ color: "var(--text-2)", lineHeight: 1.8, margin: 0, fontSize: ".88rem" }}>
              {company.regions.join(", ")} and surrounding districts. {company.acronym} manages electricity infrastructure
              and new connection requests for all towns, union councils, and rural areas within these regions.
            </p>
          </div>
          {company.helpline && (
            <div style={{ ...cardStyle, background: "var(--accent-wash)", border: "1px solid rgba(14,165,164,.25)" }}>
              <p style={{ fontWeight: 700, color: "var(--ink)", margin: "0 0 .4rem", fontSize: ".93rem" }}><span aria-hidden="true">📞</span>{" "}Customer Helpline</p>
              <p style={{ color: "var(--text-2)", lineHeight: 1.8, margin: "0 0 .6rem", fontSize: ".88rem" }}>
                For application status queries, demand notice issues, billing complaints, or to escalate a stalled application:
              </p>
              <a href={`tel:${company.helpline}`} style={{ color: "var(--accent)", fontWeight: 700, fontSize: "1.05rem" }}>{company.helpline}</a>
            </div>
          )}
        </div>

        {/* ── FAQ ── */}
        <h2 style={h2Style}>Frequently Asked Questions</h2>
        <p style={leadStyle}>Real questions from {company.acronym} applicants — answered clearly.</p>
        <div style={{ display: "flex", flexDirection: "column", gap: ".6rem" }}>
          {faqs.map((faq) => (
            <details key={faq.question} style={{ background: "var(--surface)", borderRadius: "var(--r-sm)", border: "1px solid var(--border-2)", boxShadow: "var(--sh-xs)" }}>
              <summary style={{ padding: ".85rem 1.1rem", fontWeight: 600, cursor: "pointer", color: "var(--ink)", fontSize: ".92rem", lineHeight: 1.55, listStyle: "none", display: "flex", justifyContent: "space-between", alignItems: "center", gap: ".5rem" }}>
                <span>{faq.question}</span>
                <span style={{ color: "var(--accent)", flexShrink: 0, fontSize: "1.1rem" }}>+</span>
              </summary>
              <p style={{ padding: ".25rem 1.1rem 1rem", color: "var(--text-2)", lineHeight: 1.85, margin: 0, fontSize: ".9rem", borderTop: "1px solid var(--border)" }}>
                {faq.answer}
              </p>
            </details>
          ))}
        </div>

        {/* ── RELATED SERVICES ── */}
        <h2 style={h2Style}>More {company.acronym} Services on CheckBills.net</h2>
        <p style={leadStyle}>Everything else you might need during your {company.acronym} connection process — all in one place.</p>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(195px, 1fr))", gap: ".85rem" }}>
          {[
            { href: `/${disco}-new-connection`, icon: "⚡", label: `${company.acronym} New Connection`, desc: "Apply for a fresh meter" },
            { href: `/${disco}-change-application`, icon: "🔄", label: `${company.acronym} Change Application`, desc: "Name, tariff, or load" },
            { href: `/enc-services/print-demand-notice`, icon: "📄", label: "Print Demand Notice", desc: "Download your DN" },
            { href: `/enc-services/pay-demand-notice`, icon: "💳", label: "Pay Demand Notice", desc: "Online payment (LESCO)" },
            { href: `/enc-services/upload-demand-notice`, icon: "📤", label: "Upload Payment Receipt", desc: "After bank payment" },
            { href: `/enc-services`, icon: "🏠", label: "All Services", desc: "Full service directory" },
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
            <p style={{ margin: 0, color: "var(--text-3)", fontSize: ".82rem" }}>This page is also available in Urdu for {company.urduAcronym} customers.</p>
          </div>
          <Link href={`/ur/${disco}-track-application`} style={{ background: "var(--accent)", color: "#fff", padding: ".55rem 1.25rem", borderRadius: "var(--r-full)", fontWeight: 700, fontSize: ".88rem", textDecoration: "none", whiteSpace: "nowrap" }}>
            اردو →
          </Link>
        </div>

        {/* ── ADS ── */}
      </div>
    </>
  );
}
