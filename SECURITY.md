# Security Policy & Architecture Documentation

This document describes the security controls implemented across the **Parv Shah Portfolio** (`https://parvvcodes.github.io/Portfolio/`), configuration steps for external services, and remaining hosting limitations.

---

## 1. Implemented Security Controls

### Frontend (`src/`, `public/`, `index.html`)
- **Cross-Site Scripting (XSS) Prevention:**
  - Zero use of `dangerouslySetInnerHTML`, `innerHTML`, `eval`, or `document.write`.
  - Centralized URL and protocol validation in [`src/utils/url.js`](src/utils/url.js) (`sanitizeHref`, `isValidAppsScriptUrl`, `safeOpenExternal`) blocks `javascript:`, `data:`, `vbscript:`, `file:`, and protocol-relative (`//`) URLs before rendering links or calling `window.open`.
  - Strict Google Analytics 4 Measurement ID format validation (`/^G-[A-Z0-9]{6,16}$/`) in [`public/ga-init.js`](public/ga-init.js).
- **Reverse Tabnabbing Protection:**
  - All external links opening in a new tab (`target="_blank"`) include `rel="noopener noreferrer"`.
- **Contact Form Input Validation & Sanitization ([`src/utils/validation.js`](src/utils/validation.js), [`src/components/Contact.jsx`](src/components/Contact.jsx)):**
  - **Name:** `2–120` characters, single-line control/bidi-character stripping.
  - **Email:** Maximum `254` characters, strict RFC-compatible regex blocking commas, semicolons, quotes, brackets, and spaces.
  - **Message:** `10–5000` characters, CRLF normalization, control/bidi-character stripping.
  - `maxLength` HTML constraints paired with JavaScript validation (and mirrored server-side).
- **Safe Error Handling:**
  - Stack traces and internal details are never shown to users. Server error messages are sanitized (control chars stripped, `<`/`>` rejected, capped at 160 chars) with safe generic fallbacks.
- **Cloudflare Turnstile (Frontend):**
  - Explicit widget rendering when `VITE_TURNSTILE_SITE_KEY` is configured.
  - Handles completion, expiration (`expired-callback`), timeout (`timeout-callback`), widget errors (`error-callback`), and script-load failures.
  - Blocks submission without a valid token and resets the widget after failed or successful submissions.

### Backend (`apps-script/Code.gs`)
- **Request & Schema Enforcement:**
  - Explicit `doGet()` handler returns `{ ok: false, error: 'Method not allowed.' }` to prevent any GET-based data exposure.
  - `doPost(e)` enforces UTF-8 payload byte limit (`12288` bytes), valid JSON parsing, non-array object check, strict field allowlist (`name`, `email`, `message`, `company_website`, `turnstileToken`), and strict string type checking.
  - Silent bot drop when the `company_website` honeypot field is non-empty.
- **Server-Side Turnstile Verification:**
  - Fails closed if `TURNSTILE_SECRET_KEY` is not configured in Script Properties.
  - Validates token format/length before calling Cloudflare's Siteverify API (`https://challenges.cloudflare.com/turnstile/v0/siteverify`).
  - Blocks token replay/reuse using SHA-256 token hashes cached in `CacheService` (`360s` TTL).
  - Supports `TURNSTILE_ALLOWED_HOSTNAMES` verification against the Siteverify `hostname` field.
- **Server-Side Rate Limiting & Abuse Prevention:**
  - Uses `LockService.getScriptLock()` to serialize concurrent submissions.
  - Uses `CacheService` for global burst caps (`15` requests / `10 min`), duplicate payload suppression (`5 min`), per-email cooldown (`60s`), and per-email hourly limits (`5 / hour`).
  - Checks `MailApp.getRemainingDailyQuota()` before attempting delivery.
- **Email & Google Sheets Hardening:**
  - Strict email regex + single-line sanitization prevents email header injection (`\r`, `\n`, commas, brackets).
  - Sends **plain-text emails only** (`body`, no `htmlBody`) so submitted names/messages cannot be interpreted as HTML.
  - Neutralizes Google Sheets formula injection (`=`, `+`, `-`, `@`, `\t`, `\r`, `\n`, including after leading whitespace) by prefixing `'` before `appendRow()`.

---

## 2. Environment Variables & Secrets Management

> **Never** commit `.env`, `.env.local`, API tokens, or `TURNSTILE_SECRET_KEY` to Git.
> Never prefix private secrets with `VITE_` (Vite embeds all `VITE_*` variables into the public client bundle).

### Frontend Public Build Variables (`.env.local` for dev, GitHub Actions Variables for CI)
See [`.env.example`](.env.example):
- `VITE_TURNSTILE_SITE_KEY`: Public Cloudflare Turnstile site key.
- `VITE_CONTACT_SCRIPT_URL` *(optional)*: Override URL for the Google Apps Script Web App (`/macros/s/.../exec`).

### GitHub Repository Configuration
1. Go to **GitHub Repo -> Settings -> Secrets and variables -> Actions -> Variables**.
2. Add repository variable `VITE_TURNSTILE_SITE_KEY` with your Cloudflare Turnstile **Site Key**.
3. Optionally add `VITE_CONTACT_SCRIPT_URL` if you deploy a new Apps Script endpoint.
4. Ensure GitHub security features are enabled under **Settings -> Code security and analysis**:
   - **Dependabot alerts**
   - **Dependabot security updates** (configured via [`.github/dependabot.yml`](.github/dependabot.yml))
   - **Secret scanning** & **Push protection** (where available)
   - **Branch protection** on `main` (require pull requests / status checks, restrict force pushes)
   - **Two-factor authentication (2FA)** on your GitHub and Google accounts.

---

## 3. Cloudflare Turnstile Setup

1. Sign in to the **Cloudflare Dashboard -> Turnstile -> Add widget**.
2. Configure:
   - **Widget name:** `Parv Portfolio Contact Form`
   - **Hostnames:** `parvvcodes.github.io` (add `localhost` only to a separate development widget, or use Cloudflare's official test keys locally).
   - **Widget Mode:** Managed (recommended).
3. Copy:
   - **Site Key** -> Add to GitHub Actions Variable `VITE_TURNSTILE_SITE_KEY` (and `.env.local` for local testing).
   - **Secret Key** -> Add ONLY to Google Apps Script **Script Properties** (`TURNSTILE_SECRET_KEY`).

---

## 4. Google Apps Script Configuration

1. Open [script.google.com](https://script.google.com) and open your contact form project.
2. Replace `Code.gs` with [`apps-script/Code.gs`](apps-script/Code.gs).
3. Open **Project Settings -> Script Properties** and add:
   - `TURNSTILE_SECRET_KEY` *(required)*: Your Cloudflare Turnstile Secret Key.
   - `TURNSTILE_ALLOWED_HOSTNAMES` *(recommended)*: `parvvcodes.github.io`
   - `RECIPIENT_EMAIL` *(optional)*: Target inbox (defaults to `shahparv100@gmail.com`).
   - `SPREADSHEET_ID` *(optional)*: Google Sheet ID for logging inquiries (keep sheet sharing restricted to **Only you**).
4. Click **Deploy -> New deployment** (or Manage deployments -> New version):
   - **Type:** Web app
   - **Execute as:** Me
   - **Who has access:** Anyone
5. Copy the new `/exec` Web App URL into `VITE_CONTACT_SCRIPT_URL` (if changed).

---

## 5. Content Security Policy (CSP) & Security Headers (GitHub Pages Limitations)

### What GitHub Pages Supports
- GitHub Pages serves static files over **HTTPS** with an option to **Enforce HTTPS** in repository Pages settings.
- GitHub Pages **does not** support custom HTTP response headers (files like `public/_headers` or `vercel.json` have no effect on GitHub Pages).

### Header Support Matrix

| Header | Status on GitHub Pages | Recommended Enforcement |
| :--- | :--- | :--- |
| `Content-Security-Policy` | Enforced via build-time `<meta http-equiv="Content-Security-Policy">` in `vite.config.js` (and static `<meta>` in `404.html` / `privacy.html`) | HTTP header via Cloudflare Proxy if custom domain is added later |
| `Referrer-Policy` | Enforced via `<meta name="referrer" content="strict-origin-when-cross-origin">` | Also set at edge if using Cloudflare |
| `Strict-Transport-Security` | Managed by GitHub Pages on `*.github.io` when Enforce HTTPS is enabled | Enable **Enforce HTTPS** in GitHub Pages settings; configure HSTS on Cloudflare for custom domains |
| `CSP frame-ancestors` | **Not supported** in `<meta>` CSP tags (ignored by browsers) | Requires HTTP header via Cloudflare Transform Rules / reverse proxy |
| `X-Frame-Options` | **Cannot** be customized via GitHub Pages repo files | Configure `DENY` / `SAMEORIGIN` via Cloudflare Response Header Transform Rule if custom domain is used |
| `X-Content-Type-Options` | Served by GitHub CDN (`nosniff` default) / cannot be customized via repo | Configure `nosniff` via Cloudflare if custom domain is used |
| `Permissions-Policy` | **Cannot** be set via GitHub Pages repo files | Configure `camera=(), microphone=(), geolocation=()` via Cloudflare if custom domain is used |

---

## 6. Remaining Security Limitations

- **No Trustworthy Client IP in Google Apps Script:** Google Apps Script `doPost(e)` does not expose visitor IP addresses. Rate limiting uses Cloudflare Turnstile + global burst limits + normalized email hash + payload deduplication rather than per-IP throttling.
- **Public Contact Endpoint:** Because the site is a static GitHub Pages frontend, the Apps Script URL is publicly visible in network requests. Turning on Cloudflare Turnstile (`TURNSTILE_SECRET_KEY` + `VITE_TURNSTILE_SITE_KEY`) is essential to prevent automated quota exhaustion.
- **Third-Party CDN Assets:** Technology icons in `TechStack.jsx` are loaded from `cdn.jsdelivr.net`, and fonts from `fonts.googleapis.com` / `fonts.gstatic.com`.
- **Static Hosting Header Constraints:** `frame-ancestors`, `X-Frame-Options`, and `Permissions-Policy` require an HTTP reverse proxy (such as Cloudflare on a custom domain) because GitHub Pages does not allow custom HTTP response headers.

---

## 7. Dependency Maintenance

Run regular checks locally and review weekly Dependabot PRs:
```bash
npm audit
npm outdated
npm run build
node --test tests/security.test.mjs
```
Avoid blind major upgrades (`npm audit fix --force`) that would break React 18 or Tailwind CSS 3 compatibility.

---

## 8. Reporting a Security Vulnerability

If you discover a security issue in this portfolio, please report it privately via email to **shahparv100@gmail.com** with steps to reproduce rather than opening a public GitHub issue.
