import { DISCOS } from "@/lib/data/discos";

/** URL segment e.g. `mepco-bill-check` → `mepco` */
export function discoIdFromBillCheckSegment(segment: string): string | null {
  const s = segment.trim().toLowerCase();
  if (!s.endsWith("-bill-check")) return null;
  const id = s.slice(0, -"-bill-check".length);
  return DISCOS.some((d) => d.id === id) ? id : null;
}

export function billCheckSegmentForDiscoId(id: string): string | null {
  const d = DISCOS.find((x) => x.id === id.trim().toLowerCase());
  return d ? `${d.id}-bill-check` : null;
}

export function allBillCheckSegments(): string[] {
  return DISCOS.map((d) => `${d.id}-bill-check`);
}

/** Public URL path, e.g. `/pesco-bill-check` */
export function billCheckLandingPath(id: string): string {
  const seg = billCheckSegmentForDiscoId(id);
  return seg ? `/${seg}` : "/";
}

/** Public URL path for bill result, e.g. `/pesco-bill-check/bill` */
export function billCheckBillPath(id: string): string {
  const seg = billCheckSegmentForDiscoId(id);
  return seg ? `/${seg}/bill` : "/";
}

/** PITC area type: `"U"` for urban (default), `"R"` for rural. */
export type PitcAreaType = "U" | "R";

/**
 * Official PITC bill viewer URL for a given reference number.
 *
 * PITC's `gbill.aspx` expects the reference number and an area type (`U` urban / `R` rural) on
 * the querystring. The request itself must be a **POST** — a cold GET is bounced to a blank
 * redirect page by PITC. The helper just builds the URL; the POSTing is done by the form in
 * {@link BillReadyPanel}.
 */
export function pitcGbillUrl(refno: string, type: PitcAreaType = "U"): string {
  return `https://bill.pitc.com.pk/gbill.aspx?refno=${encodeURIComponent(refno)}&type=${type}`;
}

/** Official PITC customer-id bill viewer URL. Same POST-only rule as {@link pitcGbillUrl}. */
export function pitcCustBillUrl(custid: string): string {
  return `https://bill.pitc.com.pk/custbill.aspx?custid=${encodeURIComponent(custid)}`;
}
