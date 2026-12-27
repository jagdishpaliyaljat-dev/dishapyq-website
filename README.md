# dishapyq-website (Strategy A — Lightweight SEO Website)

DISHA PYQ की अलग, हल्की और तेज़ SEO वेबसाइट (**`dishapyq.online`**), जबकि पूरा इंटरैक्टिव वेब ऐप/PWA (`Disha-Android-App`) **`app.dishapyq.online`** पर चलता है।

## शामिल फ़ाइलें
- `index.html` — द्विभाषी (हिन्दी/English) मुख्य SEO लैंडिंग पेज + इंटरैक्टिव 5th-Option (E) OMR डेमो + JSON-LD Schema
- `styles.css` — "The Focused Study Desk" डिज़ाइन सिस्टम (Daylight / Charcoal Ink / AMOLED Black)
- `app.js` — भाषा टॉगल, थीम स्विचर, मोबाइल मेन्यू और OMR डेमो
- `about.html`, `pricing.html`, `contact.html`, `privacy-policy.html`, `terms-of-service.html`, `disclaimer.html`, `404.html`
- `compare/` — `dishapyq-vs-tayari24.html`, `dishapyq-vs-testline.html`, `index.html`
- `_redirects` — सभी ऐप रूट्स (`/pyq-vault`, `/live-tests`, `/topics`, `/exam/*`, `/ai-notes`, `/admin`, `/profile` आदि) को `301` से `https://app.dishapyq.online/...` पर भेजता है
- `_headers` — सिक्योरिटी व कैशिंग हेडर्स
- `robots.txt`, `sitemap.xml`, `llms.txt`, `app-ads.txt`, `dishapyq-indexnow-2026.txt`
- `sitemap-existing.xml` — बैकअप रेफ़रेंस (पुराने 73 इंडेक्स्ड URLs)

## ⚠️ लाइव स्विच करने से पहले ज़रूरी SEO नोट
मौजूदा `dishapyq.online` साइटमैप (`sitemap-existing.xml`) में `/news/*` के **36+ Exam Guide आर्टिकल्स** पहले से Google में इंडेक्स्ड हैं।  
इसलिए लाइव `dishapyq.online` को इस नए प्रोजेक्ट पर स्विच करने से पहले:
1. नए **`dishapyq-website`** को पहले `dishapyq-website.pages.dev` पर डिप्लॉय और चेक करें।
2. अपने पुराने `Disha-Android-App` के `/news/*` आर्टिकल HTML पेजेज़ को `news/` में माइग्रेट करें (या `dishapyq-website` के `sitemap.xml` में जोड़ें) ताकि Google Search Console ट्रैफ़िक न गिरे।
3. **`Disha-Android-App`** को **`app.dishapyq.online`** वाले Pages प्रोजेक्ट (`dishapyq` या नया `dishapyq-app`) पर रखें और उस पर `X-Robots-Tag: noindex, nofollow` लगाएँ।
4. Supabase Redirect URLs और Cashfree Allowed Domains में `https://app.dishapyq.online` वेरिफ़ाई करें।

## Cloudflare Pages डिप्लॉय (Zero Build Step)
- Framework preset: **None**
- Build command: *(खाली)*
- Build output directory: `/` (या इस फ़ोल्डर को सीधे **Upload assets** / GitHub repo से कनेक्ट करें)
