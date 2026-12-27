/**
 * DISHA PYQ Website — Google Analytics 4 (G-TK1D28XY04)
 * Strictly separate from App & WebApp (G-4FG18C4EE5).
 * Features:
 * - Blocks localhost / preview / dev hosts from polluting reports
 * - Deferred non-blocking load after page load (zero FCP/LCP penalty)
 * - Automatic Key Events: open_webapp_click, playstore_click
 */
(function () {
  var MEASUREMENT_ID = 'G-TK1D28XY04';
  var host = (window.location && window.location.hostname || '').toLowerCase();
  var isAllowedProd = host === 'dishapyq.online' || host === 'www.dishapyq.online';
  if (!isAllowedProd) return;

  window.dataLayer = window.dataLayer || [];
  function gtag() {
    window.dataLayer.push(arguments);
  }
  window.gtag = gtag;
  gtag('js', new Date());
  gtag('config', MEASUREMENT_ID, {
    anonymize_ip: true,
    transport_type: 'beacon',
  });

  var loaded = false;
  function loadGA() {
    if (loaded) return;
    loaded = true;
    var s = document.createElement('script');
    s.async = true;
    s.src = 'https://www.googletagmanager.com/gtag/js?id=' + MEASUREMENT_ID;
    document.head.appendChild(s);
  }

  if (document.readyState === 'complete') {
    if (typeof requestIdleCallback === 'function') {
      requestIdleCallback(loadGA, { timeout: 2500 });
    } else {
      setTimeout(loadGA, 1200);
    }
  } else {
    window.addEventListener(
      'load',
      function () {
        if (typeof requestIdleCallback === 'function') {
          requestIdleCallback(loadGA, { timeout: 2500 });
        } else {
          setTimeout(loadGA, 1200);
        }
      },
      { once: true }
    );
  }

  // Track conversion clicks: Website -> WebApp & Website -> Google Play Store
  document.addEventListener(
    'click',
    function (e) {
      var target = e.target && e.target.closest ? e.target.closest('a[href]') : null;
      if (!target) return;
      var href = target.getAttribute('href') || '';
      var lower = href.toLowerCase();

      if (lower.indexOf('app.dishapyq.online') !== -1) {
        gtag('event', 'open_webapp_click', {
          link_url: href,
          link_text: (target.textContent || '').trim().slice(0, 80),
          page_path: window.location.pathname,
        });
      } else if (lower.indexOf('play.google.com/store/apps/details?id=com.rajexam.prep') !== -1) {
        gtag('event', 'playstore_click', {
          link_url: href,
          link_text: (target.textContent || '').trim().slice(0, 80),
          page_path: window.location.pathname,
        });
      }
    },
    { capture: true, passive: true }
  );
})();
