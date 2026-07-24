"use client";

import { useEffect, useRef, useState } from "react";

const PITC_CSS_CHECK = "https://css.pitc.com.pk/check-eligibility";

const STAGES = [
  { label: "Validating reference number…",       pct: 15,  delay: 0 },
  { label: "Connecting to PITC database…",       pct: 35,  delay: 1800 },
  { label: "Checking eligibility status…",       pct: 60,  delay: 3800 },
  { label: "Verifying consumer record…",         pct: 80,  delay: 6000 },
  { label: "Redirecting to official PITC portal…", pct: 100, delay: 8500 },
];
const REDIRECT_DELAY = 10000; // ms

function digitsOnly(s: string): string {
  return s.replace(/\D/g, "");
}
function refOk(ref: string): boolean {
  return ref.length >= 10 && ref.length <= 14;
}

type Props = {
  /** Pass true on the dedicated QR page to show the QR code section */
  showQr?: boolean;
};

export function CssQrForm({ showQr = false }: Props) {
  const [refno, setRefno]     = useState("");
  const [error, setError]     = useState<string | null>(null);
  const [checking, setChecking] = useState(false);
  const [stageIdx, setStageIdx] = useState(0);
  const [progress, setProgress] = useState(0);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);

  const cleaned = digitsOnly(refno);

  // Clean up timers on unmount
  useEffect(() => () => { timers.current.forEach(clearTimeout); }, []);

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!refOk(cleaned)) {
      setError(
        cleaned.length === 0
          ? "Please enter your reference number from the top of your electricity bill."
          : "Reference number must be 10–14 digits. Remove spaces and dashes.",
      );
      return;
    }
    setError(null);
    setChecking(true);
    setStageIdx(0);
    setProgress(STAGES[0].pct);

    // Schedule stage transitions
    STAGES.forEach((stage, i) => {
      if (i === 0) return; // already set above
      const t = setTimeout(() => {
        setStageIdx(i);
        setProgress(stage.pct);
      }, stage.delay);
      timers.current.push(t);
    });

    // Final redirect
    const redirectT = setTimeout(() => {
      window.location.href = `${PITC_CSS_CHECK}?refno=${cleaned}`;
    }, REDIRECT_DELAY);
    timers.current.push(redirectT);
  };

  const cancelCheck = () => {
    timers.current.forEach(clearTimeout);
    timers.current = [];
    setChecking(false);
    setStageIdx(0);
    setProgress(0);
  };

  return (
    <>
      {/* ── Loading / checking popup overlay ───────────────────────────── */}
      {checking && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Checking eligibility"
          style={{
            position: "fixed", inset: 0, zIndex: 9999,
            background: "rgba(0,0,0,0.55)", backdropFilter: "blur(4px)",
            display: "flex", alignItems: "center", justifyContent: "center",
            padding: "1rem",
          }}
        >
          <div style={{
            background: "#fff", borderRadius: "1rem", padding: "2rem 2.25rem",
            maxWidth: 420, width: "100%", textAlign: "center",
            boxShadow: "0 24px 60px rgba(0,0,0,0.25)",
          }}>
            {/* Spinner */}
            <div style={{
              width: 64, height: 64, margin: "0 auto 1.25rem",
              border: "5px solid #E2D8C8",
              borderTopColor: "#16a34a",
              borderRadius: "50%",
              animation: "css-spin 0.9s linear infinite",
            }} />
            <style>{`@keyframes css-spin{to{transform:rotate(360deg)}}`}</style>

            <p style={{ fontWeight: 700, fontSize: "1.05rem", color: "#111827", marginBottom: "0.4rem" }}>
              {STAGES[stageIdx].label}
            </p>
            <p style={{ fontSize: "0.82rem", color: "#6b7280", marginBottom: "1.25rem" }}>
              Reference: <strong>{cleaned}</strong>
            </p>

            {/* Progress bar */}
            <div style={{
              height: 8, background: "#E2D8C8", borderRadius: 99,
              overflow: "hidden", marginBottom: "0.75rem",
            }}>
              <div style={{
                height: "100%", background: "#16a34a", borderRadius: 99,
                width: `${progress}%`,
                transition: "width 1.2s ease",
              }} />
            </div>

            <p style={{ fontSize: "0.78rem", color: "#9ca3af", marginBottom: "1.25rem" }}>
              You will be redirected to the official PITC portal automatically.
            </p>

            {/* Step indicators */}
            <ol style={{
              listStyle: "none", padding: 0, margin: "0 0 1.5rem",
              textAlign: "left", display: "flex", flexDirection: "column", gap: "0.4rem",
            }}>
              {STAGES.map((s, i) => (
                <li key={i} style={{
                  fontSize: "0.8rem",
                  color: i < stageIdx ? "#16a34a" : i === stageIdx ? "#111827" : "#9ca3af",
                  fontWeight: i === stageIdx ? 600 : 400,
                  display: "flex", alignItems: "center", gap: "0.5rem",
                }}>
                  <span style={{ fontSize: "0.9rem" }}>
                    {i < stageIdx ? "✅" : i === stageIdx ? "⏳" : "○"}
                  </span>
                  {s.label}
                </li>
              ))}
            </ol>

            <button
              onClick={cancelCheck}
              style={{
                background: "none", border: "1px solid #d1d5db",
                borderRadius: "0.5rem", padding: "0.45rem 1.25rem",
                cursor: "pointer", fontSize: "0.82rem", color: "#6b7280",
              }}
            >
              Cancel
            </button>
          </div>
        </div>
      )}

      {/* ── Main form card ──────────────────────────────────────────────── */}
      <div className="css-form-card">
        {showQr && (
          <>
            <div className="css-qr__code-wrap">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={
                  "https://api.qrserver.com/v1/create-qr-code/?size=220x220&format=svg&ecc=M&data=" +
                  encodeURIComponent(
                    cleaned.length >= 10
                      ? `${PITC_CSS_CHECK}?refno=${cleaned}`
                      : PITC_CSS_CHECK,
                  )
                }
                alt="QR code for PITC Cross Subsidy Program eligibility check"
                width={220}
                height={220}
                className="css-qr__img"
                loading="eager"
              />
              <p className="css-qr__scan-hint">📷 Scan on phone to check eligibility</p>
            </div>
            <div className="css-qr__divider"><span>or enter reference number</span></div>
          </>
        )}

        <form onSubmit={onSubmit} className="css-form" noValidate>
          <label className="css-form__label" htmlFor="css-qr-refno">
            Electricity Reference Number (10–14 digits)
          </label>
          <input
            id="css-qr-refno"
            name="refno"
            className="css-form__input"
            type="text"
            inputMode="numeric"
            autoComplete="off"
            placeholder="e.g. 0912345666664"
            value={refno}
            onChange={(e) => {
              setRefno(e.target.value);
              if (error) setError(null);
            }}
            maxLength={20}
            aria-invalid={error ? "true" : "false"}
            aria-describedby={error ? "css-qr-refno-error" : "css-qr-refno-hint"}
          />
          <p id="css-qr-refno-hint" className="css-form__hint">
            Found on the top of your printed electricity bill — 10 to 14 digits.
          </p>
          {error && (
            <p id="css-qr-refno-error" className="css-form__error" role="alert">
              {error}
            </p>
          )}

          <button type="submit" className="css-form__submit">
            Check Eligibility on PITC →
          </button>

          <p className="css-form__note">
            Your reference is sent directly to the official PITC portal.
            CheckBills.net does not store or log your reference number.
          </p>
        </form>
      </div>
    </>
  );
}
