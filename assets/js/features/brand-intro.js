(function () {
  "use strict";

  var app = window.EL_APP;
  if (!app) throw new Error("Explore Lampung core did not load.");

  var KEY = "explore-lampung:brand-intro-seen";

  function initBrandIntro() {
    var intro = app.$("#brand-intro");
    if (!intro) return;

    if (document.documentElement.dataset.brandIntro !== "pending") {
      intro.hidden = true;
      return;
    }

    var mark = app.$(".brand-intro__mark", intro);
    var closing = false;
    var fallbackTimer = 0;
    document.body.style.overflow = "hidden";

    function markSeen() {
      try {
        window.sessionStorage.setItem(KEY, "1");
      } catch (_) {}
    }

    function finishClose() {
      intro.classList.add("is-leaving");
      window.setTimeout(function () {
        intro.hidden = true;
        intro.classList.remove("is-leaving", "is-blackout");
        document.documentElement.removeAttribute("data-brand-intro");
        document.body.style.overflow = "";
      }, 650);
    }

    function closeIntro(remember, blackout) {
      if (closing) return;
      closing = true;
      window.clearTimeout(fallbackTimer);
      document.removeEventListener("keydown", onKeydown);
      if (remember !== false) markSeen();

      if (blackout) {
        intro.classList.add("is-blackout");
        window.setTimeout(finishClose, 900);
      } else {
        finishClose();
      }
    }

    function onKeydown(event) {
      if (event.key === "Escape" && !intro.hidden) closeIntro(true, false);
    }

    document.addEventListener("keydown", onKeydown);

    if (mark) {
      mark.addEventListener("animationend", function (event) {
        if (event.animationName === "brand-intro-mark") closeIntro(true, true);
      }, { once: true });
    }

    fallbackTimer = window.setTimeout(function () {
      closeIntro(true, true);
    }, 4000);
  }

  app.initBrandIntro = initBrandIntro;
})();
