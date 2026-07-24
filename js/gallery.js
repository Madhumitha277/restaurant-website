/* ==========================================================================
   THE SPICE GARDEN — gallery.js
   Handles: gallery category filters, lightbox (with keyboard + arrow
   navigation), and native lazy loading fallback for the photo gallery.
   ========================================================================== */

document.addEventListener('DOMContentLoaded', function () {

  var galleryGrid = document.querySelector('.gallery-grid');
  if (!galleryGrid) return;

  var items = Array.prototype.slice.call(galleryGrid.querySelectorAll('.gallery-item'));
  var filterButtons = document.querySelectorAll('.gallery-toolbar .menu-filter-btn');

  /* ---------------------------- Category filters ------------------------------ */
  filterButtons.forEach(function (btn) {
    btn.addEventListener('click', function () {
      filterButtons.forEach(function (b) { b.classList.remove('active'); });
      btn.classList.add('active');
      var filter = btn.getAttribute('data-filter');
      items.forEach(function (item) {
        var match = filter === 'all' || item.getAttribute('data-category') === filter;
        item.classList.toggle('hidden', !match);
      });
    });
  });

  /* ---------------------------- Lazy loading (native + fallback) -------------- */
  items.forEach(function (item) {
    var img = item.querySelector('img');
    if (img && !('loading' in HTMLImageElement.prototype)) {
      if (img.dataset.src) img.src = img.dataset.src;
    }
  });

  /* ---------------------------- Lightbox --------------------------------------- */
  var lightbox = document.querySelector('.lightbox');
  if (!lightbox) return;
  var lightboxImg = lightbox.querySelector('img');
  var lightboxCaption = lightbox.querySelector('.lightbox-caption');
  var closeBtn = lightbox.querySelector('.lightbox-close');
  var prevBtn = lightbox.querySelector('.lightbox-prev');
  var nextBtn = lightbox.querySelector('.lightbox-next');
  var currentIndex = 0;

  function visibleItems() {
    return items.filter(function (item) { return !item.classList.contains('hidden'); });
  }

  function openLightbox(index) {
    var list = visibleItems();
    currentIndex = index;
    var img = list[currentIndex].querySelector('img');
    lightboxImg.src = img.src || img.dataset.src;
    lightboxImg.alt = img.alt;
    lightboxCaption.textContent = list[currentIndex].getAttribute('data-caption') || img.alt;
    lightbox.classList.add('show');
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox() {
    lightbox.classList.remove('show');
    document.body.style.overflow = '';
  }

  function showRelative(step) {
    var list = visibleItems();
    currentIndex = (currentIndex + step + list.length) % list.length;
    openLightbox(currentIndex);
  }

  items.forEach(function (item, i) {
    item.addEventListener('click', function () {
      openLightbox(visibleItems().indexOf(item));
    });
  });

  if (closeBtn) closeBtn.addEventListener('click', closeLightbox);
  if (prevBtn) prevBtn.addEventListener('click', function () { showRelative(-1); });
  if (nextBtn) nextBtn.addEventListener('click', function () { showRelative(1); });

  lightbox.addEventListener('click', function (e) {
    if (e.target === lightbox) closeLightbox();
  });

  document.addEventListener('keydown', function (e) {
    if (!lightbox.classList.contains('show')) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') showRelative(-1);
    if (e.key === 'ArrowRight') showRelative(1);
  });

});
