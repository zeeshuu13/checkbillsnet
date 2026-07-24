/**
 * Run Next standalone server with correct working directory (use after build:hostinger).
 */
import { spawnSync } from "node:child_process";
import path from "node:path";
import process from "node:process";
import { fileURLToPath } from "node:url";

const standalone = path.join(
  path.dirname(fileURLToPath(import.meta.url)),
  "..",
  ".next",
  "standalone"
);
process.chdir(standalone);
process.env.HOSTNAME ??= "0.0.0.0";
process.env.PORT ??= "3000";
const r = spawnSync("node", ["server.js"], { stdio: "inherit", env: process.env });
process.exit(r.status ?? 1);
