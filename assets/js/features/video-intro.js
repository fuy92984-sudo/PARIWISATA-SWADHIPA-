(function () {
  "use strict";

  var app = window.EL_APP;
  if (!app) throw new Error("Explore Lampung core did not load.");

  var KEY = "explore-lampung:video-intro-seen";

  function initVideoIntro() {
    var intro = app.$("#video-intro");
    if (!intro) return;

    if (document.documentElement.dataset.videoIntro !== "pending") {
      intro.hidden = true;
      return;
    }

    var video = app.$(".video-intro__video", intro);
    var soundButton = app.$(".video-intro__sound", intro);
    var status = app.$(".video-intro__status", intro);
    var progress = app.$(".video-intro__progress span", intro);
    var closing = false;
    var fallbackTimer = 0;
    document.body.style.overflow = "hidden";

    function markSeen() {
      try {
        window.sessionStorage.setItem(KEY, "1");
      } catch (error) {
        if (window.console && console.warn) console.warn("Explore Lampung: intro session state could not be saved", error);
      }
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
      document.removeEventListener("keydown", onKeydown);
      soundButton.removeEventListener("click", toggleSound);
      soundButton.disabled = true;
      if (!video.ended && !video.paused) video.pause();
      if (remember !== false) markSeen();

      if (blackout) {
        intro.classList.add("is-blackout");
        window.setTimeout(finishClose, 900);
      } else {
        finishClose();
      }
    }

    function setSoundState(enabled, message) {
      soundButton.setAttribute("aria-pressed", enabled ? "true" : "false");
      soundButton.setAttribute("aria-label", enabled ? "Turn intro sound off" : "Turn intro sound on");
      status.textContent = message || (enabled ? "Sound on" : "Tap anywhere to enable sound");
    }

    function reportPlaybackError(message, error) {
      if (error && error.name === "AbortError") return;
      if (window.console && console.error) console.error(message, error);
    }

    function toggleSound() {
      if (closing) return;

      var enabled = video.muted;
      video.muted = !enabled;
      setSoundState(enabled);

      if (video.paused) {
        var playback = video.play();
        if (playback && typeof playback.then === "function") {
          playback.catch(function (error) {
            if (closing) return;
            video.muted = true;
            setSoundState(false, "Video could not start. Tap to try again.");
            reportPlaybackError("Explore Lampung: intro video failed to start", error);
          });
        }
      }
    }

    function onKeydown(event) {
      if (event.key === "Escape" && !intro.hidden) closeIntro(true, false);
    }

    video.muted = true;
    video.playsInline = true;
    video.preload = "auto";
    video.playbackRate = 0.75;

    document.addEventListener("keydown", onKeydown);
    soundButton.addEventListener("click", toggleSound);
    video.addEventListener("playing", function () {
      window.clearTimeout(fallbackTimer);
    });
    video.addEventListener("timeupdate", function () {
      if (!progress || !Number.isFinite(video.duration) || video.duration <= 0) return;
      var fraction = Math.min(1, Math.max(0, video.currentTime / video.duration));
      progress.style.transform = "scaleX(" + fraction + ")";
    });
    video.addEventListener("ended", function () {
      closeIntro(true, true);
    });
    video.addEventListener("error", function () {
      if (closing) return;
      status.textContent = "Intro video could not load. Continuing to the homepage.";
      reportPlaybackError("Explore Lampung: intro video could not load", video.error);
      closeIntro(true, true);
    });

    var playback = video.play();
    if (playback && typeof playback.then === "function") {
      playback.catch(function (error) {
        if (closing) return;
        status.textContent = "Tap anywhere to start the video with sound.";
        reportPlaybackError("Explore Lampung: autoplay failed", error);
      });
    }

    fallbackTimer = window.setTimeout(function () {
      closeIntro(true, true);
    }, 10000);
  }

  app.initVideoIntro = initVideoIntro;
})();
