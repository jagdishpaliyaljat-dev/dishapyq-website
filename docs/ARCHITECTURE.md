# DISHA PYQ Website — Architecture & Cloudflare Reference

यह दस्तावेज़ समझाता है कि **`dishapyq.online`** (Website) और **`app.dishapyq.online`** (Web App) Cloudflare पर किस प्रकार सेटअप और अलग-अलग हैं।

---

## 1. Domain & DNS Layout (`dishapyq.online` Zone)

| Record | Type | Target | Proxy | Notes |
|---|---|---|---|---|
| `dishapyq.online` (`@`) | `CNAME` | `dishapyq-website.pages.dev` | Proxied | Main SEO website |
| `www.dishapyq.online` | `CNAME` | `dishapyq-website.pages.dev` | Proxied | `301` redirect to apex `dishapyq.online` |
| `app.dishapyq.online` | `CNAME` | `dishapyq.pages.dev` | Proxied | Complete Web App (`Disha-Android-App`) |
| `cdn.dishapyq.online` | `CNAME` | `public.r2.dev` | Proxied | Shared R2 curriculum/assets CDN |

**SSL/TLS Settings:**
- Encryption mode: **`Full`**
- Always Use HTTPS: **`ON`**

---

## 2. Duplicate SEO Prevention (`X-Robots-Tag`)

Cloudflare Response Header Transform Rule (`http_response_headers_transform`) is active:
- **Match expression:** `(http.host eq "app.dishapyq.online")`
- **Action:** Set header `X-Robots-Tag: noindex, nofollow`

**Result:**
- `https://dishapyq.online/` has **no** `noindex` header → Google indexes the lightweight website and all 36 `/news/*` guides (`sitemap.xml`: 47 URLs).
- `https://app.dishapyq.online/` returns `x-robots-tag: noindex, nofollow` → avoids duplicate indexing with the main website.

---

## 3. Redirect Strategy (`_redirects`)

All interactive app paths requested on `dishapyq.online` are `301`-redirected directly to `https://app.dishapyq.online`:
- `/pyq-vault`, `/pyq-vault/*`, `/pyq`, `/pyqs`
- `/live-tests`, `/live-tests/*`, `/live-test/*`, `/mock-tests/*`
- `/test-series`, `/test-series/*`
- `/topics`, `/topics/*`, `/exam/*`, `/question/*`
- `/ai-notes`, `/video-notes`, `/wrong`, `/revision`, `/bookmarks`
- `/profile`, `/account`, `/me`, `/admin/*`, `/notifications`, `/analytics`, `/analyzer`, `/paper-scan`
- `/login`, `/checkout`, `/auth-callback`, `/payment-return`, `/delete-account`

> **Important Cloudflare Pages Trap (Avoid 308 Loop):**  
> Never add `/about /about.html 200` or `/pricing /pricing.html 200` inside `_redirects`. Cloudflare Pages automatically enables Pretty URLs (`*.html` → extensionless `308`), which creates an infinite redirect loop when paired with manual `.html` rewrites.

---

## 4. Caching & Security (`_headers`)

| Path | Cache-Control | Reason |
|---|---|---|
| `/`, `/*.html` | `no-cache, no-store, must-revalidate` | Edits show immediately after deploy |
| `/styles.css`, `/app.js` | `public, max-age=604800` (7 days) | Fast repeat visits |
| `/assets/*`, `/images/*` | `public, max-age=31536000, immutable` (1 year) | Static images/logos cached at edge & browser |
| `/sitemap.xml`, `/robots.txt` | `public, max-age=3600` (1 hour) | Fresh crawl metadata |

Security headers applied globally (`/*`): `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, `X-Frame-Options: SAMEORIGIN`, `Permissions-Policy`, and `Strict-Transport-Security`.

---

## 5. Design System ("The Focused Study Desk")

- **Colors:** Royal Purple `#6d28d9`, Deep `#4c1d95`, Lavender Tint `#b497ff`
- **Themes (saved in `localStorage`):** `daylight` (`#f4f2fa`), `ink` (`#0f0b1f`), `amoled` (`#000000`)
- **Typography:** `IBM Plex Sans` + `IBM Plex Sans Devanagari` (body, tabular numerals); `Fraunces` + `Noto Serif Devanagari` (headings)
- **Bilingual toggle:** Client-side `data-lang="hi"` / `data-lang="en"` with instant switch on main marketing pages.

---

## 6. Deployment Pipeline

`.github/workflows/deploy.yml` stages exactly the **99 public files** into `_site/` (excluding `docs/`, `.github/`, `README.md`, `.gitignore`) and runs:
```bash
wrangler pages deploy _site --project-name=dishapyq-website --branch=main
```
