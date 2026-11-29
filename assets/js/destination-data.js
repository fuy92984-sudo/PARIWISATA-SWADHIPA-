window.EL_DESTINATIONS = (function () {
  "use strict";

  var tourismPortal = "https://disparekraf.lampungprov.go.id/post/pariwisata";

  return {
    pahawang: {
      kind: "Destinasi",
      title: "Pulau Pahawang",
      location: "Kabupaten Pesawaran",
      category: "Wisata Bahari dan Snorkeling",
      intro:
        "Pulau Pahawang merupakan tujuan wisata bahari di Kabupaten Pesawaran. Air laut, terumbu karang, ikan tropis, dan pulau-pulau kecil menjadi bagian dari pengalaman pesisirnya.",
      body: [
        "Pahawang mempertemukan panorama laut tropis dengan kehidupan bawah laut yang menarik untuk diamati. Pengalaman snorkeling dan jelajah antarpulau bergantung pada kondisi laut serta arahan pemandu setempat.",
        "Terumbu karang dan mangrove perlu dijaga selama kunjungan. Jangan menyentuh atau menginjak karang, dan ikuti aturan pengelola untuk setiap kegiatan konservasi.",
      ],
      highlights: [
        "Terumbu karang dan ikan tropis",
        "Pulau-pulau kecil",
        "Panorama pantai dan laut",
      ],
      interests: [
        "Wisata Bahari",
        "Wisata Alam",
        "Wisata Keluarga",
        "Wisata Petualangan",
        "Wisata Fotografi",
      ],
      attractions: [
        {
          title: "Ekosistem bawah laut",
          text: "Terumbu karang dan ikan tropis dapat diamati dari area snorkeling yang diizinkan. Kondisi air dan jarak pandang berubah mengikuti cuaca.",
        },
        {
          title: "Pulau kecil dan garis pantai",
          text: "Perjalanan antarpulau memberi sudut pandang berbeda terhadap pesisir Pesawaran.",
        },
        {
          title: "Mangrove",
          text: "Kegiatan edukasi atau konservasi mangrove hanya dapat diikuti jika program lokal tersedia dan dibuka.",
        },
      ],
      activities: [
        { title: "Snorkeling", text: "Gunakan pelampung bila diperlukan dan ikuti arahan pemandu." },
        { title: "Jelajah antarpulau", text: "Tanyakan kondisi laut dan titik singgah kepada operator setempat." },
        { title: "Fotografi bawah laut", text: "Amati kehidupan laut tanpa menyentuh karang atau satwa." },
        { title: "Edukasi pesisir", text: "Tanyakan apakah program konservasi mangrove tersedia saat kunjungan." },
      ],
      benefits: [
        "Mengenal keanekaragaman ekosistem laut.",
        "Mendapat pengalaman mengamati alam bawah laut.",
        "Belajar menjaga terumbu karang dan lingkungan pesisir.",
        "Menggunakan jasa lokal dapat mendukung pemandu, perahu, penginapan, dan kuliner setempat.",
      ],
      travel: {
        route:
          "Rute terperinci dan kondisi jalan menuju titik penyeberangan belum tersedia dari sumber yang ditinjau. Periksa peta dan konfirmasi titik keberangkatan sebelum berangkat.",
        transport: "Pilihan transportasi dan jadwal penyeberangan belum terverifikasi.",
        facilities: "Fasilitas dan ketersediaan layanan belum terverifikasi.",
        access: "Kondisi akses, cuaca, dan kegiatan yang tersedia perlu dikonfirmasi kepada operator setempat.",
        tips: [
          "Periksa prakiraan cuaca dan kondisi laut sebelum berangkat.",
          "Bawa pelindung matahari, air minum, dan kantong untuk membawa kembali sampah.",
          "Jangan menginjak atau mengambil karang.",
        ],
      },
      localSupport: [
        "Pemandu dan penyedia perahu setempat",
        "Penginapan dan homestay yang sudah dikonfirmasi",
        "Kuliner dari usaha lokal",
      ],
      gallery: [
        {
          src: "assets/img/penginapan-pesisir-drive.jpg",
          width: 736,
          height: 920,
          alt: "Penginapan panggung di atas perairan Pulau Pahawang",
          caption: "Penginapan panggung di kawasan Pulau Pahawang.",
        },
      ],
      mapQuery: "Pulau Pahawang, Pesawaran, Lampung",
      sources: [
        {
          label: "Portal Dinas Pariwisata dan Ekonomi Kreatif Provinsi Lampung",
          url: tourismPortal,
          note: "Detail akses khusus Pulau Pahawang belum tersedia pada halaman yang ditinjau. Pengenalan destinasi mengikuti ringkasan pada brief proyek.",
        },
      ],
    },
    "way-kambas": {
      kind: "Destinasi",
      title: "Taman Nasional Way Kambas",
      location: "Kabupaten Lampung Timur",
      category: "Ekowisata dan Edukasi Konservasi",
      intro:
        "Taman Nasional Way Kambas merupakan kawasan pelestarian alam di Lampung Timur. Kawasan ini dikenal sebagai habitat satwa liar Sumatra, termasuk gajah Sumatra, serta memiliki peran dalam menjaga ekosistem hutan.",
      body: [
        "Hutan dataran rendah dan keanekaragaman hayati menjadi bagian penting dari kawasan Way Kambas. Kunjungan yang bertanggung jawab memberi ruang untuk belajar tentang habitat dan konservasi.",
        "Satwa liar tidak selalu dapat terlihat. Kegiatan, kuota, akses ke Pusat Konservasi Gajah, serta aturan kunjungan harus dikonfirmasi kepada Balai Taman Nasional Way Kambas sebelum merencanakan perjalanan.",
      ],
      highlights: [
        "Ekosistem hutan dataran rendah",
        "Keanekaragaman satwa liar",
        "Pengamatan burung dan edukasi konservasi",
      ],
      interests: [
        "Wisata Alam",
        "Wisata Konservasi",
        "Wisata Petualangan",
        "Wisata Fotografi",
      ],
      attractions: [
        {
          title: "Habitat hutan",
          text: "Kawasan hutan menjadi ruang hidup berbagai satwa dan tumbuhan. Pengunjung perlu mengikuti jalur dan batas yang ditetapkan pengelola.",
        },
        {
          title: "Pengamatan satwa",
          text: "Pengamatan dilakukan dari area yang diizinkan bersama panduan resmi. Tidak ada jaminan melihat satwa tertentu.",
        },
        {
          title: "Edukasi konservasi",
          text: "Kegiatan edukasi dan akses ke fasilitas konservasi mengikuti status kunjungan serta keputusan pengelola.",
        },
      ],
      activities: [
        { title: "Pengamatan burung", text: "Tanyakan jalur, waktu, dan izin pengamatan kepada pengelola." },
        { title: "Jelajah alam", text: "Trekking, susur sungai, atau jeep hanya dilakukan bila tersedia dan diizinkan." },
        { title: "Pengamatan satwa liar", text: "Ikuti panduan resmi, jaga jarak, dan jangan memberi makan atau memanggil satwa." },
      ],
      benefits: [
        "Mengenal keanekaragaman hayati Sumatra.",
        "Memahami peran habitat dan konservasi satwa.",
        "Mendapat pengalaman belajar di kawasan alam.",
        "Menggunakan layanan yang diizinkan dapat mendukung usaha warga sekitar.",
      ],
      travel: {
        route:
          "Rute dan kondisi akses terkini perlu dikonfirmasi kepada Balai Taman Nasional Way Kambas.",
        transport: "Pilihan transportasi belum diverifikasi.",
        facilities: "Fasilitas kunjungan dan Pusat Konservasi Gajah tidak diasumsikan terbuka untuk umum. Tanyakan langsung kepada pengelola.",
        access:
          "Kunjungan dapat dibatasi oleh izin, kuota, kondisi kawasan, dan aturan konservasi. Ikuti pengumuman resmi sebelum berangkat.",
        tips: [
          "Pastikan izin dan kegiatan yang tersedia sebelum membuat rencana.",
          "Jangan menyentuh, memberi makan, atau mengejar satwa.",
          "Gunakan pemandu yang diakui pengelola dan ikuti arahan di lapangan.",
        ],
      },
      localSupport: [
        "Pemandu atau operator yang diizinkan pengelola",
        "Penginapan dan kuliner masyarakat sekitar",
        "Transportasi lokal yang telah dikonfirmasi",
      ],
      gallery: [
        {
          src: "assets/img/gajah-tanda-bintang-drive.jpg",
          width: 736,
          height: 736,
          alt: "Gajah melintas di padang rumput Taman Nasional Way Kambas",
          caption: "Gajah di padang rumput kawasan Way Kambas.",
        },
      ],
      mapQuery: "Taman Nasional Way Kambas, Lampung Timur",
      sources: [
        {
          label: "Direktorat Jenderal Konservasi Sumber Daya Alam dan Ekosistem",
          url: "https://ksdae.kehutanan.go.id/",
          note: "Rujukan otoritas konservasi. Status kunjungan, kuota, kegiatan, dan akses fasilitas harus dikonfirmasi kepada Balai Taman Nasional Way Kambas.",
        },
      ],
    },
    kiluan: {
      kind: "Destinasi",
      title: "Teluk Kiluan",
      location: "Kabupaten Tanggamus",
      category: "Wisata Bahari dan Pengamatan Satwa",
      intro:
        "Teluk Kiluan dikenal dengan panorama laut, perbukitan hijau, dan kesempatan mengamati lumba-lumba liar di habitat alaminya. Penampakan satwa tidak dapat dijanjikan.",
      body: [
        "Laut, perbukitan pesisir, dan Laguna Gayau memberi Teluk Kiluan karakter alam yang beragam. Aktivitas perahu, snorkeling, dan kunjungan ke laguna bergantung pada kondisi laut serta izin setempat.",
        "Pengamatan satwa harus menjaga jarak dan mengikuti arahan pemandu. Jangan mengejar, menyentuh, memberi makan, atau mengganggu lumba-lumba.",
      ],
      highlights: [
        "Lumba-lumba liar di habitat alami",
        "Panorama teluk dan perbukitan",
        "Laguna Gayau",
      ],
      interests: [
        "Wisata Bahari",
        "Wisata Alam",
        "Wisata Petualangan",
        "Wisata Fotografi",
      ],
      attractions: [
        {
          title: "Pengamatan lumba-lumba",
          text: "Lumba-lumba hidup bebas di laut. Kehadiran mereka tidak dapat dipastikan pada setiap perjalanan.",
        },
        {
          title: "Panorama teluk",
          text: "Lanskap perbukitan dan laut dapat dinikmati dari titik yang aman dan diizinkan.",
        },
        {
          title: "Laguna Gayau",
          text: "Kondisi akses ke laguna dan keselamatan berenang perlu diperiksa sebelum kunjungan.",
        },
      ],
      activities: [
        { title: "Pengamatan lumba-lumba", text: "Pilih operator yang menjaga jarak dan tidak mengejar kawanan." },
        { title: "Snorkeling", text: "Lakukan hanya saat kondisi laut aman dan dengan arahan setempat." },
        { title: "Fotografi alam", text: "Gunakan lensa dari jarak aman dan jangan memancing respons satwa." },
        { title: "Menjelajahi pesisir", text: "Periksa akses dan kondisi Laguna Gayau sebelum berangkat." },
      ],
      benefits: [
        "Mengamati satwa laut tanpa mengganggu habitatnya.",
        "Belajar tentang ekosistem pesisir.",
        "Menikmati rekreasi alam dan fotografi.",
        "Memilih jasa lokal dapat mendukung pemandu, perahu, penginapan, dan kuliner.",
      ],
      travel: {
        route:
          "Rute rinci dan kondisi jalan menuju Teluk Kiluan belum terverifikasi pada sumber yang ditinjau. Periksa peta dan kondisi perjalanan sebelum berangkat.",
        transport: "Jadwal perahu dan transportasi lokal belum terverifikasi.",
        facilities: "Fasilitas dan ketersediaan penginapan belum terverifikasi.",
        access:
          "Perjalanan laut bergantung pada cuaca dan keputusan operator. Jangan berangkat jika kondisi dinilai tidak aman.",
        tips: [
          "Jangan mengejar, menyentuh, memberi makan, atau mengganggu lumba-lumba.",
          "Gunakan operator yang memberi pengarahan keselamatan dan menjaga jarak dari satwa.",
          "Periksa kondisi laut sebelum kegiatan perahu atau snorkeling.",
        ],
      },
      localSupport: [
        "Pemandu dan operator perahu setempat",
        "Penginapan yang dikonfirmasi langsung",
        "Kuliner dari usaha masyarakat sekitar",
      ],
      gallery: [
        {
          src: "assets/img/teluk-kiluan-drive.jpg",
          width: 736,
          height: 493,
          alt: "Perahu wisata di pantai berpasir putih Teluk Kiluan",
          caption: "Perahu wisata di kawasan Teluk Kiluan.",
        },
      ],
      mapQuery: "Teluk Kiluan, Tanggamus, Lampung",
      sources: [
        {
          label: "Dinas Pariwisata dan Ekonomi Kreatif Provinsi Lampung, Teluk Kiluan",
          url: "https://disparekraf.lampungprov.go.id/detail-post/teluk-kiluan",
          note: "Artikel pengenalan destinasi. Jadwal, layanan, dan kondisi akses tidak dianggap sebagai informasi terkini.",
        },
      ],
    },
    siger: {
      kind: "Destinasi",
      title: "Menara Siger",
      location: "Bakauheni, Kabupaten Lampung Selatan",
      category: "Wisata Ikonik dan Budaya",
      intro:
        "Menara Siger merupakan salah satu ikon Provinsi Lampung. Bentuknya terinspirasi dari siger, mahkota tradisional yang lekat dengan identitas budaya masyarakat Lampung.",
      body: [
        "Arsitektur Menara Siger memperkenalkan simbol budaya Lampung kepada pengunjung. Lokasinya berada di kawasan Bakauheni, dekat jalur kedatangan melalui Pelabuhan Bakauheni.",
        "Pengunjung dapat mengenal bentuk dan makna simbol siger serta menikmati panorama sekitar dari area yang dibuka pengelola. Jam buka, fasilitas, dan akses terkini perlu dikonfirmasi.",
      ],
      highlights: [
        "Arsitektur terinspirasi siger",
        "Simbol budaya Lampung",
        "Panorama laut di sekitar Bakauheni",
      ],
      interests: ["Wisata Budaya", "Wisata Keluarga", "Wisata Fotografi"],
      attractions: [
        {
          title: "Arsitektur khas",
          text: "Bentuk bangunan mengambil inspirasi dari siger, mahkota tradisional Lampung.",
        },
        {
          title: "Identitas budaya",
          text: "Menara ini memperkenalkan simbol budaya yang digunakan masyarakat Lampung.",
        },
        {
          title: "Panorama sekitar",
          text: "Pemandangan laut dapat dinikmati dari titik yang dibuka dan aman bagi pengunjung.",
        },
      ],
      activities: [
        { title: "Fotografi arsitektur", text: "Perhatikan batas area dan aturan pengelola saat mengambil gambar." },
        { title: "Mengenal simbol siger", text: "Amati bentuk bangunan sebagai pengenalan terhadap identitas budaya Lampung." },
        { title: "Menikmati panorama", text: "Gunakan area yang diizinkan dan tetap berhati-hati di tepi pandang." },
      ],
      benefits: [
        "Mengenal identitas budaya Lampung.",
        "Menambah wawasan mengenai simbol dan tradisi daerah.",
        "Mendapat pengalaman wisata budaya dan fotografi.",
        "Mengenal salah satu titik awal perjalanan bagi pengunjung yang tiba melalui Bakauheni.",
      ],
      travel: {
        route:
          "Alamat umum tercantum pada sumber Dinas Pariwisata. Rute terkini dan kondisi lalu lintas perlu diperiksa sebelum berangkat.",
        transport: "Informasi transportasi lokal belum terverifikasi.",
        facilities: "Fasilitas dan jam layanan belum diverifikasi.",
        access: "Periksa status pembukaan dan aturan kunjungan kepada pengelola.",
        tips: [
          "Konfirmasi akses dan jam layanan sebelum berangkat.",
          "Hormati aturan area dan pengunjung lain saat mengambil foto.",
          "Jaga kebersihan kawasan.",
        ],
      },
      localSupport: [
        "Kuliner dan layanan lokal yang tersedia di sekitar Bakauheni",
        "Produk usaha setempat yang penjualnya dapat dikonfirmasi langsung",
      ],
      gallery: [],
      mapQuery: "Menara Siger, Bakauheni, Lampung Selatan",
      sources: [
        {
          label: "Dinas Pariwisata dan Ekonomi Kreatif Provinsi Lampung, Menara Siger",
          url: "https://disparekraf.lampungprov.go.id/detail-post/menara-siger",
          note: "Artikel pengenalan dan lokasi. Jam buka, harga, dan fasilitas tidak disalin karena dapat berubah.",
        },
      ],
    },
    "gigi-hiu": {
      kind: "Destinasi",
      title: "Pantai Gigi Hiu",
      location: "Kelumbayan, Kabupaten Tanggamus",
      category: "Wisata Alam dan Fotografi",
      intro:
        "Pantai Gigi Hiu menawarkan lanskap pesisir dengan formasi batuan karang yang menjulang dan menyerupai deretan gigi hiu. Bentuk pantainya berbeda dari pantai berpasir.",
      body: [
        "Formasi karang menjadi daya tarik utama bagi pengunjung yang menyukai fotografi lanskap dan bentang alam pesisir. Nikmati pemandangan dari area aman tanpa memanjat atau berdiri di batu yang licin.",
        "Karakter batuan dan ombak memerlukan kehati-hatian. Periksa cuaca, kondisi gelombang, dan arahan pengelola; jangan berenang atau mendekati tepi saat kondisi tidak aman.",
      ],
      highlights: [
        "Formasi batuan karang alami",
        "Lanskap pesisir yang khas",
        "Pemandangan untuk fotografi alam",
      ],
      interests: ["Wisata Alam", "Wisata Petualangan", "Wisata Fotografi"],
      attractions: [
        {
          title: "Formasi karang",
          text: "Batuan menjulang membentuk lanskap unik di tepi pesisir.",
        },
        {
          title: "Pemandangan pesisir",
          text: "Perubahan cahaya memberi komposisi berbeda untuk fotografi, selama pengunjung tetap di area aman.",
        },
        {
          title: "Bentang alam",
          text: "Pantai ini memperlihatkan sisi pesisir yang berbeda dari hamparan pasir biasa.",
        },
      ],
      activities: [
        { title: "Fotografi lanskap", text: "Pilih titik yang stabil dan jauh dari tepian serta ombak." },
        { title: "Menikmati panorama", text: "Ikuti petunjuk pengelola dan hindari batu yang licin." },
        { title: "Eksplorasi pesisir", text: "Lakukan dari area yang dinyatakan aman; jangan memanjat formasi karang." },
      ],
      benefits: [
        "Mengenal bentang alam pesisir yang unik.",
        "Mengembangkan minat fotografi alam.",
        "Mendapat pengalaman eksplorasi alam dengan perhatian pada keselamatan.",
        "Menggunakan jasa lokal dapat mendukung masyarakat di sekitar destinasi.",
      ],
      travel: {
        route:
          "Rute dan kondisi jalan terkini belum diverifikasi. Konfirmasi kepada pengelola atau pemerintah setempat sebelum berangkat.",
        transport: "Pilihan transportasi belum terverifikasi.",
        facilities: "Fasilitas belum terverifikasi.",
        access: "Kondisi batuan, ombak, cuaca, dan akses dapat berubah. Utamakan informasi keselamatan dari pengelola.",
        tips: [
          "Gunakan alas kaki yang sesuai dan hindari batu licin.",
          "Jangan mendekati tepi, memanjat karang, atau berenang saat ombak tidak aman.",
          "Jangan berkunjung saat cuaca memburuk; ikuti arahan petugas setempat.",
        ],
      },
      localSupport: [
        "Pemandu atau layanan lokal yang sudah dikonfirmasi",
        "Kuliner dan produk masyarakat setempat",
      ],
      gallery: [
        {
          src: "assets/img/perairan-lampung-drive.jpg",
          width: 736,
          height: 920,
          alt: "Formasi batu karang dan ombak di Pantai Gigi Hiu",
          caption: "Formasi batu karang di pesisir Pantai Gigi Hiu.",
        },
      ],
      mapQuery: "Pantai Gigi Hiu, Kelumbayan, Tanggamus",
      sources: [
        {
          label: "Dinas Pariwisata dan Ekonomi Kreatif Provinsi Lampung, Pantai Gigi Hiu",
          url: "https://disparekraf.lampungprov.go.id/detail-post/pantai-gigi-hiu",
          note: "Artikel pengenalan lokasi. Angka jarak, tinggi karang, jam, dan tarif pada sumber tidak ditampilkan sebagai data terkini.",
        },
      ],
    },
    ranau: {
      kind: "Destinasi",
      title: "Danau Ranau",
      location: "Lampung Barat, dekat perbatasan Sumatera Selatan",
      category: "Wisata Alam",
      intro:
        "Danau Ranau menghadirkan panorama danau dengan Gunung Seminung dan perbukitan sebagai latar. Kawasan ini berada di wilayah perbatasan Lampung Barat dan Sumatera Selatan.",
      body: [
        "Tepi danau dan lanskap pegunungan menjadi daya tarik bagi pengunjung yang ingin menikmati suasana alam dan fotografi. Aktivitas perahu atau kunjungan ke sumber air panas hanya dapat dilakukan jika tersedia dan diizinkan saat kunjungan.",
        "Informasi fasilitas, titik keberangkatan, dan kondisi akses perlu diperiksa kembali kepada pengelola atau pemerintah setempat sebelum membuat rencana.",
      ],
      highlights: [
        "Panorama Gunung Seminung",
        "Pemandangan danau dan perbukitan",
        "Fotografi lanskap alam",
      ],
      interests: [
        "Wisata Alam",
        "Wisata Keluarga",
        "Wisata Petualangan",
        "Wisata Fotografi",
      ],
      attractions: [
        {
          title: "Panorama danau",
          text: "Bentang air dan perbukitan memberi pemandangan luas untuk dinikmati dari area yang aman.",
        },
        {
          title: "Gunung Seminung",
          text: "Gunung Seminung menjadi latar alam yang terlihat dari kawasan Danau Ranau.",
        },
        {
          title: "Tepi danau",
          text: "Setiap titik tepian memiliki kondisi berbeda. Ikuti batas aman dan arahan pengelola.",
        },
      ],
      activities: [
        { title: "Fotografi panorama", text: "Pilih lokasi yang aman dan tidak mengganggu aktivitas warga." },
        { title: "Menikmati tepi danau", text: "Periksa kondisi cuaca dan akses sebelum menuju tepian." },
        { title: "Aktivitas perahu", text: "Tanyakan ketersediaan, operator, dan perlengkapan keselamatan secara langsung." },
      ],
      benefits: [
        "Menikmati rekreasi di lingkungan alam yang berbeda.",
        "Mengenal lanskap danau serta pegunungan di perbatasan wilayah.",
        "Mendapat pengalaman fotografi alam.",
        "Memilih usaha lokal dapat mendukung layanan dan produk masyarakat sekitar.",
      ],
      travel: {
        route:
          "Rute rinci, kondisi jalan, dan waktu tempuh belum diverifikasi. Periksa peta dan informasi setempat sebelum perjalanan.",
        transport: "Pilihan transportasi belum terverifikasi.",
        facilities: "Fasilitas belum terverifikasi.",
        access: "Tanyakan status akses, kegiatan perahu, dan layanan yang tersedia kepada pengelola setempat.",
        tips: [
          "Periksa prakiraan cuaca dan kondisi jalan sebelum berangkat.",
          "Gunakan operator perahu yang menjelaskan prosedur keselamatan.",
          "Bawa kembali sampah dan hormati ruang aktivitas masyarakat.",
        ],
      },
      localSupport: [
        "Operator perahu setempat yang telah dikonfirmasi",
        "Penginapan, kuliner, dan produk masyarakat sekitar",
      ],
      gallery: [],
      mapQuery: "Danau Ranau, Lampung Barat",
      sources: [
        {
          label: "Dinas Pariwisata dan Ekonomi Kreatif Provinsi Lampung, Danau Ranau",
          url: "https://disparekraf.lampungprov.go.id/detail-post/danau-ranau",
          note: "Artikel pengenalan destinasi. Fasilitas, status aktivitas, dan informasi perjalanan perlu dikonfirmasi kembali.",
        },
      ],
    },
    mutun: {
      kind: "Destinasi",
      title: "Pantai Mutun",
      location: "Kabupaten Pesawaran",
      category: "Wisata Bahari",
      intro:
        "Pantai Mutun berada di kawasan pesisir Kabupaten Pesawaran. Informasi terperinci mengenai aktivitas, fasilitas, dan layanan yang tersedia perlu dikonfirmasi sebelum kunjungan.",
      body: [
        "Pantai Mutun dapat menjadi pilihan bagi pengunjung yang mencari suasana pesisir. Kami belum menemukan sumber resmi yang cukup untuk memastikan fasilitas dan aktivitas yang beroperasi saat ini.",
        "Periksa kondisi perairan, status akses, dan aturan lokasi kepada pengelola sebelum berenang, menyewa perahu, atau merencanakan kegiatan lain.",
      ],
      highlights: [
        "Kawasan pesisir Pesawaran",
        "Pengalaman wisata bahari",
        "Fotografi pantai",
      ],
      interests: [
        "Wisata Bahari",
        "Wisata Alam",
        "Wisata Keluarga",
        "Wisata Fotografi",
      ],
      attractions: [
        {
          title: "Suasana pesisir",
          text: "Nikmati kawasan pantai dari area yang dinyatakan aman dan dibuka untuk pengunjung.",
        },
        {
          title: "Kegiatan laut",
          text: "Ketersediaan aktivitas air dan operator perlu dikonfirmasi langsung.",
        },
      ],
      activities: [
        { title: "Menikmati suasana pantai", text: "Periksa kondisi cuaca dan area yang dibuka." },
        { title: "Fotografi pesisir", text: "Hormati ruang warga dan aturan pengelola." },
        { title: "Aktivitas air", text: "Lakukan hanya jika tersedia, diizinkan, dan dinyatakan aman." },
      ],
      benefits: [
        "Mendapat pengalaman rekreasi di kawasan pesisir.",
        "Mengenal lingkungan pantai dan pentingnya menjaga kebersihan.",
        "Berinteraksi dengan usaha setempat secara bertanggung jawab.",
      ],
      travel: {
        route:
          "Rute rinci dan kondisi jalan belum diverifikasi. Gunakan peta untuk orientasi dan konfirmasi akses kepada pengelola.",
        transport: "Pilihan transportasi belum terverifikasi.",
        facilities: "Fasilitas dan aktivitas belum terverifikasi.",
        access: "Tanyakan status pembukaan, kondisi perairan, dan aturan kunjungan sebelum berangkat.",
        tips: [
          "Periksa kondisi perairan sebelum berenang atau melakukan aktivitas laut.",
          "Jaga kebersihan dan bawa kembali sampah.",
          "Tanyakan harga dan ketentuan layanan kepada penyedia sebelum menggunakan jasa.",
        ],
      },
      localSupport: [
        "Kuliner dan layanan masyarakat setempat yang dikonfirmasi langsung",
        "Pemandu atau penyedia transportasi yang tersedia dan diizinkan",
      ],
      gallery: [],
      mapQuery: "Pantai Mutun, Pesawaran, Lampung",
      sources: [
        {
          label: "Portal Dinas Pariwisata dan Ekonomi Kreatif Provinsi Lampung",
          url: tourismPortal,
          note: "Halaman khusus Pantai Mutun belum ditemukan pada penelusuran sumber. Informasi fasilitas dan akses tetap perlu diverifikasi.",
        },
      ],
    },
    krakatau: {
      kind: "Destinasi",
      title: "Gunung Anak Krakatau",
      location: "Selat Sunda, Lampung Selatan",
      category: "Wisata Alam dan Konservasi",
      intro:
        "Gunung Anak Krakatau merupakan gunung api aktif di Selat Sunda. Keberadaannya di katalog ini bukan tanda bahwa kawasan dapat dikunjungi.",
      body: [
        "Kegiatan vulkanik, rekomendasi keselamatan, dan zona yang diizinkan dapat berubah. Pengunjung harus mengikuti informasi resmi MAGMA Indonesia dan arahan otoritas terkait.",
        "Jangan merencanakan perjalanan ke sekitar gunung tanpa memeriksa status terbaru. Akses melalui laut hanya dapat dilakukan jika dinyatakan aman dan diizinkan.",
      ],
      highlights: [
        "Gunung api aktif di Selat Sunda",
        "Bentang alam vulkanik",
        "Status keselamatan yang perlu dipantau",
      ],
      interests: ["Wisata Alam", "Wisata Konservasi", "Wisata Fotografi"],
      attractions: [
        {
          title: "Bentang alam vulkanik",
          text: "Lanskap gunung api dapat diamati hanya dari area yang dinyatakan aman oleh otoritas.",
        },
        {
          title: "Informasi aktivitas gunung",
          text: "Status dan rekomendasi keselamatan dapat berubah. Periksa laporan MAGMA sebelum membuat rencana.",
        },
      ],
      activities: [
        { title: "Membaca informasi vulkanik", text: "Periksa laporan resmi MAGMA Indonesia sebelum perjalanan." },
        { title: "Fotografi dari area aman", text: "Jangan memasuki zona yang dibatasi atau mendekati gunung tanpa izin." },
        { title: "Perjalanan laut", text: "Tidak disarankan tanpa izin dan konfirmasi keselamatan dari otoritas terkait." },
      ],
      benefits: [
        "Mengenal proses dan bentang alam vulkanik dari informasi resmi.",
        "Memahami pentingnya mengikuti peringatan keselamatan.",
        "Belajar bahwa kunjungan ke kawasan alam harus mengikuti batas dan izin yang berlaku.",
      ],
      travel: {
        route:
          "Rute wisata tidak dicantumkan karena akses dapat berubah mengikuti status gunung dan keputusan otoritas.",
        transport: "Transportasi wisata belum diverifikasi dan tidak boleh dipesan sebelum akses dinyatakan aman.",
        facilities: "Fasilitas dan status kunjungan belum terverifikasi.",
        access:
          "Periksa status terbaru di MAGMA Indonesia dan patuhi zona larangan. Jangan berangkat jika akses belum dinyatakan aman.",
        tips: [
          "Periksa laporan MAGMA Indonesia tepat sebelum merencanakan perjalanan.",
          "Ikuti semua batas keselamatan dan arahan otoritas.",
          "Jangan mengandalkan foto atau informasi akses lama.",
        ],
      },
      localSupport: [
        "Gunakan layanan lokal hanya jika kegiatan dinyatakan aman dan diizinkan otoritas",
        "Konfirmasi operator, izin, dan prosedur keselamatan sebelum membuat pemesanan",
      ],
      gallery: [],
      mapQuery: "Gunung Anak Krakatau, Selat Sunda",
      sources: [
        {
          label: "MAGMA Indonesia, Badan Geologi",
          url: "https://magma.esdm.go.id/",
          note: "Portal status gunung api yang diperbarui. Periksa laporan terbaru sebelum mempertimbangkan perjalanan.",
        },
      ],
    },
  };
})();
