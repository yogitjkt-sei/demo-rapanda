/**
 * ============================================================
 *  DATA UTAMA RESTORAN — mudah diedit
 *  Ganti nomor WhatsApp, alamat, dan jam operasional di sini.
 * ============================================================
 */
export const RESTO = {
  nama: "Saung Banyu",
  slogan: "Restoran Nusantara Modern Tropis",
  deskripsi:
    "Perpaduan warung makan tradisional khas Indonesia dengan nuansa bambu, kayu, dan tanaman hijau — serta aquarium besar berisi ikan hidup yang bisa Anda pilih sendiri.",

  // Nomor WhatsApp dalam format internasional tanpa tanda "+" atau spasi
  whatsapp: "6281234567890",
  whatsappTampilan: "+62 812-3456-7890",

  telepon: "(0251) 825-0088",
  email: "halo@saungbanyu.id",
  alamat: "Jl. Raya Puncak No. 88, Cisarua, Bogor, Jawa Barat 16750",

  // Tautan Google Maps (dapat diganti dengan titik lokasi asli)
  petaUrl:
    "https://www.google.com/maps/search/?api=1&query=Jl.+Raya+Puncak+Cisarua+Bogor",
  petaEmbed:
    "https://www.google.com/maps?q=Jl.%20Raya%20Puncak%2C%20Cisarua%2C%20Bogor&output=embed",

  jamOperasional: [
    { hari: "Senin – Jumat", jam: "10.00 – 21.00" },
    { hari: "Sabtu", jam: "09.00 – 22.00" },
    { hari: "Minggu & Hari Libur", jam: "09.00 – 22.00" },
  ],

  sosialMedia: [
    { nama: "Instagram", akun: "@saungbanyu.id", url: "#" },
    { nama: "Facebook", akun: "Saung Banyu", url: "#" },
    { nama: "TikTok", akun: "@saungbanyu", url: "#" },
  ],
};

/** Buat tautan WhatsApp dengan pesan otomatis */
export function waLink(pesan: string): string {
  return `https://wa.me/${RESTO.whatsapp}?text=${encodeURIComponent(pesan)}`;
}

/** Tautan WhatsApp default (tombol melayang, navbar, dsb.) */
export const WA_DEFAULT = waLink(
  "Halo Saung Banyu! Saya ingin bertanya tentang menu dan ketersediaan meja hari ini. Terima kasih."
);
