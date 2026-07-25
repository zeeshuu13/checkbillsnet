# Content rewrite status

This project is a re-implementation of checkbills.pk: identical URLs, identical keyword targets,
new design, new brand assets, no Google integrations. The design and code differentiation is
complete. **The copy rewrite is partial** — this file tracks exactly where it stands, because
unrewritten copy is the main remaining reason a search engine would treat the two sites as one.

Why it matters: URLs and keyword targets are intentionally the same, so text is the only signal
left doing the work. A page that still carries checkbills.pk's sentences verbatim is a genuine
duplicate regardless of how different the CSS is.

## Done

| File | Reach |
|---|---|
| `lib/content/siteWideFaq.ts` | FAQ block + FAQPage JSON-LD on most static pages |
| `lib/content/homeFaq.ts` | Home page FAQ + JSON-LD |
| `lib/content/discoPageFaq.ts` | 23 FAQs × 11 DISCO landing pages |
| `components/home/HomePage.tsx` | Home: trust section, features, long-form SEO block, CTA |
| `components/home/HomeHero.tsx` | Home hero — headline, lead, spec list, form labels |
| `components/layout/SiteHeader.tsx` | Utility strip line |
| `components/layout/SiteFooter.tsx` | Brand blurb, legal/disclaimer paragraph |
| `app/(public)/privacy/page.tsx` | Fully rewritten — the old text claimed AdSense and Analytics, which is now false |
| `app/layout.tsx` | Default title, description, OG/Twitter copy |
| `app/manifest.ts` | App name and description |

## Outstanding

Ordered by how many pages each one affects. Working top-down gives the most differentiation per
hour spent.

### 1. Templates — highest leverage
- `components/seo/SeoElectricBillToolPage.tsx` — long-form prose repeated across **all 11 DISCO
  landing pages**. Largest single win remaining.
- `components/seo/MonthlyBillPage.tsx` + `lib/content/monthlyBillContent.ts` (189 lines) — the
  month-by-month sections.
- `components/company/CompanyLanding.tsx` — the panel above every DISCO page.

### 2. Shared content modules
| File | Lines | Feeds |
|---|---|---|
| `lib/content/blogPosts.ts` | 822 | every `/blog/*` article |
| `lib/content/solarGuides.ts` | 575 | `/guides/solar/*` |
| `lib/content/urduContent.ts` | 416 | the whole `/ur` subtree |
| `lib/content/knowledgePacks.ts` | 326 | knowledge-pack API + page sections |
| `lib/content/answerBlocks.ts` | 213 | answer blocks across many pages |
| `lib/content/tariffContent.ts` | 204 | `/tariff` and `/tariff/[slug]` |
| `lib/content/paymentContent.ts` | 201 | `/pay` and `/pay/[slug]` |
| `lib/content/crossSubsidyContent.ts` | 201 | `/cross-subsidy-program/*` |
| `lib/content/officesContent.ts` | 167 | `/offices/*` |
| `lib/content/complaintsContent.ts` | 123 | `/complaints/*` |
| `lib/content/electricityProblemsFaq.ts` | 93 | `/help/electricity-problems-solutions` |
| `lib/content/tariffFaq.ts` | 42 | tariff pages |
| `lib/content/complaintsFaq.ts` | 42 | complaints pages |
| `lib/content/payFaq.ts` | 37 | payment pages |

### 3. Per-page copy
79 `page.tsx` files under `app/` carry their own `PAGE_TITLE` / `PAGE_DESC` constants and inline
prose. **Meta titles and descriptions matter more than body copy here** — they are what appears in
search results, so two sites sharing them side by side in the same SERP is the most visible form of
duplication.

### 4. Other surfaces
- `app/llms.txt/route.ts` — long-form site description for AI crawlers.
- `components/gas/*`, `components/water/*`, `components/internet/*` — hub and provider templates.
- JSON-LD `description` fields across `components/seo/*`.

## Icons — separate but related

Emoji used *as icons* have been replaced with real SVG from
`components/icons/SvgIcon.tsx` on: the home page, header/menu, hero, all 11 DISCO landing pages,
and the water/internet hub and provider templates. Verified by parsing the served HTML — those
pages return zero emoji.

Still emoji-based (checked against served HTML, not source — source-level greps produce false
positives from `═══` comment rules):

| Page | Emoji |
|---|---|
| `/track-application/[disco]` | 37 |
| `/change-application/[disco]` | 36 |
| `/new-connection/[disco]` | 30 |
| `/enc-services/[disco]` | 13 |
| `/enc-services` | 7 |
| `/ur` and the Urdu subtree | 5 |
| `/sngpl-bill-check` | 4 |

To convert one: give the data an icon *name* from `ICON_MAP` instead of an emoji string, render it
through `ICON_MAP[x.icon]`, and check the slot's CSS — several of these rules size the glyph with
`font-size`, which has no effect on an SVG and must become an explicit tile (`width`/`height` +
`display:flex`). The two established tile treatments are ink + `--accent-bright` for primary and
`--accent-wash` + `--accent-deep` for secondary.

## How to rewrite

Keep: the URL, the H1's keyword target, the meta keyword focus, all facts, and every disclaimer
about what the site cannot do.

Change: sentence structure, ordering, examples, and voice. Do not paraphrase line by line — a
sentence-for-sentence reword still aligns as a duplicate. Re-answer the question from scratch.

The voice established in the completed files: direct, second person, willing to say "no" plainly
("K-Electric bills on its own system, so no reference number entered here would reach it") rather
than marketing-speak. Concrete over superlative. State limits in the same breath as capabilities.

Avoid the tics of the original: em-dash-joined keyword lists, `100% Official`, `Ultimate Platform`,
`Instantly`, and paragraphs where every third phrase is bolded.

After each batch:

```bash
npx tsc --noEmit && npx next build
```
