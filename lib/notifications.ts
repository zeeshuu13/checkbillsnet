/**
 * Browser notification support.
 *
 * ── What this delivers today, and what it cannot ──────────────────────────────
 * Everything here runs on the device. Two things genuinely work with no backend:
 *
 *   1. Site updates — when the deployed build stamp changes, the next visit surfaces a
 *      notification describing what changed.
 *   2. Billing reminders — for each reference the visitor has looked up, we remember roughly
 *      when in the month their bill appeared and remind them near that point.
 *
 * What it cannot do without server infrastructure is wake the device while the site is closed.
 * That needs the Web Push protocol: a VAPID key pair, a `pushManager.subscribe()` call whose
 * endpoint is stored server-side, and a job that polls PITC per stored reference number.
 *
 * That last part is the reason it is not built. Polling per user means holding a database of
 * reference numbers, which is precisely what `/privacy` says this site does not do. Turning it
 * on is a product decision with a privacy-policy consequence, not just a missing endpoint. The
 * service worker already handles `push` events, so the client half is ready if that call is made.
 */

export const NOTIFY_PREF_KEY = "cb_notify_prefs";
export const NOTIFY_SEEN_BUILD_KEY = "cb_notify_build";
export const NOTIFY_LAST_REMINDER_KEY = "cb_notify_last";

export type NotifyPrefs = {
  /** Remind me when a bill is likely to be available for a reference I have looked up. */
  billReminders: boolean;
  /** Tell me when something meaningful changes on the site. */
  siteUpdates: boolean;
};

export const DEFAULT_PREFS: NotifyPrefs = { billReminders: true, siteUpdates: true };

export type PermissionState = "unsupported" | "default" | "granted" | "denied";

export function getPermissionState(): PermissionState {
  if (typeof window === "undefined") return "unsupported";
  if (!("Notification" in window) || !("serviceWorker" in navigator)) return "unsupported";
  return Notification.permission as PermissionState;
}

export function readPrefs(): NotifyPrefs {
  if (typeof window === "undefined") return DEFAULT_PREFS;
  try {
    const raw = window.localStorage.getItem(NOTIFY_PREF_KEY);
    if (!raw) return DEFAULT_PREFS;
    const parsed = JSON.parse(raw) as Partial<NotifyPrefs>;
    return {
      billReminders: parsed.billReminders ?? DEFAULT_PREFS.billReminders,
      siteUpdates: parsed.siteUpdates ?? DEFAULT_PREFS.siteUpdates,
    };
  } catch {
    return DEFAULT_PREFS;
  }
}

export function writePrefs(prefs: NotifyPrefs) {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(NOTIFY_PREF_KEY, JSON.stringify(prefs));
  } catch {
    /* Storage unavailable — the preference simply will not persist. */
  }
}

/** Asks the browser for permission. Must be called from a user gesture or it is auto-denied. */
export async function requestPermission(): Promise<PermissionState> {
  if (getPermissionState() === "unsupported") return "unsupported";
  try {
    return (await Notification.requestPermission()) as PermissionState;
  } catch {
    return "denied";
  }
}

/**
 * Shows a notification through the service worker registration.
 *
 * `registration.showNotification` rather than `new Notification()` — the constructor form is
 * unsupported on Android Chrome and throws there.
 */
export async function notify(title: string, options: NotificationOptions & { url?: string }) {
  if (getPermissionState() !== "granted") return false;
  try {
    const reg = await navigator.serviceWorker.ready;
    const { url, ...rest } = options;
    await reg.showNotification(title, {
      icon: "/favicon.png",
      badge: "/favicon.png",
      ...rest,
      data: { url: url ?? "/", ...(rest.data ?? {}) },
    });
    return true;
  } catch {
    return false;
  }
}

/* ── Site-update channel ─────────────────────────────────────────────────── */

/**
 * Fires once per deployed build. `buildId` comes from the server so it changes on every deploy
 * and on nothing else — no polling, no version endpoint to call.
 */
export async function checkSiteUpdate(buildId: string, note: string) {
  if (typeof window === "undefined") return;
  if (!readPrefs().siteUpdates || getPermissionState() !== "granted") return;

  let seen: string | null = null;
  try {
    seen = window.localStorage.getItem(NOTIFY_SEEN_BUILD_KEY);
  } catch {
    return;
  }

  /* First run just records the current build — nobody wants a notification for arriving. */
  if (!seen) {
    try {
      window.localStorage.setItem(NOTIFY_SEEN_BUILD_KEY, buildId);
    } catch {
      /* ignore */
    }
    return;
  }
  if (seen === buildId) return;

  try {
    window.localStorage.setItem(NOTIFY_SEEN_BUILD_KEY, buildId);
  } catch {
    /* ignore */
  }

  await notify("CheckBills.net has been updated", {
    body: note,
    tag: "cb-site-update",
    url: "/",
  });
}

/* ── Billing reminder channel ────────────────────────────────────────────── */

const DAY_MS = 86_400_000;
/** Bills land monthly; remind at most once every 25 days so a reminder never repeats in a cycle. */
const MIN_GAP_MS = 25 * DAY_MS;

/**
 * Reminds the visitor to pull their bill when roughly a month has passed since they last did.
 *
 * Deliberately framed as "worth checking" rather than "your bill has arrived" — we have no way of
 * knowing whether it actually has, and a notification that overstates what it knows is worse than
 * no notification.
 */
export async function maybeRemindAboutBills(referenceCount: number, now: number) {
  if (typeof window === "undefined" || referenceCount === 0) return;
  if (!readPrefs().billReminders || getPermissionState() !== "granted") return;

  let last = 0;
  try {
    last = Number(window.localStorage.getItem(NOTIFY_LAST_REMINDER_KEY) ?? 0);
  } catch {
    return;
  }

  /* No stored timestamp means this is the first eligible visit — start the clock, do not fire. */
  if (!last) {
    try {
      window.localStorage.setItem(NOTIFY_LAST_REMINDER_KEY, String(now));
    } catch {
      /* ignore */
    }
    return;
  }

  if (now - last < MIN_GAP_MS) return;

  try {
    window.localStorage.setItem(NOTIFY_LAST_REMINDER_KEY, String(now));
  } catch {
    /* ignore */
  }

  await notify("Time to check this month's bill", {
    body:
      referenceCount === 1
        ? "About a month since your last lookup. Your new bill is probably available."
        : `About a month since your last lookup. New bills are probably available for your ${referenceCount} saved references.`,
    tag: "cb-bill-reminder",
    url: "/#bill-search",
  });
}
