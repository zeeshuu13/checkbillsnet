import { redirect } from "next/navigation";
import { DISCOS, resolvePitcBillPath } from "@/lib/data/discos";

function digitsOnly(s: string) {
  return s.replace(/\D/g, "");
}

function refOk(ref: string) {
  return ref.length >= 10 && ref.length <= 14;
}

/**
 * Legacy URLs: `/bill?refno=&disco=` → `/{disco}-bill-check` pages.
 */
export default async function LegacyBillRedirect({
  searchParams,
}: {
  searchParams: Promise<{ refno?: string | string[]; disco?: string | string[] }>;
}) {
  const sp = await searchParams;
  const raw = sp.refno;
  const refStr = Array.isArray(raw) ? raw[0] ?? "" : raw ?? "";
  const ref = digitsOnly(refStr);

  const rawDisco = sp.disco;
  const discoParam = Array.isArray(rawDisco) ? rawDisco[0] : rawDisco;
  const pitcPath = resolvePitcBillPath(discoParam ?? null) ?? "mepcobill";
  const slug = DISCOS.find((d) => d.pitcBillPath === pitcPath)?.id ?? "mepco";

  if (!refOk(ref)) {
    redirect(`/${slug}-bill-check`);
  }

  redirect(`/${slug}-bill-check/bill?refno=${encodeURIComponent(ref)}`);
}
