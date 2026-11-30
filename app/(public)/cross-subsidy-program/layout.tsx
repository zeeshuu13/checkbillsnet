import type { ReactNode } from "react";
import { AppInstallPopup } from "@/components/home/AppInstallPopup";

/** Shows the Urdu app-install popup on the subsidy page and all its sub-pages. */
export default function CrossSubsidyLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <AppInstallPopup />
      {children}
    </>
  );
}
