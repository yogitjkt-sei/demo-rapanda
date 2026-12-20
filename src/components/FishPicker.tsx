import { useMemo, useState, type ComponentType } from "react";
import { cn } from "../utils/cn";
import Reveal from "./Reveal";
import {
  IconCheck,
  IconChili,
  IconChiliLeaf,
  IconDrop,
  IconFish,
  IconFlame,
  IconLeaf,
  IconPan,
  IconScale,
  IconStar,
  IconWave,
  IconWhatsApp,
  WaveDivider,
} from "./Icons";
import { BERAT_MAX, BERAT_MIN, JENIS_IKAN, METODE_OLAH, type MetodeId } from "../data/fish";
import { formatBerat, formatRupiah } from "../utils/format";
import { waLink } from "../data/restaurant";

const IKON_METODE: Record<MetodeId, ComponentType<{ className?: string }>> = {
  bakar: IconFlame,
  goreng: IconPan,
  asammanis: IconDrop,
  padang: IconChili,
  rica: IconChiliLeaf,
};

const GELEMBUNG = [
  { kiri: "6%", ukuran: 14, durasi: 11, jeda: 0 },
  { kiri: "14%", ukuran: 8, durasi: 9, jeda: 2.4 },
  { kiri: "26%", ukuran: 18, durasi: 14, jeda: 1 },
  { kiri: "38%", ukuran: 10, durasi: 10, jeda: 4 },
  { kiri: "52%", ukuran: 22, durasi: 16, jeda: 0.6 },
  { kiri: "64%", ukuran: 9, durasi: 9.5, jeda: 3.2 },
  { kiri: "76%", ukuran: 15, durasi: 12.5, jeda: 5 },
  { kiri: "88%", ukuran: 11, durasi: 10.5, jeda: 1.8 },
  { kiri: "95%", ukuran: 7, durasi: 8.5, jeda: 6 },
];

function KepalaLangkah({
  nomor,
  judul,
  keterangan,
  selesai,
}: {
  nomor: number;
  judul: string;
  keterangan: string;
  selesai: boolean;
}) {
  return (
    <div className="mb-5 flex items-center gap-3.5">
      <span
        className={cn(
          "flex size-10 shrink-0 items-center justify-center rounded-full font-display text-lg font-bold transition-all duration-300",
          selesai ? "bg-daun text-hutan-gelap" : "border border-awan/25 bg-hutan-tua text-krem"
        )}
      >
        {selesai ? <IconCheck className="size-5" /> : nomor}
      </span>
      <div>
        <h3 className="font-display text-xl font-bold text-awan sm:text-2xl">{judul}</h3>
        <p className="text-xs text-krem/60">{keterangan}</p>
      </div>
    </div>
  );
}

export default function FishPicker() {
  const [ikanId, setIkanId] = useState<string | null>(null);
  const [metodeId, setMetodeId] = useState<MetodeId | null>(null);
  const [berat, setBerat] = useState(1);

  const ikan = useMemo(() => JENIS_IKAN.find((i) => i.id === ikanId) ?? null, [ikanId]);
  const metode = useMemo(() => METODE_OLAH.find((m) => m.id === metodeId) ?? null, [metodeId]);
  const estimasi = ikan ? Math.round(ikan.hargaPerKg * berat) : 0;
  const lengkap = Boolean(ikan && metode);

  const pilihIkan = (id: string) => {
    setIkanId(id);
    setMetodeId(null); // pilih ulang ikan mereset cara olah
  };

  const pesanWA = waLink(
    `Halo Saung Banyu! Saya ingin memesan ikan dari aquarium:\n` +
      `• Ikan: ${ikan?.nama ?? "-"}\n` +
      `• Cara olah: ${metode?.nama ?? "-"}\n` +
      `• Perkiraan berat: ${formatBerat(berat)}\n` +
      `Mohon info ketersediaan hari ini. Terima kasih!`
  );

  return (
    <section
      id="pilih-ikan"
      className="relative scroll-mt-28 overflow-hidden bg-hutan-gelap py-28 sm:py-32"
    >
      {/* Pembatas gelombang atas & bawah */}
      <WaveDivider fill="#F5F1E8" flip className="absolute left-0 top-0 h-12 w-full sm:h-16" />
      <WaveDivider fill="#F5F1E8" className="absolute bottom-0 left-0 h-12 w-full sm:h-16" />

      {/* Gelembung udara lembut */}
      <div className="absolute inset-0" aria-hidden="true">
        {GELEMBUNG.map((g, i) => (
          <span
            key={i}
            className="bubble"
            style={{
              left: g.kiri,
              width: g.ukuran,
              height: g.ukuran,
              animationDuration: `${g.durasi}s`,
              animationDelay: `${g.jeda}s`,
            }}
          />
        ))}
        <div className="absolute -top-32 right-[-10%] size-[26rem] rounded-full bg-hutan/50 blur-3xl" />
        <div className="absolute bottom-[-20%] left-[-8%] size-[22rem] rounded-full bg-daun/10 blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-6xl px-6 sm:px-8">
        {/* Kepala bagian */}
        <Reveal className="max-w-2xl">
          <p className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.28em] text-daun">
            <IconWave className="size-5" />
            Pengalaman Unggulan
            <span className="h-px w-14 bg-daun/40" />
          </p>
          <h2 className="mt-4 font-display text-4xl font-bold leading-tight text-awan sm:text-5xl">
            Pilih Ikan Segarmu,{" "}
            <em className="italic text-daun">Kami Siapkan Hidangannya!</em>
          </h2>
          <p className="mt-4 leading-relaxed text-krem/70">
            Nikmati pengalaman memilih ikan segar langsung dari aquarium kami.
            Tentukan jenis ikan dan cara pengolahan sesuai selera — simulasikan
            pesananmu di bawah ini.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-10 lg:grid-cols-[1fr_23rem] lg:gap-12">
          {/* Langkah pemilihan */}
          <div className="space-y-12">
            {/* Langkah 1 — jenis ikan */}
            <Reveal>
              <KepalaLangkah
                nomor={1}
                judul="Pilih Jenis Ikan"
                keterangan="Lima jenis ikan air tawar segar tersedia di aquarium utama"
                selesai={Boolean(ikan)}
              />
              <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                {JENIS_IKAN.map((j) => {
                  const aktif = ikanId === j.id;
                  return (
                    <button
                      key={j.id}
                      type="button"
                      onClick={() => pilihIkan(j.id)}
                      aria-pressed={aktif}
                      className={cn(
                        "group overflow-hidden rounded-xl border-2 text-left transition-all duration-300",
                        aktif
                          ? "border-daun bg-hutan-tua shadow-lg shadow-hutan-gelap/40"
                          : "border-awan/10 bg-hutan-tua/40 hover:-translate-y-1 hover:border-daun/50"
                      )}
                    >
                      <div className="relative h-32 overflow-hidden">
                        <img
                          src={j.foto}
                          alt={`${j.nama} berenang di aquarium`}
                          loading="lazy"
                          decoding="async"
                          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                        />
                        {j.unggulan && (
                          <span className="absolute left-3 top-3 inline-flex items-center gap-1 rounded-full bg-kayu px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-awan shadow-md">
                            <IconStar className="size-3" />
                            Paling Diminati
                          </span>
                        )}
                        <span
                          className={cn(
                            "absolute right-3 top-3 flex size-7 items-center justify-center rounded-full border-2 transition-all duration-300",
                            aktif
                              ? "border-daun bg-daun text-hutan-gelap"
                              : "border-awan/50 bg-hutan-gelap/40 text-transparent"
                          )}
                        >
                          <IconCheck className="size-4" />
                        </span>
                      </div>
                      <div className="p-4">
                        <div className="flex items-baseline justify-between gap-2">
                          <h4 className="font-display text-base font-bold text-awan">
                            {j.nama}
                          </h4>
                        </div>
                        <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-krem/55">
                          {j.deskripsi}
                        </p>
                        <p className="mt-2.5 text-sm font-bold text-daun">
                          {formatRupiah(j.hargaPerKg)}
                          <span className="font-medium text-krem/50"> /kg</span>
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </Reveal>

            {/* Langkah 2 — cara olah */}
            <Reveal>
              <KepalaLangkah
                nomor={2}
                judul="Pilih Cara Pengolahan"
                keterangan={
                  ikan
                    ? `Cara terbaik menikmati ${ikan.nama.toLowerCase()} sesuai seleramu`
                    : "Pilih jenis ikan terlebih dahulu pada langkah 1"
                }
                selesai={Boolean(metode)}
              />
              <div
                className={cn(
                  "grid grid-cols-2 gap-3 transition-opacity duration-300 sm:grid-cols-3 xl:grid-cols-5",
                  !ikan && "pointer-events-none opacity-40"
                )}
              >
                {METODE_OLAH.map((m) => {
                  const Ikon = IKON_METODE[m.id];
                  const aktif = metodeId === m.id;
                  return (
                    <button
                      key={m.id}
                      type="button"
                      onClick={() => setMetodeId(m.id)}
                      aria-pressed={aktif}
                      title={m.deskripsi}
                      className={cn(
                        "flex flex-col items-center gap-2 rounded-xl border-2 px-3 py-4 text-center transition-all duration-300",
                        aktif
                          ? "border-daun bg-daun text-hutan-gelap shadow-lg shadow-hutan-gelap/40"
                          : "border-awan/10 bg-hutan-tua/40 text-krem hover:-translate-y-1 hover:border-daun/50"
                      )}
                    >
                      <Ikon className={cn("size-7", aktif ? "text-hutan-gelap" : "text-daun")} />
                      <span className="text-sm font-semibold">{m.nama}</span>
                      <span
                        className={cn(
                          "text-[10px] leading-snug",
                          aktif ? "text-hutan-gelap/70" : "text-krem/45"
                        )}
                      >
                        {m.deskripsi}
                      </span>
                    </button>
                  );
                })}
              </div>
            </Reveal>

            {/* Langkah 3 — perkiraan berat */}
            <Reveal>
              <KepalaLangkah
                nomor={3}
                judul="Perkirakan Beratnya"
                keterangan="Geser untuk memperkirakan berat ikan yang kamu inginkan"
                selesai={Boolean(ikan)}
              />
              <div
                className={cn(
                  "rounded-xl border border-awan/10 bg-hutan-tua/40 p-6 transition-opacity duration-300",
                  !ikan && "pointer-events-none opacity-40"
                )}
              >
                <div className="flex items-end justify-between">
                  <label htmlFor="slider-berat" className="text-sm font-medium text-krem/80">
                    Perkiraan berat ikan
                  </label>
                  <span className="font-display text-3xl font-bold text-daun">
                    {formatBerat(berat)}
                  </span>
                </div>
                <input
                  id="slider-berat"
                  type="range"
                  min={BERAT_MIN}
                  max={BERAT_MAX}
                  step={0.1}
                  value={berat}
                  onChange={(e) => setBerat(Number(e.target.value))}
                  className="mt-4 w-full"
                  style={{ accentColor: "#A9C7A0" }}
                />
                <div className="mt-2 flex justify-between text-xs text-krem/45">
                  <span>{formatBerat(BERAT_MIN)}</span>
                  <span>{formatBerat((BERAT_MIN + BERAT_MAX) / 2)}</span>
                  <span>{formatBerat(BERAT_MAX)}</span>
                </div>
                <p className="mt-4 flex items-start gap-2 text-xs leading-relaxed text-krem/55">
                  <IconScale className="mt-0.5 size-4 shrink-0 text-daun" />
                  Berat di atas hanya perkiraan. Penimbangan dilakukan langsung di
                  restoran sebelum ikan diolah.
                </p>
              </div>
            </Reveal>
          </div>

          {/* Ringkasan pesanan */}
          <Reveal delay={150} className="lg:sticky lg:top-28 lg:self-start">
            <div className="overflow-hidden rounded-t-[7rem] rounded-b-2xl border-4 border-awan/10">
              <img
                src="images/aquarium-besar.jpg"
                alt="Aquarium besar berisi ikan hidup di pendopo Saung Banyu"
                loading="lazy"
                decoding="async"
                className="h-52 w-full object-cover"
              />
            </div>

            <div className="mt-5 rounded-2xl border border-awan/15 bg-hutan-tua/70 p-6 backdrop-blur-sm">
              <h3 className="font-display text-xl font-bold text-awan">
                Ringkasan Pilihanmu
              </h3>

              {ikan ? (
                <div className="mt-5 space-y-4">
                  <div className="flex items-center gap-3.5">
                    <img
                      src={ikan.foto}
                      alt={ikan.nama}
                      className="size-16 rounded-xl border-2 border-daun/40 object-cover"
                    />
                    <div>
                      <p className="font-display text-lg font-bold leading-tight text-awan">
                        {ikan.nama}
                      </p>
                      <p className="text-xs text-krem/55">
                        {formatRupiah(ikan.hargaPerKg)} per kilogram
                      </p>
                    </div>
                  </div>

                  <dl className="space-y-2.5 border-t border-awan/10 pt-4 text-sm">
                    <div className="flex justify-between gap-3">
                      <dt className="text-krem/55">Cara olah</dt>
                      <dd className="font-semibold text-awan">
                        {metode ? metode.nama : <span className="text-krem/40">Belum dipilih</span>}
                      </dd>
                    </div>
                    <div className="flex justify-between gap-3">
                      <dt className="text-krem/55">Perkiraan berat</dt>
                      <dd className="font-semibold text-awan">{formatBerat(berat)}</dd>
                    </div>
                    <div className="flex items-baseline justify-between gap-3 border-t border-awan/10 pt-3">
                      <dt className="text-krem/55">Estimasi harga ikan</dt>
                      <dd className="font-display text-2xl font-bold text-daun">
                        {formatRupiah(estimasi)}
                      </dd>
                    </div>
                  </dl>

                  <p className="flex items-start gap-2 rounded-lg bg-hutan-gelap/70 p-3 text-[11px] leading-relaxed text-krem/60">
                    <IconFish className="mt-0.5 size-4 shrink-0 text-daun" />
                    Pemilihan ikan dilakukan langsung di aquarium restoran. Harga
                    akhir menyesuaikan berat ikan sebenarnya saat ditimbang.
                  </p>
                </div>
              ) : (
                <div className="mt-5 flex flex-col items-center gap-3 rounded-xl border border-dashed border-awan/20 px-4 py-8 text-center">
                  <IconFish className="size-10 text-daun/60" />
                  <p className="text-sm leading-relaxed text-krem/55">
                    Silakan pilih ikan kesukaanmu pada{" "}
                    <span className="font-semibold text-krem/80">Langkah 1</span>, lalu
                    tentukan cara pengolahannya.
                  </p>
                </div>
              )}

              <div className="mt-6 space-y-3">
                <a
                  href={lengkap ? pesanWA : "#pilih-ikan"}
                  target={lengkap ? "_blank" : undefined}
                  rel="noreferrer"
                  aria-disabled={!lengkap}
                  className={cn(
                    "flex items-center justify-center gap-2.5 rounded-full px-6 py-3.5 text-sm font-semibold transition-all duration-300",
                    lengkap
                      ? "bg-daun text-hutan-gelap shadow-lg shadow-hutan-gelap/50 hover:-translate-y-0.5 hover:bg-awan"
                      : "cursor-not-allowed bg-awan/10 text-krem/40"
                  )}
                >
                  <IconWhatsApp className="size-5" />
                  {lengkap ? "Pesan via WhatsApp" : "Lengkapi Pilihanmu Dulu"}
                </a>
                <p className="flex items-center justify-center gap-2 text-center text-[11px] text-krem/45">
                  <IconLeaf className="size-3.5 text-daun/70" />
                  Gratis nasi hangat &amp; sambal untuk setiap olahan ikan
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
