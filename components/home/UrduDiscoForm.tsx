"use client";

import { useState } from "react";
import { UR } from "@/lib/content/urduContent";

function digitsOnly(s: string) { return s.replace(/\D/g, ""); }
function refOk(ref: string) { return ref.length >= 10 && ref.length <= 14; }

export function UrduDiscoForm({ discoId, billCheck }: { discoId: string; billCheck: string }) {
  void discoId;
  const [value, setValue] = useState("");
  const [err, setErr] = useState("");

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    const ref = digitsOnly(value);
    if (!refOk(ref)) {
      e.preventDefault();
      setErr(UR.refRequired);
    }
  };

  return (
    <form
      className="ur-form"
      action={`/ur/${billCheck}/bill`}
      method="get"
      target="_blank"
      rel="noopener"
      onSubmit={onSubmit}
      style={{ maxWidth: "100%" }}
    >
      <div className="ur-form__ref-row">
        <input
          type="tel"
          name="refno"
          inputMode="numeric"
          pattern="[0-9]*"
          className="ur-form__input"
          placeholder={UR.refPlaceholder}
          value={value}
          onChange={(e) => { setValue(e.target.value); setErr(""); }}
          maxLength={14}
          autoComplete="off"
        />
      </div>
      {err && <p className="ur-form__error">{err}</p>}
      <button type="submit" className="ur-form__btn">{UR.checkBillBtn}</button>
    </form>
  );
}
