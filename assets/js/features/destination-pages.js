(function () {
  "use strict";

  var app = window.EL_APP;
  if (!app) throw new Error("Explore Lampung core did not load.");

  var main = app.$("main[data-destination]");
  if (!main) return;

  var destination = app.data.dest[main.dataset.destination];
  var content = app.$("#destination-content");
  if (!destination || !content) {
    throw new Error("Destination page data is missing.");
  }

  function paragraphs(items) {
    return items
      .map(function (item) {
        return "<p>" + app.esc(item) + "</p>";
      })
      .join("");
  }

  function list(items, className) {
    return (
      '<ul class="' +
      className +
      '">' +
      items
        .map(function (item) {
          return "<li>" + app.esc(item) + "</li>";
        })
        .join("") +
      "</ul>"
    );
  }

  function cardList(items, className) {
    return (
      '<ul class="' +
      className +
      '">' +
      items
        .map(function (item) {
          return (
            "<li><h3>" +
            app.esc(item.title) +
            "</h3><p>" +
            app.esc(item.text) +
            "</p></li>"
          );
        })
        .join("") +
      "</ul>"
    );
  }

  function gallery(images) {
    if (!images.length) {
      return [
        '<p class="detail-note">',
        "Foto tambahan yang sesuai belum tersedia. Foto utama di bagian atas menunjukkan destinasi ini.",
        "</p>",
      ].join("");
    }

    return (
      '<div class="detail-gallery">' +
      images
        .map(function (image) {
          return (
            '<figure class="detail-gallery__item">' +
            '<div class="media" data-state="loading">' +
            '<img src="../' +
            app.esc(image.src) +
            '" width="' +
            app.esc(image.width) +
            '" height="' +
            app.esc(image.height) +
            '" alt="' +
            app.esc(image.alt) +
            '" loading="lazy" decoding="async" />' +
            '<p class="media__fallback">Foto gagal dimuat.</p>' +
            "</div>" +
            "<figcaption>" +
            app.esc(image.caption) +
            "</figcaption></figure>"
          );
        })
        .join("") +
      "</div>"
    );
  }

  function sources(items) {
    return [
      '<ul class="detail-sources">',
      items
        .map(function (source) {
          return [
            '<li><a href="',
            app.esc(source.url),
            '" target="_blank" rel="noopener noreferrer">',
            app.esc(source.label),
            "</a><p>",
            app.esc(source.note),
            "</p></li>",
          ].join("");
        })
        .join(""),
      "</ul>",
    ].join("");
  }

  var mapQuery = encodeURIComponent(destination.mapQuery);
  var mapUrl = "https://www.google.com/maps/search/?api=1&query=" + mapQuery;
  var tourismUrl = "https://disparekraf.lampungprov.go.id/post/pariwisata";

  content.innerHTML = [
    '<section class="detail-section detail-intro" aria-labelledby="detail-intro-title">',
    '<div class="detail-section__heading">',
    '<p class="section__kicker">Mengenal destinasi</p>',
    '<h2 id="detail-intro-title">Cerita dan karakter tempat</h2>',
    "</div>",
    '<div class="detail-intro__body">',
    paragraphs(destination.body),
    '<div class="detail-highlight">',
    "<h3>Daya tarik utama</h3>",
    list(destination.highlights, "detail-highlight__list"),
    "</div>",
    "</div>",
    "</section>",
    '<section class="detail-section" aria-labelledby="detail-attractions-title">',
    '<div class="detail-section__heading">',
    '<p class="section__kicker">Yang membuatnya istimewa</p>',
    '<h2 id="detail-attractions-title">Daya tarik wisata</h2>',
    "</div>",
    cardList(destination.attractions, "detail-attractions"),
    '<h3 class="detail-subheading">Foto destinasi</h3>',
    gallery(destination.gallery),
    "</section>",
    '<section class="detail-section detail-activities" aria-labelledby="detail-activities-title">',
    '<div class="detail-section__heading">',
    '<p class="section__kicker">Rencana kegiatan</p>',
    '<h2 id="detail-activities-title">Aktivitas yang bisa dilakukan</h2>',
    "</div>",
    cardList(destination.activities, "detail-activities__list"),
    "</section>",
    '<section class="detail-section detail-benefits" aria-labelledby="detail-benefits-title">',
    '<div class="detail-section__heading">',
    '<p class="section__kicker">Pengalaman perjalanan</p>',
    '<h2 id="detail-benefits-title">Apa yang Akan Kamu Dapatkan dari Perjalanan Ini?</h2>',
    "</div>",
    list(destination.benefits, "detail-benefits__list"),
    "</section>",
    '<section class="detail-section detail-travel" aria-labelledby="detail-travel-title">',
    '<div class="detail-section__heading">',
    '<p class="section__kicker">Sebelum berangkat</p>',
    '<h2 id="detail-travel-title">Informasi perjalanan</h2>',
    "</div>",
    '<div class="detail-travel__grid">',
    "<div>",
    '<dl class="detail-facts">',
    "<div><dt>Lokasi</dt><dd>",
    app.esc(destination.location),
    "</dd></div>",
    "<div><dt>Rute</dt><dd>",
    app.esc(destination.travel.route),
    "</dd></div>",
    "<div><dt>Transportasi</dt><dd>",
    app.esc(destination.travel.transport),
    "</dd></div>",
    "<div><dt>Fasilitas</dt><dd>",
    app.esc(destination.travel.facilities),
    "</dd></div>",
    "<div><dt>Akses dan kunjungan</dt><dd>",
    app.esc(destination.travel.access),
    "</dd></div>",
    "</dl>",
    '<h3 class="detail-subheading">Tips sebelum berangkat</h3>',
    list(destination.travel.tips, "detail-tips"),
    "</div>",
    '<div class="detail-map">',
    "<h3>Peta orientasi</h3>",
    '<iframe title="Peta interaktif ',
    app.esc(destination.title),
    '" src="https://maps.google.com/maps?q=',
    mapQuery,
    '&amp;output=embed" width="640" height="420" loading="lazy" referrerpolicy="no-referrer-when-downgrade" allowfullscreen></iframe>',
    '<a href="',
    app.esc(mapUrl),
    '" target="_blank" rel="noopener noreferrer">Buka lokasi di Google Maps</a>',
    '<p class="detail-note">Peta hanya membantu orientasi lokasi. Peta bukan konfirmasi rute, kondisi jalan, atau izin kunjungan.</p>',
    "</div>",
    "</div>",
    "</section>",
    '<section class="detail-section detail-local" aria-labelledby="detail-local-title">',
    '<div class="detail-section__heading">',
    '<p class="section__kicker">Nilai bagi sekitar</p>',
    '<h2 id="detail-local-title">Dukung usaha masyarakat setempat</h2>',
    "</div>",
    '<div class="detail-local__grid">',
    "<p>Jika layanan tersedia, tanyakan langsung kepada penyedia lokal dan pastikan ketentuannya sebelum menggunakan jasa.</p>",
    list(destination.localSupport, "detail-local__list"),
    "</div>",
    "</section>",
    '<section class="detail-section detail-package" aria-labelledby="detail-package-title">',
    "<div>",
    '<p class="section__kicker">Paket wisata</p>',
    '<h2 id="detail-package-title">Rekomendasi perjalanan</h2>',
    "</div>",
    "<p>Paket untuk destinasi ini belum tersedia dengan operator, rute, durasi, dan harga yang terverifikasi.</p>",
    '<a class="btn" href="../index.html#paket">Lihat status paket wisata</a>',
    "</section>",
    '<section class="detail-section detail-sources-section" aria-labelledby="detail-sources-title">',
    '<div class="detail-section__heading">',
    '<p class="section__kicker">Rujukan</p>',
    '<h2 id="detail-sources-title">Sumber informasi</h2>',
    "</div>",
    "<p class=\"detail-note\">Informasi yang belum tercantum pada sumber tidak kami isi dengan perkiraan.</p>",
    sources(destination.sources),
    '<p class="detail-updated">Sumber diperiksa 27 November 2026. Akses dan layanan tetap perlu dikonfirmasi kembali.</p>',
    "</section>",
    '<section class="detail-cta" aria-labelledby="detail-cta-title">',
    "<div>",
    '<p class="section__kicker">Lanjutkan rencana</p>',
    '<h2 id="detail-cta-title">Periksa informasi sebelum berangkat</h2>',
    "<p>Kontak langsung pengelola destinasi belum tersedia di situs ini. Gunakan portal resmi untuk mencari informasi lanjutan.</p>",
    "</div>",
    '<div class="detail-cta__actions">',
    '<a class="btn btn--primary" href="',
    tourismUrl,
    '" target="_blank" rel="noopener noreferrer">Portal pariwisata resmi</a>',
    '<a class="btn btn--onDark" href="../index.html#paket">Lihat paket wisata</a>',
    '<a class="btn btn--onDark" href="../index.html#destinasi">Lihat destinasi lain</a>',
    "</div>",
    "</section>",
  ].join("");
})();
