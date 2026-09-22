# Deploying checkbills.net

Next.js 16 (App Router, Turbopack). 425 pages, mostly statically generated. The only runtime
dependency outside this origin is the PITC bill host.

## Local

```bash
npm install
npm run dev
```

Dev runs on **port 3060** — deliberately different from the checkbills.pk project on 3000, so both
can run side by side without colliding.

## Production build

```bash
npm ci
npm run build:vps
```

`build:vps` runs `next build` and then `scripts/prepare-standalone.mjs`, which copies `sharp` and
`@img/*` into `.next/standalone/node_modules`. Next's file tracing creates those folders but often
omits the platform-specific native binary; without the copy step, `next/image` silently stops
optimising in production. Build on the target platform (a Linux VPS build picks up
`@img/sharp-linux-x64`).

Start under PM2:

```bash
pm2 start ecosystem.config.cjs && pm2 save
```

Serves on **port 3060**. Point Nginx/Caddy at it and terminate TLS in front.

## Required environment

Create `.env.production` on the server:

```
NODE_ENV=production
NEXT_PUBLIC_SITE_URL=https://checkbills.net
```

`NEXT_PUBLIC_SITE_URL` must match the origin users actually type, including any temporary domain
used before DNS cuts over. Canonical URLs, hreflang alternates, the sitemap and every JSON-LD `@id`
are derived from it — a mismatch produces canonicals pointing at a host that does not serve the page.

There is no advertising or site-verification variable. GA4 (`G-4RFCWLKSFF`) is wired directly into
`app/layout.tsx` and is a property dedicated to checkbills.net — see below for why it must stay
that way.

## Keeping this site separate from checkbills.pk

The two sites target the same keywords with the same URL structure. Several things were done here
specifically so they do not read as one operation, and they are easy to undo by accident:

- **No shared analytics or ad identifiers.** GA4 property `G-4RFCWLKSFF` is dedicated to
  checkbills.net — do not reuse it on checkbills.pk or point it at the same GA account as that
  site. `public/ads.txt` lists AdSense publisher IDs `pub-4951850400566136` and
  `pub-7875200633424007` — both confirmed dedicated to checkbills.net; never add a publisher ID
  used on checkbills.pk or any other site. No Tag Manager container. A shared measurement ID or
  publisher ID is the single most direct link between two domains.
- **No shared verification files.** `google*.html`, `BingSiteAuth.xml` and the IndexNow key from
  the .pk project were deliberately not copied. Generate fresh ones for this domain.
- **No shared images.** Every illustration is generated locally by `scripts/make-art.mjs`, and
  the company marks by `scripts/make-disco-marks.mjs`. The stock photographs and Unsplash URLs
  used by the .pk site were removed — byte-identical files, or the same Unsplash photo IDs, are
  trivially matchable across domains. The DISCO logos are no longer hotlinked from
  `bill.pitc.com.pk` either: that request fired on every page with a company logo, leaked every
  visitor to a third-party server, and was a behaviour shared with the .pk site.
- **No interlinking.** Do not link the two sites to each other, and do not add one to the other's
  sitemap.
- **Separate hosting.** Same-IP hosting is weak evidence on its own but it compounds with
  everything else. Different provider, or at least a different IP and a different registrar
  account, is worth the small cost.
- **Separate Search Console / Bing accounts.** Verifying both properties under one account links
  them directly and permanently.

What was *not* done, and should not be: serving different HTML to crawlers than to users. Cloaking
is detectable, it is a manual-action category rather than an algorithmic one, and the recovery path
is far worse than the problem it claims to solve.

The remaining exposure is content. Rewriting copy is what actually prevents duplicate-content
filtering — see `CONTENT-REWRITE-STATUS.md` for what has been done and what is still outstanding.

## Post-deploy checklist

- [ ] `NEXT_PUBLIC_SITE_URL` set, and `curl -sI https://checkbills.net` returns 200
- [ ] `/sitemap.xml` returns 200 with `application/xml` and lists checkbills.net URLs
- [ ] `/robots.txt` points at `https://checkbills.net/sitemap.xml`
- [ ] View source on the home page: `googletagmanager` loads `G-4RFCWLKSFF` only — no
      `googlesyndication`, `adsbygoogle`, or any other site's measurement ID
- [ ] A bill lookup completes end to end against a real reference number
- [ ] Fresh Search Console + Bing verification, under an account not shared with checkbills.pk
- [ ] `/manifest.webmanifest` and the favicon resolve

## Notifications

The site can show two kinds of browser notification, both decided on the device:

- a billing reminder roughly a month after the visitor's last lookup, and
- a note when `SITE_BUILD_ID` in `lib/siteBuild.ts` changes.

Bump `SITE_BUILD_ID` and rewrite `SITE_UPDATE_NOTE` only when a release contains something a user
would want to hear about. Notifying people about a CSS tweak is how you train them to turn
notifications off.

**What is deliberately not built:** push to a closed device. That needs a VAPID key pair, a
server storing each `pushManager.subscribe()` endpoint, and a job polling PITC per stored
reference number — i.e. a standing database of visitors' utility accounts, which is exactly what
`/privacy` promises does not exist. The service worker already handles `push` and
`notificationclick`, so the client half is ready if that trade is ever accepted. Making it live
means updating the privacy policy in the same change.

## Regenerating brand assets

```bash
node scripts/make-brand-assets.mjs   # favicon, app icon, 1200x630 share card
node scripts/make-art.mjs            # the 22 SVG illustration plates in public/art/
node scripts/make-disco-marks.mjs    # the 11 company marks in public/disco/
```

Both are deterministic — re-running produces identical files.
