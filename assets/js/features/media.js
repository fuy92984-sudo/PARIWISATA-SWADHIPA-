(function () {
  "use strict";

  var app = window.EL_APP;
  if (!app) throw new Error("Explore Lampung core did not load.");
  var data = app.data;
  var doc = app.doc;
  var state = app.state;
  var $ = app.$;
  var $$ = app.$$;
  var esc = app.esc;
  var formatDate = app.formatDate;
  var todayISO = app.todayISO;

  /* Image states and scroll reveal */

  function initMedia(root) {
    $$(".media img", root || doc).forEach(function (img) {
      var holder = img.closest(".media");
      if (!holder || holder.dataset.bound === "true") return;
      holder.dataset.bound = "true";

      var settle = function (ok) {
        holder.dataset.state = ok ? "ready" : "error";
      };

      if (img.complete) {
        settle(img.naturalWidth > 0);
        return;
      }

      holder.dataset.state = "loading";
      img.addEventListener("load", function () {
        settle(true);
      });
      img.addEventListener("error", function () {
        settle(false);
      });
    });
  }


  function initReveal() {
    var targets = $$("[data-reveal]");
    if (!targets.length) return;

    var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce || !("IntersectionObserver" in window)) {
      targets.forEach(function (el) {
        el.classList.add("is-revealed");
      });
      return;
    }

    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-revealed");
          observer.unobserve(entry.target);
        });
      },
      { rootMargin: "0px 0px -12% 0px", threshold: 0.08 }
    );

    targets.forEach(function (el) {
      observer.observe(el);
    });
  }


  app.initMedia = initMedia;
  app.initReveal = initReveal;
})();
