# PCS Automotive Inc. & Auto Body (`pcsautomotive.com`)

Official static website for **PCS Automotive Inc.** (`13920 Triskett Rd`) and **PCS Auto Body** (`13801 Triskett Rd`) in Cleveland, Ohio (`44111`), built with **Astro + Tailwind CSS** and deployed automatically to **GitHub Pages**.

---

## Site Architecture (20 Canonical Pages — Strict Two-Shop Isolation)

- **Dual-Shop & Policies:** `/` (Home), `/about/` (Family-Owned Brand History Since 1990), `/contact/` (Two-Shop Quote & Callback Form), `/policies/` (Service Policies, 10% Hero Discount, Night Key Drop, Kufner Towing Referral, Warranty & Privacy)
- **`13920 Triskett Rd` Mechanic Shop `(216) 251-3130`:** `/services/`, `/services/oil-change/`, `/services/brake-repair/`, `/services/muffler-exhaust/`, `/services/wheel-alignment/`, `/services/tires/`, `/services/check-engine-diagnostics/`, `/services/steering-suspension/`, `/services/fleet-commercial/`, `/financing/` (Snap Loan `SLN` — `13920` only)
- **`13801 Triskett Rd` Auto Body Shop `(216) 251-4242`:** `/auto-body/`, `/auto-body/collision-repair/`, `/auto-body/box-truck-collision/`, `/auto-body/ohio-right-to-choose-insurance/`, `/auto-body/undercoating/`, `/auto-body/detailing/`

---

## How to Update Photos (Zero Coding Required)

You can add or replace shop photos directly on **github.com** without installing anything on your computer:

1. Open one of the photo folders in this repository:
   - `src/assets/gallery/facility/` — Building exteriors & storefronts
   - `src/assets/gallery/auto-repair/` — Mechanical bays & repair work *(auto-hidden from filter pills while empty; reappears automatically once refreshed photos are added)*
   - `src/assets/gallery/auto-body/` — Collision, frame shop & detailing
2. Click **Add file → Upload files**, drop your `.jpg`, `.jpeg`, `.png`, or `.webp` photo(s), and click **Commit changes** to `main`.
3. **GitHub Actions automatically builds and publishes the site (~60 seconds)**:
   - Converts your photo to fast **WebP** format at multiple screen sizes
   - Adds it automatically to both the **Hero Slideshow** and the **Shop Photo Gallery**
   - Generates a readable title from the filename (e.g. `new-paint-booth.jpg` → *"New Paint Booth"*), or you can set custom titles/order in `src/assets/gallery/captions.json`

## How to Update Hours, Phones, Email, or Services

Edit **`src/data/business.json`**, **`src/data/services.ts`**, or **`src/data/service-pages.ts`** directly on GitHub (click the pencil icon → edit → **Commit changes**). Changes automatically update the header, service hubs, all 13 dedicated service landing pages, map cards, footer, and Google Schema.org structured data across the entire site. Customer terms (3% credit card surcharge / 0% debit, prepaid, cash & Snap Loan invoices, 10% First Responders/Healthcare/Military customer-pay discount, 12-month / 12,000-mile warranty, oil, brake pads & rotors `$375`/`$475` per axle, wheel alignments `$150` drop-off required, undercoating from `$800+` for cars, & detailing pricing, Free Standard Bulb Replacement for incandescent/halogen bulbs, Free Pre-Purchase Used-Car Inspection, after-hours night key drop & `Kufner Towing Inc.` third-party referral, loaner rules, Ohio repair rights, and analytics privacy) live on **`src/pages/policies.astro`** (`/policies/`), and compliant Snap Loan (`SLN`) financing details for `13920 Triskett Rd` live on **`src/pages/financing.astro`** (`/financing/`). *(Note: Automated checks in `npm run verify` validate all 20 canonical pages, the flat `/sitemap.xml`, dynamic IndexNow URL extraction, first-party `/metrics/gtm.js`, `utm_term` & sitelink click-ID attribution gating in `src/lib/tracking.ts`, all 3 Google Ads conversion labels (`call_click`, `directions_click`, `quote_request`), zero-form `AfterHoursBar`, strict two-shop isolation on `/auto-body/*` and `/services/`, inline CSS + CWV guardrails, and block banned/unverified claims — including `"$75 off"`, `"free oil change"`, Smart TV/raffle, in-house/free towing, customer-supplied parts warranty copy, and retired employee photo `03-mechanic-service-bay` — across all HTML pages and `public/llms.txt`.)*

## How to Swap Logos

Replace files in `src/assets/brand/` keeping the same filename:
- `src/assets/brand/pcsauto-banner.png` — Unified horizontal navbar brand banner
- `src/assets/brand/pcsauto-logo.png` — Circular badge logo (footer & 404)

---

## DNS & Deployment Docs

Both `pcsautomotive.com` and `pcsautobody.com` are managed on **Cloudflare authoritative DNS** (with unproxied Google Workspace root mail records and unproxied Resend transactional mail records on `mail.pcsautomotive.com`, edge `301` redirects to canonical service pages with `/contact*` unblocked, `410 Gone` for retired pre-2026 paths, HSTS & CSP response header transform rules including Snap Finance `img-src`, Cloudflare Turnstile `challenges.cloudflare.com` `script-src`/`frame-src`, and `https://*.doubleclick.net` `img-src`, Early Hints, immutable `/_astro/*` edge caching, and first-party Google Tag Gateway `/metrics/gtm.js`). See **[docs/DNS-SETUP.md](./docs/DNS-SETUP.md)** for the historical pre-Cloudflare GitHub Pages onboarding record (`A`, `AAAA`, `CNAME`, and mail preservation invariants).

---

## Local Development Commands

```bash
npm install      # Install dependencies (requires Node 22+)
npm run dev      # Start local dev server at http://localhost:4321
npm run verify   # Type-check, production build, flat sitemap, and verify all 20 routes/SEO/isolation/GTM
npm run preview  # Preview the built site from ./dist
```
