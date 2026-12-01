/**
 * ==========================================================================
 * THRIFTOPIA - SCRIPT.JS
 * Skema Warna & Komponen Asli Thriftopia
 * Fitur: Katalog Produk Dinamis, Pencarian, Filter Kategori, Modal Detail, & Form Kontak
 * ==========================================================================
 */

// 1. Data Katalog Produk (Array of Objects)
const produkList = [
  {
    id: 1,
    nama: "Beaded Ribbon Ballet Heels",
    kategori: "Accessories",
    harga: "Rp 125.000",
    ukuran: "Size 38 (Insole 24 cm)",
    kondisi: "Like New (9.5/10)",
    foto: "assets/images/produk1.jpg",
    deskripsi: "Sepatu heels vintage aksen pita satin dan manik-manik mutiara. Sol empuk, bersih, wangi, baru 1x dipakai photoshoot."
  },
  {
    id: 2,
    nama: "Summer Beige Ribbed Crop Top",
    kategori: "Tops",
    harga: "Rp 65.000",
    ukuran: "Size S - M (LD 88 cm)",
    kondisi: "Like New (9.5/10)",
    foto: "assets/images/produk2.jpg",
    deskripsi: "Atasan crop top rajut ribbed warna beige netral yang sejuk dan elastis. Sangat pas dipadukan dengan celana denim atau rok."
  },
  {
    id: 3,
    nama: "Ruffle Trim Satin Midi Skirt",
    kategori: "Bottoms",
    harga: "Rp 110.000",
    ukuran: "Size M (LP 72 cm, P 78 cm)",
    kondisi: "Excellent (9.0/10)",
    foto: "assets/images/produk3.jpg",
    deskripsi: "Rok midi bahan silk satin lembut warna mauve pastel dengan aksen lipit flowy. Furing rapi dan tidak menerawang."
  },
  {
    id: 4,
    nama: "Pastel Double Zip Oversized Hoodie",
    kategori: "Outerwear",
    harga: "Rp 145.000",
    ukuran: "Size L (Oversized, LD 118 cm)",
    kondisi: "Like New (9.5/10)",
    foto: "assets/images/produk4.jpg",
    deskripsi: "Hoodie double zipper berbahan baby terry tebal dan lembut warna dusty lilac-blue. Model potongan santai ala street style Gen Z."
  },
  {
    id: 5,
    nama: "Quilted Cloud Shoulder Bag",
    kategori: "Accessories",
    harga: "Rp 85.000",
    ukuran: "All Size (24 x 16 cm)",
    kondisi: "Excellent (9.0/10)",
    foto: "assets/images/produk5.jpg",
    deskripsi: "Tas bahu empuk bermotif puffy quilted warna soft lilac. Resleting mulus dan muat untuk smartphone, dompet kecil, serta makeup."
  },
  {
    id: 6,
    nama: "Vintage Washed Baggy Cargo Denim",
    kategori: "Bottoms",
    harga: "Rp 135.000",
    ukuran: "Size 29 (LP 76 cm, P 102 cm)",
    kondisi: "Very Good (8.5/10)",
    foto: "assets/images/produk6.jpg",
    deskripsi: "Celana denim model baggy dengan saku cargo khas gaya Y2K. Katun denim tebal dan natural wash asli vintage."
  },
  {
    id: 7,
    nama: "Romantic Puff Sleeve Floral Blouse",
    kategori: "Tops",
    harga: "Rp 78.000",
    ukuran: "Size S (LD 86 cm, P 52 cm)",
    kondisi: "Like New (9.5/10)",
    foto: "assets/images/produk7.jpg",
    deskripsi: "Blouse lengan puff motif bunga kecil warna peach manis. Kerutan karet di pergelangan tangan memberi kesan anggun."
  },
  {
    id: 8,
    nama: "Retro Checkerboard Knit Cardigan",
    kategori: "Outerwear",
    harga: "Rp 120.000",
    ukuran: "Free Size (LD 105 cm, P 60 cm)",
    kondisi: "Excellent (9.0/10)",
    foto: "assets/images/produk8.jpg",
    deskripsi: "Cardigan rajut motif papan catur kuning pastel & krem. Kancing tortoiseshell estetik, bahan rajut tebal dan nyaman dipakai."
  },
  {
    id: 9,
    nama: "Vintage Pearl Heart Pendant Necklace",
    kategori: "Accessories",
    harga: "Rp 45.000",
    ukuran: "Panjang 42 cm (Adjustable)",
    kondisi: "Like New (9.5/10)",
    foto: "assets/images/produk9.jpg",
    deskripsi: "Kalung mutiara air tawar imitasi vintage dengan liontin hati perak antik. Rantai extender anti-karat, memberikan sentuhan coquette aesthetic yang manis."
  },
  {
    id: 10,
    nama: "Retro Y2K Tortoiseshell Sunglasses",
    kategori: "Accessories",
    harga: "Rp 55.000",
    ukuran: "Frame Width 14 cm",
    kondisi: "Excellent (9.0/10)",
    foto: "assets/images/produk10.jpg",
    deskripsi: "Kacamata hitam vintage model oval dengan frame motif tortoiseshell khas era 90-an/Y2K. Lensa berpelindung UV400, engsel kokoh, dan tanpa goresan."
  },
  {
    id: 11,
    nama: "Vintage Cream Corduroy Wide-Leg Trousers",
    kategori: "Bottoms",
    harga: "Rp 115.000",
    ukuran: "Size M (LP 74 cm, P 100 cm)",
    kondisi: "Like New (9.5/10)",
    foto: "assets/images/produk11.jpg",
    deskripsi: "Celana panjang corduroy potongan wide-leg warna krem hangat dengan kancing tortoiseshell. Bahan tebal, lembut, dan nyaman untuk tampilan casual vintage."
  },
  {
    id: 12,
    nama: "Pastel Lavender Lace Cami Top",
    kategori: "Tops",
    harga: "Rp 58.000",
    ukuran: "Size S - M (LD 84-90 cm, P 46 cm)",
    kondisi: "Like New (9.5/10)",
    foto: "assets/images/produk12.jpg",
    deskripsi: "Atasan camisole tank top rajut ribbed warna soft lavender dengan aksen renda floral di bagian kerah V-neck. Desain manis dan feminin gaya coquette Y2K."
  }
];

// Status kategori yang sedang aktif
let kategoriAktif = "Semua";

// Jalankan ketika dokumen HTML selesai dimuat
document.addEventListener("DOMContentLoaded", function () {
  // Tampilkan seluruh produk awal
  tampilkanKatalog(produkList);

  // Inisialisasi input pencarian
  const inputCari = document.getElementById("inputCari");
  if (inputCari) {
    inputCari.addEventListener("input", function (e) {
      const keyword = e.target.value.toLowerCase().trim();
      saringProduk(keyword, kategoriAktif);
    });
  }

  // Inisialisasi tombol filter kategori
  const tombolFilter = document.querySelectorAll(".btn-filter");
  tombolFilter.forEach(function (tombol) {
    tombol.addEventListener("click", function () {
      tombolFilter.forEach(btn => btn.classList.remove("active"));
      tombol.classList.add("active");

      kategoriAktif = tombol.getAttribute("data-kategori");
      const keyword = inputCari ? inputCari.value.toLowerCase().trim() : "";
      saringProduk(keyword, kategoriAktif);
    });
  });

  // Inisialisasi kartu kategori pada section Categories
  const kartuKategori = document.querySelectorAll(".category-card");
  kartuKategori.forEach(function (kartu) {
    kartu.addEventListener("click", function () {
      const kat = kartu.getAttribute("data-kategori");
      kategoriAktif = kat;

      // Update tombol toolbar filter
      tombolFilter.forEach(function (btn) {
        if (btn.getAttribute("data-kategori") === kat) {
          btn.classList.add("active");
        } else {
          btn.classList.remove("active");
        }
      });

      // Gulir halus ke section produk
      const shopSection = document.getElementById("shop");
      if (shopSection) {
        shopSection.scrollIntoView({ behavior: "smooth" });
      }
      saringProduk("", kategoriAktif);
    });
  });

  // Inisialisasi tombol "Tanya via Kontak" di modal detail produk
  const btnTanyaKontak = document.getElementById("btnTanyaKontak");
  const detailModalEl = document.getElementById("detailModal");
  if (btnTanyaKontak && detailModalEl) {
    btnTanyaKontak.addEventListener("click", function (event) {
      event.preventDefault();
      const modalBootstrap = bootstrap.Modal.getOrCreateInstance(detailModalEl);
      detailModalEl.addEventListener("hidden.bs.modal", function () {
        const contactSection = document.getElementById("contact");
        if (contactSection) {
          contactSection.scrollIntoView({ behavior: "smooth" });
        }
        const inputNama = document.getElementById("nama");
        if (inputNama) {
          inputNama.focus({ preventScroll: true });
        }
      }, { once: true });
      modalBootstrap.hide();
    });
  }

  // Inisialisasi formulir kontak
  const formKontak = document.getElementById("formKontak");
  const alertNotifikasi = document.getElementById("alertNotifikasi");

  if (formKontak) {
    formKontak.addEventListener("submit", function (event) {
      event.preventDefault();

      if (!formKontak.checkValidity()) {
        event.stopPropagation();
        formKontak.classList.add("was-validated");
        return;
      }

      const nama = document.getElementById("nama").value;
      const email = document.getElementById("email").value;

      if (alertNotifikasi) {
        alertNotifikasi.innerHTML = `
          <div class="alert custom-alert alert-dismissible fade show mb-3" role="alert">
            <strong>Terima kasih, ${nama}!</strong> Pesan Anda telah berhasil dikirimkan.
            <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>
          </div>
        `;
      }

      formKontak.reset();
      formKontak.classList.remove("was-validated");
    });
  }
});

/**
 * Render produk ke dalam grid
 * Menggunakan kelas asli: card product-card, card-img-top, price, btn-outline-dark
 */
function tampilkanKatalog(daftar) {
  const container = document.getElementById("katalogProduk");
  if (!container) return;

  if (daftar.length === 0) {
    container.innerHTML = `
      <div class="col-12">
        <div class="empty-product-box">
          <h4 class="mb-2">Produk Tidak Ditemukan</h4>
          <p class="text-muted mb-0">Maaf, tidak ada pakaian thrift yang sesuai dengan pencarian atau filter Anda.</p>
        </div>
      </div>
    `;
    return;
  }

  let html = "";
  daftar.forEach(function (item) {
    html += `
      <div class="col-6 col-md-4 col-lg-3">
        <div class="card product-card h-100">
          <div class="product-card-img-wrapper">
            <img src="${item.foto}" class="card-img-top" alt="${item.nama}" loading="lazy">
            <span class="product-badge-category">${item.kategori}</span>
          </div>
          <div class="card-body d-flex flex-direction-column flex-column">
            <div class="product-meta">
              <span>${item.ukuran}</span>
              <span class="badge-condition">${item.kondisi}</span>
            </div>
            <h3 class="card-title">${item.nama}</h3>
            <p class="price mt-auto">${item.harga}</p>
            <button type="button" class="btn btn-outline-dark w-100" onclick="bukaDetailModal(${item.id})">
              Lihat Detail
            </button>
          </div>
        </div>
      </div>
    `;
  });

  container.innerHTML = html;
}

/**
 * Filter produk berdasarkan kata kunci dan kategori
 */
function saringProduk(keyword, kategori) {
  let hasil = produkList.filter(function (item) {
    const cocokNama = item.nama.toLowerCase().includes(keyword);
    const cocokKategori = (kategori === "Semua") || (item.kategori.toLowerCase() === kategori.toLowerCase());
    return cocokNama && cocokKategori;
  });

  tampilkanKatalog(hasil);
}

/**
 * Buka Bootstrap Modal detail produk
 */
function bukaDetailModal(id) {
  const produk = produkList.find(item => item.id === id);
  if (!produk) return;

  document.getElementById("modalFoto").src = produk.foto;
  document.getElementById("modalFoto").alt = produk.nama;
  document.getElementById("modalNama").textContent = produk.nama;
  document.getElementById("modalHarga").textContent = produk.harga;
  document.getElementById("modalKategori").textContent = produk.kategori;
  document.getElementById("modalUkuran").textContent = produk.ukuran;
  document.getElementById("modalKondisi").textContent = produk.kondisi;
  document.getElementById("modalDeskripsi").textContent = produk.deskripsi;

  const modalElement = document.getElementById("detailModal");
  const modalBootstrap = bootstrap.Modal.getOrCreateInstance(modalElement);
  modalBootstrap.show();
}
