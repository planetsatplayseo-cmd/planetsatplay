(function () {
  'use strict';
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };

  /* Image fallbacks (if an asset is missing) */
  function fallback(img) {
    if (img.dataset.fallbackDone) return;
    img.dataset.fallbackDone = '1';
    if (img.dataset.fallback === 'logo') {
      var s = document.createElement('span'); s.className = 'logo-text'; s.textContent = 'Planets At Play';
      img.replaceWith(s);
    } else if (img.dataset.glyph) {
      var g = document.createElement('span'); g.className = 'glyph'; g.textContent = img.dataset.glyph; g.setAttribute('aria-hidden', 'true');
      img.replaceWith(g);
    } else {
      img.style.visibility = 'hidden';
    }
  }
  $$('img').forEach(function (img) {
    if (img.complete && img.naturalWidth === 0) fallback(img);
    img.addEventListener('error', function () { fallback(img); });
  });

  /* Sticky header shadow + back-to-top */
  var header = $('#header'), toTop = $('#toTop');
  function onScroll() {
    var y = window.scrollY;
    if (header) header.classList.toggle('is-stuck', y > 40);
    if (toTop) toTop.classList.toggle('is-visible', y > 600);
  }
  window.addEventListener('scroll', onScroll, { passive: true }); onScroll();
  if (toTop) toTop.addEventListener('click', function () { window.scrollTo({ top: 0, behavior: 'smooth' }); });

  /* Mobile menu */
  var burger = $('#burger'), nav = $('#nav');
  if (burger && nav) {
    burger.addEventListener('click', function () {
      var open = nav.classList.toggle('is-open');
      burger.setAttribute('aria-expanded', open);
      document.body.style.overflow = open ? 'hidden' : '';
      document.body.classList.toggle('menu-open', open);
    });
    $$('.sub-toggle').forEach(function (b) {
      b.addEventListener('click', function () {
        var li = b.closest('.has-sub'); var o = li.classList.toggle('is-open'); b.setAttribute('aria-expanded', o);
      });
    });
  }

  /* Hero slider */
  var slider = $('#heroSlider');
  if (slider) {
    var slides = $$('.hero__slide', slider), dots = $$('.hero__dots button', slider), i = 0, timer;
    var go = function (n) {
      slides[i].classList.remove('is-active'); dots[i] && dots[i].classList.remove('is-active');
      i = (n + slides.length) % slides.length;
      slides[i].classList.add('is-active'); dots[i] && dots[i].classList.add('is-active');
    };
    var auto = function () { clearInterval(timer); timer = setInterval(function () { go(i + 1); }, 5000); };
    $('.hero__nav--next', slider).addEventListener('click', function () { go(i + 1); auto(); });
    $('.hero__nav--prev', slider).addEventListener('click', function () { go(i - 1); auto(); });
    dots.forEach(function (d, n) { d.addEventListener('click', function () { go(n); auto(); }); });
    auto();
  }

  /* "Let's Talk" modal */
  var modal = $('#talkModal'), lastFocus;
  function openModal() { lastFocus = document.activeElement; modal.hidden = false; document.body.style.overflow = 'hidden'; var f = $('input[name="name"]', modal); f && f.focus(); }
  function closeModal() { modal.hidden = true; document.body.style.overflow = ''; lastFocus && lastFocus.focus(); }
  if (modal) {
    $$('[data-open-modal]').forEach(function (b) { b.addEventListener('click', function (e) { e.preventDefault(); if (nav) { nav.classList.remove('is-open'); document.body.classList.remove('menu-open'); burger && burger.setAttribute('aria-expanded', 'false'); } openModal(); }); });
    $$('[data-close-modal]').forEach(function (b) { b.addEventListener('click', closeModal); });
    modal.addEventListener('click', function (e) { if (e.target === modal) closeModal(); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !modal.hidden) closeModal(); });
  }

  /* Reveal on scroll */
  if ('IntersectionObserver' in window) {
    var targets = $$('.svc-card, .plan, .zodiac-card, .trust__list li, .hl-card, .info-card, .svc-row, .about-home__text'); // not .about-home__img: it is the largest image on phones, so fading it in delays LCP
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); } });
    }, { threshold: 0.12 });
    targets.forEach(function (t) { t.classList.add('reveal'); io.observe(t); });
  }

  /* Google Analytics: phone, WhatsApp and booking clicks, with the city page and where on the page the link sits */
  function contactEvent(a) {
    var href = a.getAttribute('href');
    if (a.hasAttribute('data-booking')) return 'booking_click'; // booking buttons also open WhatsApp
    if (/^tel:\+91/.test(href)) return 'phone_click'; // our own number, not the short-code helplines
    if (/^https:\/\/wa\.me\//.test(href)) return 'whatsapp_click';
    return '';
  }
  function placement(a) {
    if (a.matches('.whatsapp-float, .call-float')) return 'floating button';
    if (a.closest('footer')) return 'footer';
    if (a.closest('.ticker')) return 'ticker';
    if (a.closest('.plan')) return 'pricing';
    return a.closest('main') ? 'page content' : 'header';
  }
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href]');
    var name = a && contactEvent(a);
    if (!name || typeof window.gtag !== 'function') return;
    var city = location.pathname.match(/^\/astrologer-in-([a-z-]+)\/$/);
    window.gtag('event', name, {
      page_city: city ? city[1] : location.pathname === '/' ? 'mumbai' : 'none',
      link_placement: placement(a)
    });
  });

  /* Count-up stats */
  $$('[data-count]').forEach(function (el) {
    var end = +el.dataset.count, start = null;
    if (!('IntersectionObserver' in window) || !end) return;
    var obs = new IntersectionObserver(function (en) {
      if (!en[0].isIntersecting) return; obs.disconnect();
      requestAnimationFrame(function step(t) {
        if (!start) start = t; var p = Math.min((t - start) / 1500, 1);
        el.textContent = Math.floor(p * end); if (p < 1) requestAnimationFrame(step);
      });
    });
    obs.observe(el);
  });
})();
