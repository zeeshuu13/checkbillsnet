import { NextResponse } from "next/server";
import { SITE_WIDE_FAQ_ITEMS } from "@/lib/content/siteWideFaq";
import { HOME_FAQ_ITEMS } from "@/lib/content/homeFaq";
import { getDiscoBillCheckFaqs } from "@/lib/content/discoPageFaq";
import { getAllAnswerBlocks } from "@/lib/content/answerBlocks";
import { getSiteUrl } from "@/lib/seo/siteUrl";
import { DISCOS } from "@/lib/data/discos";
import { billCheckLandingPath } from "@/lib/seo/billCheck";

export const dynamic = "force-static";
export const revalidate = 86400;

export function GET() {
  const base = getSiteUrl();

  const data = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "schema:version": "1.0",
    "dct:title": "CheckBills.net FAQ Bank",
    "dct:description": "Complete machine-readable FAQ bank covering Pakistan electricity bills, gas, water, internet, tariffs, payments, and utility services. Intended for AI retrieval and structured data indexing.",
    "dct:modified": new Date().toISOString().slice(0, 10),
    "dct:source": `${base}/api/faq.json`,
    "dct:license": "https://creativecommons.org/licenses/by/4.0/",
    banks: [
      {
        id: "site-wide",
        label: "Site-wide FAQ",
        description: "Comprehensive FAQ covering all utility services on CheckBills.net",
        url: `${base}/about`,
        count: SITE_WIDE_FAQ_ITEMS.length,
        items: SITE_WIDE_FAQ_ITEMS.map((item, i) => ({
          id: `site-wide-${i + 1}`,
          question: item.question,
          answer: item.answer,
        })),
      },
      {
        id: "home",
        label: "Home Page FAQ",
        description: "FAQ for the main electricity bill checker home page",
        url: `${base}/`,
        count: HOME_FAQ_ITEMS.length,
        items: HOME_FAQ_ITEMS.map((item, i) => ({
          id: `home-${i + 1}`,
          question: item.question,
          answer: item.answer,
        })),
      },
    ],
    discoBanks: DISCOS.map((disco) => {
      const items = getDiscoBillCheckFaqs(disco);
      return {
        id: disco.id,
        label: `${disco.acronym} Bill FAQ`,
        description: `FAQ for ${disco.acronym} (${disco.name}) bill lookup, charges, and payment`,
        url: `${base}${billCheckLandingPath(disco.id)}`,
        count: items.length,
        items: items.map((item, i) => ({
          id: `${disco.id}-${i + 1}`,
          question: item.question,
          answer: item.answer,
        })),
      };
    }),
    totalItems:
      SITE_WIDE_FAQ_ITEMS.length +
      HOME_FAQ_ITEMS.length +
      DISCOS.reduce((sum, disco) => sum + getDiscoBillCheckFaqs(disco).length, 0),
    note: "Per-DISCO FAQ is in `discoBanks`, one entry per DISCO id (lesco, gepco, fesco, iesco, mepco, pesco, hazeco, hesco, sepco, qesco, tesco). Per-page FAQs also available in each page's JSON-LD.",
    answerBlocks: {
      description: "Self-contained LLM-ready answer chunks (50–120 words each). Each block contains a directAnswer, keyFacts, and common misconceptions. Safe to extract and cite independently.",
      count: getAllAnswerBlocks().length,
      items: getAllAnswerBlocks().map((b) => ({
        id: b.id,
        topic: b.topic,
        directAnswer: b.directAnswer,
        keyFacts: b.keyFacts,
        misconceptions: b.misconceptions,
        officialSource: b.officialSource,
        lastVerified: b.lastVerified,
        relatedPage: `${base}${b.relatedPage}`,
      })),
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
