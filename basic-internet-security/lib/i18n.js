/* Papermorph i18n: EN/ID toggle for text + narration audio + canvas labels. */
(function () {
  var KEY = 'papermorph-lang';
  function saved() { try { return localStorage.getItem(KEY); } catch (e) { return null; } }
  window.__pmLang = saved() || 'en';
  function apply(l) {
    window.__pmLang = l;
    document.documentElement.lang = l;
    document.querySelectorAll('[data-id-html]').forEach(function (el) {
      if (el.__enHtml === undefined) el.__enHtml = el.innerHTML;
      el.innerHTML = (l === 'id') ? el.getAttribute('data-id-html') : el.__enHtml;
    });
    document.querySelectorAll('audio[data-id-src]').forEach(function (a) {
      if (a.__enSrc === undefined) a.__enSrc = a.getAttribute('src');
      var want = (l === 'id') ? a.getAttribute('data-id-src') : a.__enSrc;
      if (a.getAttribute('src') !== want) { var p = !a.paused; a.src = want; if (p) a.play(); }
    });
    document.querySelectorAll('.pm-lang-btn').forEach(function (b) {
      b.classList.toggle('pm-on', b.dataset.lang === l);
    });
    window.dispatchEvent(new Event('resize'));
  }
  function build() {
    var st = document.createElement('style');
    st.textContent = '.pm-lang{position:fixed;right:12px;bottom:12px;z-index:9999;display:flex;gap:4px;background:rgba(20,20,20,.55);padding:4px;border-radius:999px}' +
      '.pm-lang-btn{border:0;cursor:pointer;font:600 12px/1 sans-serif;letter-spacing:.05em;color:#eee;background:transparent;padding:6px 10px;border-radius:999px}' +
      '.pm-lang-btn.pm-on{background:#e8b34b;color:#1c1915}';
    document.head.appendChild(st);
    var wrap = document.createElement('div');
    wrap.className = 'pm-lang';
    wrap.innerHTML = '<button type="button" class="pm-lang-btn" data-lang="en">EN</button><button type="button" class="pm-lang-btn" data-lang="id">ID</button>';
    document.body.appendChild(wrap);
    wrap.addEventListener('click', function (e) {
      var b = e.target.closest('.pm-lang-btn'); if (!b) return;
      try { localStorage.setItem(KEY, b.dataset.lang); } catch (err) {}
      apply(b.dataset.lang);
    });
    apply(window.__pmLang);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', build); else build();
})();
