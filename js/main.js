(function () {
  "use strict";

  function prefersReducedMotion() {
    return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  }

  window.initScrollReveal = function () {
    if (prefersReducedMotion()) return;

    var sections = document.querySelectorAll('.why-choose, .packages, .faq, .site-footer');
    if (!sections.length) return;
    if (typeof IntersectionObserver === 'undefined') {
      sections.forEach(function (section) {
        section.classList.add('is-visible');
      });
      return;
    }

    var observer = new IntersectionObserver(
      function (entries, observer) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        });
      },
      {
        threshold: 0.15,
        rootMargin: '0px 0px -10% 0px',
      }
    );

    sections.forEach(function (section) {
      observer.observe(section);
    });
  };

  document.addEventListener("DOMContentLoaded", function () {
    if (typeof window.initHeroCircuit === "function") {
      window.initHeroCircuit();
    }
    if (typeof window.initHeroAnime === "function") {
      window.initHeroAnime();
    }
    if (typeof window.initScrollReveal === "function") {
      window.initScrollReveal();
    }
  });
})();
