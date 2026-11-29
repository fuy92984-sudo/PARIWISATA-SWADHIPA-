(function () {
  "use strict";

  var app = window.EL_APP;
  if (!app) throw new Error("Explore Lampung core did not load.");

  var KEY = "explore-lampung:video-intro-seen";

  function initVideoIntro() {
    var intro = app.$("#video-intro");
    var video = app.$("[data-video-intro]", intro);
    if (!intro) return;
    if (document.documentElement.dataset.videoIntro !== "pending") {
      if (video) {
        video.pause();
        video.muted = true;
      }
      intro.hidden = true;
      return;
    }

    var closing = false;
    var fallbackTimer = window.setTimeout(function () {
      closeIntro(false);
    }, 10000);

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
        document.documentElement.removeAttribute("data-video-intro");
        document.body.style.overflow = "";
      }, 650);
    }

    function closeIntro(remember, blackout) {
      if (closing) return;
      closing = true;
      window.clearTimeout(fallbackTimer);
      removeSoundRetry();
      if (remember !== false) markSeen();

      if (!video.paused) video.pause();
      if (blackout) {
        intro.classList.add("is-blackout");
        window.setTimeout(finishClose, 900);
      } else {
        finishClose();
      }
    }

    var playbackStarted = false;
    var soundRetryInstalled = false;

    function removeSoundRetry() {
      if (!soundRetryInstalled) return;
      document.removeEventListener("pointerdown", retrySoundAfterInteraction);
      document.removeEventListener("keydown", retrySoundAfterInteraction);
      soundRetryInstalled = false;
    }

    function retrySoundAfterInteraction() {
      if (closing || video.ended || !video.muted) {
        removeSoundRetry();
        return;
      }

      video.muted = false;
      video.volume = 1;
      var playback = video.play();
      if (playback && typeof playback.then === "function") {
        playback.then(removeSoundRetry).catch(function () {
          video.muted = true;
        });
      } else {
        removeSoundRetry();
      }
    }

    function installSoundRetry() {
      if (soundRetryInstalled) return;
      soundRetryInstalled = true;
      document.addEventListener("pointerdown", retrySoundAfterInteraction);
      document.addEventListener("keydown", retrySoundAfterInteraction);
    }

    function startWithSound() {
      if (playbackStarted || closing) return;
      playbackStarted = true;
      video.muted = false;
      video.volume = 1;
      var playback = video.play();
      if (playback && typeof playback.then === "function") {
        playback.then(function () {
          window.clearTimeout(fallbackTimer);
        }).catch(function () {
          installSoundRetry();
          video.muted = true;
          var silentPlayback = video.play();
          if (silentPlayback && typeof silentPlayback.then === "function") {
            silentPlayback.then(function () {
              window.clearTimeout(fallbackTimer);
            }).catch(function () {
              closeIntro(false);
            });
          } else {
            closeIntro(false);
          }
        });
      }
    }

    if (video) {
      video.defaultPlaybackRate = 0.75;
      video.playbackRate = 0.75;
      if ("preservesPitch" in video) video.preservesPitch = true;

      video.addEventListener("ended", function () { closeIntro(true, true); }, { once: true });
      video.addEventListener("error", function () { closeIntro(false); });
      startWithSound();
    }

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && !intro.hidden) closeIntro(true);
    });

    intro.setAttribute("aria-label", "Explore Lampung video introduction");
  }

  app.initVideoIntro = initVideoIntro;
})();
