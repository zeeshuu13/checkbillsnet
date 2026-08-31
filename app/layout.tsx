import type { Metadata, Viewport } from "next";
import Script from "next/script";
import { IBM_Plex_Sans, Space_Grotesk, Noto_Nastaliq_Urdu } from "next/font/google";
import { sitePublisherKeywords } from "@/lib/seo/siteKeywords";
import { buildAlternates } from "@/lib/seo/hreflang";
import "./globals.css";

/**
 * Typefaces are self-hosted at build time by `next/font` — the built site makes no runtime
 * request to any font CDN, so no third party sees a visitor's IP.
 */
const plex = IBM_Plex_Sans({
  subsets: ["latin"],
  weight: ["400", "600"],
  display: "optional",
  variable: "--font-body-face",
  preload: false,
  adjustFontFallback: true,
});

const grotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["500", "700"],
  display: "optional",
  variable: "--font-head-face",
  preload: true,
  adjustFontFallback: true,
});

/**
 * Nastaliq is loaded site-wide, not just under /ur, because the language switcher renders Urdu
 * labels on English pages too. Not preloaded — it is never the LCP element.
 */
const urduGlobal = Noto_Nastaliq_Urdu({
  subsets: ["arabic"],
  weight: ["400", "700"],
  display: "swap",
  variable: "--font-urdu",
  preload: false,
});

function defaultMetadataBase(): URL {
  const raw = process.env.NEXT_PUBLIC_SITE_URL?.trim().replace(/\/$/, "");
  if (raw) {
    try {
      return new URL(raw);
    } catch {
      /* fall through */
    }
  }
  return new URL("https://checkbills.net");
}

function getSiteUrl(): string {
  const raw = process.env.NEXT_PUBLIC_SITE_URL?.trim().replace(/\/$/, "");
  if (raw) {
    try {
      new URL(raw); // Validate URL
      return raw;
    } catch {
      /* fall through */
    }
  }
  return "https://checkbills.net";
}

const SHARE_BLURB =
  "Look up, download and print a duplicate electricity bill for MEPCO, LESCO, FESCO, IESCO, PESCO and every other Pakistani DISCO. No account, no fee — type the reference number and the bill opens.";

export const viewport: Viewport = {
  themeColor: "#B4530A",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export const metadata: Metadata = {
  metadataBase: defaultMetadataBase(),
  title: {
    default: "Electricity Bill Check Online Pakistan — Every DISCO | CheckBills.net",
    template: "%s | CheckBills.net",
  },
  alternates: buildAlternates({ englishPath: "" }),
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    title: "Electricity Bill Check Online Pakistan — Every DISCO",
    description: SHARE_BLURB,
    url: getSiteUrl(),
    siteName: "CheckBills.net",
    locale: "en_PK",
    type: "website",
    images: [
      {
        url: `${getSiteUrl()}/checkbills-net-logo.png`,
        width: 1200,
        height: 630,
        alt: "CheckBills.net",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Electricity Bill Check Online Pakistan — Every DISCO",
    description: SHARE_BLURB,
    images: [`${getSiteUrl()}/checkbills-net-logo.png`],
  },
  icons: {
    icon: "/favicon.png",
    apple: "/favicon.png",
  },
  appleWebApp: {
    capable: true,
    title: "CheckBills.net",
    statusBarStyle: "default",
  },
  applicationName: "CheckBills.net",
  description: SHARE_BLURB,
  ...sitePublisherKeywords,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${plex.variable} ${grotesk.variable} ${urduGlobal.variable}`}
      suppressHydrationWarning
    >
      <head>
        {/*
          Only one third-party origin is contacted at runtime: the PITC host that serves the actual
          bill. No analytics, advertising or tag-manager origins are involved, so this is the single
          preconnect worth spending a connection on.
        */}
        {/* dns-prefetch is enough — the connection is only opened when the user submits the form */}
        <link rel="dns-prefetch" href="https://bill.pitc.com.pk" />
      </head>
      <body suppressHydrationWarning>
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-4RFCWLKSFF"
          strategy="afterInteractive"
        />
        <Script id="ga4-init" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-4RFCWLKSFF');
          `}
        </Script>
        {children}
      </body>
    </html>
  );
}
