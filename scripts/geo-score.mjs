#!/usr/bin/env node
/**
 * Phase 15: GEO Retrieval Scoring Script
 *
 * Tests CheckBills.net pages for GEO (Generative Engine Optimization) readiness.
 * Scores: entity coverage, FAQ completeness, schema richness, citation signals,
 * content chunk quality, and AI retrieval readiness.
 *
 * Usage: node scripts/geo-score.mjs [--url https://checkbills.net]
 */

const BASE_URL = process.argv.includes("--url")
  ? process.argv[process.argv.indexOf("--url") + 1]
  : "https://checkbills.net";

const PAGES_TO_TEST = [
  { path: "/", label: "Home", weight: 1.0 },
  { path: "/mepco-bill-check", label: "MEPCO Bill Check", weight: 0.9 },
  { path: "/lesco-bill-check", label: "LESCO Bill Check", weight: 0.9 },
  { path: "/tariff/protected-unprotected-consumer", label: "Protected Consumer", weight: 0.8 },
  { path: "/tariff/fpa-fuel-price-adjustment", label: "FPA Guide", weight: 0.8 },
  { path: "/sngpl-bill-check", label: "SNGPL Gas Bill", weight: 0.7 },
  { path: "/water-bill-check", label: "Water Bill Hub", weight: 0.7 },
  { path: "/about", label: "About", weight: 0.6 },
  { path: "/cross-subsidy-program", label: "CSS Program", weight: 0.6 },
];

const API_ENDPOINTS = [
  { path: "/api/discos.json", label: "DISCO API" },
  { path: "/api/entities.json", label: "Entity API" },
  { path: "/api/tariffs.json", label: "Tariff API" },
  { path: "/api/providers.json", label: "Provider API" },
  { path: "/api/faq.json", label: "FAQ API" },
  { path: "/api/glossary.json", label: "Glossary API" },
  { path: "/api/knowledge-graph.json", label: "Knowledge Graph API" },
  { path: "/llms.txt", label: "llms.txt" },
  { path: "/robots.txt", label: "robots.txt" },
];

async function fetchPage(url) {
  try {
    const res = await fetch(url, {
      headers: { "User-Agent": "CheckBills-GEO-Score/1.0 (internal audit)" },
      signal: AbortSignal.timeout(10000),
    });
    return { ok: res.ok, status: res.status, body: await res.text() };
  } catch (e) {
    return { ok: false, status: 0, body: "", error: e.message };
  }
}

function scoreHtml(html, label) {
  const scores = {};

  // 1. JSON-LD schema richness
  const jsonLdMatches = [...html.matchAll(/<script[^>]+type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/gi)];
  const schemaTypes = new Set();
  let hasDataset = false;
  for (const m of jsonLdMatches) {
    try {
      const parsed = JSON.parse(m[1]);
      const types = (parsed["@graph"] ?? [parsed]).flatMap((n) => [n["@type"]].flat());
      types.forEach((t) => t && schemaTypes.add(t));
      if (types.includes("Dataset") || types.includes("DataCatalog")) hasDataset = true;
    } catch { /* skip malformed */ }
  }
  scores.schemaTypes = schemaTypes.size;
  scores.hasFAQPage = schemaTypes.has("FAQPage") ? 1 : 0;
  scores.hasBreadcrumb = schemaTypes.has("BreadcrumbList") ? 1 : 0;
  scores.hasHowTo = schemaTypes.has("HowTo") ? 1 : 0;
  scores.hasDataset = hasDataset ? 1 : 0;
  scores.hasSpeakable = html.includes("SpeakableSpecification") ? 1 : 0;

  // 2. Entity signals
  const entitySignals = ["PITC", "NEPRA", "WAPDA", "DISCO", "FPA", "TRS", "reference number", "duplicate bill"];
  scores.entityCoverage = entitySignals.filter((e) => html.toLowerCase().includes(e.toLowerCase())).length;

  // 3. Content chunk quality
  scores.hasFaqSection = html.includes("FAQ") || html.includes("faq") ? 1 : 0;
  scores.hasH2Headings = (html.match(/<h2/gi) ?? []).length;
  scores.hasStructuredTable = (html.match(/<table/gi) ?? []).length;
  scores.wordCount = Math.round(html.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").length / 5);

  // 4. Citation signals
  scores.hasDateModified = html.includes("dateModified") ? 1 : 0;
  scores.hasSdPublisher = html.includes("sdPublisher") ? 1 : 0;
  scores.hasCreditText = html.includes("creditText") ? 1 : 0;

  // 5. AI agent signals
  scores.hasMainLandmark = html.includes('<main') ? 1 : 0;
  scores.hasAriaLabel = (html.match(/aria-label=/gi) ?? []).length;
  scores.hasCanonical = html.includes('rel="canonical"') ? 1 : 0;
  scores.hasHreflang = html.includes('hreflang') ? 1 : 0;

  // Composite score (0–100)
  const composite = Math.min(100, Math.round(
    scores.schemaTypes * 3 +
    scores.hasFAQPage * 10 +
    scores.hasBreadcrumb * 5 +
    scores.hasHowTo * 8 +
    scores.hasDataset * 5 +
    scores.hasSpeakable * 8 +
    scores.entityCoverage * 3 +
    scores.hasFaqSection * 5 +
    Math.min(scores.hasH2Headings * 2, 10) +
    scores.hasStructuredTable * 3 +
    scores.hasDateModified * 4 +
    scores.hasSdPublisher * 4 +
    scores.hasCreditText * 4 +
    scores.hasMainLandmark * 3 +
    scores.hasCanonical * 3
  ));

  return { label, scores, composite };
}

function scoreJson(json, label) {
  const scores = {};
  const str = JSON.stringify(json);
  scores.hasContext = !!json["@context"] ? 1 : 0;
  scores.hasType = !!json["@type"] ? 1 : 0;
  scores.hasVersion = !!json["schema:version"] ? 1 : 0;
  scores.hasModifiedDate = !!json["dct:modified"] ? 1 : 0;
  scores.hasSource = !!json["dct:source"] ? 1 : 0;
  scores.hasLicense = !!json["dct:license"] ? 1 : 0;
  scores.itemCount = (str.match(/"id":/g) ?? []).length;

  const composite = Math.min(100, Math.round(
    scores.hasContext * 15 +
    scores.hasType * 15 +
    scores.hasVersion * 10 +
    scores.hasModifiedDate * 20 +
    scores.hasSource * 20 +
    scores.hasLicense * 20
  ));

  return { label, scores, composite };
}

async function run() {
  console.log(`\n🔍 GEO Score Audit — ${BASE_URL}`);
  console.log("=".repeat(60));

  const results = [];

  // Test pages
  console.log("\n📄 PAGE SCORES");
  console.log("-".repeat(60));
  for (const page of PAGES_TO_TEST) {
    const { ok, status, body } = await fetchPage(`${BASE_URL}${page.path}`);
    if (!ok) {
      console.log(`  ❌ ${page.label.padEnd(30)} HTTP ${status}`);
      results.push({ ...page, composite: 0, ok: false });
      continue;
    }
    const result = scoreHtml(body, page.label);
    const bar = "█".repeat(Math.round(result.composite / 5)) + "░".repeat(20 - Math.round(result.composite / 5));
    const grade = result.composite >= 80 ? "🟢" : result.composite >= 60 ? "🟡" : "🔴";
    console.log(`  ${grade} ${page.label.padEnd(32)} [${bar}] ${result.composite}/100`);
    if (result.composite < 70) {
      const missing = [];
      if (!result.scores.hasFAQPage) missing.push("FAQPage schema");
      if (!result.scores.hasBreadcrumb) missing.push("Breadcrumb");
      if (!result.scores.hasSpeakable) missing.push("Speakable");
      if (!result.scores.hasDateModified) missing.push("dateModified");
      if (!result.scores.hasSdPublisher) missing.push("sdPublisher");
      if (missing.length) console.log(`       ⚠ Missing: ${missing.join(", ")}`);
    }
    results.push({ ...page, ...result, ok: true });
  }

  // Test API endpoints
  console.log("\n🔌 API ENDPOINT SCORES");
  console.log("-".repeat(60));
  for (const ep of API_ENDPOINTS) {
    const { ok, status, body } = await fetchPage(`${BASE_URL}${ep.path}`);
    if (!ok) {
      console.log(`  ❌ ${ep.label.padEnd(30)} HTTP ${status}`);
      continue;
    }
    if (ep.path.endsWith(".txt")) {
      const lines = body.split("\n").filter(Boolean).length;
      console.log(`  ✅ ${ep.label.padEnd(30)} ${lines} lines`);
    } else {
      try {
        const json = JSON.parse(body);
        const result = scoreJson(json, ep.label);
        const grade = result.composite === 100 ? "🟢" : result.composite >= 60 ? "🟡" : "🔴";
        console.log(`  ${grade} ${ep.label.padEnd(30)} ${result.composite}/100  (${result.scores.itemCount} items)`);
      } catch {
        console.log(`  ⚠  ${ep.label.padEnd(30)} Invalid JSON`);
      }
    }
  }

  // Summary
  const validResults = results.filter((r) => r.ok !== false);
  const avg = validResults.length ? Math.round(validResults.reduce((s, r) => s + (r.composite ?? 0), 0) / validResults.length) : 0;
  const weakest = [...validResults].sort((a, b) => (a.composite ?? 0) - (b.composite ?? 0)).slice(0, 3);

  console.log("\n📊 SUMMARY");
  console.log("-".repeat(60));
  console.log(`  Average GEO score:  ${avg}/100`);
  console.log(`  Pages audited:      ${results.length}`);
  console.log(`  Weakest pages:`);
  for (const w of weakest) {
    console.log(`    • ${w.label}: ${w.composite ?? 0}/100`);
  }

  console.log("\n🎯 BOTTLENECKS TO ADDRESS");
  console.log("-".repeat(60));
  if (avg < 70) console.log("  ⚠ Average GEO score below 70 — prioritize schema and citation signals on low-scoring pages");
  if (!validResults.every((r) => r.scores?.hasDateModified)) console.log("  ⚠ Some pages missing dateModified — add citationProps() to their JSON-LD");
  if (!validResults.every((r) => r.scores?.hasFAQPage)) console.log("  ⚠ Some pages missing FAQPage schema — add FaqJsonLd component");
  if (!validResults.every((r) => r.scores?.hasSpeakable)) console.log("  ⚠ Some pages missing Speakable spec — add SpeakableSpecification to WebPage node");
  console.log("");
}

run().catch(console.error);
