/**
 * Scans rendered pages for words fused to a preceding inline tag — `</strong>word`.
 *
 * JSX silently drops the space in some multi-line cases even when the source clearly has one, so
 * this cannot be caught by reading the JSX. It has to be checked against real output.
 *
 * Usage: node scripts/check-inline-spacing.mjs [baseUrl]
 */
const BASE = process.argv[2] ?? "http://localhost:3060";

const PATHS = [
  "/", "/mepco-bill-check", "/lesco-bill-check", "/privacy", "/tariff", "/pay",
  "/complaints", "/offices", "/blog", "/resources", "/sngpl-bill-check",
  "/water-bill-check", "/internet-bill-check", "/about", "/contact",
];

const RE = /<\/(strong|em|b|i|a|code|span)>(?=[A-Za-z]{2})/g;
let bad = 0;

for (const p of PATHS) {
  let html;
  try {
    const res = await fetch(BASE + p);
    if (!res.ok) { console.log(`${p}: HTTP ${res.status} — skipped`); continue; }
    html = await res.text();
  } catch (e) {
    console.log(`${p}: ${e.message} — skipped`);
    continue;
  }

  const hits = [];
  for (const m of html.matchAll(RE)) {
    // Skip the RSC flight payload at the end of the document — it is escaped JSON, not markup.
    const ctx = html.slice(Math.max(0, m.index - 90), m.index + 30).replace(/\s+/g, " ");
    // Skip the RSC flight payload — escaped JSON, not markup.
    if (ctx.includes('\\"')) continue;
    // Skip icon wrappers: `<span><svg…/></svg></span>Label` is laid out with flex gap,
    // so no text-level space is wanted or missing there.
    if (/<\/svg><\/span>$|<\/svg><\/(strong|em|b|i|a|code|span)>$/.test(ctx.slice(0, ctx.indexOf(">", ctx.lastIndexOf("</")) + 1))) continue;
    if (/<\/svg><\/(strong|em|b|i|a|code|span)>[A-Za-z]/.test(ctx)) continue;
    hits.push(ctx);
  }
  if (hits.length) {
    bad += hits.length;
    console.log(`\n${p} — ${hits.length} fused`);
    hits.slice(0, 8).forEach((h) => console.log("   …" + h));
  }
}

console.log(bad ? `\n${bad} fused inline tag(s) found` : "\nno fused inline tags");
process.exit(bad ? 1 : 0);
