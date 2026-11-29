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

  /* Catalogue filtering */

  function destCards() {
    return $$("[data-dest-card]");
  }

  function applyDestFilter(announce) {
    var cards = destCards();
    var empty = $("#dest-empty");
    var count = $("#dest-count");
    var query = state.query.trim().toLowerCase();
    var shown = 0;

    cards.forEach(function (card) {
      var interests = (card.dataset.interests || "").split("|");
      var matchesCategory =
        state.category === "Semua" || interests.indexOf(state.category) !== -1;
      var haystack = card.dataset.search || "";
      var matchesQuery = !query || haystack.indexOf(query) !== -1;
      var visible = matchesCategory && matchesQuery;

      card.hidden = !visible;
      if (visible) shown += 1;
    });

    var grid = $(".dest-grid");
    if (grid) grid.scrollLeft = 0;

    if (empty) {
      empty.hidden = shown !== 0;
      var emptyQuery = $("#dest-empty-query");
      if (emptyQuery) {
        emptyQuery.textContent = query
          ? 'Tidak ada destinasi yang cocok dengan "' + query + '".'
          : "Tidak ada destinasi di kategori ini.";
      }
    }

    if (count) {
      var parts = ["Menampilkan " + shown + " dari " + cards.length + " destinasi"];
      if (state.category !== "Semua") parts.push("kategori " + state.category);
      if (query) parts.push('kata kunci "' + state.query.trim() + '"');
      if (state.plan.date && state.plan.people) {
        parts.push(
          "rencana " + formatDate(state.plan.date) + " untuk " + state.plan.people + " orang"
        );
      }
      count.textContent = parts.join(", ") + ".";
    }

    if (announce === false) return;
  }

  function initFilterChips() {
    $$("[data-dest-filter]").forEach(function (chip) {
      chip.addEventListener("click", function () {
        state.category = chip.dataset.destFilter;
        $$("[data-dest-filter]").forEach(function (other) {
          other.setAttribute("aria-pressed", other === chip ? "true" : "false");
        });
        applyDestFilter();
      });
    });

    // Dropdown links set the same state as the chips, so both controls agree.
    $$("[data-dest-jump]").forEach(function (link) {
      link.addEventListener("click", function () {
        var category = link.dataset.destJump;
        state.category = category;
        $$("[data-dest-filter]").forEach(function (chip) {
          chip.setAttribute(
            "aria-pressed",
            chip.dataset.destFilter === category ? "true" : "false"
          );
        });
        applyDestFilter();
      });
    });
  }


  app.applyDestFilter = applyDestFilter;
  app.initFilterChips = initFilterChips;
})();
