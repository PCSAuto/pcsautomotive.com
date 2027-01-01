# DNS & GitHub Pages Setup Guide (`pcsautomotive.com`)

> **Historical Pre-Migration Record (Dec 23, 2026):** Both `pcsautomotive.com` and `pcsautobody.com` now run on **Cloudflare authoritative DNS** (`chan.ns.cloudflare.com`, `sterling.ns.cloudflare.com`) with GitHub Pages apex `A`/`AAAA` + `www` `CNAME`, unproxied Google Workspace root mail records (`MX`/`SPF`/`DKIM`/`DMARC`) and unproxied Resend transactional mail records on `mail.pcsautomotive.com` (`TXT resend._domainkey.mail`, `CNAME rsend.mail`/`send.mail`), Cloudflare `301` edge redirect rules (`/contact*` unblocked), edge CSP header rules (including Snap Finance `img-src`, Cloudflare Turnstile `challenges.cloudflare.com` `script-src`/`frame-src`, and `https://*.doubleclick.net` `img-src`), and first-party Tag Gateway `/metrics/gtm.js`. Keep this guide solely for reference on the initial Squarespace → GitHub Pages DNS transition.

This guide covers pointing **`pcsautomotive.com`** (previously managed in **Squarespace Domains** with active **Google Workspace** email) to **GitHub Pages** (`PCSAuto/pcsautomotive.com`), plus optional migration to **Cloudflare** and redirecting `pcsautobody.com`.

---

## 1. Current Live DNS Snapshot (Verified Before Changes)

| Record | Host | Current Value | Action |
|---|---|---|---|
| `MX` | `@` | `1 smtp.google.com` | **KEEP — Active Google Workspace Email** |
| `TXT` | `@` | `v=spf1 include:_spf.google.com ~all` | **KEEP — Active Google Workspace SPF** |
| `A` | `@` | `198.49.23.144` / `.145` & `198.185.159.144` / `.145` | **REPLACE** with GitHub Pages `A` records |
| `CNAME` | `www` | `ext-sq.squarespace.com` | **REPLACE** with `pcsauto.github.io` |

> **CRITICAL — Do NOT delete Google Workspace mail records.**
> Leave your `MX` (`smtp.google.com`), `SPF` (`TXT`), `DKIM` (`google._domainkey`), and `DMARC` (`_dmarc`) records completely untouched so email delivery for `@pcsautomotive.com` has **zero interruption**.

---

## 2. Exact Squarespace DNS Records for GitHub Pages

Log in to **Squarespace Domains** → **Domains** → **`pcsautomotive.com`** → **DNS** → **DNS Settings**:

### Step A: Remove Default Squarespace Website Records Only
- Under **Squarespace Defaults** (or existing web records), delete the **4 `A` records** pointing to `198.49.23.x` / `198.185.159.x` and the **`www` `CNAME`** pointing to `ext-sq.squarespace.com`.
- **Keep** the Google Workspace preset (`MX` + `TXT` SPF/DKIM/DMARC).

### Step B: Add These Custom Records

#### 1) Apex Domain `A` Records (Required — add all 4)
| Host | Type | Priority | Data (IPv4) |
|---|---|---|---|
| `@` | `A` | — | `185.199.108.153` |
| `@` | `A` | — | `185.199.109.153` |
| `@` | `A` | — | `185.199.110.153` |
| `@` | `A` | — | `185.199.111.153` |

#### 2) Apex Domain `AAAA` Records (Recommended — IPv6, add all 4)
| Host | Type | Priority | Data (IPv6) |
|---|---|---|---|
| `@` | `AAAA` | — | `2606:50c0:8000::153` |
| `@` | `AAAA` | — | `2606:50c0:8001::153` |
| `@` | `AAAA` | — | `2606:50c0:8002::153` |
| `@` | `AAAA` | — | `2606:50c0:8003::153` |

#### 3) `www` Subdomain `CNAME` Record (Required)
| Host | Type | Priority | Data |
|---|---|---|---|
| `www` | `CNAME` | — | `pcsauto.github.io` |

> **Important:** Set `www` to `pcsauto.github.io` (your GitHub organization subdomain only — **do not** include `/pcsautomotive.com` or `https://`). GitHub Pages will automatically redirect `www.pcsautomotive.com` → `https://pcsautomotive.com`.

---

## 3. Enable GitHub Pages & HTTPS

1. Push the repository to `https://github.com/PCSAuto/pcsautomotive.com` (branch `main`).
2. Open **Repository Settings → Pages**:
   - **Build and deployment → Source**: select **GitHub Actions**.
   - **Custom domain**: enter `pcsautomotive.com` and click **Save** (this also matches `public/CNAME` in the repo).
3. Wait for the **Actions** tab workflow (*Deploy PCS Automotive Website to GitHub Pages*) to succeed and for DNS propagation (usually 5–30 minutes).
4. Once GitHub shows *"DNS check successful"*, check **Enforce HTTPS**.
5. *(Recommended security step)* In **GitHub Organization Settings (`PCSAuto`) → Pages → Verified domains**, add `pcsautomotive.com` and add the `TXT` verification record GitHub gives you (`_github-pages-challenge-PCSAuto`) into Squarespace DNS so no one else can claim the domain.

---

## 4. Verification Commands (Run After Updating DNS)

```bash
# Confirm GitHub Pages A records are live
dig +short A pcsautomotive.com

# Confirm www CNAME points to pcsauto.github.io
dig +short CNAME www.pcsautomotive.com

# Confirm Google Workspace email records are untouched
dig +short MX pcsautomotive.com
dig +short TXT pcsautomotive.com

# Confirm HTTPS and www -> apex redirect work
curl -I https://pcsautomotive.com
curl -I https://www.pcsautomotive.com
```

---

## 5. Moving DNS to Cloudflare Later (Optional Next Phase)

When you are ready to route DNS and redirects through **Cloudflare**:

1. Add `pcsautomotive.com` to Cloudflare (Free plan) — Cloudflare will auto-scan all existing Squarespace records.
2. **Verify every single Google Workspace record was imported** and is set to **DNS only (Gray Cloud)** (`MX`, `TXT` SPF/DKIM/DMARC).
3. Verify the GitHub Pages `A` (`185.199.108-111.153`), `AAAA`, and `www` `CNAME` (`pcsauto.github.io`) records exist.
   - Start them as **DNS only (Gray Cloud)** until GitHub Pages finishes issuing its TLS certificate and **Enforce HTTPS** is checked.
   - Once HTTPS is active on GitHub, set Cloudflare **SSL/TLS → Overview → Full (Strict)**, then turn on **Proxied (Orange Cloud)** for `@` and `www`.
4. Update the 2 Nameservers in Squarespace Domains to the Cloudflare nameservers.
5. *(Optional — Legacy Domain Consolidation)* Add **`pcsautobody.com`** (currently on IONOS `ui-dns`) to Cloudflare and create a **Single Redirect Rule** (`301 Permanent Redirect`):
   - Match: `http.host in {"pcsautobody.com" "www.pcsautobody.com"}`
   - Target: `https://pcsautomotive.com/auto-body/` (dedicated PCS Auto Body landing page)
