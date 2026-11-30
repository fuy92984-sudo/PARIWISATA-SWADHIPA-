(function () {
  "use strict";

  var data = window.EL_DATA;
  if (!data) throw new Error("Explore Lampung data did not load.");

  var doc = document;
  var state = {
    query: "",
    category: "Semua",
    plan: { date: "", people: "" },
    lastSubject: "",
  };

  function $(sel, root) {
    return (root || doc).querySelector(sel);
  }

  function $$(sel, root) {
    return Array.prototype.slice.call((root || doc).querySelectorAll(sel));
  }

  function esc(value) {
    return String(value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function formatDate(value) {
    if (!value) return "";
    var parts = value.split("-");
    if (parts.length !== 3) return value;
    var date = new Date(Number(parts[0]), Number(parts[1]) - 1, Number(parts[2]));
    if (isNaN(date.getTime())) return value;
    var locale = window.EL_I18N ? window.EL_I18N.getLocale() : document.documentElement.lang;
    return new Intl.DateTimeFormat(locale === "en" ? "en-US" : "id-ID", {
      day: "numeric",
      month: "long",
      year: "numeric",
    }).format(date);
  }

  function todayISO() {
    var now = new Date();
    var month = String(now.getMonth() + 1).padStart(2, "0");
    var day = String(now.getDate()).padStart(2, "0");
    return now.getFullYear() + "-" + month + "-" + day;
  }

  window.EL_APP = {
    data: data,
    doc: doc,
    state: state,
    $: $,
    $$: $$,
    esc: esc,
    formatDate: formatDate,
    todayISO: todayISO,
  };
})();
