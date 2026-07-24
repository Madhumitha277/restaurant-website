/* ==========================================================================
   THE SPICE GARDEN — menu.js
   Handles: menu category filter pills and live search across dish name
   and description on the Menu page.
   ========================================================================== */

document.addEventListener('DOMContentLoaded', function () {

  var toolbar = document.querySelector('.menu-toolbar');
  if (!toolbar) return;

  var searchInput = toolbar.querySelector('.menu-search input');
  var filterButtons = toolbar.querySelectorAll('.menu-filter-btn');
  var categories = document.querySelectorAll('[data-menu-category]');
  var emptyState = document.querySelector('.menu-empty');
  var activeFilter = 'all';

  function applyFilters() {
    var query = (searchInput ? searchInput.value : '').trim().toLowerCase();
    var anyVisible = false;

    categories.forEach(function (category) {
      var categoryName = category.getAttribute('data-menu-category');
      var showCategory = activeFilter === 'all' || activeFilter === categoryName;
      var cards = category.querySelectorAll('.dish-card');
      var categoryHasVisibleCard = false;

      cards.forEach(function (card) {
        var name = (card.getAttribute('data-name') || '').toLowerCase();
        var desc = (card.getAttribute('data-desc') || '').toLowerCase();
        var matchesQuery = query === '' || name.indexOf(query) !== -1 || desc.indexOf(query) !== -1;
        var visible = showCategory && matchesQuery;
        card.style.display = visible ? '' : 'none';
        if (visible) { categoryHasVisibleCard = true; anyVisible = true; }
      });

      category.style.display = categoryHasVisibleCard ? '' : 'none';
    });

    if (emptyState) emptyState.classList.toggle('show', !anyVisible);
  }

  filterButtons.forEach(function (btn) {
    btn.addEventListener('click', function () {
      filterButtons.forEach(function (b) { b.classList.remove('active'); });
      btn.classList.add('active');
      activeFilter = btn.getAttribute('data-filter');
      applyFilters();
    });
  });

  if (searchInput) {
    searchInput.addEventListener('input', applyFilters);
  }

});
