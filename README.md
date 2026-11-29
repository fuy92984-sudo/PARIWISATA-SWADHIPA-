<div align="center">
  <img src="docs/screenshots/banner.png" alt="Banner JELAJAHI LAMPUNG" width="100%">

  <h1>JELAJAHI LAMPUNG</h1>
  <p><strong>Explore Beyond the Map.</strong></p>

  [![HTML5](https://img.shields.io/badge/HTML5-Markup-E34F26?logo=html5&logoColor=white)](https://developer.mozilla.org/docs/Web/HTML)
  [![CSS3](https://img.shields.io/badge/CSS3-Responsive-1572B6?logo=css3&logoColor=white)](https://developer.mozilla.org/docs/Web/CSS)
  [![JavaScript](https://img.shields.io/badge/JavaScript-Vanilla-F7DF1E?logo=javascript&logoColor=181717)](https://developer.mozilla.org/docs/Web/JavaScript)
  [![GSAP](https://img.shields.io/badge/GSAP-Motion-88CE02?logo=greensock&logoColor=111111)](https://gsap.com/)
  [![LocalStorage](https://img.shields.io/badge/LocalStorage-Browser_Data-3178C6)](https://developer.mozilla.org/docs/Web/API/Window/localStorage)
  [![GitHub Pages](https://img.shields.io/badge/GitHub-Pages-222222?logo=github&logoColor=white)](https://pages.github.com/)

  <p>
    Platform wisata berbasis web untuk mengenal destinasi Lampung,<br>
    menyusun perjalanan personal, menyimpan pengalaman, dan menjelajahi produk lokal.
  </p>
</div>

---

## Daftar Isi

- [Gambaran Project](#gambaran-project)
- [Tampilan Aplikasi](#tampilan-aplikasi)
- [Fitur Utama](#fitur-utama)
- [Why Jelajahi Lampung](#why-jelajahi-lampung)
- [Technology Stack](#technology-stack)
- [Arsitektur Project](#arsitektur-project)
- [Menjalankan Project](#menjalankan-project)
- [Problem dan Solution](#problem-dan-solution)
- [Development Roadmap](#development-roadmap)
- [Meet the Team](#meet-the-team)
- [Penutup](#penutup)

---

## Gambaran Project

**JELAJAHI LAMPUNG** adalah platform smart tourism berbasis web yang dirancang untuk membantu wisatawan menemukan destinasi, memahami karakter tempat, menyusun itinerary, mencatat kunjungan, dan mengenal kategori produk serta layanan lokal Lampung dalam satu pengalaman digital.

Informasi destinasi selama ini sering tersebar dan tidak selalu terhubung dengan kebutuhan perencanaan perjalanan. Jelajahi Lampung menghadirkan solusi terstruktur yang mengubah pencarian wisata menjadi alur yang lebih praktis:

1. Menemukan destinasi berdasarkan kategori dan preferensi.
2. Membaca detail destinasi beserta aktivitas dan panduan umum.
3. Membangun itinerary melalui Lampung Journey Lab.
4. Menyimpan perjalanan dan pengalaman secara personal.
5. Menemukan konteks UMKM, kuliner, penginapan, dan layanan lokal.

Project ini ditujukan untuk wisatawan, keluarga, pelancong mandiri, serta pengguna yang ingin mengenal Lampung melalui perjalanan berbasis minat. Platform ini juga menyediakan ruang bagi informasi UMKM dan pelaku wisata lokal untuk terhubung dengan perjalanan wisata, meskipun daftar profil pelaku usaha yang telah diverifikasi masih menjadi tahap pengembangan.

JELAJAHI LAMPUNG bukan sekadar katalog foto; platform ini berfokus pada penemuan tempat, perencanaan perjalanan, dokumentasi pengalaman, dan dukungan terhadap ekosistem wisata lokal.

---

## Tampilan Aplikasi

### Beranda

<table>
  <tr>
    <td width="67%">
      <img src="docs/screenshots/home-desktop.png" alt="Beranda Jelajahi Lampung pada desktop" width="100%">
    </td>
    <td width="33%">
      <img src="docs/screenshots/home-mobile.png" alt="Beranda Jelajahi Lampung pada mobile" width="100%">
    </td>
  </tr>
</table>

### Eksplorasi, Detail, dan Perencanaan

| Jelajah Destinasi | Detail Destinasi |
| --- | --- |
| ![Eksplorasi destinasi Lampung](docs/screenshots/explore-destinations.png) | ![Detail Pulau Pahawang](docs/screenshots/destination-detail.png) |

| Lampung Journey Lab | Lampung Travel Passport |
| --- | --- |
| ![Lampung Journey Lab](docs/screenshots/journey-lab.png) | ![Lampung Travel Passport](docs/screenshots/travel-passport.png) |

### Local Connect

![Local Connect](docs/screenshots/local-connect.png)

> Semua screenshot di atas diambil langsung dari tampilan project yang sedang berjalan. Informasi produk atau pelaku lokal pada Local Connect ditandai sebagai contoh dan belum diverifikasi sebagai katalog penjual resmi.

---

## Fitur Utama

### Home

Halaman utama menampilkan pencarian destinasi, featured destination, navigasi cepat, dan rekomendasi pengalaman. Struktur mobile tetap ringkas agar fungsi utama dapat ditemukan tanpa melewati banyak section.

### Explore Destinations

Halaman eksplorasi menyediakan pencarian nama atau lokasi, filter kategori, daftar destinasi, serta orientasi lokasi melalui Google Maps yang dapat dipilih pengunjung. Kategori yang tersedia mencakup bahari, alam, budaya, kuliner, petualangan, dan perjalanan keluarga.

### Lampung Journey Lab

Lampung Journey Lab membantu pengunjung membentuk itinerary dari pilihan pengalaman, durasi, titik keberangkatan, jumlah peserta, transportasi, dan anggaran. Itinerary dapat diedit, disusun ulang, dibagikan sebagai tautan, disimpan di browser, dan dicetak atau disimpan sebagai PDF melalui fitur print browser.

### Lampung Travel Passport

Travel Passport memungkinkan pengguna menambahkan destinasi yang dikunjungi, tanggal kunjungan, catatan pribadi, dan foto kenangan. Stamp dan pencapaian disusun dari data lokal pada browser pengguna. Riwayat tersebut bersifat personal dan tidak melakukan verifikasi lokasi.

### Local Connect

Local Connect menampilkan kategori kuliner, kopi, kerajinan, penginapan, pemandu, penyedia tur, dan oleh-oleh. Saat ini halaman berfungsi sebagai katalog contoh yang mencantumkan status belum diverifikasi, sehingga tidak menampilkan klaim profil penjual atau transaksi yang belum tersedia.

### Destination Detail

Setiap destinasi memiliki halaman detail dengan gambar, pengenalan tempat, daya tarik, aktivitas, catatan konservasi, panduan umum, dan tautan ke Google Maps. Data dirender dari sumber data destination yang dipakai lintas halaman.

### Interactive Experience

Project menggunakan GSAP dan ScrollTrigger untuk reveal effect, transisi section, dan animasi visual komponen. Beberapa halaman juga menyediakan embed Google Maps sebagai orientasi lokasi; halaman tersebut tidak menyatakan jarak atau rute perjalanan terverifikasi.

---

## Why Jelajahi Lampung

### Lampung Journey Lab

Journey Lab mengubah website wisata dari daftar informasi menjadi alat bantu penyusunan perjalanan. Pengguna dapat menghasilkan pilihan itinerary, mengubah urutan destinasi, menambah catatan, menyimpan hasil, dan membagikannya.

### Travel Passport

Passport memberi dokumentasi pengalaman pribadi sebagai koleksi stamp digital dan riwayat kunjungan. Fitur ini memanfaatkan penyimpanan browser sehingga pengguna dapat menjaga catatan tanpa akun server.

### Local Connect

Local Connect menghubungkan konteks destinasi dengan kuliner, kerajinan, penginapan, pemandu, dan layanan tur. Status data dibedakan secara jelas agar contoh kategori lokal tidak disalahartikan sebagai profil penjual terverifikasi.

### Peta dan Orientasi Lokasi

Halaman Explore, Detail Destinasi, dan Journey Lab menyediakan tautan atau orientasi lokasi. Implementasi saat ini menggunakan Google Maps dan embed lokasi, bukan sistem routing atau pemetaan turn-by-turn.

---

## Technology Stack

| Area | Teknologi | Implementasi |
| --- | --- | --- |
| Struktur | HTML5 | Halaman homepage, lima fitur utama, dan delapan halaman destinasi |
| Styling | CSS3 | Feature-based CSS, responsive layout, theme tokens, dan komponen visual |
| Interaksi | Vanilla JavaScript | Navigasi, pencarian, filter, itinerary, passport, dan katalog lokal |
| Animasi | GSAP + ScrollTrigger | Reveal effect, animasi section, dan destinasi yang dimuat dari CDN |
| Peta | Google Maps embed dan search link | Orientasi lokasi pada halaman Explore dan Detail Destinasi |
| Penyimpanan | Browser LocalStorage | Itinerary, profil passport, catatan, foto, dan data pengguna personal |
| Deployment | GitHub Actions + GitHub Pages | Workflow deploy static artifact pada setiap push ke branch `main` |

Project merupakan website statis tanpa `package.json`, framework build, atau langkah instalasi dependency Node.js. GSAP dimuat dari CDN saat dibuka; core website tetap dapat menampilkan konten apabila library motion tidak tersedia.

---

## Arsitektur Project

```text
jelajah-lampung-main/
├── index.html
├── README.md
├── .github/
│   └── workflows/
│       └── deploy-pages.yml
├── assets/
│   ├── css/
│   │   ├── platform.css
│   │   ├── tokens.css
│   │   ├── components.css
│   │   └── features/
│   ├── js/
│   │   ├── data.js
│   │   ├── destination-data.js
│   │   ├── platform-data.js
│   │   ├── platform-shared.js
│   │   ├── platform-motion.js
│   │   ├── core.js
│   │   └── features/
│   ├── img/
│   └── videos/
├── explore/
│   └── index.html
├── plan/
│   └── index.html
├── passport/
│   └── index.html
├── local/
│   └── index.html
├── destinations/
│   ├── pulau-pahawang.html
│   ├── teluk-kiluan.html
│   └── ... halaman destinasi lainnya
├── docs/
│   └── screenshots/
└── tools/
    ├── fetch-images.ps1
    └── smoke-test.ps1
```

**Fungsi utama folder:**

- `index.html`: homepage dan quick access ke fitur utama.
- `explore/`, `plan/`, `passport/`, `local/`: halaman fitur mandiri.
- `destinations/`: halaman detail destinasi.
- `assets/css/`: theme, komponen, dan styling berbasis fitur.
- `assets/js/`: data destinasi, helper bersama, navigasi, katalog, dan motion.
- `assets/img/`: foto destinasi, UMKM, penginapan, kuliner, dan logo.
- `assets/videos/`: aset video website.
- `tools/smoke-test.ps1`: pemeriksaan route, asset lokal, anchor, dan deployment statis.
- `.github/workflows/deploy-pages.yml`: proses publish GitHub Pages.

---

## Menjalankan Project

### Prasyarat

- Browser modern.
- Python 3 atau web server statis lainnya.
- Tidak diperlukan `npm install` karena project tidak memakai package manager Node.js.

### Menjalankan secara lokal

```bash
git clone <URL-REPOSITORY-ANDA>
cd jelajah-lampung-main
python -m http.server 8765
```

Buka:

```text
http://127.0.0.1:8765/
```

Route fitur dapat dibuka langsung:

```text
/explore/
/plan/
/passport/
/local/
/destinations/pulau-pahawang.html
```

Alternatif untuk VS Code: buka folder project dan jalankan server statis melalui Live Server atau ekstensi server lokal yang tersedia. Alamat server dapat berbeda dari contoh di atas.

### Pemeriksaan cepat

Di Windows PowerShell:

```powershell
powershell -ExecutionPolicy Bypass -File .\tools\smoke-test.ps1
```

Smoke test memeriksa aset lokal, anchor, route utama, dan respons HTTP pada server yang dijalankan.

---

## Problem dan Solution

### Problem

- Informasi destinasi Lampung dapat tersebar di berbagai sumber.
- Wisatawan masih memerlukan proses tambahan untuk mengubah informasi menjadi rencana perjalanan.
- Pengalaman kunjungan sulit dikumpulkan dalam satu catatan personal.
- Informasi produk lokal dan pelaku UMKM belum terhubung ke konteks perjalanan secara jelas.

### Solution

JELAJAHI LAMPUNG menyediakan satu platform untuk pencarian destinasi, orientasi lokasi, penyusunan itinerary, catatan perjalanan, dan katalog kategori lokal.

Keunggulan solusi terletak pada koneksi antarfungsi: hasil pencarian destinasi dapat diteruskan ke perencanaan, perjalanan dapat disimpan dan dibagikan, serta pengalaman kunjungan dapat dicatat dalam passport digital.

---

## Development Roadmap

- [x] Project foundation dan homepage mobile-first.
- [x] Navigasi berfitur untuk Home, Explore, Plan, Passport, dan Local.
- [x] Pencarian, filter kategori, dan katalog destinasi.
- [x] Halaman detail destinasi dan orientasi Google Maps.
- [x] Lampung Journey Lab untuk menyusun dan mengedit itinerary.
- [x] Penyimpanan itinerary dan tautan itinerary melalui browser.
- [x] Lampung Travel Passport dengan stamp, catatan, foto, dan share recap.
- [x] Local Connect dengan pencarian serta filter kategori.
- [x] GSAP/ScrollTrigger dan reveal motion.
- [x] GitHub Actions untuk deployment GitHub Pages.
- [x] Static smoke test untuk route dan aset utama.

---

## Penggunaan ai
- Disini kami menggunakan ai untuk pembuatan vidio animasi atau intro pada awal masuk web menggunakan gogle flow
  dan kami pun sudah konfirmasi dengan panitia setempat untuk menanyakan apakah di perbolehkan untuk pembuat intro
  menggunakan gogle flow

- Dan juga kami di sini menggunakan ai untuk mencari informasi tentang pariwisata di lampung ada apa saja dan kami
  mengambil gambar-gambar pariwisata lampung dari pinterest

- Kami pun menggunakan ai untuk membantu mencari eror pada web yang kami buat ini 

- Dan kami juga minta bantu ai untuk mencari referensi web pariwisata, sebelum kami menentukan model web nya    bagaimana

-


## Meet the Team

### Ctrl+c Ctrl+v Juara

| Identitas | Detail |
| --- | --- |
| Nama Tim | **Ctrl+c Ctrl+v Juara** |
| Sekolah | **SMKS SWADHIPA 2 NATAR** |
| Project | JELAJAHI LAMPUNG |
| Kategori | Tourism & Travel Technology |
| Tahun | 2026 |

### Anggota Tim

| Nama Anggota | 
| --- | --- |
| `[Anrico Guteres]` | 
| `[Robby Khan Dafa]` | 
| `[Nila Fauziah]` | 
---

## Penutup

<div align="center">

# JELAJAHI LAMPUNG

*Explore Beyond the Map.*

**Discover destinations. Experience culture. Support local.**

Dibuat oleh **Ctrl+c Ctrl+v Juara**

**SMKS SWADHIPA 2 NATAR**

</div>