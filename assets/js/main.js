// Design & Build by Javier Rafel — interacciones del sitio
(function () {
  'use strict';

  // Pantalla de carga (solo en el Home)
  var loader = document.getElementById('loader');
  if (loader) {
    var hide = function () { loader.classList.add('is-done'); };
    if (document.readyState === 'complete') { setTimeout(hide, 400); }
    else { window.addEventListener('load', function () { setTimeout(hide, 400); }); }
    setTimeout(hide, 3500); // por si alguna imagen tarda demasiado
  }

  // Menú móvil
  var menuBtn = document.querySelector('.menu-btn');
  var menu = document.getElementById('mobile-menu');
  if (menuBtn && menu) {
    menuBtn.addEventListener('click', function () {
      var open = menuBtn.getAttribute('aria-expanded') === 'true';
      menuBtn.setAttribute('aria-expanded', String(!open));
      menuBtn.setAttribute('aria-label', open ? 'Abrir menú' : 'Cerrar menú');
      menu.hidden = open;
    });
    menu.addEventListener('click', function (e) {
      if (e.target.closest('a')) { menu.hidden = true; menuBtn.setAttribute('aria-expanded', 'false'); }
    });
  }

  // «¿Qué necesita tu próximo espacio?»: una pregunta abierta y su imagen
  var questions = Array.prototype.slice.call(document.querySelectorAll('.q'));
  var needsImg = document.getElementById('needs-img');
  questions.forEach(function (q) {
    q.addEventListener('click', function () {
      questions.forEach(function (other) {
        var isThis = other === q;
        other.classList.toggle('is-open', isThis);
        other.setAttribute('aria-expanded', String(isThis));
        other.querySelector('.q-answer').hidden = !isThis;
        other.querySelector('.q-icon').textContent = isThis ? '−' : '+';
      });
      if (needsImg && q.dataset.img) {
        needsImg.style.opacity = '0';
        setTimeout(function () {
          needsImg.src = q.dataset.img;
          needsImg.alt = q.dataset.alt || '';
          needsImg.style.opacity = '1';
        }, 180);
      }
    });
  });

  // Filtros de Proyectos
  var filters = Array.prototype.slice.call(document.querySelectorAll('.filter'));
  var projects = Array.prototype.slice.call(document.querySelectorAll('.project'));
  var empty = document.getElementById('empty-state');
  filters.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var f = btn.dataset.filter;
      filters.forEach(function (b) {
        var on = b === btn;
        b.classList.toggle('is-active', on);
        b.setAttribute('aria-pressed', String(on));
      });
      var shown = 0;
      projects.forEach(function (p) {
        var show = f === 'Todos' || p.dataset.cat === f;
        p.hidden = !show;
        if (show) shown++;
      });
      if (empty) empty.hidden = shown !== 0;
    });
  });
})();

// =========================================================
// Movimiento: scroll suave, revelados, hero, navegación y transiciones
// =========================================================
(function () {
  'use strict';
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
  var calm = reduce.matches;

  // ---- Scroll suave
  var lenis = null;
  if (!calm && window.Lenis) {
    lenis = new window.Lenis({ duration: 1.15, easing: function (t) { return Math.min(1, 1.001 - Math.pow(2, -10 * t)); }, autoRaf: true });
    document.querySelectorAll('a[href^="#"]').forEach(function (a) {
      a.addEventListener('click', function (e) {
        var id = a.getAttribute('href');
        if (id.length < 2) return;
        var t = document.querySelector(id);
        if (t) { e.preventDefault(); lenis.scrollTo(t, { offset: -20 }); }
      });
    });
  }

  // ---- Navegación: se esconde al bajar, vuelve al subir
  var header = document.querySelector('.site-header');
  var lastY = window.scrollY;
  function onScrollNav() {
    var y = window.scrollY;
    if (!header) return;
    var menuOpen = document.getElementById('mobile-menu') && !document.getElementById('mobile-menu').hidden;
    if (y > 240 && y > lastY + 4 && !menuOpen) header.classList.add('is-hidden');
    else if (y < lastY - 4 || y < 240) header.classList.remove('is-hidden');
    lastY = y;
  }
  window.addEventListener('scroll', onScrollNav, { passive: true });

  // ---- Titulares palabra por palabra
  function splitWords(el) {
    if (el.dataset.split) return;
    el.dataset.split = '1';
    var i = 0;
    (function walk(node) {
      Array.prototype.slice.call(node.childNodes).forEach(function (n) {
        if (n.nodeType === 3) {
          var frag = document.createDocumentFragment();
          n.textContent.split(/(\s+)/).forEach(function (part) {
            if (!part) return;
            if (/^\s+$/.test(part)) { frag.appendChild(document.createTextNode(' ')); return; }
            var w = document.createElement('span'); w.className = 'w';
            var inner = document.createElement('span'); inner.textContent = part; inner.style.setProperty('--i', i++);
            w.appendChild(inner); frag.appendChild(w);
          });
          n.parentNode.replaceChild(frag, n);
        } else if (n.nodeType === 1 && n.tagName !== 'BR') { walk(n); }
      });
    })(el);
    el.classList.add('split');
    el.setAttribute('aria-label', el.textContent.replace(/\s+/g, ' ').trim());
  }

  if (calm) return;

  var heroH1 = document.querySelector('.hero h1');
  var heads = document.querySelectorAll('h1, h2, footer p[style*="font-size:clamp"]');
  heads.forEach(splitWords);
  if (heroH1) { heroH1.style.setProperty('--d', '250ms'); requestAnimationFrame(function () { setTimeout(function () { heroH1.classList.add('in'); }, 60); }); }

  // ---- Bloques e imágenes que se revelan al entrar en pantalla
  var blocks = document.querySelectorAll('main h3, section h3, section p:not(.split), section .card, section .q, section .filter, section a.btn, section ul, section .slot, footer .stack > div, footer img');
  blocks.forEach(function (el) {
    if (el.closest('.hero') || el.closest('.split') || el.closest('.mobile-menu') || el.closest('.loader')) return;
    if (el.parentElement && el.parentElement.closest('.reveal')) return;
    el.classList.add('reveal');
    var sibs = Array.prototype.filter.call(el.parentElement.children, function (c) { return c.classList.contains('reveal'); });
    el.style.setProperty('--d', Math.min(sibs.indexOf(el), 5) * 90 + 'ms');
  });
  var imgs = document.querySelectorAll('section img');
  imgs.forEach(function (img) {
    if (img.closest('.hero') || img.closest('header') || img.classList.contains('hero-slide')) return;
    var box = img.parentElement;
    if (img.closest('.reveal')) { img.closest('.reveal').classList.remove('reveal'); }
    img.classList.add('img-reveal');
    var sibs = Array.prototype.filter.call((box.parentElement || box).querySelectorAll('.img-reveal'), function () { return true; });
    img.style.setProperty('--d', Math.min(sibs.indexOf(img), 3) * 120 + 'ms');
  });

  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (en) {
      if (!en.isIntersecting) return;
      var t = en.target;
      if (t.dataset.revealHost) { t.querySelectorAll(':scope > .img-reveal').forEach(function (im) { im.classList.add('in'); }); }
      else { t.classList.add('in'); }
      io.unobserve(t);
    });
  }, { rootMargin: '0px 0px -12% 0px', threshold: 0.05 });
  document.querySelectorAll('.split, .reveal').forEach(function (el) { if (el !== heroH1) io.observe(el); });
  // Una imagen recortada por clip-path no cuenta como visible: se observa su contenedor
  document.querySelectorAll('.img-reveal').forEach(function (img) {
    var host = img.parentElement;
    if (!host.dataset.revealHost) { host.dataset.revealHost = '1'; io.observe(host); }
  });

  // ---- Paralaje suave en fotos grandes
  var para = Array.prototype.filter.call(document.querySelectorAll('.img-reveal'), function (img) { return img.getBoundingClientRect().width > 700; });
  function parallax() {
    var vh = window.innerHeight;
    para.forEach(function (img) {
      var r = img.parentElement.getBoundingClientRect();
      if (r.bottom < 0 || r.top > vh) return;
      var p = (r.top + r.height / 2 - vh / 2) / vh; // -1 … 1
      img.style.translate = '0 ' + (p * -28).toFixed(1) + 'px';
    });
  }
  if (para.length) {
    para.forEach(function (img) { img.style.willChange = 'translate'; img.classList.add('para'); });
    window.addEventListener('scroll', function () { requestAnimationFrame(parallax); }, { passive: true });
    parallax();
  }

  // ---- Hero: diapositivas sincronizadas con «Proyectos recientes»
  var slides = Array.prototype.slice.call(document.querySelectorAll('.hero-slide'));
  var cards = Array.prototype.slice.call(document.querySelectorAll('.hero .card'));
  if (slides.length > 1) {
    var SLIDE_MS = 6000, cur = 0, timer;
    document.documentElement.style.setProperty('--slide-ms', SLIDE_MS + 'ms');
    cards.forEach(function (c) { var bar = document.createElement('span'); bar.className = 'progress'; bar.innerHTML = '<i></i>'; c.appendChild(bar); });
    function show(n) {
      cur = (n + slides.length) % slides.length;
      slides.forEach(function (s, i) { s.classList.toggle('is-active', i === cur); s.setAttribute('aria-hidden', i === cur ? 'false' : 'true'); });
      cards.forEach(function (c, i) {
        c.classList.remove('is-current');
        if (i === cur) { void c.offsetWidth; c.classList.add('is-current'); }
      });
      clearTimeout(timer);
      timer = setTimeout(function () { show(cur + 1); }, SLIDE_MS);
    }
    cards.forEach(function (c, i) {
      c.addEventListener('mouseenter', function () { if (i !== cur) show(i); });
      c.addEventListener('focus', function () { if (i !== cur) show(i); });
    });
    document.addEventListener('visibilitychange', function () { if (document.hidden) clearTimeout(timer); else show(cur); });
    setTimeout(function () { show(0); }, 300);
  }

  // ---- Transición entre páginas
  var curtain = document.createElement('div');
  curtain.className = 'page-curtain';
  curtain.setAttribute('aria-hidden', 'true');
  document.body.appendChild(curtain);
  if (sessionStorage.getItem('db-transition') === '1') {
    sessionStorage.removeItem('db-transition');
    curtain.classList.add('enter');
  }
  document.addEventListener('click', function (e) {
    var a = e.target.closest('a[href]');
    if (!a || e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || a.target === '_blank') return;
    var href = a.getAttribute('href');
    if (!/^[\w-]+\.html(#.*)?$/.test(href)) return;
    e.preventDefault();
    sessionStorage.setItem('db-transition', '1');
    curtain.classList.remove('enter');
    curtain.classList.add('leave');
    setTimeout(function () { window.location.href = href; }, 560);
  });
  window.addEventListener('pageshow', function (ev) { if (ev.persisted) { curtain.classList.remove('leave', 'enter'); } });
})();
