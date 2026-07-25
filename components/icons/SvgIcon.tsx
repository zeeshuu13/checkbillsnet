/**
 * Inline SVG icon set.
 *
 * All icons are drawn on a 24×24 grid, stroked (not filled) at 1.75 units, with round caps and
 * joins, and inherit `currentColor`. That combination is what makes a mixed set look like one
 * family rather than clip art — so new icons must match it.
 *
 * They are inline SVG rather than an icon font or sprite sheet: no extra request, no FOIT, no
 * third-party host, and each one is tree-shaken away if unused.
 */

type IconProps = {
  size?: number;
  className?: string;
  /** Override the stroke weight where an icon sits unusually large or small. */
  strokeWidth?: number;
};

/** Shared wrapper so every icon gets identical geometry and a11y treatment. */
function Svg({
  size = 24,
  className,
  strokeWidth = 1.75,
  children,
}: IconProps & { children: React.ReactNode }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      {children}
    </svg>
  );
}

/* ── Core / status ──────────────────────────────────────────────────── */

export const IconCheck = (p: IconProps) => (
  <Svg {...p} strokeWidth={p.strokeWidth ?? 2.25}><path d="M20 6 9 17l-5-5" /></Svg>
);

export const IconCheckCircle = (p: IconProps) => (
  <Svg {...p}><circle cx="12" cy="12" r="9" /><path d="M8.5 12.2l2.4 2.4 4.6-4.9" /></Svg>
);

export const IconShield = (p: IconProps) => (
  <Svg {...p}><path d="M12 21.5s7.5-3.6 7.5-9.3V5.4L12 2.5 4.5 5.4v6.8c0 5.7 7.5 9.3 7.5 9.3z" /></Svg>
);

export const IconShieldOff = (p: IconProps) => (
  <Svg {...p}>
    <path d="M12 21.5s7.5-3.6 7.5-9.3V5.4L12 2.5 4.5 5.4v6.8c0 5.7 7.5 9.3 7.5 9.3z" />
    <path d="M4 3.5l16 17" />
  </Svg>
);

export const IconLock = (p: IconProps) => (
  <Svg {...p}><rect x="3.75" y="10.5" width="16.5" height="10.5" rx="2" /><path d="M7.75 10.5V7a4.25 4.25 0 0 1 8.5 0v3.5" /></Svg>
);

export const IconAlert = (p: IconProps) => (
  <Svg {...p}><circle cx="12" cy="12" r="9" /><path d="M12 7.5v5" /><path d="M12 16.2h.01" /></Svg>
);

export const IconInfo = (p: IconProps) => (
  <Svg {...p}><circle cx="12" cy="12" r="9" /><path d="M12 11v5.5" /><path d="M12 7.8h.01" /></Svg>
);

/* ── Documents & billing ────────────────────────────────────────────── */

export const IconDocument = (p: IconProps) => (
  <Svg {...p}>
    <path d="M13.5 2.75H6.75a2 2 0 0 0-2 2v14.5a2 2 0 0 0 2 2h10.5a2 2 0 0 0 2-2V8.5z" />
    <path d="M13.5 2.75V8.5h5.75" />
    <path d="M8.5 13.5h7" /><path d="M8.5 17h4.5" />
  </Svg>
);

export const IconReceipt = (p: IconProps) => (
  <Svg {...p}>
    <path d="M5 2.75h14v18.5l-2.3-1.6-2.35 1.6L12 19.65l-2.35 1.6-2.35-1.6L5 21.25z" />
    <path d="M8.75 8h6.5" /><path d="M8.75 12h6.5" />
  </Svg>
);

export const IconClipboard = (p: IconProps) => (
  <Svg {...p}>
    <path d="M15.5 4.25h2a2 2 0 0 1 2 2v13a2 2 0 0 1-2 2h-11a2 2 0 0 1-2-2v-13a2 2 0 0 1 2-2h2" />
    <rect x="8.5" y="2.5" width="7" height="3.75" rx="1.25" />
  </Svg>
);

export const IconDownload = (p: IconProps) => (
  <Svg {...p}><path d="M12 3.5v11" /><path d="M7.75 10.5 12 14.75l4.25-4.25" /><path d="M4.5 18.5h15" /></Svg>
);

export const IconPrinter = (p: IconProps) => (
  <Svg {...p}>
    <path d="M7 9V3.5h10V9" />
    <path d="M7 18H5a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2" />
    <rect x="7" y="14.5" width="10" height="6" rx="1" />
  </Svg>
);

export const IconSearch = (p: IconProps) => (
  <Svg {...p}><circle cx="10.75" cy="10.75" r="7" /><path d="M15.9 15.9 21 21" /></Svg>
);

/* ── Money & tariff ─────────────────────────────────────────────────── */

export const IconCoins = (p: IconProps) => (
  <Svg {...p}><ellipse cx="12" cy="6.25" rx="7.25" ry="3.25" /><path d="M4.75 6.25v11.5c0 1.8 3.25 3.25 7.25 3.25s7.25-1.45 7.25-3.25V6.25" /><path d="M4.75 12c0 1.8 3.25 3.25 7.25 3.25s7.25-1.45 7.25-3.25" /></Svg>
);

export const IconWallet = (p: IconProps) => (
  <Svg {...p}><path d="M3.5 7.5A2 2 0 0 1 5.5 5.5h11a2 2 0 0 1 2 2" /><rect x="3.5" y="7.5" width="17" height="11.5" rx="2" /><path d="M16.25 13.25h.01" /></Svg>
);

export const IconTrendDown = (p: IconProps) => (
  <Svg {...p}><path d="M3.5 7.5 10 14l3.5-3.5L20.5 17" /><path d="M20.5 12.5V17h-4.5" /></Svg>
);

export const IconChart = (p: IconProps) => (
  <Svg {...p}>
    <path d="M4 20.25V4" /><path d="M4 20.25h16" />
    <rect x="7" y="12.5" width="3" height="4.75" rx=".75" />
    <rect x="12" y="8.75" width="3" height="8.5" rx=".75" />
    <rect x="17" y="10.75" width="3" height="6.5" rx=".75" />
  </Svg>
);

export const IconGauge = (p: IconProps) => (
  <Svg {...p}><path d="M3.5 17a9 9 0 1 1 17 0" /><path d="M12 17l4-5" /><circle cx="12" cy="17" r="1.4" /></Svg>
);

/* ── Utilities & sector ─────────────────────────────────────────────── */

export const IconBolt = (p: IconProps) => (
  <Svg {...p}><path d="M13.25 2.5 4.5 13.75h6l-.75 7.75 9.25-11.5h-6z" /></Svg>
);

export const IconMeter = (p: IconProps) => (
  <Svg {...p}><rect x="3.5" y="3.5" width="17" height="17" rx="2.5" /><circle cx="12" cy="10.5" r="3.5" /><path d="M12 10.5 14 8.5" /><path d="M8 16.75h8" /></Svg>
);

export const IconFlame = (p: IconProps) => (
  <Svg {...p}><path d="M12 2.5s5.5 4.4 5.5 9.4a5.5 5.5 0 0 1-11 0c0-2 1-3.6 2-4.6 0 1.6.9 2.6 1.9 2.6 1.4 0 2-1.4 2-3.2 0-1.6-.4-3-.4-4.2z" /></Svg>
);

export const IconDroplet = (p: IconProps) => (
  <Svg {...p}><path d="M12 2.75s6.25 6.1 6.25 10.4a6.25 6.25 0 0 1-12.5 0c0-4.3 6.25-10.4 6.25-10.4z" /></Svg>
);

export const IconWifi = (p: IconProps) => (
  <Svg {...p}><path d="M2.5 9a15 15 0 0 1 19 0" /><path d="M5.75 12.5a10.25 10.25 0 0 1 12.5 0" /><path d="M9 16a5.25 5.25 0 0 1 6 0" /><path d="M12 19.5h.01" /></Svg>
);

export const IconSun = (p: IconProps) => (
  <Svg {...p}><circle cx="12" cy="12" r="4.25" /><path d="M12 2.5v2.25M12 19.25v2.25M4.22 4.22l1.6 1.6M18.18 18.18l1.6 1.6M2.5 12h2.25M19.25 12h2.25M4.22 19.78l1.6-1.6M18.18 5.82l1.6-1.6" /></Svg>
);

export const IconPlug = (p: IconProps) => (
  <Svg {...p}><path d="M9 2.75v5.5M15 2.75v5.5" /><path d="M5.75 8.25h12.5v3a6.25 6.25 0 0 1-12.5 0z" /><path d="M12 17.5v3.75" /></Svg>
);

/* ── Places & contact ───────────────────────────────────────────────── */

export const IconBuilding = (p: IconProps) => (
  <Svg {...p}>
    <rect x="4.25" y="2.75" width="15.5" height="18.5" rx="2" />
    <path d="M8.5 7h.01M15.5 7h.01M8.5 11h.01M15.5 11h.01" />
    <path d="M9.75 21.25v-4.5h4.5v4.5" />
  </Svg>
);

export const IconPin = (p: IconProps) => (
  <Svg {...p}><path d="M12 21.5s7-5.6 7-11a7 7 0 1 0-14 0c0 5.4 7 11 7 11z" /><circle cx="12" cy="10.5" r="2.75" /></Svg>
);

export const IconPhone = (p: IconProps) => (
  <Svg {...p}><path d="M21 16.5v2.75a2 2 0 0 1-2.2 2 19.5 19.5 0 0 1-8.5-3 19 19 0 0 1-5.85-5.85 19.5 19.5 0 0 1-3-8.55A2 2 0 0 1 3.45 1.6H6.2a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.8a2 2 0 0 1-.46 2.11L7.3 9.35a15.5 15.5 0 0 0 5.85 5.85l1.12-1.13a2 2 0 0 1 2.11-.45c.9.33 1.84.57 2.8.7a2 2 0 0 1 1.72 2z" /></Svg>
);

export const IconMail = (p: IconProps) => (
  <Svg {...p}><rect x="2.75" y="4.75" width="18.5" height="14.5" rx="2" /><path d="m3.5 6.5 8.5 6 8.5-6" /></Svg>
);

export const IconHeadset = (p: IconProps) => (
  <Svg {...p}><path d="M4 15v-3a8 8 0 1 1 16 0v3" /><path d="M20 16.5a2.5 2.5 0 0 1-2.5 2.5H16v-6h1.5A2.5 2.5 0 0 1 20 15.5z" /><path d="M4 16.5A2.5 2.5 0 0 0 6.5 19H8v-6H6.5A2.5 2.5 0 0 0 4 15.5z" /></Svg>
);

/* ── Objects & UI ───────────────────────────────────────────────────── */

export const IconSmartphone = (p: IconProps) => (
  <Svg {...p}><rect x="6" y="2.25" width="12" height="19.5" rx="2.5" /><path d="M10.75 18.5h2.5" /></Svg>
);

export const IconBook = (p: IconProps) => (
  <Svg {...p}><path d="M4 19.25A2.25 2.25 0 0 1 6.25 17H20" /><path d="M6.25 2.75H20v18.5H6.25A2.25 2.25 0 0 1 4 19V5a2.25 2.25 0 0 1 2.25-2.25z" /></Svg>
);

export const IconLightbulb = (p: IconProps) => (
  <Svg {...p}><path d="M9.5 18h5" /><path d="M10.25 21.25h3.5" /><path d="M15.1 14.25c.18-1 .68-1.8 1.45-2.6A5 5 0 1 0 7.45 8.5c0 1.3.5 2.35 1.45 3.15.77.8 1.27 1.6 1.45 2.6" /></Svg>
);

export const IconCalendar = (p: IconProps) => (
  <Svg {...p}><rect x="3.5" y="4.75" width="17" height="16.5" rx="2" /><path d="M8 2.75v4M16 2.75v4M3.5 9.75h17" /></Svg>
);

export const IconClock = (p: IconProps) => (
  <Svg {...p}><circle cx="12" cy="12" r="9" /><path d="M12 6.75V12l3.5 2" /></Svg>
);

export const IconUser = (p: IconProps) => (
  <Svg {...p}><circle cx="12" cy="8" r="3.75" /><path d="M4.75 20.5a7.25 7.25 0 0 1 14.5 0" /></Svg>
);

export const IconGlobe = (p: IconProps) => (
  <Svg {...p}><circle cx="12" cy="12" r="9" /><path d="M3.2 12h17.6" /><path d="M12 3a14 14 0 0 1 0 18 14 14 0 0 1 0-18z" /></Svg>
);

export const IconRefresh = (p: IconProps) => (
  <Svg {...p}><path d="M20.5 11.5a8.5 8.5 0 0 0-15-4.4" /><path d="M3.5 12.5a8.5 8.5 0 0 0 15 4.4" /><path d="M4.75 3v4.25H9" /><path d="M19.25 21v-4.25H15" /></Svg>
);

export const IconEye = (p: IconProps) => (
  <Svg {...p}><path d="M2.25 12S5.75 5.5 12 5.5 21.75 12 21.75 12 18.25 18.5 12 18.5 2.25 12 2.25 12z" /><circle cx="12" cy="12" r="3" /></Svg>
);

/* ── Navigation & chrome ────────────────────────────────────────────── */

export const IconBell = (p: IconProps) => (
  <Svg {...p}><path d="M18 9.25a6 6 0 1 0-12 0c0 5.25-2.25 6.75-2.25 6.75h16.5S18 14.5 18 9.25" /><path d="M13.7 19.5a2 2 0 0 1-3.4 0" /></Svg>
);

export const IconBellOff = (p: IconProps) => (
  <Svg {...p}>
    <path d="M8.6 4.6A6 6 0 0 1 18 9.25c0 2.05.34 3.5.78 4.53" />
    <path d="M6.1 6.9A6 6 0 0 0 6 9.25c0 5.25-2.25 6.75-2.25 6.75h13.1" />
    <path d="M13.7 19.5a2 2 0 0 1-3.4 0" /><path d="M3.5 3l17 18" />
  </Svg>
);

export const IconMenu = (p: IconProps) => (
  <Svg {...p} strokeWidth={p.strokeWidth ?? 2}><path d="M3.75 7h16.5M3.75 12h16.5M3.75 17h16.5" /></Svg>
);

export const IconClose = (p: IconProps) => (
  <Svg {...p} strokeWidth={p.strokeWidth ?? 2}><path d="M6 6l12 12M18 6L6 18" /></Svg>
);

export const IconChevronDown = (p: IconProps) => (
  <Svg {...p} strokeWidth={p.strokeWidth ?? 2}><path d="m6 9.5 6 6 6-6" /></Svg>
);

export const IconChevronRight = (p: IconProps) => (
  <Svg {...p} strokeWidth={p.strokeWidth ?? 2}><path d="m9.5 6 6 6-6 6" /></Svg>
);

export const IconArrowRight = (p: IconProps) => (
  <Svg {...p} strokeWidth={p.strokeWidth ?? 2}><path d="M4.5 12h15" /><path d="m13.5 6 6 6-6 6" /></Svg>
);

export const IconExternal = (p: IconProps) => (
  <Svg {...p}><path d="M14 3.5h6.5V10" /><path d="M20.5 3.5 11 13" /><path d="M18.5 14.5v4.75a2 2 0 0 1-2 2H5.25a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2H10" /></Svg>
);

/* ── Legacy name map ────────────────────────────────────────────────── */

/** Keyed lookup for content modules that carry an icon name as data. */
export const ICON_MAP: Record<string, (props: IconProps) => React.JSX.Element> = {
  alert: IconAlert,
  bolt: IconBolt,
  book: IconBook,
  building: IconBuilding,
  calendar: IconCalendar,
  chart: IconChart,
  check: IconCheck,
  "check-circle": IconCheckCircle,
  clipboard: IconClipboard,
  clock: IconClock,
  coins: IconCoins,
  document: IconDocument,
  download: IconDownload,
  droplet: IconDroplet,
  eye: IconEye,
  flame: IconFlame,
  gauge: IconGauge,
  globe: IconGlobe,
  headset: IconHeadset,
  info: IconInfo,
  lightbulb: IconLightbulb,
  lock: IconLock,
  mail: IconMail,
  meter: IconMeter,
  phone: IconPhone,
  pin: IconPin,
  plug: IconPlug,
  printer: IconPrinter,
  receipt: IconReceipt,
  refresh: IconRefresh,
  search: IconSearch,
  shield: IconShield,
  "shield-off": IconShieldOff,
  smartphone: IconSmartphone,
  sun: IconSun,
  "trend-down": IconTrendDown,
  user: IconUser,
  wallet: IconWallet,
  wifi: IconWifi,
};
