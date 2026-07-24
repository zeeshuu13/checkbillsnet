"use client";

import { useRef, useState } from "react";

interface EncFormIframeProps {
  /** Page name to load e.g. "consumer_form.php" */
  page: string;
  title: string;
}

/**
 * Embeds an enc.com.pk form page through our server-side page proxy.
 * The proxy injects <base href> so assets load from enc.com.pk,
 * hides their header/footer, and rewrites AJAX URLs to our API proxies
 * so cross-origin XHR calls don't fail.
 * Since the iframe is served from our own domain it auto-resizes on load.
 */
export default function EncFormIframe({ page, title }: EncFormIframeProps) {
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const [height, setHeight] = useState(2400);
  const [loaded, setLoaded] = useState(false);

  function handleLoad() {
    setLoaded(true);
    try {
      const body = iframeRef.current?.contentDocument?.body;
      if (body) {
        const h = body.scrollHeight;
        if (h > 600) setHeight(h + 120);
      }
    } catch {
      // cross-origin fallback — keep static height
    }
  }

  return (
    <div className="enc-iframe-wrap">
      {!loaded && (
        <div className="enc-iframe-loading">
          <div className="enc-spinner" />
          <p>Loading official ENC application form…</p>
        </div>
      )}
      <iframe
        ref={iframeRef}
        src={`/api/enc/page-proxy?page=${encodeURIComponent(page)}`}
        title={title}
        width="100%"
        height={height}
        onLoad={handleLoad}
        style={{ border: "none", display: loaded ? "block" : "none", background: "#fff" }}
        scrolling="no"
      />
      <style>{`
        .enc-iframe-wrap { width: 100%; border: 1.5px solid var(--border,#E2D8C8); border-radius: var(--r-lg,12px); overflow: hidden; background: #fff; }
        .enc-iframe-loading { display: flex; flex-direction: column; align-items: center; justify-content: center; padding: 4rem 2rem; gap: 1rem; color: var(--text-2,#6b7280); }
        .enc-spinner { width: 40px; height: 40px; border: 3px solid var(--border,#E2D8C8); border-top-color: var(--accent,#B4530A); border-radius: 50%; animation: enc-spin 0.8s linear infinite; }
        @keyframes enc-spin { to { transform: rotate(360deg); } }
      `}</style>
    </div>
  );
}
