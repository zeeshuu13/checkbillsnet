/**
 * Generates a local monogram mark for each DISCO.
 *
 * Why not the official PITC logos: they are served from bill.pitc.com.pk, so hotlinking them
 * means every page that renders the company menu reports the visitor to a third-party server.
 * That contradicts what this site tells users about its own network behaviour, and it breaks
 * whenever PITC reorganises its asset paths. These marks are self-hosted, consistent with the
 * design system, and carry no licensing question.
 *
 * Run: node scripts/make-disco-marks.mjs
 */
import { mkdirSync, writeFileSync } from "node:fs";

const OUT = "M:/MepcoBill/checkbills-net/public/disco";
mkdirSync(OUT, { recursive: true });

const INK = "#241F2E";
const PAPER = "#F6F1E8";

/** One tone per DISCO, all drawn from the site palette so the row reads as a set. */
const DISCOS = [
  { id: "lesco",  acronym: "LESCO",  short: "LE", tone: "#B4530A" },
  { id: "gepco",  acronym: "GEPCO",  short: "GE", tone: "#2F6F4E" },
  { id: "fesco",  acronym: "FESCO",  short: "FE", tone: "#3B3160" },
  { id: "iesco",  acronym: "IESCO",  short: "IE", tone: "#A63D2F" },
  { id: "mepco",  acronym: "MEPCO",  short: "ME", tone: "#8C3F06" },
  { id: "pesco",  acronym: "PESCO",  short: "PE", tone: "#245840" },
  { id: "hazeco", acronym: "HAZECO", short: "HA", tone: "#6B3060" },
  { id: "hesco",  acronym: "HESCO",  short: "HE", tone: "#2C2447" },
  { id: "sepco",  acronym: "SEPCO",  short: "SE", tone: "#7E2C22" },
  { id: "qesco",  acronym: "QESCO",  short: "QE", tone: "#63231A" },
  { id: "tesco",  acronym: "TESCO",  short: "TE", tone: "#453C55" },
];

/**
 * Tile + monogram + a bolt notch in the corner. The monogram is <text>, which needs a font at
 * render time — fine here because these are served as SVG to the browser, never rasterised.
 */
function mark({ short, tone }) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="64" height="64" role="img">
  <rect width="64" height="64" rx="9" fill="${tone}"/>
  <path d="M64 0 v22 L44 0 z" fill="${PAPER}" opacity=".14"/>
  <path d="M40 8 L27 30 h8 l-4 17 15-22 h-9 z" fill="${PAPER}" opacity=".22"/>
  <text x="32" y="43" text-anchor="middle"
        font-family="'Space Grotesk','Segoe UI',Arial,sans-serif"
        font-size="25" font-weight="700" letter-spacing="-1" fill="${PAPER}">${short}</text>
  <rect x="0" y="58" width="64" height="6" fill="${INK}" opacity=".22"/>
</svg>
`;
}

for (const d of DISCOS) {
  writeFileSync(`${OUT}/${d.id}.svg`, mark(d));
}

console.log(`wrote ${DISCOS.length} DISCO marks to public/disco/`);
