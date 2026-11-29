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

  var initMedia = app.initMedia;

  /* Detail dialog */

  var detailDialog = null;

  function metaRow(label, value) {
    if (!value) return "";
    return "<span>" + esc(label) + ": " + esc(value) + "</span>";
  }

  function openDetail(id) {
    var item = data.detail(id);
    if (!item || !detailDialog) return;

    var body = $("#detail-body", detailDialog);
    var kicker = $("#detail-kicker", detailDialog);
    var title = $("#detail-title", detailDialog);
    if (!body) return;

    if (kicker) kicker.textContent = item.kind || "Detail";
    if (title) title.textContent = item.title || "";

    var html = "";

    if (item.photoStatus === "unavailable") {
      html +=
        '<p class="note" style="margin-bottom:var(--s-4)">Foto belum tersedia untuk destinasi ini, jadi tidak dipaksakan memakai foto dari tempat lain.</p>';
    }

    var meta = [
      metaRow("Lokasi", item.location),
      metaRow("Kategori", item.category),
      metaRow("Durasi", item.duration),
      metaRow("Jenis", item.style),
      metaRow("Titik kumpul", item.base),
    ].filter(Boolean);
    if (meta.length) html += '<div class="detail__meta">' + meta.join("") + "</div>";

    if (item.lead) html += "<p><em>" + esc(item.lead) + "</em></p>";

    (item.body || []).forEach(function (paragraph) {
      html += "<p>" + esc(paragraph) + "</p>";
    });

    if (item.highlights && item.highlights.length) {
      html += '<div class="detail__block"><h4>Yang bisa didapat</h4><ul class="detail__list">';
      item.highlights.forEach(function (point) {
        html += "<li>" + esc(point) + "</li>";
      });
      html += "</ul></div>";
    }

    if (item.itinerary && item.itinerary.length) {
      html += '<div class="detail__block"><h4>Alur perjalanan</h4><ul class="detail__list">';
      item.itinerary.forEach(function (step) {
        html += "<li>" + esc(step) + "</li>";
      });
      html += "</ul></div>";
    }

    if (item.includes && item.includes.length) {
      html += '<div class="detail__block"><h4>Sudah termasuk</h4><ul class="detail__list">';
      item.includes.forEach(function (line) {
        html += "<li>" + esc(line) + "</li>";
      });
      html += "</ul></div>";
    }

    // Products never received seller or price data, so the gap is shown as a gap.
    if (item.kind === "Produk UMKM") {
      html += '<div class="detail__block"><h4>Data penjual</h4><p class="note">';
      html += item.seller
        ? esc(item.seller)
        : "Nama UMKM belum ada di katalog ini. Hubungi pengelola untuk data penjual.";
      html += " ";
      html += item.price ? esc(item.price) : "Harga belum tersedia.";
      html += "</p></div>";
    }

    if (item.price) {
      html +=
        '<div class="detail__price"><div><strong>' +
        esc(item.price) +
        '</strong><br><span class="note">' +
        esc(item.priceNote || "harga demo") +
        '</span></div><p class="note" style="max-width:26ch">Harga contoh, bukan penawaran resmi. Konfirmasi tarif terbaru sebelum memesan.</p></div>';
    }

    if (item.kind === "Paket wisata" || item.kind === "Destinasi") {
      html +=
        '<div class="detail__actions"><button type="button" class="btn btn--primary" data-consult="' +
        esc(item.title) +
        '">Konsultasi soal ini</button></div>';
    }

    body.innerHTML = html;
    body.scrollTop = 0;
    detailDialog.showModal();
    initMedia(body);

    var close = $(".dialog__close", detailDialog);
    if (close) close.focus();
  }


  var consultDialog = null;

  function setSummary(text) {
    var box = $("#consult-summary");
    var pre = $("#consult-summary-text");
    if (!box || !pre) return;
    pre.textContent = text;
    box.hidden = false;
  }

  function buildSummary(fields) {
    var lines = ["Permintaan rencana perjalanan", ""];
    lines.push("Nama: " + fields.name);
    lines.push("Tanggal: " + formatDate(fields.date));
    lines.push("Jumlah: " + fields.people + " orang");
    if (state.lastSubject) lines.push("Topik: " + state.lastSubject);
    if (fields.note) lines.push("Catatan: " + fields.note);
    lines.push("");
    lines.push(
      "Catatan: rincian ini dibuat di halaman contoh dan belum terkirim ke pengelola mana pun."
    );
    return lines.join("\n");
  }

  function openConsult(subject) {
    if (!consultDialog) return;
    state.lastSubject = subject || "";

    var subjectLine = $("#consult-subject");
    if (subjectLine) {
      subjectLine.textContent = state.lastSubject
        ? "Topik: " + state.lastSubject
        : "Topik: pertanyaan umum";
    }

    var nameField = $("#c-name");
    var dateField = $("#c-date");
    var peopleField = $("#c-people");
    var noteField = $("#c-note");
    var form = $("#consult-form");
    var summary = $("#consult-summary");

    if (dateField) {
      dateField.min = todayISO();
      if (state.plan.date) dateField.value = state.plan.date;
    }
    if (peopleField && state.plan.people) peopleField.value = state.plan.people;
    if (noteField && state.lastSubject) {
      noteField.value = "Saya ingin informasi tentang " + state.lastSubject + ".";
    }
    if (form) form.hidden = false;
    if (summary) summary.hidden = true;

    consultDialog.showModal();
    if (nameField) nameField.focus();
  }

  function initConsult() {
    var form = $("#consult-form");
    if (!consultDialog || !form) return;

    var copyButton = $("#consult-copy");

    form.addEventListener("submit", function (event) {
      event.preventDefault();

      var name = $("#c-name");
      var date = $("#c-date");
      var people = $("#c-people");
      var note = $("#c-note");
      var ok = true;

      var markField = function (input, message) {
        var field = input.closest(".field");
        var error = field ? $(".field__error", field) : null;
        if (field) field.dataset.invalid = message ? "true" : "false";
        if (error) error.textContent = message || "";
        input.setAttribute("aria-invalid", message ? "true" : "false");
        if (message) ok = false;
      };

      markField(name, name.value.trim().length >= 2 ? "" : "Nama minimal 2 karakter.");
      markField(date, date.value ? "" : "Tanggal kunjungan perlu diisi.");
      var peopleCount = Number(people.value);
      markField(
        people,
        peopleCount >= 1 && peopleCount <= 20
          ? ""
          : "Jumlah peserta antara 1 sampai 20 orang."
      );

      if (!ok) {
        var firstInvalid = $('[aria-invalid="true"]', form);
        if (firstInvalid) firstInvalid.focus();
        return;
      }

      var text = buildSummary({
        name: name.value.trim(),
        date: date.value,
        people: peopleCount,
        note: note.value.trim(),
      });

      setSummary(text);
      form.hidden = true;

      var waLink = $("#consult-wa");
      var waNote = $("#consult-wa-note");
      if (waLink && waNote) {
        if (data.site.whatsapp) {
          waLink.href = "https://wa.me/" + data.site.whatsapp + "?text=" + encodeURIComponent(text);
          waLink.hidden = false;
          waNote.hidden = true;
        } else {
          // With no configured number the send control is not rendered at all,
          // rather than shipped as a button that cannot do anything.
          waLink.hidden = true;
          waNote.hidden = false;
        }
      }

      if (copyButton) copyButton.focus();
    });

    if (copyButton) {
      copyButton.addEventListener("click", function () {
        var pre = $("#consult-summary-text");
        if (!pre) return;
        var text = pre.textContent;
        var done = function () {
          copyButton.textContent = "Rincian tersalin";
          window.setTimeout(function () {
            copyButton.textContent = "Salin rincian";
          }, 2400);
        };

        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(text).then(done, function () {
            copyButton.textContent = "Salin gagal, pilih teks manual";
          });
        } else {
          copyButton.textContent = "Salin tidak didukung, pilih teks manual";
        }
      });
    }

    var editButton = $("#consult-edit");
    if (editButton) {
      editButton.addEventListener("click", function () {
        var summary = $("#consult-summary");
        if (summary) summary.hidden = true;
        form.hidden = false;
        var name = $("#c-name");
        if (name) name.focus();
      });
    }
  }


  function initDialogs() {
    detailDialog = $("#detail-dialog");
    consultDialog = $("#consult-dialog");

    $$("dialog").forEach(function (dialog) {
      var close = $(".dialog__close", dialog);
      if (close) {
        close.addEventListener("click", function () {
          dialog.close();
        });
      }
    });

    // Clicking the backdrop closes, which is what people try before hunting for
    // the close button.
    $$("dialog").forEach(function (dialog) {
      dialog.addEventListener("click", function (event) {
        if (event.target === dialog) dialog.close();
      });
    });

    doc.addEventListener("click", function (event) {
      var detailTrigger = event.target.closest("[data-detail]");
      if (detailTrigger) {
        event.preventDefault();
        openDetail(detailTrigger.dataset.detail);
        return;
      }

      var consultTrigger = event.target.closest("[data-consult]");
      if (consultTrigger) {
        event.preventDefault();
        // The trigger can live inside the detail dialog, and stacking two modals
        // would leave the first one open behind the second.
        if (detailDialog && detailDialog.open) detailDialog.close();
        openConsult(consultTrigger.dataset.consult);
        return;
      }

      var eventTrigger = event.target.closest("[data-consult-event]");
      if (eventTrigger) {
        event.preventDefault();
        if (detailDialog && detailDialog.open) detailDialog.close();
        openConsult(eventTrigger.dataset.consultEvent);
      }
    });
  }


  app.initDialogs = initDialogs;
  app.initConsult = initConsult;
})();
