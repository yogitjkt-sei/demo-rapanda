/** Format angka menjadi Rupiah, contoh: 78000 -> "Rp 78.000" */
export function formatRupiah(angka: number): string {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(angka);
}

/** Format berat dengan koma desimal ala Indonesia, contoh: 1.5 -> "1,5 kg" */
export function formatBerat(kg: number): string {
  return `${kg.toFixed(1).replace(".", ",")} kg`;
}

/** Format tanggal ISO (yyyy-mm-dd) menjadi format panjang Bahasa Indonesia */
export function formatTanggal(iso: string): string {
  if (!iso) return "-";
  const d = new Date(`${iso}T00:00:00`);
  return new Intl.DateTimeFormat("id-ID", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(d);
}

/** Ambil tanggal hari ini (yyyy-mm-dd) untuk batas minimal form reservasi */
export function tanggalHariIni(): string {
  const d = new Date();
  const b = d.getMonth() + 1;
  const t = d.getDate();
  return `${d.getFullYear()}-${b < 10 ? `0${b}` : b}-${t < 10 ? `0${t}` : t}`;
}
