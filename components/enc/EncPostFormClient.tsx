"use client";

import { useState } from "react";

const COMPANIES = [
  { value: "11", label: "LESCO" },
  { value: "12", label: "GEPCO" },
  { value: "15", label: "MEPCO" },
  { value: "26", label: "PESCO" },
  { value: "27", label: "HAZECO" },
  { value: "37", label: "HESCO" },
  { value: "38", label: "SEPCO" },
  { value: "48", label: "QESCO" },
  { value: "59", label: "TESCO" },
];

type AppType = "new" | "change";

export interface EncPostFormProps {
  title: string;
  icon: string;
  description: string;
  showCompany: boolean;
  /** Action URL on enc.com.pk for "new connection" type */
  newActionUrl: string;
  /** Action URL on enc.com.pk for "change" type (if different) */
  changeActionUrl?: string;
  /** Field name for the tracking input (new conn) */
  newTrackFieldName: string;
  /** Field name for the tracking input (change) */
  changeTrackFieldName?: string;
  /** Company field name used by the enc form */
  companyFieldName?: string;
  /** If true, only show one form type (no radio) */
  singleType?: boolean;
  singleActionUrl?: string;
  singleLabel?: string;
  /** Name for the submit button field (enc.com.pk checks isset) */
  submitFieldName?: string;
}

export function EncPostFormClient({
  title,
  icon,
  description,
  showCompany,
  newActionUrl,
  changeActionUrl,
  newTrackFieldName,
  changeTrackFieldName,
  companyFieldName = "combo_company",
  singleType,
  singleActionUrl,
  singleLabel,
  submitFieldName = "submit",
}: EncPostFormProps) {
  const [appType, setAppType] = useState<AppType>("new");
  const [company, setCompany] = useState("");
  const [trackingId, setTrackingId] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [resultHtml, setResultHtml] = useState<string | null>(null);

  function validate() {
    if (showCompany && !company) { setError("Please select a distribution company."); return false; }
    if (!trackingId.trim()) { setError("Please enter your Tracking ID or CNIC."); return false; }
    setError(""); return true;
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!validate()) return;

    setLoading(true);
    setResultHtml(null);

    const url = singleType
      ? singleActionUrl!
      : appType === "change" && changeActionUrl
      ? changeActionUrl
      : newActionUrl;

    const trackField = singleType
      ? newTrackFieldName
      : appType === "change" && changeTrackFieldName
      ? changeTrackFieldName
      : newTrackFieldName;

    const fields: Record<string, string> = {
      [trackField]: trackingId,
      [submitFieldName]: "submit",
    };
    if (showCompany && company) {
      fields[companyFieldName] = company;
    }

    try {
      const res = await fetch("/api/enc/proxy", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url, fields }),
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
          <h1 className="enc-tool-title">{icon} {title}</h1>
          <p className="enc-tool-desc">{description}</p>

          <form onSubmit={handleSubmit} className="enc-form" noValidate>
            {/* Application Type toggle (only when two URL modes exist) */}
            {!singleType && changeActionUrl && (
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
            )}

            {/* Company */}
            {showCompany && (
              <div className="enc-field">
                <label className="enc-label" htmlFor="enc-company">
                  Distribution Company <span className="enc-req">*</span>
                </label>
                <select id="enc-company" className="enc-select" value={company}
                  onChange={(e) => { setCompany(e.target.value); setError(""); setResultHtml(null); }} required>
                  <option value="">— Select Company —</option>
                  {COMPANIES.map((c) => (
                    <option key={c.value} value={c.value}>{c.label}</option>
                  ))}
                </select>
              </div>
            )}

            {/* Tracking ID / CNIC */}
            <div className="enc-field">
              <label className="enc-label" htmlFor="enc-tracking">
                {singleLabel ?? "Tracking ID or CNIC"} <span className="enc-req">*</span>
              </label>
              <input
                id="enc-tracking" type="text" inputMode="numeric" className="enc-input"
                placeholder="Enter Tracking ID or CNIC"
                value={trackingId} maxLength={13}
                onChange={(e) => { setTrackingId(e.target.value.replace(/\D/g, "").slice(0, 13)); setError(""); }}
                required
              />
            </div>

            {error && <p className="enc-error">{error}</p>}

            <button type="submit" className="enc-submit-btn" disabled={loading}>
              {loading ? "Loading…" : `${title} →`}
            </button>
          </form>
        </div>
      </div>

      {/* Full-screen result overlay */}
      {resultHtml !== null && (
        <div className="enc-overlay">
          <div className="enc-overlay-bar">
            <span style={{ fontWeight: 700, color: "var(--ink)", fontSize: ".95rem" }}>
              {title} — Result
            </span>
            <div style={{ display: "flex", gap: ".6rem" }}>
              <button className="enc-overlay-action" onClick={openInNewTab}>
                🖨 Print / Open in new tab
              </button>
              <button className="enc-overlay-close" onClick={() => setResultHtml(null)}>
                ✕ Close
              </button>
            </div>
          </div>
          <iframe
            srcDoc={resultHtml}
            className="enc-overlay-frame"
            title={title}
            sandbox="allow-scripts allow-forms allow-popups allow-modals"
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
        .enc-select, .enc-input { padding: .7rem 1rem; border-radius: var(--r-sm); border: 1.5px solid var(--border-2); font-size: .95rem; background: var(--bg); color: var(--text); transition: border-color .2s; width: 100%; }
        .enc-select:focus, .enc-input:focus { outline: none; border-color: var(--accent); background: #fff; }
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
