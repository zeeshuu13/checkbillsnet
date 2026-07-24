/**
 * Generates the site's illustration set as flat SVG "plates".
 *
 * Everything is drawn from one small vocabulary — ruled paper, document sheets, bar columns,
 * dials, bolts, chevrons — so the images read as one designed system rather than a stock-photo
 * grab bag. Nothing is fetched at runtime: no external image host is involved anywhere on the site.
 *
 * Run: node scripts/make-art.mjs
 */
import { mkdirSync, writeFileSync } from "node:fs";

const OUT = "M:/MepcoBill/checkbills-net/public/art";
mkdirSync(OUT, { recursive: true });

const INK = "#241F2E";
const INK_2 = "#453C55";
const AMBER = "#B4530A";
const AMBER_HI = "#E8760F";
const CLAY = "#A63D2F";
const MOSS = "#2F6F4E";
const INDIGO = "#3B3160";
const PAPER = "#F2ECE1";
const PAPER_HI = "#FAF7F2";

/* ── primitives ───────────────────────────────────────────────────────── */

/** Faint dot grid — the "engineering paper" ground shared by every plate. */
const dots = (id, color, op = 0.18, step = 22) => `
  <pattern id="${id}" width="${step}" height="${step}" patternUnits="userSpaceOnUse">
    <circle cx="1.6" cy="1.6" r="1.6" fill="${color}" opacity="${op}"/>
  </pattern>`;

/** Horizontal rules, like a ledger page. */
const rules = (id, color, op = 0.14, step = 26) => `
  <pattern id="${id}" width="${step}" height="${step}" patternUnits="userSpaceOnUse">
    <rect x="0" y="${step - 1.4}" width="${step}" height="1.4" fill="${color}" opacity="${op}"/>
  </pattern>`;

/** A document sheet with a folded corner and ruled body lines. */
const sheet = (x, y, w, h, fill, line, lines = 5) => {
  const fold = Math.min(w, h) * 0.22;
  let body = "";
  const gap = (h - fold - 18) / (lines + 1);
  for (let i = 1; i <= lines; i++) {
    const lw = w * (i % 3 === 0 ? 0.42 : i % 2 === 0 ? 0.66 : 0.78);
    body += `<rect x="${x + 16}" y="${y + fold + gap * i}" width="${lw}" height="6" rx="1.5" fill="${line}" opacity="${i === 1 ? 0.9 : 0.42}"/>`;
  }
  return `
    <path d="M${x} ${y + 6} a6 6 0 0 1 6-6 h${w - fold - 6} l${fold} ${fold} v${h - fold - 6} a6 6 0 0 1-6 6 h-${w - 12} a6 6 0 0 1-6-6 z" fill="${fill}"/>
    <path d="M${x + w - fold} ${y} l${fold} ${fold} h-${fold} z" fill="${line}" opacity=".3"/>
    ${body}`;
};

/** Column chart. `vals` are 0..1 heights; the tallest column takes the accent. */
const bars = (x, y, w, h, vals, color, hi) => {
  const bw = (w / vals.length) * 0.58;
  const gap = w / vals.length;
  const max = Math.max(...vals);
  return vals
    .map((v, i) => {
      const bh = Math.max(8, h * v);
      return `<rect x="${x + i * gap + (gap - bw) / 2}" y="${y + h - bh}" width="${bw}" height="${bh}" rx="2.5" fill="${v === max ? hi : color}" opacity="${v === max ? 1 : 0.5}"/>`;
    })
    .join("");
};

/** Meter dial: track arc, value arc, needle. */
const dial = (cx, cy, r, pct, track, color) => {
  const a = Math.PI * (1 + pct);
  return `
    <path d="M${cx - r} ${cy} a${r} ${r} 0 0 1 ${r * 2} 0" fill="none" stroke="${track}" stroke-width="12" stroke-linecap="round" opacity=".35"/>
    <path d="M${cx - r} ${cy} a${r} ${r} 0 0 1 ${r + r * Math.cos(a)} ${r * Math.sin(a)}" fill="none" stroke="${color}" stroke-width="12" stroke-linecap="round"/>
    <line x1="${cx}" y1="${cy}" x2="${cx + r * 0.78 * Math.cos(a)}" y2="${cy + r * 0.78 * Math.sin(a)}" stroke="${INK}" stroke-width="4.5" stroke-linecap="round"/>
    <circle cx="${cx}" cy="${cy}" r="7" fill="${INK}"/>`;
};

/** The brand bolt, scalable and positionable. */
const bolt = (x, y, s, fill) =>
  `<path transform="translate(${x} ${y}) scale(${s / 96})" d="M64 0 L26 62 L48 62 L38 108 L82 40 L58 40 Z" fill="${fill}"/>`;

/** Rounded tag/chip with no text — a label stand-in. */
const chip = (x, y, w, h, fill, op = 1) =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${h / 2}" fill="${fill}" opacity="${op}"/>`;

/* ── plate wrapper ────────────────────────────────────────────────────── */

function plate(name, w, h, { bg = PAPER, tex = "dots", texColor = INK, body = "" }) {
  const texId = "tx";
  const def = tex === "rules" ? rules(texId, texColor) : dots(texId, texColor);
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" role="img">
  <defs>${def}</defs>
  <rect width="${w}" height="${h}" fill="${bg}"/>
  <rect width="${w}" height="${h}" fill="url(#${texId})"/>
  ${body}
</svg>
`;
  writeFileSync(`${OUT}/${name}.svg`, svg);
  return name;
}

/* ── the set ──────────────────────────────────────────────────────────── */

const made = [];

/* Wide ink banner behind the hero / search area. */
made.push(
  plate("band-hero", 1600, 700, {
    bg: INK,
    texColor: PAPER,
    body: `
    <rect x="0" y="0" width="1600" height="10" fill="${AMBER}"/>
    <g opacity=".9">${sheet(1080, 150, 300, 380, "#2E2839", PAPER, 6)}</g>
    <g opacity=".55">${sheet(940, 220, 250, 320, "#332C40", PAPER, 5)}</g>
    ${bolt(1310, 140, 150, AMBER_HI)}
    <g opacity=".5">${bars(120, 400, 520, 170, [0.35, 0.5, 0.42, 0.74, 0.58, 1, 0.66], PAPER, AMBER_HI)}</g>
    <rect x="120" y="574" width="520" height="2" fill="${PAPER}" opacity=".35"/>`,
  }),
);

/* Three feature plates — one document, one dial, one lock/shield. */
made.push(
  plate("plate-lookup", 900, 620, {
    body: `
    ${sheet(150, 90, 380, 440, "#FFFFFF", INK_2, 6)}
    ${bolt(560, 120, 130, AMBER)}
    <circle cx="620" cy="430" r="72" fill="none" stroke="${INK}" stroke-width="9"/>
    <line x1="672" y1="482" x2="742" y2="552" stroke="${INK}" stroke-width="14" stroke-linecap="round"/>
    <rect x="580" y="424" width="80" height="10" rx="3" fill="${AMBER}"/>`,
  }),
);
made.push(
  plate("plate-usage", 900, 620, {
    tex: "rules",
    body: `
    ${dial(450, 340, 190, 0.68, INK_2, AMBER)}
    ${bars(250, 400, 400, 150, [0.4, 0.62, 0.5, 0.85, 0.7], INK_2, AMBER_HI)}
    ${chip(330, 110, 240, 34, INK, 0.9)}`,
  }),
);
made.push(
  plate("plate-privacy", 900, 620, {
    body: `
    <path d="M450 90 L680 170 v190 c0 130-100 200-230 250-130-50-230-120-230-250V170z" fill="#FFFFFF" stroke="${INK}" stroke-width="8"/>
    <path d="M370 340 l58 58 122-130" fill="none" stroke="${MOSS}" stroke-width="26" stroke-linecap="round" stroke-linejoin="round"/>
    ${chip(300, 520, 300, 26, INK, 0.18)}`,
  }),
);

/* How-it-works: three numbered steps chained by chevrons. */
made.push(
  plate("plate-steps", 1100, 620, {
    tex: "rules",
    body: `
    ${sheet(70, 150, 250, 320, "#FFFFFF", INK_2, 4)}
    <path d="M360 300 l50 40 -50 40" fill="none" stroke="${AMBER}" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"/>
    ${sheet(440, 150, 250, 320, "#FFFFFF", INK_2, 4)}
    <path d="M730 300 l50 40 -50 40" fill="none" stroke="${AMBER}" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"/>
    <rect x="810" y="150" width="250" height="320" rx="8" fill="${INK}"/>
    ${bolt(880, 210, 120, AMBER_HI)}
    <circle cx="90" cy="140" r="30" fill="${AMBER}"/>
    <circle cx="460" cy="140" r="30" fill="${CLAY}"/>
    <circle cx="830" cy="140" r="30" fill="${INDIGO}"/>`,
  }),
);

/* Section banners. */
made.push(
  plate("band-companies", 1400, 420, {
    bg: PAPER_HI,
    body: `
    ${[0, 1, 2, 3, 4, 5]
      .map((i) => `<rect x="${90 + i * 205}" y="130" width="160" height="160" rx="8" fill="#FFFFFF" stroke="${INK}" stroke-width="4"/>`)
      .join("")}
    ${[0, 1, 2, 3, 4, 5]
      .map((i) => chip(120 + i * 205, 250, 100, 16, [AMBER, CLAY, INDIGO, MOSS, AMBER_HI, INK_2][i], 0.85))
      .join("")}
    <rect x="90" y="350" width="1220" height="3" fill="${INK}" opacity=".2"/>`,
  }),
);
made.push(
  plate("band-guides", 1400, 380, {
    bg: INK,
    texColor: PAPER,
    body: `
    <rect x="0" y="368" width="1400" height="12" fill="${AMBER}"/>
    ${[0, 1, 2, 3].map((i) => `<g opacity="${1 - i * 0.16}">${sheet(120 + i * 300, 80, 220, 240, "#2E2839", PAPER, 4)}</g>`).join("")}`,
  }),
);
made.push(
  plate("band-faq", 1400, 380, {
    bg: PAPER,
    tex: "rules",
    body: `
    ${[0, 1, 2].map((i) => `<rect x="150" y="${90 + i * 80}" width="${900 - i * 120}" height="52" rx="6" fill="#FFFFFF" stroke="${INK}" stroke-width="3"/>`).join("")}
    ${[0, 1, 2].map((i) => `<circle cx="${1120 - i * 40}" cy="${116 + i * 80}" r="14" fill="${[AMBER, CLAY, INDIGO][i]}"/>`).join("")}`,
  }),
);
made.push(
  plate("band-cta", 1600, 420, {
    bg: INK,
    texColor: AMBER_HI,
    body: `
    ${bolt(120, 90, 190, AMBER_HI)}
    <g opacity=".8">${bars(600, 120, 700, 220, [0.3, 0.55, 0.4, 0.8, 0.6, 1, 0.7, 0.45], PAPER, AMBER_HI)}</g>
    <rect x="600" y="348" width="700" height="3" fill="${PAPER}" opacity=".4"/>`,
  }),
);

/* DISCO landing page section plates. */
made.push(plate("plate-about", 1000, 620, { tex: "rules", body: `
  <rect x="120" y="120" width="760" height="380" rx="10" fill="#FFFFFF" stroke="${INK}" stroke-width="5"/>
  ${chip(170, 175, 300, 26, INK, .85)}
  ${chip(170, 230, 520, 16, INK_2, .35)}
  ${chip(170, 268, 460, 16, INK_2, .35)}
  ${bars(170, 320, 380, 130, [.4,.65,.5,.9,.6], INK_2, AMBER)}
  ${bolt(690, 300, 130, AMBER)}` }));

made.push(plate("plate-monthly", 1000, 620, { body: `
  ${bars(140, 140, 720, 330, [.28,.44,.36,.6,.52,.78,.66,.95,.72,.58,.4,.34], INK_2, AMBER)}
  <rect x="140" y="474" width="720" height="3" fill="${INK}" opacity=".45"/>
  ${chip(140, 90, 260, 28, INK, .85)}` }));

made.push(plate("plate-anatomy", 1000, 620, { body: `
  ${sheet(300, 70, 400, 490, "#FFFFFF", INK_2, 8)}
  ${[0,1,2].map(i => `<line x1="${250}" y1="${190 + i*110}" x2="${300}" y2="${190 + i*110}" stroke="${AMBER}" stroke-width="5"/>
     <circle cx="240" cy="${190 + i*110}" r="12" fill="${AMBER}"/>`).join("")}
  ${[0,1].map(i => `<line x1="${700}" y1="${250 + i*130}" x2="${760}" y2="${250 + i*130}" stroke="${CLAY}" stroke-width="5"/>
     <circle cx="772" cy="${250 + i*130}" r="12" fill="${CLAY}"/>`).join("")}` }));

made.push(plate("plate-charges", 1000, 620, { tex: "rules", body: `
  <rect x="150" y="120" width="700" height="390" rx="10" fill="#FFFFFF" stroke="${INK}" stroke-width="5"/>
  ${[0,1,2,3,4].map(i => `${chip(190, 170 + i*70, 300, 20, INK_2, .4)}
     ${chip(660, 170 + i*70, 150, 20, [AMBER,CLAY,INDIGO,MOSS,AMBER_HI][i], .85)}`).join("")}
  <rect x="190" y="470" width="620" height="4" fill="${INK}"/>` }));

made.push(plate("plate-payment", 1000, 620, { body: `
  <rect x="150" y="180" width="420" height="260" rx="14" fill="${INK}"/>
  ${chip(190, 230, 120, 34, AMBER, .95)}
  ${chip(190, 340, 340, 18, PAPER, .5)}
  ${chip(190, 380, 200, 18, PAPER, .3)}
  <rect x="520" y="240" width="330" height="200" rx="12" fill="#FFFFFF" stroke="${INK}" stroke-width="5"/>
  ${dial(685, 400, 110, .8, INK_2, MOSS)}` }));

made.push(plate("plate-savings", 1000, 620, { tex: "rules", body: `
  <path d="M150 470 L330 330 L470 400 L680 190 L860 130" fill="none" stroke="${MOSS}" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"/>
  ${[[150,470],[330,330],[470,400],[680,190],[860,130]].map(([x,y]) => `<circle cx="${x}" cy="${y}" r="13" fill="${INK}"/>`).join("")}
  <rect x="150" y="500" width="710" height="3" fill="${INK}" opacity=".4"/>
  ${bolt(760, 300, 120, AMBER)}` }));

made.push(plate("band-knowledge", 1600, 420, { bg: PAPER_HI, body: `
  ${[0,1,2,3,4].map(i => `<g opacity="${1 - i*.13}">${sheet(120 + i*290, 70, 230, 270, "#FFFFFF", INK_2, 4)}</g>`).join("")}
  <rect x="120" y="380" width="1360" height="3" fill="${INK}" opacity=".2"/>` }));

console.log(`wrote ${made.length} plates to public/art/:\n  ${made.join("\n  ")}`);
