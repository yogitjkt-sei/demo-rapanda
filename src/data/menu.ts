/**
 * ============================================================
 *  DATA MENU — mudah diedit.
 *  Tambah/ubah menu cukup dengan menambahkan objek baru.
 * ============================================================
 */

export type KategoriId =
  | "ikan"
  | "seafood"
  | "ayam"
  | "sayuran"
  | "nasi"
  | "minuman"
  | "paket";

export interface Kategori {
  id: KategoriId | "semua";
  label: string;
}

export interface ItemMenu {
  id: string;
  nama: string;
  kategori: KategoriId;
  harga: number;
  deskripsi: string;
  foto: string;
  terlaris?: boolean;
  catatan?: string; // info tambahan di detail, contoh porsi
}

export const KATEGORI: Kategori[] = [
  { id: "semua", label: "Semua Menu" },
  { id: "ikan", label: "Menu Ikan" },
  { id: "seafood", label: "Hidangan Seafood" },
  { id: "ayam", label: "Menu Ayam" },
  { id: "sayuran", label: "Sayuran" },
  { id: "nasi", label: "Nasi & Makanan Utama" },
  { id: "minuman", label: "Minuman" },
  { id: "paket", label: "Paket Keluarga" },
];

/** Pembantu URL foto dari Pexels (optimasi ukuran otomatis) */
const px = (id: number, w = 800, h = 600) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=${w}&h=${h}`;

export const MENU: ItemMenu[] = [
  // ---------- MENU IKAN ----------
  {
    id: "gurame-bakar",
    nama: "Gurame Bakar",
    kategori: "ikan",
    harga: 78000,
    terlaris: true,
    deskripsi:
      "Gurame segar pilihan dibakar di atas arang dengan olesan bumbu kecap manis rempah, disajikan bersama sambal terasi dan lalapan.",
    catatan: "Porsi 2–3 orang • berat ± 700 gram",
    foto: px(37303212),
  },
  {
    id: "gurame-goreng",
    nama: "Gurame Goreng",
    kategori: "ikan",
    harga: 75000,
    deskripsi:
      "Gurame digoreng kering hingga renyah di luar, lembut di dalam, disiram sambal dabu-dabu segar dan perasan jeruk nipis.",
    catatan: "Porsi 2–3 orang • berat ± 700 gram",
    foto: px(37113576),
  },
  {
    id: "nila-bakar",
    nama: "Nila Bakar",
    kategori: "ikan",
    harga: 45000,
    deskripsi:
      "Ikan nila segar dari aquarium dibakar dengan bumbu kuning khas Sunda, harum daun jeruk dan serai.",
    catatan: "Porsi 1–2 orang",
    foto: px(8352785),
  },
  {
    id: "mas-goreng",
    nama: "Ikan Mas Goreng",
    kategori: "ikan",
    harga: 42000,
    deskripsi:
      "Ikan mas digoreng garing dengan bumbu ketumbar, disajikan bersama sambal dadak dan lalapan segar dari kebun.",
    catatan: "Porsi 1–2 orang",
    foto: px(8934972),
  },

  // ---------- SEAFOOD ----------
  {
    id: "udang-saus-padang",
    nama: "Udang Saus Padang",
    kategori: "seafood",
    harga: 62000,
    terlaris: true,
    deskripsi:
      "Udang windu besar dimasak dengan saus Padang pedas gurih, cabai merah, bawang bombay, dan sedikit sentuhan jagung manis.",
    catatan: "Isi 8–10 ekor udang",
    foto: px(699544),
  },
  {
    id: "cumi-goreng-tepung",
    nama: "Cumi Goreng Tepung",
    kategori: "seafood",
    harga: 48000,
    deskripsi:
      "Cumi segar dibalut tepung renyah keemasan, disajikan dengan saus tartar dan irisan lemon segar.",
    foto: px(32153517),
  },
  {
    id: "udang-bakar-madu",
    nama: "Udang Bakar Madu",
    kategori: "seafood",
    harga: 65000,
    deskripsi:
      "Udang bakar dengan olesan madu dan bawang putih, manis gurih dengan aroma bakaran arang yang khas.",
    foto: px(33673917),
  },

  // ---------- MENU AYAM ----------
  {
    id: "ayam-bakar",
    nama: "Ayam Bakar",
    kategori: "ayam",
    harga: 35000,
    terlaris: true,
    deskripsi:
      "Ayam kampung muda diungkep bumbu rempah lalu dibakar hingga kecokelatan, disajikan dengan sambal kecap dan lalapan.",
    foto: px(5704254),
  },
  {
    id: "ayam-penyet",
    nama: "Ayam Penyet",
    kategori: "ayam",
    harga: 30000,
    deskripsi:
      "Ayam goreng dipenyet di atas sambal terasi pedas, lengkap dengan tahu, tempe, dan lalapan segar.",
    foto: px(37090452),
  },

  // ---------- SAYURAN ----------
  {
    id: "tumis-kangkung",
    nama: "Tumis Kangkung",
    kategori: "sayuran",
    harga: 18000,
    deskripsi:
      "Kangkung segar ditumis cepat dengan bawang putih, cabai, dan sedikit terasi — tetap renyah dan hijau.",
    foto: px(7361029),
  },
  {
    id: "sayur-asem",
    nama: "Sayur Asem",
    kategori: "sayuran",
    harga: 15000,
    deskripsi:
      "Sayur asem khas Sunda dengan jagung muda, labu siam, kacang panjang, dan melinjo — segar, asam, dan menggugah selera.",
    foto: px(35041668),
  },

  // ---------- NASI & MAKANAN UTAMA ----------
  {
    id: "nasi-goreng-kampung",
    nama: "Nasi Goreng Kampung",
    kategori: "nasi",
    harga: 28000,
    terlaris: true,
    deskripsi:
      "Nasi goreng bumbu kampung dengan telur, suwiran ayam bakar, kerupuk, dan acar timun. Pedasnya bisa disesuaikan.",
    foto: px(8570300),
  },
  {
    id: "nasi-timbel-komplit",
    nama: "Nasi Timbel Komplit",
    kategori: "nasi",
    harga: 38000,
    deskripsi:
      "Nasi hangat dibungkus daun pisang dengan lauk ikan asin, ayam goreng, tahu tempe, sambal, dan lalapan.",
    foto: px(9042084),
  },
  {
    id: "nasi-liwet-sunda",
    nama: "Nasi Liwet Sunda",
    kategori: "nasi",
    harga: 25000,
    deskripsi:
      "Nasi liwet gurih dengan santan, serai, dan daun salam, disajikan bersama taburan ikan teri dan petai.",
    foto: px(38406056),
  },

  // ---------- MINUMAN ----------
  {
    id: "es-teh-manis",
    nama: "Es Teh Manis",
    kategori: "minuman",
    harga: 7000,
    deskripsi: "Teh melati diseduh pekat, dipadukan gula asli dan es batu.",
    foto: px(12997015),
  },
  {
    id: "es-jeruk",
    nama: "Es Jeruk",
    kategori: "minuman",
    harga: 10000,
    deskripsi: "Perasan jeruk peras segar dengan madu dan es serut.",
    foto: px(6412586),
  },
  {
    id: "es-kelapa-muda",
    nama: "Es Kelapa Muda",
    kategori: "minuman",
    harga: 15000,
    deskripsi:
      "Kelapa muda utuh dengan daging buah lembut, air kelapa asli, dan gula aren cair.",
    foto: px(12580173),
  },
  {
    id: "es-cendol",
    nama: "Es Cendol",
    kategori: "minuman",
    harga: 14000,
    deskripsi:
      "Cendol pandan kenyal dengan santan gurih, gula aren, dan es serut — manisnya pas.",
    foto: px(37013458),
  },
  {
    id: "es-cincau",
    nama: "Es Cincau",
    kategori: "minuman",
    harga: 12000,
    deskripsi:
      "Cincau hitam segar dengan kuah santan dan gula merah, menyegarkan di siang hari.",
    foto: px(8980388),
  },
  {
    id: "lemon-tea",
    nama: "Lemon Tea",
    kategori: "minuman",
    harga: 10000,
    deskripsi: "Teh dingin dengan irisan lemon segar, asam manis menyegarkan.",
    foto: px(37981025),
  },
  {
    id: "kopi-susu",
    nama: "Kopi Susu",
    kategori: "minuman",
    harga: 13000,
    deskripsi:
      "Kopi robusta diseduh segar dengan susu kental dan es batu, bisa disajikan panas.",
    foto: px(4869290),
  },
  {
    id: "wedang-jahe",
    nama: "Wedang Jahe",
    kategori: "minuman",
    harga: 10000,
    deskripsi:
      "Jahe merah dibakar lalu diseduh dengan gula aren dan serai — hangat dan menenangkan.",
    foto: px(34185861),
  },

  // ---------- PAKET ----------
  {
    id: "paket-hemat",
    nama: "Paket Hemat",
    kategori: "paket",
    harga: 45000,
    deskripsi:
      "Nasi putih, ayam penyet, tumis kangkung, tahu tempe, sambal, dan es teh manis. Untuk 1 orang.",
    catatan: "Untuk 1 orang",
    foto: px(37051562),
  },
  {
    id: "paket-keluarga",
    nama: "Paket Keluarga",
    kategori: "paket",
    harga: 185000,
    terlaris: true,
    deskripsi:
      "Gurame bakar, ayam bakar, tumis kangkung, sayur asem, 4 nasi putih, 4 es teh manis, dan kerupuk.",
    catatan: "Untuk 4 orang",
    foto: px(37065020),
  },
  {
    id: "paket-seafood",
    nama: "Paket Seafood",
    kategori: "paket",
    harga: 220000,
    deskripsi:
      "Udang saus Padang, cumi goreng tepung, nila bakar, tumis kangkung, 4 nasi putih, dan 4 lemon tea.",
    catatan: "Untuk 4 orang",
    foto: px(37062602),
  },
  {
    id: "paket-makan-bersama",
    nama: "Paket Makan Bersama",
    kategori: "paket",
    harga: 350000,
    deskripsi:
      "Gurame bakar, udang bakar madu, ayam bakar, 2 tumis kangkung, 2 sayur asem, 8 nasi putih, dan aneka minuman.",
    catatan: "Untuk 8–10 orang",
    foto: px(37333500),
  },
];
