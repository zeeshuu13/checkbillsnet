/** Dedupe and cap at exactly `limit` (default 100). */
export function uniqueKeywords(
  candidates: string[],
  limit = 100
): string[] {
  const seen = new Set<string>();
  const out: string[] = [];
  for (const raw of candidates) {
    const k = raw.trim().replace(/\s+/g, " ");
    if (!k || seen.has(k)) continue;
    seen.add(k);
    out.push(k);
    if (out.length >= limit) break;
  }
  return out;
}
