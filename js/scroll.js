/* ==========================================================================
   THE SPICE GARDEN — scroll.js
   Handles: scroll-reveal animation trigger, back-to-top button,
   lightweight parallax on hero media, in-page smooth scroll.
   ========================================================================== */

document.addEventListener('DOMContentLoaded', function () {

  /* ---------------------------- Scroll reveal -------------------------------- */
  var revealEls = document.querySelectorAll('[data-reveal], [data-reveal-group]');
  if ('IntersectionObserver' in window && revealEls.length) {
    var revealObserver = new IntersectionObserver(function (entries, obs) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('in-view');
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15, rootMargin: '0px 0px -60px 0px' });
    revealEls.forEach(function (el) { revealObserver.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add('in-view'); });
  }

  /* ---------------------------- Back to top ----------------------------------- */
  var backToTop = document.querySelector('.back-to-top');
  if (backToTop) {
    window.addEventListener('scroll', function () {
      backToTop.classList.toggle('show', window.scrollY > 500);
    }, { passive: true });
    backToTop.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* ---------------------------- Smooth in-page scroll -------------------------- */
  document.querySelectorAll('a[href^="#"]:not([href="#"])').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
      var target = document.querySelector(this.getAttribute('href'));
      if (target) {
        e.preventDefault();
        var navHeight = document.querySelector('.navbar') ? document.querySelector('.navbar').offsetHeight : 0;
        var top = target.getBoundingClientRect().top + window.scrollY - navHeight - 16;
        window.scrollTo({ top: top, behavior: 'smooth' });
      }
    });
  });

  /* ---------------------------- Hero parallax ---------------------------------- */
  var heroSlides = document.querySelectorAll('.hero-slide');
  if (heroSlides.length && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    window.addEventListener('scroll', function () {
      var offset = window.scrollY * 0.3;
      heroSlides.forEach(function (slide) {
        slide.style.transform = 'translateY(' + offset + 'px) scale(1.06)';
      });
    }, { passive: true });
  }

});
