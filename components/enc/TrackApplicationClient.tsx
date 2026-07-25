"use client";

import { useRef, useState } from "react";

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

const COMPANY_NOTES: Record<string, string> = {
  "15": "MEPCO users: please use the MEPCO Smart App, PowerSmart App/EOPS, or visit a nearest Customer Facilitation Center.",
  "13": "FESCO users: tracking is available at fesco.enc.com.pk",
  "14": "IESCO users: tracking is available at iesco.enc.com.pk",
};

type AppType = "new" | "change";
type IdType = "track_id" | "cnic";

interface TrackApplicationClientProps {
  defaultCompany?: string;
  pageTitle?: string;
  pageDesc?: string;
}

export default function TrackApplicationClient({
  defaultCompany = "",
  pageTitle,
  pageDesc,
}: TrackApplicationClientProps) {
  const [appType, setAppType] = useState<AppType>("new");
  const [idType, setIdType] = useState<IdType>("track_id");
  const [company, setCompany] = useState(defaultCompany);
  const [inputVal, setInputVal] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [resultHtml, setResultHtml] = useState<string | null>(null);
  const [iframeHeight, setIframeHeight] = useState(1600);
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const resultRef = useRef<HTMLDivElement>(null);

  const maxLen = idType === "cnic" ? 13 : 11;

  function validate() {
    if (!company) { setError("Please select a distribution company."); return false; }
    if (!inputVal.trim()) { setError("Please enter your Tracking ID or CNIC."); return false; }
    if (appType === "new" && idType === "cnic" && inputVal.length !== 13) {
      setError("CNIC must be exactly 13 digits (without dashes)."); return false;
    }
    setError(""); return true;
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!validate()) return;

    setLoading(true);
    setResultHtml(null);

    const actionUrl =
      appType === "change"
        ? "https://enc.com.pk/track_change_app_action.php"
        : idType === "cnic"
        ? "https://enc.com.pk/track_app_action_p.php"
        : "https://enc.com.pk/track_app_action.php";

    const fields: Record<string, string> = {};
    if (appType === "new") {
      fields.combo_company = company;
      fields.btnsubmit = "submit";
      if (idType === "track_id") {
        fields.txt_tracking_id = inputVal;
      } else {
        fields.txt_cnic_id = inputVal;
      }
    } else {
      fields.comp_info = company;
      fields.change_tracking_id = inputVal;
      fields.submit = "submit";
    }

    try {
      const res = await fetch("/api/enc/proxy", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url: actionUrl, fields }),
      });
      const html = await res.text();
      setResultHtml(html);
      // Scroll to result after render
      setTimeout(() => resultRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }), 80);
    } catch {
      setError("Connection error. Please try again later.");
    } finally {
      setLoading(false);
    }
  }

  function handleIframeLoad() {
    try {
      const body = iframeRef.current?.contentDocument?.body;
      if (body) {
        const h = body.scrollHeight;
        if (h > 400) setIframeHeight(h + 40);
      }
    } catch {
      // cross-origin fallback — keep default height
    }
  }

  function printResult() {
    iframeRef.current?.contentWindow?.print();
  }

  return (
    <>
      <div className="enc-tool-wrap">
        <div className="enc-tool-card">
          <h1 className="enc-tool-title">{pageTitle ?? "🔍 Track Application"}</h1>
          <p className="enc-tool-desc">
            {pageDesc ?? "Check the current status of your new electricity connection or change-of-name/tariff/load application. Results appear directly on this page."}
          </p>

          <form onSubmit={handleSubmit} className="enc-form" noValidate>
            <fieldset className="enc-fieldset">
              <legend className="enc-legend">Application Type</legend>
              <div className="enc-radio-row">
                <label className={`enc-radio-label${appType === "new" ? " active" : ""}`}>
                  <input type="radio" name="appType" value="new" checked={appType === "new"}
                    onChange={() => { setAppType("new"); setInputVal(""); setError(""); setResultHtml(null); }} />
                  New Connection
                </label>
                <label className={`enc-radio-label${appType === "change" ? " active" : ""}`}>
                  <input type="radio" name="appType" value="change" checked={appType === "change"}
                    onChange={() => { setAppType("change"); setInputVal(""); setError(""); setResultHtml(null); }} />
                  Change of Name / Tariff / Load
                </label>
              </div>
            </fieldset>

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

            {company && COMPANY_NOTES[company] && (
              <div className="enc-company-note"><span aria-hidden="true">⚠</span>{" "}{COMPANY_NOTES[company]}</div>
            )}

            {appType === "new" && (
              <fieldset className="enc-fieldset">
                <legend className="enc-legend">Search By</legend>
                <div className="enc-radio-row">
                  <label className={`enc-radio-label${idType === "track_id" ? " active" : ""}`}>
                    <input type="radio" name="idType" value="track_id" checked={idType === "track_id"}
                      onChange={() => { setIdType("track_id"); setInputVal(""); setError(""); }} />
                    Tracking ID
                  </label>
                  <label className={`enc-radio-label${idType === "cnic" ? " active" : ""}`}>
                    <input type="radio" name="idType" value="cnic" checked={idType === "cnic"}
                      onChange={() => { setIdType("cnic"); setInputVal(""); setError(""); }} />
                    CNIC <small style={{ fontWeight: 400 }}>(without dashes)</small>
                  </label>
                </div>
              </fieldset>
            )}

            <div className="enc-field">
              <label className="enc-label" htmlFor="enc-id-input">
                {appType === "change"
                  ? "Tracking ID or CNIC"
                  : idType === "track_id"
                  ? "Tracking ID"
                  : "CNIC (13 digits, no dashes)"}{" "}
                <span className="enc-req">*</span>
              </label>
              <input
                id="enc-id-input" type="text" inputMode="numeric" className="enc-input"
                placeholder={
                  appType === "change" ? "Enter Tracking ID or CNIC"
                  : idType === "track_id" ? "e.g. 12345678901" : "e.g. 1234567890123"
                }
                value={inputVal} maxLength={maxLen}
                onChange={(e) => { setInputVal(e.target.value.replace(/\D/g, "").slice(0, maxLen)); setError(""); }}
                required
              />
            </div>

            {error && <p className="enc-error">{error}</p>}

            <button type="submit" className="enc-submit-btn" disabled={loading}>
              {loading ? "Checking…" : "Track Application →"}
            </button>
          </form>
        </div>
      </div>

      {/* Inline result panel — same layout as ENC website */}
      {resultHtml !== null && (
        <div className="enc-result-section" ref={resultRef}>
          <div className="enc-result-topbar">
            <span className="enc-result-label"><span aria-hidden="true">📋</span>{" "}Application Status</span>
            <div style={{ display: "flex", gap: ".5rem" }}>
              <button className="enc-result-btn" onClick={printResult}>🖨 Print</button>
              <button className="enc-result-btn enc-result-btn--close" onClick={() => setResultHtml(null)}>✕ New Search</button>
            </div>
          </div>
          <iframe
            ref={iframeRef}
            srcDoc={resultHtml}
            title="Application Status"
            sandbox="allow-scripts allow-same-origin allow-forms allow-popups allow-modals"
            width="100%"
            height={iframeHeight}
            onLoad={handleIframeLoad}
            style={{ border: "none", display: "block", background: "#fff" }}
            scrolling="auto"
          />
        </div>
      )}

      <style>{`
        .enc-tool-wrap { max-width: 620px; margin: 3rem auto; padding: 0 1.25rem 2rem; }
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
        .enc-company-note { background: #fef3c7; border: 1px solid #f59e0b; border-radius: var(--r-sm); padding: .6rem .9rem; font-size: .82rem; color: #92400e; }
        .enc-submit-btn { background: var(--grad-btn); color: #fff; border: none; border-radius: var(--r-full); padding: .9rem 2rem; font-family: var(--font-head); font-size: .95rem; font-weight: 700; cursor: pointer; box-shadow: var(--sh-accent); transition: transform .2s, box-shadow .2s; align-self: flex-start; }
        .enc-submit-btn:hover:not(:disabled) { transform: translateY(-2px); box-shadow: var(--sh-lg); }
        .enc-submit-btn:disabled { opacity: .6; cursor: not-allowed; }
        .enc-result-section { width: 100%; max-width: 100%; margin: 0 0 4rem; padding: 0; }
        .enc-result-topbar { display: flex; justify-content: space-between; align-items: center; background: var(--surface,#fff); border: 1.5px solid var(--border,#E2D8C8); border-bottom: none; border-radius: var(--r-md,8px) var(--r-md,8px) 0 0; padding: .6rem 1.25rem; }
        .enc-result-label { font-family: var(--font-head); font-size: .92rem; font-weight: 700; color: var(--ink,#453C55); }
        .enc-result-btn { background: var(--grad-btn,#B4530A); color: #fff; border: none; border-radius: var(--r-full,9999px); padding: .35rem .9rem; font-size: .8rem; font-weight: 600; cursor: pointer; }
        .enc-result-btn--close { background: #6b7280; }
        .enc-result-section iframe { border: 1.5px solid var(--border,#E2D8C8); border-top: none; border-radius: 0 0 var(--r-md,8px) var(--r-md,8px); }
      `}</style>
    </>
  );
}
