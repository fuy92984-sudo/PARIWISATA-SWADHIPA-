(function () {
  "use strict";

  var targets = Array.prototype.slice.call(document.querySelectorAll(
    "[data-reveal], .destination-hero__content, .detail-section"
  ));
  var reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (!targets.length || reducedMotion) return;

  function loadScript(src) {
    return new Promise(function (resolve, reject) {
      var script = document.createElement("script");
      script.src = src;
      script.async = true;
      script.onload = resolve;
      script.onerror = function () {
        reject(new Error("Unable to load motion library: " + src));
      };
      document.head.appendChild(script);
    });
  }

  loadScript("https://cdn.jsdelivr.net/npm/gsap@3.13.0/dist/gsap.min.js")
    .then(function () {
      return loadScript("https://cdn.jsdelivr.net/npm/gsap@3.13.0/dist/ScrollTrigger.min.js");
    })
    .then(function () {
      if (!window.gsap || !window.ScrollTrigger) {
        throw new Error("GSAP ScrollTrigger did not initialize.");
      }

      window.gsap.registerPlugin(window.ScrollTrigger);
      targets.forEach(function (target) {
        window.gsap.from(target, {
          autoAlpha: 0,
          y: 24,
          duration: 0.78,
          ease: "power3.out",
          clearProps: "transform,opacity,visibility",
          scrollTrigger: {
            trigger: target,
            start: "top 88%",
            once: true
          }
        });
      });

      function animateFeatureDetails() {
        var page = document.querySelector("main[data-page]");
        if (!page) return;

        var choreography = {
          explore: {
            selector: "#explore-grid .destination-card",
            trigger: "#explore-grid",
            from: { clipPath: "inset(0 0 12% 0)", y: 28 },
            stagger: 0.09
          },
          passport: {
            selector: "#passport-stamps .stamp-card__art",
            trigger: "#passport-stamps",
            from: { autoAlpha: 0, scale: 0.72, rotation: -14, y: 18 },
            stagger: 0.12
          },
          local: {
            selector: "#local-results .local-card > img",
            trigger: "#local-results",
            from: { clipPath: "inset(0 0 18% 0)", scale: 1.05, y: 20 },
            stagger: 0.1
          }
        }[page.dataset.page];

        if (!choreography) return;
        var elements = document.querySelectorAll(choreography.selector);
        if (!elements.length) return;
        window.gsap.from(elements, {
          ...choreography.from,
          duration: 0.82,
          stagger: choreography.stagger,
          ease: "power3.out",
          clearProps: "all",
          scrollTrigger: {
            trigger: choreography.trigger,
            start: "top 88%",
            once: true
          }
        });
      }

      if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", animateFeatureDetails, { once: true });
      } else {
        animateFeatureDetails();
      }

      var heroImage = document.querySelector(".destination-hero__media img");
      if (heroImage) {
        window.gsap.fromTo(heroImage, {
          scale: 1.08,
          clipPath: "inset(0 0 0 100%)"
        }, {
          scale: 1,
          clipPath: "inset(0)",
          duration: 1.35,
          ease: "power3.inOut",
          clearProps: "clipPath,transform"
        });
      }
    })
    .catch(function (error) {
      console.warn("Motion enhancements are unavailable; page content remains visible.", error);
    });

  window.addEventListener("pagehide", function () {
    if (window.ScrollTrigger) window.ScrollTrigger.killAll();
  }, { once: true });
})();
