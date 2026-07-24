import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "MEPCO Bill",
  description: "Redirect to distribution company bill check pages.",
  other: { publisher: "CheckBills.net" },
};

export default function BillLayout({ children }: { children: React.ReactNode }) {
  return children;
}
