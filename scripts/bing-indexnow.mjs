#!/usr/bin/env node
/**
 * Bing / IndexNow fast-indexing submitter. Zero dependencies (Node 18+).
 *
 * Reads bing-indexnow.json ({ "site": "https://example.com", "key": "<hex>", "keyFileDir": "public" }),
 * finds every URL in the live sitemap(s), and pings IndexNow (Bing, Yandex, Seznam, Naver share it).
 * Google does not use IndexNow.
 *
 *   node scripts/bing-indexnow.mjs              # new/changed URLs only (state in .indexnow-state.json)
 *   node scripts/bing-indexnow.mjs --all        # every sitemap URL
 *   node scripts/bing-indexnow.mjs /a/ /b/      # specific paths or full URLs
 *   node scripts/bing-indexnow.mjs --dry-run    # list what would be sent
 *
 * Env overrides: SITE_URL, INDEXNOW_KEY.
 */
import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { resolve } from "node:path";

const root = process.cwd();
const cfgPath = resolve(root, "bing-indexnow.json");
const cfg = existsSync(cfgPath) ? JSON.parse(readFileSync(cfgPath, "utf8")) : {};
const args = process.argv.slice(2);
const flag = (f) => args.includes(f);
const dryRun = flag("--dry-run");
const all = flag("--all");
const explicit = args.filter((a) => !a.startsWith("--"));
const key = process.env.INDEXNOW_KEY || cfg.key;
let site = (process.env.SITE_URL || cfg.site || "").replace(/\/+$/, "");
const statePath = resolve(root, ".indexnow-state.json");
const UA = "Mozilla/5.0 (compatible; indexnow-submitter/1.0)";

if (!site || !key) {
  console.error("Missing site or key: set them in bing-indexnow.json or SITE_URL / INDEXNOW_KEY.");
  process.exit(1);
}

async function get(url) {
  try {
    const res = await fetch(url, { headers: { "user-agent": UA }, redirect: "follow" });
    return { res, text: res.ok ? await res.text() : "" };
  } catch (err) {
    console.error(`Could not fetch ${url}: ${err.cause?.code || err.message}`);
    process.exit(1);
  }
}

// 1. Resolve the canonical origin (follows http->https and www redirects) so the host matches the key file.
{
  const { res } = await get(site + "/");
  const origin = new URL(res.url).origin;
  if (origin !== new URL(site).origin) console.log(`Site redirects to ${origin}; using that host.`);
  site = origin;
}
const host = new URL(site).host;

// 2. The key file must be live, or IndexNow rejects the batch with 403.
const keyLocation = `${site}/${key}.txt`;
{
  const { res, text } = await get(keyLocation);
  if (!res.ok || text.trim() !== key) {
    console.error(`Key file not live at ${keyLocation} (HTTP ${res.status}). Deploy first, then rerun.`);
    process.exit(1);
  }
}

// 3. Collect URLs + lastmod from robots.txt sitemaps, /sitemap.xml, and nested sitemap indexes.
async function collect() {
  const seeds = new Set([`${site}/sitemap.xml`]);
  const { text: robots } = await get(`${site}/robots.txt`);
  for (const m of robots.matchAll(/^\s*sitemap:\s*(\S+)/gim)) seeds.add(m[1]);
  const seen = new Set();
  const urls = new Map();
  const queue = [...seeds];
  while (queue.length) {
    const sm = queue.shift();
    if (seen.has(sm)) continue;
    seen.add(sm);
    const { res, text } = await get(sm);
    if (!res.ok) continue;
    const isIndex = /<sitemapindex/i.test(text);
    for (const block of text.matchAll(/<(url|sitemap)>([\s\S]*?)<\/\1>/gi)) {
      const loc = /<loc>\s*(?:<!\[CDATA\[)?([^<\]]+?)(?:\]\]>)?\s*<\/loc>/i.exec(block[2])?.[1].replace(/&amp;/g, "&");
      const lastmod = /<lastmod>\s*([^<]+?)\s*<\/lastmod>/i.exec(block[2])?.[1] ?? "";
      if (!loc) continue;
      if (isIndex || block[1].toLowerCase() === "sitemap") queue.push(loc);
      else urls.set(loc, lastmod);
    }
  }
  return urls;
}

let urlList;
let state = {};
let found = new Map();
if (explicit.length) {
  urlList = explicit.map((p) => (p.startsWith("http") ? p : site + (p.startsWith("/") ? p : "/" + p)));
} else {
  found = await collect();
  if (!found.size) {
    console.error("No URLs found in the sitemap(s).");
    process.exit(1);
  }
  if (existsSync(statePath)) state = JSON.parse(readFileSync(statePath, "utf8"));
  urlList = [...found].filter(([u, lm]) => all || !(u in state) || (lm && state[u] !== lm)).map(([u]) => u);
  console.log(`Sitemaps list ${found.size} URLs; ${urlList.length} ${all ? "selected (--all)" : "new or changed"}.`);
}

// IndexNow only accepts URLs on the key's host.
const skipped = urlList.filter((u) => new URL(u).host !== host);
urlList = urlList.filter((u) => new URL(u).host === host);
if (skipped.length) console.warn(`Skipping ${skipped.length} URL(s) on another host, e.g. ${skipped[0]}`);

if (dryRun) {
  urlList.forEach((u) => console.log(u));
  process.exit(0);
}
if (!urlList.length) {
  console.log("Nothing to submit.");
  process.exit(0);
}

// 4. Submit in batches (max 10,000 per request) to Bing directly and to the shared IndexNow endpoint.
const endpoints = ["https://www.bing.com/indexnow", "https://api.indexnow.org/indexnow"];
let ok = false;
for (let i = 0; i < urlList.length; i += 10000) {
  const batch = urlList.slice(i, i + 10000);
  for (const ep of endpoints) {
    const res = await fetch(ep, {
      method: "POST",
      headers: { "content-type": "application/json; charset=utf-8", "user-agent": UA },
      body: JSON.stringify({ host, key, keyLocation, urlList: batch }),
    });
    console.log(`${ep}: HTTP ${res.status} for ${batch.length} URL(s)`);
    if (res.status === 200 || res.status === 202) ok = true;
  }
}

if (ok && found.size) writeFileSync(statePath, JSON.stringify(Object.fromEntries(found), null, 0));
process.exit(ok ? 0 : 1);
