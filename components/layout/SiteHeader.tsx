"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { DiscoNavLogo } from "@/components/layout/DiscoNavLogo";
import {
  IconBolt,
  IconChevronDown,
  IconClose,
  IconDroplet,
  IconFlame,
  IconMenu,
  IconWifi,
} from "@/components/icons/SvgIcon";
import { DISCOS } from "@/lib/data/discos";
import { billCheckLandingPath } from "@/lib/seo/billCheck";

/**
 * Topical hubs surfaced in the primary nav so visitors (not just Googlebot) can discover tariff,
 * payment, complaints, offices, connection, and gas sections. Keep this list tight — heavier
 * directories (per-DISCO complaint / office pages) are reached via the hub once on the page.
 */
const SERVICE_LINKS: ReadonlyArray<{ href: string; label: string; hint?: string }> = [
  { href: "/cross-subsidy-program", label: "Cross Subsidy Program", hint: "Check eligibility for protected tariff on css.pitc.com.pk" },
  { href: "/tariff", label: "Tariff & slabs", hint: "Protected/unprotected, FPA, TV fee, GST" },
  { href: "/pay", label: "Ways to pay", hint: "JazzCash, Easypaisa, 1Link, ATM" },
  { href: "/complaints", label: "Complaints & helplines", hint: "DISCO helplines, PMDU, NEPRA" },
  { href: "/offices", label: "DISCO offices", hint: "Head, circle & regional offices" },
  { href: "/enc-services", label: "New connection (ENC)", hint: "Apply, track, change application" },
];
const GAS_LINKS: ReadonlyArray<{ href: string; label: string }> = [
  { href: "/gas-bill-online", label: "Gas bill online" },
  { href: "/sngpl-bill-check", label: "SNGPL bill check" },
  { href: "/tools/gas-bill-calculator", label: "Gas bill calculator" },
];
const WATER_LINKS: ReadonlyArray<{ href: string; label: string }> = [
  { href: "/water-bill-check", label: "Water bill check" },
  { href: "/water-bill-check/wasa-lahore", label: "WASA Lahore" },
  { href: "/water-bill-check/wasa-faisalabad", label: "WASA Faisalabad" },
  { href: "/water-bill-check/wasa-rawalpindi", label: "WASA Rawalpindi" },
  { href: "/water-bill-check/kwsb-karachi", label: "KWSB Karachi" },
];
const INTERNET_LINKS: ReadonlyArray<{ href: string; label: string }> = [
  { href: "/internet-bill-check", label: "Internet bill check" },
  { href: "/internet-bill-check/ptcl", label: "PTCL bill check" },
  { href: "/internet-bill-check/nayatel", label: "Nayatel bill check" },
  { href: "/internet-bill-check/stormfiber", label: "StormFiber bill check" },
  { href: "/internet-bill-check/transworld", label: "Transworld bill check" },
];

type MegaLink = { href: string; label: string; hint?: string };

/** Column layout for the Services mega-panel — one utility per column. */
const MEGA_COLUMNS: ReadonlyArray<{
  title: string;
  Icon: (p: { size?: number }) => React.JSX.Element;
  links: ReadonlyArray<MegaLink>;
}> = [
  { title: "Electricity", Icon: IconBolt, links: SERVICE_LINKS },
  { title: "Gas", Icon: IconFlame, links: GAS_LINKS },
  { title: "Water", Icon: IconDroplet, links: WATER_LINKS },
  { title: "Internet", Icon: IconWifi, links: INTERNET_LINKS },
];

export function SiteHeader() {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [billMenuOpen, setBillMenuOpen] = useState(false);
  const [servicesMenuOpen, setServicesMenuOpen] = useState(false);
  const billWrapRef = useRef<HTMLDivElement>(null);
  const servicesWrapRef = useRef<HTMLDivElement>(null);

  const closeDrawer = () => setDrawerOpen(false);

  useEffect(() => {
    if (!billMenuOpen) return;
    const onDoc = (e: MouseEvent) => {
      const el = billWrapRef.current;
      const t = e.target;
      if (!el || !(t instanceof Node) || el.contains(t)) return;
      setBillMenuOpen(false);
    };
    document.addEventListener("click", onDoc);
    return () => document.removeEventListener("click", onDoc);
  }, [billMenuOpen]);

  useEffect(() => {
    if (!servicesMenuOpen) return;
    const onDoc = (e: MouseEvent) => {
      const el = servicesWrapRef.current;
      const t = e.target;
      if (!el || !(t instanceof Node) || el.contains(t)) return;
      setServicesMenuOpen(false);
    };
    document.addEventListener("click", onDoc);
    return () => document.removeEventListener("click", onDoc);
  }, [servicesMenuOpen]);

  return (
    <header className="site-header no-print">
      {/*
        Utility strip. Carries the one-line positioning statement and the language toggle so the
        main bar is left to brand + navigation only. Hidden below 900px, where the drawer and the
        inline اردو button cover the same ground.
      */}
      <div className="site-header__strip">
        <div className="site-header__strip-inner">
          <p className="site-header__strip-note">
            Duplicate bills straight from the official PITC path — 11 DISCOs, gas, water, internet
          </p>
          <Link href="/ur" className="site-header__strip-lang" hrefLang="ur">
            اردو میں دیکھیں
          </Link>
        </div>
      </div>

      <div className="site-header__inner">
        {/*
          The wordmark is live text rather than a logo image: it stays crisp at any DPR, needs no
          image request on first paint, and lets the .net suffix carry the accent colour.
        */}
        <Link href="/" className="site-header__brand" onClick={closeDrawer}>
          <Image
            src="/checkbills-net-mark.svg"
            alt=""
            aria-hidden="true"
            width={36}
            height={36}
            className="site-header__mark"
            priority
          />
          <span className="site-header__wordmark">
            checkbills<span className="site-header__wordmark-tld">.net</span>
          </span>
        </Link>

        {/* Mobile/tablet (<1280px): language toggle beside the hamburger */}
        <div className="site-header__mobile-actions">
          <Link
            href="/ur"
            className="site-header__lang-mobile"
            aria-label="View this site in Urdu"
            onClick={closeDrawer}
          >
            اردو
          </Link>
          <button
            type="button"
            className="site-header__menu-btn"
            aria-expanded={drawerOpen}
            aria-controls="site-nav-mobile"
            onClick={() => setDrawerOpen((o) => !o)}
          >
            <span className="visually-hidden">{drawerOpen ? "Close menu" : "Open menu"}</span>
            {drawerOpen ? <IconClose size={20} /> : <IconMenu size={20} />}
          </button>
        </div>

        <nav className="site-header__nav site-header__nav--desktop" aria-label="Primary">
          <Link href="/" className="site-header__nav-link">
            Home
          </Link>
          <div className="site-header__dropdown" ref={billWrapRef}>
            <button
              type="button"
              className="site-header__nav-link site-header__dropdown-btn"
              aria-expanded={billMenuOpen}
              aria-haspopup="true"
              aria-controls="bill-check-menu"
              id="bill-check-trigger"
              onClick={(e) => {
                e.stopPropagation();
                setBillMenuOpen((v) => !v);
              }}
            >
              Bill check
              <IconChevronDown size={15} className="site-header__dropdown-caret" />
            </button>
            <div
              id="bill-check-menu"
              role="menu"
              aria-labelledby="bill-check-trigger"
              className="site-header__dropdown-panel"
              hidden={!billMenuOpen}
              aria-hidden={!billMenuOpen}
            >
              <Link
                href="/#bill-search"
                className="site-header__dropdown-link site-header__dropdown-link--accent"
                role="menuitem"
                onClick={() => setBillMenuOpen(false)}
              >
                Home bill checker
              </Link>
              {DISCOS.map((d) => (
                <Link
                  key={d.id}
                  href={billCheckLandingPath(d.id)}
                  className="site-header__dropdown-link"
                  role="menuitem"
                  onClick={() => setBillMenuOpen(false)}
                >
                  {d.acronym} bill check
                </Link>
              ))}
              <Link
                href="/#companies"
                className="site-header__dropdown-link"
                role="menuitem"
                onClick={() => setBillMenuOpen(false)}
              >
                All DISCOs on home
              </Link>
            </div>
          </div>
          <div className="site-header__dropdown site-header__dropdown--mega" ref={servicesWrapRef}>
            <button
              type="button"
              className="site-header__nav-link site-header__dropdown-btn"
              aria-expanded={servicesMenuOpen}
              aria-haspopup="true"
              aria-controls="services-menu"
              id="services-trigger"
              onClick={(e) => {
                e.stopPropagation();
                setServicesMenuOpen((v) => !v);
              }}
            >
              Services
              <IconChevronDown size={15} className="site-header__dropdown-caret" />
            </button>
            {/*
              Mega-panel rather than a single scrolling list: four utilities in four labelled
              columns, so the electricity services never push gas/water/internet below the fold.
            */}
            <div
              id="services-menu"
              role="menu"
              aria-labelledby="services-trigger"
              className="site-header__mega"
              hidden={!servicesMenuOpen}
              aria-hidden={!servicesMenuOpen}
            >
              <div className="site-header__mega-grid">
                {MEGA_COLUMNS.map(({ title, Icon, links }) => (
                  <div key={title} className="site-header__mega-col">
                    <p className="site-header__mega-head">
                      <span className="site-header__mega-head-icon" aria-hidden>
                        <Icon size={15} />
                      </span>
                      {title}
                    </p>
                    <ul className="site-header__mega-list">
                      {links.map((l) => (
                        <li key={l.href}>
                          <Link
                            href={l.href}
                            className="site-header__mega-link"
                            role="menuitem"
                            onClick={() => setServicesMenuOpen(false)}
                          >
                            <span className="site-header__mega-link-label">{l.label}</span>
                            {l.hint ? (
                              <span className="site-header__mega-link-hint">{l.hint}</span>
                            ) : null}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </div>
          <Link href="/resources" className="site-header__nav-link">
            Resources
          </Link>
          <Link href="/help/electricity-problems-solutions" className="site-header__nav-link">
            Help
          </Link>
          <Link href="/about" className="site-header__nav-link">
            About
          </Link>
          <Link href="/contact" className="site-header__nav-link">
            Contact
          </Link>
          <Link
            href="/cross-subsidy-program"
            className="site-header__cta"
            aria-label="Apply for the Cross Subsidy Program"
          >
            <IconBolt size={16} /> Apply Cross Subsidy
          </Link>
        </nav>
      </div>

      <div
        id="site-nav-mobile"
        className={`site-header__drawer${drawerOpen ? " site-header__drawer--open" : ""}`}
        aria-hidden={!drawerOpen}
      >
        <nav className="site-header__drawer-nav" aria-label="Mobile primary">
          <Link
            href="/cross-subsidy-program"
            className="site-header__drawer-cta"
            onClick={closeDrawer}
            aria-label="Apply for the Cross Subsidy Program"
          >
            <IconBolt size={16} /> Apply Cross Subsidy Program
          </Link>
          <Link href="/" className="site-header__drawer-link" onClick={closeDrawer}>
            Home
          </Link>
          <p className="site-header__drawer-heading">Bill check — choose company</p>
          <Link
            href="/#bill-search"
            className="site-header__drawer-link site-header__drawer-link--accent"
            onClick={closeDrawer}
          >
            Home bill checker
          </Link>
          {DISCOS.map((d) => (
            <Link
              key={d.id}
              href={billCheckLandingPath(d.id)}
              className="site-header__drawer-link site-header__drawer-link--disco"
              onClick={closeDrawer}
              aria-label={`${d.name} — bill check`}
            >
              <DiscoNavLogo id={d.id} acronym={d.acronym} />
              <span className="site-header__drawer-disco-text">
                <span className="site-header__disco-acronym">{d.acronym}</span>
                <span className="site-header__disco-name">{d.name}</span>
              </span>
            </Link>
          ))}
          <Link href="/#companies" className="site-header__drawer-link" onClick={closeDrawer}>
            All DISCOs on home
          </Link>
          <hr className="site-header__drawer-rule" />
          <p className="site-header__drawer-heading">Services &amp; guides</p>
          {SERVICE_LINKS.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="site-header__drawer-link"
              onClick={closeDrawer}
            >
              {l.label}
            </Link>
          ))}
          <p className="site-header__drawer-heading">Gas bills</p>
          {GAS_LINKS.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="site-header__drawer-link"
              onClick={closeDrawer}
            >
              {l.label}
            </Link>
          ))}
          <p className="site-header__drawer-heading">Water bills</p>
          {WATER_LINKS.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="site-header__drawer-link"
              onClick={closeDrawer}
            >
              {l.label}
            </Link>
          ))}
          <p className="site-header__drawer-heading">Internet bills</p>
          {INTERNET_LINKS.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="site-header__drawer-link"
              onClick={closeDrawer}
            >
              {l.label}
            </Link>
          ))}
          <hr className="site-header__drawer-rule" />
          <Link href="/resources" className="site-header__drawer-link" onClick={closeDrawer}>
            Resources
          </Link>
          <Link href="/help/electricity-problems-solutions" className="site-header__drawer-link" onClick={closeDrawer}>
            Problems &amp; solutions
          </Link>
          <Link href="/about" className="site-header__drawer-link" onClick={closeDrawer}>
            About
          </Link>
          <Link href="/contact" className="site-header__drawer-link" onClick={closeDrawer}>
            Contact
          </Link>
        </nav>
      </div>
    </header>
  );
}
