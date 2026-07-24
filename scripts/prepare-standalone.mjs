/**
 * After `next build` with `output: "standalone"`, copy assets Next expects next to the standalone folder.
 * Run: node scripts/prepare-standalone.mjs
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(__dirname, "..");
const standalone = path.join(root, ".next", "standalone");
const staticSrc = path.join(root, ".next", "static");
const staticDest = path.join(standalone, ".next", "static");
const publicSrc = path.join(root, "public");
const publicDest = path.join(standalone, "public");

if (!fs.existsSync(standalone)) {
  console.error("Missing .next/standalone — run `npm run build` first.");
  process.exit(1);
}

if (fs.existsSync(publicSrc)) {
  fs.cpSync(publicSrc, publicDest, { recursive: true });
  console.log("Copied public/ → .next/standalone/public/");
}

if (fs.existsSync(staticSrc)) {
  fs.mkdirSync(path.dirname(staticDest), { recursive: true });
  fs.cpSync(staticSrc, staticDest, { recursive: true });
  console.log("Copied .next/static/ → .next/standalone/.next/static/");
}

/**
 * Next's standalone file-tracing creates the `sharp` / `@img/*` folders but frequently OMITS the
 * platform-specific native binary (e.g. `@img/sharp-win32-x64/lib/sharp-*.node`). Without it sharp
 * throws ERR_DLOPEN_FAILED at runtime and next/image silently falls back to serving the FULL-SIZE
 * ORIGINAL (no resize, no AVIF/WebP) — i.e. image optimization is dead in production.
 *
 * Re-copy the complete sharp packages from the build's node_modules so the bundle is self-contained.
 * This copies the build platform's binary, so build on the same OS/arch you deploy to (the Hostinger
 * Linux VPS builds on-server, so it gets @img/sharp-linux-x64).
 */
const sharpPkgs = ["sharp", "@img"];
let copiedSharp = false;
for (const pkg of sharpPkgs) {
  const src = path.join(root, "node_modules", pkg);
  const dest = path.join(standalone, "node_modules", pkg);
  if (fs.existsSync(src)) {
    fs.rmSync(dest, { recursive: true, force: true });
    fs.cpSync(src, dest, { recursive: true });
    copiedSharp = true;
  }
}
if (copiedSharp) {
  console.log("Copied sharp + @img/* (native image optimizer) → .next/standalone/node_modules/");
} else {
  console.warn("WARN: sharp not found in node_modules — next/image will not optimize in production.");
}

const envProd = path.join(root, ".env.production");
const envDest = path.join(standalone, ".env.production");
if (fs.existsSync(envProd)) {
  fs.copyFileSync(envProd, envDest);
  console.log("Copied .env.production → .next/standalone/.env.production");
}

console.log("Standalone ready. Start from repo root:");
console.log("  HOSTNAME=0.0.0.0 PORT=3000 node .next/standalone/server.js");
console.log("Or: pm2 start ecosystem.config.cjs");
