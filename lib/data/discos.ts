/**
 * Pakistani electricity distribution companies on PITC (bill.pitc.com.pk).
 * Logo paths follow `/images/companies/{id}/{id}Logo.png`.
 * Each `pitcBillPath` is fetched in-app with the same API flow (session + POST).
 */

export type Disco = {
  id: string;
  name: string;
  acronym: string;
  /** e.g. `mepcobill` → https://bill.pitc.com.pk/mepcobill */
  pitcBillPath: string;
  /** Cities / districts served by this DISCO */
  regions: string[];
};

export const DISCOS: Disco[] = [
  {
    id: "lesco",
    name: "Lahore Electric Supply Company",
    acronym: "LESCO",
    pitcBillPath: "lescobill",
    regions: ["Lahore", "Kasur", "Okara", "Sheikhupura", "Nankana Sahib"],
  },
  {
    id: "gepco",
    name: "Gujranwala Electric Power Company",
    acronym: "GEPCO",
    pitcBillPath: "gepcobill",
    regions: ["Gujranwala", "Sialkot", "Gujrat", "Hafizabad", "Mandi Bahauddin", "Narowal"],
  },
  {
    id: "fesco",
    name: "Faisalabad Electric Supply Company",
    acronym: "FESCO",
    pitcBillPath: "fescobill",
    regions: ["Faisalabad", "Sargodha", "Jhang", "Toba Tek Singh", "Chiniot", "Khushab"],
  },
  {
    id: "iesco",
    name: "Islamabad Electric Supply Company",
    acronym: "IESCO",
    pitcBillPath: "iescobill",
    regions: ["Islamabad", "Rawalpindi", "Attock", "Chakwal", "Jhelum"],
  },
  {
    id: "mepco",
    name: "Multan Electric Power Company",
    acronym: "MEPCO",
    pitcBillPath: "mepcobill",
    regions: ["Multan", "Bahawalpur", "Dera Ghazi Khan", "Sahiwal", "Vehari", "Lodhran", "Khanewal", "Muzaffargarh", "Rahim Yar Khan", "Bahawalnagar"],
  },
  {
    id: "pesco",
    name: "Peshawar Electric Supply Company",
    acronym: "PESCO",
    pitcBillPath: "pescobill",
    regions: ["Peshawar", "Mardan", "Swat", "Dir", "Chitral", "Charsadda", "Nowshera", "Kohat", "Bannu", "Dera Ismail Khan"],
  },
  {
    id: "hazeco",
    name: "Hazara Electric Supply Company",
    acronym: "HAZECO",
    pitcBillPath: "hazecobill",
    regions: ["Abbottabad", "Mansehra", "Haripur", "Battagram", "Kohistan", "Tor Ghar"],
  },
  {
    id: "hesco",
    name: "Hyderabad Electric Supply Company",
    acronym: "HESCO",
    pitcBillPath: "hescobill",
    regions: ["Hyderabad", "Nawabshah", "Mirpurkhas", "Badin", "Tando Adam", "Shaheed Benazirabad"],
  },
  {
    id: "sepco",
    name: "Sukkur Electric Power Company",
    acronym: "SEPCO",
    pitcBillPath: "sepcobill",
    regions: ["Sukkur", "Larkana", "Jacobabad", "Shikarpur", "Kashmore", "Khairpur"],
  },
  {
    id: "qesco",
    name: "Quetta Electric Supply Company",
    acronym: "QESCO",
    pitcBillPath: "qescobill",
    regions: ["Quetta", "Gwadar", "Sibi", "Turbat", "Zhob", "Khuzdar", "Chaman", "Kalat"],
  },
  {
    id: "tesco",
    name: "Tribal Electric Supply Company",
    acronym: "TESCO",
    pitcBillPath: "tescobill",
    regions: ["Khyber", "Mohmand", "Bajaur", "Kurram", "North Waziristan", "South Waziristan"],
  },
];

/**
 * The company's own logo, served from this origin.
 *
 * These are the real DISCO marks — people scanning eleven similar names spot their own company by
 * its logo far faster than by an acronym. They are copied locally by
 * `scripts/fetch-disco-logos.mjs` rather than hotlinked from `bill.pitc.com.pk`, which used to
 * report every visitor to a third-party server before they had asked for anything and broke
 * whenever PITC reorganised its asset paths.
 */
export function discoLogoUrl(id: string): string {
  return `/disco/${id}.png`;
}

/** Valid `disco` query values (same as each `pitcBillPath`). */
export const PITC_BILL_PATH_SET = new Set(DISCOS.map((d) => d.pitcBillPath));

/** `disco` query: defaults to mepcobill; returns null if invalid. */
export function resolvePitcBillPath(
  raw: string | null | undefined
): string | null {
  const path = (raw?.trim() || "mepcobill").toLowerCase();
  if (PITC_BILL_PATH_SET.has(path)) return path;
  return null;
}

/** Public URLs use `/{id}-bill-check` (see `lib/seo/billCheck.ts`). `id` matches this slug. */
export function getDiscoBySlug(slug: string): Disco | undefined {
  const s = slug.trim().toLowerCase();
  return DISCOS.find((d) => d.id === s);
}
