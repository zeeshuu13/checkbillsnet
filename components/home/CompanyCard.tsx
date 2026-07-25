"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import type { Disco } from "@/lib/data/discos";
import { discoLogoUrl } from "@/lib/data/discos";
import { billCheckLandingPath } from "@/lib/seo/billCheck";

type Props = { disco: Disco };

/**
 * One DISCO in the "All Pakistan DISCOs" grid.
 *
 * The whole card is a single link. It used to be a `div[role="button"][tabIndex=0]` wrapping two
 * links, a `<button>` and a third link — four overlapping controls that all navigated to the same
 * URL, held together by `e.stopPropagation()` on every child. That is what produced the failing
 * touch targets Lighthouse reported, and it nested interactive elements inside a control
 * (WCAG 4.1.2), so screen readers announced a button containing links.
 *
 * The `role="button"` wrapper existed only to toggle a cosmetic "selected" border with no
 * functional effect, so it is gone along with the state that fed it.
 */
export function CompanyCard({ disco }: Props) {
  return (
    <Link
      href={billCheckLandingPath(disco.id)}
      className="hp-company"
      aria-label={`${disco.acronym} — ${disco.name}`}
    >
      <span className="hp-company__logo-wrap">
        <CompanyLogo id={disco.id} acronym={disco.acronym} />
      </span>
      <h3 className="hp-company__name">{disco.name}</h3>
      {/* A span, not a <button> — the card itself is the control. */}
      <span className="hp-company__btn">Check Bill</span>
    </Link>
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
      /* Decorative: the card's aria-label already names the company. */
      alt=""
      aria-hidden="true"
      width={64}
      height={64}
      className="hp-company__logo"
      loading="lazy"
      onError={() => setFailed(true)}
    />
  );
}
