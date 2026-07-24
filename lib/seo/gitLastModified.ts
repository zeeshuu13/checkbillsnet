import { execSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";

const cache = new Map<string, Date>();

/**
 * Real last-commit date for a source file, so sitemap `lastmod` reflects an actual content
 * change instead of "whenever this build ran" (Google discounts lastmod values it judges
 * inaccurate — a blanket build timestamp across hundreds of URLs is exactly that).
 *
 * Falls back to `fallback` if git is unavailable or the file has no commit history (e.g. an
 * uncommitted new file in a dev checkout) — never throws, never blocks the build.
 */
export function gitLastModified(relativeFilePath: string, fallback: Date): Date {
  const cached = cache.get(relativeFilePath);
  if (cached) return cached;

  let result = fallback;
  try {
    const repoRoot = process.cwd();
    const abs = path.join(repoRoot, relativeFilePath);
    const out = execSync(`git log -1 --format=%cI -- "${abs}"`, {
      cwd: repoRoot,
      encoding: "utf8",
      stdio: ["ignore", "pipe", "ignore"],
    }).trim();
    if (out) {
      const parsed = new Date(out);
      if (!Number.isNaN(parsed.getTime())) result = parsed;
    }
  } catch {
    // git unavailable or path outside repo — keep fallback
  }

  cache.set(relativeFilePath, result);
  return result;
}

const resolveCache = new Map<string, string | null>();

/**
 * Best-effort resolver from a public URL path to the `page.tsx` file that renders it, so
 * one-off static/marketing pages can get a real git-based `lastmod` without hand-maintaining
 * a URL→file map for every entry. Tries the literal folder first (`/tariff` → `app/(public)/
 * tariff/page.tsx`; `/ur/enc-services` → `app/ur/enc-services/page.tsx`), then falls back to
 * a dynamic-segment sibling (`[slug]`, `[disco]`, etc.) if the parent directory has one.
 * Returns null if nothing plausible is found.
 */
function resolveStaticPageFile(urlPath: string): string | null {
  if (resolveCache.has(urlPath)) return resolveCache.get(urlPath)!;

  const repoRoot = process.cwd();
  const segments = urlPath.split("/").filter(Boolean);
  const isUrdu = segments[0] === "ur";
  const appRoot = isUrdu ? "app" : "app/(public)";
  let result: string | null = null;

  const literalRel = path.posix.join(appRoot, ...segments, "page.tsx");
  if (fs.existsSync(path.join(repoRoot, literalRel))) {
    result = literalRel;
  } else if (segments.length > 0) {
    const parentSegments = segments.slice(0, -1);
    const parentDir = path.join(repoRoot, appRoot, ...parentSegments);
    try {
      const dynamicDir = fs
        .readdirSync(parentDir, { withFileTypes: true })
        .find((e) => e.isDirectory() && e.name.startsWith("["));
      if (dynamicDir) {
        const candidate = path.posix.join(appRoot, ...parentSegments, dynamicDir.name, "page.tsx");
        if (fs.existsSync(path.join(repoRoot, candidate))) result = candidate;
      }
    } catch {
      // parent dir doesn't exist — leave result null
    }
  }

  resolveCache.set(urlPath, result);
  return result;
}

/** Convenience wrapper: real lastmod for a public URL path, via {@link resolveStaticPageFile}. */
export function gitLastModifiedForPath(urlPath: string, fallback: Date): Date {
  const file = resolveStaticPageFile(urlPath);
  return file ? gitLastModified(file, fallback) : fallback;
}
