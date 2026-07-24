import type { ReactNode } from "react";
import { PwaRegister } from "@/components/pwa/PwaRegister";
import { SiteFooter } from "./SiteFooter";
import { SiteHeader } from "./SiteHeader";

export function SiteShell({ children }: { children: ReactNode }) {
  return (
    <div className="site-root">
      <PwaRegister />
      <SiteHeader />
      <main className="site-main">{children}</main>
      <SiteFooter />
    </div>
  );
}
