# DISHA PYQ (`dishapyq.online`) — SEO Changelog

> इस लॉग का उद्देश्य Google Search Status Dashboard की अपडेट तारीख़ों और GSC प्रदर्शन ग्राफ़ के साथ हर बड़े वेबसाइट परिवर्तन का सटीक मिलान रखना है।

## 2026-12-28 (Branch `seo/batch-2026-12-28` — P1 Technical Fixes Ready for Review)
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
