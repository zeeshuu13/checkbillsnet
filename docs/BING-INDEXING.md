# Faster indexing on Bing

This repo submits its URLs to Bing through **IndexNow** (also used by Yandex, Seznam and Naver; Google ignores it).

## What is in the repo

| File | Purpose |
|---|---|
| `bing-indexnow.json` | The site's origin and IndexNow key. |
| `<key>.txt` in the public folder | Proves to Bing that we own the host. Must be live at `https://<site>/<key>.txt`. |
| `scripts/bing-indexnow.mjs` | Reads the live sitemap(s), sends new or changed URLs to `bing.com/indexnow` and `api.indexnow.org`. No dependencies. |
| `.github/workflows/bing-indexnow.yml` | Runs the script every day and on demand (Actions → Bing IndexNow → Run workflow, tick "all" for a full resubmit). |

## Commands

```bash
npm run bing:indexnow              # new/changed URLs (first run sends everything)
npm run bing:indexnow -- --all     # resubmit every URL
npm run bing:indexnow -- /new-page/ /other/   # specific pages
npm run bing:indexnow -- --dry-run # show the list only
```

Run it after each deploy. It stops with a clear message if the key file is not live yet.

## One-time steps in Bing Webmaster Tools (owner)

1. Go to https://www.bing.com/webmasters and choose **Import from Google Search Console**. This verifies the site and imports sitemaps in one step.
2. Under **Sitemaps**, make sure `https://<site>/sitemap.xml` is listed and shows "Success".
3. Under **IndexNow**, after the first run you should see the submitted URLs within a day.
4. Use **URL Inspection → Request indexing** for your most important pages (homepage, top service pages).
5. Check **Crawl control** is not throttled, and **Site Scan** for errors Bing sees that Google ignores (missing meta descriptions, long titles, missing `alt` and `h1`).
