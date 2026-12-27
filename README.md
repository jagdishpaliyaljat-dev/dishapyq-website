# DISHA PYQ — Website (`dishapyq.online`)

> **Lightweight, zero-build, bilingual (Hindi & English) SEO website for DISHA PYQ.**  
> मुख्य SEO वेबसाइट — जबकि पूरा इंटरैक्टिव Web App / PWA (**`app.dishapyq.online`**) और Android ऐप (**`com.rajexam.prep`**) अलग repo [**`Disha-Android-App`**](https://github.com/jagdishpaliyaljat-dev/Disha-Android-App) में रहते हैं।

[![Website](https://img.shields.io/badge/Live-dishapyq.online-6d28d9?style=for-the-badge)](https://dishapyq.online)
[![Web App](https://img.shields.io/badge/Web%20App-app.dishapyq.online-059669?style=for-the-badge)](https://app.dishapyq.online)
[![Android](https://img.shields.io/badge/Play%20Store-com.rajexam.prep-4f46e5?style=for-the-badge)](https://play.google.com/store/apps/details?id=com.rajexam.prep)
[![Deploy](https://img.shields.io/github/actions/workflow/status/jagdishpaliyaljat-dev/dishapyq-website/deploy.yml?branch=main&style=for-the-badge&label=Pages%20Deploy)](https://github.com/jagdishpaliyaljat-dev/dishapyq-website/actions)

---

## 1. Platform Split (दोनों Repos कैसे जुड़े हैं)

```mermaid
flowchart TD
    U["Student / Googlebot"] -->|"dishapyq.online / www"| W["THIS REPO: dishapyq-website<br/>(Cloudflare Pages: dishapyq-website)"]
    U -->|"app.dishapyq.online"| A["Disha-Android-App repo<br/>(Cloudflare Pages: dishapyq)"]
    W -->|"/pyq-vault, /live-tests, /topics, /exam/*"| R["301 Redirect"]
    R --> A
    W -->|"Home, /news/* (36 guides), /compare, Legal"| S["Fast Static SEO Pages (200 OK)"]
    A --> SB["Supabase (Auth + DB)"]
    A --> CF["Cashfree (VIP Pass)"]
    A --> GP["Google Play (com.rajexam.prep)"]
    A --> R2["cdn.dishapyq.online (R2 CDN)"]
```

| Domain / Product | GitHub Repo | Cloudflare Pages Project | Purpose |
|---|---|---|---|
| **`dishapyq.online`** / `www` | **`dishapyq-website`** *(this repo)* | `dishapyq-website` | Fast SEO website, 36 Exam Guides (`/news/*`), comparisons, legal pages |
| **`app.dishapyq.online`** | [`Disha-Android-App`](https://github.com/jagdishpaliyaljat-dev/Disha-Android-App) | `dishapyq` (`dishapyq.pages.dev`) | Complete Web App / PWA (`noindex, nofollow` via Cloudflare header rule) |
| **Android App** | [`Disha-Android-App`](https://github.com/jagdishpaliyaljat-dev/Disha-Android-App) | Google Play | Native Capacitor APK/AAB (`com.rajexam.prep`) |
| **Media / Curriculum CDN** | — | Cloudflare R2 | `cdn.dishapyq.online` (`public.r2.dev`) |

> **हिंदी में सरल अर्थ:** यह repo केवल **पब्लिक और तेज़ SEO वेबसाइट** है। इसमें कोई लॉगिन, डेटाबेस या secret key नहीं है। सभी टेस्ट, PYQ Vault, AI Tutor और पेमेंट **`app.dishapyq.online`** (`Disha-Android-App` repo) पर चलते हैं।

---

## 2. Folder Structure (किस फ़ाइल का क्या काम है)

```text
dishapyq-website/
├── index.html                  # Main bilingual (HI/EN) landing page + 5th-Option (E) OMR demo + JSON-LD
├── styles.css                  # "The Focused Study Desk" CSS (Daylight / Charcoal Ink / AMOLED themes)
├── app.js                      # Language toggle (HI/EN), theme switcher, mobile nav & OMR demo logic
├── about.html                  # About DISHA PYQ & platform split explanation
├── pricing.html                # Free (₹0) overview + link to VIP Pass inside app
├── contact.html                # Support email (support@dishapyq.online) & account deletion link
├── privacy-policy.html         # Privacy Policy (web + app + Android)
├── terms-of-service.html       # Terms of Service
├── disclaimer.html             # Independence disclaimer (no govt/Disha Publication affiliation)
├── 404.html                    # Custom 404 page with link back to Home / Web App
├── news/
│   ├── index.html              # Exam Guides hub (all 36 guides + instant client-side search)
│   └── <slug>.html             # 36 migrated bilingual/Hindi SEO Exam Guides with FAQ & JSON-LD
├── images/
│   └── news/                   # 36 article thumbnail images (cached 1 year immutable)
├── compare/
│   ├── index.html              # Comparison hub
│   ├── dishapyq-vs-tayari24.html
│   └── dishapyq-vs-testline.html
├── assets/
│   ├── brand-logo.webp         # Brand logo
│   └── og-preview.jpg          # Default OpenGraph/Twitter preview image
├── favicon.ico / .png / .svg   # Site favicons & apple-touch-icon.png
├── _headers                    # Security headers (HSTS, nosniff, X-Frame-Options) + cache control
├── _redirects                  # 301 forwards for all app routes -> https://app.dishapyq.online/*
├── robots.txt                  # Crawl rules + sitemap pointer
├── sitemap.xml                 # 47 clean URLs (11 core pages + 36 /news/* guides)
├── llms.txt                    # AI/LLM-readable site summary
├── app-ads.txt                 # Google AdMob authorized sellers
├── dishapyq-indexnow-2026.txt  # IndexNow verification key
├── docs/
│   ├── ARCHITECTURE.md         # Full DNS, Cloudflare, SEO & deployment explanation
│   └── ADDING_EXAM_GUIDE.md    # How to add a new /news/* guide step-by-step
└── .github/workflows/
    └── deploy.yml              # Auto-deploy to Cloudflare Pages on every push to `main`
```

*(Note: `docs/`, `.github/`, `README.md`, and `.gitignore` are NOT deployed to the live site — `.github/workflows/deploy.yml` stages only the 99 public site files into `_site/`.)*

---

## 3. Auto-Deploy (कैसे अपडेट होता है)

No build step (`npm install` / bundler) is needed.

1. Edit any HTML/CSS/JS file or add a new guide in `news/`.
2. Push to the **`main`** branch.
3. GitHub Actions (`.github/workflows/deploy.yml`) automatically stages the public files and deploys them to Cloudflare Pages project **`dishapyq-website`** (`https://dishapyq.online`).

**Required GitHub Actions Secrets:**
- `CLOUDFLARE_ACCOUNT_ID` — already configured ✅
- `CLOUDFLARE_API_TOKEN` — token with `Account → Cloudflare Pages → Edit` permission (add once in *Settings → Secrets and variables → Actions*)

---

## 4. Local Preview (अपने सिस्टम पर कैसे देखें)

```bash
# Option A: Python static server
python3 -m http.server 8080

# Option B: Node serve
npx serve .
```
Open `http://localhost:8080`.

---

## 5. Deeper Documentation

- [docs/ARCHITECTURE.md](./docs/ARCHITECTURE.md) — Cloudflare DNS, SSL, `X-Robots-Tag`, `_redirects` rules & Pretty URLs note
- [docs/ADDING_EXAM_GUIDE.md](./docs/ADDING_EXAM_GUIDE.md) — नया `/news/` Exam Guide कैसे जोड़ें
- App repo: [jagdishpaliyaljat-dev/Disha-Android-App](https://github.com/jagdishpaliyaljat-dev/Disha-Android-App)

---

## Disclaimer & License

DISHA PYQ is an independent competitive-exam preparation platform and is **not** affiliated with Disha Publication, RPSC, RSSB/RSMSSB, BSER, Rajasthan Police, VMOU, or any government board.  
© 2026 DISHA PYQ (`dishapyq.online`). All rights reserved.
