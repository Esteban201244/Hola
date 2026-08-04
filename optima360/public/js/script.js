(function () {
  'use strict';

  /* ---------- Menú móvil ---------- */
  function initMobileMenu() {
    var header = document.getElementById('site-header');
    var toggle = document.getElementById('nav-toggle');

    if (!header || !toggle) return;

    toggle.addEventListener('click', function () {
      var isOpen = header.classList.toggle('is-menu-open');
      toggle.classList.toggle('is-active', isOpen);
      toggle.setAttribute('aria-expanded', String(isOpen));
      toggle.setAttribute('aria-label', isOpen ? 'Cerrar menú de navegación' : 'Abrir menú de navegación');
    });

    header.querySelectorAll('.main-nav a').forEach(function (link) {
      link.addEventListener('click', function () {
        header.classList.remove('is-menu-open');
        toggle.classList.remove('is-active');
        toggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  /* ---------- Acordeón (FAQ) ---------- */
  function initAccordions() {
    document.querySelectorAll('[data-accordion]').forEach(function (accordion) {
      var triggers = accordion.querySelectorAll('[data-accordion-trigger]');

      triggers.forEach(function (trigger) {
        trigger.addEventListener('click', function () {
          var item = trigger.closest('[data-accordion-item]');
          var panel = item.querySelector('[data-accordion-panel]');
          var isOpen = trigger.getAttribute('aria-expanded') === 'true';

          triggers.forEach(function (otherTrigger) {
            if (otherTrigger === trigger) return;
            otherTrigger.setAttribute('aria-expanded', 'false');
            var otherPanel = otherTrigger.closest('[data-accordion-item]').querySelector('[data-accordion-panel]');
            otherPanel.style.maxHeight = null;
          });

          trigger.setAttribute('aria-expanded', String(!isOpen));
          panel.style.maxHeight = isOpen ? null : panel.scrollHeight + 'px';
        });
      });
    });
  }

  /* ---------- Carrusel de testimonios ---------- */
  function initCarousels() {
    document.querySelectorAll('[data-carousel]').forEach(function (carousel) {
      var slides = Array.prototype.slice.call(carousel.querySelectorAll('[data-carousel-slide]'));
      var dotsContainer = carousel.querySelector('[data-carousel-dots]');
      var prevBtn = carousel.querySelector('[data-carousel-prev]');
      var nextBtn = carousel.querySelector('[data-carousel-next]');
      var current = 0;
      var timer;

      if (!slides.length) return;

      var dots = slides.map(function (_, index) {
        var dot = document.createElement('button');
        dot.type = 'button';
        dot.setAttribute('aria-label', 'Ir al testimonio ' + (index + 1));
        dot.addEventListener('click', function () {
          goTo(index);
          resetTimer();
        });
        dotsContainer.appendChild(dot);
        return dot;
      });

      function goTo(index) {
        slides[current].classList.remove('is-active');
        dots[current].classList.remove('is-active');
        current = (index + slides.length) % slides.length;
        slides[current].classList.add('is-active');
        dots[current].classList.add('is-active');
      }

      function resetTimer() {
        clearInterval(timer);
        timer = setInterval(function () {
          goTo(current + 1);
        }, 7000);
      }

      if (prevBtn) {
        prevBtn.addEventListener('click', function () {
          goTo(current - 1);
          resetTimer();
        });
      }

      if (nextBtn) {
        nextBtn.addEventListener('click', function () {
          goTo(current + 1);
          resetTimer();
        });
      }

      goTo(0);
      resetTimer();
    });
  }

  /* ---------- Stepper de proceso (páginas de servicio) ---------- */
  function initSteppers() {
    document.querySelectorAll('[data-stepper]').forEach(function (stepper) {
      var triggers = Array.prototype.slice.call(stepper.querySelectorAll('[data-stepper-trigger]'));
      var panels = Array.prototype.slice.call(stepper.querySelectorAll('[data-stepper-panel]'));

      triggers.forEach(function (trigger) {
        trigger.addEventListener('click', function () {
          var index = trigger.getAttribute('data-step-index');

          triggers.forEach(function (item) {
            item.classList.toggle('is-active', item === trigger);
          });

          panels.forEach(function (panel) {
            panel.classList.toggle('is-active', panel.getAttribute('data-step-index') === index);
          });
        });
      });
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    initMobileMenu();
    initAccordions();
    initCarousels();
    initSteppers();
  });
})();
