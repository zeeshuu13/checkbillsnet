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

function writeHistory(items: string[], storageKey: string) {
  if (typeof document === "undefined") {
    return;
  }

  document.cookie = `${storageKey}=${serializeHistory(items)}; Max-Age=${HISTORY_MAX_AGE}; Path=/; SameSite=Lax`;
}

export function getReferenceHistory(cookieSource?: string, options?: HistoryOptions) {
  const source = cookieSource ?? (typeof document === "undefined" ? "" : document.cookie);
  const storageKey = options?.storageKey ?? DEFAULT_STORAGE_KEY;
  const isValid = options?.isValid ?? ((value: string) => value.length >= 10 && value.length <= 14);

  return parseHistory(readCookieValue(source, storageKey)).filter(isValid);
}

export function saveReferenceHistory(reference: string, options?: HistoryOptions) {
  const normalized = digitsOnly(reference);
  const storageKey = options?.storageKey ?? DEFAULT_STORAGE_KEY;
  const isValid = options?.isValid ?? ((value: string) => value.length >= 10 && value.length <= 14);

  if (!isValid(normalized) || typeof document === "undefined") {
    return getReferenceHistory(undefined, options);
  }

  const nextHistory = [normalized, ...getReferenceHistory(undefined, options).filter((entry) => entry !== normalized)].slice(0, HISTORY_LIMIT);
  writeHistory(nextHistory, storageKey);
  return nextHistory;
}

export function clearReferenceHistory(options?: Pick<HistoryOptions, "storageKey">) {
  const storageKey = options?.storageKey ?? DEFAULT_STORAGE_KEY;

  if (typeof document !== "undefined") {
    document.cookie = `${storageKey}=; Max-Age=0; Path=/; SameSite=Lax`;
  }

  return [] as string[];
}

export function formatReferenceHistoryValue(reference: string) {
  return digitsOnly(reference).replace(/(\d{4})(?=\d)/g, "$1 ").trim();
}
