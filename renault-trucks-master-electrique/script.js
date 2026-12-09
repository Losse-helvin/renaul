/* =====================================================================
   Renault Trucks x UbePro — interactions de la landing page.
   - Formulaire multi-etapes (etape 1 coordonnees / etape 2 qualification)
   - Autoformat telephone francais + code postal
   - Accordéon FAQ
   - Preremplissage du modele d'interet via les liens #formulaire[data-model]
   (Le tracking URL + la soumission lead sont geres par lead-handler.js)
   ===================================================================== */
(function () {
  'use strict';

  /* ---------- Autoformat telephone : xx xx xx xx xx ---------- */
  function formatPhone(value) {
    var digits = String(value || '').replace(/\D/g, '').slice(0, 10);
    return digits.replace(/(\d{2})(?=\d)/g, '$1 ').trim();
  }
  document.querySelectorAll('[data-phone-autoformat="xx xx xx xx xx"]').forEach(function (el) {
    el.addEventListener('input', function () {
      var pos = el.selectionStart;
      var before = el.value;
      el.value = formatPhone(el.value);
      // Ajuste le curseur si des espaces sont ajoutes avant lui
      if (el.selectionStart !== null && before.length !== el.value.length) {
        var delta = el.value.length - before.length;
        try { el.setSelectionRange(Math.max(0, pos + delta), Math.max(0, pos + delta)); } catch (e) {}
      }
    });
  });
  document.querySelectorAll('[data-phone-autoformat="xxxxx"]').forEach(function (el) {
    el.addEventListener('input', function () {
      el.value = String(el.value || '').replace(/\D/g, '').slice(0, 5);
    });
  });

  /* ---------- Formulaire multi-etapes ---------- */
  var form = document.querySelector('form[data-form="multistep"]');
  if (form) {
    var steps = Array.prototype.slice.call(form.querySelectorAll('[data-form="step"]'));
    var nextBtn = form.querySelector('[data-form="next-btn"]');
    var backBtn = form.querySelector('[data-form="back-btn"]');
    var submitBtn = form.querySelector('[data-form="submit-btn"]');
    var progress = document.querySelector('.progress-bar');
    var pill = document.querySelector('.step-pill');
    var current = 0;

    function showStep(index) {
      current = Math.max(0, Math.min(index, steps.length - 1));
      steps.forEach(function (s, i) { s.classList.toggle('is-active', i === current); });
      if (progress) progress.style.width = ((current + 1) / steps.length * 100) + '%';
      if (pill) pill.textContent = 'Étape ' + (current + 1) + '/' + steps.length;
      var first = steps[current].querySelector('input, select, textarea');
      if (first) first.focus({ preventScroll: true });
    }

    function stepIsValid(step) {
      var fields = step.querySelectorAll('input, select, textarea');
      var valid = true;
      fields.forEach(function (f) { if (!f.checkValidity()) { valid = false; } });
      if (!valid) {
        // Laisse le navigateur afficher ses bulles de validation
        var firstInvalid = step.querySelector(':invalid');
        if (firstInvalid && firstInvalid.reportValidity) firstInvalid.reportValidity();
      }
      return valid;
    }

    if (nextBtn) {
      nextBtn.addEventListener('click', function (e) {
        e.preventDefault();
        if (stepIsValid(steps[current])) showStep(current + 1);
      });
    }
    if (backBtn) {
      backBtn.addEventListener('click', function (e) {
        e.preventDefault();
        showStep(current - 1);
      });
    }
    // Securite : si le bouton submit n'est visible que sur la derniere etape,
    // lead-handler ne se declenche que lorsque celle-ci est affichee.
    showStep(0);

    /* Preremplissage du modele d'interet depuis les CTA contextuels */
    document.querySelectorAll('a[href="#formulaire"][data-model]').forEach(function (a) {
      a.addEventListener('click', function () {
        var select = form.querySelector('[name="reponse_2"]');
        if (select) {
          var target = a.getAttribute('data-model');
          for (var i = 0; i < select.options.length; i++) {
            if (select.options[i].value === target) { select.value = target; break; }
          }
        }
      });
    });
  }

  /* ---------- FAQ accordeon ---------- */
  document.querySelectorAll('.faq-item > button').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var expanded = btn.getAttribute('aria-expanded') === 'true';
      btn.setAttribute('aria-expanded', String(!expanded));
      btn.closest('.faq-item').classList.toggle('open', !expanded);
    });
  });
})();
