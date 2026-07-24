"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import type { PreparedBillHtml } from "@/lib/billDom";
import { prepareBillHtml } from "@/lib/billDom";
import { DISCOS } from "@/lib/data/discos";

function refOk(ref: string) {
  return ref.length >= 10 && ref.length <= 14;
}

function BillRouteClass() {
  useEffect(() => {
    document.documentElement.classList.add("bill-route");
    return () => document.documentElement.classList.remove("bill-route");
  }, []);
  return null;
}

function InvalidRefMessage({ reference }: { reference: string }) {
  return (
    <div className="bill-page-shell bill-page-shell--minimal">
      <BillRouteClass />
      <p className="bill-page-error bill-page-centered">
        {reference.length === 0
          ? "Missing reference number."
          : "Reference number must be 10–14 digits."}{" "}
        <Link href="/" className="bill-page-inline-link">
          Search again
        </Link>
      </p>
    </div>
  );
}

function iframeTitleForPath(pitcBillPath: string): string {
  const d = DISCOS.find((x) => x.pitcBillPath === pitcBillPath);
  return d ? `${d.acronym} bill` : "Electricity bill";
}

function pitcPortalBaseUrl(pitcBillPath: string): string {
  const p = pitcBillPath.replace(/^\/+/, "");
  return `https://bill.pitc.com.pk/${p}`;
}

function resetBillDocumentScale(html: HTMLElement) {
  html.style.removeProperty("zoom");
  html.style.removeProperty("transform");
  html.style.removeProperty("transform-origin");
  html.style.removeProperty("width");
  html.style.removeProperty("height");
}

/** Shrink PITC layout to fit the iframe box; transform works across Chrome / Firefox / Safari. */
function applyBillDocumentScale(html: HTMLElement, scale: number) {
  html.style.removeProperty("zoom");
  html.style.transformOrigin = "top left";
  html.style.transform = `scale(${scale})`;
  html.style.width = `${100 / scale}%`;
  html.style.height = `${100 / scale}%`;
}

export function BillClient({
  initialRefno,
  initialHtml,
  initialError,
  pitcBillPath = "mepcobill",
}: {
  initialRefno: string;
  initialHtml?: string;
  initialError?: string;
  /** PITC segment e.g. mepcobill, lescobill */
  pitcBillPath?: string;
}) {
  /**
   * `prepareBillHtml` uses `DOMParser` (browser-only). Running it during SSR throws → `bill` was null
   * on the server but defined on the client → hydration mismatch. Prepare only after mount; until then
   * render a stable loading shell that matches server + first client paint.
   */
  const [bill, setBill] = useState<PreparedBillHtml | null>(null);
  const [billPrepDone, setBillPrepDone] = useState(false);

  useEffect(() => {
    if (!initialHtml) {
      setBill(null);
      setBillPrepDone(true);
      return;
    }
    try {
      setBill(prepareBillHtml(initialHtml));
    } catch {
      setBill(null);
    } finally {
      setBillPrepDone(true);
    }
  }, [initialHtml]);

  const iframeRef = useRef<HTMLIFrameElement>(null);
  const fitWrapRef = useRef<HTMLDivElement>(null);
  const shellRef = useRef<HTMLDivElement>(null);

  const applyBillFit = useCallback(() => {
    try {
      const iframe = iframeRef.current;
      const doc = iframe?.contentDocument;
      const html = doc?.documentElement;
      const body = doc?.body;
      if (!iframe || !html || !body) return;

      resetBillDocumentScale(html);
      void body.offsetHeight;

      const naturalW = Math.max(body.scrollWidth, html.scrollWidth, 1);
      const naturalH = Math.max(body.scrollHeight, html.scrollHeight, 1);
      const cw = Math.max(iframe.clientWidth - 4, 100);
      const ch = Math.max(iframe.clientHeight - 4, 100);

      const MIN_SCALE = 0.28;
      const s = Math.max(
        MIN_SCALE,
        Math.min(1, cw / naturalW, ch / naturalH)
      );
      applyBillDocumentScale(html, s);
    } catch {
      /* sandbox / teardown */
    }
  }, []);

  const lockBillShellToViewport = useCallback(() => {
    const shell = shellRef.current;
    if (!shell) return;
    const top = shell.getBoundingClientRect().top;
    const h = Math.max(220, window.innerHeight - top - 8);
    shell.style.maxHeight = `${h}px`;
  }, []);

  /**
   * One-screen bill: shell height = space under header; iframe fills flex area; inner document scaled
   * to fit. ResizeObserver only on our wrapper (not PITC DOM).
   */
  useEffect(() => {
    if (!bill) return;
    const iframe = iframeRef.current;
    const fitWrap = fitWrapRef.current;
    if (!iframe || !fitWrap) return;

    const delays = [0, 60, 150, 400, 1000, 2200, 5000];
    const timers: number[] = [];

    const scheduleFits = () => {
      lockBillShellToViewport();
      delays.forEach((ms) => {
        timers.push(
          window.setTimeout(() => {
            lockBillShellToViewport();
            applyBillFit();
          }, ms)
        );
      });
    };

    let mo: MutationObserver | null = null;
    let moRaf = 0;
    let moStop: number | undefined;

    const startMutationWatch = () => {
      const doc = iframe.contentDocument;
      if (!doc?.body || mo) return;
      const schedule = () => {
        cancelAnimationFrame(moRaf);
        moRaf = requestAnimationFrame(() => applyBillFit());
      };
      mo = new MutationObserver(schedule);
      mo.observe(doc.body, {
        childList: true,
        subtree: true,
        attributes: true,
        attributeFilter: ["src", "style", "class", "height", "width"],
      });
      moStop = window.setTimeout(() => {
        cancelAnimationFrame(moRaf);
        mo?.disconnect();
        mo = null;
      }, 10000);
    };

    const onIframeLoad = () => {
      scheduleFits();
      startMutationWatch();
    };

    const ro = new ResizeObserver(() => {
      lockBillShellToViewport();
      applyBillFit();
    });
    ro.observe(fitWrap);

    iframe.addEventListener("load", onIframeLoad);
    onIframeLoad();
    requestAnimationFrame(() => {
      lockBillShellToViewport();
      applyBillFit();
    });

    const onWinResize = () => {
      lockBillShellToViewport();
      applyBillFit();
    };
    window.addEventListener("resize", onWinResize);

    return () => {
      ro.disconnect();
      iframe.removeEventListener("load", onIframeLoad);
      window.removeEventListener("resize", onWinResize);
      timers.forEach((id) => clearTimeout(id));
      cancelAnimationFrame(moRaf);
      mo?.disconnect();
      if (moStop !== undefined) window.clearTimeout(moStop);
    };
  }, [bill, applyBillFit, lockBillShellToViewport]);

  if (!refOk(initialRefno)) {
    return <InvalidRefMessage reference={initialRefno} />;
  }

  if (initialError) {
    return (
      <div className="bill-page-shell bill-page-shell--minimal">
        <BillRouteClass />
        <p className="bill-page-error bill-page-centered">
          {initialError}{" "}
          <Link href="/" className="bill-page-inline-link">
            Search again
          </Link>
        </p>
        <p className="bill-page-hint bill-page-centered no-print" style={{ marginTop: "1rem", fontSize: "0.9rem" }}>
          <a
            href={pitcPortalBaseUrl(pitcBillPath)}
            rel="noopener noreferrer"
            target="_blank"
            className="bill-page-inline-link"
          >
            Open official PITC bill portal
          </a>
        </p>
      </div>
    );
  }

  if (!billPrepDone) {
    return (
      <div className="bill-page-shell bill-page-shell--bill-only">
        <BillRouteClass />
        <div
          className="pitc-bill-frame pitc-bill-frame--prep"
          style={{ minHeight: 400 }}
          aria-busy="true"
          aria-label="Loading bill"
        />
      </div>
    );
  }

  if (!bill) {
    return (
      <div className="bill-page-shell bill-page-shell--minimal">
        <BillRouteClass />
        <p className="bill-page-error bill-page-centered">
          Could not render the bill.{" "}
          <Link href="/" className="bill-page-inline-link">
            Search again
          </Link>
        </p>
      </div>
    );
  }

  return (
    <div ref={shellRef} className="bill-page-shell bill-page-shell--bill-only">
      <BillRouteClass />
      <div ref={fitWrapRef} className="pitc-bill-viewport-fit">
        <iframe
          ref={iframeRef}
          className="pitc-bill-frame"
          title={iframeTitleForPath(pitcBillPath)}
          srcDoc={bill.fullDocumentHtml}
          onLoad={applyBillFit}
          sandbox="allow-scripts allow-same-origin allow-popups allow-popups-to-escape-sandbox allow-modals"
          scrolling="no"
        />
      </div>
      <p className="bill-page-hint no-print" style={{ fontSize: "0.82rem" }}>
        If the page crashes or stays blank, try the{" "}
        <a href={pitcPortalBaseUrl(pitcBillPath)} rel="noopener noreferrer" target="_blank">
          official PITC bill portal
        </a>{" "}
        in a new tab, or turn off browser extensions / hardware acceleration in Chrome settings.
      </p>
    </div>
  );
}
