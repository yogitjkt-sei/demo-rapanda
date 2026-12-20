/**
 * ============================================================
 *  KONTEN GALERI & ULASAN — mudah diedit.
 *  Catatan: ulasan di bawah adalah contoh untuk demonstrasi.
 * ============================================================
 */

const px = (id: number, w = 900, h = 700) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=${w}&h=${h}`;

export interface FotoGaleri {
  src: string;
  keterangan: string;
}

export const GALERI: FotoGaleri[] = [
  { src: "images/hero-saung.jpg", keterangan: "Tampilan Luar Saung Bambu" },
  { src: "images/aquarium-besar.jpg", keterangan: "Aquarium Ikan Hidup" },
  { src: px(6875317, 900, 1100), keterangan: "Pendopo Bambu & Langit Kayu" },
  { src: px(6130075, 900, 700), keterangan: "Teras Makan Bernuansa Tropis" },
  { src: px(36425664, 900, 700), keterangan: "Area Makan Keluarga" },
  { src: px(3054690, 900, 1100), keterangan: "Dapur Terbuka & Proses Memasak" },
  { src: px(37106136, 900, 700), keterangan: "Sajian Hidangan Nusantara" },
  { src: px(15530577, 900, 750), keterangan: "Saung Teduh di Tepi Kolam" },
];

export interface Ulasan {
  nama: string;
  kota: string;
  rating: number; // 1–5
  komentar: string;
  unggulan?: boolean;
}

/** KONTEN DEMONSTRASI — bukan ulasan pelanggan sebenarnya */
export const ULASAN: Ulasan[] = [
  {
    nama: "Ratna Dewi",
    kota: "Jakarta Selatan",
    rating: 5,
    unggulan: true,
    komentar:
      "Gurame bakarnya juara! Anak-anak senang sekali bisa memilih ikan langsung dari aquarium sebelum dimasak. Suasananya adem, seperti makan di kampung sendiri.",
  },
  {
    nama: "Budi Santoso",
    kota: "Bogor",
    rating: 5,
    komentar:
      "Pengalaman unik yang tidak ada di restoran lain. Ikannya benar-benar hidup dan segar, sambalnya nendang, pelayanannya ramah dan cepat.",
  },
  {
    nama: "Keluarga Hermawan",
    kota: "Depok",
    rating: 4,
    komentar:
      "Paket keluarganya sangat worth it untuk rombongan. Saung bambunya nyaman untuk lesehan, hanya saja akhir pekan cukup ramai — sebaiknya reservasi dulu.",
  },
  {
    nama: "Andi Pratama",
    kota: "Bandung",
    rating: 5,
    komentar:
      "Udang saus padangnya mantap, bumbunya meresap sampai ke dalam. Tempatnya Instagramable dengan sentuhan tradisional yang elegan. Pasti kembali lagi!",
  },
];

export const CATATAN_ULASAN =
  "Seluruh nama dan ulasan pada bagian ini merupakan contoh konten untuk keperluan demonstrasi desain, bukan ulasan pelanggan sebenarnya.";
