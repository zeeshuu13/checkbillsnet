"use client";

import { useMemo, useState, startTransition } from "react";
import { CompanyCard } from "./CompanyCard";
import { DISCOS } from "@/lib/data/discos";

export function HomeCompanies() {
  const [gridFilter, setGridFilter] = useState("");

  const filteredDiscos = useMemo(() => {
    const q = gridFilter.trim().toLowerCase();
    if (!q) return DISCOS;
    return DISCOS.filter(d => d.name.toLowerCase().includes(q) || d.acronym.toLowerCase().includes(q));
  }, [gridFilter]);

  return (
    <section className="section" id="companies" aria-labelledby="companies-title">
      <div className="section-inner">
        <div className="section-head section-head--center">
          <p className="eyebrow">All Supported Companies</p>
          <h2 id="companies-title" className="section-title">All Pakistan DISCOs</h2>
          <p className="section-deck">CheckBills.net supports all 11 major electricity distribution companies across Pakistan.</p>
        </div>
        <div className="hp-filter">
          <label htmlFor="disco-filter" className="visually-hidden">Filter companies</label>
          <input
            id="disco-filter"
            type="search"
            className="hp-filter__input"
            placeholder="🔍  Search by name or acronym…"
            value={gridFilter}
            onChange={e => {
              const v = e.target.value;
              startTransition(() => setGridFilter(v));
            }}
          />
        </div>
        <div className="hp-companies">
          {filteredDiscos.map(disco => (
            <CompanyCard key={disco.id} disco={disco} />
          ))}
        </div>
        {filteredDiscos.length === 0 && (
          <p style={{ textAlign: "center", color: "var(--text-3)", marginTop: "2rem" }}>
            No companies match your search.
          </p>
        )}
      </div>
    </section>
  );
}
