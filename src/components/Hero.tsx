import { useEffect, useState } from "react";
import { IconArrowRight, IconFish, IconLeaf, IconWave, WaveDivider } from "./Icons";

function Awan({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 220 90" aria-hidden="true" className={className} fill="currentColor">
      <path d="M32 72c-15 0-27-10-27-24 0-13 10-23 23-24C33 9 46 0 61 0c17 0 32 11 35 26 3-1 7-2 10-2 13 0 24 9 26 21 11 2 20 11 20 22 0 13-11 24-24 24H32Z" />
    </svg>
  );
}

function DaunMelayang({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 60 60" aria-hidden="true" className={className} fill="currentColor">
      <path d="M8 52C8 26 26 8 52 8c0 26-18 44-44 44Zm4-4C20 38 32 26 48 12 34 28 22 40 12 48Z" />
    </svg>
  );
}

const STATISTIK = [
  { angka: "5+", label: "Jenis Ikan Hidup" },
  { angka: "26+", label: "Hidangan Nusantara" },
  { angka: "10", label: "Tahun Melayani" },
];

export default function Hero() {
  const [geser, setGeser] = useState(0);

  useEffect(() => {
    let raf = 0;
    const saatScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => setGeser(window.scrollY));
    };
    window.addEventListener("scroll", saatScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", saatScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <section id="beranda" className="relative flex min-h-[100svh] flex-col overflow-hidden">
      {/* Latar foto dengan parallax ringan */}
      <div className="absolute inset-0">
        <img
          src="images/hero-saung.jpg"
          alt="Bangunan bambu dan kayu Saung Banyu dikelilingi tanaman hijau di bawah langit biru"
          className="h-full w-full scale-110 object-cover"
          style={{ transform: `translateY(${geser * 0.22}px) scale(1.1)` }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-hutan-gelap/90 via-hutan-gelap/35 to-hutan-gelap/20" />
        <div className="absolute inset-0 bg-gradient-to-r from-hutan-gelap/55 via-transparent to-transparent" />
      </div>

      {/* Awan bergerak perlahan */}
      <Awan className="animate-cloud-slow absolute left-[-18rem] top-16 w-56 text-awan/45" />
      <Awan className="animate-cloud-fast absolute left-[-18rem] top-36 w-36 text-awan/30" />

      {/* Daun dekoratif */}
      <DaunMelayang className="animate-sway absolute right-[8%] top-[24%] hidden w-12 text-daun/50 lg:block" />
      <DaunMelayang className="animate-floaty absolute right-[18%] top-[52%] hidden w-7 text-awan/25 lg:block" />

      {/* Konten utama */}
      <div className="relative z-10 mx-auto flex w-full max-w-6xl flex-1 flex-col justify-end px-6 pb-32 pt-40 sm:px-8">
        <div className="max-w-2xl">
          <span className="inline-flex items-center gap-2 rounded-full border border-awan/30 bg-hutan-gelap/25 px-4 py-2 text-xs font-medium uppercase tracking-[0.18em] text-awan backdrop-blur-sm">
            <IconFish className="size-4 text-daun" />
            Ikan segar dipilih langsung dari aquarium
          </span>

          <h1 className="mt-6 font-display text-[2.7rem] font-bold leading-[1.06] text-awan sm:text-6xl lg:text-[4.3rem]">
            Nikmati Kelezatan,
            <br />
            Rasakan <em className="italic text-daun">Kesegaran Alam</em>.
          </h1>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-awan/85 sm:text-lg">
            Hadirkan pengalaman makan bersama keluarga dengan hidangan lezat, ikan
            segar pilihan, dan suasana alami khas pedesaan.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <a
              href="#menu"
              className="group inline-flex items-center gap-2.5 rounded-full bg-kayu px-7 py-3.5 text-sm font-semibold text-awan shadow-lg shadow-hutan-gelap/30 transition-all duration-300 hover:-translate-y-0.5 hover:bg-krem hover:text-hutan-gelap"
            >
              Jelajahi Menu
              <IconArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
            </a>
            <a
              href="#tentang"
              className="inline-flex items-center gap-2.5 rounded-full border-2 border-awan/60 px-7 py-3 text-sm font-semibold text-awan backdrop-blur-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-awan hover:bg-awan hover:text-hutan-gelap"
            >
              Kenali Restoran Kami
            </a>
          </div>

          {/* Statistik singkat */}
          <div className="mt-14 flex max-w-md items-stretch gap-6 sm:gap-10">
            {STATISTIK.map((s, i) => (
              <div
                key={s.label}
                className={i > 0 ? "border-l border-awan/25 pl-6 sm:pl-10" : ""}
              >
                <p className="font-display text-3xl font-bold text-awan sm:text-4xl">
                  {s.angka}
                </p>
                <p className="mt-1 text-[11px] uppercase tracking-[0.16em] text-awan/70">
                  {s.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Kartu mungil aquarium */}
      <div className="animate-floaty absolute bottom-28 right-8 z-10 hidden w-64 items-center gap-3 rounded-2xl border border-awan/25 bg-hutan-gelap/35 p-4 backdrop-blur-md lg:flex">
        <span className="relative flex size-3 shrink-0">
          <span className="animate-pulse-ring absolute inline-flex size-full rounded-full bg-daun" />
          <span className="relative inline-flex size-3 rounded-full bg-daun" />
        </span>
        <div>
          <p className="text-sm font-semibold text-awan">Aquarium Utama Buka</p>
          <p className="mt-0.5 flex items-center gap-1.5 text-xs text-awan/70">
            <IconWave className="size-4 text-daun" />5 jenis ikan tersedia hari ini
          </p>
        </div>
      </div>

      {/* Indikator gulir */}
      <a
        href="#tentang"
        aria-label="Gulir ke bagian Tentang Kami"
        className="absolute bottom-24 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-2 text-awan/70 transition-colors hover:text-awan md:flex"
      >
        <span className="text-[10px] uppercase tracking-[0.3em]">Gulir</span>
        <span className="flex h-9 w-5 justify-center rounded-full border border-awan/50 pt-1.5">
          <span className="animate-floaty size-1.5 rounded-full bg-awan" />
        </span>
      </a>

      {/* Pembatas gelombang */}
      <WaveDivider fill="#F5F1E8" className="absolute bottom-0 left-0 z-10 h-12 w-full sm:h-16" />

      {/* Dekorasi daun bawah */}
      <IconLeaf className="absolute bottom-10 right-[6%] z-10 hidden size-9 rotate-45 text-daun/40 md:block" />
    </section>
  );
}
