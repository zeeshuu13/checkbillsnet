import type { Metadata } from "next";
import { getSiteUrl } from "@/lib/seo/siteUrl";

const defaultImage = (base: string) => ({
  url: `${base}/checkbills-net-logo.png`,
  width: 1200,
  height: 630,
  alt: "CheckBills.net — Pakistan electricity bills",
});

/**
 * Share-card images for pages that build their own `openGraph`/`twitter` objects.
 *
 * Next.js *replaces* rather than merges `openGraph` when a child route defines it, so a page
 * that sets `openGraph: { title, description }` silently drops the root layout's image and
 * ships a share card with no picture. Spreading these constants keeps that from happening
 * without forcing every page through `publicIndexOgTwitter()`.
 */
export function ogImages() {
  return [defaultImage(getSiteUrl())];
}

export function twitterImages() {
  return [`${getSiteUrl()}/checkbills-net-logo.png`];
}

/** Consistent Open Graph + Twitter + index robots for public marketing pages. */
export function publicIndexOgTwitter(
  path: string,
  title: string,
  description: string,
  ogType: "website" | "article" = "website"
): Pick<Metadata, "openGraph" | "twitter" | "robots"> {
  const base = getSiteUrl();
  const url = `${base}${path.startsWith("/") ? path : `/${path}`}`;
  return {
    openGraph: {
      title,
      description,
      url,
      type: ogType,
      siteName: "CheckBills.net",
      locale: "en_PK",
      images: [defaultImage(base)],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [`${base}/checkbills-net-logo.png`],
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-image-preview": "large",
        "max-snippet": -1,
        "max-video-preview": -1,
      },
    },
  };
}

/** Open Graph + Twitter for pages that must not be indexed (e.g. 404). */
export function noIndexOgTwitter(
  title: string,
  description: string
): Pick<Metadata, "openGraph" | "twitter" | "robots"> {
  const base = getSiteUrl();
  return {
    openGraph: {
      title,
      description,
      url: base,
      siteName: "CheckBills.net",
      locale: "en_PK",
      images: [defaultImage(base)],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [`${base}/checkbills-net-logo.png`],
    },
    robots: {
      index: false,
      follow: true,
      googleBot: {
        index: false,
        follow: true,
      },
    },
  };
}
