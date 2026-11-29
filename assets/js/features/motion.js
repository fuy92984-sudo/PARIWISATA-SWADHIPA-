(function () {
  "use strict";

  var app = window.EL_APP;
  if (!app) throw new Error("Explore Lampung core did not load.");
  var doc = app.doc;
  var $ = app.$;
  var $$ = app.$$;
  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function initScrollProgress() {
    var progress = $(".scroll-progress");
    if (!progress) return;

    function update() {
      var top = window.scrollY || doc.documentElement.scrollTop;
      var height = doc.documentElement.scrollHeight - window.innerHeight;
      var ratio = height > 0 ? Math.min(1, Math.max(0, top / height)) : 0;
      progress.style.transform = "scaleX(" + ratio.toFixed(4) + ")";
    }

    update();
    window.addEventListener("scroll", update, { passive: true });
  }

  function initMobileMenuSequence() {
    $$(".mobile-nav li").forEach(function (item, index) {
      item.style.setProperty("--nav-i", String(index));
    });
  }

  function initImageMotion() {
    var medias = $$(".media");
    if (!medias.length) return;

    if (reduced || !("IntersectionObserver" in window)) {
      medias.forEach(function (media) {
        media.classList.add("motion-image-ready", "is-visible");
      });
      return;
    }

    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("motion-image-ready", "is-visible");
        observer.unobserve(entry.target);
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });

    medias.forEach(function (media) {
      observer.observe(media);
    });
  }

  function initActiveNav() {
    var links = $$(".nav-desktop a[href^='#'], .mobile-nav a[href^='#']");
    var sections = $$("main section[id]");
    if (!links.length || !sections.length) return;

    function update() {
      var current = "";
      var line = window.scrollY + window.innerHeight * 0.28;
      sections.forEach(function (section) {
        if (section.offsetTop <= line) current = section.id;
      });

      links.forEach(function (link) {
        var target = link.getAttribute("href");
        link.classList.toggle("is-active", target === "#" + current);
      });
    }

    update();
    window.addEventListener("scroll", update, { passive: true });
  }

  function initDestinationRail() {
    var grid = $(".dest-grid");
    if (!grid || window.innerWidth < 1180) return;

    var cards = $$("[data-dest-card]", grid);
    var railName = doc.createElement("p");
    railName.className = "dest-active-name";
    railName.setAttribute("aria-live", "polite");
    var host = grid.parentElement;
    host.insertBefore(railName, grid);

    var progress = doc.createElement("span");
    progress.className = "dest-rail-progress";
    host.appendChild(progress);

    function update() {
      var max = Math.max(1, grid.scrollWidth - grid.clientWidth);
      var ratio = grid.scrollLeft / max;
      progress.style.transform = "scaleX(" + Math.min(1, Math.max(0, ratio)).toFixed(4) + ")";

      var active = cards[0];
      var nearest = Infinity;
      cards.forEach(function (card) {
        var rect = card.getBoundingClientRect();
        var distance = Math.abs(rect.left - grid.getBoundingClientRect().left);
        if (distance < nearest) {
          nearest = distance;
          active = card;
        }
      });
      var title = $(".dest-card__title", active);
      railName.textContent = title ? title.textContent.trim() : "";
    }

    grid.addEventListener("scroll", update, { passive: true });
    update();
  }

  function initJourney() {
    var journey = $("[data-journey]");
    if (!journey) return;
    var chapters = $$("[data-journey-chapter]", journey);
    var markers = $$("[data-journey-marker]", journey);
    if (!chapters.length) return;

    function setActive(index) {
      chapters.forEach(function (chapter, chapterIndex) {
        chapter.classList.toggle("is-active", chapterIndex === index);
      });
      markers.forEach(function (marker, markerIndex) {
        marker.classList.toggle("is-active", markerIndex === index);
      });
    }

    setActive(0);
    if (reduced || !("IntersectionObserver" in window)) return;

    var observer = new IntersectionObserver(function (entries) {
      var visible = entries
        .filter(function (entry) { return entry.isIntersecting; })
        .sort(function (a, b) { return b.intersectionRatio - a.intersectionRatio; })[0];
      if (!visible) return;
      setActive(chapters.indexOf(visible.target));
    }, { threshold: [0.35, 0.55, 0.7], rootMargin: "-10% 0px -20% 0px" });

    chapters.forEach(function (chapter) {
      observer.observe(chapter);
    });
  }

  function init() {
    initScrollProgress();
    initMobileMenuSequence();
    initImageMotion();
    initActiveNav();
    initDestinationRail();
    initJourney();
  }

  if (doc.readyState === "loading") {
    doc.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
