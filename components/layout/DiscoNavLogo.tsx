"use client";

import { useState } from "react";
import { discoLogoUrl } from "@/lib/data/discos";

/** Small DISCO logo for header dropdown / desktop menu (native img — reliable with PITC URLs). */
export function DiscoNavLogo({ id, acronym }: { id: string; acronym: string }) {
  const [failed, setFailed] = useState(false);
  if (failed) {
    return (
      <span className="site-header__disco-logo-fallback" aria-hidden>
        {acronym.slice(0, 2)}
      </span>
    );
  }
  return (
    // eslint-disable-next-line @next/next/no-img-element -- external PITC logos; Next/Image can delay/hide in dropdown
    <img
      src={discoLogoUrl(id)}
      alt=""
      width={28}
      height={28}
      className="site-header__disco-logo-img"
      loading="lazy"
      decoding="async"
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
    />
  );
}
