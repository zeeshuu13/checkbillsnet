"use client";

import { useMemo, useState } from "react";
import {
  estimateDomesticBill,
  type DomesticTariffMode,
} from "@/lib/bill/domesticTariffEstimate";

export function ElectricityBillCalculator() {
  const [unitsRaw, setUnitsRaw] = useState("250");
  const [mode, setMode] = useState<DomesticTariffMode>("unprotected");
  const [fpaPercent, setFpaPercent] = useState(8);

  const units = useMemo(() => {
    const n = parseFloat(unitsRaw.replace(/,/g, ""));
    return Number.isFinite(n) ? n : 0;
  }, [unitsRaw]);

  const breakdown = useMemo(
    () => estimateDomesticBill(units, mode, { fpaPercent }),
    [units, mode, fpaPercent]
  );

  const fmt = (n: number) =>
    n.toLocaleString("en-PK", { minimumFractionDigits: 0, maximumFractionDigits: 2 });

  return (
    <div className="bill-calc">
      <div className="bill-calc__card">
        <h2 className="bill-calc__h2">Enter your monthly units (kWh)</h2>
        <p className="bill-calc__hint">
          Use the “units consumed” or “units” line from a recent bill, or estimate total kWh for the month.
        </p>
        <div className="bill-calc__row">
          <label className="bill-calc__label" htmlFor="bill-calc-units">
            Units (kWh)
          </label>
          <input
            id="bill-calc-units"
            className="bill-calc__input"
            type="text"
            inputMode="decimal"
            autoComplete="off"
            value={unitsRaw}
            onChange={(e) => setUnitsRaw(e.target.value)}
            placeholder="e.g. 350"
          />
        </div>
        <fieldset className="bill-calc__fieldset">
          <legend className="bill-calc__legend">Tariff category (domestic)</legend>
          <label className="bill-calc__radio">
            <input
              type="radio"
              name="tariff-mode"
              checked={mode === "unprotected"}
              onChange={() => setMode("unprotected")}
            />
            Unprotected (typical urban / higher slabs)
          </label>
          <label className="bill-calc__radio">
            <input
              type="radio"
              name="tariff-mode"
              checked={mode === "protected"}
              onChange={() => setMode("protected")}
            />
            Protected (lower slabs — if your bill shows protected / lifeline eligibility)
          </label>
        </fieldset>
        <div className="bill-calc__row">
          <label className="bill-calc__label" htmlFor="bill-calc-fpa">
            Fuel adjustment (FPA) % on energy (rough)
          </label>
          <input
            id="bill-calc-fpa"
            className="bill-calc__input bill-calc__input--narrow"
            type="number"
            min={0}
            max={80}
            step={0.5}
            value={fpaPercent}
            onChange={(e) => setFpaPercent(Number(e.target.value))}
          />
        </div>
      </div>

      <div className="bill-calc__result" aria-live="polite">
        <h2 className="bill-calc__h2">Estimated bill (PKR)</h2>
        <p className="bill-calc__total">
          Rs {fmt(breakdown.estimatedTotal)}
        </p>
        <ul className="bill-calc__lines">
          <li>
            <span>Energy (slab rates)</span>
            <span>Rs {fmt(breakdown.energyCharge)}</span>
          </li>
          <li>
            <span>Financing / FC-style per-unit charge (illustrative)</span>
            <span>Rs {fmt(breakdown.fcSurcharge)}</span>
          </li>
          <li>
            <span>FPA-style ({breakdown.fpaPercent}% of energy)</span>
            <span>Rs {fmt(breakdown.fpaAmount)}</span>
          </li>
          <li>
            <span>Fixed (meter + TV fee — illustrative)</span>
            <span>Rs {fmt(breakdown.fixedCharges)}</span>
          </li>
          <li>
            <span>GST ({breakdown.gstPercent}% — illustrative)</span>
            <span>Rs {fmt(breakdown.gstAmount)}</span>
          </li>
        </ul>
      </div>
    </div>
  );
}
