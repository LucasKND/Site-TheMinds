(function () {
  "use strict";

  function prefersReducedMotion() {
    return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  }

  window.initHeroAnime = function () {
    if (typeof anime !== "function") return;
    if (prefersReducedMotion()) return;

    var el = document.querySelector("[data-anime-target]");
    if (!el) return;

    anime({
      targets: el,
      scaleX: [0, 1],
      opacity: [0, 1],
      duration: 900,
      delay: 450,
      easing: "easeOutExpo",
    });
  };
})();
