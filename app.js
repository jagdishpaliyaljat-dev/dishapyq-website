(() => {
  const root = document.documentElement;

  // Enforce Alabaster Studio forced light mode globally (ignore system dark mode & legacy themes)
  function enforceLightTheme() {
    root.setAttribute('data-theme', 'light');
    root.style.colorScheme = 'light only';
    try { localStorage.setItem('dishapyq-theme', 'light'); } catch {}
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) metaTheme.setAttribute('content', '#FAF9F7');
  }

  function applyLang(l) {
    const valid = l === 'en' ? 'en' : 'hi';
    root.setAttribute('data-lang', valid);
    root.setAttribute('lang', valid);
    try { localStorage.setItem('dishapyq-lang', valid); } catch {}
    const btn = document.getElementById('langToggle');
    if (btn) btn.textContent = valid === 'hi' ? 'EN' : 'हि';
    document.querySelectorAll('[data-set-lang]').forEach((el) => {
      el.classList.toggle('is-active', el.getAttribute('data-set-lang') === valid);
      el.setAttribute('aria-pressed', el.getAttribute('data-set-lang') === valid ? 'true' : 'false');
    });
    if (typeof window.__omrRefreshLang === 'function') {
      window.__omrRefreshLang(valid);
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
        key: 'guides',
        href: '/news/',
        label: 'Guides',
        icon: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v16H6.5A2.5 2.5 0 0 0 4 21z"/><path d="M4 19a2 2 0 0 1 2-2h14"/></svg>',
      },
      {
        key: 'exams',
        href: '/#exams',
        label: 'Exams',
        icon: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="4" y="4" width="16" height="16" rx="3"/><path d="M8 9h8M8 13h5M8 17h3"/></svg>',
      },
      {
        key: 'pricing',
        href: '/pricing',
        label: 'Free & VIP',
        icon: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3l2.6 5.3 5.9.9-4.2 4.1 1 5.8L12 16.3l-5.3 2.8 1-5.8-4.2-4.1 5.9-.9z"/></svg>',
      },
      {
        key: 'compare',
        href: '/compare/',
        label: 'Compare',
        icon: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 19V10M12 19V5M18 19v-7"/></svg>',
      },
    ];

    const nav = document.createElement('nav');
    nav.className = 'pill-dock';
    nav.setAttribute('aria-label', 'Quick navigation');
    nav.innerHTML = items.map((item) => {
      const isCurrent = item.key === active;
      return `<a class="pill-dock-item${isCurrent ? ' is-active' : ''}" href="${item.href}"${isCurrent ? ' aria-current="page"' : ''} aria-label="${item.label}" title="${item.label}">${item.icon}<span class="dock-label">${item.label}</span></a>`;
    }).join('');
    document.body.appendChild(nav);
  }

  // Reading progress indicator & auto Table of Contents for long-form articles
  function enhanceArticlePage() {
    const prose = document.querySelector('.article-prose');
    if (!prose) return;

    // 1. Thin scroll reading progress bar
    if (!document.querySelector('.reading-progress')) {
      const bar = document.createElement('div');
      bar.className = 'reading-progress';
      bar.setAttribute('aria-hidden', 'true');
      document.body.prepend(bar);
      const updateBar = () => {
        const rect = prose.getBoundingClientRect();
        const total = Math.max(1, prose.offsetHeight - window.innerHeight * 0.5);
        const passed = Math.min(total, Math.max(0, -rect.top + 100));
        bar.style.width = `${(passed / total) * 100}%`;
      };
      window.addEventListener('scroll', updateBar, { passive: true });
      updateBar();
    }

    // 2. Estimated reading time & Auto TOC only on long-form news guides
    const path = window.location.pathname || '';
    if (!path.startsWith('/news/') || path === '/news/' || path === '/news/index.html') return;

    const words = (prose.textContent || '').trim().split(/\s+/).filter(Boolean).length;
    const mins = Math.max(2, Math.round(words / 210));
    const headerBadge = document.querySelector('.article-header .badge');
    if (headerBadge && !document.querySelector('.read-meta')) {
      const meta = document.createElement('span');
      meta.className = 'read-meta';
      meta.textContent = `${mins} min read`;
      headerBadge.after(meta);
    }

    const headings = Array.from(prose.querySelectorAll('h2'));
    if (headings.length >= 3 && !document.querySelector('.toc-box')) {
      const toc = document.createElement('nav');
      toc.className = 'toc-box';
      toc.setAttribute('aria-label', 'Table of contents');
      const items = headings.map((h, i) => {
        if (!h.id) {
          const slug = `sec-${i + 1}-${(h.textContent || '').toLowerCase().replace(/[^a-z0-9\u0900-\u097f]+/g, '-').replace(/^-|-$/g, '').slice(0, 42)}`;
          h.id = slug || `sec-${i + 1}`;
        }
        return `<li><a href="#${h.id}">${(h.textContent || '').trim()}</a></li>`;
      }).join('');
      toc.innerHTML = `<p class="toc-title">On this page</p><ol class="toc-list">${items}</ol>`;
      prose.before(toc);
    }
  }

  // Interactive 3-Question Bilingual 5th-Option (E) OMR Simulator on Homepage
  function initOmrSimulator() {
    const card = document.getElementById('omrSimulator');
    if (!card) {
      // Fallback for legacy single-question markup
      const opts = document.querySelectorAll('.omr-opt');
      const feedback = document.getElementById('omrFeedback');
      if (opts.length && feedback) {
        opts.forEach((btn) => {
          btn.addEventListener('click', () => {
            opts.forEach((b) => b.classList.remove('is-correct', 'is-wrong', 'is-skip'));
            const status = btn.dataset.status;
            const lang = root.getAttribute('data-lang') || 'hi';
            feedback.classList.remove('is-correct', 'is-wrong', 'is-skip');
            if (status === 'correct') {
              btn.classList.add('is-correct');
              feedback.classList.add('is-correct');
              feedback.textContent = lang === 'hi'
                ? 'सही उत्तर (+1)! जैसलमेर क्षेत्रफल की दृष्टि से राजस्थान का सबसे बड़ा ज़िला है।'
                : 'Correct (+1)! Jaisalmer is the largest district of Rajasthan by area.';
            } else if (status === 'skip') {
              btn.classList.add('is-skip');
              feedback.classList.add('is-skip');
              feedback.textContent = lang === 'hi'
                ? 'Option (E) चुना गया — कोई नेगेटिव मार्किंग नहीं (0 अंक)। RPSC/RSSB नियम सुरक्षित!'
                : 'Option (E) selected — zero negative marking (0 marks). Safe under RPSC/RSSB rules!';
            } else {
              btn.classList.add('is-wrong');
              feedback.classList.add('is-wrong');
              feedback.textContent = lang === 'hi'
                ? 'गलत उत्तर (−1/3)। सही उत्तर (B) जैसलमेर है — अनिश्चित होने पर Option (E) चुनें।'
                : 'Wrong (−1/3). Correct answer is (B) Jaisalmer — pick Option (E) when unsure.';
            }
          });
        });
      }
      return;
    }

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
          { letter: 'E', hi: 'अनुत्तरित प्रश्न (Skip — 0 अंक)', en: 'Question not attempted (0 marks)', status: 'skip' },
        ],
        explain: {
          correct: {
            hi: 'सही उत्तर (+1)! जैसलमेर क्षेत्रफल की दृष्टि से राजस्थान का सबसे बड़ा ज़िला (38,401 वर्ग किमी) है।',
            en: 'Correct (+1)! Jaisalmer is the largest district of Rajasthan by area (38,401 sq km).',
          },
          wrong: {
            hi: 'गलत उत्तर (−1/3)। सही उत्तर (B) जैसलमेर है — अनिश्चित होने पर Option (E) चुनें।',
            en: 'Wrong (−1/3). Correct answer is (B) Jaisalmer — pick Option (E) when unsure.',
          },
          skip: {
            hi: 'Option (E) चुना गया — कोई नेगेटिव मार्किंग नहीं (0 अंक)। RPSC/RSSB नियम सुरक्षित!',
            en: 'Option (E) selected — zero negative marking (0 marks). Safe under RPSC/RSSB rules!',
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
          { letter: 'E', hi: 'अनुत्तरित प्रश्न (Skip — 0 अंक)', en: 'Question not attempted (0 marks)', status: 'skip' },
        ],
        explain: {
          correct: {
            hi: 'सही उत्तर (+1)! हल्दीघाटी का युद्ध 18 जून 1576 को महाराणा प्रताप और अकबर की सेना के बीच हुआ।',
            en: 'Correct (+1)! The Battle of Haldighati took place in June 1576 between Maharana Pratap and Mughal forces.',
          },
          wrong: {
            hi: 'गलत उत्तर (−1/3)। सही उत्तर (C) 1576 ई. है — (1527 खानवा, 1582 दिवेर)।',
            en: 'Wrong (−1/3). Correct answer is (C) 1576 CE (1527 Khanwa, 1582 Dewair).',
          },
          skip: {
            hi: 'Option (E) चुना गया — 0 अंक कटौती। 10% खाली प्रश्न नियम से बचाव!',
            en: 'Option (E) selected — 0 marks penalty. Protected from the 10% blank-question rule!',
          },
        },
      },
      {
        tag: { hi: 'OMR नियम · RPSC/RSSB', en: 'OMR Rule · RPSC/RSSB' },
        q: {
          hi: 'कितने प्रतिशत से अधिक प्रश्न खाली छोड़ने पर अभ्यर्थी अयोग्य (Disqualify) हो सकता है?',
          en: 'Leaving more than what percentage of questions blank can disqualify a candidate?',
        },
        opts: [
          { letter: 'A', hi: '5% से अधिक', en: 'More than 5%', status: 'wrong' },
          { letter: 'B', hi: '10% से अधिक', en: 'More than 10%', status: 'correct' },
          { letter: 'C', hi: '15% से अधिक', en: 'More than 15%', status: 'wrong' },
          { letter: 'D', hi: '20% से अधिक', en: 'More than 20%', status: 'wrong' },
          { letter: 'E', hi: 'अनुत्तरित प्रश्न (Skip — 0 अंक)', en: 'Question not attempted (0 marks)', status: 'skip' },
        ],
        explain: {
          correct: {
            hi: 'सही उत्तर (+1)! 10% से अधिक प्रश्नों पर कोई गोला न भरने पर RPSC/RSSB में अयोग्यता हो सकती है।',
            en: 'Correct (+1)! Leaving over 10% of questions completely unmarked risks disqualification under RPSC/RSSB rules.',
          },
          wrong: {
            hi: 'गलत उत्तर (−1/3)। सही नियम (B) 10% से अधिक है — हमेशा 5वाँ गोला (E) भरें।',
            en: 'Wrong (−1/3). Correct answer is (B) more than 10% — always fill Option (E) when skipping.',
          },
          skip: {
            hi: 'Option (E) चुना गया — सुरक्षित विकल्प (0 अंक)।',
            en: 'Option (E) selected — safe choice (0 marks).',
          },
        },
      },
    ];

    let idx = 0;
    const answers = {}; // idx -> status
    const qEl = document.getElementById('omrQuestion');
    const optsWrap = document.getElementById('omrOptions');
    const feedback = document.getElementById('omrFeedback');
    const scoreEl = document.getElementById('omrScore');
    const tagEl = document.getElementById('omrTag');
    const tabs = Array.from(card.querySelectorAll('.omr-tab'));
    const nextBtn = document.getElementById('omrNext');

    function calcScore() {
      let s = 0;
      Object.values(answers).forEach((st) => {
        if (st === 'correct') s += 1;
        else if (st === 'wrong') s -= 1 / 3;
      });
      return s;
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
          const isPicked = chosen && ((chosen === 'skip' && opt.status === 'skip') || (chosen === 'correct' && opt.status === 'correct') || (chosen === 'wrong' && opt.status === 'wrong' && answers[`${idx}-letter`] === opt.letter));
          const cls = isPicked ? ` is-${opt.status}` : '';
          return `<button type="button" class="omr-opt${cls}" data-status="${opt.status}" data-letter="${opt.letter}"><span class="bubble">${opt.letter}</span><span>${opt[lang]}</span></button>`;
        }).join('');
        optsWrap.querySelectorAll('.omr-opt').forEach((btn) => {
          btn.addEventListener('click', () => {
            answers[idx] = btn.dataset.status;
            answers[`${idx}-letter`] = btn.dataset.letter;
            render();
          });
        });
      }
      if (feedback) {
        feedback.classList.remove('is-correct', 'is-wrong', 'is-skip');
        if (chosen) {
          feedback.classList.add(`is-${chosen}`);
          feedback.textContent = item.explain[chosen][lang];
        } else {
          feedback.textContent = lang === 'hi'
            ? 'किसी भी ऑप्शन पर क्लिक करके 5th-Option OMR नियम आज़माएँ।'
            : 'Tap any option to test the 5th-Option OMR marking rule.';
        }
      }
      if (nextBtn) {
        nextBtn.textContent = idx < questions.length - 1
          ? (lang === 'hi' ? 'अगला प्रश्न →' : 'Next Question →')
          : (lang === 'hi' ? 'पहला प्रश्न ↺' : 'Restart Q1 ↺');
      }
    }

    tabs.forEach((t, i) => t.addEventListener('click', () => { idx = i; render(); }));
    if (nextBtn) nextBtn.addEventListener('click', () => { idx = (idx + 1) % questions.length; render(); });
    window.__omrRefreshLang = render;
    render();
  }

  // News Guides Filter Pills + Live Search + Count
  function initGuideFilters() {
    const grid = document.getElementById('guideGrid');
    const input = document.getElementById('guideSearch');
    const pills = Array.from(document.querySelectorAll('.filter-pill'));
    const countEl = document.getElementById('guideCount');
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
    if (pills.length || countEl) applyFilter();
  }

  enforceLightTheme();
  const savedLang = (() => { try { return localStorage.getItem('dishapyq-lang'); } catch { return null; } })();
  applyLang(savedLang || 'hi');

  document.addEventListener('DOMContentLoaded', () => {
    enforceLightTheme();

    const legacyThemeBtn = document.getElementById('themeToggle');
    if (legacyThemeBtn) legacyThemeBtn.remove();

    const langBtn = document.getElementById('langToggle');
    if (langBtn) {
      langBtn.addEventListener('click', () => {
        const cur = root.getAttribute('data-lang') || 'hi';
        applyLang(cur === 'hi' ? 'en' : 'hi');
      });
    }

    document.querySelectorAll('[data-set-lang]').forEach((el) => {
      el.addEventListener('click', () => applyLang(el.getAttribute('data-set-lang')));
    });

    const mobileBtn = document.getElementById('mobileMenu');
    const navLinks = document.getElementById('navLinks');
    if (mobileBtn && navLinks) {
      mobileBtn.addEventListener('click', () => {
        const open = navLinks.classList.toggle('open');
        mobileBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
      });
    }

    mountPillDock();
    enhanceArticlePage();
    initOmrSimulator();
    initGuideFilters();
  });
})();
