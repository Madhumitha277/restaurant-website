/* ==========================================================================
   THE SPICE GARDEN — faq.js
   Handles: FAQ accordion open/close and live search filtering.
   ========================================================================== */

document.addEventListener('DOMContentLoaded', function () {

  var faqList = document.querySelector('.faq-list');
  if (!faqList) return;

  var items = faqList.querySelectorAll('.faq-item');

  items.forEach(function (item) {
    var question = item.querySelector('.faq-question');
    var answer = item.querySelector('.faq-answer');
    question.addEventListener('click', function () {
      var wasOpen = item.classList.contains('open');
      items.forEach(function (other) {
        other.classList.remove('open');
        other.querySelector('.faq-answer').style.maxHeight = null;
        other.querySelector('.faq-question').setAttribute('aria-expanded', 'false');
      });
      if (!wasOpen) {
        item.classList.add('open');
        answer.style.maxHeight = answer.scrollHeight + 'px';
        question.setAttribute('aria-expanded', 'true');
      }
    });
  });

  var searchInput = document.querySelector('.faq-search input');
  if (searchInput) {
    searchInput.addEventListener('input', function () {
      var query = searchInput.value.trim().toLowerCase();
      var anyVisible = false;
      items.forEach(function (item) {
        var text = item.textContent.toLowerCase();
        var visible = query === '' || text.indexOf(query) !== -1;
        item.classList.toggle('hidden', !visible);
        if (visible) anyVisible = true;
      });
      var noResults = document.querySelector('.faq-no-results');
      if (noResults) noResults.style.display = anyVisible ? 'none' : 'block';
    });
  }

});
