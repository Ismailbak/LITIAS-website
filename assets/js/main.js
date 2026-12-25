/* ==========================================================================
   LITIAS — Interactions & animation
   ========================================================================== */
(function () {
  'use strict';

  var html = document.documentElement;
  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  document.addEventListener('DOMContentLoaded', function () {
    if (typeof initI18n === 'function') initI18n();
    initLoader();
    initTransitions();
    initNav();
    initProgress();
    initSplitTitle();
    initReveal();
    initCounters();
    initTilt();
    initMagnetic();
    initCursorGlow();
    initQuote();
    initLightbox();
    initContactForm();
    document.querySelectorAll('[data-year]').forEach(function (el) { el.textContent = new Date().getFullYear(); });
  });

  // ---------- Loader ----------
  function initLoader() {
    var done = function () { html.classList.add('is-loaded'); };
    if (document.readyState === 'complete') setTimeout(done, 150);
    else window.addEventListener('load', function () { setTimeout(done, 150); });
    setTimeout(done, 2500); // never block the page
  }

  // ---------- Page transitions ----------
  function initTransitions() {
    window.addEventListener('pageshow', function () { html.classList.remove('is-leaving'); html.classList.add('is-loaded'); });
    if (reduced) return;
    document.addEventListener('click', function (e) {
      var a = e.target.closest('a');
      if (!a || e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      var href = a.getAttribute('href');
      if (!href || href.charAt(0) === '#' || a.target === '_blank' || a.hasAttribute('download')) return;
      if (/^(mailto:|tel:|https?:)/i.test(href)) return;
      if (!/\.html(#.*)?$/i.test(href)) return;
      var url = new URL(href, location.href);
      if (url.pathname === location.pathname) return;
      e.preventDefault();
      html.classList.add('is-leaving');
      setTimeout(function () { location.href = url.href; }, 320);
    });
  }

  // ---------- Navigation ----------
  function initNav() {
    var nav = document.querySelector('.nav');
    var burger = document.querySelector('.burger');
    var drawer = document.querySelector('.drawer');
    var page = document.body.getAttribute('data-page');

    document.querySelectorAll('[data-nav]').forEach(function (l) {
      if (l.getAttribute('data-nav') === page) { l.classList.add('active'); l.setAttribute('aria-current', 'page'); }
    });

    if (burger && drawer) {
      var setOpen = function (open) {
        burger.classList.toggle('active', open);
        drawer.classList.toggle('open', open);
        document.body.classList.toggle('menu-open', open);
        burger.setAttribute('aria-expanded', String(open));
        drawer.setAttribute('aria-hidden', String(!open));
      };
      burger.addEventListener('click', function () { setOpen(!drawer.classList.contains('open')); });
      drawer.querySelectorAll('a').forEach(function (a) { a.addEventListener('click', function () { setOpen(false); }); });
      document.addEventListener('keydown', function (e) { if (e.key === 'Escape') setOpen(false); });
    }

    if (!nav) return;
    var last = window.scrollY;
    var onScroll = function () {
      var y = window.scrollY;
      nav.classList.toggle('is-scrolled', y > 20);
      var hide = y > 300 && y > last && !document.body.classList.contains('menu-open');
      nav.classList.toggle('is-hidden', hide);
      last = y;
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  // ---------- Scroll progress ----------
  function initProgress() {
    var bar = document.querySelector('.scroll-progress');
    if (!bar) return;
    var ticking = false;
    var update = function () {
      var max = document.documentElement.scrollHeight - window.innerHeight;
      bar.style.transform = 'scaleX(' + (max > 0 ? window.scrollY / max : 0) + ')';
      ticking = false;
    };
    window.addEventListener('scroll', function () { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
    update();
  }

  // ---------- Split hero title into characters ----------
  function initSplitTitle() {
    document.querySelectorAll('[data-split]').forEach(function (el) {
      var text = el.textContent.trim();
      el.setAttribute('aria-label', text);
      el.textContent = '';
      Array.prototype.forEach.call(text, function (ch, i) {
        var s = document.createElement('span');
        s.className = 'char';
        s.setAttribute('aria-hidden', 'true');
        s.style.setProperty('--i', i);
        s.textContent = ch === ' ' ? '\u00a0' : ch;
        el.appendChild(s);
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
    // auto-stagger children of [data-stagger]
    document.querySelectorAll('[data-stagger]').forEach(function (group) {
      var step = parseFloat(group.getAttribute('data-stagger')) || 0.08;
      group.querySelectorAll(':scope > [data-reveal]').forEach(function (el, i) {
        el.style.setProperty('--d', (i * step).toFixed(2) + 's');
      });
    });
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('is-visible'); io.unobserve(e.target); }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -60px 0px' });
    els.forEach(function (el) { io.observe(el); });
  }

  // ---------- Counters ----------
  function initCounters() {
    var els = document.querySelectorAll('[data-count]');
    if (!els.length) return;
    var run = function (el) {
      var end = parseFloat(el.getAttribute('data-count'));
      var start = parseFloat(el.getAttribute('data-count-from') || '0');
      if (reduced) { el.textContent = end; return; }
      var t0 = performance.now(), dur = 1600;
      (function step(now) {
        var p = Math.min(1, (now - t0) / dur);
        var eased = 1 - Math.pow(1 - p, 4);
        el.textContent = Math.round(start + (end - start) * eased);
        if (p < 1) requestAnimationFrame(step);
      })(t0);
    };
    if (!('IntersectionObserver' in window)) { els.forEach(run); return; }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { if (e.isIntersecting) { run(e.target); io.unobserve(e.target); } });
    }, { threshold: 0.6 });
    els.forEach(function (el) { io.observe(el); });
  }

  // ---------- 3D tilt cards ----------
  function initTilt() {
    if (reduced || !finePointer) return;
    document.querySelectorAll('.tilt').forEach(function (card) {
      var glare = document.createElement('span');
      glare.className = 'tilt__glare';
      card.appendChild(glare);
      var max = parseFloat(card.getAttribute('data-tilt')) || 8;
      card.addEventListener('pointermove', function (e) {
        var r = card.getBoundingClientRect();
        var px = (e.clientX - r.left) / r.width, py = (e.clientY - r.top) / r.height;
        card.classList.add('is-tilting');
        card.style.setProperty('--ry', ((px - 0.5) * max * 2).toFixed(2) + 'deg');
        card.style.setProperty('--rx', ((0.5 - py) * max * 2).toFixed(2) + 'deg');
        card.style.setProperty('--gx', (px * 100).toFixed(1) + '%');
        card.style.setProperty('--gy', (py * 100).toFixed(1) + '%');
      });
      card.addEventListener('pointerleave', function () {
        card.classList.remove('is-tilting');
        card.style.setProperty('--rx', '0deg');
        card.style.setProperty('--ry', '0deg');
      });
    });
  }

  // ---------- Magnetic buttons ----------
  function initMagnetic() {
    if (reduced || !finePointer) return;
    document.querySelectorAll('[data-magnetic]').forEach(function (btn) {
      btn.addEventListener('pointermove', function (e) {
        var r = btn.getBoundingClientRect();
        btn.style.setProperty('--mx', ((e.clientX - r.left - r.width / 2) * 0.25).toFixed(1) + 'px');
        btn.style.setProperty('--my', ((e.clientY - r.top - r.height / 2) * 0.35).toFixed(1) + 'px');
      });
      btn.addEventListener('pointerleave', function () {
        btn.style.setProperty('--mx', '0px');
        btn.style.setProperty('--my', '0px');
      });
    });
  }

  // ---------- Cursor glow ----------
  function initCursorGlow() {
    if (reduced || !finePointer) return;
    var glow = document.createElement('div');
    glow.className = 'cursor-glow';
    document.body.appendChild(glow);
    var x = -999, y = -999, cx = x, cy = y, raf = null;
    var tick = function () {
      cx += (x - cx) * 0.12; cy += (y - cy) * 0.12;
      glow.style.transform = 'translate3d(' + cx.toFixed(1) + 'px,' + cy.toFixed(1) + 'px,0)';
      raf = (Math.abs(x - cx) > 0.5 || Math.abs(y - cy) > 0.5) ? requestAnimationFrame(tick) : null;
    };
    window.addEventListener('pointermove', function (e) {
      x = e.clientX; y = e.clientY;
      if (cx < -900) { cx = x; cy = y; }
      if (!raf) raf = requestAnimationFrame(tick);
    }, { passive: true });
  }

  // ---------- Quote: words light up as you scroll ----------
  function initQuote() {
    var quotes = document.querySelectorAll('[data-words]');
    if (!quotes.length || reduced) return;
    var split = function (q) {
      var text = q.textContent.trim();
      q.innerHTML = '';
      text.split(/\s+/).forEach(function (w, i, all) {
        var s = document.createElement('span');
        s.className = 'word';
        s.textContent = w;
        q.appendChild(s);
        if (i < all.length - 1) q.appendChild(document.createTextNode(' '));
      });
    };
    var update = function () {
      quotes.forEach(function (q) {
        var r = q.getBoundingClientRect(), vh = window.innerHeight;
        var p = Math.min(1, Math.max(0, (vh * 0.85 - r.top) / (r.height + vh * 0.35)));
        var words = q.querySelectorAll('.word');
        var lit = Math.round(p * words.length);
        words.forEach(function (w, i) { w.classList.toggle('lit', i < lit); });
      });
    };
    quotes.forEach(split);
    document.addEventListener('i18n:applied', function () { quotes.forEach(split); update(); });
    window.addEventListener('scroll', function () { requestAnimationFrame(update); }, { passive: true });
    update();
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
      '<button class="lightbox__btn lightbox__close" aria-label="Fermer"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M18 6 6 18M6 6l12 12"/></svg></button>' +
      '<button class="lightbox__btn lightbox__prev" aria-label="Précédent"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="m15 18-6-6 6-6"/></svg></button>' +
      '<figure class="lightbox__figure"><img class="lightbox__img" alt=""><figcaption class="lightbox__caption"></figcaption></figure>' +
      '<button class="lightbox__btn lightbox__next" aria-label="Suivant"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="m9 18 6-6-6-6"/></svg></button>';
    document.body.appendChild(box);
    var img = box.querySelector('.lightbox__img');
    var cap = box.querySelector('.lightbox__caption');
    var count = box.querySelector('.lightbox__count');
    var idx = 0, lastFocus = null;

    var show = function (i) {
      idx = (i + items.length) % items.length;
      var it = items[idx];
      var thumb = it.querySelector('img');
      var caption = it.querySelector('figcaption');
      img.src = it.getAttribute('href');
      img.alt = thumb ? thumb.alt : '';
      cap.textContent = caption ? caption.textContent : '';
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
    items.forEach(function (it, i) {
      it.addEventListener('click', function (e) { e.preventDefault(); open(i); });
    });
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
