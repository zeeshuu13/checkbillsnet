import { NextResponse } from "next/server";
import { WATER_PROVIDERS } from "@/lib/data/waterProviders";
import { INTERNET_PROVIDERS } from "@/lib/data/internetProviders";
import { getSiteUrl } from "@/lib/seo/siteUrl";

export const dynamic = "force-static";
export const revalidate = 86400;

export function GET() {
  const base = getSiteUrl();

  const data = {
    "@context": "https://schema.org",
    "schema:version": "1.0",
    "dct:title": "CheckBills.net Utility Provider Registry",
    "dct:description": "Machine-readable registry of water and internet utility providers supported by CheckBills.net in Pakistan.",
    "dct:modified": new Date().toISOString().slice(0, 10),
    "dct:source": `${base}/api/providers.json`,
    "dct:license": "https://creativecommons.org/licenses/by/4.0/",
    water: {
      description: "Pakistani water utility providers (WASA authorities and KWSB)",
      count: WATER_PROVIDERS.length,
      providers: WATER_PROVIDERS.map((p) => ({
        id: p.id,
        type: "GovernmentOrganization",
        name: p.fullName,
        acronym: p.acronym,
        city: p.city,
        province: p.province,
        serviceRegion: p.region,
        portalUrl: p.portalUrl,
        helpline: p.helpline,
        email: p.email ?? null,
        accountNumberFormat: p.accountNumberFormat,
        accountNumberDigits: p.accountNumberDigits,
        checkBillsPage: `${base}/water-bill-check/${p.id}`,
        description: p.description,
      })),
    },
    internet: {
      description: "Pakistani internet service providers (ISPs) supported by CheckBills.net",
      count: INTERNET_PROVIDERS.length,
      providers: INTERNET_PROVIDERS.map((p) => ({
        id: p.id,
        type: "Organization",
        name: p.fullName,
        shortName: p.name,
        technology: p.technology,
        type_: p.type,
        coverage: p.coverage,
        cities: p.cities,
        maxSpeed: p.maxSpeed,
        portalUrl: p.portalUrl,
        helpline: p.helpline,
        email: p.email ?? null,
        accountIdFormat: p.accountIdFormat,
        billFrequency: p.billFrequency,
        taxInfo: p.taxInfo,
        checkBillsPage: `${base}/internet-bill-check/${p.id}`,
        description: p.description,
      })),
    },
    gas: {
      description: "Pakistani gas providers (SNGPL and SSGC)",
      providers: [
        {
          id: "sngpl",
          type: "Organization",
          name: "Sui Northern Gas Pipelines Limited",
          acronym: "SNGPL",
          coverage: "Punjab and Khyber Pakhtunkhwa",
          portalUrl: "https://www.sngpl.com.pk/",
          consumerNumberDigits: 11,
          checkBillsPage: `${base}/sngpl-bill-check`,
          sameAs: "https://en.wikipedia.org/wiki/Sui_Northern_Gas_Pipelines",
        },
        {
          id: "ssgc",
          type: "Organization",
          name: "Sui Southern Gas Company",
          acronym: "SSGC",
          coverage: "Sindh and Balochistan",
          portalUrl: "https://www.ssgc.com.pk/",
          note: "SSGC bills are checked directly at ssgc.com.pk — not currently integrated into CheckBills.net",
          sameAs: "https://en.wikipedia.org/wiki/Sui_Southern_Gas_Company",
        },
      ],
    },
  };

  return NextResponse.json(data, {
    headers: {
      "Cache-Control": "public, max-age=86400, stale-while-revalidate=604800",
      "Content-Type": "application/json; charset=utf-8",
      "Access-Control-Allow-Origin": "*",
    },
  });
}
