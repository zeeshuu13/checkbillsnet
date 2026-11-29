"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";

const ADSENSE_CLIENT = "ca-pub-7875200633424007";
const SCRIPT_ID = "adsbygoogle-js";

type AdAttrs = Record<string, string>;

/** Per-format markup, copied from AdSense's generated code for each unit type. */
const FORMAT_ATTRS: Record<"display" | "banner" | "inArticle" | "multiplex", AdAttrs> = {
  /** Slim horizontal banner for the header slot, so it never pushes content far down. */
  banner: { "data-ad-format": "horizontal", "data-full-width-responsive": "false" },
  display: { "data-ad-format": "auto", "data-full-width-responsive": "true" },
  inArticle: { "data-ad-layout": "in-article", "data-ad-format": "fluid" },
  multiplex: { "data-ad-format": "autorelaxed" },
};

declare global {
  interface Window {
    adsbygoogle?: unknown[];
  }
}

/**
 * Inject the AdSense loader once, after hydration. Adding it as a plain tag in the
 * server HTML lets it mutate the DOM before React hydrates (React error #418), and
 * next/script adds a data-nscript attribute AdSense warns about.
 */
function ensureAdSenseScript() {
  if (document.getElementById(SCRIPT_ID)) return;
  if (document.querySelector('script[src*="adsbygoogle.js"]')) return;
  const s = document.createElement("script");
  s.id = SCRIPT_ID;
  s.async = true;
  s.crossOrigin = "anonymous";
  s.src = `https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${ADSENSE_CLIENT}`;
  document.head.appendChild(s);
}

function AdUnit({ slot, format }: { slot: string; format: keyof typeof FORMAT_ATTRS }) {
  const ref = useRef<HTMLModElement>(null);

  useEffect(() => {
    ensureAdSenseScript();
    const el = ref.current;
    if (!el || el.getAttribute("data-adsbygoogle-status")) return;
    try {
      (window.adsbygoogle = window.adsbygoogle || []).push({});
    } catch {
      // ad blocked or script not ready
    }
  }, []);

  return (
    <ins
      ref={ref}
      className="adsbygoogle"
      style={format === "inArticle" ? { display: "block", textAlign: "center" } : { display: "block" }}
      data-ad-client={ADSENSE_CLIENT}
      data-ad-slot={slot}
      {...FORMAT_ATTRS[format]}
    />
  );
}

/**
 * One AdSense unit. Remounts on route change so a fresh ad loads, and collapses
 * when Google leaves it unfilled (see the `.adsense-wrap` CSS rule).
 */
export function AdSenseSlot({
  slot,
  format = "display",
  className = "",
}: {
  slot: string;
  format?: keyof typeof FORMAT_ATTRS;
  className?: string;
}) {
  const pathname = usePathname();
  return (
    <div className={`adsense-wrap ${className}`}>
      <AdUnit key={pathname} slot={slot} format={format} />
    </div>
  );
}
