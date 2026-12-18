/*
 * Site-wide "appear on scroll" engine (replaces ~70 per-element Motion
 * components). Elements are server-rendered with data attributes and hidden
 * by CSS; one IntersectionObserver plays each entrance once with the Web
 * Animations API. It never edits attributes React owns, so hydration is
 * untouched, and a MutationObserver picks up content from client navigations.
 *
 *   data-reveal="x,y,scale,delay,duration,blur"   single block
 *   data-reveal-group="stagger,delay"               container
 *   data-reveal-item="y"                            child of a group
 */
(function () {
  var doc = document.documentElement;
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var EASE = "cubic-bezier(0.16, 1, 0.3, 1)";
  var seen = new WeakSet();

  function factor() {
    return window.matchMedia("(max-width: 767px)").matches ? 0.5 : 1;
  }

  function show(el) {
    el.animate([{ opacity: 1 }, { opacity: 1 }], { duration: 0, fill: "forwards" });
  }

  function play(el, x, y, s, delay, duration, blur) {
    var k = factor();
    var from = {
      opacity: 0,
      transform: "translate3d(" + x * k + "px," + y * k + "px,0) scale(" + s + ")",
    };
    var to = { opacity: 1, transform: "none" };
    if (blur) {
      from.filter = "blur(8px)";
      to.filter = "blur(0px)";
    }
    el.animate([from, to], {
      duration: duration * 1000,
      delay: delay * 1000,
      easing: EASE,
      fill: "both",
    });
  }

  function nums(value) {
    return (value || "").split(",").map(function (n) {
      return parseFloat(n) || 0;
    });
  }

  function enter(el) {
    if (el.hasAttribute("data-reveal-group")) {
      var g = nums(el.getAttribute("data-reveal-group"));
      var items = el.querySelectorAll("[data-reveal-item]");
      for (var i = 0; i < items.length; i++) {
        var y = parseFloat(items[i].getAttribute("data-reveal-item")) || 120;
        if (reduce) show(items[i]);
        else play(items[i], 0, y, 1, (g[1] || 0) + i * (g[0] || 0.08), 1.2, false);
      }
      return;
    }
    if (reduce) return show(el);
    var v = nums(el.getAttribute("data-reveal"));
    var scale = el.getAttribute("data-reveal").split(",")[2];
    play(el, v[0], v[1], scale === undefined || scale === "" ? 1 : v[2], v[3], v[4] || 1.2, v[5] === 1);
  }

  if (!("IntersectionObserver" in window) || !Element.prototype.animate) {
    doc.classList.add("reveal-off");
    return;
  }

  var io = new IntersectionObserver(
    function (entries) {
      for (var i = 0; i < entries.length; i++) {
        if (!entries[i].isIntersecting) continue;
        io.unobserve(entries[i].target);
        enter(entries[i].target);
      }
    },
    { rootMargin: "0px 0px -6% 0px", threshold: 0.05 },
  );

  function scan(root) {
    if (root.nodeType !== 1) return;
    var list = root.querySelectorAll("[data-reveal],[data-reveal-group]");
    if (root.matches("[data-reveal],[data-reveal-group]")) watch(root);
    for (var i = 0; i < list.length; i++) watch(list[i]);
  }

  function watch(el) {
    if (seen.has(el)) return;
    seen.add(el);
    io.observe(el);
  }

  // Start once the HTML is parsed: observing the document while it streams
  // would re-scan every parsed subtree and block the main thread.
  function start() {
    scan(doc);
    new MutationObserver(function (records) {
      for (var i = 0; i < records.length; i++) {
        var added = records[i].addedNodes;
        for (var j = 0; j < added.length; j++) scan(added[j]);
      }
    }).observe(document.body, { childList: true, subtree: true });
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start);
  else start();
})();
