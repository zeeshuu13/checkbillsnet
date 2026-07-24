"use client";

import { useEffect, useId, useMemo, useState } from "react";
import { clearReferenceHistory, formatReferenceHistoryValue, getReferenceHistory } from "@/lib/referenceHistory";

type Props = {
  id: string;
  name?: string;
  className?: string;
  placeholder?: string;
  title?: string;
  maxLength?: number;
  dir?: "ltr" | "rtl";
  inputDir?: "ltr" | "rtl";
  storageKey?: string;
  isValidHistoryValue?: (value: string) => boolean;
  formatHistoryValue?: (value: string) => string;
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  recentLabel?: string;
  clearLabel?: string;
};

function digitsOnly(value: string) {
  return value.replace(/\D/g, "").slice(0, 14);
}

export function ReferenceHistoryInput({
  id,
  name,
  className,
  placeholder,
  title,
  maxLength = 14,
  dir = "ltr",
  inputDir = "ltr",
  storageKey,
  isValidHistoryValue,
  formatHistoryValue = formatReferenceHistoryValue,
  value,
  defaultValue,
  onValueChange,
  recentLabel = "Recent numbers",
  clearLabel = "Clear history",
}: Props) {
  const listId = useId();
  const controlled = value !== undefined;
  const [internalValue, setInternalValue] = useState(defaultValue ?? "");
  const [history, setHistory] = useState<string[]>([]);
  const historyOptions = useMemo(() => ({ storageKey, isValid: isValidHistoryValue }), [storageKey, isValidHistoryValue]);

  const currentValue = controlled ? value ?? "" : internalValue;

  useEffect(() => {
    setHistory(getReferenceHistory(undefined, historyOptions));
  }, [historyOptions]);

  const visibleHistory = useMemo(() => {
    const currentDigits = digitsOnly(currentValue);
    return history.filter((entry) => entry !== currentDigits).slice(0, 5);
  }, [currentValue, history]);

  const updateValue = (nextValue: string) => {
    if (!controlled) {
      setInternalValue(nextValue);
    }

    onValueChange?.(nextValue);
  };

  const handleClear = () => {
    setHistory(clearReferenceHistory({ storageKey }));
  };

  return (
    <>
      <input
        id={id}
        name={name}
        className={className}
        type="text"
        inputMode="numeric"
        autoComplete="on"
        list={history.length > 0 ? listId : undefined}
        maxLength={maxLength}
        placeholder={placeholder}
        value={currentValue}
        title={title}
        dir={inputDir}
        onChange={(event) => updateValue(event.target.value)}
        onFocus={() => setHistory(getReferenceHistory(undefined, historyOptions))}
      />
      {history.length > 0 && (
        <datalist id={listId}>
          {history.map((entry) => (
            <option key={entry} value={entry} />
          ))}
        </datalist>
      )}
      {history.length > 0 && (
        <div className="hp-search-card__history" dir={dir}>
          <div className="hp-search-card__history-head">
            <span className="hp-search-card__history-title">{recentLabel}</span>
            <button type="button" className="hp-search-card__history-clear" onClick={handleClear}>
              {clearLabel}
            </button>
          </div>
          <div className="hp-search-card__history-row">
            {visibleHistory.map((entry) => (
              <button
                key={entry}
                type="button"
                className="hp-search-card__history-chip"
                onClick={() => updateValue(entry)}
              >
                {formatHistoryValue(entry)}
              </button>
            ))}
          </div>
        </div>
      )}
    </>
  );
}

