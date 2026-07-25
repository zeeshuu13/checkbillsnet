"use client";

import { useState } from "react";
import { IconDroplet } from "@/components/icons/SvgIcon";
import { WATER_PROVIDERS, type WaterProvider } from "@/lib/data/waterProviders";

type Props =
  | { mode: "hub" }
  | { mode: "provider"; provider: WaterProvider };

export function WaterBillChecker(props: Props) {
  const [selectedId, setSelectedId] = useState<string>(
    props.mode === "provider" ? props.provider.id : WATER_PROVIDERS[0].id
  );
  const [consumerNo, setConsumerNo] = useState("");

  const activeProvider =
    props.mode === "provider"
      ? props.provider
      : WATER_PROVIDERS.find((p) => p.id === selectedId) ?? WATER_PROVIDERS[0];

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const trimmed = consumerNo.trim();
    const url =
      trimmed && activeProvider.billUrlTemplate
        ? activeProvider.billUrlTemplate.replace("{id}", encodeURIComponent(trimmed))
        : activeProvider.portalUrl;
    window.open(url, "_blank", "noopener,noreferrer");
  }

  return (
    <div className="water-checker">
      <div className="water-checker__inner">
        <p className="water-checker__title">
          <IconDroplet size={18} /> Get Your Water Bill
        </p>
        <p className="water-checker__sub">{activeProvider.fullName} — Customer Portal</p>

        <form onSubmit={handleSubmit} className="water-checker__form">
          {props.mode === "hub" && (
            <div className="water-checker__field">
              <label htmlFor="water-city" className="water-checker__label">
                Select City / Authority
              </label>
              <select
                id="water-city"
                className="water-checker__select"
                value={selectedId}
                onChange={(e) => setSelectedId(e.target.value)}
              >
                {WATER_PROVIDERS.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.icon} {p.name} ({p.province})
                  </option>
                ))}
              </select>
            </div>
          )}

          <div className="water-checker__field">
            <label htmlFor="water-consumer-no" className="water-checker__label">
              Consumer Number / ID <span aria-hidden="true">*</span>
            </label>
            <input
              id="water-consumer-no"
              type="text"
              inputMode="numeric"
              placeholder={`Enter your ${activeProvider.accountNumberDigits}-digit account number`}
              value={consumerNo}
              onChange={(e) => setConsumerNo(e.target.value)}
              className="water-checker__input"
              aria-describedby="water-checker-hint"
              autoComplete="off"
            />
            <span id="water-checker-hint" className="water-checker__hint">
              Found on the top of your previous {activeProvider.name} bill
            </span>
          </div>

          <button type="submit" className="water-checker__btn">
            Get Bill →
          </button>
        </form>
      </div>
    </div>
  );
}
