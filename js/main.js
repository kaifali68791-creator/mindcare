/* ==========================================================================
   MindCare – Main
   Lightweight progressive enhancements only.
   No backend, no data collection, no clinical logic at this stage.
   ========================================================================== */
(function () {
  "use strict";

  function init() {
    setFooterYear();
    guardDemoForms();
  }

  // Keep the copyright year current without hard-coding it everywhere.
  function setFooterYear() {
    var el = document.querySelector("[data-year]");
    if (el) el.textContent = String(new Date().getFullYear());
  }

  // Forms in this preview are visual only. Prevent navigation/reload and
  // show a friendly message instead of pretending to submit real data.
  function guardDemoForms() {
    var forms = document.querySelectorAll("[data-demo-form]");
    forms.forEach(function (form) {
      form.addEventListener("submit", function (e) {
        e.preventDefault();
        var note = form.querySelector("[data-form-note]");
        if (note) {
          note.hidden = false;
          note.textContent =
            "This is a preview — no data is sent or stored yet. This feature will be connected in a later stage.";
        }
      });
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();