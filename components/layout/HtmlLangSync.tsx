"use client";

import { useEffect } from "react";

/**
 * The site has a single root `app/layout.tsx` (so `<html lang="en">` is fixed there), but
 * `/ur/*` pages are Urdu/RTL. Screen readers and some crawlers read `document.documentElement.lang`
 * rather than a nested wrapper's `lang`/`dir`, so this syncs the real attributes for as long as
 * an `/ur/*` page is mounted and restores English on unmount (client-side navigation back out).
 */
export function HtmlLangSync({ lang, dir }: { lang: string; dir: "ltr" | "rtl" }) {
  useEffect(() => {
    const html = document.documentElement;
    const prevLang = html.lang;
    const prevDir = html.dir;
    html.lang = lang;
    html.dir = dir;
    return () => {
      html.lang = prevLang;
      html.dir = prevDir;
    };
  }, [lang, dir]);

  return null;
}
