# Thriftopia — Website Katalog Busana Thrift & Preloved

> **Laporan Praktikum Desain Web (Project UAS) — Kelompok 6**

### Anggota Kelompok 6

| No | NIM | Nama |
|----|-----|------|
| 1 | 4525210054 | Nevilla Ghilar Apryanti |
| 2 | 4525210055 | Nuristya Putri Agustina |
| 3 | 4525210073 | Tazkia Putri Arsyad |
| 4 | 4525210097 | Septia Fitri Rahmadhani |

---

## 1. Deskripsi Website

**Thriftopia** adalah website katalog busana *thrift* dan *preloved* berbasis web statis yang dirancang dengan tampilan modern, ceria, dan ramah untuk generasi muda (Gen Z). Website ini berfungsi sebagai media informasi dan etalase digital untuk menampilkan berbagai pilihan pakaian serta aksesori *secondhand* berkualitas yang telah dikurasi.

Website **Thriftopia** tidak menggunakan sistem transaksi atau pembayaran daring (*online banking*), melainkan berfokus pada penyajian katalog produk yang informatif dan interaktif agar calon pembeli dapat menelusuri koleksi, melihat detail spesifikasi barang, serta menghubungi penjual melalui formulir kontak yang tersedia.

---

## 2. Tujuan Pembuatan Website

1. Menyediakan platform katalog digital yang terstruktur, menarik, dan mudah digunakan untuk menampilkan produk busana *thrift* dan *preloved*.
2. Memudahkan pengunjung dalam mencari dan menyaring produk berdasarkan kategori maupun kata kunci nama pakaian.
3. Menyampaikan informasi detail produk (harga, ukuran, kondisi barang, dan deskripsi) secara jelas sebelum pembeli melakukan pemesanan atau pertanyaan melalui formulir kontak.
4. Mengedukasi dan mengajak pengguna untuk mendukung konsep *fesyen berkelanjutan* (*sustainable fashion*) dengan memanfaatkan kembali pakaian layak pakai guna mengurangi limbah tekstil.

---

## 3. Target Pengguna

- **Pelajar dan Mahasiswa (Gen Z):** Konsumen muda yang mencari pakaian modis, unik, dan estetis dengan harga yang ramah di kantong.
- **Pecinta Fesyen Thrift & Vintage:** Pengguna yang menyukai gaya *vintage*, retro, maupun Y2K serta menginginkan item pakaian yang tidak pasaran.
- **Pengguna Peduli Lingkungan:** Konsumen yang tertarik menerapkan gaya hidup ramah lingkungan melalui pembelian pakaian *preloved*.

---

## 4. Fitur-Fitur Website dan Cara Kerjanya

Berikut adalah fitur yang telah diimplementasikan pada website **Thriftopia** sesuai kode pada `index.html`, `style.css`, dan `script.js`:

| No | Fitur | Fungsi & Cara Kerja |
|----|-------|---------------------|
| 1 | **Navbar Responsif (`sticky-top`)** | Menampilkan logo teks `thriftopia.`, menu navigasi (*Beranda*, *Belanja*, *Kategori*, *Tentang*, *Kontak*), dan tombol aksi **Lihat Produk**. Pada layar kecil, menu otomatis berubah menjadi tombol *hamburger* menggunakan komponen collapse Bootstrap 5. |
| 2 | **Hero Section** | Menampilkan judul utama, pengenalan singkat katalog Thriftopia, gambar hero, serta dua tombol navigasi cepat (**Belanja Sekarang** menuju katalog dan **Koleksi** menuju kategori). |
| 3 | **Kategori Pakaian Interaktif** | Menampilkan 4 kartu kategori (**Atasan**, **Bawahan**, **Luaran**, dan **Aksesoris**). Ketika salah satu kartu diklik, JavaScript (`script.js`) secara otomatis mengaktifkan filter kategori tersebut, menggulir halaman secara halus (*smooth scroll*) ke bagian `#shop`, dan menampilkan produk yang sesuai. |
| 4 | **Katalog Produk Dinamis (12 Produk)** | Merender 12 item produk dari array `produkList` di `script.js` ke dalam grid responsif. Setiap kartu menampilkan foto produk (*lazy loading*), lencana kategori, ukuran, status kondisi barang, nama produk, harga dalam Rupiah, dan tombol **Lihat Detail**. |
| 5 | **Pencarian & Filter Kategori** | Input pencarian (`#inputCari`) memfilter produk secara *real-time* berdasarkan kata kunci nama produk saat pengguna mengetik. Tombol filter kategori (**Semua**, **Atasan**, **Bawahan**, **Luaran**, **Aksesoris**) bekerja bersamaan dengan pencarian. Jika tidak ada produk yang cocok, sistem menampilkan kotak pesan *"Produk Tidak Ditemukan"*. |
| 6 | **Modal Detail Produk** | Ketika tombol **Lihat Detail** diklik, fungsi `bukaDetailModal(id)` mengisi Bootstrap Modal (`#detailModal`) dengan foto, nama, harga, kategori, ukuran, kondisi barang, dan deskripsi lengkap. Tersedia juga tombol **Tanya via Kontak** yang akan menutup modal, menggulir halaman ke `#contact`, dan langsung memfokuskan kursor ke kolom nama. |
| 7 | **Keunggulan & Panduan Belanja** | Bagian `#why-us` menjelaskan 3 nilai utama (*Harga Terjangkau*, *Produk Unik*, *Fesyen Berkelanjutan*), sedangkan bagian `#how-to-shop` memaparkan 3 langkah berbelanja beserta catatan bahwa website hanya berfungsi sebagai katalog tanpa pembayaran perbankan daring. |
| 8 | **Tentang Kami** | Bagian `#about` menyajikan profil singkat **Thriftopia**, tujuan sosial/lingkungan, serta logo merek. |
| 9 | **Form Kontak dengan Validasi** | Formulir kontak (`#formKontak`) dilengkapi validasi HTML5 dan Bootstrap (`needs-validation`) untuk kolom *Nama*, *Email*, *Kategori produk*, *Keperluan* (*Tanya produk*, *Reservasi barang*, *Lainnya*), *Pesan*, dan *Checkbox persetujuan*. Jika seluruh kolom valid saat dikirim, muncul notifikasi alert konfirmasi dengan nama pengirim dan form otomatis di-reset. |
| 10 | **Footer** | Menampilkan identitas `thriftopia.`, deskripsi singkat, tautan navigasi cepat, dan keterangan hak cipta project praktikum. |

---

## 5. Teknologi yang Digunakan

- **HTML5:** Struktur halaman semantik (`<header>`, `<nav>`, `<main>`, `<section>`, `<footer>`) serta atribut validasi form bawaan (`required`, `type="email"`).
- **CSS3 (`style.css`):** Pengaturan tampilan kustom menggunakan variabel CSS (`:root` untuk palet warna pastel khas Thriftopia), animasi transisi halus, dan pengaturan tata letak responsif.
- **Google Fonts:** Menggunakan font `Space Grotesk` untuk judul dan `DM Sans` untuk teks isi.
- **Bootstrap 5.3.3 (CDN):** Digunakan untuk sistem grid responsif, navbar, tombol, form, alert, dan modal detail produk.
- **JavaScript / Vanilla JS (`script.js`):** Mengelola data katalog produk, rendering DOM dinamis, pencarian *real-time*, filter kategori, interaksi modal, dan validasi pengiriman formulir kontak.

---

## 6. Wireframe

Berikut adalah rancangan *wireframe* website **Thriftopia** untuk tiga ukuran layar yang berbeda sebagai kerangka dasar tata letak elemen sebelum tahap desain visual.

### a. Wireframe Desktop
![Wireframe Desktop](WIREFRAME/WIREFRAME%20DEKSTOP.png)

*Penjelasan:* Tata letak desktop menampilkan navbar horizontal di bagian atas, *hero section* dua kolom (teks di kiri, gambar di kanan), grid 4 kolom untuk kategori dan katalog produk, 3 kolom untuk bagian keunggulan serta panduan belanja, dan form kontak di bagian bawah sebelum footer.

### b. Wireframe Tablet
![Wireframe Tablet](WIREFRAME/WIREFRAME%20TABLET.png)

*Penjelasan:* Pada tampilan tablet, elemen grid menyesuaikan jumlah kolom agar tetap proporsional dan nyaman dibaca pada layar berukuran menengah, termasuk penyesuaian barisan kartu kategori dan katalog produk.

### c. Wireframe Mobile
![Wireframe Mobile](WIREFRAME/WIREFRAME%20MOBILE.png)

*Penjelasan:* Pada tampilan mobile, navigasi diringkas menjadi menu *hamburger*, bagian *hero* tersusun vertikal, serta kartu kategori dan produk ditata dalam grid yang ringkas agar mudah digulir di layar ponsel.

---

## 7. Mockup

Berikut adalah hasil desain visual (*mockup*) website **Thriftopia** yang menerapkan palet warna pastel lembut, tipografi modern, serta aset foto produk dan kategori.

### a. Mockup Desktop
![Mockup Desktop](MOCKUP/MOCKUP%20DEKSTOP.png)

*Penjelasan:* Menampilkan antarmuka final versi desktop dengan kombinasi warna latar krem lembut, aksen pastel (*pink*, *purple*, *blue*, *yellow*), kartu produk berbayangan halus, serta hierarki tipografi yang jelas.

### b. Mockup Tablet
![Mockup Tablet](MOCKUP/MOCKUP%20TABLET.png)

*Penjelasan:* Menampilkan adaptasi desain visual pada layar tablet dengan proporsi jarak antar-elemen, ukuran teks, dan tata letak grid yang tetap konsisten dengan versi desktop.

### c. Mockup Mobile
![Mockup Mobile](MOCKUP/MOCKUP%20MOBILE.png)

*Penjelasan:* Menampilkan tampilan antarmuka final pada perangkat mobile dengan tombol aksi yang mudah dijangkau, daftar produk 2 kolom yang rapi, serta form kontak yang tersusun vertikal.

---

## 8. Struktur Folder Project

```text
PROJECT-DESAIN_WEB-KEL_IMUT-THRIFTOPIA/
├── index.html                  # Halaman utama website Thriftopia
├── style.css                   # Stylesheet utama (warna, tipografi, layout)
├── script.js                   # Logika katalog, pencarian, filter, modal, dan form
├── README.md                   # Dokumentasi laporan praktikum project
├── assets/
│   ├── icons/                  # Ikon SVG pendukung
│   └── images/                 # Gambar hero, logo, kategori, dan foto produk
│       ├── kategori/           # Foto 4 kategori pakaian
│       └── produk/             # Foto produk katalog
├── css/
│   └── style.css               # File CSS tambahan dalam folder css
├── js/
│   └── script.js               # Script penghubung ke script.js utama
├── MOCKUP/
│   ├── MOCKUP DEKSTOP.png      # Mockup tampilan desktop
│   ├── MOCKUP TABLET.png       # Mockup tampilan tablet
│   └── MOCKUP MOBILE.png       # Mockup tampilan mobile
└── WIREFRAME/
    ├── WIREFRAME DEKSTOP.png   # Wireframe tampilan desktop
    ├── WIREFRAME TABLET.png    # Wireframe tampilan tablet
    └── WIREFRAME MOBILE.png    # Wireframe tampilan mobile
```

---

## 9. Cara Menjalankan Website

Website **Thriftopia** merupakan website statis sehingga dapat langsung dijalankan di browser tanpa instalasi server tambahan:

1. Unduh atau *clone* repositori project ini ke komputer Anda.
2. Buka folder project `PROJECT-DESAIN_WEB-KEL_IMUT-THRIFTOPIA`.
3. Klik dua kali file `index.html` untuk membukanya langsung di browser (Chrome, Edge, Firefox, atau lainnya), **atau** jalankan menggunakan ekstensi *Live Server* di Visual Studio Code.
4. Pastikan koneksi internet aktif agar CDN **Bootstrap 5.3.3** dan **Google Fonts** (`DM Sans` & `Space Grotesk`) dapat dimuat dengan sempurna.
