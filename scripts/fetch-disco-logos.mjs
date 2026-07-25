/**
 * Downloads the official DISCO logos once and stores them under public/disco/.
 *
 * They are self-hosted rather than hotlinked from bill.pitc.com.pk. Hotlinking meant every page
 * rendering a company logo reported the visitor to a third-party government server before they
 * had asked for anything, leaned on that server's bandwidth, and broke whenever PITC reorganised
 * its asset paths. Using the real marks matters for recognition — people scanning for "their"
 * company recognise the logo faster than an acronym — so the fix is to host them, not replace them.
 *
 * Run only when a logo actually changes: node scripts/fetch-disco-logos.mjs
 */
import { mkdirSync, writeFileSync, statSync } from "node:fs";
import sharp from "sharp";

const OUT = "M:/MepcoBill/checkbills-net/public/disco";
const SRC = "https://bill.pitc.com.pk/images/companies";
const IDS = ["lesco", "gepco", "fesco", "iesco", "mepco", "pesco", "hazeco", "hesco", "sepco", "qesco", "tesco"];

mkdirSync(OUT, { recursive: true });

for (const id of IDS) {
  const res = await fetch(`${SRC}/${id}/${id}Logo.png`);
  if (!res.ok) {
    console.error(`${id}: HTTP ${res.status} — skipped`);
    continue;
  }
  const raw = Buffer.from(await res.arrayBuffer());

  /* Trim the generous whitespace these ship with, then letterbox into a square so every mark
     occupies the same box and a row of them sits on a common baseline. */
  await sharp(raw)
    .trim({ threshold: 12 })
    .resize(128, 128, { fit: "contain", background: { r: 0, g: 0, b: 0, alpha: 0 } })
    .png({ compressionLevel: 9, palette: true })
    .toFile(`${OUT}/${id}.png`);

  console.log(`${id}: ${statSync(`${OUT}/${id}.png`).size} bytes`);
}
