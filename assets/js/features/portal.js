(function () {
  "use strict";

  var app = window.EL_APP;
  if (!app) throw new Error("Explore Lampung core did not load.");
  var doc = app.doc;
  var $ = app.$;
  var $$ = app.$$;

  var heroSlides = [
    {
      location: "Pulau Pahawang",
      desc: "Pesawaran, Teluk Lampung",
      link: "destinations/pulau-pahawang.html",
      label: "Lihat Pulau Pahawang",
    },
    {
      location: "Pantai Gigi Hiu",
      desc: "Kelumbayan, Tanggamus",
      link: "destinations/pantai-gigi-hiu.html",
      label: "Lihat Pantai Gigi Hiu",
    },
    {
      location: "Tari Sigeh Pengunten",
      desc: "Warisan budaya Lampung",
      link: "#budaya",
      label: "Kenali budaya Lampung",
    },
  ];

  function initHeroCarousel() {
    var slides = $$("[data-hero-slide]");
    var dots = $$("[data-hero-dot]");
    var prev = $("[data-hero-prev]");
    var next = $("[data-hero-next]");
    var location = $("[data-hero-location]");
    var desc = $("[data-hero-location-desc]");
    var link = $("[data-hero-location-link]");
    if (!slides.length || !location || !desc || !link) return;

    var index = 0;
    var timer = null;
    var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    function show(nextIndex) {
      index = (nextIndex + slides.length) % slides.length;
      slides.forEach(function (slide, slideIndex) {
        slide.classList.toggle("is-active", slideIndex === index);
      });
      dots.forEach(function (dot, dotIndex) {
        dot.classList.toggle("is-active", dotIndex === index);
        if (dotIndex === index) dot.setAttribute("aria-current", "true");
        else dot.removeAttribute("aria-current");
      });
      var panel = location.closest(".hero__location");
      if (panel) panel.classList.add("is-changing");
      window.setTimeout(function () {
        location.textContent = heroSlides[index].location;
        desc.textContent = heroSlides[index].desc;
        link.textContent = heroSlides[index].label;
        link.setAttribute("href", heroSlides[index].link);
        if (panel) panel.classList.remove("is-changing");
      }, reduced ? 0 : 220);
    }

    function start() {
      if (reduced || timer) return;
      timer = window.setInterval(function () {
        show(index + 1);
      }, 7000);
    }

    function stop() {
      if (!timer) return;
      window.clearInterval(timer);
      timer = null;
    }

    if (prev) prev.addEventListener("click", function () { stop(); show(index - 1); start(); });
    if (next) next.addEventListener("click", function () { stop(); show(index + 1); start(); });
    dots.forEach(function (dot) {
      dot.addEventListener("click", function () {
        stop();
        show(Number(dot.dataset.heroDot));
        start();
      });
    });

    doc.addEventListener("visibilitychange", function () {
      if (doc.hidden) stop();
      else start();
    });

    show(0);
    start();
  }

  var spotlightItems = [
    {
      title: "Pesona Pulau Pahawang",
      intro: "Pulau Pahawang mempertemukan air laut jernih, terumbu karang, dan pulau-pulau kecil dalam pengalaman pesisir Lampung.",
      attraction: "Terumbu karang dan panorama laut",
      activity: "Snorkeling dan jelajah antarpulau",
      benefit: "Kenal ekosistem laut bersama pemandu setempat",
      image: "assets/img/penginapan-pesisir-drive.jpg",
      alt: "Penginapan panggung di atas perairan Pulau Pahawang",
      link: "destinations/pulau-pahawang.html",
    },
    {
      title: "Teluk Kiluan dan Satwa Laut",
      intro: "Teluk Kiluan menawarkan laut biru, perbukitan, dan pengamatan lumba-lumba liar di habitat alaminya.",
      attraction: "Lumba-lumba liar dan panorama teluk",
      activity: "Pengamatan satwa dan snorkeling",
      benefit: "Belajar menjaga jarak dan menghormati satwa liar",
      image: "assets/img/teluk-kiluan-drive.jpg",
      alt: "Perahu wisata di pantai berpasir putih Teluk Kiluan",
      link: "destinations/teluk-kiluan.html",
    },
    {
      title: "Way Kambas untuk Edukasi Alam",
      intro: "Taman Nasional Way Kambas mengajak pengunjung mengenal ekosistem hutan, satwa, dan upaya konservasi.",
      attraction: "Ekosistem hutan dan keanekaragaman hayati",
      activity: "Pengamatan satwa dan birdwatching bila diizinkan",
      benefit: "Memahami peran konservasi di Sumatra",
      image: "assets/img/gajah-tanda-bintang-drive.jpg",
      alt: "Gajah melintas di padang rumput Taman Nasional Way Kambas",
      link: "destinations/taman-nasional-way-kambas.html",
    },
  ];

  function initSpotlight() {
    var root = $("[data-spotlight]");
    if (!root) return;

    var index = 0;
    var title = $("[data-spotlight-title]", root);
    var intro = $("[data-spotlight-intro]", root);
    var attraction = $("[data-spotlight-attraction]", root);
    var activity = $("[data-spotlight-activity]", root);
    var benefit = $("[data-spotlight-benefit]", root);
    var image = $("[data-spotlight-image]", root);
    var link = $("[data-spotlight-link]", root);
    var prev = $("[data-spotlight-prev]", root);
    var next = $("[data-spotlight-next]", root);

    function show(nextIndex) {
      index = (nextIndex + spotlightItems.length) % spotlightItems.length;
      var item = spotlightItems[index];
      root.classList.add("is-changing");
      window.setTimeout(function () {
        title.textContent = item.title;
        intro.textContent = item.intro;
        attraction.textContent = item.attraction;
        activity.textContent = item.activity;
        benefit.textContent = item.benefit;
        image.setAttribute("src", item.image);
        image.setAttribute("alt", item.alt);
        link.setAttribute("href", item.link);
        root.classList.remove("is-changing");
      }, 180);
    }

    if (prev) prev.addEventListener("click", function () { show(index - 1); });
    if (next) next.addEventListener("click", function () { show(index + 1); });
  }

  function initExperienceLinks() {
    $$("[data-experience-filter]").forEach(function (link) {
      link.addEventListener("click", function () {
        app.state.category = link.dataset.experienceFilter;
        $$("[data-dest-filter]").forEach(function (chip) {
          chip.setAttribute(
            "aria-pressed",
            chip.dataset.destFilter === app.state.category ? "true" : "false"
          );
        });
        if (typeof app.applyDestFilter === "function") app.applyDestFilter();
      });
    });
  }

  app.initPortal = function () {
    initHeroCarousel();
    initSpotlight();
    initExperienceLinks();
  };
})();
