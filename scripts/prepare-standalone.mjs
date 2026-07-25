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
/**
 * Copying `sharp` and `@img/*` alone is not enough. File tracing also prunes sharp's own
 * runtime dependencies down to the files it *statically* saw being used, which for `semver`
 * meant shipping `classes/ functions/ internal/ package.json` but NOT `index.js` — the
 * package's own `main`. `require("sharp")` then died with:
 *
 *     MODULE_NOT_FOUND  Cannot find module '.../node_modules/semver/index.js'
 *
 * Next catches that and quietly serves the ORIGINAL image, so a 594 KB PNG went out instead
 * of a 43 KB AVIF with no error in the log. Resolve sharp's dependency closure and copy each
 * package whole so the bundle is genuinely self-contained.
 */
function closureFor(pkgName, seen = new Set()) {
  if (seen.has(pkgName)) return seen;
  const pkgJson = path.join(root, "node_modules", pkgName, "package.json");
  if (!fs.existsSync(pkgJson)) return seen;
  seen.add(pkgName);
  let deps = {};
  try {
    deps = JSON.parse(fs.readFileSync(pkgJson, "utf8")).dependencies ?? {};
  } catch {
    /* unreadable manifest — copy the package itself and stop descending */
  }
  for (const dep of Object.keys(deps)) closureFor(dep, seen);
  return seen;
}

const sharpClosure = [...closureFor("sharp")];
/* @img is a scope, not a package, so it has no manifest to walk — add it explicitly. */
const toCopy = [...new Set([...sharpPkgs, ...sharpClosure])];

const copied = [];
for (const pkg of toCopy) {
  const src = path.join(root, "node_modules", pkg);
  const dest = path.join(standalone, "node_modules", pkg);
  if (fs.existsSync(src)) {
    fs.rmSync(dest, { recursive: true, force: true });
    fs.cpSync(src, dest, { recursive: true });
    copied.push(pkg);
    if (pkg === "sharp") copiedSharp = true;
  }
}

if (copiedSharp) {
  console.log(`Copied native image optimizer → .next/standalone/node_modules/ (${copied.join(", ")})`);
} else {
  console.warn("WARN: sharp not found in node_modules — next/image will not optimize in production.");
}

/**
 * Fail the build rather than shipping a bundle whose image optimizer is dead.
 *
 * Deliberately requires the copied package by ABSOLUTE path and encodes a real image. An earlier
 * version of this check used `createRequire(standalone)` and resolved "sharp" by name, which walks
 * up to the repo's own node_modules — so it passed even when the copy inside .next/standalone was
 * broken. Node's upward resolution makes name-based checks useless here.
 */
{
  const sharpEntry = path.join(standalone, "node_modules", "sharp");
  try {
    const { createRequire } = await import("node:module");
    const req = createRequire(import.meta.url);
    const sharp = req(sharpEntry);
    /* Loading is not enough — the native binding only fails on first real use. */
    await sharp(Buffer.from(
      "89504e470d0a1a0a0000000d4948445200000001000000010806000000" +
      "1f15c4890000000a49444154789c6300010000050001" +
      "0d0a2db40000000049454e44ae426082", "hex"
    )).resize(1).avif().toBuffer();
    console.log("Verified: bundled sharp loads and encodes AVIF.");
  } catch (err) {
    console.error("\nERROR: the sharp copied into .next/standalone cannot encode.");
    console.error("next/image would silently serve full-size originals in production.");
    console.error(String(err?.message ?? err).split("\n")[0]);
    process.exit(1);
  }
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
