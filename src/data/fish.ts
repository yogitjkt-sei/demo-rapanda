/**
 * ============================================================
 *  DATA PILIH IKAN — jenis ikan & cara pengolahan.
 *  Harga per kilogram mudah diedit di sini.
 * ============================================================
 */

export interface JenisIkan {
  id: string;
  nama: string;
  deskripsi: string;
  hargaPerKg: number;
  foto: string;
  unggulan?: boolean;
}

export type MetodeId = "bakar" | "goreng" | "asammanis" | "padang" | "rica";

export interface MetodeOlah {
  id: MetodeId;
  nama: string;
  deskripsi: string;
}

export const JENIS_IKAN: JenisIkan[] = [
  {
    id: "gurame",
    nama: "Ikan Gurame",
    deskripsi: "Daging tebal dan gurih, duri besar sehingga mudah dinikmati.",
    hargaPerKg: 95000,
    unggulan: true,
    foto: "images/ikan-gurame.jpg",
  },
  {
    id: "nila",
    nama: "Ikan Nila",
    deskripsi: "Daging lembut dengan rasa manis alami, favorit keluarga.",
    hargaPerKg: 65000,
    foto: "images/ikan-nila.jpg",
  },
  {
    id: "bawal",
    nama: "Ikan Bawal",
    deskripsi: "Tekstur padat dan juicy, cocok dibakar maupun digoreng.",
    hargaPerKg: 75000,
    foto: "images/ikan-bawal.jpg",
  },
  {
    id: "mas",
    nama: "Ikan Mas",
    deskripsi: "Ikan air tawar klasik Nusantara, gurih saat digoreng kering.",
    hargaPerKg: 60000,
    foto: "images/ikan-mas.jpg",
  },
  {
    id: "lele",
    nama: "Ikan Lele",
    deskripsi: "Daging lembut tanpa duri halus, disukai segala usia.",
    hargaPerKg: 45000,
    foto: "images/ikan-lele.jpg",
  },
];

export const METODE_OLAH: MetodeOlah[] = [
  {
    id: "bakar",
    nama: "Dibakar",
    deskripsi: "Dibakar di atas arang dengan olesan bumbu kecap rempah.",
  },
  {
    id: "goreng",
    nama: "Digoreng",
    deskripsi: "Digoreng kering hingga renyah, disajikan dengan sambal.",
  },
  {
    id: "asammanis",
    nama: "Asam Manis",
    deskripsi: "Siraman saus asam manis segar dengan nanas dan paprika.",
  },
  {
    id: "padang",
    nama: "Saus Padang",
    deskripsi: "Bumbu pedas gurih khas Minang yang kaya rempah.",
  },
  {
    id: "rica",
    nama: "Rica-Rica",
    deskripsi: "Pedas menyegarkan dengan aroma daun kemangi.",
  },
];

/** Batas perkiraan berat ikan pada simulasi (kg) */
export const BERAT_MIN = 0.5;
export const BERAT_MAX = 3;
