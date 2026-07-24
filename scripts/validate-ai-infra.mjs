#!/usr/bin/env node
/**
 * Phase 27: AI Infrastructure Validation Script.
 *
 * Tests all AI/GEO endpoints for:
 *   - Response shape correctness
 *   - Cross-document consistency (entity IDs, API URLs, DISCO lists)
 *   - Knowledge graph integrity (no dangling edge IDs)
 *   - OpenAPI / MCP schema completeness
 *   - Trust signal presence
 *   - Content-index coverage vs actual route list
 *
 * Usage:
 *   node scripts/validate-ai-infra.mjs --url https://checkbills.net
 *   node scripts/validate-ai-infra.mjs --url http://localhost:3000
 */

import { parseArgs } from "node:util";

const { values: argv } = parseArgs({
  options: {
    url: { type: "string", short: "u", default: "http://localhost:3000" },
    verbose: { type: "boolean", short: "v", default: false },
  },
});

const BASE = argv.url.replace(/\/$/, "");
const VERBOSE = argv.verbose;
const results = [];
let pass = 0, fail = 0;

// ── Helpers ────────────────────────────────────────────────────────────────

async function fetchJson(path) {
  const res = await fetch(`${BASE}${path}`);
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return res.json();
}

function assert(condition, label, detail = "") {
  if (condition) {
    pass++;
    results.push({ ok: true, label });
    if (VERBOSE) console.log(`  ✓ ${label}`);
  } else {
    fail++;
    results.push({ ok: false, label, detail });
    console.warn(`  ✗ ${label}${detail ? " — " + detail : ""}`);
  }
}

function section(name) {
  console.log(`\n▸ ${name}`);
}

// ── Tests ─────────────────────────────────────────────────────────────────

section("API Endpoint Availability");
const endpoints = [
  "/api/discos.json",
  "/api/entities.json",
  "/api/tariffs.json",
  "/api/providers.json",
  "/api/faq.json",
  "/api/glossary.json",
  "/api/knowledge-graph.json",
  "/api/actions.json",
  "/api/conversations.json",
  "/api/trust.json",
  "/mcp/context.json",
  "/mcp/tools.json",
  "/mcp/resources.json",
  "/agent-map.json",
  "/semantic-index.json",
  "/topic-map.json",
  "/content-index.json",
  "/openapi.json",
  "/.well-known/ai-plugin.json",
  "/llms.txt",
];

const knowledgePackTopics = ["electricity", "tariff", "payments", "gas", "water", "internet", "solar", "programs"];
const allEndpoints = [
  ...endpoints,
  ...knowledgePackTopics.map((t) => `/api/knowledge-packs/${t}`),
];

const fetched = {};
for (const path of allEndpoints) {
  try {
    const res = await fetch(`${BASE}${path}`);
    fetched[path] = res.ok ? (path.endsWith(".txt") ? await res.text() : await res.json()) : null;
    assert(res.ok, `${path} returns 200`);
    if (res.ok) {
      const ct = res.headers.get("content-type") ?? "";
      const expectJson = !path.endsWith(".txt");
      assert(
        expectJson ? ct.includes("application/json") : ct.includes("text/plain"),
        `${path} Content-Type correct`
      );
      const cors = res.headers.get("access-control-allow-origin");
      assert(cors === "*", `${path} CORS open (*)`, cors ?? "missing header");
    }
  } catch (e) {
    fetched[path] = null;
    assert(false, `${path} reachable`, e.message);
  }
}

// ── DISCO consistency ──────────────────────────────────────────────────────

section("DISCO Consistency");
const discos = fetched["/api/discos.json"];
const EXPECTED_DISCOS = ["mepco","lesco","fesco","iesco","gepco","pesco","hesco","sepco","qesco","tesco","hazeco"];

if (discos?.discos) {
  const ids = discos.discos.map((d) => d.id);
  assert(ids.length === 11, "DISCO count = 11", `got ${ids.length}`);
  for (const id of EXPECTED_DISCOS) {
    assert(ids.includes(id), `DISCO '${id}' present in /api/discos.json`);
  }
  const missingFields = discos.discos.filter((d) => !d.helpline || !d.province || !d.billingPortal);
  assert(missingFields.length === 0, "All DISCOs have helpline, province, billingPortal", missingFields.map((d) => d.id).join(", "));
} else {
  assert(false, "discos.json has .discos array");
}

// Cross-check: agent-map disco IDs
const agentMap = fetched["/agent-map.json"];
if (agentMap?.nodes) {
  const discoNodes = agentMap.nodes.filter((n) => n.disco_id);
  assert(discoNodes.length === 11, "agent-map.json has 11 disco nodes");
}

// Cross-check: mcp/resources.json disco count
const resources = fetched["/mcp/resources.json"];
if (resources?.resource_groups) {
  const discoGroup = resources.resource_groups.find((g) => g.id === "disco-pages");
  assert(discoGroup?.count === 11, "mcp/resources.json disco-pages count = 11", `got ${discoGroup?.count}`);
}

// ── Entity consistency ─────────────────────────────────────────────────────

section("Entity Consistency");
const entities = fetched["/api/entities.json"];
const kg = fetched["/api/knowledge-graph.json"];

if (entities?.entities) {
  assert(entities.entities.length >= 20, `entities.json has ≥20 entities`, `got ${entities.entities.length}`);
  const entityIds = new Set(entities.entities.map((e) => e.id));
  assert(entityIds.has("pitc"), "entity 'pitc' exists");
  assert(entityIds.has("nepra"), "entity 'nepra' exists");
  assert(entityIds.has("k-electric"), "entity 'k-electric' exists");
  assert(entityIds.has("fpa"), "entity 'fpa' exists");

  if (kg?.edges) {
    const nodeIds = new Set((kg.nodes ?? []).map((n) => n.id));
    const danglingEdges = kg.edges.filter((e) => !nodeIds.has(e.from) || !nodeIds.has(e.to));
    assert(danglingEdges.length === 0, "knowledge-graph.json: no dangling edges", danglingEdges.slice(0, 3).map((e) => `${e.from}→${e.to}`).join(", "));
  }
}

// ── Tariff data integrity ──────────────────────────────────────────────────

section("Tariff Data Integrity");
const tariffs = fetched["/api/tariffs.json"];
if (tariffs) {
  assert(!!tariffs.disclaimer, "tariffs.json has disclaimer");
  assert(!!tariffs.surcharges && tariffs.surcharges.length >= 5, "tariffs.json has ≥5 surcharges", `got ${tariffs.surcharges?.length}`);
  const fpa = tariffs.surcharges?.find((s) => s.code === "FPA" || s.name?.includes("FPA") || s.id === "fpa");
  assert(!!fpa, "FPA surcharge present in tariffs.json");
  assert(!!tariffs.categories?.A1 || !!tariffs.categories?.residential, "tariffs.json has residential category");
}

// ── Knowledge Packs ────────────────────────────────────────────────────────

section("Knowledge Packs");
for (const topic of knowledgePackTopics) {
  const pack = fetched[`/api/knowledge-packs/${topic}`];
  if (pack) {
    assert(!!pack.summary && pack.summary.length > 50, `knowledge-packs/${topic} has summary (>50 chars)`);
    assert(Array.isArray(pack.faqs) && pack.faqs.length > 0, `knowledge-packs/${topic} has FAQs`);
    assert(Array.isArray(pack.key_facts) && pack.key_facts.length > 0, `knowledge-packs/${topic} has key_facts`);
    assert(Array.isArray(pack.definitions) && pack.definitions.length > 0, `knowledge-packs/${topic} has definitions`);
    assert(!!pack.canonical_page, `knowledge-packs/${topic} has canonical_page`);
    assert(!!pack.last_verified, `knowledge-packs/${topic} has last_verified`);
  } else {
    assert(false, `knowledge-packs/${topic} fetched`);
  }
}

// ── Conversational mappings ────────────────────────────────────────────────

section("Conversational Mappings");
const convs = fetched["/api/conversations.json"];
if (convs?.intents) {
  assert(convs.intents.length >= 10, `conversations.json has ≥10 intents`, `got ${convs.intents.length}`);
  const ke = convs.intents.find((i) => i.id === "check-ke-bill");
  assert(!!ke, "K-Electric disambiguation intent present");
  assert(ke?.disambiguation?.important === true, "K-Electric intent marked disambiguation.important=true");
  const allHaveAnswerPage = convs.intents.every((i) => !!i.answer_page);
  assert(allHaveAnswerPage, "All intents have answer_page");
  const allHaveFollowUps = convs.intents.every((i) => Array.isArray(i.follow_ups) && i.follow_ups.length > 0);
  assert(allHaveFollowUps, "All intents have follow_ups");
}

// ── Trust signals ──────────────────────────────────────────────────────────

section("Trust Signals");
const trust = fetched["/api/trust.json"];
if (trust) {
  assert(!!trust.affiliation && trust.affiliation.includes("not affiliated"), "trust.json declares independence from WAPDA/NEPRA");
  assert(!!trust.data_provenance?.electricity_bills, "trust.json has electricity_bills provenance");
  assert(!!trust.source_confidence?.k_electric_information?.disambiguation, "trust.json has K-Electric disambiguation signal");
  assert(!!trust.editorial_policy?.url, "trust.json has editorial_policy.url");
  assert(!!trust.citation_metadata?.sdLicense, "trust.json has CC BY 4.0 license in citation_metadata");
  assert(Array.isArray(trust.llm_citation_guidance?.important_disclaimers) && trust.llm_citation_guidance.important_disclaimers.length >= 3, "trust.json has ≥3 LLM disclaimers");
}

// ── MCP compliance ─────────────────────────────────────────────────────────

section("MCP Context & Tools");
const mcpCtx = fetched["/mcp/context.json"];
const mcpTools = fetched["/mcp/tools.json"];

if (mcpCtx) {
  assert(mcpCtx.site?.name === "CheckBills.net", "mcp/context.json site.name correct");
  assert(!!mcpCtx.coverage?.electricity?.not_covered, "mcp/context.json has K-Electric exclusion");
  assert(Array.isArray(mcpCtx.data_apis?.endpoints) && mcpCtx.data_apis.endpoints.length >= 10, `mcp/context.json has ≥10 data API endpoints`);
  assert(Array.isArray(mcpCtx.authority_hubs) && mcpCtx.authority_hubs.length >= 6, `mcp/context.json has ≥6 hubs`);
}

if (mcpTools?.tools) {
  assert(mcpTools.tools.length >= 8, `mcp/tools.json has ≥8 tools`, `got ${mcpTools.tools.length}`);
  const allHaveSchema = mcpTools.tools.every((t) => t.input_schema?.type && t.output_schema?.type);
  assert(allHaveSchema, "All MCP tools have input_schema and output_schema");
  const billTool = mcpTools.tools.find((t) => t.name === "check_electricity_bill");
  assert(!!billTool?.note?.includes("K-Electric"), "check_electricity_bill tool includes K-Electric note");
}

// ── OpenAPI spec ───────────────────────────────────────────────────────────

section("OpenAPI Spec");
const openapi = fetched["/openapi.json"];
if (openapi) {
  assert(openapi.openapi === "3.0.0", "openapi.json version = 3.0.0");
  const paths = Object.keys(openapi.paths ?? {});
  assert(paths.length >= 10, `openapi.json has ≥10 paths`, `got ${paths.length}`);
  assert(!!openapi.paths?.["/api/bill"]?.post, "openapi.json has POST /api/bill");
  assert(!!openapi.paths?.["/api/knowledge-packs/{topic}"]?.get, "openapi.json has GET /api/knowledge-packs/{topic}");
  assert(!!openapi["x-k-electric-note"], "openapi.json has x-k-electric-note extension");
  assert(!!openapi.info?.license?.url, "openapi.json has license.url");
}

// ── AI plugin manifest ─────────────────────────────────────────────────────

section("AI Plugin Manifest");
const aiPlugin = fetched["/.well-known/ai-plugin.json"];
if (aiPlugin) {
  assert(aiPlugin.schema_version === "v1", "ai-plugin.json schema_version = v1");
  assert(aiPlugin.auth?.type === "none", "ai-plugin.json auth.type = none");
  assert(aiPlugin.api?.type === "openapi", "ai-plugin.json api.type = openapi");
  assert(!!aiPlugin.api?.url?.includes("openapi.json"), "ai-plugin.json links to openapi.json");
  assert(aiPlugin.description_for_model?.includes("K-Electric"), "ai-plugin.json description_for_model includes K-Electric disambiguation");
}

// ── Semantic index ─────────────────────────────────────────────────────────

section("Semantic Index");
const semIdx = fetched["/semantic-index.json"];
if (semIdx?.chunks) {
  assert(semIdx.chunks.length >= 20, `semantic-index.json has ≥20 chunks`, `got ${semIdx.chunks.length}`);
  const answerChunks = semIdx.chunks.filter((c) => c.type === "answer-block");
  assert(answerChunks.length >= 4, `semantic-index.json has ≥4 answer-block chunks`, `got ${answerChunks.length}`);
  const keChunk = semIdx.chunks.find((c) => c.id === "answer-k-electric-clarification");
  assert(!!keChunk, "K-Electric clarification chunk present in semantic-index.json");
  const allHaveText = semIdx.chunks.every((c) => typeof c.text === "string" && c.text.length > 20);
  assert(allHaveText, "All semantic chunks have non-trivial text");
}

// ── Agent map integrity ────────────────────────────────────────────────────

section("Agent Map Integrity");
if (agentMap) {
  assert(Array.isArray(agentMap.nodes) && agentMap.nodes.length >= 20, `agent-map.json has ≥20 nodes`, `got ${agentMap.nodes?.length}`);
  assert(!!agentMap.routing_decision_tree?.step_1?.toLowerCase().includes("karachi"), "agent-map.json routing step 1 handles K-Electric");
  assert(Array.isArray(agentMap.api_endpoints) && agentMap.api_endpoints.length >= 8, "agent-map.json has ≥8 API endpoints");
  assert(!!agentMap.disambiguation_first?.k_electric, "agent-map.json has k_electric disambiguation rule");
  assert(Array.isArray(agentMap.bootstrap_sequence) && agentMap.bootstrap_sequence.length >= 3, "agent-map.json has bootstrap_sequence");
}

// ── LLMs.txt ──────────────────────────────────────────────────────────────

section("LLMs.txt");
const llmsTxt = fetched["/llms.txt"];
if (typeof llmsTxt === "string") {
  assert(llmsTxt.includes("CheckBills.net"), "llms.txt mentions CheckBills.net");
  assert(llmsTxt.includes("K-Electric"), "llms.txt includes K-Electric disambiguation");
  assert(llmsTxt.includes("FPA"), "llms.txt mentions FPA");
  assert(llmsTxt.includes("PITC"), "llms.txt mentions PITC");
  assert(llmsTxt.includes("NEPRA"), "llms.txt mentions NEPRA");
  assert(llmsTxt.length > 5000, "llms.txt length > 5000 chars (substantial content)", `got ${llmsTxt.length}`);
}

// ── Content-index coverage ─────────────────────────────────────────────────

section("Content Index Coverage");
const contentIdx = fetched["/content-index.json"];
if (contentIdx?.pages) {
  assert(contentIdx.pages.length >= 25, `content-index has ≥25 pages`, `got ${contentIdx.pages.length}`);
  assert(contentIdx.apis.length >= 10, `content-index has ≥10 APIs`, `got ${contentIdx.apis.length}`);
  assert(contentIdx.agent_resources.length >= 8, `content-index has ≥8 agent resources`, `got ${contentIdx.agent_resources.length}`);
  const homeEntry = contentIdx.pages.find((p) => p.url === `${BASE}/`);
  assert(!!homeEntry, "content-index has home page entry");
}

// ── Final score ────────────────────────────────────────────────────────────

const total = pass + fail;
const score = Math.round((pass / total) * 100);
console.log(`\n${"─".repeat(60)}`);
console.log(`AI Infrastructure Validation: ${pass}/${total} checks passed — Score: ${score}/100`);
console.log(`${"─".repeat(60)}`);

if (fail > 0) {
  console.log(`\nFailed checks (${fail}):`);
  results.filter((r) => !r.ok).forEach((r) => {
    console.log(`  ✗ ${r.label}${r.detail ? " — " + r.detail : ""}`);
  });
}

if (score === 100) console.log("\n✓ All AI infrastructure checks passed.\n");
else if (score >= 90) console.log("\n✓ AI infrastructure is production-ready. Minor issues above.\n");
else if (score >= 75) console.log("\n⚠ AI infrastructure needs attention before full deployment.\n");
else console.log("\n✗ AI infrastructure has significant gaps. Review failed checks.\n");

process.exit(fail > 0 ? 1 : 0);
