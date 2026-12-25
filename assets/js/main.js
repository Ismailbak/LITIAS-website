/* ==========================================================================
   LITIAS — Interactions (kept deliberately small)
   ========================================================================== */
(function () {
  'use strict';

  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  document.addEventListener('DOMContentLoaded', function () {
    if (typeof initI18n === 'function') initI18n();
    initNav();
    initTheme();
    // no dragging anywhere: photos, links and selected text stay put (copying still works)
    document.addEventListener('dragstart', function (e) { e.preventDefault(); });
    initReveal();
    initHeadline();
    initCounters();
    initTransitions();
    initLightbox();
    initContactForm();
    // placeholder links (social profiles not provided yet) do nothing
    document.querySelectorAll('a[data-placeholder]').forEach(function (a) {
      a.setAttribute('aria-disabled', 'true');
      a.addEventListener('click', function (e) { e.preventDefault(); });
    });
    document.querySelectorAll('[data-year]').forEach(function (el) { el.textContent = new Date().getFullYear(); });
  });

  // ---------- Navigation ----------
  function initNav() {
    var page = document.body.getAttribute('data-page');
    document.querySelectorAll('[data-nav]').forEach(function (l) {
      if (l.getAttribute('data-nav') === page) { l.classList.add('active'); l.setAttribute('aria-current', 'page'); }
    });

    var nav = document.querySelector('.nav');
    if (nav) {
      var onScroll = function () { nav.classList.toggle('is-scrolled', nav.getBoundingClientRect().top <= 0 && window.scrollY > 40); };
      window.addEventListener('scroll', onScroll, { passive: true });
      onScroll();
    }

    var btn = document.querySelector('.menu-btn');
    var menu = document.getElementById('menu');
    if (!btn || !menu) return;
    var label = btn.querySelector('[data-i18n]');
    var setOpen = function (open) {
      if (open) menu.style.top = nav.getBoundingClientRect().bottom + 'px';
      menu.classList.toggle('open', open);
      document.body.classList.toggle('menu-open', open);
      btn.setAttribute('aria-expanded', String(open));
      menu.setAttribute('aria-hidden', String(!open));
      if (label) {
        label.setAttribute('data-i18n', open ? 'common.close' : 'common.menu');
        if (typeof applyTranslations === 'function') applyTranslations(getCurrentLang());
      }
    };
    btn.addEventListener('click', function () { setOpen(!menu.classList.contains('open')); });
    menu.querySelectorAll('a').forEach(function (a) { a.addEventListener('click', function () { setOpen(false); }); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && menu.classList.contains('open')) setOpen(false); });
  }

  // ---------- Light / dark theme (light by default, choice remembered) ----------
  function initTheme() {
    var html = document.documentElement;
    var meta = document.querySelector('meta[name="theme-color"]');
    var btns = document.querySelectorAll('[data-theme-toggle]');
    var apply = function (theme, announce) {
      if (theme === 'dark') html.setAttribute('data-theme', 'dark'); else html.removeAttribute('data-theme');
      if (meta) meta.setAttribute('content', theme === 'dark' ? '#0a0d12' : '#f6f7f9');
      btns.forEach(function (b) { b.setAttribute('aria-pressed', String(theme === 'dark')); });
      if (announce) document.dispatchEvent(new CustomEvent('theme:change', { detail: { theme: theme } }));
    };
    apply(html.getAttribute('data-theme') === 'dark' ? 'dark' : 'light', false);
    btns.forEach(function (b) {
      b.addEventListener('click', function () {
        var next = html.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
        try { localStorage.setItem('litias-theme', next); } catch (e) { /* private mode */ }
        apply(next, true);
      });
    });
  }

  // ---------- Reveal on scroll ----------
  function initReveal() {
    var els = document.querySelectorAll('[data-reveal]');
    if (!els.length) return;
    if (reduced || !('IntersectionObserver' in window)) {
      els.forEach(function (el) { el.classList.add('is-visible'); });
      return;
    }
    document.querySelectorAll('[data-stagger]').forEach(function (group) {
      group.querySelectorAll(':scope > [data-reveal]').forEach(function (el, i) {
        el.style.setProperty('--d', (i * 0.07).toFixed(2) + 's');
      });
    });
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('is-visible'); io.unobserve(e.target); }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });
    els.forEach(function (el) { io.observe(el); });
  }

  // ---------- Headline rises word by word (re-split after a language switch) ----------
  function initHeadline() {
    var el = document.querySelector('.headline');
    if (!el || reduced) return;
    var i = 0;
    var wrap = function (node) {
      Array.prototype.slice.call(node.childNodes).forEach(function (child) {
        if (child.nodeType === 3) {
          var frag = document.createDocumentFragment();
          child.textContent.split(/(\s+)/).forEach(function (part) {
            if (!part) return;
            if (/^\s+$/.test(part)) { frag.appendChild(document.createTextNode(' ')); return; }
            var w = document.createElement('span'); w.className = 'w';
            var inner = document.createElement('span'); inner.textContent = part; inner.style.setProperty('--i', i++);
            w.appendChild(inner); frag.appendChild(w);
          });
          node.replaceChild(frag, child);
        } else if (child.nodeType === 1) { wrap(child); }
      });
    };
    var run = function (animate) {
      i = 0;
      wrap(el);
      el.classList.add('is-split');
      if (!animate) { el.classList.add('is-in'); return; }
      el.classList.remove('is-in');
      requestAnimationFrame(function () { requestAnimationFrame(function () { el.classList.add('is-in'); }); });
    };
    run(true);
    document.addEventListener('i18n:applied', function () { run(false); });
  }

  // ---------- Key figures count up when seen ----------
  function initCounters() {
    var els = document.querySelectorAll('[data-count]');
    if (!els.length) return;
    var go = function (el) {
      var end = parseFloat(el.getAttribute('data-count')), from = parseFloat(el.getAttribute('data-from') || '0');
      if (reduced) { el.textContent = end; return; }
      var t0 = performance.now();
      (function step(now) {
        var p = Math.min(1, (now - t0) / 1400);
        el.textContent = Math.round(from + (end - from) * (1 - Math.pow(1 - p, 4)));
        if (p < 1) requestAnimationFrame(step);
      })(t0);
    };
    if (!('IntersectionObserver' in window)) { els.forEach(go); return; }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { if (e.isIntersecting) { go(e.target); io.unobserve(e.target); } });
    }, { threshold: 0.6 });
    els.forEach(function (el) { io.observe(el); });
  }

  // ---------- Cross-fade between pages ----------
  function initTransitions() {
    var html = document.documentElement;
    window.addEventListener('pageshow', function () { html.classList.remove('is-leaving'); });
    if (reduced) return;
    document.addEventListener('click', function (e) {
      var a = e.target.closest('a');
      if (!a || e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      var href = a.getAttribute('href');
      if (!href || href.charAt(0) === '#' || a.target === '_blank' || a.hasAttribute('data-lightbox')) return;
      if (/^(mailto:|tel:|https?:)/i.test(href) || !/\.html(#.*)?$/i.test(href)) return;
      var url = new URL(href, location.href);
      if (url.pathname === location.pathname) return;
      e.preventDefault();
      html.classList.add('is-leaving');
      setTimeout(function () { location.href = url.href; }, 260);
    });
  }

  // ---------- Lightbox ----------
  function initLightbox() {
    var items = Array.prototype.slice.call(document.querySelectorAll('[data-lightbox]'));
    if (!items.length) return;
    var box = document.createElement('div');
    box.className = 'lightbox';
    box.setAttribute('role', 'dialog');
    box.setAttribute('aria-modal', 'true');
    box.setAttribute('aria-hidden', 'true');
    box.innerHTML =
      '<span class="lightbox__count"></span>' +
      '<button class="lightbox__btn lightbox__close" type="button">Esc ×</button>' +
      '<button class="lightbox__btn lightbox__prev" type="button" aria-label="Précédent / Previous">←</button>' +
      '<figure><img alt=""><figcaption></figcaption></figure>' +
      '<button class="lightbox__btn lightbox__next" type="button" aria-label="Suivant / Next">→</button>';
    document.body.appendChild(box);
    var img = box.querySelector('img'), cap = box.querySelector('figcaption'), count = box.querySelector('.lightbox__count');
    var idx = 0, lastFocus = null;

    var show = function (i) {
      idx = (i + items.length) % items.length;
      var it = items[idx], thumb = it.querySelector('img');
      var caption = it.closest('figure') && it.closest('figure').querySelector('figcaption');
      img.src = it.getAttribute('href');
      img.alt = thumb ? thumb.alt : '';
      cap.textContent = caption ? caption.textContent.trim() : '';
      count.textContent = (idx + 1) + ' / ' + items.length;
    };
    var open = function (i) {
      lastFocus = document.activeElement;
      show(i);
      box.classList.add('open');
      box.setAttribute('aria-hidden', 'false');
      document.body.classList.add('menu-open');
      box.querySelector('.lightbox__close').focus();
    };
    var close = function () {
      box.classList.remove('open');
      box.setAttribute('aria-hidden', 'true');
      document.body.classList.remove('menu-open');
      if (lastFocus) lastFocus.focus();
    };
    items.forEach(function (it, i) { it.addEventListener('click', function (e) { e.preventDefault(); open(i); }); });
    box.querySelector('.lightbox__close').addEventListener('click', close);
    box.querySelector('.lightbox__prev').addEventListener('click', function () { show(idx - 1); });
    box.querySelector('.lightbox__next').addEventListener('click', function () { show(idx + 1); });
    box.addEventListener('click', function (e) { if (e.target === box) close(); });
    document.addEventListener('keydown', function (e) {
      if (!box.classList.contains('open')) return;
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowLeft') show(idx - 1);
      if (e.key === 'ArrowRight') show(idx + 1);
    });
  }

  // ---------- Contact form → opens the visitor's mail client ----------
  function initContactForm() {
    var form = document.querySelector('[data-mailto]');
    if (!form) return;
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var f = new FormData(form);
      var subject = (f.get('subject') || 'Contact LITIAS').toString();
      var body = (f.get('message') || '').toString() + '\n\n— ' + (f.get('name') || '') + ' <' + (f.get('email') || '') + '>';
      location.href = 'mailto:' + form.getAttribute('data-mailto') +
        '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
    });
  }
})();
