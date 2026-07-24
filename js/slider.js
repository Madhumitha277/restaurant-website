/* ==========================================================================
   THE SPICE GARDEN — slider.js
   Handles: hero background image slider with dot navigation,
   and the testimonials review slider with autoplay + manual controls.
   ========================================================================== */

document.addEventListener('DOMContentLoaded', function () {

  /* ---------------------------- Hero slider ---------------------------------- */
  var heroSlides = document.querySelectorAll('.hero-slide');
  var heroDotsWrap = document.querySelector('.hero-dots');
  if (heroSlides.length > 1) {
    var heroIndex = 0;
    var heroTimer;

    if (heroDotsWrap) {
      heroSlides.forEach(function (_, i) {
        var dot = document.createElement('button');
        dot.setAttribute('aria-label', 'Show slide ' + (i + 1));
        if (i === 0) dot.classList.add('active');
        dot.addEventListener('click', function () { goToHeroSlide(i); resetHeroTimer(); });
        heroDotsWrap.appendChild(dot);
      });
    }

    function goToHeroSlide(i) {
      heroSlides[heroIndex].classList.remove('active');
      if (heroDotsWrap) heroDotsWrap.children[heroIndex].classList.remove('active');
      heroIndex = i;
      heroSlides[heroIndex].classList.add('active');
      if (heroDotsWrap) heroDotsWrap.children[heroIndex].classList.add('active');
    }

    function nextHeroSlide() { goToHeroSlide((heroIndex + 1) % heroSlides.length); }

    function resetHeroTimer() {
      clearInterval(heroTimer);
      heroTimer = setInterval(nextHeroSlide, 5500);
    }
    resetHeroTimer();
  }

  /* ---------------------------- Testimonials slider --------------------------- */
  var reviewTrack = document.querySelector('.review-track');
  if (reviewTrack) {
    var slides = reviewTrack.querySelectorAll('.review-slide');
    var dotsWrap = document.querySelector('.review-dots');
    var prevBtn = document.querySelector('.review-controls .prev');
    var nextBtn = document.querySelector('.review-controls .next');
    var index = 0;
    var timer;

    if (dotsWrap) {
      slides.forEach(function (_, i) {
        var dot = document.createElement('button');
        dot.setAttribute('aria-label', 'Show review ' + (i + 1));
        if (i === 0) dot.classList.add('active');
        dot.addEventListener('click', function () { goTo(i); resetTimer(); });
        dotsWrap.appendChild(dot);
      });
    }

    function goTo(i) {
      index = (i + slides.length) % slides.length;
      reviewTrack.style.transform = 'translateX(-' + (index * 100) + '%)';
      if (dotsWrap) {
        Array.prototype.forEach.call(dotsWrap.children, function (d, di) {
          d.classList.toggle('active', di === index);
        });
      }
    }

    function resetTimer() {
      clearInterval(timer);
      timer = setInterval(function () { goTo(index + 1); }, 6000);
    }

    if (prevBtn) prevBtn.addEventListener('click', function () { goTo(index - 1); resetTimer(); });
    if (nextBtn) nextBtn.addEventListener('click', function () { goTo(index + 1); resetTimer(); });

    resetTimer();
  }

});
