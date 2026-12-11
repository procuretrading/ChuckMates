/*
 * "Missed Black Friday?" coupon popup (Dec 2026 - Jan 2027).
 *
 * Self-contained: injects its own styles and markup. To take it down early,
 * remove the <script src=".../js/promo-popup.js"> line from the pages, or set
 * PROMO.enabled to false below.
 *
 * Shows on every homepage load, and once per browser session on other pages,
 * only between PROMO.start and PROMO.end. Add ?promo=preview to any URL to see it
 * outside that window (for checking before it goes live).
 */
(function () {
  'use strict';

  var PROMO = {
    enabled: false,
    code: '26WYAPOZ',
    // 4:00 pm Eastern (EST, UTC-5) on Dec 1, 2026
    start: Date.parse('2026-12-01T16:00:00-05:00'),
    // End of day Jan 1, 2027 Eastern = midnight starting Jan 2
    end: Date.parse('2027-01-02T00:00:00-05:00'),
    link: 'https://www.amazon.com/stores/page/F2A0A9CD-372D-418D-945C-67F42AFB3B81?maas=maas_adg_52E40BE3145A568600DE7F78274455C1_afap_abs&ref_=aa_maas&tag=maas',
    storageKey: 'skog_bf_popup_seen'
  };

  var script = document.currentScript;
  var base = script && script.src ? new URL('../', script.src).href : '/';
  var preview = /[?&]promo=preview\b/.test(location.search);

  if (!PROMO.enabled) return;
  var now = Date.now();
  if (!preview && (now < PROMO.start || now >= PROMO.end)) return;

  function seen() {
    try { return sessionStorage.getItem(PROMO.storageKey) === '1'; } catch (e) { return false; }
  }
  function markSeen() {
    try { sessionStorage.setItem(PROMO.storageKey, '1'); } catch (e) {}
  }
  // The homepage shows it on every load; other pages only once per visit.
  var isHome = /^\/(index(\.html)?)?$/.test(location.pathname);
  if (!preview && !isHome && seen()) return;

  function track(name) {
    if (typeof gtag === 'function') {
      gtag('event', name, { promo: 'bf_catchup_2026', page_path: location.pathname });
    }
  }

  function copyCode() {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(PROMO.code).catch(fallbackCopy);
        return;
      }
    } catch (e) {}
    fallbackCopy();
  }
  function fallbackCopy() {
    try {
      var t = document.createElement('textarea');
      t.value = PROMO.code;
      t.setAttribute('readonly', '');
      t.style.position = 'fixed';
      t.style.opacity = '0';
      document.body.appendChild(t);
      t.select();
      document.execCommand('copy');
      document.body.removeChild(t);
    } catch (e) {}
  }

  var css = [
    '.skp-overlay{position:fixed;inset:0;z-index:10000;background:rgba(0,0,0,.6);display:flex;align-items:center;justify-content:center;padding:16px;animation:skp-fade .25s ease-out}',
    '.skp-card{position:relative;width:100%;max-width:420px;max-height:calc(100vh - 32px);overflow-x:hidden;overflow-y:auto;background:#1a1a1a;color:#fff;border-radius:14px;border-top:6px solid #E60909;text-align:center;box-shadow:0 12px 40px rgba(0,0,0,.45);font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,sans-serif;line-height:1.4}',
    '.skp-top{padding:28px 24px 20px}',
    '.skp-logo{height:34px;width:auto;margin:0 auto 12px;display:block}',
    '.skp-title{font-family:Oswald,Impact,"Arial Narrow",sans-serif;font-weight:600;font-size:34px;line-height:1.05;margin:0 0 8px;color:#fff}',
    '.skp-title span{color:#E60909;display:block}',
    '.skp-sub{margin:0;color:#ddd;font-size:16px}',
    '.skp-perf{position:relative;height:0;border-top:2px dashed #555;margin:0 18px}',
    '.skp-perf:before,.skp-perf:after{content:"";position:absolute;top:-13px;width:24px;height:24px;border-radius:50%;background:rgba(0,0,0,.6)}',
    '.skp-perf:before{left:-30px}.skp-perf:after{right:-30px}',
    '.skp-bot{padding:20px 24px 22px}',
    '.skp-code{display:inline-block;font-family:Oswald,Impact,"Arial Narrow",sans-serif;font-weight:600;font-size:28px;letter-spacing:.08em;padding:6px 16px;border:2px dashed #fff;border-radius:6px;user-select:all}',
    '.skp-btn{display:block;margin-top:16px;background:#E60909;color:#fff;font-weight:800;font-size:17px;padding:14px 20px;border-radius:8px;text-decoration:none;transition:background .2s}',
    '.skp-btn:hover,.skp-btn:focus-visible{background:#c40000;color:#fff}',
    '.skp-btn:focus-visible,.skp-close:focus-visible,.skp-no:focus-visible{outline:3px solid #fff;outline-offset:2px}',
    '.skp-no{background:none;border:0;color:#bbb;font-size:14px;text-decoration:underline;cursor:pointer;margin-top:12px;padding:4px 8px}',
    '.skp-fine{margin:8px 0 0;font-size:13px;color:#aaa}',
    '.skp-close{position:absolute;top:6px;right:6px;width:40px;height:40px;border:0;background:none;color:#fff;opacity:.75;font-size:26px;line-height:1;cursor:pointer}',
    '.skp-close:hover{opacity:1}',
    '@keyframes skp-fade{from{opacity:0}}',
    '@media (prefers-reduced-motion:reduce){.skp-overlay{animation:none}}'
  ].join('\n');

  function show() {
    if (document.getElementById('skp-overlay')) return;
    markSeen();

    var font = document.createElement('link');
    font.rel = 'stylesheet';
    font.href = 'https://fonts.googleapis.com/css2?family=Oswald:wght@600&display=swap';
    document.head.appendChild(font);

    var style = document.createElement('style');
    style.textContent = css;
    document.head.appendChild(style);

    var lastFocus = document.activeElement;
    var overlay = document.createElement('div');
    overlay.id = 'skp-overlay';
    overlay.className = 'skp-overlay';
    overlay.innerHTML =
      '<div class="skp-card" role="dialog" aria-modal="true" aria-labelledby="skp-title">' +
        '<button type="button" class="skp-close" aria-label="Close">&times;</button>' +
        '<div class="skp-top">' +
          '<img class="skp-logo" src="' + base + 'images/skog-logo.png" alt="SK&Ouml;G">' +
          '<h2 class="skp-title" id="skp-title">Missed Black Friday?<span>Take 10% off.</span></h2>' +
          '<p class="skp-sub">Still time to save!</p>' +
        '</div>' +
        '<div class="skp-perf" aria-hidden="true"></div>' +
        '<div class="skp-bot">' +
          '<div class="skp-code" aria-label="Coupon code ' + PROMO.code.split('').join(' ') + '">' + PROMO.code + '</div>' +
          '<a class="skp-btn" href="' + PROMO.link + '" target="_blank" rel="noopener">Copy &amp; Shop</a>' +
          '<p class="skp-fine">Paste the code at Amazon checkout.</p>' +
          '<button type="button" class="skp-no">No thanks</button>' +
        '</div>' +
      '</div>';
    document.body.appendChild(overlay);

    var btn = overlay.querySelector('.skp-btn');

    function close() {
      document.removeEventListener('keydown', onKey);
      if (overlay.parentNode) overlay.parentNode.removeChild(overlay);
      if (lastFocus && lastFocus.focus) { try { lastFocus.focus(); } catch (e) {} }
    }
    function onKey(e) {
      if (e.key === 'Escape') { track('promo_popup_dismiss'); close(); }
    }

    // Copy the code, then let the link open the attribution URL in a new tab.
    btn.addEventListener('click', function () {
      copyCode();
      track('promo_copy_shop');
      btn.textContent = 'Code copied! Open Amazon again';
    });

    overlay.querySelector('.skp-close').addEventListener('click', function () { track('promo_popup_dismiss'); close(); });
    overlay.querySelector('.skp-no').addEventListener('click', function () { track('promo_popup_dismiss'); close(); });
    overlay.addEventListener('click', function (e) { if (e.target === overlay) { track('promo_popup_dismiss'); close(); } });
    document.addEventListener('keydown', onKey);

    track('promo_popup_view');
    btn.focus();
  }

  function schedule() { setTimeout(show, 2000); }
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', schedule);
  } else {
    schedule();
  }
})();
