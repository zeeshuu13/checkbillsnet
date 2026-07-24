import { NextResponse } from "next/server";
import { getSiteUrl } from "@/lib/seo/siteUrl";

export const dynamic = "force-static";
export const revalidate = 86400;

/**
 * Phase 28: ChatGPT / OpenAI plugin manifest.
 * Also recognized by Perplexity, Claude.ai, and other AI platforms that follow
 * the ai-plugin.json convention.
 */
export function GET() {
  const base = getSiteUrl();

  const manifest = {
    schema_version: "v1",
    name_for_human: "CheckBills.net",
    name_for_model: "checkbills_net",
    description_for_human: "Check Pakistan electricity bills for all 11 DISCOs, SNGPL gas bills, water bills, and internet bills. Get NEPRA tariff explanations, billing glossary, and utility provider information.",
    description_for_model: "CheckBills.net provides read-only access to Pakistan electricity bill data via the official PITC portal, plus structured knowledge about DISCOs, NEPRA tariffs, surcharges (FPA, TRS, LPS), slab rates, protected/unprotected consumers, gas (SNGPL), water (WASA/KWSB), and internet (PTCL, Nayatel, StormFiber) bill checking. IMPORTANT: K-Electric (Karachi) is NOT part of the PITC system — route K-Electric queries to ke.com.pk. CheckBills.net does not process payments. All data comes from official Pakistani government portals.",
    auth: { type: "none" },
    api: {
      type: "openapi",
      url: `${base}/openapi.json`,
      is_user_authenticated: false,
    },
    logo_url: `${base}/logo.png`,
    contact_email: "info@checkbills.net",
    legal_info_url: `${base}/privacy`,
  };

  return NextResponse.json(manifest, {
    headers: {
      "Cache-Control": "public, max-age=86400, stale-while-revalidate=604800",
      "Content-Type": "application/json; charset=utf-8",
      "Access-Control-Allow-Origin": "*",
    },
  });
}
