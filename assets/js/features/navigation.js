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

  /* Header */

  function initHeader() {
    var header = $("#site-header") || $(".destination-header");
    if (!header) return;
    var hero = $(".destination-hero");

    var apply = function () {
      var y = window.scrollY || doc.documentElement.scrollTop;
      header.classList.toggle("is-stuck", y > 8);
      header.classList.toggle("is-compact", y > 96);
      header.classList.toggle(
        "is-at-hero",
        hero ? hero.getBoundingClientRect().bottom > header.getBoundingClientRect().bottom : y < 80
      );
    };

    apply();
    window.addEventListener("scroll", apply, { passive: true });
  }

  /* Mobile navigation */

  function initMobileNav() {
    var toggle = $("#menu-toggle");
    var panel = $("#mobile-nav");
    if (!toggle || !panel) return;

    function setOpen(open) {
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
      panel.hidden = !open;
    }

    toggle.addEventListener("click", function () {
      setOpen(toggle.getAttribute("aria-expanded") !== "true");
    });

    $$("a", panel).forEach(function (link) {
      link.addEventListener("click", function () {
        setOpen(false);
      });
    });

    doc.addEventListener("keydown", function (event) {
      if (event.key !== "Escape" || toggle.getAttribute("aria-expanded") !== "true") return;
      setOpen(false);
      toggle.focus();
    });

    // The panel only exists below the desktop breakpoint; leaving it open while
    // the viewport grows would leave a stray panel above the header.
    window.addEventListener("resize", function () {
      if (window.innerWidth >= 1024) setOpen(false);
    });
  }

  /* Destination dropdown */

  function initNavDropdown() {
    var drop = $("#nav-drop");
    if (!drop) return;

    $$("a", drop).forEach(function (link) {
      link.addEventListener("click", function () {
        drop.open = false;
      });
    });

    doc.addEventListener("click", function (event) {
      if (!drop.open) return;
      if (!drop.contains(event.target)) drop.open = false;
    });

    doc.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && drop.open) {
        drop.open = false;
        var summary = $("summary", drop);
        if (summary) summary.focus();
      }
    });
  }

  function initFeatureNavigation() {
    var main = $("main[data-destination]");
    if (!main) return;

    var routes = [
      { label: "Home", href: "../index.html" },
      { label: "Explore", href: "../explore/index.html" },
      { label: "Plan", href: "../plan/index.html" },
      { label: "Passport", href: "../passport/index.html" },
      { label: "Local", href: "../local/index.html" },
    ];
    var brand = $(".destination-header .brand");
    if (brand) {
      brand.href = "../index.html";
      var brandName = $(".brand__name", brand);
      var brandTag = $(".brand__tag", brand);
      if (brandName) brandName.textContent = "Explore Lampung";
      if (brandTag) brandTag.textContent = "A smart way to experience Lampung";
    }

    var nav = $(".destination-nav");
    if (nav) {
      nav.innerHTML = routes.map(function (route) {
        var current = route.label === "Explore";
        return '<a href="' + route.href + '"' +
          (current ? ' aria-current="page"' : "") + ">" + route.label + "</a>";
      }).join("");
    }

    var routeMap = {
      "../index.html#beranda": "../index.html",
      "../index.html#destinasi": "../explore/index.html",
      "../index.html#manfaat": "../plan/index.html",
      "../index.html#panduan": "../plan/index.html",
      "../index.html#umkm": "../local/index.html",
      "../index.html#paket": "../plan/index.html",
    };
    $$("a[href]", doc).forEach(function (link) {
      var target = link.getAttribute("href");
      if (routeMap[target]) link.setAttribute("href", routeMap[target]);
    });

    var mobileNav = doc.createElement("nav");
    mobileNav.className = "destination-mobile-nav";
    mobileNav.setAttribute("aria-label", "Main navigation");
    routes.forEach(function (route) {
      var link = doc.createElement("a");
      link.href = route.href;
      link.textContent = route.label;
      if (route.label === "Explore") link.setAttribute("aria-current", "page");
      mobileNav.appendChild(link);
    });
    doc.body.appendChild(mobileNav);

    var title = $("title");
    if (title) title.textContent = title.textContent.replace("Jelajah Lampung", "Explore Lampung");
  }

  app.initHeader = initHeader;
  app.initMobileNav = initMobileNav;
  app.initNavDropdown = initNavDropdown;
  app.initFeatureNavigation = initFeatureNavigation;
})();
