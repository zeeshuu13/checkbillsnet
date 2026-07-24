import type { Metadata } from "next";

/** Display / meta publisher string sitewide. */
export const SITE_PUBLISHER = "CheckBills.net";

/** Publisher meta as the global default (e.g. `_not-found`). */
export const sitePublisherKeywords: Pick<Metadata, "other"> = {
  other: { publisher: SITE_PUBLISHER },
};
