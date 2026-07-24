import { NextResponse } from "next/server";
import { DISCOS } from "@/lib/data/discos";
import { getSiteUrl } from "@/lib/seo/siteUrl";

export const dynamic = "force-static";
export const revalidate = 86400;

const DISCO_META: Record<string, {
  province: string; hq: string; helpline: string;
  wikipedia: string; established: string; ceo?: string;
}> = {
  mepco:  { province: "Punjab", hq: "Multan", helpline: "080066006", wikipedia: "https://en.wikipedia.org/wiki/Multan_Electric_Power_Company", established: "1998" },
  lesco:  { province: "Punjab", hq: "Lahore", helpline: "111-000-118", wikipedia: "https://en.wikipedia.org/wiki/Lahore_Electric_Supply_Company", established: "1998" },
  fesco:  { province: "Punjab", hq: "Faisalabad", helpline: "041-9210270", wikipedia: "https://en.wikipedia.org/wiki/Faisalabad_Electric_Supply_Company", established: "1998" },
  gepco:  { province: "Punjab", hq: "Gujranwala", helpline: "055-9200371", wikipedia: "https://en.wikipedia.org/wiki/Gujranwala_Electric_Power_Company", established: "1998" },
  iesco:  { province: "Punjab / Federal Capital", hq: "Islamabad", helpline: "051-9252600", wikipedia: "https://en.wikipedia.org/wiki/Islamabad_Electric_Supply_Company", established: "1998" },
  pesco:  { province: "Khyber Pakhtunkhwa", hq: "Peshawar", helpline: "091-9210074", wikipedia: "https://en.wikipedia.org/wiki/Peshawar_Electric_Supply_Company", established: "1998" },
  hazeco: { province: "Khyber Pakhtunkhwa (Hazara)", hq: "Abbottabad", helpline: "0992-9310099", wikipedia: "https://en.wikipedia.org/wiki/Hazara_Electric_Supply_Company", established: "2017" },
  hesco:  { province: "Sindh", hq: "Hyderabad", helpline: "022-9200368", wikipedia: "https://en.wikipedia.org/wiki/Hyderabad_Electric_Supply_Company", established: "1998" },
  sepco:  { province: "Sindh (Upper)", hq: "Sukkur", helpline: "071-9310099", wikipedia: "https://en.wikipedia.org/wiki/Sukkur_Electric_Power_Company", established: "1998" },
  qesco:  { province: "Balochistan", hq: "Quetta", helpline: "081-9202280", wikipedia: "https://en.wikipedia.org/wiki/Quetta_Electric_Supply_Company", established: "1998" },
  tesco:  { province: "Former FATA / Tribal Districts", hq: "Peshawar", helpline: "091-9210800", wikipedia: "https://en.wikipedia.org/wiki/Tribal_Electric_Supply_Company", established: "2002" },
};

export function GET() {
  const base = getSiteUrl();
  const data = {
    "@context": "https://schema.org",
    "schema:version": "1.0",
    "dct:title": "Pakistan DISCO Registry — CheckBills.net",
    "dct:description": "Machine-readable registry of all 11 electricity distribution companies (DISCOs) in Pakistan operating under WAPDA/NEPRA and billing through PITC.",
    "dct:modified": new Date().toISOString().slice(0, 10),
    "dct:source": `${base}/api/discos.json`,
    "dct:license": "https://creativecommons.org/licenses/by/4.0/",
    discos: DISCOS.map((d) => {
      const m = DISCO_META[d.id];
      return {
        id: `${base}/${d.id}-bill-check#entity`,
        type: "Organization",
        "@id": `https://www.wikidata.org/wiki/${d.id}`,
        acronym: d.acronym,
        name: d.name,
        province: m?.province ?? "Pakistan",
        headquarters: m?.hq,
        helpline: m?.helpline,
        established: m?.established,
        billingPortal: `https://bill.pitc.com.pk/${d.pitcBillPath}`,
        checkBillsPage: `${base}/${d.id}-bill-check`,
        regulator: "NEPRA",
        parent: "WAPDA",
        billingPlatform: "PITC (bill.pitc.com.pk)",
        referenceNumberDigits: "10–14",
        serviceAreas: d.regions,
        wikipedia: m?.wikipedia,
        sameAs: [m?.wikipedia].filter(Boolean),
      };
    }),
  };

  return NextResponse.json(data, {
    headers: {
      "Cache-Control": "public, max-age=86400, stale-while-revalidate=604800",
      "Content-Type": "application/json; charset=utf-8",
      "Access-Control-Allow-Origin": "*",
    },
  });
}
