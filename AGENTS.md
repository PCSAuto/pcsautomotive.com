# `pcsautomotive.com` — Project Agent Instructions

> **PUBLIC GitHub Pages repository (`PCSAuto/pcsautomotive.com`)**. Never commit secrets, `.env` files, internal ops notes, or private tokens here.

## Stack & Key Paths

- **Framework**: Astro 7 + Tailwind CSS 4 + TypeScript (static output → GitHub Pages).
- **Git Object Format**: `sha256` — keep `actions/checkout@v7` (`v6.0.3+`) in `.github/workflows/deploy.yml`.
- **Routes**: `/` (`src/pages/index.astro`), `/services/`, `/auto-body/`, `/404.html`.
- **Data & Tracking**:
  - `src/data/business.json` — business metadata, hours, rooftop coordinates, tracking endpoint (`https://go.pcsautomotive.com/e`), and GTM container (`GTM-M6DWNCPP` v2: Conversion Linker + GA4 `G-SS3ENFL3CF` + Google Ads `AW-18653030783`).
  - `src/data/services.ts` — service categories, section `#id` anchors, and Auto Body FAQs.
  - `src/lib/tracking.ts` — silent 30-day attribution (`utm_*`, `gclid`/`gbraid`/`wbraid`, `fbclid`, `code`, `cid`) + `call_click`, `directions_click`, `map_interaction`, and `attributed_landing` beacons + `dataLayer`/`gtag` fan-out.
  - `src/lib/gallery.ts` — auto-discovers shop photos in `src/assets/gallery/` via `import.meta.glob` (keep `<Picture formats={['webp']} />` for fast builds).
  - `src/components/InteractiveMap.astro` — Leaflet + OpenStreetMap tiles (zero API key) with exact Triskett Rd rooftop coordinates (`13920`: `41.4641932, -81.7892903`; `13801`: `41.4638532, -81.7874294`).

## Mandatory Checks Before Pushing

1. Run full local verification:
   ```bash
   npm run verify
   ```
   (`astro check && astro build && cp dist/sitemap-index.xml dist/sitemap.xml && node scripts/verify-dist.mjs`)
2. If you add any external script, iframe, font, image host, or API endpoint, also update the Cloudflare edge `Content-Security-Policy` rule for `pcsautomotive.com` and verify **0 CSP violations** and **0 console errors** in Chromium (`pcs browser site-qa`).
3. Visually inspect desktop and mobile screenshots for UI/layout changes before pushing.
4. Keep both `/sitemap-index.xml` and `/sitemap.xml` emitted on every build.

## Core Web Vitals (`CLS = 0`) & Accessibility (`100/100`) Guardrails

- **Zero Font-Swap CLS**: Preserve the Chromium-measured metric-matched `@font-face` fallbacks (`"Barlow Condensed Fallback"`, `"Inter Fallback"`) in `src/styles/global.css` and the 3 critical Latin `.woff2` preloads in `src/layouts/BaseLayout.astro`. If `@fontsource` packages are upgraded, update the preload `.woff2` filenames to match Vite's emitted hashes. Do not add competing `fetchpriority="high"` to non-LCP header logos.
- **Hero Slideshow Accessibility**: Keep `HeroSlideshow.astro` slide controls on semantic `role="group"` + `aria-pressed` (never invalid `role="tablist"` without `tabpanel`s) and keep touch targets `>= 24px` (`28px × 28px` / `32px × 28px` active) for WCAG 2.2 compliance.
- **Post-Deploy Verification**: After layout, hero, or font changes, run `pcs gws pagespeed` to confirm live `CLS = 0` and `Accessibility = 100` across `/`, `/services/`, and `/auto-body/`.
