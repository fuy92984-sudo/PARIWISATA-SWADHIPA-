(function () {
  "use strict";

  var app = window.EL_APP;
  if (!app) throw new Error("Explore Lampung core did not load.");

  function initHeroBackground() {
    var video = app.$(".hero__video");
    if (!video) return;

    var motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");

    function syncPlayback() {
      if (motionPreference.matches) {
        video.pause();
        return;
      }

      var playback = video.play();
      if (playback && typeof playback.catch === "function") {
        playback.catch(function (error) {
          video.dataset.playback = "poster";
          if (window.console && console.warn) {
            console.warn("Explore Lampung: hero video could not play; showing poster.", error);
          }
        });
      }
    }

    video.addEventListener("error", function () {
      video.dataset.playback = "poster";
    });

    if (motionPreference.addEventListener) {
      motionPreference.addEventListener("change", syncPlayback);
    } else {
      motionPreference.addListener(syncPlayback);
    }

    syncPlayback();
  }

  app.initHeroBackground = initHeroBackground;
})();
