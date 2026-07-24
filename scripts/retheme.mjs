/**
 * One-shot palette + token migration from the old teal/navy system to the "Ledger" system.
 *
 * Kept in the repo as the record of how every literal colour in the tree was mapped. Re-running it
 * on an already-migrated tree is a no-op: every `from` key is a colour that no longer exists.
 */
import { readFileSync, writeFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";

const ROOT = "M:/MepcoBill/checkbills-net";

/* ── Token renames. Longest key first so `--teal-dark` never matches the `--teal` rule. ── */
const TOKENS = [
  ["--teal-muted", "--accent-wash"],
  ["--teal-light", "--accent-bright"],
  ["--teal-dark", "--accent-deep"],
  ["--teal-glow", "--accent-halo"],
  ["--sh-teal", "--sh-accent"],
  ["--teal", "--accent"],
  ["--navy-mid", "--ink-2"],
  ["--navy", "--ink"],
  ["--blue-light", "--indigo-soft"],
  ["--blue", "--indigo"],
];

/* ── Literal colour map. Hue families are moved wholesale, not spot-recoloured. ── */
const COLORS = {
  /* navy / near-black → plum ink */
  "#0F2744": "#241F2E", "#1A3A5C": "#453C55", "#16335A": "#3B3348",
  "#173B66": "#3B3348", "#16365C": "#332C40", "#10182B": "#1A1622",
  "#1A1A2E": "#1F1A28", "#0A1B33": "#171320", "#0F172A": "#1F1A28",
  "#1E3A5F": "#453C55", "#1A1A1A": "#241F2E",

  /* teal → amber (the new primary) */
  "#0EA5A4": "#B4530A", "#097A79": "#B4530A", "#0B8584": "#A04A08",
  "#0D9488": "#8C3F06", "#14C4C3": "#E8760F", "#065F5F": "#7A3705",
  "#0C3A3A": "#4A2103", "#9DF8F7": "#FBD9B4", "#7EFAFC": "#FBD9B4",

  /* cyan → clay */
  "#0891B2": "#A63D2F", "#0E7490": "#8E3226", "#164E63": "#63231A",
  "#0B6B9E": "#8E3226", "#67E8F9": "#EAB8AF", "#A5F3FC": "#F0CCC5",
  "#ECFEFF": "#FBF1EF", "#38BDF8": "#C4584A", "#7DD3FC": "#DFA79C",

  /* blue → indigo-plum */
  "#2563EB": "#3B3160", "#3B82F6": "#4C4079", "#1E3A8A": "#2C2447",
  "#1941A5": "#332B54", "#156AD0": "#463A72", "#1D4ED8": "#3B3160",
  "#C7D2FE": "#CFC9E2", "#A5B4FC": "#B7AFD2", "#EEF2FF": "#F1EFF7",
  "#312E81": "#2C2447",

  /* violet → mulberry */
  "#4338CA": "#6B3060", "#7E22CE": "#8A3A73", "#4C1D95": "#4E2242",
  "#6D28D9": "#7A3366", "#C4B5FD": "#D7B9CE", "#DDD6FE": "#E6CFDF",
  "#F5F3FF": "#FAF0F6",

  /* greens → moss (kept green, shifted warmer and darker) */
  "#1A7A3C": "#2F6F4E", "#14532D": "#1E4A34", "#10B981": "#4CA37A",
  "#059669": "#3A8760", "#065F46": "#245840", "#064E3B": "#1B4231",
  "#A7F3D0": "#BEDDCB", "#ECFDF5": "#EFF6F1", "#E0ECDF": "#DCE8DF",
  "#F7FBF8": "#F6FAF7",

  /* oranges already in the tree → clay, so they never collide with the new primary */
  "#C2410C": "#A63D2F", "#9A3412": "#7E2C22", "#7C2D12": "#5E211A",
  "#D97706": "#A63D2F", "#FDBA74": "#E7B3AA", "#FED7AA": "#F2D2CC",
  "#FFF7ED": "#FBF3F1",

  /* neutrals → warm paper greys */
  "#F7FAFB": "#FAF7F2", "#EEF4F4": "#F2ECE1", "#F8FAFC": "#FAF7F2",
  "#F1F5F9": "#F4EFE6", "#F4F4F5": "#F4EFE6", "#E4E4E7": "#E2D8C8",
  "#E2E8F0": "#E2D8C8", "#E5E7EB": "#E2D8C8", "#CBD5E1": "#D0C3AF",
  "#94A3B8": "#9C917F", "#64748B": "#6B6178", "#475569": "#554C63",
  "#3D5A7A": "#554C63", "#506882": "#6B6178", "#6B829E": "#7A7188",
  "#5A6B7E": "#655C72", "#5B6B82": "#655C72", "#6B7989": "#6F6679",
  "#B0B0B0": "#A99C88",
};

function walk(dir, out = []) {
  for (const name of readdirSync(dir)) {
    if (/node_modules|\.next|\.git/.test(name)) continue;
    const full = join(dir, name);
    if (statSync(full).isDirectory()) walk(full, out);
    else if (/\.(tsx?|css)$/.test(name)) out.push(full);
  }
  return out;
}

const files = ["app", "components", "lib"].flatMap((d) => walk(join(ROOT, d)));
let changed = 0;
let tokenHits = 0;
let colorHits = 0;

for (const file of files) {
  const before = readFileSync(file, "utf8");
  let out = before;

  for (const [from, to] of TOKENS) {
    // Negative lookahead on `-` so `--teal` never eats the tail of `--teal-dark`.
    const re = new RegExp(`${from}(?![\\w-])`, "g");
    const n = (out.match(re) || []).length;
    if (n) {
      tokenHits += n;
      out = out.replace(re, to);
    }
  }

  for (const [from, to] of Object.entries(COLORS)) {
    const re = new RegExp(from, "gi");
    const n = (out.match(re) || []).length;
    if (n) {
      colorHits += n;
      out = out.replace(re, to);
    }
  }

  if (out !== before) {
    writeFileSync(file, out);
    changed++;
  }
}

console.log(`${changed} files · ${tokenHits} token renames · ${colorHits} colour remaps`);
