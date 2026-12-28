# SEO Strategy Foundation (Module 1) — `dishapyq.online` (2026-12-28)

## 1. Clear SEO Goal
- **प्राथमिक लक्ष्य:** राजस्थान की प्रतियोगी परीक्षाओं (RPSC / RSSB / BSER / High Court) के लिए **उच्च-विश्वास ऑर्गेनिक ट्रैफ़िक**, **Google AI Overviews / AI Mode व Bing साइटेशन**, और **`dishapyq.online` → `app.dishapyq.online` / Google Play (`com.rajexam.prep`)** पर उच्च-इंटेंट छात्र नेविगेशन (CTR, Dwell Time, रिटेंशन)।
- **द्वितीयक / मोनेटाइज़ेशन लक्ष्य:** मुख्य अभ्यास 100% मुफ़्त (₹0) रखते हुए `app.dishapyq.online` पर वैकल्पिक **Cashfree VIP Pass** कन्वर्ज़न व Android ऐप इंस्टॉल (GA4 Key Events: `open_webapp_click`, `playstore_click`)।

## 2. Focused Niche (ब्रॉड नहीं — सटीक)
- **केवल राजस्थान प्रतियोगी परीक्षाएँ:** RPSC (RAS, Police SI, 1st/2nd Grade Teacher, EO/RO, Assistant Professor), RSSB / RSMSSB (CET 12th & Graduate, Patwari, VDO, LDC, Animal Attendant, Jr. Accountant, Lab Assistant, Stenographer, Forest Guard, Forester, Informatics Assistant, Agriculture Supervisor, Women Supervisor, Hostel Superintendent, 4th Grade, REET Mains), BSER (REET Level 1 & 2), High Court LDC, Rajasthan Police Constable, VMOU RSCIT, BSTC, PTET।
- **सख़्त सीमा:** SSC, UPSC, Odisha (`OPSC`), Punjab (`PSSSB`) जैसे गैर-राजस्थान या बहुत ब्रॉड टॉपिक्स इस वेबसाइट पर नहीं जोड़े जाएँगे।

## 3. Target Audience Persona (कंटेंट टोन तय करने हेतु)
| आयाम | प्रोफ़ाइल |
| :--- | :--- |
| **उम्र व शिक्षा** | 18–32 वर्ष; 12वीं पास, स्नातक (B.A./B.Sc./B.Com./B.Tech) और बी.एड./डी.एल.एड. अभ्यर्थी |
| **भौगोलिक संदर्भ** | राजस्थान के शहरी (जयपुर, जोधपुर, कोटा, उदयपुर, सीकर, बीकानेर, अजमेर) और ग्रामीण/कस्बाई छात्र |
| **तैयारी का स्तर** | शुरुआती (सिलेबस/बुकलिस्ट खोजने वाले), इंटरमीडिएट (विषय-वार PYQ हल करने वाले), रिपीटर (कट-ऑफ़, वेटेज व 5th-Option E गलती सुधारने वाले) |
| **डिवाइस व नेटवर्क** | **मोबाइल-फ़र्स्ट** (अधिकांश Android फ़ोन, 4G/5G डेटा); कम क्लटर, तेज़ लोड और स्क्रॉलेबल टेबल अनिवार्य |
| **भाषा अपेक्षा** | सरल हिंदी / स्वाभाविक Hinglish (`Syllabus`, `Cut-off`, `Admit Card`, `PYQ`, `TSP/Non-TSP`) — लगभग **8वीं कक्षा जैसी पठनीय सरल शब्दावली**, भारी औपचारिक किताबी हिंदी नहीं |
| **मुख्य समस्या (Pain Points)** | (1) पुराने/अपुष्ट कट-ऑफ़ और अफ़वाह तारीख़ें, (2) 5th Option (E) व 10% खाली प्रश्न नियम की उलझन, (3) भारी/पेड ऐप्स, (4) यह न जानना कि कौन-से विषय ज़्यादा पूछे जाते हैं |

## 4. Brand Discovery & Entity Disambiguation Check ⚠️ (बड़ा अवसर!)
- **खोज परिणाम तथ्य:** `"dishapyq"` के सोशल सर्च में Google अभी भी **`Disha Publication` (`dishapublication.com`)** को दिखा रहा है।
- **रिपॉज़िटरी जाँच (सभी 85 HTML फ़ाइलें):**
  - `index.html` के `Organization` JSON-LD में **`sameAs` एरे मौजूद नहीं है**।
  - पूरी साइट के HTML/फुटर में **Telegram (`t.me/...`), YouTube, Instagram, X/Twitter, LinkedIn या Facebook में से 0 लिंक** लगे हैं — केवल `play.google.com` लिंक है! (`llms-full.txt` में `t.me/disha2020_official` लिखा है, पर साइट पर लिंक नहीं है।)
- **सुधार सिफ़ारिश (आपकी पुष्टि के बाद):**
  1. केवल अपने **असली, सक्रिय, वेरिफ़ाइड** सोशल प्रोफ़ाइल URLs (Telegram, YouTube, Instagram, X/LinkedIn, Product Hunt, Google Play) कन्फ़र्म करें।
  2. उन्हें `index.html` के `Organization` JSON-LD के **`sameAs`** में और साइट फ़ुटर में जोड़ें ताकि Google को स्पष्ट ब्रांड एंटिटी सिग्नल मिले और नए पेजों की डिस्कवरी तेज़ हो।
  3. हर प्रोफ़ाइल के bio में स्पष्ट लिखें: *"Independent Rajasthan PYQ Practice Platform — Not affiliated with Disha Publication."*
