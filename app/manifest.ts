import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "CheckBills.net — Pakistan utility bills",
    short_name: "CheckBills",
    description:
      "Pull up a duplicate electricity bill for any Pakistani DISCO — MEPCO, LESCO, FESCO and the rest — plus SNGPL gas. Reference number in, bill out. No account, no charge.",
    start_url: "/",
    scope: "/",
    display: "standalone",
    orientation: "portrait-primary",
    background_color: "#FAF7F2",
    theme_color: "#B4530A",
    categories: ["utilities", "finance", "productivity"],
    icons: [
      { src: "/favicon.png", sizes: "512x512", type: "image/png", purpose: "any" },
      { src: "/checkbills-net-icon.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
  };
}
