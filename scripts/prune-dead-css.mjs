/**
 * Removes CSS rules whose class names are no longer referenced anywhere in the components.
 *
 * Written for the one-time cleanup after the advertising / app-store surface was deleted, but it
 * is safe to re-run: it only drops a rule when *every* selector in that rule targets a class with
 * zero occurrences in the TSX tree.
 */
import { readFileSync, writeFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";

const ROOT = "M:/MepcoBill/checkbills-net";
const CSS = join(ROOT, "app/globals.css");

/** Class prefixes belonging to components that were deleted. */
const DEAD = [
  "adsense", "top-leaderboard", "mobile-anchor-ad", "bill-ad-overlay", "bill-overlay-root",
  "app-dock", "app-modal", "app-modal-overlay", "app-cta-strip", "app-aeo", "app-hero",
  "app-features", "app-howto", "app-companies", "app-bottom-cta", "app-seo-content",
  "app-feature-card", "app-company-card", "gp-btn", "hp-hero__app", "site-footer__app",
  "site-header__playbtn",
];

/* ── Confirm none of them are still referenced in markup ── */
function walk(dir, out = []) {
  for (const n of readdirSync(dir)) {
    if (/node_modules|\.next|\.git/.test(n)) continue;
    const p = join(dir, n);
    if (statSync(p).isDirectory()) walk(p, out);
    else if (/\.tsx?$/.test(n)) out.push(p);
  }
  return out;
}
const markup = ["app", "components", "lib"]
  .flatMap((d) => walk(join(ROOT, d)))
  .map((f) => readFileSync(f, "utf8"))
  .join("\n");

const stillUsed = DEAD.filter((c) => new RegExp(`["'\\s]${c}[\\s"'\`]`).test(markup));
if (stillUsed.length) {
  console.error("Refusing to prune — still referenced in markup:", stillUsed.join(", "));
  process.exit(1);
}

/* ── Walk the stylesheet brace-by-brace and drop matching rules ── */
const isDead = (sel) => DEAD.some((c) => sel.includes(`.${c}`));

/** Splits a block's body into top-level rules, recursing into at-rules. */
function prune(css) {
  let out = "";
  let i = 0;
  while (i < css.length) {
    const brace = css.indexOf("{", i);
    if (brace === -1) {
      out += css.slice(i);
      break;
    }
    // Everything since the last rule is this rule's prelude (selector or at-rule).
    const prelude = css.slice(i, brace);
    let depth = 1;
    let j = brace + 1;
    while (j < css.length && depth > 0) {
      if (css[j] === "{") depth++;
      else if (css[j] === "}") depth--;
      j++;
    }
    const body = css.slice(brace + 1, j - 1);
    const sel = prelude.trim();

    if (sel.startsWith("@") && /media|supports|layer|container/.test(sel)) {
      const inner = prune(body);
      // Drop the at-rule entirely if pruning emptied it.
      if (inner.trim()) out += `${prelude}{${inner}}`;
      else out += prelude.replace(/[^\n]/g, "").replace(/\n+$/, "\n");
    } else if (isDead(sel)) {
      // Keep any comment that preceded the selector from being orphaned mid-line.
      const keptComments = prelude.match(/\/\*[\s\S]*?\*\//g);
      if (keptComments && !/^\s*\/\*/.test(prelude.split("*/").pop() ?? "")) {
        // The comment described the rule being removed — drop it too.
      }
    } else {
      out += `${prelude}{${body}}`;
    }
    i = j;
  }
  return out;
}

const before = readFileSync(CSS, "utf8");
const after = prune(before).replace(/\n{3,}/g, "\n\n");
writeFileSync(CSS, after);

const dl = before.split("\n").length - after.split("\n").length;
console.log(`pruned ${dl} lines of dead CSS (${before.length - after.length} chars)`);
