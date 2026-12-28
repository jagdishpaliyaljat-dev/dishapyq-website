(() => {
  const root = document.documentElement;

  // Silently remove legacy PWA Service Worker & Workbox precaches left over from before the app.dishapyq.online split
  (function cleanupLegacyPwaCaches() {
    try {
      let hadController = Boolean(navigator.serviceWorker && navigator.serviceWorker.controller);
      if ('serviceWorker' in navigator) {
        navigator.serviceWorker.getRegistrations().then((regs) => {
          if (!regs.length) return;
          Promise.all(regs.map((r) => r.unregister())).then(() => {
            if (hadController && !sessionStorage.getItem('dishapyq-sw-cleaned')) {
              sessionStorage.setItem('dishapyq-sw-cleaned', '1');
              window.location.reload();
            }
          });
        }).catch(() => {});
      }
      if ('caches' in window) {
        caches.keys().then((keys) => {
          keys.forEach((k) => {
            if (/workbox|precache|dishapyq|vite-pwa|runtime/i.test(k)) {
              caches.delete(k).catch(() => {});
            }
          });
        }).catch(() => {});
      }
    } catch {}
  })();

  function enforceLightTheme() {
    root.setAttribute('data-theme', 'light');
    root.style.colorScheme = 'light only';
    try { localStorage.setItem('dishapyq-theme', 'light'); } catch {}
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) metaTheme.setAttribute('content', '#FAF8F4');
  }

  function applyLang(l) {
    const valid = l === 'en' ? 'en' : 'hi';
    root.setAttribute('data-lang', valid);
    root.setAttribute('lang', valid);
    try { localStorage.setItem('dishapyq-lang', valid); } catch {}
    document.querySelectorAll('[data-set-lang]').forEach((el) => {
      const active = el.getAttribute('data-set-lang') === valid;
      el.classList.toggle('is-active', active);
      el.setAttribute('aria-pressed', active ? 'true' : 'false');
    });
    if (typeof window.__omrRefreshLang === 'function') {
      window.__omrRefreshLang(valid);
    }
    if (typeof window.__pickerRefreshLang === 'function') {
      window.__pickerRefreshLang(valid);
    }
    if (typeof window.__stickyBarRefreshLang === 'function') {
      window.__stickyBarRefreshLang(valid);
    }
  }

  function detectActiveDockKey() {
    const path = window.location.pathname || '/';
    if (path.startsWith('/news')) return 'guides';
    if (path.startsWith('/exam') || path.startsWith('/topics')) return 'exams';
    if (path.startsWith('/pricing')) return 'pricing';
    if (path.startsWith('/compare')) return 'compare';
    return 'home';
  }

  function mountPillDock() {
    if (document.querySelector('.pill-dock')) return;
    const active = detectActiveDockKey();
    const items = [
      {
        key: 'home',
        href: '/',
        label: 'Home',
        icon: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5.5v-6.5h-5V21H4a1 1 0 0 1-1-1z"/></svg>',
      },
      {
        key: 'exams',
        href: '/exams/',
        label: 'Atlas',
        icon: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="4" y="4" width="16" height="16" rx="3"/><path d="M8 9h8M8 13h5M8 17h3"/></svg>',
      },
      {
        key: 'guides',
        href: '/news/',
        label: 'Guides',
        icon: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v16H6.5A2.5 2.5 0 0 0 4 21z"/><path d="M4 19a2 2 0 0 1 2-2h14"/></svg>',
      },
      {
        key: 'pricing',
        href: '/pricing',
        label: 'Pricing',
        icon: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3l2.6 5.3 5.9.9-4.2 4.1 1 5.8L12 16.3l-5.3 2.8 1-5.8-4.2-4.1 5.9-.9z"/></svg>',
      },
      {
        key: 'app',
        href: 'https://app.dishapyq.online',
        label: 'App',
        icon: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 17 17 7M9 7h8v8"/></svg>',
      },
    ];

    const nav = document.createElement('nav');
    nav.className = 'pill-dock';
    nav.setAttribute('aria-label', 'Quick navigation');
    nav.innerHTML = items.map((item) => {
      const isCurrent = item.key === active;
      return `<a class="pill-dock-item${isCurrent ? ' is-active' : ''}" href="${item.href}"${isCurrent ? ' aria-current="page"' : ''} aria-label="${item.label}">${item.icon}<span class="dock-label">${item.label}</span></a>`;
    }).join('');
    document.body.appendChild(nav);
  }

  function enhanceArticlePage() {
    const prose = document.querySelector('.article-prose');
    if (!prose) return;

    if (!document.querySelector('.reading-progress')) {
      const bar = document.createElement('div');
      bar.className = 'reading-progress';
      bar.setAttribute('aria-hidden', 'true');
      document.body.prepend(bar);
      const updateBar = () => {
        const rect = prose.getBoundingClientRect();
        const total = Math.max(1, prose.offsetHeight - window.innerHeight * 0.5);
        const passed = Math.min(total, Math.max(0, -rect.top + 96));
        bar.style.width = `${(passed / total) * 100}%`;
      };
      window.addEventListener('scroll', updateBar, { passive: true });
      updateBar();
    }

    const path = window.location.pathname || '';
    const isLongGuide = (path.startsWith('/news/') && path !== '/news/' && path !== '/news/index.html')
      || (path.startsWith('/exam/') && path !== '/exam/' && path !== '/exam/index.html');
    if (!isLongGuide) return;

    const words = (prose.textContent || '').trim().split(/\s+/).filter(Boolean).length;
    const mins = Math.max(2, Math.round(words / 210));
    const headerBadge = document.querySelector('.article-header .badge');
    if (headerBadge && !document.querySelector('.read-meta')) {
      const meta = document.createElement('span');
      meta.className = 'read-meta';
      meta.textContent = `· ${mins} min read`;
      headerBadge.after(meta);
    }

    const headings = Array.from(prose.querySelectorAll('h2'));
    if (headings.length >= 3 && !document.querySelector('.toc-box') && !document.querySelector('.toc-collapse')) {
      const items = headings.map((h, i) => {
        if (!h.id) {
          const slug = `sec-${i + 1}-${(h.textContent || '').toLowerCase().replace(/[^a-z0-9\u0900-\u097f]+/g, '-').replace(/^-|-$/g, '').slice(0, 42)}`;
          h.id = slug || `sec-${i + 1}`;
        }
        return `<li><a href="#${h.id}">${(h.textContent || '').trim()}</a></li>`;
      }).join('');
      if (path.startsWith('/exam/')) {
        const toc = document.createElement('details');
        toc.className = 'toc-collapse';
        toc.innerHTML = `<summary>Jump to any section (${headings.length})</summary><ol class="toc-list">${items}</ol>`;
        prose.before(toc);
      } else {
        const toc = document.createElement('nav');
        toc.className = 'toc-box';
        toc.setAttribute('aria-label', 'Table of contents');
        toc.innerHTML = `<p class="toc-title">On this page</p><ol class="toc-list">${items}</ol>`;
        prose.before(toc);
      }
    }
  }

  function initOmrSimulator() {
    const card = document.getElementById('omrSimulator');
    if (!card) return;

    const questions = [
      {
        tag: { hi: 'राजस्थान भूगोल · PYQ', en: 'Raj. Geography · PYQ' },
        q: {
          hi: 'क्षेत्रफल की दृष्टि से राजस्थान का सबसे बड़ा ज़िला कौन-सा है?',
          en: 'Which is the largest district of Rajasthan by area?',
        },
        opts: [
          { letter: 'A', hi: 'बाड़मेर', en: 'Barmer', status: 'wrong' },
          { letter: 'B', hi: 'जैसलमेर', en: 'Jaisalmer', status: 'correct' },
          { letter: 'C', hi: 'बीकानेर', en: 'Bikaner', status: 'wrong' },
          { letter: 'D', hi: 'जोधपुर', en: 'Jodhpur', status: 'wrong' },
          { letter: 'E', hi: 'अनुत्तरित प्रश्न (Skip — 0 अंक)', en: 'Not attempted (Skip — 0 marks)', status: 'skip' },
        ],
        explain: {
          correct: {
            hi: 'सही (+1)! जैसलमेर क्षेत्रफल के अनुसार राजस्थान का सबसे बड़ा ज़िला (38,401 वर्ग किमी) है।',
            en: 'Correct (+1)! Jaisalmer is the largest district of Rajasthan by area (38,401 sq km).',
          },
          wrong: {
            hi: 'गलत (−1/3)। सही उत्तर (B) जैसलमेर है — अनिश्चित हों तो Option (E) भरें।',
            en: 'Wrong (−1/3). Correct answer is (B) Jaisalmer — pick Option (E) when unsure.',
          },
          skip: {
            hi: 'Option (E) चुना — 0 अंक कटौती। RPSC/RSSB नियम के तहत सुरक्षित!',
            en: 'Option (E) filled — 0 marks penalty. Safe under RPSC/RSSB rules!',
          },
        },
      },
      {
        tag: { hi: 'राजस्थान इतिहास · PYQ', en: 'Raj. History · PYQ' },
        q: {
          hi: 'हल्दीघाटी का ऐतिहासिक युद्ध किस वर्ष लड़ा गया था?',
          en: 'In which year was the historic Battle of Haldighati fought?',
        },
        opts: [
          { letter: 'A', hi: '1527 ई.', en: '1527 CE', status: 'wrong' },
          { letter: 'B', hi: '1568 ई.', en: '1568 CE', status: 'wrong' },
          { letter: 'C', hi: '1576 ई.', en: '1576 CE', status: 'correct' },
          { letter: 'D', hi: '1582 ई.', en: '1582 CE', status: 'wrong' },
          { letter: 'E', hi: 'अनुत्तरित प्रश्न (Skip — 0 अंक)', en: 'Not attempted (Skip — 0 marks)', status: 'skip' },
        ],
        explain: {
          correct: {
            hi: 'सही (+1)! हल्दीघाटी का युद्ध 18 जून 1576 को महाराणा प्रताप व मुग़ल सेना के बीच हुआ।',
            en: 'Correct (+1)! The Battle of Haldighati took place in June 1576 between Maharana Pratap and Mughal forces.',
          },
          wrong: {
            hi: 'गलत (−1/3)। सही उत्तर (C) 1576 ई. है (1527 खानवा, 1582 दिवेर)।',
            en: 'Wrong (−1/3). Correct answer is (C) 1576 CE (1527 Khanwa, 1582 Dewair).',
          },
          skip: {
            hi: 'Option (E) चुना — 0 अंक कटौती और 10% खाली नियम से बचाव!',
            en: 'Option (E) filled — 0 penalty and protected from the 10% blank-question rule!',
          },
        },
      },
      {
        tag: { hi: 'OMR नियम · RPSC/RSSB', en: 'OMR Rule · RPSC/RSSB' },
        q: {
          hi: 'कितने प्रतिशत से अधिक प्रश्न खाली छोड़ने पर अभ्यर्थी अयोग्य हो सकता है?',
          en: 'Leaving more than what percentage of questions blank risks disqualification?',
        },
        opts: [
          { letter: 'A', hi: '5% से अधिक', en: 'More than 5%', status: 'wrong' },
          { letter: 'B', hi: '10% से अधिक', en: 'More than 10%', status: 'correct' },
          { letter: 'C', hi: '15% से अधिक', en: 'More than 15%', status: 'wrong' },
          { letter: 'D', hi: '20% से अधिक', en: 'More than 20%', status: 'wrong' },
          { letter: 'E', hi: 'अनुत्तरित प्रश्न (Skip — 0 अंक)', en: 'Not attempted (Skip — 0 marks)', status: 'skip' },
        ],
        explain: {
          correct: {
            hi: 'सही (+1)! 10% से अधिक प्रश्नों पर कोई गोला न भरने पर अयोग्यता हो सकती है।',
            en: 'Correct (+1)! Leaving over 10% of questions completely blank risks disqualification.',
          },
          wrong: {
            hi: 'गलत (−1/3)। सही नियम (B) 10% से अधिक है — छोड़ते समय Option (E) भरें।',
            en: 'Wrong (−1/3). Correct answer is (B) more than 10% — always fill Option (E) when skipping.',
          },
          skip: {
            hi: 'Option (E) चुना — सुरक्षित विकल्प (0 अंक)।',
            en: 'Option (E) filled — safe choice (0 marks).',
          },
        },
      },
    ];

    let idx = 0;
    const answers = {};
    const qEl = document.getElementById('omrQuestion');
    const optsWrap = document.getElementById('omrOptions');
    const feedback = document.getElementById('omrFeedback');
    const scoreEl = document.getElementById('omrScore');
    const tagEl = document.getElementById('omrTag');
    const tabs = Array.from(card.querySelectorAll('.omr-tab'));
    const nextBtn = document.getElementById('omrNext');

    function calcScore() {
      let s = 0;
      for (let i = 0; i < questions.length; i += 1) {
        if (answers[i] === 'correct') s += 1;
        else if (answers[i] === 'wrong') s -= 1 / 3;
      }
      return s;
    }

    const feedbackIcons = {
      correct: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg>',
      wrong: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M18 6 6 18M6 6l12 12"/></svg>',
      skip: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3 4 7v6c0 5 3.4 7.8 8 8 4.6-.2 8-3 8-8V7l-8-4z"/><path d="m9 12 2 2 4-4"/></svg>',
    };

    function bumpScore() {
      if (!scoreEl) return;
      scoreEl.classList.remove('is-bump');
      void scoreEl.offsetWidth;
      scoreEl.classList.add('is-bump');
      window.setTimeout(() => scoreEl.classList.remove('is-bump'), 420);
    }

    function switchQuestion(nextIdx) {
      if (nextIdx === idx) return;
      const reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (reduced || !qEl || !optsWrap) {
        idx = nextIdx;
        render();
        return;
      }
      qEl.classList.add('is-switching');
      optsWrap.classList.add('is-switching');
      window.setTimeout(() => {
        idx = nextIdx;
        render();
        qEl.classList.remove('is-switching');
        optsWrap.classList.remove('is-switching');
      }, 150);
    }

    function render() {
      const lang = root.getAttribute('data-lang') || 'hi';
      const item = questions[idx];
      const chosen = answers[idx] || null;
      if (tagEl) tagEl.textContent = item.tag[lang];
      if (qEl) qEl.textContent = item.q[lang];
      if (scoreEl) {
        const s = calcScore();
        scoreEl.textContent = `${lang === 'hi' ? 'स्कोर' : 'Score'}: ${s > 0 ? '+' : ''}${s.toFixed(2)}`;
      }
      tabs.forEach((t, i) => {
        t.classList.toggle('is-active', i === idx);
        t.classList.toggle('is-done', Boolean(answers[i]));
        t.setAttribute('aria-selected', i === idx ? 'true' : 'false');
      });
      if (optsWrap) {
        optsWrap.innerHTML = item.opts.map((opt) => {
          const isPicked = chosen && (
            (chosen === 'skip' && opt.status === 'skip') ||
            (chosen === 'correct' && opt.status === 'correct') ||
            (chosen === 'wrong' && opt.status === 'wrong' && answers[`${idx}-letter`] === opt.letter)
          );
          const skipCls = opt.status === 'skip' ? ' is-skip-row' : '';
          const stateCls = isPicked ? ` is-${opt.status}` : '';
          return `<button type="button" class="omr-opt${skipCls}${stateCls}" data-status="${opt.status}" data-letter="${opt.letter}"><span class="bubble">${opt.letter}</span><span>${opt[lang]}</span></button>`;
        }).join('');
        optsWrap.querySelectorAll('.omr-opt').forEach((btn) => {
          btn.addEventListener('click', () => {
            answers[idx] = btn.dataset.status;
            answers[`${idx}-letter`] = btn.dataset.letter;
            render();
            bumpScore();
          });
        });
      }
      if (feedback) {
        feedback.classList.remove('is-correct', 'is-wrong', 'is-skip');
        if (chosen) {
          feedback.classList.add(`is-${chosen}`);
          feedback.innerHTML = `${feedbackIcons[chosen] || ''}<span>${item.explain[chosen][lang]}</span>`;
        } else {
          feedback.innerHTML = `<span>${lang === 'hi'
            ? 'कोई विकल्प चुनकर 5th-Option (E) नियम लाइव आज़माएँ।'
            : 'Tap any bubble to test the 5th-Option (E) marking rule.'}</span>`;
        }
      }
      if (nextBtn) {
        nextBtn.textContent = idx < questions.length - 1
          ? (lang === 'hi' ? 'अगला प्रश्न →' : 'Next →')
          : (lang === 'hi' ? 'दोबारा शुरू ↺' : 'Restart ↺');
      }
    }

    tabs.forEach((t, i) => t.addEventListener('click', () => switchQuestion(i)));
    if (nextBtn) nextBtn.addEventListener('click', () => switchQuestion((idx + 1) % questions.length));
    window.__omrRefreshLang = render;
    render();
  }

  function initExamPicker() {
    const section = document.getElementById('examPicker');
    if (!section) return;
    const pills = Array.from(section.querySelectorAll('[data-pick-exam]'));
    const panel = document.getElementById('examPathPanel');
    const titleEl = document.getElementById('epTitle');
    const metaEl = document.getElementById('epMeta');
    const guideLink = document.getElementById('epGuideLink');
    const booksEl = document.getElementById('epBooks');
    const ctaSub = document.getElementById('epCtaSub');
    const appLink = document.getElementById('epAppLink');
    const appLabel = document.getElementById('epAppLabel');

    const DATA = {
      ras: {
        title: { hi: 'RPSC RAS', en: 'RPSC RAS' },
        meta: { hi: 'RPSC · 150 प्रश्न / 200 अंक · Pay Level-14', en: 'RPSC · 150 Qs / 200 Marks · Pay Level-14' },
        cta: { hi: 'RAS PYQs हल करें ↗', en: 'Practice RAS PYQs ↗' },
        books: [
          ['RBSE Raj. Adhyayan', '/book/rbse-rajasthan-adhyayan'],
          ['NCERT (6–12)', '/book/ncert-foundation'],
          ['Raj. Economic Review', '/book/rajasthan-economic-review'],
        ],
      },
      'cet-12th': {
        title: { hi: 'CET 12th Level', en: 'CET 12th Level' },
        meta: { hi: 'RSSB · 150 प्रश्न / 300 अंक · 719+ शिफ्ट PYQs', en: 'RSSB · 150 Qs / 300 Marks · 719+ Shift PYQs' },
        cta: { hi: 'CET 12th PYQs हल करें ↗', en: 'Practice CET 12th PYQs ↗' },
        books: [
          ['RBSE Raj. Adhyayan', '/book/rbse-rajasthan-adhyayan'],
          ['Disha 20-20 GK', '/book/disha-20-20-rajasthan-gk'],
          ['Computer RSCIT / Daksh', '/book/computer-rscit-daksh'],
        ],
      },
      'cet-graduate': {
        title: { hi: 'CET Graduate Level', en: 'CET Graduate Level' },
        meta: { hi: 'RSSB · 150 प्रश्न / 300 अंक · L-5 से L-10 पद', en: 'RSSB · 150 Qs / 300 Marks · L-5 to L-10 Posts' },
        cta: { hi: 'CET Grad PYQs हल करें ↗', en: 'Practice CET Grad PYQs ↗' },
        books: [
          ['RBSE Raj. Adhyayan', '/book/rbse-rajasthan-adhyayan'],
          ['Raj. Economic Review', '/book/rajasthan-economic-review'],
          ['Moomal PYQ Review', '/book/moomal-exam-review'],
        ],
      },
      'reet-mains': {
        title: { hi: 'REET Mains (3rd Grade)', en: 'REET Mains (3rd Grade)' },
        meta: { hi: 'RSSB · 150 प्रश्न / 300 अंक · Pay Level-10', en: 'RSSB · 150 Qs / 300 Marks · Pay Level-10' },
        cta: { hi: 'REET Mains PYQs हल करें ↗', en: 'Practice REET Mains ↗' },
        books: [
          ['RBSE Raj. Adhyayan', '/book/rbse-rajasthan-adhyayan'],
          ['Shiksha Manovigyan', '/book/shiksha-manovigyan-psychology'],
          ['Disha 20-20 GK', '/book/disha-20-20-rajasthan-gk'],
        ],
      },
      'reet-level-1': {
        title: { hi: 'REET Level 1 (Class 1–5)', en: 'REET Level 1 (Class 1–5)' },
        meta: { hi: 'BSER · 150 प्रश्न / 150 अंक · पात्रता परीक्षा', en: 'BSER · 150 Qs / 150 Marks · Eligibility Test' },
        cta: { hi: 'REET L1 PYQs हल करें ↗', en: 'Practice REET L1 PYQs ↗' },
        books: [
          ['Shiksha Manovigyan', '/book/shiksha-manovigyan-psychology'],
          ['RBSE Raj. Adhyayan', '/book/rbse-rajasthan-adhyayan'],
          ['Mathuria / RS Aggarwal', '/book/mathuria-rs-aggarwal-maths'],
        ],
      },
      patwar: {
        title: { hi: 'राजस्थान पटवारी (Patwari)', en: 'Rajasthan Patwari' },
        meta: { hi: 'RSSB · 150 प्रश्न / 300 अंक · Pay Level-5', en: 'RSSB · 150 Qs / 300 Marks · Pay Level-5' },
        cta: { hi: 'Patwari PYQs हल करें ↗', en: 'Practice Patwari PYQs ↗' },
        books: [
          ['Disha 20-20 GK', '/book/disha-20-20-rajasthan-gk'],
          ['Raghav Prakash Hindi', '/book/raghav-prakash-hindi'],
          ['Mathuria / RS Aggarwal', '/book/mathuria-rs-aggarwal-maths'],
        ],
      },
      'rssb-ldc': {
        title: { hi: 'RSSB LDC / Jr. Asst.', en: 'RSSB LDC / Jr. Asst.' },
        meta: { hi: 'RSSB · लिखित + टाइपिंग · Pay Level-5', en: 'RSSB · Written + Typing · Pay Level-5' },
        cta: { hi: 'LDC PYQs हल करें ↗', en: 'Practice LDC PYQs ↗' },
        books: [
          ['Raghav Prakash Hindi', '/book/raghav-prakash-hindi'],
          ['Moomal PYQ Review', '/book/moomal-exam-review'],
          ['Computer RSCIT / Daksh', '/book/computer-rscit-daksh'],
        ],
      },
      'police-si': {
        title: { hi: 'Rajasthan Police SI', en: 'Rajasthan Police SI' },
        meta: { hi: 'RPSC · 400 अंक + PET · Pay Level-11', en: 'RPSC · 400 Marks + PET · Pay Level-11' },
        cta: { hi: 'Police SI PYQs हल करें ↗', en: 'Practice Police SI ↗' },
        books: [
          ['Raghav Prakash Hindi', '/book/raghav-prakash-hindi'],
          ['Hindi Granth Akademi', '/book/hindi-granth-akademi-rajasthan'],
          ['Moomal PYQ Review', '/book/moomal-exam-review'],
        ],
      },
    };

    let current = 'ras';
    try {
      const saved = localStorage.getItem('dishapyq-target-exam');
      if (saved && DATA[saved]) current = saved;
    } catch {}

    function render(slug) {
      const d = DATA[slug] || DATA.ras;
      const lang = root.getAttribute('data-lang') || 'hi';
      pills.forEach((p) => {
        const active = p.dataset.pickExam === slug;
        p.classList.toggle('is-active', active);
        p.setAttribute('aria-selected', active ? 'true' : 'false');
      });
      if (titleEl) titleEl.textContent = d.title[lang];
      if (metaEl) metaEl.textContent = d.meta[lang];
      if (guideLink) guideLink.setAttribute('href', `/exam/${slug}`);
      if (booksEl) {
        booksEl.innerHTML = d.books.map(([label, href]) => `<a href="${href}">${label}</a>`).join('');
      }
      if (ctaSub) {
        ctaSub.textContent = lang === 'hi'
          ? '5th-Option (E) OMR नियम व AI स्पष्टीकरण के साथ।'
          : 'With 5th-Option (E) OMR checks & AI explanations.';
      }
      if (appLink) appLink.setAttribute('href', `https://app.dishapyq.online/exam/${slug}`);
      if (appLabel) appLabel.textContent = d.cta[lang];
    }

    function select(slug) {
      if (!DATA[slug] || slug === current) return;
      current = slug;
      try { localStorage.setItem('dishapyq-target-exam', slug); } catch {}
      const reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (reduced || !panel) {
        render(slug);
        return;
      }
      panel.classList.add('is-switching');
      window.setTimeout(() => {
        render(slug);
        panel.classList.remove('is-switching');
      }, 110);
    }

    pills.forEach((p) => p.addEventListener('click', () => select(p.dataset.pickExam)));
    window.__pickerRefreshLang = () => render(current);
    render(current);
  }

  function initExamFilters() {
    const grid = document.getElementById('examGrid');
    const pills = Array.from(document.querySelectorAll('[data-exam-filter]'));
    if (!grid || !pills.length) return;
    const cards = Array.from(grid.querySelectorAll('.exam-card'));
    pills.forEach((pill) => {
      pill.addEventListener('click', () => {
        const filter = pill.getAttribute('data-exam-filter');
        pills.forEach((p) => p.classList.toggle('is-active', p === pill));
        cards.forEach((c) => {
          const cat = c.getAttribute('data-cat') || 'all';
          c.style.display = (filter === 'all' || cat === filter) ? '' : 'none';
        });
      });
    });
  }

  function initGuideFilters() {
    const grid = document.getElementById('guideGrid');
    const input = document.getElementById('guideSearch');
    const pills = Array.from(document.querySelectorAll('.filter-pill[data-filter]'));
    const countEl = document.getElementById('guideCount');
    const emptyEl = document.getElementById('guideEmpty');
    const resetBtn = document.getElementById('guideReset');
    if (!grid) return;

    const cards = Array.from(grid.querySelectorAll('.guide-card'));
    let activeCat = 'all';

    function applyFilter() {
      const q = input ? input.value.trim().toLowerCase() : '';
      let visible = 0;
      cards.forEach((c) => {
        const hay = (c.dataset.search || c.textContent || '').toLowerCase();
        const catMatch = activeCat === 'all' || hay.includes(activeCat);
        const searchMatch = !q || hay.includes(q);
        const show = catMatch && searchMatch;
        c.style.display = show ? '' : 'none';
        if (show) visible += 1;
      });
      if (countEl) countEl.textContent = `Showing ${visible} of ${cards.length} guides`;
      if (emptyEl) emptyEl.classList.toggle('is-visible', visible === 0);
    }

    if (input) input.addEventListener('input', applyFilter);
    pills.forEach((pill) => {
      pill.addEventListener('click', () => {
        pills.forEach((p) => p.classList.remove('is-active'));
        pill.classList.add('is-active');
        activeCat = (pill.dataset.filter || 'all').toLowerCase();
        applyFilter();
      });
    });
    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        if (input) input.value = '';
        activeCat = 'all';
        pills.forEach((p) => p.classList.toggle('is-active', p.dataset.filter === 'all'));
        applyFilter();
      });
    }
    if (pills.length || countEl) applyFilter();
  }

  enforceLightTheme();
  const savedLang = (() => { try { return localStorage.getItem('dishapyq-lang'); } catch { return null; } })();
  const initialLang = root.getAttribute('data-default-lang') || savedLang || 'hi';
  applyLang(savedLang || initialLang);

  document.addEventListener('DOMContentLoaded', () => {
    enforceLightTheme();

    document.querySelectorAll('[data-set-lang]').forEach((el) => {
      el.addEventListener('click', () => applyLang(el.getAttribute('data-set-lang')));
    });

    const mobileBtn = document.getElementById('mobileMenu');
    const navLinks = document.getElementById('navLinks');
    if (mobileBtn && navLinks) {
      const setOpen = (open) => {
        navLinks.classList.toggle('open', open);
        mobileBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
      };
      mobileBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        setOpen(!navLinks.classList.contains('open'));
      });
      navLinks.querySelectorAll('a').forEach((a) => {
        a.addEventListener('click', () => setOpen(false));
      });
      document.addEventListener('click', (e) => {
        if (navLinks.classList.contains('open') && !navLinks.contains(e.target) && e.target !== mobileBtn) {
          setOpen(false);
        }
      });
      document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') setOpen(false);
      });
    }

    // Sticky header elevation state (keeps mobile hero completely unobstructed — no overlapping pill-dock)
    const siteHeader = document.querySelector('.site-header');
    if (siteHeader) {
      const onScrollHeader = () => siteHeader.classList.toggle('is-scrolled', window.scrollY > 12);
      window.addEventListener('scroll', onScrollHeader, { passive: true });
      onScrollHeader();
    }
    enhanceArticlePage();
    initOmrSimulator();
    initExamPicker();
    initExamFilters();
    initGuideFilters();
    initAtlasTabs();
    initStickyPyqBar();
    trackRecentlyViewedExam();
    initAtlasDirectory();
    initEligibilityChecker();
    initCountdowns();
    initExamCompare();
    trackRecentlyViewedBook();
    initBookAtlasDirectory();
    initBookFinder();
    initBookCompare();
  });

  // Live Exam Countdown Pills (only on real declared/tentative dates)
  function initCountdowns() {
    document.querySelectorAll('[data-countdown-date]').forEach((el) => {
      const target = new Date(el.getAttribute('data-countdown-date'));
      if (Number.isNaN(target.getTime())) return;
      const diffDays = Math.ceil((target.getTime() - Date.now()) / 86400000);
      const label = el.getAttribute('data-countdown-label') || 'Exam';
      if (diffDays > 0) {
        el.textContent = `⏳ ${diffDays} days left · ${label}`;
      } else if (diffDays >= -2) {
        el.textContent = `● Live Window · ${label}`;
      } else {
        el.textContent = `✓ Completed · ${label}`;
      }
    });
  }

  // Interactive Eligibility Checker ("मैं कौन-कौन से एग्जाम दे सकता हूँ?") on /exams/
  function initEligibilityChecker() {
    const form = document.getElementById('eligChecker');
    const out = document.getElementById('eligResult');
    if (!form || !out) return;
    const qualSel = document.getElementById('eligQual');
    const ageInput = document.getElementById('eligAge');
    const cetSel = document.getElementById('eligCet');

    const RULES = [
      { slug: 'rscit', name: 'RSCIT (VMOU)', minQ: 10, minAge: 14, maxAge: 99, req: 'none' },
      { slug: 'cet-12th', name: 'CET 12th Level', minQ: 12, minAge: 18, maxAge: 40, req: 'none' },
      { slug: 'police-constable', name: 'Police Constable', minQ: 12, minAge: 18, maxAge: 28, req: 'cet12' },
      { slug: 'rssb-ldc', name: 'RSSB LDC / Jr. Asst.', minQ: 12, minAge: 18, maxAge: 40, req: 'cet12' },
      { slug: 'reet-level-1', name: 'REET Level 1 (D.El.Ed)', minQ: 12, minAge: 18, maxAge: 99, req: 'none' },
      { slug: 'cet-graduate', name: 'CET Graduate Level', minQ: 15, minAge: 18, maxAge: 40, req: 'none' },
      { slug: 'ras', name: 'RPSC RAS', minQ: 15, minAge: 21, maxAge: 40, req: 'none' },
      { slug: 'patwar', name: 'Rajasthan Patwari', minQ: 15, minAge: 18, maxAge: 40, req: 'cetgrad' },
      { slug: 'vdo', name: 'RSSB VDO', minQ: 15, minAge: 18, maxAge: 40, req: 'cetgrad' },
      { slug: 'high-court-ldc', name: 'High Court LDC', minQ: 15, minAge: 18, maxAge: 40, req: 'none' },
      { slug: 'police-si', name: 'Police SI (RPSC)', minQ: 15, minAge: 20, maxAge: 25, req: 'none' },
      { slug: 'reet-level-2', name: 'REET Level 2 (B.Ed)', minQ: 15, minAge: 18, maxAge: 99, req: 'none' },
      { slug: 'reet-mains', name: 'REET Mains (3rd Grade)', minQ: 15, minAge: 18, maxAge: 40, req: 'reet' },
      { slug: '2nd-grade-teacher', name: '2nd Grade Teacher (B.Ed)', minQ: 15, minAge: 18, maxAge: 40, req: 'none' },
      { slug: 'computer-instructor', name: 'Computer Instructor (CS/IT)', minQ: 15, minAge: 18, maxAge: 40, req: 'none' },
      { slug: 'animal-attendant', name: 'Animal Attendant (पशु परिचर)', minQ: 10, minAge: 18, maxAge: 40, req: 'none' },
      { slug: 'rajasthan-4th-grade', name: 'Rajasthan 4th Grade (Group-D)', minQ: 10, minAge: 18, maxAge: 40, req: 'none' },
      { slug: 'forest-guard', name: 'Forest Guard (वनरक्षक)', minQ: 10, minAge: 18, maxAge: 40, req: 'none' },
      { slug: 'forester', name: 'Forester (वनपाल)', minQ: 12, minAge: 18, maxAge: 40, req: 'cet12' },
      { slug: 'bstc', name: 'BSTC / Pre D.El.Ed', minQ: 12, minAge: 16, maxAge: 28, req: 'none' },
      { slug: 'ptet', name: 'PTET (B.Ed Entrance)', minQ: 12, minAge: 16, maxAge: 99, req: 'none' },
      { slug: 'lab-assistant', name: 'Lab Assistant', minQ: 12, minAge: 18, maxAge: 40, req: 'none' },
      { slug: 'stenographer', name: 'RSSB Stenographer / PA', minQ: 12, minAge: 18, maxAge: 40, req: 'none' },
      { slug: 'agriculture-supervisor', name: 'Agriculture Supervisor', minQ: 12, minAge: 18, maxAge: 40, req: 'none' },
      { slug: 'hostel-superintendent', name: 'Hostel Superintendent', minQ: 12, minAge: 18, maxAge: 40, req: 'cet12' },
      { slug: 'junior-accountant', name: 'Junior Accountant & TRA', minQ: 15, minAge: 21, maxAge: 40, req: 'cetgrad' },
      { slug: 'women-supervisor', name: 'Women Supervisor', minQ: 15, minAge: 18, maxAge: 40, req: 'cetgrad' },
      { slug: 'informatics-assistant', name: 'Informatics Assistant (IA)', minQ: 15, minAge: 21, maxAge: 40, req: 'none' },
      { slug: 'eo-ro', name: 'RPSC EO / RO', minQ: 15, minAge: 18, maxAge: 40, req: 'none' },
      { slug: 'rpsc-assistant-professor', name: 'RPSC Assistant Professor (PG+NET)', minQ: 17, minAge: 21, maxAge: 40, req: 'none' },
      { slug: '1st-grade-teacher', name: '1st Grade Teacher (PG+B.Ed)', minQ: 17, minAge: 21, maxAge: 40, req: 'none' },
    ];

    function runCheck() {
      const qVal = parseInt(qualSel.value, 10) || 12;
      const age = parseInt(ageInput.value, 10) || 22;
      const pass = cetSel.value;
      const ok = RULES.filter((r) => {
        if (qVal < r.minQ) return false;
        if (age < r.minAge || age > r.maxAge) return false;
        if (r.req === 'cet12' && pass !== 'cet12' && pass !== 'all') return false;
        if (r.req === 'cetgrad' && pass !== 'cetgrad' && pass !== 'all') return false;
        if (r.req === 'reet' && pass !== 'reet' && pass !== 'all') return false;
        return true;
      });
      if (!ok.length) {
        out.innerHTML = '<p class="elig-result-title">इस आयु/योग्यता में कोई सीधा मिलान नहीं — आरक्षित वर्ग आयु छूट हेतु आधिकारिक अधिसूचना देखें।</p>';
        return;
      }
      out.innerHTML = `<p class="elig-result-title">आप <strong>${ok.length} परीक्षाओं</strong> के लिए संभावित रूप से पात्र हैं (सामान्य आयु मानदंड):</p>`
        + '<div class="elig-chips">'
        + ok.map((r) => `<a class="chip-btn" href="/exam/${r.slug}">${r.name} →</a>`).join('')
        + '</div>';
    }

    form.addEventListener('submit', (e) => { e.preventDefault(); runCheck(); });
    [qualSel, ageInput, cetSel].forEach((el) => el.addEventListener('change', runCheck));
    ageInput.addEventListener('input', runCheck);
    runCheck();
  }

  // Sticky Dossier Tabs + Scrollspy (Exam Atlas)
  function initAtlasTabs() {
    const bar = document.querySelector('.atlas-tabs');
    if (!bar) return;
    const wrap = bar.closest('.atlas-tabs-wrap');
    const links = Array.from(bar.querySelectorAll('.atlas-tab[href^="#"]'));
    const pairs = links
      .map((a) => {
        const target = document.querySelector(a.getAttribute('href'));
        return target ? { a, target, id: target.id } : null;
      })
      .filter(Boolean);
    if (!pairs.length) return;

    let currentId = pairs[0].id;
    let clickLockUntil = 0;

    const scrollTabIntoBar = (el) => {
      if (bar.scrollWidth <= bar.clientWidth) return;
      const targetLeft = el.offsetLeft - (bar.clientWidth - el.offsetWidth) / 2;
      bar.scrollTo({ left: Math.max(0, targetLeft), behavior: 'smooth' });
    };

    const setActive = (id, forceScroll) => {
      if (id === currentId && !forceScroll) return;
      currentId = id;
      pairs.forEach((p) => {
        const active = p.id === id;
        p.a.classList.toggle('is-active', active);
        if (active) {
          p.a.setAttribute('aria-current', 'location');
          scrollTabIntoBar(p.a);
        } else {
          p.a.removeAttribute('aria-current');
        }
      });
    };
    pairs[0].a.setAttribute('aria-current', 'location');

    pairs.forEach((p) => {
      p.a.addEventListener('click', () => {
        clickLockUntil = Date.now() + 700;
        setActive(p.id, true);
      });
    });

    let rafPending = false;
    const computeActive = () => {
      rafPending = false;
      if (wrap) {
        wrap.classList.toggle('is-stuck', wrap.getBoundingClientRect().top <= 68);
      }
      if (Date.now() < clickLockUntil) return;
      const nearBottom = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 40;
      if (nearBottom) {
        setActive(pairs[pairs.length - 1].id, false);
        return;
      }
      // Deterministic Scroll-Spy: pick last section whose top crossed 220px threshold
      let chosen = pairs[0].id;
      const threshold = 220;
      for (let i = 0; i < pairs.length; i += 1) {
        if (pairs[i].target.getBoundingClientRect().top <= threshold) {
          chosen = pairs[i].id;
        }
      }
      setActive(chosen, false);
    };

    window.addEventListener('scroll', () => {
      if (!rafPending) {
        rafPending = true;
        window.requestAnimationFrame(computeActive);
      }
    }, { passive: true });
    computeActive();
  }

  // Smart Scroll-Aware Sticky Bottom PYQ Bar + Back-to-Top (exam, book, topic, news articles)
  function initStickyPyqBar() {
    const path = (window.location.pathname || '').replace(/\.html$/, '').replace(/\/$/, '');
    let mode = null;
    let slug = '';
    if (/^\/exam\/([a-z0-9-]+)$/.test(path)) {
      mode = 'exam';
      slug = path.split('/')[2];
    } else if (/^\/book\/([a-z0-9-]+)$/.test(path)) {
      mode = 'book';
      slug = path.split('/')[2];
    } else if (/^\/topics\/([a-z0-9-]+)$/.test(path)) {
      mode = 'topic';
      slug = path.split('/')[2];
    } else if (/^\/news\/([a-z0-9-]+)$/.test(path)) {
      mode = 'news';
      slug = path.split('/')[2];
    }
    if (!mode) return;
    if (document.querySelector('.sticky-pyq-bar')) return;
    try {
      if (sessionStorage.getItem('dishapyq-sticky-dismissed') === '1') return;
    } catch {}

    const rawTitle = (document.querySelector('h1')?.textContent || document.title || 'DISHA PYQ')
      .split('—')[0]
      .split(':')[0]
      .split('|')[0]
      .trim()
      .slice(0, 38);

    const appHref = mode === 'exam'
      ? `https://app.dishapyq.online/exam/${slug}`
      : mode === 'topic'
        ? `https://app.dishapyq.online/topics/${slug}`
        : mode === 'book'
          ? 'https://app.dishapyq.online/pyq-vault'
          : 'https://app.dishapyq.online/live-tests';

    const bar = document.createElement('aside');
    bar.className = 'sticky-pyq-bar';
    bar.setAttribute('aria-label', 'Quick practice bar');
    bar.innerHTML = `
      <div class="sticky-pyq-inner">
        <div class="sticky-pyq-left">
          <img class="sticky-pyq-logo" src="/assets/brand-logo.webp" alt="DISHA PYQ" width="38" height="28" />
          <div class="sticky-pyq-meta">
            <strong class="sticky-pyq-title">${rawTitle}</strong>
            <span class="sticky-pyq-sub" id="stickyPyqSub"></span>
          </div>
        </div>
        <div class="sticky-pyq-actions">
          <a class="sticky-pyq-gp-btn" href="https://play.google.com/store/apps/details?id=com.rajexam.prep" target="_blank" rel="noopener" aria-label="Get DISHA PYQ on Google Play" title="Get it on Google Play">
            <img src="/assets/google-play-icon.svg" alt="" width="16" height="16" aria-hidden="true" />
          </a>
          <a class="btn btn-primary btn-sm sticky-pyq-cta" href="${appHref}" id="stickyPyqCta"></a>
          <button type="button" class="sticky-pyq-icon-btn" id="stickyBackTop" aria-label="Back to top" title="Back to top">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 19V5M5 12l7-7 7 7"/></svg>
          </button>
          <button type="button" class="sticky-pyq-icon-btn" id="stickyDismiss" aria-label="Hide bar" title="Hide">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M18 6 6 18M6 6l12 12"/></svg>
          </button>
        </div>
      </div>`;
    document.body.appendChild(bar);

    const subEl = bar.querySelector('#stickyPyqSub');
    const ctaEl = bar.querySelector('#stickyPyqCta');
    const refreshLang = (l) => {
      const lang = l || root.getAttribute('data-lang') || 'hi';
      if (subEl) {
        subEl.textContent = lang === 'hi'
          ? '5th-Option (E) OMR · बिल्कुल फ़्री'
          : '5th-Option (E) OMR · Free Practice';
      }
      if (ctaEl) {
        const label = mode === 'news'
          ? (lang === 'hi' ? 'मॉक टेस्ट दें ↗' : 'Take Mock Test ↗')
          : mode === 'book'
            ? (lang === 'hi' ? 'PYQs हल करें ↗' : 'Practice PYQs ↗')
            : (lang === 'hi' ? 'फ़्री PYQ हल करें ↗' : 'Solve PYQs Free ↗');
        ctaEl.textContent = label;
      }
    };
    window.__stickyBarRefreshLang = refreshLang;
    refreshLang();

    bar.querySelector('#stickyBackTop')?.addEventListener('click', () => {
      const reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' });
    });

    bar.querySelector('#stickyDismiss')?.addEventListener('click', () => {
      bar.classList.remove('is-visible');
      try { sessionStorage.setItem('dishapyq-sticky-dismissed', '1'); } catch {}
      window.setTimeout(() => bar.remove(), 260);
    });

    const footer = document.querySelector('.site-footer');
    let raf = false;
    const updateVisibility = () => {
      raf = false;
      if (!document.body.contains(bar)) return;
      const pastHero = window.scrollY > 420;
      let nearFooter = false;
      if (footer) {
        const r = footer.getBoundingClientRect();
        nearFooter = r.top < window.innerHeight - 20;
      }
      bar.classList.toggle('is-visible', pastHero && !nearFooter);
    };
    window.addEventListener('scroll', () => {
      if (!raf) {
        raf = true;
        window.requestAnimationFrame(updateVisibility);
      }
    }, { passive: true });
    updateVisibility();
  }

  // Recently Viewed Exams (localStorage — zero login needed)
  function trackRecentlyViewedExam() {
    const path = window.location.pathname || '';
    const m = path.match(/^\/exam\/([a-z0-9-]+)\/?$/);
    if (!m) return;
    const slug = m[1];
    if (['cet', 'reet', 'rajasthan-police'].includes(slug)) return;
    const h1 = document.querySelector('h1');
    const name = (h1 ? h1.textContent.replace(/—.*/, '').trim() : slug);
    try {
      const key = 'dishapyq-recent-exams';
      const arr = JSON.parse(localStorage.getItem(key) || '[]').filter((x) => x.slug !== slug);
      arr.unshift({ slug, name: name.slice(0, 32), url: `/exam/${slug}` });
      localStorage.setItem(key, JSON.stringify(arr.slice(0, 5)));
    } catch {}
  }

  // Exam Atlas Directory (/exams/) — Multi-filter + Quick Rail + Card/Table Toggle + Recently Viewed
  function initAtlasDirectory() {
    const tbody = document.getElementById('atlasTbody');
    const cardGrid = document.getElementById('examCardGrid');
    if (!tbody && !cardGrid) return;

    const search = document.getElementById('atlasSearch');
    const boardSel = document.getElementById('atlasBoard');
    const qualSel = document.getElementById('atlasQual');
    const cetSel = document.getElementById('atlasCet');
    const countEl = document.getElementById('atlasCount');
    const emptyEl = document.getElementById('atlasEmpty');
    const resetBtn = document.getElementById('atlasReset');
    const recentWrap = document.getElementById('atlasRecent');
    const tableWrap = document.getElementById('examTableWrap');
    const viewBtns = Array.from(document.querySelectorAll('[data-exam-view]'));
    const qChips = Array.from(document.querySelectorAll('[data-exam-quick]'));
    let activeQuick = 'all';

    try {
      const recent = JSON.parse(localStorage.getItem('dishapyq-recent-exams') || '[]');
      if (recent.length && recentWrap) {
        recentWrap.innerHTML = '<strong>Recently viewed:</strong>' + recent.map((r) => `<a class="chip-btn" href="${r.url}">${r.name}</a>`).join('');
        recentWrap.classList.add('is-visible');
      }
    } catch {}

    const rows = tbody ? Array.from(tbody.querySelectorAll('tr')) : [];
    const cards = cardGrid ? Array.from(cardGrid.querySelectorAll('.book-card')) : [];

    function matchesQuick(el) {
      if (activeQuick === 'all') return true;
      const b = el.dataset.board || '';
      const q = (el.dataset.qual || '').toLowerCase();
      const s = (el.dataset.search || '').toLowerCase();
      const c = el.dataset.cet || '';
      if (activeQuick === 'rpsc') return b === 'RPSC';
      if (activeQuick === 'rssb') return b === 'RSSB';
      if (activeQuick === 'teach') return b === 'BSER' || /reet|grade teacher|bstc|ptet|assistant professor/.test(s);
      if (activeQuick === 'police') return b === 'Police' || /police|forest|forester/.test(s);
      if (activeQuick === 'cet') return c.startsWith('CET') || c === 'Is CET';
      if (activeQuick === '10-12') return q.includes('10th') || q.includes('12th');
      if (activeQuick === 'grad') return q.includes('grad') || q.includes('pg');
      return true;
    }

    function matches(el, q, b, ql, c) {
      if (!matchesQuick(el)) return false;
      const hay = (el.dataset.search || '').toLowerCase();
      const okQ = !q || hay.includes(q);
      const okB = b === 'all' || el.dataset.board === b;
      const okQl = ql === 'all' || (el.dataset.qual || '').toLowerCase().includes(ql);
      const okC = c === 'all' || (c === 'yes' ? el.dataset.cet.startsWith('CET') || el.dataset.cet === 'Is CET' : !el.dataset.cet.startsWith('CET') && el.dataset.cet !== 'Is CET');
      return okQ && okB && okQl && okC;
    }

    function syncQuick() {
      qChips.forEach((ch) => {
        const on = ch.dataset.examQuick === activeQuick;
        ch.classList.toggle('is-active', on);
        ch.setAttribute('aria-pressed', on ? 'true' : 'false');
      });
    }

    function apply() {
      const q = (search ? search.value : '').trim().toLowerCase();
      const b = boardSel ? boardSel.value : 'all';
      const ql = qualSel ? qualSel.value : 'all';
      const c = cetSel ? cetSel.value : 'all';
      let shown = 0;
      const total = cards.length || rows.length;
      rows.forEach((tr) => {
        const show = matches(tr, q, b, ql, c);
        tr.style.display = show ? '' : 'none';
        if (!cards.length && show) shown += 1;
      });
      cards.forEach((card) => {
        const show = matches(card, q, b, ql, c);
        card.style.display = show ? '' : 'none';
        if (show) shown += 1;
      });
      if (countEl) countEl.textContent = `Showing ${shown} of ${total} exams`;
      if (emptyEl) emptyEl.classList.toggle('is-visible', shown === 0);
    }

    qChips.forEach((ch) => {
      ch.addEventListener('click', () => {
        activeQuick = ch.dataset.examQuick || 'all';
        if (activeQuick !== 'all' && boardSel) boardSel.value = 'all';
        syncQuick();
        apply();
      });
    });

    if (viewBtns.length && cardGrid && tableWrap) {
      const setView = (v) => {
        viewBtns.forEach((btn) => {
          const on = btn.dataset.examView === v;
          btn.classList.toggle('is-active', on);
          btn.setAttribute('aria-pressed', on ? 'true' : 'false');
        });
        cardGrid.classList.toggle('is-hidden', v === 'table');
        tableWrap.classList.toggle('is-hidden', v === 'grid');
      };
      viewBtns.forEach((btn) => btn.addEventListener('click', () => setView(btn.dataset.examView)));
      setView('grid');
    }

    [search, boardSel, qualSel, cetSel].forEach((el) => {
      if (el) el.addEventListener(el.tagName === 'INPUT' ? 'input' : 'change', () => {
        if (el === boardSel && el.value !== 'all') {
          activeQuick = 'all';
          syncQuick();
        }
        apply();
      });
    });
    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        if (search) search.value = '';
        if (boardSel) boardSel.value = 'all';
        if (qualSel) qualSel.value = 'all';
        if (cetSel) cetSel.value = 'all';
        activeQuick = 'all';
        syncQuick();
        apply();
      });
    }
    syncQuick();
    apply();
  }

  // Interactive Side-by-Side Exam Compare Tool (/exams/compare)
  function initExamCompare() {
    const rootEl = document.getElementById('examCompareApp');
    if (!rootEl) return;
    const selA = document.getElementById('compareA');
    const selB = document.getElementById('compareB');
    const swapBtn = document.getElementById('compareSwap');
    const diffBtn = document.getElementById('compareDiffOnly');
    const shareBtn = document.getElementById('compareShare');
    const sumEl = document.getElementById('compareSummary');
    const out = document.getElementById('compareOutput');
    const chips = Array.from(document.querySelectorAll('#compareQuickChips [data-pair]'));
    if (!selA || !selB || !out) return;

    const RAW_OVERLAP = [
      ['cet-12th', 'cet-graduate', 82],
      ['cet-graduate', 'patwar', 75],
      ['cet-graduate', 'vdo', 72],
      ['patwar', 'vdo', 78],
      ['cet-12th', 'rssb-ldc', 80],
      ['high-court-ldc', 'rssb-ldc', 68],
      ['police-constable', 'police-si', 58],
      ['cet-12th', 'police-constable', 64],
      ['reet-level-1', 'reet-level-2', 65],
      ['reet-level-1', 'reet-mains', 55],
      ['reet-level-2', 'reet-mains', 58],
      ['1st-grade-teacher', '2nd-grade-teacher', 62],
      ['ras', 'police-si', 66],      ['computer-instructor', 'rscit', 45],
      ['ras', 'cet-graduate', 70],
      ['animal-attendant', 'rajasthan-4th-grade', 72],
      ['animal-attendant', 'forest-guard', 68],
      ['forest-guard', 'forester', 82],      ['cet-graduate', 'junior-accountant', 62],
      ['cet-graduate', 'women-supervisor', 74],
      ['computer-instructor', 'informatics-assistant', 80],
      ['bstc', 'ptet', 78],
      ['bstc', 'reet-level-1', 60],
      ['ptet', 'reet-level-2', 58],
      ['eo-ro', 'ras', 65],
      ['1st-grade-teacher', 'rpsc-assistant-professor', 64],

    ];
    const OVERLAP_MAP = Object.fromEntries(
      RAW_OVERLAP.map(([x, y, pct]) => [[x, y].sort().join('|'), pct])
    );

    let diffOnly = false;

    fetch('/data/exams.json?v=20261228r4')
      .then((r) => {
        if (!r.ok) throw new Error('HTTP ' + r.status);
        return r.json();
      })
      .then((data) => {
        const list = data.exams || [];
        const bySlug = Object.fromEntries(list.map((e) => [e.slug, e]));
        const opts = list.map((e) => `<option value="${e.slug}">${e.name} (${e.board})</option>`).join('');
        selA.innerHTML = opts;
        selB.innerHTML = opts;

        const params = new URLSearchParams(window.location.search);
        selA.value = bySlug[params.get('a')] ? params.get('a') : 'cet-12th';
        selB.value = bySlug[params.get('b')] ? params.get('b') : 'cet-graduate';

        function getOverlap(slugA, slugB) {
          if (slugA === slugB) return 100;
          const key = [slugA, slugB].sort().join('|');
          if (OVERLAP_MAP[key]) return OVERLAP_MAP[key];
          const a = bySlug[slugA], b = bySlug[slugB];
          if (a.board === b.board) return 55;
          const raj = ['RPSC', 'RSSB', 'BSER', 'High Court', 'Police'];
          if (raj.includes(a.board) && raj.includes(b.board)) return 40;
          return 28;
        }

        function stagesHtml(arr) {
          return `<ul>${(arr || []).map((s) => `<li>${s}</li>`).join('')}</ul>`;
        }

        function syncChips() {
          const cur = [selA.value, selB.value].sort().join('|');
          chips.forEach((ch) => {
            const pair = (ch.getAttribute('data-pair') || '').split('|').sort().join('|');
            ch.classList.toggle('is-active', pair === cur);
          });
        }

        function render() {
          const a = bySlug[selA.value] || list[0];
          const b = bySlug[selB.value] || list[1];
          const sameExam = a.slug === b.slug;
          const ov = getOverlap(a.slug, b.slug);

          const rows = [
            { label: 'Conducting Body', va: a.board_full, vb: b.board_full, rawA: a.board_full, rawB: b.board_full },
            { label: 'Qualification', va: a.qual, vb: b.qual, rawA: a.qual, rawB: b.qual },
            { label: 'Age Limit (General)', va: a.age, vb: b.age, rawA: a.age, rawB: b.age },
            { label: 'CET / Prerequisite', va: a.cet, vb: b.cet, rawA: a.cet, rawB: b.cet },
            { label: 'Exam Pattern', va: a.pattern, vb: b.pattern, rawA: a.pattern, rawB: b.pattern },
            { label: 'Negative Marking & OMR', va: a.negative, vb: b.negative, rawA: a.negative, rawB: b.negative },
            { label: 'Physical / Typing Test', va: a.typing_or_pet, vb: b.typing_or_pet, rawA: a.typing_or_pet, rawB: b.typing_or_pet },
            { label: 'Pay Matrix / Salary', va: a.pay, vb: b.pay, rawA: a.pay, rawB: b.pay },
            { label: 'Score / Result Validity', va: a.valid, vb: b.valid, rawA: a.valid, rawB: b.valid },
            { label: 'Selection Stages', va: stagesHtml(a.stages), vb: stagesHtml(b.stages), rawA: a.stages.join('|'), rawB: b.stages.join('|') },
            { label: 'Previous Year PDFs', va: `${a.papers_count} PDFs`, vb: `${b.papers_count} PDFs`, rawA: String(a.papers_count), rawB: String(b.papers_count) },
            { label: 'Search FAQs', va: `${a.faqs_count} FAQs`, vb: `${b.faqs_count} FAQs`, rawA: String(a.faqs_count), rawB: String(b.faqs_count) },
            { label: 'Official Portal', va: `<a href="${a.portal_url}" target="_blank" rel="noopener">${a.portal_name} ↗</a>`, vb: `<a href="${b.portal_url}" target="_blank" rel="noopener">${b.portal_name} ↗</a>`, rawA: a.portal_name, rawB: b.portal_name },
            { label: 'Full A–Z Dossier', va: `<a class="btn btn-primary btn-sm" href="${a.url}">Open ${a.name} →</a>`, vb: `<a class="btn btn-soft btn-sm" href="${b.url}">Open ${b.name} →</a>`, rawA: a.url, rawB: b.url, forceShow: true },
          ];

          const diffCount = rows.filter((r) => !r.forceShow && r.rawA !== r.rawB).length;
          const visibleRows = diffOnly ? rows.filter((r) => r.forceShow || r.rawA !== r.rawB) : rows;
          if (sumEl) sumEl.textContent = `${diffCount} differences · ${rows.length - 1 - diffCount} identical`;

          const sameBanner = sameExam
            ? '<div class="cmp-same-warn">You selected the same exam on both sides — pick a different exam to compare.</div>'
            : '';

          const overlapHtml = `<div class="overlap-card"><div class="overlap-head"><span>Estimated Syllabus Overlap (“एक तैयारी, दोनों परीक्षाएँ”)</span><span class="overlap-pct">~${ov}%</span></div><div class="overlap-track"><div class="overlap-fill" style="width:${ov}%"></div></div><p style="margin:8px 0 0;font-size:12px;color:var(--muted);">Approximate common core across Rajasthan GK, Hindi/English, Reasoning &amp; GS syllabus patterns.</p></div>`;

          const stickyHead = `<div class="cmp-sticky-head"><div class="cmp-col-head is-a"><strong>${a.name}</strong><span>${a.board}</span></div><div class="cmp-col-head"><strong>${b.name}</strong><span>${b.board}</span></div></div>`;

          const cardsHtml = visibleRows.map((r) => {
            const isDiff = r.rawA !== r.rawB;
            const badge = r.forceShow ? '' : (isDiff ? '<span class="cmp-diff-badge">Differs</span>' : '<span class="cmp-same-badge">Same</span>');
            return `<div class="cmp-row-card ${isDiff ? 'is-diff' : 'is-same'}"><div class="cmp-row-label"><span>${r.label}</span>${badge}</div><div class="cmp-pair"><div class="cmp-cell is-a">${r.va}</div><div class="cmp-cell">${r.vb}</div></div></div>`;
          }).join('');

          out.innerHTML = `${sameBanner}${overlapHtml}${stickyHead}<div class="cmp-rows-grid">${cardsHtml}</div>`;

          const u = new URL(window.location.href);
          u.searchParams.set('a', a.slug);
          u.searchParams.set('b', b.slug);
          window.history.replaceState({}, '', u.toString());
          syncChips();
        }

        selA.addEventListener('change', render);
        selB.addEventListener('change', render);
        if (swapBtn) {
          swapBtn.addEventListener('click', () => {
            const tmp = selA.value;
            selA.value = selB.value;
            selB.value = tmp;
            render();
          });
        }
        if (diffBtn) {
          diffBtn.addEventListener('click', () => {
            diffOnly = !diffOnly;
            diffBtn.classList.toggle('is-active', diffOnly);
            diffBtn.setAttribute('aria-pressed', diffOnly ? 'true' : 'false');
            diffBtn.textContent = diffOnly ? 'Showing Differences Only ✓' : 'Show Differences Only';
            render();
          });
        }
        if (shareBtn) {
          shareBtn.addEventListener('click', () => {
            const url = window.location.href;
            if (navigator.clipboard && navigator.clipboard.writeText) {
              navigator.clipboard.writeText(url).then(() => {
                shareBtn.textContent = 'Link Copied ✓';
                setTimeout(() => { shareBtn.textContent = 'Copy Share Link'; }, 1800);
              }).catch(() => {});
            }
          });
        }
        chips.forEach((ch) => {
          ch.addEventListener('click', () => {
            const [pa, pb] = (ch.getAttribute('data-pair') || '').split('|');
            if (bySlug[pa] && bySlug[pb]) {
              selA.value = pa;
              selB.value = pb;
              render();
            }
          });
        });

        render();
      })
      .catch(() => {
        out.innerHTML = '<div class="cmp-same-warn">Unable to load exam comparison data right now. Please refresh the page.</div>';
      });
  }

  // Recently Viewed Books (localStorage — zero login needed)
  function trackRecentlyViewedBook() {
    const path = window.location.pathname || '';
    const m = path.match(/^\/book\/([a-z0-9-]+)\/?$/);
    if (!m) return;
    const slug = m[1];
    const h1 = document.querySelector('h1');
    const name = (h1 ? h1.textContent.replace(/—.*/, '').trim() : slug);
    try {
      const key = 'dishapyq-recent-books';
      const arr = JSON.parse(localStorage.getItem(key) || '[]').filter((x) => x.slug !== slug);
      arr.unshift({ slug, name: name.slice(0, 32), url: `/book/${slug}` });
      localStorage.setItem(key, JSON.stringify(arr.slice(0, 5)));
    } catch {}
  }

  // Book Atlas Directory (/books/) — Multi-filter + Search + Shelf/Table Toggle + Recently Viewed
  function initBookAtlasDirectory() {
    const tbody = document.getElementById('bookAtlasTbody');
    const shelf = document.getElementById('bookShelfGrid');
    if (!tbody && !shelf) return;

    const search = document.getElementById('bookSearch');
    const subjectSel = document.getElementById('bookSubject');
    const typeSel = document.getElementById('bookType');
    const examSel = document.getElementById('bookExam');
    const mediumSel = document.getElementById('bookMedium');
    const countEl = document.getElementById('bookCount');
    const emptyEl = document.getElementById('bookEmpty');
    const resetBtn = document.getElementById('bookReset');
    const recentWrap = document.getElementById('bookRecent');
    const tableWrap = document.getElementById('bookTableWrap');
    const viewBtns = Array.from(document.querySelectorAll('[data-book-view]'));
    const qChips = Array.from(document.querySelectorAll('[data-book-quick]'));
    let activeQuick = 'all';

    try {
      const recent = JSON.parse(localStorage.getItem('dishapyq-recent-books') || '[]');
      if (recent.length && recentWrap) {
        recentWrap.innerHTML = '<strong>Recently viewed:</strong>' + recent.map((r) => `<a class="chip-btn" href="${r.url}">${r.name}</a>`).join('');
        recentWrap.classList.add('is-visible');
      }
    } catch {}

    const rows = tbody ? Array.from(tbody.querySelectorAll('tr')) : [];
    const cards = shelf ? Array.from(shelf.querySelectorAll('.book-card')) : [];

    function matchesQuick(el) {
      if (activeQuick === 'all') return true;
      if (activeQuick === 'govt') return el.dataset.free === '1';
      if (activeQuick === 'pyq') return el.dataset.type === 'PYQ Bank';
      if (activeQuick === 'curr') return el.dataset.subject === 'Economy & Current Affairs';
      if (activeQuick === 'rajgk') return el.dataset.subject === 'Rajasthan GK';
      if (activeQuick === 'lang') return el.dataset.subject === 'Hindi Grammar' || el.dataset.subject === 'English Grammar';
      if (activeQuick === 'core') return ['Core GS', 'Polity & Governance', 'General Science', 'Maths & Reasoning'].includes(el.dataset.subject);
      if (activeQuick === 'spec') return ['Teaching & Pedagogy', 'Computer & IT', 'Special Acts & Law'].includes(el.dataset.subject);
      return true;
    }

    function matches(el, q, s, t, ex, md) {
      if (!matchesQuick(el)) return false;
      const hay = (el.dataset.search || '').toLowerCase();
      const exams = (el.dataset.exams || '').split(',');
      const okQ = !q || hay.includes(q);
      const okS = s === 'all' || el.dataset.subject === s;
      const okT = t === 'all' || el.dataset.type === t;
      const okE = ex === 'all' || exams.includes(ex);
      const okM = md === 'all' || (el.dataset.medium || '').toLowerCase().includes(md.toLowerCase());
      return okQ && okS && okT && okE && okM;
    }

    function syncQuick() {
      qChips.forEach((ch) => {
        const on = ch.dataset.bookQuick === activeQuick;
        ch.classList.toggle('is-active', on);
        ch.setAttribute('aria-pressed', on ? 'true' : 'false');
      });
    }

    function apply() {
      const q = (search ? search.value : '').trim().toLowerCase();
      const s = subjectSel ? subjectSel.value : 'all';
      const t = typeSel ? typeSel.value : 'all';
      const ex = examSel ? examSel.value : 'all';
      const md = mediumSel ? mediumSel.value : 'all';
      let shown = 0;
      const total = cards.length || rows.length;
      rows.forEach((tr) => {
        const show = matches(tr, q, s, t, ex, md);
        tr.style.display = show ? '' : 'none';
        if (!cards.length && show) shown += 1;
      });
      cards.forEach((card) => {
        const show = matches(card, q, s, t, ex, md);
        card.style.display = show ? '' : 'none';
        if (show) shown += 1;
      });
      if (countEl) countEl.textContent = `Showing ${shown} of ${total} books`;
      if (emptyEl) emptyEl.classList.toggle('is-visible', shown === 0);
    }

    qChips.forEach((ch) => {
      ch.addEventListener('click', () => {
        activeQuick = ch.dataset.bookQuick || 'all';
        if (activeQuick !== 'all' && subjectSel) subjectSel.value = 'all';
        if (activeQuick !== 'all' && typeSel) typeSel.value = 'all';
        syncQuick();
        apply();
      });
    });

    if (viewBtns.length && shelf && tableWrap) {
      const setView = (v) => {
        viewBtns.forEach((btn) => {
          const on = btn.dataset.bookView === v;
          btn.classList.toggle('is-active', on);
          btn.setAttribute('aria-pressed', on ? 'true' : 'false');
        });
        shelf.classList.toggle('is-hidden', v === 'table');
        tableWrap.classList.toggle('is-hidden', v === 'grid');
      };
      viewBtns.forEach((btn) => btn.addEventListener('click', () => setView(btn.dataset.bookView)));
      setView('grid');
    }

    [search, subjectSel, typeSel, examSel, mediumSel].forEach((el) => {
      if (el) el.addEventListener(el.tagName === 'INPUT' ? 'input' : 'change', () => {
        if ((el === subjectSel || el === typeSel) && el.value !== 'all') {
          activeQuick = 'all';
          syncQuick();
        }
        apply();
      });
    });
    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        if (search) search.value = '';
        if (subjectSel) subjectSel.value = 'all';
        if (typeSel) typeSel.value = 'all';
        if (examSel) examSel.value = 'all';
        if (mediumSel) mediumSel.value = 'all';
        activeQuick = 'all';
        syncQuick();
        apply();
      });
    }
    syncQuick();
    apply();
  }

  // Interactive Book Stack Finder ("मेरी परीक्षा के लिए कौन-सी किताबें बेस्ट हैं?") on /books/
  function initBookFinder() {
    const form = document.getElementById('bookFinder');
    const out = document.getElementById('bookFinderResult');
    if (!form || !out) return;
    const examSel = document.getElementById('bfExam');
    const stageSel = document.getElementById('bfStage');
    let books = [];

    function renderStack() {
      if (!books.length) return;
      const ex = examSel ? examSel.value : 'ras';
      const st = stageSel ? stageSel.value : 'beginner';
      const stageMatch = (b) => {
        const best = (b.best_stage || '').toLowerCase();
        if (st === 'beginner') return best.includes('beginner') || best.includes('all') || b.type === 'Official Free Textbook';
        if (st === 'intermediate') return best.includes('practice') || best.includes('intermediate') || best.includes('all') || b.type === 'PYQ Bank';
        return best.includes('revision') || best.includes('all') || b.type === 'Current Affairs' || b.type === 'PYQ Bank';
      };
      const matched = books.filter((b) => (b.exams || []).includes(ex));
      const prioritized = matched.filter(stageMatch).concat(matched.filter((b) => !stageMatch(b)));
      const top = prioritized.slice(0, 6);
      if (!top.length) {
        out.innerHTML = '<p class="elig-result-title">इस परीक्षा के लिए सीधा मिलान नहीं मिला — नीचे पूरी डायरेक्टरी देखें।</p>';
        return;
      }
      const exLabel = examSel.options[examSel.selectedIndex]?.textContent || ex;
      const stLabel = stageSel.options[stageSel.selectedIndex]?.textContent || st;
      out.innerHTML = `<p class="elig-result-title">${exLabel} (${stLabel}) के लिए अनुशंसित <strong>${top.length} किताबों का स्टैक</strong>:</p><div class="elig-chips">${top.map((b) => `<a class="chip-btn" href="${b.url}">${b.short_name || b.name}</a>`).join('')}</div><p style="margin:10px 0 0;font-size:12.5px;color:var(--muted);">Tip: किताब से पढ़कर <a href="/exam/${ex}" style="font-weight:600;">${exLabel} Exam Dossier</a> के आधिकारिक PYQs हल करें।</p>`;
    }

    fetch('/data/books.json?v=20261228r1')
      .then((r) => {
        if (!r.ok) throw new Error('HTTP ' + r.status);
        return r.json();
      })
      .then((data) => {
        books = data.books || [];
        renderStack();
      })
      .catch(() => {
        out.innerHTML = '<p class="elig-result-title">Book list लोड नहीं हो सकी — कृपया पेज रीफ़्रेश करें।</p>';
      });

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      renderStack();
    });
    if (examSel) examSel.addEventListener('change', renderStack);
    if (stageSel) stageSel.addEventListener('change', renderStack);
  }

  // Interactive Side-by-Side Book Compare Tool (/books/compare)
  function initBookCompare() {
    const rootEl = document.getElementById('bookCompareApp');
    if (!rootEl) return;
    const selA = document.getElementById('bookCompareA');
    const selB = document.getElementById('bookCompareB');
    const swapBtn = document.getElementById('bookCompareSwap');
    const diffBtn = document.getElementById('bookCompareDiffOnly');
    const shareBtn = document.getElementById('bookCompareShare');
    const sumEl = document.getElementById('bookCompareSummary');
    const out = document.getElementById('bookCompareOutput');
    const chips = Array.from(document.querySelectorAll('#bookCompareQuickChips [data-pair]'));
    if (!selA || !selB || !out) return;

    let diffOnly = false;

    fetch('/data/books.json?v=20261228r1')
      .then((r) => {
        if (!r.ok) throw new Error('HTTP ' + r.status);
        return r.json();
      })
      .then((data) => {
        const list = data.books || [];
        const bySlug = Object.fromEntries(list.map((b) => [b.slug, b]));
        const opts = list.map((b) => `<option value="${b.slug}">${b.name} (${b.subject})</option>`).join('');
        selA.innerHTML = opts;
        selB.innerHTML = opts;

        const params = new URLSearchParams(window.location.search);
        selA.value = bySlug[params.get('a')] ? params.get('a') : 'disha-20-20-rajasthan-gk';
        selB.value = bySlug[params.get('b')] ? params.get('b') : 'lakshya-rajasthan-gk';

        function syncChips() {
          const cur = [selA.value, selB.value].sort().join('|');
          chips.forEach((ch) => {
            const pair = (ch.getAttribute('data-pair') || '').split('|').sort().join('|');
            ch.classList.toggle('is-active', pair === cur);
          });
        }

        function listHtml(arr) {
          return `<ul>${(arr || []).map((s) => `<li>${s}</li>`).join('')}</ul>`;
        }

        function render() {
          const a = bySlug[selA.value] || list[0];
          const b = bySlug[selB.value] || list[1];
          const sameBook = a.slug === b.slug;

          const setA = new Set(a.exams || []);
          const setB = new Set(b.exams || []);
          const inter = [...setA].filter((x) => setB.has(x)).length;
          const union = new Set([...setA, ...setB]).size || 1;
          const ov = sameBook ? 100 : Math.round((inter / union) * 100);

          const rows = [
            { label: 'Publisher / Source', va: a.publisher, vb: b.publisher, rawA: a.publisher, rawB: b.publisher },
            { label: 'Book Type', va: a.type, vb: b.type, rawA: a.type, rawB: b.type },
            { label: 'Primary Subject', va: a.subject, vb: b.subject, rawA: a.subject, rawB: b.subject },
            { label: 'Medium / Language', va: a.medium, vb: b.medium, rawA: a.medium, rawB: b.medium },
            { label: 'Best Prep Stage', va: a.best_stage, vb: b.best_stage, rawA: a.best_stage, rawB: b.best_stage },
            { label: 'Format & Official Availability', va: a.availability, vb: b.availability, rawA: a.availability, rawB: b.availability },
            { label: 'Edition Note', va: a.edition_note, vb: b.edition_note, rawA: a.edition_note, rawB: b.edition_note },
            { label: 'Best For (Key Strength)', va: a.best_for, vb: b.best_for, rawA: a.best_for, rawB: b.best_for },
            { label: 'Estimated Study Pace', va: a.reading_time || 'Verify by syllabus', vb: b.reading_time || 'Verify by syllabus', rawA: a.reading_time || '', rawB: b.reading_time || '' },
            { label: 'Best Companion Pair', va: a.companion || 'DISHA PYQ App', vb: b.companion || 'DISHA PYQ App', rawA: a.companion || '', rawB: b.companion || '' },
            { label: 'Limitations to Know', va: listHtml(a.cons), vb: listHtml(b.cons), rawA: (a.cons || []).join('|'), rawB: (b.cons || []).join('|') },
            { label: 'Rajasthan Exams Covered', va: `${(a.exams || []).length} exams`, vb: `${(b.exams || []).length} exams`, rawA: String((a.exams || []).length), rawB: String((b.exams || []).length) },
            { label: 'Verified FAQs', va: `${a.faqs_count} FAQs`, vb: `${b.faqs_count} FAQs`, rawA: String(a.faqs_count), rawB: String(b.faqs_count) },
            { label: 'Full Book Dossier', va: `<a class="btn btn-primary btn-sm" href="${a.url}">Open ${a.short_name || a.name} →</a>`, vb: `<a class="btn btn-soft btn-sm" href="${b.url}">Open ${b.short_name || b.name} →</a>`, rawA: a.url, rawB: b.url, forceShow: true },
          ];

          const diffCount = rows.filter((r) => !r.forceShow && r.rawA !== r.rawB).length;
          const visibleRows = diffOnly ? rows.filter((r) => r.forceShow || r.rawA !== r.rawB) : rows;
          if (sumEl) sumEl.textContent = `${diffCount} differences · ${rows.length - 1 - diffCount} identical`;

          const sameBanner = sameBook
            ? '<div class="cmp-same-warn">You selected the same book on both sides — pick a different book to compare.</div>'
            : '';

          const overlapHtml = `<div class="overlap-card"><div class="overlap-head"><span>Exam Coverage Overlap</span><span class="overlap-pct">~${ov}%</span></div><div class="overlap-track"><div class="overlap-fill" style="width:${ov}%"></div></div><p style="margin:8px 0 0;font-size:12px;color:var(--muted);">Based on shared Rajasthan exams covered by both books (${inter} common of ${union} total).</p></div>`;

          const stickyHead = `<div class="cmp-sticky-head"><div class="cmp-col-head is-a"><strong>${a.short_name || a.name}</strong><span>${a.type}</span></div><div class="cmp-col-head"><strong>${b.short_name || b.name}</strong><span>${b.type}</span></div></div>`;

          const cardsHtml = visibleRows.map((r) => {
            const isDiff = r.rawA !== r.rawB;
            const badge = r.forceShow ? '' : (isDiff ? '<span class="cmp-diff-badge">Differs</span>' : '<span class="cmp-same-badge">Same</span>');
            return `<div class="cmp-row-card ${isDiff ? 'is-diff' : 'is-same'}"><div class="cmp-row-label"><span>${r.label}</span>${badge}</div><div class="cmp-pair"><div class="cmp-cell is-a">${r.va}</div><div class="cmp-cell">${r.vb}</div></div></div>`;
          }).join('');

          out.innerHTML = `${sameBanner}${overlapHtml}${stickyHead}<div class="cmp-rows-grid">${cardsHtml}</div>`;

          const u = new URL(window.location.href);
          u.searchParams.set('a', a.slug);
          u.searchParams.set('b', b.slug);
          window.history.replaceState({}, '', u.toString());
          syncChips();
        }

        selA.addEventListener('change', render);
        selB.addEventListener('change', render);
        if (swapBtn) {
          swapBtn.addEventListener('click', () => {
            const tmp = selA.value;
            selA.value = selB.value;
            selB.value = tmp;
            render();
          });
        }
        if (diffBtn) {
          diffBtn.addEventListener('click', () => {
            diffOnly = !diffOnly;
            diffBtn.classList.toggle('is-active', diffOnly);
            diffBtn.setAttribute('aria-pressed', diffOnly ? 'true' : 'false');
            diffBtn.textContent = diffOnly ? 'Showing Differences Only ✓' : 'Show Differences Only';
            render();
          });
        }
        if (shareBtn) {
          shareBtn.addEventListener('click', () => {
            const url = window.location.href;
            if (navigator.clipboard && navigator.clipboard.writeText) {
              navigator.clipboard.writeText(url).then(() => {
                shareBtn.textContent = 'Link Copied ✓';
                setTimeout(() => { shareBtn.textContent = 'Copy Share Link'; }, 1800);
              }).catch(() => {});
            }
          });
        }
        chips.forEach((ch) => {
          ch.addEventListener('click', () => {
            const [pa, pb] = (ch.getAttribute('data-pair') || '').split('|');
            if (bySlug[pa] && bySlug[pb]) {
              selA.value = pa;
              selB.value = pb;
              render();
            }
          });
        });

        render();
      })
      .catch(() => {
        out.innerHTML = '<div class="cmp-same-warn">Unable to load book comparison data right now. Please refresh the page.</div>';
      });
  }
})();
