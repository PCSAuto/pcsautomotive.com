# PCS Automotive Inc. & Auto Body (`pcsautomotive.com`)

Official static website for **PCS Automotive Inc.** (`13920 Triskett Rd`) and **PCS Auto Body** (`13801 Triskett Rd`) in Cleveland, Ohio (`44111`), built with **Astro + Tailwind CSS** and deployed automatically to **GitHub Pages**.

---

## How to Update Photos (Zero Coding Required)

You can add or replace shop photos directly on **github.com** without installing anything on your computer:

1. Open one of the photo folders in this repository:
   - `src/assets/gallery/facility/` — Building exteriors & storefronts
   - `src/assets/gallery/auto-repair/` — Mechanical bays & repair work
   - `src/assets/gallery/auto-body/` — Collision, frame shop & detailing
2. Click **Add file → Upload files**, drop your `.jpg`, `.jpeg`, `.png`, or `.webp` photo(s), and click **Commit changes** to `main`.
3. **GitHub Actions automatically builds and publishes the site (~60 seconds)**:
   - Converts your photo to fast **WebP** format at multiple screen sizes
   - Adds it automatically to both the **Hero Slideshow** and the **Shop Photo Gallery**
   - Generates a readable title from the filename (e.g. `new-paint-booth.jpg` → *"New Paint Booth"*), or you can set custom titles/order in `src/assets/gallery/captions.json`

## How to Update Hours, Phones, Email, or Services

Edit **`src/data/business.json`** directly on GitHub (click the pencil icon → edit → **Commit changes**). Changes automatically update the header, services, map cards, footer, and Google Schema.org structured data across the entire site. Customer terms (3% credit card surcharge / 0% debit, prepaid, cash & Snap Loan invoices, 12-month / 12,000-mile warranty, oil, brake pads & rotors `$375`/`$475` per axle, wheel alignments `$150` drop-off required, undercoating from `$800+` for cars, & detailing pricing, Free Standard Bulb Replacement for incandescent/halogen bulbs, loaner rules, Ohio repair rights, and analytics privacy) live on **`src/pages/policies.astro`** (`/policies/`), and compliant Snap Loan (`SLN`) financing details for `13920 Triskett Rd` live on **`src/pages/financing.astro`** (`/financing/`). *(Note: Automated checks in `npm run verify` block insurance deductible waivers, unverified towing claims, single-brand tire exclusivity claims, two-shop isolation leaks, and retired/unverified promo copy across all HTML pages and `public/llms.txt`.)*

## How to Swap Logos

Replace files in `src/assets/brand/` keeping the same filename:
- `src/assets/brand/pcsauto-banner.png` — Unified horizontal navbar brand banner
- `src/assets/brand/pcsauto-logo.png` — Circular badge logo (footer & 404)

---

## DNS & Deployment Docs

Both `pcsautomotive.com` and `pcsautobody.com` are managed on **Cloudflare authoritative DNS** (with unproxied Google Workspace mail records, edge `301` redirects, HSTS & CSP response header transform rules including Snap Finance `img-src`, Early Hints, immutable `/_astro/*` edge caching, and first-party Google Tag Gateway `/metrics/gtm.js`). See **[docs/DNS-SETUP.md](./docs/DNS-SETUP.md)** for the historical pre-Cloudflare GitHub Pages onboarding record (`A`, `AAAA`, `CNAME`, and mail preservation invariants).

---

## Local Development Commands

```bash
npm install      # Install dependencies (requires Node 22+)
npm run dev      # Start local dev server at http://localhost:4321
npm run verify   # Type-check, production build, and verify links/SEO/assets/first-party /metrics/gtm.js
npm run preview  # Preview the built site from ./dist
```
