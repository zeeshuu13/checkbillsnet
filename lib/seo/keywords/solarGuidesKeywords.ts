import { uniqueKeywords } from "@/lib/seo/keywords/unique";

const POOL = [
  "Pakistan solar electricity",
  "NEPRA net metering Pakistan",
  "solar tariff Pakistan",
  "commercial electricity tariff Pakistan",
  "industrial electricity tariff Pakistan",
  "rooftop solar Pakistan",
  "solar PV Pakistan",
  "solar panels Pakistan",
  "solar inverter Pakistan",
  "grid tie solar Pakistan",
  "hybrid solar Pakistan",
  "electricity bill solar savings",
  "DISCO solar consumer",
  "WAPDA solar context",
  "renewable energy Pakistan",
  "alternative energy NEPRA",
  "solar net metering bill",
  "solar self consumption",
  "peak hours solar",
  "solar maintenance Pakistan",
  "solar safety AC DC",
  "solar financing Pakistan",
  "CheckBills.net solar guide",
] as const;

/** SEO keywords for `/guides/solar/[slug]` pages. */
export function buildSolarGuideKeywords(title: string, slug: string): string[] {
  const fromSlug = slug.replace(/-/g, " ");
  return uniqueKeywords([title, fromSlug, ...POOL]);
}
