/* Explore Lampung — content layer.
   Everything detail-shaped lives here so the HTML stays a readable page and the
   copy can be edited without touching markup.
   Rules for this file:
   - Facts about real places only. No invented numbers, ratings, or testimonials.
   - Anything incomplete is marked as a placeholder and the UI says so. */

window.EL_DATA = (function () {
  "use strict";

  // Contact details were never supplied, so they stay empty and the UI shows a
  // visible placeholder state instead of a phone number nobody answers.
  var SITE = {
    name: "Jelajah Lampung",
    tagline: "Temukan Pesona Lampung, Jelajahi Cerita di Setiap Perjalanan.",
    whatsapp: null, // fill with e.g. "6281234567890" once the operator supplies it
    email: null, // fill with e.g. "halo@explorelampung.id"
  };

  var DEST = window.EL_DESTINATIONS;
  if (!DEST) throw new Error("Explore Lampung destination data did not load.");

  // No operator-verified packages, prices, or itineraries have been supplied.
  var PKG = {};

  // No UMKM names or prices were supplied, so those fields stay null and the
  // interface prints a labelled placeholder rather than an invented brand.
  var PROD = {
    kopi: {
      kind: "Produk UMKM",
      title: "Kopi Lampung",
      category: "Hasil bumi",
      seller: null,
      price: null,
      body: [
        "Lampung termasuk daerah penghasil kopi, dengan perkebunan yang tersebar di wilayah barat provinsi. Robusta mendominasi, diolah warga menjadi bubuk dan biji sangrai.",
        "Di tingkat UMKM, kopi biasanya dijual dalam kemasan kecil untuk oleh-oleh. Tingkat sangrainya berbeda-beda antarprodusen.",
      ],
    },
    tapis: {
      kind: "Produk UMKM",
      title: "Kain Tapis",
      category: "Kerajinan tenun",
      seller: null,
      price: null,
      body: [
        "Tapis adalah kain tenun bersulam benang emas khas Lampung yang dipakai pada acara adat. Motifnya mencakup ragam hias seperti pucuk rebung dan bentuk geometris.",
        "Perajin menenun kain dasar terlebih dahulu, lalu menyulam motif dengan benang emas. Proses bertahap ini dapat memakan waktu berminggu-minggu.",
      ],
    },
    keripik: {
      kind: "Produk UMKM",
      title: "Keripik Pisang",
      category: "Makanan ringan",
      seller: null,
      price: null,
      body: [
        "Keripik pisang dibuat dari pisang yang diiris tipis lalu digoreng. Varian rasanya beragam, dari asin hingga manis berlapis gula.",
        "Produksinya banyak dilakukan dalam skala rumah tangga, dengan kemasan sederhana yang dijual di toko oleh-oleh dan pasar tradisional.",
      ],
    },
    "sulam-usus": {
      kind: "Produk UMKM",
      title: "Sulam Usus",
      category: "Kerajinan sulam",
      seller: null,
      price: null,
      body: [
        "Sulam usus adalah teknik sulam khas Lampung dengan motif yang meliuk dan berulang menyerupai bentuk usus. Hasilnya digunakan pada kain, selendang, dan perlengkapan adat.",
        "Perajin mengerjakan kerajinan ini dengan tangan, sehingga hasilnya dapat berbeda antara satu perajin dan lainnya.",
      ],
    },
    kerajinan: {
      kind: "Produk UMKM",
      title: "Kerajinan Tangan",
      category: "Kerajinan",
      seller: null,
      price: null,
      body: [
        "Selain menenun dan menyulam, perajin Lampung membuat anyaman dan barang kayu untuk keperluan rumah tangga maupun suvenir.",
        "Jenis kerajinannya beragam, tetapi katalog ini belum memuat produk tertentu. Informasi perajin perlu dilengkapi sebelum produk ditampilkan.",
      ],
    },
    "oleh-oleh": {
      kind: "Produk UMKM",
      title: "Oleh-oleh Khas Lampung",
      category: "Paket oleh-oleh",
      seller: null,
      price: null,
      body: [
        "Paket oleh-oleh dapat menggabungkan beberapa produk, seperti kopi, keripik, dan makanan olahan, dalam satu kemasan.",
        "Isi paket berbeda antarpenjual, jadi tanyakan komposisinya langsung kepada produsen.",
      ],
    },
  };

  // Articles carry no publication dates: none were supplied, and a made-up date
  // is worse than no date. The UI shows a redaksi note instead.
  var ART = {
    "art-sigeh": {
      kind: "Artikel budaya",
      title: "Tari Sigeh Pengunten, Salam Pembuka dari Lampung",
      lead: "Mengenal gerak, kostum, dan makna Tari Sigeh Pengunten sebagai tari penyambutan tamu kehormatan di Lampung.",
      body: [
        "Sigeh Pengunten adalah tari penyambutan dalam adat Lampung, dibawakan untuk menerima tamu yang dianggap terhormat. Namanya merujuk pada siger, mahkota yang menjadi lambang provinsi.",
        "Gerakan penari mengikuti pola ruang tertentu, maju untuk menyambut lalu mundur untuk memberi hormat. Kostumnya menggunakan kain tapis bersulam benang emas.",
        "Seiring waktu, tari ini juga dibawakan dalam acara sekolah dan festival, bukan hanya upacara adat. Karena itu jumlah penari dan durasinya bisa berbeda antara versi adat dan versi panggung.",
      ],
    },
    "art-tapis": {
      kind: "Artikel budaya",
      title: "Kain Tapis dan Benang Emas yang Menyimpan Waktu",
      lead: "Proses pembuatan kain tapis dapat berlangsung berminggu-minggu. Kain ini dihiasi motif seperti pucuk rebung dan bentuk geometris.",
      body: [
        "Tapis dibuat dari kain tenun yang kemudian disulam dengan benang emas. Ragam hias seperti pucuk rebung dan bentuk geometris memiliki nama dan susunan yang diwariskan dari satu perajin kepada perajin lainnya.",
        "Prosesnya panjang. Kain dasar ditenun lebih dulu, lalu sulaman dikerjakan bertahap mengikuti pola. Pada kain dengan motif rapat, satu lembar bisa memakan waktu berminggu-minggu.",
        "Dalam adat Lampung, tapis dipakai pada upacara penting dan menandai status pemakainya. Sekarang tapis juga dibuat dalam ukuran kecil dan bentuk suvenir, meski kualitas sulamannya berbeda dengan kain adat.",
      ],
    },
    "art-kuliner": {
      kind: "Artikel budaya",
      title: "Dari Kopi Sampai Keripik, Rasa yang Dibawa Pulang",
      lead: "Kopi dan keripik pisang menjadi pilihan oleh-oleh dari Lampung, dengan cara pengolahan dan rasa yang berbeda.",
      body: [
        "Kopi dan keripik pisang termasuk produk yang dijadikan oleh-oleh dari Lampung. Keduanya dapat dikemas untuk dibawa pulang dan diproduksi dalam skala rumah tangga.",
        "Kopi dari wilayah barat provinsi diolah warga menjadi bubuk dan biji sangrai. Tingkat sangrai berbeda antarprodusen, sehingga rasa tiap kemasan bisa berbeda meski bahannya sejenis.",
        "Keripik pisang dibuat dari pisang yang diiris tipis lalu digoreng. Rasanya beragam, dari asin hingga manis berlapis gula. Banyak keluarga memproduksinya dan menjualnya di pasar tradisional.",
      ],
    },
    "art-tradisi": {
      kind: "Artikel budaya",
      title: "Dua Kelompok Adat, Satu Provinsi",
      lead: "Saibatin dan Pepadun merupakan dua kelompok masyarakat adat Lampung dengan tradisi dan susunan kepemimpinan yang berbeda.",
      body: [
        "Masyarakat adat Lampung secara umum dibedakan menjadi dua kelompok besar: Saibatin yang berkembang di wilayah pesisir, dan Pepadun yang berkembang di wilayah pedalaman.",
        "Perbedaannya tampak pada susunan kepemimpinan dan upacara. Pada kelompok Pepadun, gelar adat diperoleh melalui upacara tertentu, sedangkan pada Saibatin gelar mengikuti garis keturunan.",
        "Keduanya memengaruhi bentuk tari, kain, dan cara penyambutan tamu. Perbedaan ini membantu menjelaskan mengapa upacara adat di berbagai daerah Lampung memiliki ciri masing-masing.",
      ],
    },
    "art-krakatau": {
      kind: "Artikel budaya",
      title: "1883: Letusan yang Mengubah Peta Selat Sunda",
      lead: "Krakatau, tsunami yang menyertainya, dan gunung baru yang tumbuh dari kawah yang tersisa.",
      body: [
        "Letusan Krakatau pada 1883 termasuk letusan paling besar dalam catatan sejarah modern. Suaranya terdengar sampai jauh, dan abunya terangkat ke atmosfer sehingga memengaruhi cuaca di banyak tempat.",
        "Letusan itu juga memicu tsunami yang menghantam pesisir Selat Sunda, termasuk wilayah yang sekarang menjadi Lampung Selatan dan Banten.",
        "Dari kawah yang tersisa, gunung baru tumbuh dan diberi nama Anak Krakatau. Sampai sekarang aktivitasnya masih berlangsung, dan status kunjungan ke kawasan ini mengikuti perkembangan gunung tersebut.",
      ],
    },
  };

  // Event dates are NOT invented. Each entry names a recurring Lampung event and
  // states plainly that the schedule is unconfirmed, so the reader knows to check
  // with the organiser instead of trusting this page.
  var EVENTS = [
    {
      title: "Festival Krakatau",
      place: "Bandar Lampung",
      when: "Jadwal tahunan",
      status: "Tanggal belum terverifikasi",
    },
    {
      title: "Sekura Cakak Buah",
      place: "Pesisir Barat",
      when: "Mengikuti kalender Idul Fitri",
      status: "Tanggal belum terverifikasi",
    },
    {
      title: "Lampung Fair",
      place: "Bandar Lampung",
      when: "Pameran tahunan",
      status: "Tanggal belum terverifikasi",
    },
    {
      title: "Pasar budaya dan UMKM daerah",
      place: "Berbagai kabupaten",
      when: "Tidak berjadwal tetap",
      status: "Hubungi penyelenggara",
    },
  ];

  // Photo sources. Each file is a Wikimedia Commons upload with its own licence
  // stated on its description page, so the credits link there instead of naming
  // a licence assumed on the author's behalf.
  var CREDITS = [
    { subject: "Pulau Pahawang", file: "Pahawang Island, Indonesia.jpg" },
    { subject: "Pulau Pahawang, snorkeling", file: "Pahawang lampung.jpg" },
    { subject: "Pulau Pahawang, perahu", file: "Kapal menuju pahawang.jpg" },
    { subject: "Taman Nasional Way Kambas", file: "TN Way Kambas.jpg" },
    { subject: "Way Kambas, senja", file: "Senjakala Way Kambas.jpg" },
    { subject: "Badak sumatera, Way Kambas", file: "Sumatran Rhinoceros Way Kambas 2008.jpg" },
    { subject: "Teluk Kiluan", file: "Landscape of coconut island in Kiluan Bay.jpg" },
    { subject: "Teluk Kiluan, perahu", file: "Teluk kiluan lampung.jpg" },
    { subject: "Menara Siger", file: "Menara Siger.jpg" },
    { subject: "Anak Krakatau", file: "Anak krakatau sebelum tsunami.jpg" },
    { subject: "Pantai Gigi Hiu", file: "Gigi hiu (1).jpg" },
    { subject: "Pesisir Barat, matahari terbenam", file: "2. Sunset Pesisir Barat, Lampung 2016.jpg" },
    {
      subject: "Tari Sigeh Pengunten",
      file: "WikiNgigel \u2013 Tari Sigeh Pengunten \u2013 Tulang Bawang Barat (12 July 2026) \u2013 19.jpg",
    },
    { subject: "Kain tapis", file: "Black and red tapis.png" },
    { subject: "Tapis koleksi museum", file: "Woman's Ceremonial Skirt (Tapis) MET DP145517.jpg" },
    { subject: "Keripik pisang", file: "Keripik Pisang, Marning, Keripik Singkong.jpg" },
    { subject: "Kopi Lampung", file: "Kopi luwak pekonan - panoramio.jpg" },
  ];

  var DETAIL = Object.assign({}, DEST, PKG, PROD, ART);

  return {
    site: SITE,
    dest: DEST,
    pkg: PKG,
    prod: PROD,
    art: ART,
    events: EVENTS,
    credits: CREDITS,
    detail: function (id) {
      return Object.prototype.hasOwnProperty.call(DETAIL, id) ? DETAIL[id] : null;
    },
    creditPage: function (file) {
      return "https://commons.wikimedia.org/wiki/File:" + encodeURIComponent(file.replace(/ /g, "_"));
    },
  };
})();