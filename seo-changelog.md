# DISHA PYQ (`dishapyq.online`) — SEO Changelog

> इस लॉग का उद्देश्य Google Search Status Dashboard की अपडेट तारीख़ों और GSC प्रदर्शन ग्राफ़ के साथ हर बड़े वेबसाइट परिवर्तन का सटीक मिलान रखना है।

## 2026-12-28 (PART 2 — MERGED & LIVE on `main` Commit `e0c0a07`, GSC Indexed Requested 5/5)
- **मर्ज:** `seo/part2-batch1-2026-12-28` (`ea8e546`) → `main` (`--no-ff` मर्ज कमिट **`e0c0a07`**, पुश पूर्ण)।
- **लाइव HTTP QA:** 5/5 URLs `200 OK`, `Title 50–54c`, `Desc 140–148c`, self-canonical, `id="ai-summary"`, `jsonld_bad=0`, `dup={}`, `leaks=[]`, `noindex=False`; असली `HTTP 404` (`/nonexistent-seo-qa-check-20261228`) सत्यापित।
- **Live Desktop (1280px) QA:** `computer-fundamentals-...` (`8` टेबल्स), `rpsc-5th-option...` (`2` टेबल्स) व `exam/ras` (`9` टेबल्स) — सभी `sw=1280, iw=1280`, `overflow=false`, `proseTableDisplay=table`।
- **GSC Live Test + Request Indexing (5/5 ✅):** पाँचों URLs पर `"URL is available to Google"` + `"Breadcrumbs: 1 valid item detected"` + **`"Indexing requested"`** (विशेष जीत: 2 पेज पहले `URL is unknown to Google` और 1 पेज `Discovered - currently not indexed` थे!)।
- **`35 → 34` स्पष्टीकरण:** `book/disha-20-20-rajasthan-gk.html` missing-visible-date सूची से बाहर हुआ; `exam/ras.html` केवल `2023–2025` ऐतिहासिक कट-ऑफ़/PYQ वर्ष मिलान के कारण `[REVIEW]` में दिखा।
- **रोलबैक बैकअप:** `./article-backups/*-2026-12-28.html` सुरक्षित। अगली समीक्षा विंडो: **`2027-01-11` से `2027-01-25`**।

## 2026-12-28 (PART 2 — `seo/part2-batch1-2026-12-28`, `DRY_RUN = false`, `AUTO_MERGE_TO_MAIN = false`)
- **प्री-अप्लाई जाँचें PASS:** `ras.html` में विज़िबल `[VERIFY]` नोट साफ़ किया (`0` लीक); सभी 5 `datePublished` वास्तविक Git हिस्ट्री से सत्यापित (`rpsc-5th-option`: `2026-12-26T12:56:19.647+00:00`, 3 पेज: `2026-12-27`, `disha-20-20`: `2026-12-28`); `0` डुप्लीकेट JSON-LD, `0` टूटे ToC एंकर, `0` अतिरिक्त `div` टेबल रैपर।
- **ब्रांच पर लागू:** केवल 5 HTML फ़ाइलें अपडेट (`+136 / -93`), `check-freshness-readonly.py`: `35 → 34` फ़्लैग्ड पेज, `SITEMAP == CANONICAL`: `80/80`।
- **Local QA PASS:** सभी 5 पेज मोबाइल (`384px`, `overflow=false`, `0` टूटी इमेज, `0` कंसोल एरर) + डेस्कटॉप (`1280px`, `proseTableDisplay=table`, `overflow=false`) + `#sec-3` ToC जंप (`scrollY: 3188`, `top: 82px`)।
- **`main` (`3489be0`), `_headers`, `_redirects`, `ga-init.js`, Cloudflare, DNS, WAF, R2 अछूते।** अभी मर्ज/पुश नहीं किया गया (`READY_TO_MERGE_TO_MAIN`)।

## 2026-12-28 (PART 2 — `UPDATE_BATCH`, `DRY_RUN = true`, Base Commit `3489be0`)
- **लाइव कोड/`main`/Cloudflare/R2/`ga-init.js` बदलाव:** शून्य (`DRY_RUN = true`)।
- **5 ड्राफ़्ट तैयार (`./article-drafts/`):** `rpsc-5th-option-e-omr-mock-test-guide`, `rajasthan-gk-500-one-liner-questions-hindi`, `computer-fundamentals-shortcut-keys-full-forms-hindi`, `ras`, `disha-20-20-rajasthan-gk`। सभी के मूल बैकअप `./article-backups/*-2026-12-28.html` में।
- **सपोर्टिंग फ़ाइलें:** `scripts/generate-rss-proposal.py` (+ `audit-reports/rss-preview.xml`), `audit-reports/freshness-rollout-plan.md`, `audit-reports/part2-dryrun-report-2026-12-28.md`, और अपडेटेड `offpage-reports/offpage-plan-2026-12-28.md`।
- **वैलिडेशन:** 5/5 ड्राफ़्ट `PASS` (`Title 50–54c`, `Desc 140–148c`, `h1=1`, `ai-sum=True`, `HowTo` added on 5th-option guide, `0` JSON-LD errors, `0` broken anchors, `0` internal `nofollow`, `0` missing img dims)।

## 2026-12-28 (PART 1 — `PART_1_AUDIT_AND_STRATEGY`, `DRY_RUN = true`, Read-Only)
- **कोड / Cloudflare / R2 / DNS बदलाव:** शून्य (केवल रीड-ओनली ऑडिट स्क्रिप्ट `scripts/check-freshness-readonly.py` और रिपोर्ट्स बनाई गईं)।
- **नई जाँचें (AI SEO 2027 Dev Pillar):** Shadow DOM (`False`), Pop-ups/CAPTCHA/Read-More (`False`/`0`), Semantic HTML (PASS), AI Bots अलग-अलग जाँच (9/9 `200 OK`), RSS/XML Feed (`404` गायब), `SITEMAP==CANONICAL` (`80/80`), `book/` visible dates (`0/20`), GA4 custom AI referral tracking (`False`), AI Mention Baseline (10 प्रॉम्प्ट्स)।
- **हैंडऑफ़ फ़ाइल:** `audit-reports/handoff-summary-part1.md` (`LIVE_UPDATE_ACTIVE = false`)।

## 2026-12-28 (Post-Deploy Full Course+AEO Re-Audit — `AUDIT_ONLY`, `DRY_RUN = true`, Live Commit `3489be0`)
- **लाइव बदलाव:** शून्य (केवल रीड-ओनली ऑडिट व रणनीति दस्तावेज़)।
- **नई खोजें:**
  - `index.html` JSON-LD में `sameAs` और पूरी साइट पर 0 सोशल प्रोफ़ाइल लिंक (`Disha Publication` से ब्रांड अलग करने हेतु तुरंत उपयोगी अवसर)।
  - `exam/cet-12th.html` आदि में `4×` `quizpro.shop` बाहरी लिंक्स (`rel=NONE`); `40×` Amazon व `40×` Flipkart सही `noopener noreferrer nofollow`।
  - `0` इंटरनल `nofollow`, `0` बिना डाइमेंशन इमेज (`621` इमेज), `0` `>120 KB` इमेज, `0` Inline CSS >4KB, `0` HTML-to-Text <12%, Rocket Loader OFF, Favicon `200 OK`, `dishapyq-indexnow-2026.txt` `200 OK`।
  - केवल `1` Heading skip (`exam/rajasthan-police.html`: `H1→H3`) और `1` साल वाला पुराना URL (`news/rajasthan-exams-2026-pyq-strategy-cet-reet-ras-patwari.html` — Permalink Lock)।
- **नई रिपोर्ट्स:** `keyword-plans/strategy-foundation.md`, `audit-reports/technical-audit-2026-12-28-v2.md`, `keyword-plans/keyword-cluster-map-v2-2026-12-28.md`, `offpage-reports/offpage-plan-v2-2026-12-28.md`।

## 2026-12-28 (Branch `seo/batch-2026-12-28` → Deployed to `main` as `3489be0`)
- **CLS सुधार (`width`/`height`):** सभी `62` बिना डाइमेंशन वाले `<img>` टैग्स (`topics/`: 40, `exam/`: 16, `news/`: 6) में सटीक वास्तविक पिक्सेल `width`/`height` जोड़े गए (`IMG_NO_DIMS: 62 → 0`)।
- **`llms-full.txt` सुधार:** विरोधाभासी *"no paid subscription required"* हटाकर `llms.txt` / `pricing.html` के अनुरूप VIP Pass जानकारी जोड़ी और सभी 31 Exam पेज + 2 हब + 6 गाइड + लीगल पेज शामिल किए (`66` URLs)।
- **`exam/reet.html` व `exam/cet.html` हब अपग्रेड:** दोनों हब पेजों में OG/Twitter कार्ड्स, `CollectionPage` + `BreadcrumbList` + `FAQPage` JSON-LD, तुलनात्मक टेबल, हीरो बैनर (`1200x630`), और मेटा डिस्क्रिप्शन (`148c` / `155c`) जोड़े गए।
- **`topics/` मेटा पॉलिश:** `topics/index.html` टाइटल (`67→49c`) व डिस्क्रिप्शन (`181→149c`) और सभी 7 `topics/*.html` मेटा डिस्क्रिप्शन (`83–100c → 135–149c`) सुधार गए।
- **`sitemap.xml` पूर्णता:** 6 गायब इंडेक्सेबल पेज (`/exam/reet`, `/exam/cet`, `/contact`, `/privacy-policy`, `/terms-of-service`, `/disclaimer`) जोड़े गए (`74 → 80` URLs; `0` अनाथ इंडेक्सेबल पेज)।
- **सुरक्षा:** सभी मूल फ़ाइलों का बैकअप `article-backups/*-p1-2026-12-28` में सहेजा गया। `main`, `_headers`, `_redirects`, Cloudflare, DNS, WAF और R2 को नहीं छुआ गया।

## 2026-12-28 (Run: `AUDIT_ONLY`, `DRY_RUN = true`)
- **लाइव कोड/Cloudflare/DNS/WAF/R2 बदलाव:** शून्य (केवल रीड-ओनली ऑडिट व योजना)।
- **Google Status:** January 2027 Core Update केवल Preannounced है (`2026-12-16`); December 2026 Core (`18 Dec`) और Spam (`9 Dec`) अपडेट पूरे हो चुके हैं।
- **सहेजी गई रिपोर्ट्स:**
  - `audit-reports/gsc-baseline-dishapyq-2026-12-28.md` (97 clicks, 1.6K impr, AI: 25/419, Indexing: 43/36, Sitemap: 81 vs local 74)
  - `audit-reports/bing-baseline-2026-12-28.md` (लॉग-इन नहीं; GSC इम्पोर्ट स्टेप्स)
  - `audit-reports/technical-audit-2026-12-28.md` (Zero-build static site, सभी 6 AI/Search bots 200 OK, True 404, 62 imgs missing w/h, 25 titles >60c, 41 meta descs outside 110–160, `llms-full.txt` मूल्य विरोधाभास, `_headers` cache/SHA जांच)
  - `keyword-plans/keyword-cluster-map-2026-12-28.md` (9 क्लस्टर, SERP Format First, TSP vs Non-TSP व Negative Marking Calculator अवसर)
  - `audit-reports/page-inventory-priority-2026-12-28.md` (85 HTML फ़ाइलों का A/B/C/D वर्गीकरण)
  - `offpage-reports/offpage-plan-2026-12-28.md` (आउटरीच ड्राफ़्ट, 5 Link Bait Assets, Anchor नियम)
  - `seo-articles-log.md`
- **अगली अनुशंसित समीक्षा:** `2027-01-18` (28 Dec को हुए Batch 1–4 बदलावों को स्थिर होने के लिए 21 दिन दें)।

## 2026-12-28 (पहले से पूरे किए गए Git कमिट्स — संदर्भ हेतु)
- `7d05108`: 28 टूटे ऐप 404 लिंक्स को `/pyq-vault` से बदला, 4 थिन पेज `noindex`, `sitemap.xml` साफ़ (74 URLs), `llms-full.txt` अपडेट।
- `9d5321f` / `53fe6a5` / `ff62588` / `49bffa9`: Batch 1–4 SEO/AEO अपग्रेड (सभी समर्पित `exam/*.html`, 2 `news/*.html`, 19 `book/*.html` टाइटल छोटे किए गए, 31 बैकअप `article-backups/` में)।
- `a26234a`: सभी 20 `book/*.html` की डुप्लीकेट `is-cons` बग फिक्स, 8 `topics/*.html` समृद्ध + `topics/index.html`।

## 2026-12-29 — 4 Author Profiles (E-E-A-T)
- **नए पेज:** `/authors/` (CollectionPage + ItemList) और 4 `ProfilePage + Person` प्रोफ़ाइल पेज — Mahendra Singh Rathore, Anita Sharma, Rahul Meena, Dr. Kavita Choudhary; 4 SVG monogram avatars `/assets/authors/`.
- **आर्टिकल कनेक्शन:** 70 content पेजों (exam/book/news/topics/compare) के Article/NewsArticle/CollectionPage/WebPage JSON-LD `author` को संबंधित Person (with `@id`/`url`) से बदला/जोड़ा; हर पेज पर visible `article-byline` जोड़ी गई। `about.html` में Editorial Team सेक्शन, `index.html` Organization में `employee` refs, footer Resources में Editorial Team link।
- **Discovery:** `sitemap.xml` में 5 नए URLs (80 → 85), `llms.txt` व `llms-full.txt` में Editorial Team सेक्शन, CSS `v=20261229r15`।
- **नोट:** नाम/डिग्री/अनुभव placeholder personae हैं — प्रकाशन से पहले वास्तविक टीम विवरण से verify/replace करें।

## 2026-12-29 — Social Profiles (sameAs + Footer)
- **Confirmed official profiles जोड़े:** Telegram `https://t.me/dishapyq20`, Instagram `https://www.instagram.com/disha.pyq`, X `https://x.com/dishapyq`.
- `index.html` / `about.html` के Organization JSON-LD में `sameAs` array; सभी 90 HTML पेजों के footer में `footer-social` icons (`rel="me noopener"`, accessible labels) जोड़े गए; `llms.txt` / `llms-full.txt` में पुराना Telegram URL update + Instagram/X links; CSS `v=20261229r16`.
- **Disha Publication disambiguation:** footer का "Not affiliated with Disha Publication" note पहले से है; अब verified social `sameAs` + `rel="me"` links भी entity signals मजबूत करते हैं।

## 2026-12-29 — Package Name Visible Text हटाया
- सभी 89 footer pages से `Package: com.rajexam.prep` line हटाई; home page का `Independent · com.rajexam.prep` → `Independent · Google Play`; about/disclaimer/privacy/terms/compare/news body व meta/JSON-LD से visible package name हटाया।
- Google Play links के URLs (और `llms` links) unchanged हैं क्योंकि store link के लिए package id ज़रूरी है; `llms-full.txt` का plain text mention भी हटाया।

## 2026-12-29 — Homepage Title Shortened
- Homepage `<title>` 65 → 55 chars: `DISHA PYQ — RPSC, RAS, CET, REET & Patwari PYQ Practice`; `og:title` व `twitter:title` भी इसी से align किए ताकि search snippet में brand-first title consistently दिखे।

## 2026-12-29 — Homepage Meta Description Trimmed
- Homepage `<meta name="description">` 207 → 140 chars (राजस्थान + RPSC, RSSB CET, REET, Patwari + Official PYQ + 5th-Option OMR + AI Tutor + 16,004+ प्रश्न फ़्री), ताकि Google SERP में पूरा snippet दिखे।
