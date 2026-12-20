import { useState, type FormEvent } from "react";
import { cn } from "../utils/cn";
import Reveal from "./Reveal";
import {
  IconArrowRight,
  IconCalendar,
  IconCheck,
  IconClock,
  IconLeaf,
  IconMail,
  IconMapPin,
  IconNote,
  IconPhone,
  IconUsers,
  IconWhatsApp,
} from "./Icons";
import { RESTO, waLink } from "../data/restaurant";
import { formatTanggal, tanggalHariIni } from "../utils/format";

const PILIHAN_JAM = [
  "10:00", "11:00", "12:00", "13:00", "14:00", "15:00",
  "16:00", "17:00", "18:00", "19:00", "20:00",
];

interface Formulir {
  nama: string;
  tanggal: string;
  jam: string;
  jumlah: string;
  catatan: string;
}

const KOSONG: Formulir = { nama: "", tanggal: "", jam: "", jumlah: "", catatan: "" };

type Galat = Partial<Record<keyof Formulir, string>>;

const gayaInput =
  "w-full rounded-lg border border-kayu/25 bg-krem/60 px-4 py-3 text-sm text-hutan-gelap placeholder:text-hutan/35 outline-none transition-all duration-300 focus:border-hutan focus:bg-awan focus:ring-2 focus:ring-daun/50";

export default function Reservation() {
  const [form, setForm] = useState<Formulir>(KOSONG);
  const [galat, setGalat] = useState<Galat>({});
  const [terkirim, setTerkirim] = useState(false);

  const ubah = (kunci: keyof Formulir, nilai: string) => {
    setForm((f) => ({ ...f, [kunci]: nilai }));
    setGalat((g) => ({ ...g, [kunci]: undefined }));
  };

  const kirim = (e: FormEvent) => {
    e.preventDefault();
    const g: Galat = {};
    if (form.nama.trim().length < 3) g.nama = "Mohon isi nama lengkap Anda (minimal 3 huruf).";
    if (!form.tanggal) g.tanggal = "Silakan pilih tanggal kunjungan.";
    else if (form.tanggal < tanggalHariIni()) g.tanggal = "Tanggal tidak boleh di masa lalu.";
    if (!form.jam) g.jam = "Silakan pilih jam kunjungan.";
    const orang = Number(form.jumlah);
    if (!form.jumlah || Number.isNaN(orang) || orang < 1 || orang > 40)
      g.jumlah = "Isi jumlah orang antara 1 hingga 40.";

    if (Object.keys(g).length > 0) {
      setGalat(g);
      return;
    }
    setTerkirim(true);
  };

  const tautanWA = waLink(
    `Halo Saung Banyu! Saya ingin melakukan reservasi meja:\n` +
      `• Nama: ${form.nama}\n` +
      `• Tanggal: ${formatTanggal(form.tanggal)}\n` +
      `• Jam: ${form.jam}\n` +
      `• Jumlah: ${form.jumlah} orang\n` +
      (form.catatan ? `• Catatan: ${form.catatan}\n` : "") +
      `Mohon konfirmasinya. Terima kasih!`
  );

  return (
    <section id="lokasi" className="relative scroll-mt-28 bg-krem py-24 sm:py-28">
      <IconLeaf className="absolute right-[-3rem] top-14 size-56 rotate-[30deg] text-daun/15" />

      <div className="relative mx-auto max-w-6xl px-6 sm:px-8">
        <Reveal className="max-w-2xl">
          <p className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.28em] text-kayu">
            <IconLeaf className="size-5 text-daun-tua" />
            Lokasi &amp; Reservasi
            <span className="h-px w-14 bg-kayu/40" />
          </p>
          <h2 className="mt-4 font-display text-4xl font-bold leading-tight text-hutan-gelap sm:text-5xl">
            Kami Menantikan <em className="italic text-hutan">Kedatangan Anda</em>
          </h2>
          <p className="mt-4 leading-relaxed text-hutan/75">
            Reservasi disarankan pada akhir pekan dan hari libur agar saung favorit
            Anda tetap tersedia. Tim kami akan mengonfirmasi melalui WhatsApp.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-10 lg:grid-cols-5">
          {/* Informasi lokasi */}
          <Reveal className="space-y-5 lg:col-span-2">
            <div className="rounded-xl border border-kayu/15 bg-awan p-6 shadow-sm transition-shadow hover:shadow-md">
              <h3 className="flex items-center gap-2.5 font-display text-lg font-bold text-hutan-gelap">
                <IconMapPin className="size-5 text-kayu" />
                Alamat Restoran
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-hutan/75">{RESTO.alamat}</p>
              <a
                href={RESTO.petaUrl}
                target="_blank"
                rel="noreferrer"
                className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-hutan underline decoration-daun decoration-2 underline-offset-4 hover:text-hutan-tua"
              >
                Buka di Google Maps
                <IconArrowRight className="size-4" />
              </a>
            </div>

            <div className="rounded-xl border border-kayu/15 bg-awan p-6 shadow-sm transition-shadow hover:shadow-md">
              <h3 className="flex items-center gap-2.5 font-display text-lg font-bold text-hutan-gelap">
                <IconClock className="size-5 text-kayu" />
                Jam Operasional
              </h3>
              <ul className="mt-3 space-y-2.5">
                {RESTO.jamOperasional.map((j) => (
                  <li key={j.hari} className="flex items-center justify-between gap-4 text-sm">
                    <span className="text-hutan/75">{j.hari}</span>
                    <span className="font-semibold text-hutan-gelap">{j.jam}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-3 border-t border-krem-tua pt-3 text-xs text-hutan/55">
                Dapur menerima pesanan terakhir 30 menit sebelum waktu tutup.
              </p>
            </div>

            <div className="rounded-xl border border-kayu/15 bg-awan p-6 shadow-sm transition-shadow hover:shadow-md">
              <h3 className="flex items-center gap-2.5 font-display text-lg font-bold text-hutan-gelap">
                <IconPhone className="size-5 text-kayu" />
                Kontak &amp; Reservasi
              </h3>
              <ul className="mt-3 space-y-2.5 text-sm text-hutan/75">
                <li className="flex items-center gap-2.5">
                  <IconWhatsApp className="size-4 shrink-0 text-daun-tua" />
                  {RESTO.whatsappTampilan}
                </li>
                <li className="flex items-center gap-2.5">
                  <IconPhone className="size-4 shrink-0 text-daun-tua" />
                  {RESTO.telepon}
                </li>
                <li className="flex items-center gap-2.5">
                  <IconMail className="size-4 shrink-0 text-daun-tua" />
                  {RESTO.email}
                </li>
              </ul>
              <a
                href={waLink("Halo Saung Banyu! Saya ingin melakukan reservasi meja. Terima kasih.")}
                target="_blank"
                rel="noreferrer"
                className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-full bg-hutan px-5 py-3 text-sm font-semibold text-krem transition-all duration-300 hover:-translate-y-0.5 hover:bg-hutan-tua"
              >
                <IconWhatsApp className="size-4" />
                Chat WhatsApp Sekarang
              </a>
            </div>

            <iframe
              title="Peta lokasi Saung Banyu di Google Maps"
              src={RESTO.petaEmbed}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-64 w-full rounded-xl border border-kayu/20 shadow-sm"
            />
          </Reveal>

          {/* Formulir reservasi */}
          <Reveal delay={150} className="lg:col-span-3">
            <div className="h-full rounded-2xl border border-kayu/15 bg-awan p-7 shadow-lg shadow-hutan/10 sm:p-9">
              {!terkirim ? (
                <form onSubmit={kirim} noValidate>
                  <h3 className="font-display text-2xl font-bold text-hutan-gelap">
                    Formulir Reservasi Meja
                  </h3>
                  <p className="mt-2 text-sm text-hutan/65">
                    Isi data di bawah ini — tanpa biaya apa pun.
                  </p>

                  <div className="mt-7 grid gap-5 sm:grid-cols-2">
                    <div className="sm:col-span-2">
                      <label htmlFor="nama" className="mb-1.5 block text-sm font-medium text-hutan-gelap">
                        Nama Pelanggan
                      </label>
                      <div className="relative">
                        <IconUsers className="pointer-events-none absolute left-3.5 top-1/2 size-4.5 -translate-y-1/2 text-kayu/60" />
                        <input
                          id="nama"
                          type="text"
                          value={form.nama}
                          onChange={(e) => ubah("nama", e.target.value)}
                          placeholder="Contoh: Ratna Dewi"
                          className={cn(gayaInput, "pl-10", galat.nama && "border-bata focus:border-bata focus:ring-bata/30")}
                        />
                      </div>
                      {galat.nama && <p className="mt-1.5 text-xs text-bata">{galat.nama}</p>}
                    </div>

                    <div>
                      <label htmlFor="tanggal" className="mb-1.5 block text-sm font-medium text-hutan-gelap">
                        Tanggal Kunjungan
                      </label>
                      <div className="relative">
                        <IconCalendar className="pointer-events-none absolute left-3.5 top-1/2 size-4.5 -translate-y-1/2 text-kayu/60" />
                        <input
                          id="tanggal"
                          type="date"
                          min={tanggalHariIni()}
                          value={form.tanggal}
                          onChange={(e) => ubah("tanggal", e.target.value)}
                          className={cn(gayaInput, "pl-10", galat.tanggal && "border-bata focus:border-bata focus:ring-bata/30")}
                        />
                      </div>
                      {galat.tanggal && <p className="mt-1.5 text-xs text-bata">{galat.tanggal}</p>}
                    </div>

                    <div>
                      <label htmlFor="jam" className="mb-1.5 block text-sm font-medium text-hutan-gelap">
                        Jam Kunjungan
                      </label>
                      <div className="relative">
                        <IconClock className="pointer-events-none absolute left-3.5 top-1/2 size-4.5 -translate-y-1/2 text-kayu/60" />
                        <select
                          id="jam"
                          value={form.jam}
                          onChange={(e) => ubah("jam", e.target.value)}
                          className={cn(gayaInput, "appearance-none pl-10", galat.jam && "border-bata focus:border-bata focus:ring-bata/30")}
                        >
                          <option value="">Pilih jam…</option>
                          {PILIHAN_JAM.map((j) => (
                            <option key={j} value={j}>
                              {j.replace(":", ".")} WIB
                            </option>
                          ))}
                        </select>
                      </div>
                      {galat.jam && <p className="mt-1.5 text-xs text-bata">{galat.jam}</p>}
                    </div>

                    <div className="sm:col-span-2">
                      <label htmlFor="jumlah" className="mb-1.5 block text-sm font-medium text-hutan-gelap">
                        Jumlah Orang
                      </label>
                      <div className="relative">
                        <IconUsers className="pointer-events-none absolute left-3.5 top-1/2 size-4.5 -translate-y-1/2 text-kayu/60" />
                        <input
                          id="jumlah"
                          type="number"
                          min={1}
                          max={40}
                          value={form.jumlah}
                          onChange={(e) => ubah("jumlah", e.target.value)}
                          placeholder="Contoh: 6"
                          className={cn(gayaInput, "pl-10", galat.jumlah && "border-bata focus:border-bata focus:ring-bata/30")}
                        />
                      </div>
                      {galat.jumlah && <p className="mt-1.5 text-xs text-bata">{galat.jumlah}</p>}
                    </div>

                    <div className="sm:col-span-2">
                      <label htmlFor="catatan" className="mb-1.5 block text-sm font-medium text-hutan-gelap">
                        Catatan Tambahan <span className="text-hutan/45">(opsional)</span>
                      </label>
                      <div className="relative">
                        <IconNote className="pointer-events-none absolute left-3.5 top-3.5 size-4.5 text-kayu/60" />
                        <textarea
                          id="catatan"
                          rows={3}
                          value={form.catatan}
                          onChange={(e) => ubah("catatan", e.target.value)}
                          placeholder="Contoh: minta saung lesehan dekat kolam, ada kursi anak…"
                          className={cn(gayaInput, "resize-none pl-10")}
                        />
                      </div>
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="group mt-7 inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-hutan px-7 py-3.5 text-sm font-semibold text-krem shadow-md shadow-hutan/25 transition-all duration-300 hover:-translate-y-0.5 hover:bg-hutan-tua"
                  >
                    Kirim Reservasi
                    <IconArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
                  </button>
                  <p className="mt-3.5 text-center text-xs text-hutan/55">
                    Reservasi Anda akan dikonfirmasi melalui WhatsApp oleh tim kami
                    pada jam operasional.
                  </p>
                </form>
              ) : (
                <div className="animate-modal-in flex h-full flex-col items-center justify-center py-8 text-center">
                  <span className="flex size-20 items-center justify-center rounded-full bg-daun/70 text-hutan-gelap">
                    <IconCheck className="size-10" />
                  </span>
                  <h3 className="mt-6 font-display text-3xl font-bold text-hutan-gelap">
                    Reservasi Terkirim!
                  </h3>
                  <p className="mt-3 max-w-md text-sm leading-relaxed text-hutan/70">
                    Terima kasih, <span className="font-semibold">{form.nama}</span>. Ringkasan
                    reservasi Anda:
                  </p>

                  <dl className="mt-6 w-full max-w-sm space-y-2.5 rounded-xl border border-kayu/20 bg-krem/60 p-5 text-left text-sm">
                    <div className="flex justify-between gap-4">
                      <dt className="text-hutan/60">Tanggal</dt>
                      <dd className="text-right font-semibold text-hutan-gelap">
                        {formatTanggal(form.tanggal)}
                      </dd>
                    </div>
                    <div className="flex justify-between gap-4">
                      <dt className="text-hutan/60">Jam</dt>
                      <dd className="font-semibold text-hutan-gelap">{form.jam.replace(":", ".")} WIB</dd>
                    </div>
                    <div className="flex justify-between gap-4">
                      <dt className="text-hutan/60">Jumlah</dt>
                      <dd className="font-semibold text-hutan-gelap">{form.jumlah} orang</dd>
                    </div>
                    {form.catatan && (
                      <div className="flex justify-between gap-4">
                        <dt className="text-hutan/60">Catatan</dt>
                        <dd className="text-right font-semibold text-hutan-gelap">{form.catatan}</dd>
                      </div>
                    )}
                  </dl>

                  <div className="mt-7 flex flex-wrap justify-center gap-3">
                    <a
                      href={tautanWA}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 rounded-full bg-daun-tua px-6 py-3 text-sm font-semibold text-awan shadow-md transition-all duration-300 hover:-translate-y-0.5 hover:bg-hutan"
                    >
                      <IconWhatsApp className="size-4" />
                      Konfirmasi via WhatsApp
                    </a>
                    <button
                      type="button"
                      onClick={() => {
                        setForm(KOSONG);
                        setTerkirim(false);
                      }}
                      className="inline-flex items-center gap-2 rounded-full border border-kayu/30 px-6 py-3 text-sm font-semibold text-kayu transition-colors hover:bg-krem"
                    >
                      Buat Reservasi Baru
                    </button>
                  </div>
                </div>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
