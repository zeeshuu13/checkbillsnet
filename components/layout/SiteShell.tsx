import type { ReactNode } from "react";
import { PwaRegister } from "@/components/pwa/PwaRegister";
import { SiteFooter } from "./SiteFooter";
import { SiteHeader } from "./SiteHeader";
import { AdSenseSlot } from "@/components/ads/AdSenseSlot";

export function SiteShell({ children }: { children: ReactNode }) {
  return (
    <div className="site-root">
      <PwaRegister />
      {/*
        WCAG 2.4.1 (Bypass Blocks). The header carries a disclaimer strip, a wordmark, a
        language toggle and two nav menus before the first piece of page content, so a
        keyboard or screen-reader user previously had to walk all of it on every route.
      */}
      <a href="#main" className="skip-link">
        Skip to main content
      </a>
      <SiteHeader />
      <AdSenseSlot slot="4650085542" format="banner" />
      <main className="site-main" id="main" tabIndex={-1}>
        {children}
      </main>
      <AdSenseSlot slot="5949231484" format="multiplex" />
      <SiteFooter />
    </div>
  );
}
