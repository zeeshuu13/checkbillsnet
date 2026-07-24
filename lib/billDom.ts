/**
 * Bill HTML from PITC is rewritten to use:
 * - Local CSS: `public/styles` → URLs `/styles/...`
 * - Local JS: `public/js` → URLs `/js/...`
 * - Remote `https://bill.pitc.com.pk` for paths we do not bundle (e.g. `/images/…`)
 */

const REMOTE_ORIGIN = "https://bill.pitc.com.pk";

/**
 * `general.html` from PITC only links: gbPrint, normalize, genbill, multizoom — **no Bootstrap**.
 * The search shell (`mepcobill.html`) loads Bootstrap for the chrome; the bill document does not.
 * Injecting full Bootstrap here applies Reboot (`* { box-sizing: border-box }`, table rules) and
 * misaligns `table-layout: fixed` / pixel-width cells in `genbill.css`.
 *
 * The Print button uses `btn btn-secondary`; we style that with a tiny override (see finalize).
 */
function ensureBillIframeViewport(doc: Document): void {
  const head = doc.head;
  if (!head || head.querySelector('meta[name="viewport"]')) return;
  const vp = doc.createElement("meta");
  vp.setAttribute("name", "viewport");
  vp.setAttribute("content", "width=device-width, initial-scale=1");
  head.insertBefore(vp, head.firstChild);
}

/**
 * PITC bill HTML sets `body { height: 100vh }` for the loader layout, which makes
 * `documentElement.scrollHeight` at least the viewport even when the bill is shorter — the iframe grows with empty space below. The live site hides this in a full window; we force content-sized height.
 *
 * Typography: genbill + inline styles target Arial.
 *
 * Print row: `btn btn-secondary` — grey button like Bootstrap secondary, without loading Bootstrap.
 */
function finalizeBillIframeLayout(doc: Document): void {
  const head = doc.head;
  if (!head || head.querySelector("#pitc-nextjs-bill-fix")) return;
  const style = doc.createElement("style");
  style.id = "pitc-nextjs-bill-fix";
  style.textContent = [
    "html { height: auto !important; min-height: 0 !important; }",
    "@media print {",
    "  html { zoom: 1 !important; transform: none !important; width: auto !important; height: auto !important; }",
    "}",
    "body {",
    "  font-family: Arial, Helvetica, sans-serif !important;",
    "  height: auto !important;",
    "  min-height: 0 !important;",
    "}",
    "button.btn.btn-secondary {",
    "  background-color: #6c757d !important;",
    "  border: 1px solid #6c757d !important;",
    "  color: #fff !important;",
    "  border-radius: 0.25rem;",
    "  cursor: pointer;",
    "}",
  ].join("\n");
  head.appendChild(style);
}

function absUrl(href: string): string {
  if (!href) return href;
  const t = href.trim();
  if (!t) return href;
  if (/^(?:data:|blob:|#)/i.test(t)) return href;
  if (/^https?:\/\//i.test(t)) return href;

  const path = t.startsWith("/") ? t : `/${t}`;

  /* Next.js serves `public/` at site root — keep portal-style paths */
  if (path.startsWith("/styles/") || path === "/styles") {
    return path;
  }
  if (path.startsWith("/js/") || path === "/js") {
    return path;
  }
  if (path.startsWith("/images/")) {
    return `${REMOTE_ORIGIN}${path}`;
  }

  try {
    return new URL(path.replace(/^\//, ""), REMOTE_ORIGIN + "/").href;
  } catch {
    return href;
  }
}

/**
 * PITC ships a fake loader (`#loader-container` + `showLoadingBar` 3–5s on `window.onload`).
 * We fetch the bill on the server and show it immediately — remove the loader so it does not
 * stack with our UI or cover the bill.
 */
function stripPitcFakeLoader(doc: Document): void {
  doc.getElementById("loader-container")?.remove();
  doc.querySelectorAll("script:not([src])").forEach((el) => {
    const t = el.textContent ?? "";
    if (t.includes("showLoadingBar")) el.remove();
  });
}

function rewriteScriptSrc(doc: Document): void {
  doc.querySelectorAll("script[src]").forEach((el) => {
    const s = el.getAttribute("src") || "";
    if (/cdn\.jsdelivr\.net\/npm\/qrcodejs/i.test(s)) {
      el.setAttribute("src", "/js/qrcode.min.js");
      return;
    }
    if (s) el.setAttribute("src", absUrl(s));
  });
}

function processBillDocument(html: string): Document {
  /* Remove entire noscript blocks (JS warning + meta refresh) before parse */
  let cleaned = html.replace(/<noscript\b[^>]*>[\s\S]*?<\/noscript>/gi, "");
  cleaned = cleaned.replace(
    /You must have JavaScript enabled[^<]*/gi,
    ""
  );

  const parser = new DOMParser();
  const doc = parser.parseFromString(cleaned, "text/html");

  doc.querySelectorAll("noscript").forEach((n) => n.remove());
  doc.querySelectorAll('meta[http-equiv]').forEach((m) => {
    if ((m.getAttribute("http-equiv") || "").toLowerCase() === "refresh") m.remove();
  });
  doc.querySelectorAll('a[href^="javascript:"]').forEach((a) => a.removeAttribute("href"));

  rewriteScriptSrc(doc);

  const h = doc.head;
  if (h) {
    h.querySelectorAll('link[rel="stylesheet"][href]').forEach((link) => {
      link.setAttribute("href", absUrl(link.getAttribute("href")!));
    });
  }

  doc.querySelectorAll("[style]").forEach((el) => {
    const s = el.getAttribute("style");
    if (!s || !s.includes("url(")) return;
    const n = s.replace(/url\(\s*([^)]+?)\s*\)/gi, (_, raw: string) => {
      const q = String(raw).trim().replace(/^["']|["']$/g, "");
      if (/^(?:data:|blob:|#)/i.test(q)) return `url(${raw})`;
      return `url("${absUrl(q)}")`;
    });
    if (n !== s) el.setAttribute("style", n);
  });

  const body = doc.body;
  if (body) {
    body.querySelectorAll("link[href]").forEach((el) => {
      const rel = (el.getAttribute("rel") || "").toLowerCase();
      if (rel.includes("stylesheet")) el.remove();
    });

    body.querySelectorAll("link[href]").forEach((el) => {
      const hh = el.getAttribute("href");
      if (hh) el.setAttribute("href", absUrl(hh));
    });
    body.querySelectorAll("a[href]").forEach((el) => {
      const hh = el.getAttribute("href");
      if (!hh || /^(?:javascript:|#)/i.test(hh.trim())) return;
      el.setAttribute("href", absUrl(hh));
    });
    body.querySelectorAll("img[src], img[srcset]").forEach((img) => {
      if (img.hasAttribute("src")) img.setAttribute("src", absUrl(img.getAttribute("src")!));
      if (img.hasAttribute("srcset")) {
        const ss = img.getAttribute("srcset")!;
        img.setAttribute(
          "srcset",
          ss
            .split(",")
            .map((part) => {
              const trimmed = part.trim();
              const sp = trimmed.indexOf(" ");
              const urlPart = sp === -1 ? trimmed : trimmed.slice(0, sp);
              const rest = sp === -1 ? "" : trimmed.slice(sp);
              return absUrl(urlPart.trim()) + rest;
            })
            .join(", ")
        );
      }
    });

  }

  doc.querySelectorAll("style").forEach((style) => {
    const t = style.textContent;
    if (!t) return;
    let n = t;
    if (n.includes("@import")) {
      n = n.replace(
        /@import\s+(?:url\(\s*)?["']?(\/[^"');\s]+)["']?\s*\)?\s*;/gi,
        (_, path: string) => `@import url("${absUrl(path.trim())}");`
      );
    }
    if (n.includes("url(")) {
      n = n.replace(/url\(\s*([^)]+?)\s*\)/gi, (_, raw: string) => {
        const q = String(raw).trim().replace(/^["']|["']$/g, "");
        if (/^(?:data:|blob:|#)/i.test(q)) return `url(${raw})`;
        if (/^(?:[a-z][a-z0-9+.-]*:|\/\/)/i.test(q)) return `url(${raw})`;
        return `url("${absUrl(q)}")`;
      });
    }
    if (n !== t) style.textContent = n;
  });

  stripPitcFakeLoader(doc);
  ensureBillIframeViewport(doc);
  finalizeBillIframeLayout(doc);

  return doc;
}

export type PreparedBillHtml = {
  fullDocumentHtml: string;
  bodyInnerHtml: string;
  stylesheetHrefs: string[];
  embeddedHeadStyles: string[];
};

/** Prepare portal HTML: local /styles + /js, remote images; fake loader stripped. */
export function prepareBillHtml(html: string): PreparedBillHtml {
  const doc = processBillDocument(html);
  const hrefs: string[] = [];
  doc.head?.querySelectorAll('link[rel="stylesheet"][href]').forEach((l) => {
    const h = l.getAttribute("href");
    if (h) hrefs.push(h);
  });
  const embeddedHeadStyles: string[] = [];
  doc.head?.querySelectorAll("style").forEach((el) => {
    const t = el.textContent ?? "";
    if (t.trim()) embeddedHeadStyles.push(t);
  });
  return {
    fullDocumentHtml: "<!DOCTYPE html>\n" + doc.documentElement.outerHTML,
    bodyInnerHtml: doc.body?.innerHTML ?? "",
    stylesheetHrefs: hrefs,
    embeddedHeadStyles,
  };
}

export function prepareBillDocumentHtml(html: string): string {
  return prepareBillHtml(html).fullDocumentHtml;
}
