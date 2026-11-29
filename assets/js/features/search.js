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

  var applyDestFilter = app.applyDestFilter;

  /* Search form */

  function initSearch() {
    var form = $("#search-form");
    var input = $("#search-q");
    var dateInput = $("#search-date");
    var peopleInput = $("#search-people");
    var searchButton = $("#nav-search");
    var resetButtons = $$("[data-reset-search]");

    if (dateInput) dateInput.min = todayISO();

    if (form) {
      form.addEventListener("submit", function (event) {
        event.preventDefault();

        state.query = input ? input.value : "";
        state.plan.date = dateInput ? dateInput.value : "";
        state.plan.people = peopleInput ? peopleInput.value : "";

        // A package filter and a destination filter are separate catalogues, so
        // the search resets the destination chips to "all" rather than leaving a
        // hidden filter silently applied.
        state.category = "Semua";
        $$("[data-dest-filter]").forEach(function (chip) {
          chip.setAttribute("aria-pressed", chip.dataset.destFilter === "Semua" ? "true" : "false");
        });

        applyDestFilter();

        var target = $("#destinasi");
        if (target) {
          target.scrollIntoView({ behavior: "smooth", block: "start" });
          var heading = $("#dest-count");
          if (heading) {
            window.setTimeout(function () {
              heading.focus();
            }, 420);
          }
        }
      });
    }

    if (searchButton) {
      searchButton.addEventListener("click", function () {
        var dock = $("#cari");
        if (dock) dock.scrollIntoView({ behavior: "smooth", block: "center" });
        if (input) {
          window.setTimeout(function () {
            input.focus();
          }, 380);
        }
      });
    }

    resetButtons.forEach(function (button) {
      button.addEventListener("click", function () {
        state.query = "";
        state.category = "Semua";
        state.plan.date = "";
        state.plan.people = "";
        if (input) input.value = "";
        if (dateInput) dateInput.value = "";
        if (peopleInput) peopleInput.value = "";
        $$("[data-dest-filter]").forEach(function (chip) {
          chip.setAttribute("aria-pressed", chip.dataset.destFilter === "Semua" ? "true" : "false");
        });
        applyDestFilter();
      });
    });
  }


  app.initSearch = initSearch;
})();
