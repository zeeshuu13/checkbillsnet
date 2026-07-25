"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState, useRef, useEffect } from "react";
import { useRouter } from "next/navigation";
import { IconChevronDown } from "@/components/icons/SvgIcon";
import { DISCOS, discoLogoUrl } from "@/lib/data/discos";
import { billCheckBillPath, billCheckLandingPath, billCheckSegmentForDiscoId } from "@/lib/seo/billCheck";
import { HOME_IMAGES } from "@/lib/content/homeImages";
import { ReferenceHistoryInput } from "@/components/forms/ReferenceHistoryInput";
import { saveReferenceHistory } from "@/lib/referenceHistory";

function digitsOnly(s: string) { return s.replace(/\D/g, ""); }
function refOk(ref: string) { return ref.length >= 10 && ref.length <= 14; }

/* All 11 DISCOs — every company gets the same home page visibility and internal-link equity. */
const QUICK_DISCOS = [
  "mepco", "lesco", "fesco", "iesco", "pesco", "gepco",
  "hesco", "qesco", "hazeco", "sepco", "tesco",
] as const;

export function HomeHero() {
  const router = useRouter();
  const [value, setValue] = useState("");
  const [selectedId, setSelectedId] = useState("mepco");
  const [err, setErr] = useState("");

  const ref = digitsOnly(value);
  const selectedDisco = useMemo(() => DISCOS.find(d => d.id === selectedId) ?? DISCOS[0], [selectedId]);

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErr("");
    if (ref && (ref.length < 10 || ref.length > 14)) {
      setErr("If entered, reference must be 10 to 14 digits.");
      return;
    }
    if (ref) {
      /* Remember the number *before* opening the tab so the chip is already there
         when the user comes back to check a second connection. */
      saveReferenceHistory(ref);
      window.open(
        `${billCheckBillPath(selectedDisco.id)}?refno=${encodeURIComponent(ref)}`,
        "_blank",
        "noopener"
      );
      return;
    }
    router.push(billCheckLandingPath(selectedDisco.id));
  };

  return (
    <section className="hp-hero" aria-labelledby="hero-h1">
      <Image
        src={HOME_IMAGES.electricBg}
        alt=""
        fill
        className="hp-hero__bg-img"
        priority
        fetchPriority="high"
        loading="eager"
        sizes="100vw"
        style={{ pointerEvents: "none" }}
      />
      <div className="hp-hero__inner">
        <div className="hp-hero__copy">
          <p className="hp-hero__eyebrow">11 DISCOs · no account · no charge</p>
          <h1 id="hero-h1" className="hp-hero__h1">
            Check your electricity bill online in Pakistan
          </h1>
          <p className="hp-hero__lead">
            Type the reference number printed on your last bill and the duplicate opens straight
            away — MEPCO, LESCO, FESCO, IESCO and every other distribution company. View it,
            download it, print it, pay from it.
          </p>
          {/* A specification list, not a badge row: label/value pairs echo the bill itself. */}
          <dl className="hp-hero__specs" aria-label="What this tool does">
            <div className="hp-hero__spec">
              <dt className="hp-hero__spec-k">Source</dt>
              <dd className="hp-hero__spec-v">Official PITC billing path</dd>
            </div>
            <div className="hp-hero__spec">
              <dt className="hp-hero__spec-k">Cost</dt>
              <dd className="hp-hero__spec-v">Free, no registration</dd>
            </div>
            <div className="hp-hero__spec">
              <dt className="hp-hero__spec-k">You need</dt>
              <dd className="hp-hero__spec-v">A 10–14 digit reference number</dd>
            </div>
          </dl>
        </div>

        <div className="hp-search-card" id="bill-search">
          <p className="hp-search-card__kicker">Bill lookup</p>
          <h2 className="hp-search-card__title">Open a duplicate bill</h2>
          <form onSubmit={onSubmit}>
            <div className="hp-search-card__field">
              <label className="hp-search-card__label" htmlFor="refno">Reference number</label>
              <ReferenceHistoryInput
                id="refno"
                className="hp-search-card__input"
                placeholder="e.g. 04141234567890"
                value={value}
                onValueChange={(next) => { setValue(next); setErr(""); }}
                recentLabel="Recently checked"
                clearLabel="Clear"
              />
              <p className="hp-search-card__hint">
                Top-left of your printed bill, 10–14 digits
                {" "}
                <Link
                  href={`${billCheckLandingPath(selectedDisco.id)}/how-to-find-reference-number`}
                  className="hp-search-card__find-link"
                >
                  Find reference number?
                </Link>
              </p>
            </div>
            <div className="hp-search-card__field">
              <label className="hp-search-card__label" htmlFor="disco-btn">Distribution company</label>
              <DiscoSelect selectedId={selectedId} onChange={setSelectedId} />
            </div>
            {err && <p className="hp-search-card__error">{err}</p>}
            <button type="submit" className="hp-search-card__submit">Open bill</button>
            <p className="hp-search-card__note">
              Opens in a new tab. Leave the number blank to browse that company&apos;s page instead.
            </p>
          </form>
        </div>
      </div>
    </section>
  );
}

export function QuickPills() {
  return (
    <div className="hp-pills">
      <div className="hp-pills__inner">
        <div className="hp-pills__row">
          {QUICK_DISCOS.map(id => {
            const d = DISCOS.find(x => x.id === id);
            const seg = billCheckSegmentForDiscoId(id);
            if (!d || !seg) return null;
            return (
              <Link key={id} href={`/${seg}`} className="hp-pill">
                {/*
                  next/image, not a raw <img>. The source marks are 128x128 PNGs (~10 KB each)
                  and this slot renders them at 20px, so serving the original shipped ~112 KB of
                  logo across the 11 pills for ~11 KB of actual pixels. Lighthouse flagged 96 KiB
                  of waste here. The optimizer emits a 20/40px AVIF instead.
                */}
                <Image
                  src={discoLogoUrl(d.id)}
                  alt=""
                  aria-hidden="true"
                  width={20}
                  height={20}
                  className="hp-pill__logo"
                  loading="lazy"
                />
                {d.acronym} Bill
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
}

/* ── Custom DISCO Select Dropdown ── */
function DiscoSelect({ selectedId, onChange }: { selectedId: string; onChange: (id: string) => void }) {
  const [open, setOpen] = useState(false);
  const disco = DISCOS.find((d) => d.id === selectedId) ?? DISCOS[0];
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const close = (e: MouseEvent) => {
      const el = rootRef.current;
      const t = e.target;
      if (!el || !(t instanceof Node)) return;
      if (!el.contains(t)) setOpen(false);
    };
    document.addEventListener("click", close);
    return () => document.removeEventListener("click", close);
  }, [open]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    if (!open) return;
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <div className="disco-select" ref={rootRef}>
      <button
        type="button"
        id="disco-btn"
        className="disco-select__btn"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={open ? "disco-listbox" : undefined}
        onClick={(e) => {
          e.stopPropagation();
          setOpen((v) => !v);
        }}
      >
        <DiscoLogo id={disco.id} acronym={disco.acronym} />
        <span className="disco-select__label">
          {disco.acronym} — {disco.name}
        </span>
        <IconChevronDown size={17} className="disco-select__arrow" />
      </button>
      {open ? (
        <ul id="disco-listbox" className="disco-select__dropdown" role="listbox">
          {DISCOS.map((d) => (
            <li
              key={d.id}
              id={`disco-opt-${d.id}`}
              role="option"
              aria-selected={d.id === selectedId}
              className={`disco-select__option${d.id === selectedId ? " disco-select__option--selected" : ""}`}
              onClick={(e) => {
                e.stopPropagation();
                onChange(d.id);
                setOpen(false);
              }}
            >
              <DiscoLogo id={d.id} acronym={d.acronym} />
              <span className="disco-select__option-text">
                {d.acronym} — {d.name}
              </span>
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}

function DiscoLogo({ id, acronym }: { id: string; acronym: string }) {
  const [failed, setFailed] = useState(false);
  if (failed) {
    return (
      <span className="disco-select__badge" aria-label={acronym}>
        {acronym.slice(0, 2)}
      </span>
    );
  }
  return (
    <span className="disco-select__logo-wrap">
      <Image
        src={discoLogoUrl(id)}
        alt={`${acronym} logo`}
        width={28}
        height={28}
        className="disco-select__logo-img"
        onError={() => setFailed(true)}
      />
    </span>
  );
}
