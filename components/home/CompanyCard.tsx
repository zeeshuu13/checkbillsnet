"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import type { Disco } from "@/lib/data/discos";
import { discoLogoUrl } from "@/lib/data/discos";
import { billCheckLandingPath } from "@/lib/seo/billCheck";

type Props = {
  disco: Disco;
  selected: boolean;
  onSelect: () => void;
  onCheckBill: () => void;
};

export function CompanyCard({ disco, selected, onSelect, onCheckBill }: Props) {
  const companyHref = billCheckLandingPath(disco.id);

  return (
    <div
      className={`hp-company${selected ? " hp-company--selected" : ""}`}
      onClick={onSelect}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") { e.preventDefault(); onSelect(); }
      }}
      role="button"
      tabIndex={0}
      aria-label={`${disco.acronym} — ${disco.name}`}
    >
      <Link href={companyHref} className="hp-company__logo-wrap" onClick={(e) => e.stopPropagation()} aria-label={`${disco.acronym} bill page`}>
        <CompanyLogo id={disco.id} acronym={disco.acronym} />
      </Link>
      <h3 className="hp-company__name">
        <Link href={companyHref} onClick={(e) => e.stopPropagation()} style={{ color: "inherit", textDecoration: "none" }}>
          {disco.name}
        </Link>
      </h3>
      <button
        type="button"
        className="hp-company__btn"
        onClick={(e) => { e.stopPropagation(); onSelect(); onCheckBill(); }}
      >
        Check Bill
      </button>
      <p className="hp-company__sub">
        <Link href={companyHref} onClick={(e) => e.stopPropagation()}>Open {disco.acronym} page</Link>
      </p>
    </div>
  );
}

function CompanyLogo({ id, acronym }: { id: string; acronym: string }) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return <span className="hp-company__fallback">{acronym.slice(0, 2)}</span>;
  }

  return (
    <Image
      src={discoLogoUrl(id)}
      alt={`${acronym} logo`}
      width={64}
      height={64}
      className="hp-company__logo"
      loading="lazy"
      unoptimized
      onError={() => setFailed(true)}
    />
  );
}
