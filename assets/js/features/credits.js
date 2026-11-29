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

  /* Photo credits */

  function initCredits() {
    var dialog = $("#credits-dialog");
    if (!dialog) return;

    var list = $("#credits-list");
    if (list) {
      var html = "";
      data.credits.forEach(function (entry) {
        html +=
          "<li><strong>" +
          esc(entry.subject) +
          '</strong> &middot; <a href="' +
          esc(data.creditPage(entry.file)) +
          '" target="_blank" rel="noopener noreferrer">halaman sumber</a></li>';
      });
      list.innerHTML = html;
    }

    $$("[data-open-credits]").forEach(function (trigger) {
      trigger.addEventListener("click", function () {
        dialog.showModal();
        var close = $(".dialog__close", dialog);
        if (close) close.focus();
      });
    });
  }


  app.initCredits = initCredits;
})();
