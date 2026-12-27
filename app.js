(() => {
  const root = document.documentElement;
  const themes = ['daylight', 'ink', 'amoled'];
  const themeLabels = {
    daylight: '☀',
    ink: '☾',
    amoled: '●',
  };

  function applyTheme(t) {
    const valid = themes.includes(t) ? t : 'daylight';
    root.setAttribute('data-theme', valid);
    try { localStorage.setItem('dishapyq-theme', valid); } catch {}
    const btn = document.getElementById('themeToggle');
    if (btn) btn.textContent = themeLabels[valid];
  }

  function applyLang(l) {
    const valid = l === 'en' ? 'en' : 'hi';
    root.setAttribute('data-lang', valid);
    root.setAttribute('lang', valid);
    try { localStorage.setItem('dishapyq-lang', valid); } catch {}
    const btn = document.getElementById('langToggle');
    if (btn) btn.textContent = valid === 'hi' ? 'EN' : 'हि';
  }

  const savedTheme = (() => { try { return localStorage.getItem('dishapyq-theme'); } catch { return null; } })();
  const savedLang = (() => { try { return localStorage.getItem('dishapyq-lang'); } catch { return null; } })();
  applyTheme(savedTheme || 'daylight');
  applyLang(savedLang || 'hi');

  document.addEventListener('DOMContentLoaded', () => {
    const themeBtn = document.getElementById('themeToggle');
    if (themeBtn) {
      themeBtn.addEventListener('click', () => {
        const cur = root.getAttribute('data-theme') || 'daylight';
        const next = themes[(themes.indexOf(cur) + 1) % themes.length];
        applyTheme(next);
      });
    }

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
