import sharp from "sharp";
import { writeFileSync } from "node:fs";

const OUT = "M:/MepcoBill/checkbills-net/public";
const INK = "#241F2E";
const AMBER = "#E8760F";
const PAPER = "#F6F1E8";

/** The square mark, reused at every size. */
const mark = (s) => `
  <rect width="${s}" height="${s}" rx="${s * 0.104}" fill="${INK}"/>
  <g fill="${PAPER}" transform="scale(${s / 96})">
    <rect x="20" y="24" width="34" height="7" rx="1.5" opacity=".85"/>
    <rect x="20" y="43" width="24" height="7" rx="1.5" opacity=".38"/>
    <rect x="20" y="62" width="40" height="7" rx="1.5" opacity=".38"/>
  </g>
  <path transform="scale(${s / 96})" d="M64 18 L44 54 L57 54 L50 82 L74 44 L60 44 Z" fill="${AMBER}"/>`;

/* ── 512px app icon (manifest / apple-touch / favicon) ── */
const icon = `<svg xmlns="http://www.w3.org/2000/svg" width="512" height="512" viewBox="0 0 512 512">${mark(512)}</svg>`;
await sharp(Buffer.from(icon)).png().toFile(`${OUT}/favicon.png`);
await sharp(Buffer.from(icon)).resize(512, 512).png().toFile(`${OUT}/checkbills-net-icon.png`);

/* ── 1200x630 share card ── */
const og = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <rect width="1200" height="630" fill="#FAF7F2"/>
  <rect x="0" y="0" width="1200" height="14" fill="${AMBER}"/>
  <g transform="translate(96,150)">${mark(120)}</g>
  <text x="248" y="245" font-family="Segoe UI, Arial, sans-serif" font-size="86" font-weight="700" fill="${INK}">checkbills<tspan fill="${AMBER}">.net</tspan></text>
  <text x="98" y="360" font-family="Segoe UI, Arial, sans-serif" font-size="42" font-weight="600" fill="${INK}">Electricity bill check, every Pakistani DISCO</text>
  <text x="98" y="424" font-family="Segoe UI, Arial, sans-serif" font-size="30" fill="#5C5468">MEPCO · LESCO · FESCO · IESCO · PESCO · GEPCO · HESCO · SEPCO · QESCO</text>
  <text x="98" y="474" font-family="Segoe UI, Arial, sans-serif" font-size="30" fill="#5C5468">No account. No fee. Reference number in, duplicate bill out.</text>
  <rect x="98" y="522" width="286" height="8" fill="${INK}"/>
</svg>`;
await sharp(Buffer.from(og)).png().toFile(`${OUT}/checkbills-net-logo.png`);

/* ── Header wordmark (SVG, text stays live for crispness at any DPR) ── */
writeFileSync(
  `${OUT}/checkbills-net-mark.svg`,
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 96 96" width="96" height="96" role="img" aria-label="CheckBills.net">${mark(96)}
</svg>\n`,
);

console.log("wrote favicon.png, checkbills-net-icon.png, checkbills-net-logo.png, checkbills-net-mark.svg");
