/**
 * Trilhas estilo PCB do hub central até cada ícone (JavaScript puro no browser).
 */
(function () {
  "use strict";

  var NS = "http://www.w3.org/2000/svg";

  function toPct(el, containerRect) {
    var r = el.getBoundingClientRect();
    var cx = (r.left + r.width / 2 - containerRect.left) / containerRect.width;
    var cy = (r.top + r.height / 2 - containerRect.top) / containerRect.height;
    return {
      x: Math.max(0, Math.min(100, cx * 100)),
      y: Math.max(0, Math.min(100, cy * 100)),
    };
  }

  function buildOrthogonalPath(x0, y0, x1, y1) {
    var midX = (x0 + x1) / 2;
    return (
      "M " +
      x0 +
      "," +
      y0 +
      " L " +
      midX +
      "," +
      y0 +
      " L " +
      midX +
      "," +
      y1 +
      " L " +
      x1 +
      "," +
      y1
    );
  }

  function draw() {
    var root = document.getElementById("hero-circuit");
    var svg = document.getElementById("hero-circuit-wires");
    if (!root || !svg) return;

    var hub = root.querySelector(".hero-circuit__hub");
    var nodes = root.querySelectorAll(".hero-circuit__node");
    if (!hub || !nodes.length) return;

    var cr = root.getBoundingClientRect();
    if (cr.width < 16 || cr.height < 16) return;

    var hubPt = toPct(hub, cr);
    var frag = document.createDocumentFragment();

    nodes.forEach(function (node) {
      var npt = toPct(node, cr);
      var d = buildOrthogonalPath(hubPt.x, hubPt.y, npt.x, npt.y);
      var path = document.createElementNS(NS, "path");
      path.setAttribute("d", d);
      path.setAttribute("fill", "none");
      path.setAttribute("stroke", "rgba(129, 140, 248, 0.52)");
      path.setAttribute("stroke-width", "0.48");
      path.setAttribute("stroke-linecap", "round");
      path.setAttribute("stroke-linejoin", "round");
      path.setAttribute("vector-effect", "non-scaling-stroke");
      frag.appendChild(path);

      var current = document.createElementNS(NS, "path");
      current.setAttribute("d", d);
      current.setAttribute("fill", "none");
      current.setAttribute("stroke", "rgba(190, 210, 255, 0.95)");
      current.setAttribute("stroke-width", "1.2");
      current.setAttribute("stroke-linecap", "round");
      current.setAttribute("stroke-linejoin", "round");
      current.setAttribute("vector-effect", "non-scaling-stroke");
      current.setAttribute("stroke-dasharray", "8 10");
      current.setAttribute("class", "hero-circuit__wire-current");
      frag.appendChild(current);
    });

    svg.innerHTML = "";
    svg.appendChild(frag);
    svg.setAttribute("viewBox", "0 0 100 100");
    svg.setAttribute("preserveAspectRatio", "none");
  }

  window.initHeroCircuit = function () {
    if (!document.getElementById("hero-circuit")) return;

    function run() {
      draw();
    }

    run();
    requestAnimationFrame(run);
    setTimeout(run, 100);
    setTimeout(run, 400);

    if (typeof ResizeObserver !== "undefined") {
      var ro = new ResizeObserver(run);
      ro.observe(document.getElementById("hero-circuit"));
    }

    window.addEventListener("resize", run);

    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(run).catch(run);
    }

    var imgs = document.querySelectorAll("#hero-circuit img");
    imgs.forEach(function (img) {
      if (img.complete) return;
      img.addEventListener("load", run);
      img.addEventListener("error", run);
    });
  };
})();
