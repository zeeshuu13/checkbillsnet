/**
 * Build identity, used to decide whether a returning visitor should be told the site changed.
 *
 * Bump `SITE_BUILD_ID` and rewrite `SITE_UPDATE_NOTE` when a release contains something a user
 * would actually want to hear about. Leaving them alone means no notification fires, which is the
 * correct default — a notification for a CSS tweak trains people to disable notifications.
 */
export const SITE_BUILD_ID = "2026-07-25.1";

/** One sentence, shown as the notification body. Written for a person, not a changelog. */
export const SITE_UPDATE_NOTE =
  "Water and broadband bill lookups have been added, alongside electricity and gas.";
