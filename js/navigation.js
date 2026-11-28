/* ==========================================================================
   MindCare – Navigation
   Mobile menu toggle + active link highlighting based on current page.
   Works on every page (paths differ between root and /pages).
   ========================================================================== */
(function () {
  "use strict";

  function initMobileNav() {
    var toggle = document.querySelector(".nav__toggle");
    var links = document.getElementById("nav-links");
    if (!toggle || !links) return;

    toggle.addEventListener("click", function () {
      var isOpen = links.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", String(isOpen));
    });

    // Close the menu when a link is chosen (mobile UX)
    links.addEventListener("click", function (e) {
      if (e.target.closest("a")) {
        links.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
      }
    });
  }

  function setActiveLink() {
    // Normalise the current file name (e.g. "support.html" or "index.html")
    var path = window.location.pathname.split("/").pop() || "index.html";
    if (path === "") path = "index.html";

    var links = document.querySelectorAll(".nav__links a, .footer__list a");
    links.forEach(function (link) {
      var href = link.getAttribute("href");
      if (!href) return;
      var target = href.split("/").pop();
      if (target === path) {
        link.setAttribute("aria-current", "page");
      } else {
        link.removeAttribute("aria-current");
      }
    });
  }

  function init() {
    initMobileNav();
    setActiveLink();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();