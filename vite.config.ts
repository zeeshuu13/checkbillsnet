import { defineConfig } from "vite";
import vinext from "vinext";
import { cloudflare } from "@cloudflare/vite-plugin";
import { responseStoreAdapter } from "@vinext/cloudflare/cache/response-store-adapter";
import { imagesOptimizer } from "@vinext/cloudflare/images/images-optimizer";
import nextConfig from "./next.config";

export default defineConfig({
  plugins: [
    vinext({
      // Keep the existing standalone output for the VPS build, but don't ask the
      // Cloudflare Worker build to emit a Node standalone bundle.
      nextConfig: { ...nextConfig, output: undefined },
      cache: responseStoreAdapter({ mode: "self-contained" }),
      images: { optimizer: imagesOptimizer() },
    }),
    cloudflare({
      viteEnvironment: {
        name: "rsc",
        childEnvironments: ["ssr"],
      },
    }),
  ],
});
