/* الثعلب — site behaviour. No dependencies. */
(function () {
  'use strict';

  var CFG = window.THALAB || {};
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------------- theme ---------------- */
  var root = document.documentElement;
  var metaTheme = $('meta[name="theme-color"]');

  function applyTheme(t) {
    root.setAttribute('data-theme', t);
    if (metaTheme) metaTheme.setAttribute('content', t === 'light' ? '#fbf7f1' : '#0b0a09');
    $$('[data-theme-toggle]').forEach(function (b) {
      b.setAttribute('aria-label', t === 'light' ? b.dataset.labelDark || 'Dark' : b.dataset.labelLight || 'Light');
      b.setAttribute('aria-pressed', t === 'light' ? 'true' : 'false');
    });
  }
  var saved = null;
  try { saved = localStorage.getItem('thalab-theme'); } catch (e) {}
  var qp = new URLSearchParams(location.search).get('theme');
  if (qp === 'light' || qp === 'dark') saved = qp;
  applyTheme(saved === 'light' ? 'light' : 'dark');
  $$('[data-theme-toggle]').forEach(function (b) {
    b.addEventListener('click', function () {
      var next = root.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
      applyTheme(next);
      try { localStorage.setItem('thalab-theme', next); } catch (e) {}
    });
  });

  /* ---------------- nav ---------------- */
  var nav = $('.nav');
  var bar = $('.progress');

  function onScroll() {
    var y = window.scrollY || 0;
    if (nav) nav.classList.toggle('is-stuck', y > 12);
    if (bar) {
      var h = document.documentElement.scrollHeight - window.innerHeight;
      var p = h > 0 ? Math.min(1, y / h) : 0;
      bar.style.transform = 'scaleX(' + p + ')';
    }
  }
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll);

  var burger = $('[data-burger]');
  var sheet = $('.sheet');
  if (burger && sheet) {
    var setSheet = function (open) {
      sheet.classList.toggle('is-open', open);
      burger.setAttribute('aria-expanded', open ? 'true' : 'false');
      document.body.style.overflow = open ? 'hidden' : '';
    };
    burger.addEventListener('click', function () {
      setSheet(!sheet.classList.contains('is-open'));
    });
    $$('a', sheet).forEach(function (a) { a.addEventListener('click', function () { setSheet(false); }); });
    window.addEventListener('keydown', function (e) { if (e.key === 'Escape') setSheet(false); });
  }

  /* active nav link */
  var navLinks = $$('.nav__links a[href^="#"]');
  if (navLinks.length && 'IntersectionObserver' in window) {
    var byId = {};
    navLinks.forEach(function (a) { byId[a.getAttribute('href').slice(1)] = a; });
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        var link = byId[en.target.id];
        if (!link) return;
        navLinks.forEach(function (a) { a.classList.remove('is-active'); });
        link.classList.add('is-active');
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    Object.keys(byId).forEach(function (id) {
      var el = document.getElementById(id);
      if (el) spy.observe(el);
    });
  }

  /* ---------------- reveal ---------------- */
  var revs = $$('[data-reveal]');
  if (reduce || !('IntersectionObserver' in window)) {
    revs.forEach(function (el) { el.classList.add('is-in'); });
  } else {
    var ro = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('is-in'); ro.unobserve(en.target); }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    revs.forEach(function (el) { ro.observe(el); });
  }

  /* ---------------- count up ---------------- */
  function countUp(el, to, suffix) {
    if (reduce) { el.textContent = to + (suffix || ''); return; }
    var from = 0, dur = 1100, t0 = null;
    function step(t) {
      if (t0 === null) t0 = t;
      var p = Math.min(1, (t - t0) / dur);
      var eased = 1 - Math.pow(1 - p, 3);
      el.textContent = Math.round(from + (to - from) * eased) + (suffix || '');
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }
  var counts = $$('[data-count]');
  if (counts.length && reduce) {
    counts.forEach(function (el) { el.textContent = el.dataset.count + (el.dataset.suffix || ''); });
  } else if (counts.length) {
    if (!('IntersectionObserver' in window)) {
      counts.forEach(function (el) { countUp(el, +el.dataset.count, el.dataset.suffix || ''); });
    } else {
      var co = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (!en.isIntersecting) return;
          countUp(en.target, +en.target.dataset.count, en.target.dataset.suffix || '');
          co.unobserve(en.target);
        });
      }, { threshold: 0.4 });
      counts.forEach(function (el) { co.observe(el); });
    }
  }

  /* ---------------- hero phone rotation ---------------- */
  var rot = $('[data-rotate]');
  if (rot && !reduce) {
    var shots = (rot.dataset.rotate || '').split(',').filter(Boolean);
    var idx = 0;
    setInterval(function () {
      idx = (idx + 1) % shots.length;
      rot.style.opacity = '0';
      setTimeout(function () {
        rot.src = shots[idx];
        rot.style.opacity = '1';
      }, 420);
    }, 4600);
  }

  /* subtle parallax on the hero phones */
  var art = $('.hero__art');
  if (art && !reduce && window.matchMedia('(pointer: fine)').matches) {
    var ph = $$('.phone', art);
    var rest = function (p) {
      if (p.classList.contains('p-hero--c')) return 'translateX(-50%)';
      return 'rotate(' + (p.classList.contains('p-hero--l') ? -14 : 14) + 'deg) translateZ(-80px)';
    };
    art.addEventListener('pointermove', function (e) {
      var r = art.getBoundingClientRect();
      var dx = (e.clientX - r.left) / r.width - 0.5;
      var dy = (e.clientY - r.top) / r.height - 0.5;
      ph.forEach(function (p) {
        var k = p.classList.contains('p-hero--c') ? 14 : 8;
        p.style.transform = rest(p) + ' translate3d(' + (dx * k).toFixed(2) + 'px,' + (dy * k).toFixed(2) + 'px,0)';
      });
    });
    art.addEventListener('pointerleave', function () {
      ph.forEach(function (p) { p.style.transform = rest(p); });
    });
  }

  /* ---------------- showcase ---------------- */
  var stage = $('[data-stage]');
  if (stage) {
    var layerA = $('[data-layer="a"]', stage);
    var layerB = $('[data-layer="b"]', stage);
    var tabs = $$('[data-screen]');
    var themes = $$('[data-shot-theme]');
    var title = $('[data-shot-title]');
    var desc = $('[data-shot-desc]');
    var state = { screen: tabs.length ? tabs[0].dataset.screen : 'home', theme: 'light' };

    function src(name, theme) { return 'assets/screens/' + name + '-' + theme + '.webp'; }

    function paint() {
      var on = layerA.classList.contains('is-on') ? layerA : layerB;
      var off = on === layerA ? layerB : layerA;
      off.src = src(state.screen, state.theme);
      off.classList.add('is-on');
      on.classList.remove('is-on');
    }
    tabs.forEach(function (t) {
      t.addEventListener('click', function () {
        tabs.forEach(function (x) { x.setAttribute('aria-selected', 'false'); });
        t.setAttribute('aria-selected', 'true');
        state.screen = t.dataset.screen;
        if (title) title.textContent = t.dataset.title || '';
        if (desc) desc.textContent = t.dataset.desc || '';
        paint();
      });
    });
    themes.forEach(function (b) {
      b.addEventListener('click', function () {
        themes.forEach(function (x) { x.setAttribute('aria-pressed', 'false'); });
        b.setAttribute('aria-pressed', 'true');
        state.theme = b.dataset.shotTheme;
        paint();
      });
    });
  }

  /* ---------------- lightbox ---------------- */
  var lb = $('[data-lb]');
  if (lb) {
    var lbImg = $('[data-lb-img]', lb);
    var lbCap = $('[data-lb-cap]', lb);
    var items = $$('[data-gal]');
    var gi = 0;
    var openLb = function (i) {
      gi = (i + items.length) % items.length;
      var it = items[gi];
      lbImg.src = it.dataset.gal;
      if (lbCap) lbCap.textContent = it.dataset.cap || '';
      lb.classList.add('is-open');
      document.body.style.overflow = 'hidden';
    };
    var closeLb = function () {
      lb.classList.remove('is-open');
      document.body.style.overflow = '';
    };
    items.forEach(function (it, i) {
      it.addEventListener('click', function () { openLb(i); });
      it.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openLb(i); }
      });
    });
    $('[data-lb-close]', lb).addEventListener('click', closeLb);
    $('[data-lb-prev]', lb).addEventListener('click', function () { openLb(gi - 1); });
    $('[data-lb-next]', lb).addEventListener('click', function () { openLb(gi + 1); });
    lb.addEventListener('click', function (e) { if (e.target === lb) closeLb(); });
    window.addEventListener('keydown', function (e) {
      if (!lb.classList.contains('is-open')) return;
      if (e.key === 'Escape') closeLb();
      if (e.key === 'ArrowRight') openLb(gi + 1);
      if (e.key === 'ArrowLeft') openLb(gi - 1);
    });
  }

  /* ---------------- copy hash ---------------- */
  $$('[data-copy]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var text = btn.dataset.copy;
      var done = function () {
        var old = btn.textContent;
        btn.textContent = btn.dataset.doneLabel || 'OK';
        btn.classList.add('is-done');
        setTimeout(function () { btn.textContent = old; btn.classList.remove('is-done'); }, 1800);
      };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(done, done);
      } else {
        var ta = document.createElement('textarea');
        ta.value = text; document.body.appendChild(ta); ta.select();
        try { document.execCommand('copy'); } catch (e) {}
        document.body.removeChild(ta);
        done();
      }
    });
  });

  /* ---------------- counters ----------------
     downloads: the real number GitHub reports for the release APKs
     visits / clicks: a small counter service that stores a number only
  ------------------------------------------- */
  var C = CFG.counters || {};

  function abacus(path, method) {
    if (!C.base) return Promise.reject(new Error('no counter'));
    return fetch(C.base + '/' + (method || 'get') + '/' + C.namespace + '/' + path, { cache: 'no-store' })
      .then(function (r) { if (!r.ok) throw new Error('http ' + r.status); return r.json(); })
      .then(function (j) { return typeof j.value === 'number' ? j.value : null; });
  }

  function paint(el, value, suffix) {
    if (!el) return;
    if (value === null || value === undefined) { el.textContent = '—'; return; }
    el.textContent = value.toLocaleString('en-US') + (suffix || '');
    el.classList.add('is-live');
  }

  /* visits */
  if (C.enabled && C.base) {
    var d = new Date();
    var dayKey = 'd' + d.getFullYear() + ('0' + (d.getMonth() + 1)).slice(-2) + ('0' + d.getDate()).slice(-2);
    var seen = false;
    try { seen = sessionStorage.getItem('thalab-seen') === '1'; } catch (e) {}

    var total = seen ? abacus('visits') : abacus('visits', 'hit').catch(function () { return abacus('visits'); });
    total.then(function (v) { $$('[data-visits]').forEach(function (el) { paint(el, v); }); }).catch(function () {});

    var today = seen ? abacus(dayKey) : abacus(dayKey, 'hit').catch(function () { return abacus(dayKey); });
    today.then(function (v) { paint($('[data-visits-today]'), v); }).catch(function () {});

    try { sessionStorage.setItem('thalab-seen', '1'); } catch (e) {}
  }

  /* downloads from GitHub */
  var dlEl = $('[data-downloads]');
  if (dlEl && CFG.repo) {
    var CACHE = 'thalab-dl';
    var cached = null;
    try { cached = JSON.parse(localStorage.getItem(CACHE) || 'null'); } catch (e) {}
    var paintDl = function (n) { paint(dlEl, n); };

    if (cached && cached.t && Date.now() - cached.t < 15 * 60 * 1000) {
      paintDl(cached.v);
    } else {
      fetch('https://api.github.com/repos/' + CFG.repo + '/releases?per_page=100', { headers: { Accept: 'application/vnd.github+json' } })
        .then(function (r) { if (!r.ok) throw new Error('http ' + r.status); return r.json(); })
        .then(function (rel) {
          var n = 0;
          rel.forEach(function (r) {
            (r.assets || []).forEach(function (a) {
              if (/\.apk$/i.test(a.name)) n += a.download_count || 0;
            });
          });
          paintDl(n);
          try { localStorage.setItem(CACHE, JSON.stringify({ v: n, t: Date.now() })); } catch (e) {}
        })
        .catch(function () { if (cached) paintDl(cached.v); else paintDl(null); });
    }
  }

  /* download clicks */
  $$('[data-dl]').forEach(function (a) {
    a.addEventListener('click', function () {
      if (C.enabled && C.base) { abacus('clicks', 'hit').catch(function () {}); }
    });
  });

  /* ---------------- year ---------------- */
  $$('[data-year]').forEach(function (el) { el.textContent = new Date().getFullYear(); });
})();
