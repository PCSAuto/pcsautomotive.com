# `pcsautomotive.com` — Project Agent Instructions

> **PUBLIC GitHub Pages repository (`PCSAuto/pcsautomotive.com`)**. Never commit secrets, `.env` files, internal ops notes, or private tokens here. Protected by GitHub Secret Scanning, Push Protection, Dependabot, and `.github/workflows/verify.yml` (`npm run verify` + SHA-256-verified open-source `gitleaks v8.30.1`).

## Stack & Key Paths

- **Framework**: Astro 7 + Tailwind CSS 4 + TypeScript (static output → GitHub Pages via `.github/workflows/deploy.yml`).
- **Git Object Format**: `sha256` — keep `actions/checkout@v7` (`v6.0.3+`), `fetch-depth: 0`, and `timeout-minutes: 10` on every job in `.github/workflows/{deploy,verify}.yml` (so per-route Git `<lastmod>` works across `/`, `/services/`, `/auto-body/`, `/financing/`, and `/policies/`).
- **GitHub Protections (`main`)**: Branch protection enabled requiring the `verify` status check (`allow_force_pushes: false`, `allow_deletions: false`, `enforce_admins: false`) alongside Private Vulnerability Reporting.
- **Routes**: `/` (`src/pages/index.astro`), `/services/` (`src/pages/services.astro`), `/auto-body/` (`src/pages/auto-body.astro`), `/financing/` (`src/pages/financing.astro` — compliant verbatim Snap Loan `SLN` copy, hosted banners `merchant-banners-s3.snapfinance.com` & `ui-cms-s3.snapfinance.com` allowed in Cloudflare CSP `img-src`), `/policies/` (`src/pages/policies.astro`), `/404.html` (`src/pages/404.astro`).
- **Data, Schema & Tracking**:
  - `src/data/business.json` — business metadata, hours, rooftop coordinates & canonical Google Place IDs, canonical social URLs (`facebook.com/PCSAutoCleveland`, `instagram.com/pcsautocleveland/`), tracking endpoint (`https://go.pcsautomotive.com/e`), and GTM container (`GTM-M6DWNCPP` v2: Conversion Linker + GA4 `G-SS3ENFL3CF` + Google Ads `AW-18653030783`).
  - `src/components/TrackingScripts.astro` — loads GTM via Cloudflare Google Tag Gateway for Advertisers (`/metrics/gtm.js?id=GTM-M6DWNCPP` first-party endpoint rather than `googletagmanager.com/gtm.js`) alongside the `dataLayer` + `gtag` consent/conversion snippets; `scripts/verify-dist.mjs` enforces `/metrics/gtm.js?id=GTM-M6DWNCPP` and rejects legacy `googletagmanager.com/gtm.js` tags across all built routes.
  - `src/components/SeoSchema.astro` — parent corporate `Organization` (`#organization`) + `WebSite` (`#website`) + **sibling top-level** `AutoRepair` (`13920`, `#auto-repair`) & `AutoBodyShop` (`13801`, `#auto-body`) with canonical `query_place_id` `hasMap` & typed `City`/`Place` `areaServed`, dynamic `WebPage.mainEntity` (`#organization` on `/policies/`), and verified-only `OfferCatalog` (Oil `$50`/`$75` up to 5 qts + `+$10/qt` over 5 qts; Brake Pads & Rotors `$375` most cars / `$475` most SUVs & trucks per axle; Wheel Alignments `$150` drop-off required; New Tire Sales & Installation — all major brands via distributors; Free Standard Bulb Replacement — incandescent/halogen only; Detailing starting at `$250` Cars / `$350–$500` Trucks & SUVs; **NEVER** nest `AutoBodyShop` under `AutoRepair.department` and omit `LocalBusiness` on `/404.html`).
  - `src/data/services.ts` — service categories, section `#id` anchors, and Auto Body FAQs (zero deductible-coverage or unverified towing claims; `scripts/verify-dist.mjs` enforces `BANNED_COPY_RULES` across all HTML routes **and** `dist/llms.txt`).
  - `src/pages/policies.astro` — dedicated `/policies/` page publishing 3% credit card surcharge (`0%` debit/prepaid/cash), confirmed oil, brake pads & rotors (`$375` most cars / `$475` most SUVs & trucks per axle), wheel alignments (`$150`, drop-off required), & detailing pricing, Ohio `OAC 109:4-3-13` repair rights, `12-Month / 12,000-Mile` parts & labor warranty (no warranty on customer-supplied parts), Free Check-Engine Diagnostics, Free Standard Bulb Replacement (incandescent/halogen only), & loaner rules, Ohio SB 306 (`R.C. 1345.82`) collision policy, and GA4/Google Ads/Tag Gateway Privacy Policy.
  - `src/lib/tracking.ts` — silent 30-day attribution (`utm_*`, `gclid`/`gbraid`/`wbraid`, `fbclid`, `code`, `cid`), 60-second `sessionStorage` client double-tap debounce, and `call_click`, `directions_click`, `map_interaction`, `attributed_landing`, and `financing_click` beacons + `dataLayer`/`gtag` fan-out.
  - `src/lib/gallery.ts` — auto-discovers shop photos in `src/assets/gallery/` via `import.meta.glob` (keep `<Picture formats={['webp']} />` for fast builds).
  - `src/components/InteractiveMap.astro` — Leaflet + OpenStreetMap tiles (zero API key) with exact Triskett Rd rooftop coordinates (`13920`: `41.4641932, -81.7892903`; `13801`: `41.4638532, -81.7874294`).
  - `public/<32-hex>.txt` + `scripts/submit-indexnow.mjs` — **IndexNow** verification file and post-deploy notification hook in `deploy.yml` (instant Bing, Yandex, DuckDuckGo & Copilot indexing on every `main` deploy).
- **Cloudflare Edge Consolidation (`pcsautomotive.com` & `pcsautobody.com`)**: Live edge `301` redirect rules route `/body-shop*`, `/collision*`, `/undercoating*`, `/detailing*`, `/oil-change*`, `/brakes*`, `/tires*`, `/contact*`, `/locations*`, and `pcsautobody.com/services*` → canonical destinations with query strings preserved (zero DNS mail changes).

## Mandatory Checks Before Pushing

1. Run full local verification:
   ```bash
   npm run verify
   ```
   (`astro check && astro build && cp dist/sitemap-index.xml dist/sitemap.xml && node scripts/verify-dist.mjs`)
2. If you add any external script, iframe, font, image host, or API endpoint, also update the Cloudflare edge `Content-Security-Policy` rule for `pcsautomotive.com` and verify **0 CSP violations** and **0 console errors** in Chromium (`pcs browser site-qa`).
3. Visually inspect desktop and mobile screenshots for UI/layout changes before pushing.
4. Keep `/sitemap-index.xml`, `/sitemap.xml` (with deterministic Git `<lastmod>` entries via `astro.config.mjs`), and the IndexNow 32-hex `.txt` key emitted on every build.

## Core Web Vitals (`CLS = 0`, Mobile LCP `<= 1.5s`) & Accessibility (`100/100`) Guardrails

- **Zero Font-Swap CLS**: Preserve the Chromium-measured metric-matched `@font-face` fallbacks (`"Barlow Condensed Fallback"`, `"Inter Fallback"`) in `src/styles/global.css` and the 3 critical Latin `.woff2` preloads in `src/layouts/BaseLayout.astro`. If `@fontsource` packages are upgraded, update the preload `.woff2` filenames to match Vite's emitted hashes. Do not add competing `fetchpriority="high"` to non-LCP header logos.
- **Hero Slideshow LCP, Deferred Map & Accessibility**: Keep Slide 1 eager (`fetchpriority="high"`) with `<link rel="preload" as="image">` WebP preload in `BaseLayout.astro`/`index.astro`, Slides 2–5 deferred via `data-src`/`data-srcset`, and below-the-fold Leaflet CSS/JS dynamically imported via `IntersectionObserver` in `InteractiveMap.astro` (so initial paint achieves consistent `<= 1.5s` mobile LCP with `CLS = 0`); keep slide controls on semantic `role="group"` + `aria-pressed` (never invalid `role="tablist"` without `tabpanel`s) with touch targets `>= 24px`.
- **Post-Deploy Verification**: After layout, hero, or font changes, run `pcs gws pagespeed` (PageSpeed + live CrUX field CWV) and `pcs browser site-qa` to confirm live `CLS = 0`, `Accessibility = 100`, and `LCP <= 1.5s` across `/`, `/services/`, and `/auto-body/`.
