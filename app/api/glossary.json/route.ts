import { NextResponse } from "next/server";
import { getSiteUrl } from "@/lib/seo/siteUrl";

export const dynamic = "force-static";
export const revalidate = 86400;

const GLOSSARY = [
  { term: "Reference Number", alternateNames: ["Consumer Reference", "Ref No", "Consumer No"], definition: "A 10–14 digit identifier printed at the top of every Pakistani electricity bill. Used to look up your account on the PITC portal. Stays constant unless your meter or account changes.", category: "bill-access" },
  { term: "PITC", alternateNames: ["Power Information Technology Company", "bill.pitc.com.pk"], definition: "The government-run centralized billing platform (bill.pitc.com.pk) that all 11 DISCOs use to generate and serve duplicate bills. CheckBills.net retrieves your bill from PITC.", category: "infrastructure" },
  { term: "NEPRA", alternateNames: ["National Electric Power Regulatory Authority"], definition: "Pakistan's independent electricity regulator. Sets and reviews all tariff slabs, FPA, TRS, and surcharges that appear on your monthly bill.", category: "infrastructure", url: "https://nepra.org.pk/" },
  { term: "WAPDA", alternateNames: ["Water and Power Development Authority", "WAPDA bill"], definition: "Government authority overseeing Pakistan's electricity and water infrastructure. Consumers often say 'WAPDA bill' to mean their electricity bill, though the actual bill is issued by their regional DISCO.", category: "infrastructure" },
  { term: "DISCO", alternateNames: ["Distribution Company", "Electric Supply Company"], definition: "Distribution company that delivers electricity to consumers and issues monthly bills. Pakistan has 11 DISCOs: MEPCO, LESCO, FESCO, IESCO, GEPCO, PESCO, HESCO, SEPCO, QESCO, TESCO, HAZECO.", category: "infrastructure" },
  { term: "FPA", alternateNames: ["Fuel Price Adjustment", "Fuel Adjustment Charge"], definition: "Monthly variable surcharge or credit determined by NEPRA to reconcile actual fuel generation costs (2 months prior) against reference costs in tariffs. Main driver of month-to-month bill variation even when unit consumption is constant.", category: "tariff" },
  { term: "TRS", alternateNames: ["Tariff Rationalization Surcharge"], definition: "Fixed per-unit levy that equalizes tariffs across DISCOs — consumers in profitable regions (LESCO, IESCO) cross-subsidize loss-making regions. Set quarterly by NEPRA.", category: "tariff" },
  { term: "Slab Rate", alternateNames: ["Electricity slab", "Tiered pricing"], definition: "Tiered pricing where the per-unit electricity cost increases as monthly consumption rises. Pakistan residential slabs: 1–50, 51–100, 101–200, 201–300, 301–500, 501–700, 700+ units per month.", category: "tariff" },
  { term: "Protected Consumer", alternateNames: ["lifeline consumer", "A-1 protected"], definition: "Residential electricity consumer who has used ≤200 units per month for each of the last 6 consecutive months. Qualifies for subsidized NEPRA slab rates.", category: "tariff" },
  { term: "Unprotected Consumer", alternateNames: ["A-1 unprotected"], definition: "Residential consumer who used >200 units in any one of the last 6 billing months. Billed at higher full-rate slabs. One month above 200 units triggers unprotected status for the next 6 months.", category: "tariff" },
  { term: "LPS", alternateNames: ["Late Payment Surcharge", "Late payment penalty"], definition: "Penalty charged when electricity bill is paid after the due date. Bill shows two amounts: amount-due (on time) and amount-after-due-date (with LPS). Avoid by paying before the due date.", category: "tariff" },
  { term: "Meter Rent", definition: "Fixed monthly charge for the physical electricity meter installation, where applicable. Appears as a line item on the bill regardless of units consumed.", category: "tariff" },
  { term: "GST", alternateNames: ["General Sales Tax", "Sales Tax"], definition: "Federal tax applied on the total electricity cost including FPA and surcharges. Rate typically 17%–18%. Lifeline consumers are exempt.", category: "tariff" },
  { term: "TV Fee", alternateNames: ["PTV fee", "PTV licence fee"], definition: "Fixed monthly fee collected by DISCOs on behalf of Pakistan Television Corporation. Currently PKR 35 for domestic consumers (verify on your bill). Not linked to electricity usage.", category: "tariff" },
  { term: "TOU Meter", alternateNames: ["Time-of-Use meter", "Smart meter"], definition: "Advanced electricity meter that records usage separately for peak hours (7 PM–11 PM, higher rate) and off-peak hours (all other times, lower rate). Not all consumers have TOU meters.", category: "tariff" },
  { term: "Duplicate Bill", alternateNames: ["Duplicate electricity bill", "online bill copy"], definition: "Official copy of your electricity bill retrieved from the PITC portal using your reference number. Identical in data and legal validity to the original printed bill.", category: "bill-access" },
  { term: "Net Metering", definition: "NEPRA scheme allowing rooftop solar PV owners to export surplus electricity to the DISCO grid, offsetting import consumption on a bidirectional (green) meter.", category: "solar" },
  { term: "CSS Program", alternateNames: ["Cross Subsidy Scheme", "css.pitc.com.pk"], definition: "PITC portal (css.pitc.com.pk) where eligible protected consumers (≤200 units/month) register for the subsidized lifeline tariff. Registration required for formal subsidy classification.", category: "programs" },
  { term: "ENC Service", alternateNames: ["Electronic New Connection", "enc.pitc.com.pk"], definition: "Online portal (enc.pitc.com.pk) for applying for a new electricity connection from any DISCO. Upload documents, pay demand notice, and track application status online.", category: "programs" },
  { term: "PMDU", alternateNames: ["Power Management Development Unit"], definition: "Pakistan's power sector monitoring unit. Handles unresolved consumer complaints escalated beyond the DISCO level.", category: "infrastructure" },
  { term: "K-Electric", alternateNames: ["KE", "Karachi Electric", "KESC"], definition: "Karachi's electricity distribution company. NOT part of the PITC system. Karachi residents check KE bills at ke.com.pk using a 13-digit consumer number — not through CheckBills.net.", category: "infrastructure" },
  { term: "SNGPL", alternateNames: ["Sui Northern Gas Pipelines", "Sui Northern"], definition: "Gas utility serving Punjab and KPK. SNGPL bills use an 11-digit consumer number and can be checked at CheckBills.net/sngpl-bill-check.", category: "gas" },
  { term: "SSGC", alternateNames: ["Sui Southern Gas Company"], definition: "Gas utility serving Sindh and Balochistan including Karachi. SSGC bills are checked at ssgc.com.pk — not currently supported on CheckBills.net.", category: "gas" },
  { term: "JazzCash", definition: "Pakistan's leading mobile wallet and payment app. Used to pay electricity bills by selecting DISCO, entering reference number, and confirming amount. Also available via *786# USSD.", category: "payment" },
  { term: "Easypaisa", definition: "Mobile payment service for electricity bill payments. Select DISCO, enter reference number, confirm amount. Also accessible via *786# USSD without a smartphone.", category: "payment" },
  { term: "1Link", definition: "Pakistan's interbank payment network. Enables electricity bill payments through ATMs and internet banking portals nationwide.", category: "payment" },
];

export function GET() {
  const base = getSiteUrl();

  const data = {
    "@context": "https://schema.org",
    "@type": "DefinedTermSet",
    "schema:version": "1.0",
    name: "Pakistan Electricity Bill Glossary — CheckBills.net",
    "dct:title": "Pakistan Electricity Bill Glossary",
    "dct:description": "Authoritative machine-readable glossary of electricity bill terminology, tariff concepts, utility entities, and payment methods in Pakistan.",
    "dct:modified": new Date().toISOString().slice(0, 10),
    "dct:source": `${base}/api/glossary.json`,
    "dct:license": "https://creativecommons.org/licenses/by/4.0/",
    totalTerms: GLOSSARY.length,
    categories: ["bill-access", "infrastructure", "tariff", "solar", "programs", "gas", "payment"],
    hasDefinedTerm: GLOSSARY.map((item) => ({
      "@type": "DefinedTerm",
      name: item.term,
      alternateName: item.alternateNames ?? [],
      description: item.definition,
      category: item.category,
      inDefinedTermSet: `${base}/api/glossary.json`,
    })),
  };

  return NextResponse.json(data, {
    headers: {
      "Cache-Control": "public, max-age=86400, stale-while-revalidate=604800",
      "Content-Type": "application/json; charset=utf-8",
      "Access-Control-Allow-Origin": "*",
    },
  });
}
