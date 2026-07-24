/* ==========================================================================
   THE SPICE GARDEN — form.js
   Handles: reservation form validation + confirmation modal, contact form
   validation, and newsletter subscribe forms across the site.
   ========================================================================== */

document.addEventListener('DOMContentLoaded', function () {

  var namePattern = /^[a-zA-Z\s.'-]{2,60}$/;
  var mobilePattern = /^[6-9]\d{9}$/;
  var emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  function setFieldError(group, message) {
    var errorEl = group.querySelector('.form-error');
    if (errorEl) errorEl.textContent = message;
    group.classList.add('invalid');
  }
  function clearFieldError(group) {
    group.classList.remove('invalid');
    var errorEl = group.querySelector('.form-error');
    if (errorEl) errorEl.textContent = '';
  }

  function validateField(input, rules) {
    var group = input.closest('.form-group');
    if (!group) return true;
    var value = input.value.trim();

    if (rules.required && !value) {
      setFieldError(group, rules.requiredMessage || 'This field is required.');
      return false;
    }
    if (rules.pattern && value && !rules.pattern.test(value)) {
      setFieldError(group, rules.patternMessage || 'Please enter a valid value.');
      return false;
    }
    if (rules.minDate && value) {
      var chosen = new Date(value);
      var today = new Date();
      today.setHours(0, 0, 0, 0);
      if (chosen < today) {
        setFieldError(group, 'Please choose today or a future date.');
        return false;
      }
    }
    clearFieldError(group);
    return true;
  }

  /* ---------------------------- Reservation form ------------------------------- */
  var reservationForm = document.getElementById('reservation-form');
  if (reservationForm) {
    var dateField = document.getElementById('res-date');
    if (dateField) {
      var today = new Date();
      var todayStr = today.getFullYear() + '-' + String(today.getMonth() + 1).padStart(2, '0') + '-' + String(today.getDate()).padStart(2, '0');
      dateField.setAttribute('min', todayStr);
    }

    var fieldRules = {
      'res-name': { required: true, pattern: namePattern, patternMessage: 'Enter a valid name (letters only, 2-60 characters).' },
      'res-mobile': { required: true, pattern: mobilePattern, patternMessage: 'Enter a valid 10-digit Indian mobile number.' },
      'res-email': { required: true, pattern: emailPattern, patternMessage: 'Enter a valid email address.' },
      'res-date': { required: true, minDate: true },
      'res-time': { required: true },
      'res-guests': { required: true },
      'res-occasion': { required: false },
      'res-instructions': { required: false }
    };

    Object.keys(fieldRules).forEach(function (id) {
      var input = document.getElementById(id);
      if (input) {
        input.addEventListener('blur', function () { validateField(input, fieldRules[id]); });
      }
    });

    reservationForm.addEventListener('submit', function (e) {
      e.preventDefault();
      var valid = true;
      Object.keys(fieldRules).forEach(function (id) {
        var input = document.getElementById(id);
        if (input && !validateField(input, fieldRules[id])) valid = false;
      });

      var seatChecked = reservationForm.querySelector('input[name="seating"]:checked');
      var seatGroup = document.getElementById('seat-group');
      if (!seatChecked) {
        if (seatGroup) seatGroup.classList.add('invalid');
        valid = false;
      } else if (seatGroup) {
        seatGroup.classList.remove('invalid');
      }

      if (!valid) {
        var firstInvalid = reservationForm.querySelector('.invalid');
        if (firstInvalid) firstInvalid.scrollIntoView({ behavior: 'smooth', block: 'center' });
        return;
      }

      var submitBtn = reservationForm.querySelector('button[type="submit"]');
      var originalText = submitBtn.innerHTML;
      submitBtn.innerHTML = '<span class="spinner"></span> Confirming...';
      submitBtn.disabled = true;

      setTimeout(function () {
        submitBtn.innerHTML = originalText;
        submitBtn.disabled = false;
        showReservationSuccess();
        reservationForm.reset();
      }, 1100);
    });
  }

  function showReservationSuccess() {
    var modal = document.getElementById('reservation-success');
    if (!modal) return;
    var nameInput = document.getElementById('res-name');
    var summaryEl = modal.querySelector('.modal-summary');
    if (summaryEl && nameInput) {
      var dateInput = document.getElementById('res-date');
      var timeInput = document.getElementById('res-time');
      var guestsInput = document.getElementById('res-guests');
      summaryEl.textContent = 'Table for ' + (guestsInput ? guestsInput.value : '') + ' on ' +
        (dateInput ? dateInput.value : '') + ' at ' + (timeInput ? timeInput.value : '') +
        ' is being confirmed for ' + nameInput.value.split(' ')[0] + '.';
    }
    modal.classList.add('show');
    document.body.style.overflow = 'hidden';
  }

  document.querySelectorAll('.modal-close, .modal-overlay').forEach(function (el) {
    el.addEventListener('click', function (e) {
      if (e.target === el) {
        el.closest('.modal-overlay').classList.remove('show');
        document.body.style.overflow = '';
      }
    });
  });

  /* ---------------------------- Contact form ------------------------------------ */
  var contactForm = document.getElementById('contact-form');
  if (contactForm) {
    var contactRules = {
      'contact-name': { required: true, pattern: namePattern, patternMessage: 'Enter a valid name.' },
      'contact-phone': { required: true, pattern: mobilePattern, patternMessage: 'Enter a valid 10-digit mobile number.' },
      'contact-email': { required: true, pattern: emailPattern, patternMessage: 'Enter a valid email address.' },
      'contact-message': { required: true, requiredMessage: 'Please add a short message.' }
    };

    Object.keys(contactRules).forEach(function (id) {
      var input = document.getElementById(id);
      if (input) input.addEventListener('blur', function () { validateField(input, contactRules[id]); });
    });

    contactForm.addEventListener('submit', function (e) {
      e.preventDefault();
      var valid = true;
      Object.keys(contactRules).forEach(function (id) {
        var input = document.getElementById(id);
        if (input && !validateField(input, contactRules[id])) valid = false;
      });
      if (!valid) return;

      var msg = contactForm.querySelector('.form-success-msg');
      if (msg) {
        msg.textContent = 'Thank you — your message has been sent. Our team will call you back shortly.';
        msg.style.display = 'block';
      }
      contactForm.reset();
    });
  }

  /* ---------------------------- Newsletter forms --------------------------------- */
  document.querySelectorAll('.newsletter-form').forEach(function (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var input = form.querySelector('input[type="email"]');
      var msg = form.querySelector('.newsletter-msg');
      if (input && emailPattern.test(input.value.trim())) {
        if (msg) msg.textContent = 'Subscribed! Watch your inbox for our next offer.';
        form.reset();
      } else if (msg) {
        msg.textContent = 'Please enter a valid email address.';
      }
    });
  });

});
