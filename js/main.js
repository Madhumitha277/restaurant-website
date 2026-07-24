/* ==========================================================================
   THE SPICE GARDEN — main.js
   Handles: loading screen, sticky nav + mobile menu, dark mode toggle,
   active-nav highlighting, animated stat counters, hero typing effect.
   ========================================================================== */

document.addEventListener('DOMContentLoaded', function () {

  /* ---------------------------- Loading screen ---------------------------- */
  var loader = document.getElementById('loading-screen');
  if (loader) {
    window.addEventListener('load', function () {
      setTimeout(function () { loader.classList.add('hide'); }, 350);
    });
    // Fallback in case the load event already fired
    setTimeout(function () { loader.classList.add('hide'); }, 2200);
  }

  /* ---------------------------- Sticky navbar ------------------------------ */
  var navbar = document.querySelector('.navbar');
  function handleNavScroll() {
    if (!navbar) return;
    if (window.scrollY > 40) {
      navbar.classList.add('scrolled');
    } else if (navbar.classList.contains('transparent')) {
      navbar.classList.remove('scrolled');
    }
  }
  handleNavScroll();
  window.addEventListener('scroll', handleNavScroll, { passive: true });

  /* ---------------------------- Mobile navigation --------------------------- */
  var navToggle = document.querySelector('.nav-toggle');
  if (navToggle && navbar) {
    navToggle.addEventListener('click', function () {
      var isOpen = navbar.classList.toggle('nav-open');
      navToggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    });
    document.querySelectorAll('.nav-links a').forEach(function (link) {
      link.addEventListener('click', function () {
        navbar.classList.remove('nav-open');
        navToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  /* ---------------------------- Active nav highlight ------------------------ */
  var currentPage = (window.location.pathname.split('/').pop() || 'index.html');
  document.querySelectorAll('.nav-links a').forEach(function (link) {
    var href = link.getAttribute('href');
    if (href === currentPage || (currentPage === '' && href === 'index.html')) {
      link.classList.add('active');
    }
  });

  /* ---------------------------- Dark mode toggle ----------------------------- */
  var darkToggle = document.querySelector('.dark-toggle');
  var storedTheme = null;
  try { storedTheme = window.localStorage ? null : null; } catch (e) { storedTheme = null; }
  // Note: browser storage intentionally not persisted across sessions here;
  // toggle applies for the current visit only per accessibility guidance.
  if (darkToggle) {
    darkToggle.addEventListener('click', function () {
      document.body.classList.toggle('dark-mode');
      darkToggle.textContent = document.body.classList.contains('dark-mode') ? '☀' : '☾';
    });
  }

  /* ---------------------------- Animated stat counters ------------------------ */
  var counters = document.querySelectorAll('[data-counter]');
  function animateCounter(el) {
    var target = parseFloat(el.getAttribute('data-counter'));
    var suffix = el.getAttribute('data-suffix') || '';
    var duration = 1600;
    var startTime = null;
    function step(ts) {
      if (!startTime) startTime = ts;
      var progress = Math.min((ts - startTime) / duration, 1);
      var eased = 1 - Math.pow(1 - progress, 3);
      var value = Math.round(eased * target * 10) / 10;
      el.textContent = (Number.isInteger(target) ? Math.round(value) : value.toFixed(1)) + suffix;
      if (progress < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }
  if ('IntersectionObserver' in window && counters.length) {
    var counterObserver = new IntersectionObserver(function (entries, obs) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.4 });
    counters.forEach(function (c) { counterObserver.observe(c); });
  } else {
    counters.forEach(animateCounter);
  }

  /* ---------------------------- Hero typing effect ----------------------------- */
  var typingEl = document.querySelector('[data-typing]');
  if (typingEl) {
    var phrases = typingEl.getAttribute('data-typing').split('|');
    var pIndex = 0, cIndex = 0, deleting = false;
    var caret = document.createElement('span');
    caret.className = 'typing-caret';
    caret.textContent = '\u00A0';
    typingEl.after(caret);

    function typeLoop() {
      var current = phrases[pIndex];
      if (!deleting) {
        cIndex++;
        typingEl.textContent = current.slice(0, cIndex);
        if (cIndex === current.length) {
          deleting = true;
          setTimeout(typeLoop, 1500);
          return;
        }
      } else {
        cIndex--;
        typingEl.textContent = current.slice(0, cIndex);
        if (cIndex === 0) {
          deleting = false;
          pIndex = (pIndex + 1) % phrases.length;
        }
      }
      setTimeout(typeLoop, deleting ? 45 : 85);
    }
    typeLoop();
  }

});
