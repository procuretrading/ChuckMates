/*
 * Cyber Monday 2026 popup (homepage + Premium Series page).
 * - Shows once per visitor, ~1.5s after load.
 * - Stops showing automatically at 11:59 PM Pacific, Monday Nov 30, 2026.
 * - "SEE ALL DEALS" -> Amazon store Cyber Monday deals (attribution link).
 * - "Copy" -> copies CYBERCHUCK and opens the Premium 1-Pack (attribution link).
 * Safe to delete this file and its <script> tags after the promo ends.
 */
(function () {
  'use strict';

  var END = Date.parse('2026-12-01T07:59:00Z'); // 11:59 PM PST, Nov 30, 2026
  var KEY = 'skog_cm26_popup_seen';
  var CODE = 'CYBERCHUCK';
  var DEALS_URL = 'https://www.amazon.com/stores/page/F2A0A9CD-372D-418D-945C-67F42AFB3B81/deals?maas=maas_adg_14CCC3E0BCD18C8A91ECB8918B35DBB9_afap_abs&ref_=aa_maas&tag=maas';
  var PRODUCT_URL = 'https://www.amazon.com/Chuck-Premium-Quick-Connect-Accessory-Inflators/dp/B0CYDXGGH2?maas=maas_adg_86D287B091F4E751A7686E326D5FFA08_afap_abs&ref_=aa_maas&tag=maas';

  if (Date.now() > END) return;
  // ?cmpopup in the URL forces it to show (for testing)
  var force = /[?&]cmpopup\b/.test(location.search);
  try { if (!force && localStorage.getItem(KEY)) return; } catch (e) {}

  function track(name) {
    if (typeof window.gtag === 'function') {
      window.gtag('event', name, { promo: 'cyber_monday_2026', page_path: location.pathname });
    }
  }

  var css =
    '.cm26-scrim{position:fixed;inset:0;z-index:10000;background:rgba(10,10,10,.62);display:flex;align-items:center;justify-content:center;padding:16px;opacity:0;transition:opacity .25s ease}' +
    '.cm26-scrim.cm26-in{opacity:1}' +
    '.cm26{position:relative;width:min(440px,100%);max-height:calc(100vh - 32px);overflow-y:auto;color:#fff;text-align:center;filter:drop-shadow(0 24px 40px rgba(0,0,0,.45));transform:translateY(16px);transition:transform .3s ease;font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,sans-serif;line-height:1.5}' +
    '.cm26-scrim.cm26-in .cm26{transform:none}' +
    '.cm26:focus{outline:none}' +
    '.cm26-top{padding:34px 26px 24px;border-radius:14px 14px 0 0;background:radial-gradient(120% 90% at 50% 0%,#3a1a0a 0%,#141414 60%)}' +
    '.cm26-stub{display:flex;gap:14px;align-items:center;padding:18px 22px 22px;text-align:left;background-color:#141414;border-radius:0 0 14px 14px;position:relative}' +
    '.cm26-stub::before{content:"";position:absolute;top:0;left:18px;right:18px;border-top:2px dashed #3a3a3a}' +
    '.cm26-x{position:absolute;top:10px;right:10px;width:34px;height:34px;border-radius:50%;border:0;background:rgba(255,255,255,.12);color:#fff;font-size:22px;line-height:1;cursor:pointer;z-index:1}' +
    '.cm26-x:hover{background:rgba(255,255,255,.22)}' +
    '.cm26-eyebrow{font-size:12px;letter-spacing:.18em;text-transform:uppercase;color:#FF6600;font-weight:700}' +
    '.cm26 h2{font-family:"Barlow Condensed",Impact,"Arial Narrow",sans-serif;font-weight:800;font-size:3.6rem;line-height:.9;margin:8px 0 0;color:#fff;letter-spacing:.01em}' +
    '.cm26 h2 em{font-style:normal;color:#FF6600}' +
    '.cm26-date{margin-top:8px;font-size:14px;font-weight:700;letter-spacing:.14em;text-transform:uppercase;color:#fff;opacity:.85}' +
    '.cm26-sub{color:#cfcfcf;font-size:14.5px;margin:12px auto 20px;max-width:32ch}' +
    '.cm26-cta{display:inline-block;background:#E60909;color:#fff!important;text-decoration:none;font-weight:700;font-size:14px;letter-spacing:.08em;padding:10px 22px;border-radius:0;transition:background .15s,transform .15s}' +
    '.cm26-cta:hover{background:#c40707;transform:translateY(-1px)}' +
    '.cm26-stub img{width:84px;height:84px;border-radius:8px;object-fit:cover;flex:none;border:1px solid #2a2a2a;background:#fff}' +
    '.cm26-t{font-size:12.5px;color:#bdbdbd;line-height:1.4;min-width:0}' +
    '.cm26-t strong{color:#fff;display:block;font-size:13.5px;margin-bottom:2px}' +
    '.cm26-row{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin-top:8px}' +
    '.cm26-code{font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-weight:700;letter-spacing:.08em;font-size:17px;color:#c99a2e;background:#1f1f1f;border:1px solid #333;padding:4px 10px;border-radius:4px}' +
    '.cm26-copy{display:inline-block;background:#fff;color:#141414!important;text-decoration:none;font-weight:600;font-size:12px;padding:6px 12px;border-radius:4px;white-space:nowrap}' +
    '.cm26-copy:hover{background:#e9e9e9}' +
    '.cm26 a:focus-visible,.cm26-x:focus-visible{outline:3px solid #FF6600;outline-offset:2px}' +
    '@media (max-width:420px){.cm26 h2{font-size:2.9rem}.cm26-top{padding:30px 20px 22px}.cm26-stub{padding:16px 18px 20px}.cm26-stub img{width:72px;height:72px}}' +
    '@media (prefers-reduced-motion:reduce){.cm26-scrim,.cm26{transition:none}}';

  var html =
    '<div class="cm26" tabindex="-1" role="dialog" aria-modal="true" aria-labelledby="cm26-title">' +
      '<button type="button" class="cm26-x" aria-label="Close">&times;</button>' +
      '<div class="cm26-top">' +
        '<div class="cm26-eyebrow">SKÖG® Tools</div>' +
        '<h2 id="cm26-title">CYBER <em>MONDAY</em><br>DEALS</h2>' +
        '<div class="cm26-date">November 30, 2026</div>' +
        '<p class="cm26-sub">Chuck Mates® and more, marked down on Amazon today only.</p>' +
        '<a class="cm26-cta" href="' + DEALS_URL + '" target="_blank" rel="noopener">SEE ALL DEALS</a>' +
      '</div>' +
      '<div class="cm26-stub">' +
        '<img src="images/premium-1pk-popup-B0CYDXGGH2.webp" alt="Chuck Mates® Premium Speed Clip 1-Pack" width="84" height="84">' +
        '<div class="cm26-t"><strong>Deal units already sold out, but...</strong>get the same 15% off with code:' +
          '<div class="cm26-row"><span class="cm26-code">' + CODE + '</span>' +
          '<a class="cm26-copy" href="' + PRODUCT_URL + '" target="_blank" rel="noopener">Copy</a></div>' +
        '</div>' +
      '</div>' +
    '</div>';

  function show() {
    var font = document.createElement('link');
    font.rel = 'stylesheet';
    font.href = 'https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@800&display=swap';
    document.head.appendChild(font);

    var style = document.createElement('style');
    style.textContent = css;
    document.head.appendChild(style);

    var scrim = document.createElement('div');
    scrim.className = 'cm26-scrim';
    scrim.innerHTML = html;
    document.body.appendChild(scrim);

    var lastFocus = document.activeElement;
    var closeBtn = scrim.querySelector('.cm26-x');

    try { localStorage.setItem(KEY, '1'); } catch (e) {}
    track('cm26_popup_view');

    requestAnimationFrame(function () { scrim.classList.add('cm26-in'); });
    scrim.querySelector('.cm26').focus({ preventScroll: true });

    function close() {
      scrim.classList.remove('cm26-in');
      document.removeEventListener('keydown', onKey);
      setTimeout(function () { scrim.remove(); }, 250);
      if (lastFocus && lastFocus.focus) lastFocus.focus({ preventScroll: true });
    }
    function onKey(e) {
      if (e.key === 'Escape') { close(); return; }
      if (e.key === 'Tab') { // keep focus inside the popup
        var f = scrim.querySelectorAll('button,a[href]');
        var first = f[0], last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    }

    closeBtn.addEventListener('click', function () { track('cm26_popup_close'); close(); });
    scrim.addEventListener('click', function (e) { if (e.target === scrim) { track('cm26_popup_close'); close(); } });
    document.addEventListener('keydown', onKey);

    scrim.querySelector('.cm26-cta').addEventListener('click', function () {
      track('cm26_popup_deals_click');
    });

    // One tap: copy the code, then let the link open the product page in a new tab.
    var copy = scrim.querySelector('.cm26-copy');
    copy.addEventListener('click', function () {
      track('cm26_popup_code_copy');
      var done = function () { copy.textContent = 'Copied ✓'; setTimeout(function () { copy.textContent = 'Copy'; }, 2000); };
      try {
        navigator.clipboard.writeText(CODE).then(done, fallback);
      } catch (e) { fallback(); }
    });
    function fallback() {
      var ta = document.createElement('textarea');
      ta.value = CODE;
      ta.setAttribute('readonly', '');
      ta.style.cssText = 'position:fixed;opacity:0;top:0;left:0';
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand('copy'); copy.textContent = 'Copied ✓'; } catch (e) {}
      ta.remove();
    }
  }

  function start() { setTimeout(show, 1500); }
  if (document.readyState === 'complete') start();
  else window.addEventListener('load', start);
})();
