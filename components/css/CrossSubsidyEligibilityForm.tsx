"use client";

import { useEffect, useRef, useState } from "react";

const PITC_CSS_CHECK = "https://css.pitc.com.pk/check-eligibility";

const STAGES = [
  { label: "Validating reference number…",          pct: 15,  delay: 0 },
  { label: "Connecting to PITC database…",          pct: 35,  delay: 1800 },
  { label: "Checking eligibility status…",          pct: 60,  delay: 3800 },
  { label: "Verifying consumer record…",            pct: 80,  delay: 6000 },
  { label: "Redirecting to official PITC portal…",  pct: 100, delay: 8500 },
];
const REDIRECT_DELAY = 10000;

function digitsOnly(s: string): string {
  return s.replace(/\D/g, "");
}

function refOk(ref: string): boolean {
  return ref.length >= 10 && ref.length <= 14;
}

type Props = {
  /** Compact mode hides the long helper paragraph below the input. Use this on hub pages. */
  compact?: boolean;
};

export function CrossSubsidyEligibilityForm({ compact = false }: Props) {
  const [refno, setRefno]       = useState("");
  const [error, setError]       = useState<string | null>(null);
  const [checking, setChecking] = useState(false);
  const [stageIdx, setStageIdx] = useState(0);
  const [progress, setProgress] = useState(0);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);

  useEffect(() => () => { timers.current.forEach(clearTimeout); }, []);

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const cleaned = digitsOnly(refno);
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

    STAGES.forEach((stage, i) => {
      if (i === 0) return;
      const t = setTimeout(() => {
        setStageIdx(i);
        setProgress(stage.pct);
      }, stage.delay);
      timers.current.push(t);
    });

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

  const cleaned = digitsOnly(refno);

  return (
    <>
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

      <div className="css-form-card">
        <form onSubmit={onSubmit} className="css-form" noValidate>
          <label className="css-form__label" htmlFor="css-refno">
            Electricity Reference Number
          </label>
          <input
            id="css-refno"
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
            aria-describedby={error ? "css-refno-error" : "css-refno-hint"}
          />
          <p id="css-refno-hint" className="css-form__hint">
            Printed on the top of your printed electricity bill — 10 to 14 digits.
          </p>
          {error && (
            <p id="css-refno-error" className="css-form__error" role="alert">
              {error}
            </p>
          )}

          <button type="submit" className="css-form__submit">
            Check Eligibility on PITC →
          </button>

          <p className="css-form__note">
            For your security, the official eligibility check, CNIC entry, and
            OTP verification all happen on the official PITC portal{" "}
            <span className="css-form__mono">css.pitc.com.pk</span>. checkbills.net
            does not store your reference number.
          </p>
        </form>

        {!compact && (
          <div className="css-form__aside">
            <p className="css-form__aside-title">What happens next?</p>
            <ol className="css-form__aside-steps">
              <li>
                <strong>Click Check Eligibility</strong> — we verify your reference
                and open the official PITC portal with your number pre-filled.
              </li>
              <li>
                <strong>PITC runs the eligibility check</strong> — if your reference
                is valid and you qualify, PITC redirects you to the{" "}
                <span className="css-form__mono">/register</span> page that displays
                your meter owner details and the CNIC + mobile OTP fields.
              </li>
              <li>
                <strong>CNIC &amp; OTP</strong> — enter your CNIC and a PTA
                biometric-verified mobile number, then verify the OTP that PITC
                sends by SMS.
              </li>
              <li>
                <strong>Done</strong> — your subsidy registration is queued. The
                protected tariff reflects on your next bill cycle if you qualify.
              </li>
            </ol>
          </div>
        )}
      </div>
    </>
  );
}

