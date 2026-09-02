"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { DiscoNavLogo } from "@/components/layout/DiscoNavLogo";
import {
  IconBolt,
  IconInfo,
  IconSearch,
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
  { href: "/bill-decoder", label: "Bill decoder", hint: "Every field on your bill, explained one by one" },
  { href: "/cross-subsidy-program", label: "Protected tariff scheme", hint: "Whether your household qualifies, and how to enrol" },
  { href: "/tariff", label: "Rates & slab bands", hint: "What a unit costs, and every levy on top of it" },
  { href: "/pay", label: "Paying the bill", hint: "Wallets, bank apps, ATMs and counters" },
  { href: "/complaints", label: "Raising a complaint", hint: "Company helplines, then PMDU and NEPRA" },
  { href: "/offices", label: "Office directory", hint: "Head, circle and subdivision offices" },
  { href: "/enc-services", label: "Getting connected", hint: "Apply, track progress, amend an application" },
];
const GAS_LINKS: ReadonlyArray<{ href: string; label: string }> = [
  { href: "/gas-bill-online", label: "Gas bill lookup" },
  { href: "/sngpl-bill-check", label: "Sui Northern (SNGPL)" },
  { href: "/tools/gas-bill-calculator", label: "Estimate a gas bill" },
];
const WATER_LINKS: ReadonlyArray<{ href: string; label: string }> = [
  { href: "/water-bill-check", label: "Water bill lookup" },
  { href: "/water-bill-check/wasa-lahore", label: "WASA Lahore" },
  { href: "/water-bill-check/wasa-faisalabad", label: "WASA Faisalabad" },
  { href: "/water-bill-check/wasa-rawalpindi", label: "WASA Rawalpindi" },
  { href: "/water-bill-check/kwsb-karachi", label: "KWSB Karachi" },
];
const INTERNET_LINKS: ReadonlyArray<{ href: string; label: string }> = [
  { href: "/internet-bill-check", label: "Broadband bill lookup" },
  { href: "/internet-bill-check/ptcl", label: "PTCL" },
  { href: "/internet-bill-check/nayatel", label: "Nayatel" },
  { href: "/internet-bill-check/stormfiber", label: "StormFiber" },
  { href: "/internet-bill-check/transworld", label: "Transworld" },
];

type MegaLink = { href: string; label: string; hint?: string };

/** Column layout for the Services mega-panel — one utility per column. */
const MEGA_COLUMNS: ReadonlyArray<{
  title: string;
  Icon: (p: { size?: number }) => React.JSX.Element;
  links: ReadonlyArray<MegaLink>;
}> = [
  { title: "Power", Icon: IconBolt, links: SERVICE_LINKS },
  { title: "Gas", Icon: IconFlame, links: GAS_LINKS },
  { title: "Water", Icon: IconDroplet, links: WATER_LINKS },
  { title: "Broadband", Icon: IconWifi, links: INTERNET_LINKS },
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
          <div
            className="site-header__ticker"
            role="region"
            aria-label="Independent service. CheckBills.net is not affiliated with, endorsed by or operated by WAPDA, NEPRA, PITC, any distribution company or the Government of Pakistan."
          >
            <div className="site-header__ticker-track" aria-hidden="true">
              <span className="site-header__ticker-item">
                <IconInfo size={12} />
                <strong>Independent service.</strong>&nbsp;CheckBills.net is not affiliated with, endorsed by or operated by WAPDA, NEPRA, PITC, any distribution company or the Government of Pakistan.
              </span>
              <span className="site-header__ticker-item">
                <IconInfo size={12} />
                <strong>Independent service.</strong>&nbsp;CheckBills.net is not affiliated with, endorsed by or operated by WAPDA, NEPRA, PITC, any distribution company or the Government of Pakistan.
              </span>
            </div>
          </div>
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
            width={38}
            height={38}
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
              Bill lookup
              <IconChevronDown size={15} className="site-header__dropdown-caret" />
            </button>
            {/* Company list carries its mark and full legal name — an acronym alone is not
                enough to pick from eleven near-identical names under pressure. */}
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
                <IconSearch size={15} /> Quick lookup
              </Link>
              {DISCOS.map((d) => (
                <Link
                  key={d.id}
                  href={billCheckLandingPath(d.id)}
                  className="site-header__dropdown-link site-header__dropdown-link--disco"
                  role="menuitem"
                  onClick={() => setBillMenuOpen(false)}
                >
                  <DiscoNavLogo id={d.id} acronym={d.acronym} />
                  <span className="site-header__dropdown-link-text">
                    <span className="site-header__disco-acronym">{d.acronym}</span>
                    <span className="site-header__disco-name">{d.name}</span>
                  </span>
                </Link>
              ))}
              <Link
                href="/#companies"
                className="site-header__dropdown-link"
                role="menuitem"
                onClick={() => setBillMenuOpen(false)}
              >
                Compare every company
              </Link>
              <Link
                href="/discos"
                className="site-header__dropdown-link"
                role="menuitem"
                onClick={() => setBillMenuOpen(false)}
              >
                Full DISCO directory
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
              Utilities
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
            Explained
          </Link>
          <Link href="/reference-desk" className="site-header__nav-link">
            Reference desk
          </Link>
          <Link href="/help/electricity-problems-solutions" className="site-header__nav-link">
            Troubleshooting
          </Link>
          <Link href="/about" className="site-header__nav-link">
            Who runs this
          </Link>
          <Link href="/contact" className="site-header__nav-link">
            Get in touch
          </Link>
          <Link
            href="/#bill-search"
            className="site-header__cta"
            aria-label="Jump to the bill lookup form"
          >
            <IconSearch size={16} /> Open a bill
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
            href="/#bill-search"
            className="site-header__drawer-cta"
            onClick={closeDrawer}
            aria-label="Jump to the bill lookup form"
          >
            <IconSearch size={16} /> Open a bill
          </Link>
          <p className="site-header__drawer-heading">Pick your power company</p>
          <Link
            href="/#bill-search"
            className="site-header__drawer-link site-header__drawer-link--accent"
            onClick={closeDrawer}
          >
            Quick lookup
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
            Compare every company
          </Link>
          <Link href="/discos" className="site-header__drawer-link" onClick={closeDrawer}>
            Full DISCO directory
          </Link>
          <hr className="site-header__drawer-rule" />
          <p className="site-header__drawer-heading">Power services</p>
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
          <p className="site-header__drawer-heading">Gas</p>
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
          <p className="site-header__drawer-heading">Water</p>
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
          <p className="site-header__drawer-heading">Broadband</p>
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
            Explained
          </Link>
          <Link href="/reference-desk" className="site-header__drawer-link" onClick={closeDrawer}>
            Reference desk
          </Link>
          <Link href="/help/electricity-problems-solutions" className="site-header__drawer-link" onClick={closeDrawer}>
            Troubleshooting
          </Link>
          <Link href="/about" className="site-header__drawer-link" onClick={closeDrawer}>
            Who runs this
          </Link>
          <Link href="/contact" className="site-header__drawer-link" onClick={closeDrawer}>
            Get in touch
          </Link>
        </nav>
      </div>
    </header>
  );
}
