"use client";

import { useMemo, useState } from "react";
import { estimateGasBill } from "@/lib/bill/gasTariffEstimate";

export function GasBillCalculator() {
  const [hcfRaw, setHcfRaw] = useState("2");
  const [gstPercent, setGstPercent] = useState(18);

  const hcf = useMemo(() => {
    const n = parseFloat(hcfRaw.replace(/,/g, ""));
    return Number.isFinite(n) ? n : 0;
  }, [hcfRaw]);

  const breakdown = useMemo(
    () => estimateGasBill(hcf, { gstPercent }),
    [hcf, gstPercent]
  );

  const fmt = (n: number) =>
    n.toLocaleString("en-PK", { minimumFractionDigits: 0, maximumFractionDigits: 2 });

  return (
    <div className="bill-calc">
      <div className="bill-calc__card">
        <h2 className="bill-calc__h2">Enter your monthly gas consumption</h2>
        <p className="bill-calc__hint">
          Use the &ldquo;Units consumed (HCF)&rdquo; line from your SNGPL bill, or estimate your monthly usage in
          Hecto Cubic Feet. 1 HCF ≈ 2.83 cubic meters.
        </p>
        <div className="bill-calc__row">
          <label className="bill-calc__label" htmlFor="gas-calc-hcf">
            Consumption (HCF)
          </label>
          <input
            id="gas-calc-hcf"
            className="bill-calc__input"
            type="text"
            inputMode="decimal"
            autoComplete="off"
            value={hcfRaw}
            onChange={(e) => setHcfRaw(e.target.value)}
            placeholder="e.g. 3.5"
          />
        </div>
        <div className="bill-calc__row">
          <label className="bill-calc__label" htmlFor="gas-calc-gst">
            GST % (current standard)
          </label>
          <input
            id="gas-calc-gst"
            className="bill-calc__input bill-calc__input--narrow"
            type="number"
            min={0}
            max={50}
            step={0.5}
            value={gstPercent}
            onChange={(e) => setGstPercent(Number(e.target.value))}
          />
        </div>
      </div>

      <div className="bill-calc__result" aria-live="polite">
        <h2 className="bill-calc__h2">Estimated gas bill (PKR)</h2>
        <p className="bill-calc__total">Rs {fmt(breakdown.estimatedTotal)}</p>
        <ul className="bill-calc__lines">
          {breakdown.slabBreakdown.map((s) => (
            <li key={s.slab}>
              <span>{s.slab} ({fmt(s.units)} × Rs {fmt(s.rate)})</span>
              <span>Rs {fmt(s.amount)}</span>
            </li>
          ))}
          <li>
            <span>Meter rent (fixed)</span>
            <span>Rs {fmt(breakdown.meterRent)}</span>
          </li>
          <li>
            <span>GST ({breakdown.gstPercent}%)</span>
            <span>Rs {fmt(breakdown.gstAmount)}</span>
          </li>
        </ul>
      </div>
    </div>
  );
}
