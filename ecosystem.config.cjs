/**
 * PM2 process file for the checkbills.net VPS (or any Linux server).
 * 1. npm ci && npm run build:vps
 * 2. Edit `cwd` below to your absolute project path if PM2 is started from elsewhere.
 * 3. pm2 start ecosystem.config.cjs && pm2 save && pm2 startup
 *
 * PORT is 3060, not 3000 — this app is intended to run on its own host, but the distinct port
 * keeps things unambiguous if it ever shares a box with another Next app.
 */
const path = require("path");

const root = __dirname;
const standaloneDir = path.join(root, ".next", "standalone");

module.exports = {
  apps: [
    {
      name: "checkbills-net",
      cwd: standaloneDir,
      script: "server.js",
      instances: 1,
      exec_mode: "fork",
      env: {
        NODE_ENV: "production",
        PORT: "3060",
        HOSTNAME: "0.0.0.0",
      },
    },
  ],
};
