# नया Exam Guide (`/news/`) कैसे जोड़ें

यह छोटा गाइड बताता है कि **`dishapyq.online/news/`** में एक नया SEO आर्टिकल कैसे जोड़ें।

---

## Step 1: Thumbnail Image जोड़ें
- इमेज को `images/news/<your-slug>.jpg` में रखें (recommended: `1200×630`, < 150 KB)।

## Step 2: Article HTML फ़ाइल बनाएँ
- किसी भी मौजूदा गाइड (जैसे `news/reet-level-1-previous-year-papers-hindi.html`) की कॉपी बनाकर `news/<your-slug>.html` नाम दें।
- नीचे दी चीज़ें अपडेट करें:
  1. `<title>`, `<meta name="description">`, `<link rel="canonical" href="https://dishapyq.online/news/<your-slug>">`
  2. `og:title`, `og:description`, `og:url`, `og:image`, और `twitter:*` टैग्स
  3. JSON-LD (`NewsArticle`, `BreadcrumbList`, `FAQPage`)
  4. `<h1>`, lead paragraph, `<figure class="article-hero-img">`, और `<article class="article-prose">` का कंटेंट
  5. *Internal App Links:* PYQ Vault, Topics, Mock Tests, Exam Pages के लिए **`https://app.dishapyq.online/...`** लिंक यूज़ करें।

## Step 3: `news/index.html` में कार्ड जोड़ें
`<div class="guide-grid" id="guideGrid">` के अंदर सबसे ऊपर नया `<a class="guide-card">` ब्लॉक जोड़ें:
```html
<a class="guide-card" href="/news/<your-slug>" data-search="exam keywords in lowercase">
  <div class="guide-thumb"><img src="/images/news/<your-slug>.jpg" alt="Title" loading="lazy" decoding="async" /></div>
  <div class="guide-body">
    <div class="guide-date">2026-12-27</div>
    <h3>आर्टिकल का शीर्षक</h3>
    <p>1–2 लाइन का छोटा सारांश।</p>
  </div>
</a>
```

## Step 4: `sitemap.xml` अपडेट करें
`</urlset>` से पहले नया URL जोड़ें:
```xml
  <url>
    <loc>https://dishapyq.online/news/<your-slug></loc>
    <lastmod>2026-12-27</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.8</priority>
  </url>
```

## Step 5: Push & Auto-Deploy
```bash
git add news/ images/news/ sitemap.xml
git commit -m "content: add <your-slug> exam guide"
git push origin main
```
GitHub Actions अपने-आप **`https://dishapyq.online/news/<your-slug>`** लाइव कर देगा।
