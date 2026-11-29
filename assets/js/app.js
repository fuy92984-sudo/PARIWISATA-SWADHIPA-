(function () {
  "use strict";

  var app = window.EL_APP;
  if (!app) throw new Error("Explore Lampung features did not load.");

  function boot() {
    [
      app.initBrandIntro,
      app.initHeroBackground,
      app.initReveal,
      app.initHeader,
      app.initMobileNav,
      app.initNavDropdown,
      app.initFeatureNavigation,
      app.initMedia,
      app.initFilterChips,
      app.initSearch,
      app.initDialogs,
      app.initConsult,
      app.initCredits,
      app.initPortal,
    ].forEach(function (step) {
      if (typeof step !== "function") return;
      try {
        step(app.doc);
      } catch (error) {
        if (window.console && console.error) console.error("Explore Lampung: step failed", error);
      }
    });

    try {
      app.applyDestFilter();
    } catch (error) {
      if (window.console && console.error) console.error("Explore Lampung: filter init failed", error);
    }
  }

  if (app.doc.readyState === "loading") {
    app.doc.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();
