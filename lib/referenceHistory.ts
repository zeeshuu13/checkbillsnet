const HISTORY_LIMIT = 6;
const HISTORY_MAX_AGE = 60 * 60 * 24 * 365;

type HistoryOptions = {
  storageKey?: string;
  isValid?: (value: string) => boolean;
};

const DEFAULT_STORAGE_KEY = "cb_ref_history";

function digitsOnly(value: string) {
  return value.replace(/\D/g, "").slice(0, 14);
}

function parseHistory(raw: string | undefined) {
  if (!raw) {
    return [] as string[];
  }

  try {
    const parsed = JSON.parse(decodeURIComponent(raw));
    if (!Array.isArray(parsed)) {
      return [] as string[];
    }

    return parsed
      .map((entry) => digitsOnly(String(entry)))
      .filter((entry, index, list) => entry.length >= 10 && entry.length <= 14 && list.indexOf(entry) === index)
      .slice(0, HISTORY_LIMIT);
  } catch {
    return [] as string[];
  }
}

function serializeHistory(items: string[]) {
  return encodeURIComponent(JSON.stringify(items));
}

function readCookieValue(cookieSource: string, storageKey: string) {
  const cookie = cookieSource
    .split(";")
    .map((part) => part.trim())
    .find((part) => part.startsWith(`${storageKey}=`));

  return cookie?.slice(storageKey.length + 1);
}

/**
 * Storage is `localStorage`, not a cookie.
 *
 * This list used to live in a cookie, which meant every reference number the visitor had ever
 * looked up was attached to every single request to this origin — including requests that have
 * no use for it. Nothing on the server ever read it. `localStorage` keeps the convenience while
 * the data genuinely stays on the device, which is what the privacy page claims.
 *
 * A legacy cookie from the old behaviour is migrated on first read and then deleted.
 */
function readStored(storageKey: string): string | undefined {
  if (typeof window === "undefined") return undefined;
  try {
    const fromLocal = window.localStorage.getItem(storageKey);
    if (fromLocal) return fromLocal;
  } catch {
    /* Private mode / storage disabled — fall through to the legacy cookie. */
  }

  const legacy = readCookieValue(document.cookie, storageKey);
  if (legacy) {
    try {
      window.localStorage.setItem(storageKey, legacy);
    } catch {
      /* ignore */
    }
    document.cookie = `${storageKey}=; Max-Age=0; Path=/; SameSite=Lax`;
  }
  return legacy;
}

function writeHistory(items: string[], storageKey: string) {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(storageKey, serializeHistory(items));
  } catch {
    /* Quota or private mode: the list is a convenience, so failing silently is correct. */
  }
}

export function getReferenceHistory(cookieSource?: string, options?: HistoryOptions) {
  const storageKey = options?.storageKey ?? DEFAULT_STORAGE_KEY;
  const isValid = options?.isValid ?? ((value: string) => value.length >= 10 && value.length <= 14);
  /* `cookieSource` is still honoured so a caller can pass a value explicitly (tests, SSR shims). */
  const raw = cookieSource ? readCookieValue(cookieSource, storageKey) : readStored(storageKey);

  return parseHistory(raw).filter(isValid);
}

export function saveReferenceHistory(reference: string, options?: HistoryOptions) {
  const normalized = digitsOnly(reference);
  const storageKey = options?.storageKey ?? DEFAULT_STORAGE_KEY;
  const isValid = options?.isValid ?? ((value: string) => value.length >= 10 && value.length <= 14);

  if (!isValid(normalized) || typeof window === "undefined") {
    return getReferenceHistory(undefined, options);
  }

  const nextHistory = [normalized, ...getReferenceHistory(undefined, options).filter((entry) => entry !== normalized)].slice(0, HISTORY_LIMIT);
  writeHistory(nextHistory, storageKey);
  return nextHistory;
}

export function clearReferenceHistory(options?: Pick<HistoryOptions, "storageKey">) {
  const storageKey = options?.storageKey ?? DEFAULT_STORAGE_KEY;

  if (typeof window !== "undefined") {
    try {
      window.localStorage.removeItem(storageKey);
    } catch {
      /* ignore */
    }
    document.cookie = `${storageKey}=; Max-Age=0; Path=/; SameSite=Lax`;
  }

  return [] as string[];
}

export function formatReferenceHistoryValue(reference: string) {
  return digitsOnly(reference).replace(/(\d{4})(?=\d)/g, "$1 ").trim();
}
