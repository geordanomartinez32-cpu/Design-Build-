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
