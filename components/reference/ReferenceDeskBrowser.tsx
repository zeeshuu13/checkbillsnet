"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  REFERENCE_DESK_TERMS,
  REFERENCE_DESK_CATEGORIES,
  type ReferenceTerm,
} from "@/lib/content/referenceDeskTerms";

const CATEGORY_ORDER: ReferenceTerm["category"][] = [
  "entities",
  "bill",
  "tariff",
  "connections",
  "payment",
  "utilities",
];

/**
 * Client-side filter over the Reference Desk's ~45 terms — instant, no network request, since
 * the whole dataset is a few KB. Not a site-wide search; scoped to this glossary page only.
 */
export function ReferenceDeskBrowser() {
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return REFERENCE_DESK_TERMS;
    return REFERENCE_DESK_TERMS.filter((t) => {
      const haystack = [t.term, ...(t.alsoKnownAs ?? []), t.definition].join(" ").toLowerCase();
      return haystack.includes(q);
    });
  }, [query]);

  const grouped = CATEGORY_ORDER.map((cat) => ({
    cat,
    label: REFERENCE_DESK_CATEGORIES[cat],
    terms: filtered.filter((t) => t.category === cat),
  })).filter((g) => g.terms.length > 0);

  return (
    <div>
      <div style={{ marginBottom: "1.75rem" }}>
        <label htmlFor="reference-desk-search" style={{ display: "block", fontWeight: 700, marginBottom: ".4rem", color: "var(--ink)", fontSize: ".9rem" }}>
          Search terms
        </label>
        <input
          id="reference-desk-search"
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="e.g. FPA, LPS, reference number, NEPRA..."
          style={{
            width: "100%",
            maxWidth: 420,
            padding: ".65rem .9rem",
            border: "1px solid var(--border-2)",
            borderRadius: "var(--r-sm)",
            fontSize: ".95rem",
            background: "var(--surface)",
            color: "var(--ink)",
          }}
        />
        {query.trim() && (
          <p style={{ fontSize: ".82rem", color: "var(--text-3)", margin: ".5rem 0 0" }}>
            {filtered.length} of {REFERENCE_DESK_TERMS.length} terms match &ldquo;{query}&rdquo;
          </p>
        )}
      </div>

      {grouped.length === 0 && (
        <p className="legal-page__p">No terms match that search. Try a shorter word, or browse the categories above.</p>
      )}

      {grouped.map(({ cat, label, terms }) => (
        <section key={cat} aria-labelledby={`ref-cat-${cat}`} style={{ marginBottom: "1.75rem" }}>
          <h2 id={`ref-cat-${cat}`} className="legal-page__h2">{label}</h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: ".9rem" }}>
            {terms.map((t) => (
              <div
                key={t.slug}
                id={t.slug}
                style={{
                  background: "var(--surface)",
                  border: "1px solid var(--border-2)",
                  borderRadius: "var(--r-md)",
                  boxShadow: "var(--sh-xs)",
                  padding: "1rem 1.15rem",
                  scrollMarginTop: "5rem",
                }}
              >
                <p style={{ fontWeight: 700, color: "var(--ink)", margin: "0 0 .3rem", fontSize: ".95rem" }}>
                  {t.term}
                  {t.alsoKnownAs && t.alsoKnownAs.length > 0 && (
                    <span style={{ fontWeight: 400, color: "var(--text-3)", fontSize: ".78em" }}>
                      {" "}
                      ({t.alsoKnownAs.join(", ")})
                    </span>
                  )}
                </p>
                <p style={{ color: "var(--text-2)", lineHeight: 1.7, margin: "0 0 .5rem", fontSize: ".88rem" }}>
                  {t.definition}
                </p>
                {t.seeAlso && (
                  <Link href={t.seeAlso.path} className="seo-tool-page__link" style={{ fontSize: ".85rem" }}>
                    {t.seeAlso.label} →
                  </Link>
                )}
              </div>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}
