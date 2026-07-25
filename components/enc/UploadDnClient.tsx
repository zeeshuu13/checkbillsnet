"use client";

import { useState } from "react";

type AppType = "new" | "change";

export default function UploadDnClient() {
  const [appType, setAppType] = useState<AppType>("new");
  const [trackingId, setTrackingId] = useState("");
  const [cnic, setCnic] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [resultHtml, setResultHtml] = useState<string | null>(null);

  function validate() {
    if (!trackingId.trim()) { setError("Please enter your Tracking ID."); return false; }
    if (!cnic.trim() || cnic.replace(/\D/g, "").length !== 13) {
      setError("Please enter a valid 13-digit CNIC (without dashes)."); return false;
    }
    setError(""); return true;
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!validate()) return;

    setLoading(true);
    setResultHtml(null);

    // Field names match what upload_dn.php sends to upload_dn_action.php
    const fields: Record<string, string> = {
      rad_con_type: appType === "new" ? "1" : "2",
      tracking_id: trackingId,
      cnic: cnic.replace(/\D/g, ""),
      submit: "submit",
    };

    try {
      const res = await fetch("/api/enc/proxy", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          url: "https://enc.com.pk/upload_dn_action.php",
          fields,
        }),
      });
      const html = await res.text();
      setResultHtml(html);
    } catch {
      setError("Connection error. Please try again later.");
    } finally {
      setLoading(false);
    }
  }

  function openInNewTab() {
    if (!resultHtml) return;
    const w = window.open("about:blank", "_blank");
    if (w) { w.document.write(resultHtml); w.document.close(); }
  }

  return (
    <>
      <div className="enc-tool-wrap">
        <div className="enc-tool-card">
          <h1 className="enc-tool-title"><span aria-hidden="true">📤</span>{" "}Upload Paid Demand Notice</h1>
          <p className="enc-tool-desc">
            After paying your Demand Notice at a bank, enter your Tracking ID and CNIC
            below. Your application will be verified and the upload page will open here —
            you can then attach your scanned payment receipt (JPG/PDF).
          </p>

          <form onSubmit={handleSubmit} className="enc-form" noValidate>
            <fieldset className="enc-fieldset">
              <legend className="enc-legend">Application Type</legend>
              <div className="enc-radio-row">
                <label className={`enc-radio-label${appType === "new" ? " active" : ""}`}>
                  <input type="radio" name="appType" value="new" checked={appType === "new"}
                    onChange={() => { setAppType("new"); setError(""); setResultHtml(null); }} />
                  New Connection
                </label>
                <label className={`enc-radio-label${appType === "change" ? " active" : ""}`}>
                  <input type="radio" name="appType" value="change" checked={appType === "change"}
                    onChange={() => { setAppType("change"); setError(""); setResultHtml(null); }} />
                  Change of Name / Tariff / Load
                </label>
              </div>
            </fieldset>

            <div className="enc-field">
              <label className="enc-label" htmlFor="enc-tracking-id">
                Tracking ID <span className="enc-req">*</span>
              </label>
              <input
                id="enc-tracking-id" type="text" inputMode="numeric" className="enc-input"
                placeholder="e.g. 12345678901" value={trackingId} maxLength={11}
                onChange={(e) => { setTrackingId(e.target.value.replace(/\D/g, "").slice(0, 11)); setError(""); }}
                required
              />
            </div>

            <div className="enc-field">
              <label className="enc-label" htmlFor="enc-cnic">
                CNIC <small style={{ fontWeight: 400 }}>(13 digits, without dashes)</small>{" "}
                <span className="enc-req">*</span>
              </label>
              <input
                id="enc-cnic" type="text" inputMode="numeric" className="enc-input"
                placeholder="e.g. 1234567890123" value={cnic} maxLength={13}
                onChange={(e) => { setCnic(e.target.value.replace(/\D/g, "").slice(0, 13)); setError(""); }}
                required
              />
            </div>

            {error && <p className="enc-error">{error}</p>}

            <button type="submit" className="enc-submit-btn" disabled={loading}>
              {loading ? "Verifying…" : "Proceed to Upload →"}
            </button>
          </form>
        </div>
      </div>

      {/* Full-screen result overlay with upload form from ENC */}
      {resultHtml !== null && (
        <div className="enc-overlay">
          <div className="enc-overlay-bar">
            <span style={{ fontWeight: 700, color: "var(--ink)", fontSize: ".95rem" }}>
              Upload Demand Notice — ENC Portal
            </span>
            <div style={{ display: "flex", gap: ".6rem" }}>
              <button className="enc-overlay-action" onClick={openInNewTab}>
                ↗ Open in new tab
              </button>
              <button className="enc-overlay-close" onClick={() => setResultHtml(null)}>
                ✕ Close
              </button>
            </div>
          </div>
          <iframe
            srcDoc={resultHtml}
            className="enc-overlay-frame"
            title="Upload Demand Notice"
            sandbox="allow-scripts allow-forms allow-popups allow-modals allow-same-origin"
          />
        </div>
      )}

      <style>{`
        .enc-tool-wrap { max-width: 580px; margin: 3rem auto; padding: 0 1.25rem 4rem; }
        .enc-tool-card { background: var(--surface); border: 1.5px solid var(--border); border-radius: var(--r-lg); padding: 2.5rem 2rem; box-shadow: var(--sh-md); }
        .enc-tool-title { font-family: var(--font-head); font-size: clamp(1.3rem,3vw,1.7rem); font-weight: 800; color: var(--ink); margin: 0 0 .6rem; }
        .enc-tool-desc { color: var(--text-2); font-size: .93rem; line-height: 1.6; margin: 0 0 1.75rem; }
        .enc-form { display: flex; flex-direction: column; gap: 1.25rem; }
        .enc-fieldset { border: 1.5px solid var(--border-2); border-radius: var(--r-sm); padding: 1rem 1.25rem .75rem; }
        .enc-legend { font-size: .8rem; font-weight: 700; color: var(--text-3); text-transform: uppercase; letter-spacing: .07em; padding: 0 .4rem; }
        .enc-radio-row { display: flex; flex-wrap: wrap; gap: .75rem 1.5rem; margin-top: .5rem; }
        .enc-radio-label { display: flex; align-items: center; gap: .45rem; font-size: .9rem; color: var(--text-2); cursor: pointer; padding: .4rem .75rem; border-radius: var(--r-full); border: 1.5px solid var(--border-2); transition: all .2s; }
        .enc-radio-label.active { border-color: var(--accent); background: var(--accent-wash); color: var(--accent-deep); font-weight: 600; }
        .enc-radio-label input { accent-color: var(--accent); }
        .enc-field { display: flex; flex-direction: column; gap: .35rem; }
        .enc-label { font-size: .88rem; font-weight: 600; color: var(--text); }
        .enc-req { color: #e53; }
        .enc-input { padding: .7rem 1rem; border-radius: var(--r-sm); border: 1.5px solid var(--border-2); font-size: .95rem; background: var(--bg); color: var(--text); transition: border-color .2s; width: 100%; }
        .enc-input:focus { outline: none; border-color: var(--accent); background: #fff; }
        .enc-error { color: #dc2626; font-size: .85rem; margin: 0; }
        .enc-submit-btn { background: var(--grad-btn); color: #fff; border: none; border-radius: var(--r-full); padding: .9rem 2rem; font-family: var(--font-head); font-size: .95rem; font-weight: 700; cursor: pointer; box-shadow: var(--sh-accent); transition: transform .2s, box-shadow .2s; align-self: flex-start; }
        .enc-submit-btn:hover:not(:disabled) { transform: translateY(-2px); box-shadow: var(--sh-lg); }
        .enc-submit-btn:disabled { opacity: .6; cursor: not-allowed; }
        .enc-overlay { position: fixed; inset: 0; z-index: 9999; display: flex; flex-direction: column; background: rgba(0,0,0,.5); }
        .enc-overlay-bar { display: flex; justify-content: space-between; align-items: center; background: var(--surface,#fff); padding: .7rem 1.25rem; gap: 1rem; flex-shrink: 0; border-bottom: 1px solid var(--border,#E2D8C8); }
        .enc-overlay-action { background: var(--grad-btn,#B4530A); color: #fff; border: none; border-radius: var(--r-full,9999px); padding: .4rem 1rem; font-size: .82rem; font-weight: 600; cursor: pointer; }
        .enc-overlay-close { background: #dc2626; color: #fff; border: none; border-radius: var(--r-full,9999px); padding: .4rem .9rem; font-size: .82rem; font-weight: 700; cursor: pointer; }
        .enc-overlay-frame { flex: 1; width: 100%; border: none; background: #fff; }
      `}</style>
    </>
  );
}
