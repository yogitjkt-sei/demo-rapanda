import { useEffect, useState } from "react";
import { cn } from "../utils/cn";
import { IconFish, IconBars, IconClose, IconLeaf } from "./Icons";
import { RESTO } from "../data/restaurant";

const NAVIGASI = [
  { label: "Beranda", href: "#beranda" },
  { label: "Tentang Kami", href: "#tentang" },
  { label: "Daftar Menu", href: "#menu" },
  { label: "Pilih Ikan", href: "#pilih-ikan" },
  { label: "Galeri", href: "#galeri" },
  { label: "Lokasi", href: "#lokasi" },
];

export function Logo({ terang = false }: { terang?: boolean }) {
  return (
    <a href="#beranda" className="flex items-center gap-2.5">
      <span
        className={cn(
          "flex size-10 items-center justify-center rounded-full border transition-colors",
          terang
            ? "border-awan/40 bg-awan/15 text-awan"
            : "border-hutan/20 bg-hutan text-krem"
        )}
      >
        <IconFish className="size-6" />
      </span>
      <span className="leading-tight">
        <span
          className={cn(
            "block font-display text-xl font-bold tracking-wide",
            terang ? "text-awan" : "text-hutan-gelap"
          )}
        >
          {RESTO.nama}
        </span>
        <span
          className={cn(
            "block text-[10px] font-medium uppercase tracking-[0.22em]",
            terang ? "text-awan/70" : "text-kayu"
          )}
        >
          Nusantara Modern Tropis
        </span>
      </span>
    </a>
  );
}

export default function Navbar() {
  const [digulir, setDigulir] = useState(false);
  const [terbuka, setTerbuka] = useState(false);

  useEffect(() => {
    const saatScroll = () => setDigulir(window.scrollY > 28);
    saatScroll();
    window.addEventListener("scroll", saatScroll, { passive: true });
    return () => window.removeEventListener("scroll", saatScroll);
  }, []);

  const solid = digulir || terbuka;

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-6 sm:pt-4">
      <nav
        className={cn(
          "mx-auto flex max-w-6xl items-center justify-between rounded-full px-4 py-2.5 transition-all duration-500 sm:px-6",
          solid
            ? "border border-krem-tua bg-krem/95 shadow-lg shadow-hutan/10 backdrop-blur-md"
            : "border border-awan/30 bg-hutan-gelap/10 backdrop-blur-md"
        )}
      >
        <Logo terang={!solid} />

        {/* Navigasi desktop */}
        <ul className="hidden items-center gap-1 lg:flex">
          {NAVIGASI.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                className={cn(
                  "group relative rounded-full px-3.5 py-2 text-sm font-medium transition-colors",
                  solid
                    ? "text-hutan hover:bg-hutan/10 hover:text-hutan-gelap"
                    : "text-awan/90 hover:bg-awan/15 hover:text-awan"
                )}
              >
                {item.label}
                <span
                  className={cn(
                    "absolute inset-x-3.5 -bottom-0.5 h-0.5 origin-left scale-x-0 rounded-full transition-transform duration-300 group-hover:scale-x-100",
                    solid ? "bg-kayu" : "bg-daun"
                  )}
                />
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <a
            href="#lokasi"
            className={cn(
              "hidden items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold transition-all duration-300 hover:-translate-y-0.5 sm:inline-flex",
              solid
                ? "bg-hutan text-krem shadow-md shadow-hutan/25 hover:bg-hutan-tua"
                : "bg-awan text-hutan-gelap shadow-md shadow-hutan-gelap/20 hover:bg-krem"
            )}
          >
            <IconLeaf className="size-4" />
            Pesan Meja
          </a>

          {/* Tombol hamburger mobile */}
          <button
            type="button"
            aria-label={terbuka ? "Tutup menu" : "Buka menu"}
            aria-expanded={terbuka}
            onClick={() => setTerbuka((v) => !v)}
            className={cn(
              "flex size-10 items-center justify-center rounded-full transition-colors lg:hidden",
              solid
                ? "text-hutan-gelap hover:bg-hutan/10"
                : "text-awan hover:bg-awan/15"
            )}
          >
            {terbuka ? <IconClose className="size-6" /> : <IconBars className="size-6" />}
          </button>
        </div>
      </nav>

      {/* Panel menu mobile */}
      <div
        className={cn(
          "mx-auto mt-2 max-w-6xl overflow-hidden rounded-3xl border border-krem-tua bg-krem/95 shadow-xl shadow-hutan/15 backdrop-blur-md transition-all duration-300 lg:hidden",
          terbuka ? "max-h-[26rem] opacity-100" : "max-h-0 border-transparent opacity-0"
        )}
      >
        <ul className="flex flex-col gap-1 p-4">
          {NAVIGASI.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                onClick={() => setTerbuka(false)}
                className="flex items-center justify-between rounded-xl px-4 py-3 text-sm font-medium text-hutan-gelap transition-colors hover:bg-hutan/10"
              >
                {item.label}
                <span className="size-1.5 rounded-full bg-daun-tua" />
              </a>
            </li>
          ))}
          <li className="pt-1">
            <a
              href="#lokasi"
              onClick={() => setTerbuka(false)}
              className="flex items-center justify-center gap-2 rounded-xl bg-hutan px-4 py-3 text-sm font-semibold text-krem transition-colors hover:bg-hutan-tua"
            >
              <IconLeaf className="size-4" />
              Pesan Meja
            </a>
          </li>
        </ul>
      </div>
    </header>
  );
}
