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

  enforceLightTheme();
  const savedLang = (() => { try { return localStorage.getItem('dishapyq-lang'); } catch { return null; } })();
  applyLang(savedLang || 'hi');

  document.addEventListener('DOMContentLoaded', () => {
    enforceLightTheme();

    // Remove any leftover theme toggle controls if cached HTML still renders one
    const legacyThemeBtn = document.getElementById('themeToggle');
    if (legacyThemeBtn) legacyThemeBtn.remove();

    const langBtn = document.getElementById('langToggle');
    if (langBtn) {
      langBtn.addEventListener('click', () => {
        const cur = root.getAttribute('data-lang') || 'hi';
        applyLang(cur === 'hi' ? 'en' : 'hi');
      });
    }

    const mobileBtn = document.getElementById('mobileMenu');
    const navLinks = document.getElementById('navLinks');
    if (mobileBtn && navLinks) {
      mobileBtn.addEventListener('click', () => {
        navLinks.classList.toggle('open');
      });
    }

    mountPillDock();

    // Mini interactive 5th-option (E) OMR demo on homepage
    const opts = document.querySelectorAll('.omr-opt');
    const feedback = document.getElementById('omrFeedback');
    if (opts.length && feedback) {
      opts.forEach((btn) => {
        btn.addEventListener('click', () => {
          opts.forEach((b) => b.classList.remove('is-correct', 'is-wrong', 'is-skip'));
          const status = btn.dataset.status;
          const lang = root.getAttribute('data-lang') || 'hi';
          if (status === 'correct') {
            btn.classList.add('is-correct');
            feedback.textContent = lang === 'hi'
              ? 'सही उत्तर (+1)! जैसलमेर क्षेत्रफल की दृष्टि से राजस्थान का सबसे बड़ा ज़िला है।'
              : 'Correct (+1)! Jaisalmer is the largest district of Rajasthan by area.';
          } else if (status === 'skip') {
            btn.classList.add('is-skip');
            feedback.textContent = lang === 'hi'
              ? 'Option (E) चुना गया — कोई नेगेटिव मार्किंग नहीं (0 अंक)। RPSC/RSSB नियम सुरक्षित!'
              : 'Option (E) selected — zero negative marking (0 marks). Safe under RPSC/RSSB rules!';
          } else {
            btn.classList.add('is-wrong');
            feedback.textContent = lang === 'hi'
              ? 'गलत उत्तर (−1/3)। सही उत्तर (B) जैसलमेर है — अनिश्चित होने पर Option (E) चुनें।'
              : 'Wrong (−1/3). Correct answer is (B) Jaisalmer — pick Option (E) when unsure.';
          }
        });
      });
    }
  });
})();
