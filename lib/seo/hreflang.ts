/**
 * Build `alternates` with hreflang pairs (`en-PK`, `ur-PK`, `x-default`) for a page.
 * Pass the English path (no locale prefix, e.g. `/mepco-bill-check`); the Urdu mirror
 * is assumed to live at `/ur{englishPath}` which matches the current app routing.
 */

import type { Metadata } from "next";
import { getSiteUrl } from "@/lib/seo/siteUrl";

type Input = {
  /** Path for the English URL, starting with `/`. Use `""` for home. */
  englishPath: string;
  /** Override when Urdu path is not simply `/ur{englishPath}`. */
  urduPath?: string;
  /** When this URL has no Urdu mirror, pass `false`. */
  hasUrdu?: boolean;
  /** When the current page **is** the Urdu mirror, set true so canonical points to Urdu. */
  isUrduPrimary?: boolean;
};

export function buildAlternates(input: Input): NonNullable<Metadata["alternates"]> {
  const base = getSiteUrl();
  const englishPath = normalize(input.englishPath);
  const urduPath = input.urduPath ?? (input.hasUrdu === false ? undefined : `/ur${englishPath || "/"}`);

  const enUrl = `${base}${englishPath}`;
  const urUrl = urduPath ? `${base}${normalize(urduPath)}` : undefined;

  const languages: Record<string, string> = { "en-PK": enUrl };
  if (urUrl) languages["ur-PK"] = urUrl;
  languages["x-default"] = enUrl;

  return {
    canonical: input.isUrduPrimary && urUrl ? urUrl : enUrl,
    languages,
  };
}

function normalize(p: string): string {
  if (!p) return "";
  const s = p.startsWith("/") ? p : `/${p}`;
  return s.length > 1 && s.endsWith("/") ? s.slice(0, -1) : s;
}
