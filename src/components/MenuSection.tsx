import { useEffect, useMemo, useState } from "react";
import { cn } from "../utils/cn";
import Reveal from "./Reveal";
import {
  IconArrowRight,
  IconClose,
  IconLeaf,
  IconStar,
  IconWhatsApp,
} from "./Icons";
import { KATEGORI, MENU, type ItemMenu, type KategoriId } from "../data/menu";
import { formatRupiah } from "../utils/format";
import { waLink } from "../data/restaurant";

const labelKategori = (id: KategoriId) =>
  KATEGORI.find((k) => k.id === id)?.label ?? id;

export default function MenuSection() {
  const [filter, setFilter] = useState<KategoriId | "semua">("semua");
  const [detail, setDetail] = useState<ItemMenu | null>(null);

  const daftar = useMemo(
    () => (filter === "semua" ? MENU : MENU.filter((m) => m.kategori === filter)),
    [filter]
  );

  // Kunci gulir & tombol Esc saat modal terbuka
  useEffect(() => {
    if (!detail) return;
    const saatTombol = (e: KeyboardEvent) => {
      if (e.key === "Escape") setDetail(null);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", saatTombol);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", saatTombol);
    };
  }, [detail]);

  return (
    <section
      id="menu"
      className="relative scroll-mt-28 bg-[linear-gradient(180deg,#DCEEF5_0%,#F5F1E8_55%)] py-24 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-6 sm:px-8">
        {/* Kepala bagian */}
        <Reveal className="max-w-2xl">
          <p className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.28em] text-kayu">
            <IconLeaf className="size-5 text-daun-tua" />
            Daftar Menu
            <span className="h-px w-14 bg-kayu/40" />
          </p>
          <h2 className="mt-4 font-display text-4xl font-bold leading-tight text-hutan-gelap sm:text-5xl">
            Hidangan Khas Nusantara,{" "}
            <em className="italic text-hutan">Dimasak dengan Hati</em>
          </h2>
          <p className="mt-4 leading-relaxed text-hutan/75">
            Dari ikan bakar pilihan hingga minuman tradisional yang menyegarkan —
            semua diolah dari bahan segar setiap harinya. Saring sesuai selera Anda.
          </p>
        </Reveal>

        {/* Filter kategori */}
        <Reveal delay={120}>
          <div className="mt-10 flex flex-wrap gap-2.5">
            {KATEGORI.map((k) => {
              const jumlah =
                k.id === "semua" ? MENU.length : MENU.filter((m) => m.kategori === k.id).length;
              const aktif = filter === k.id;
              return (
                <button
                  key={k.id}
                  type="button"
                  onClick={() => setFilter(k.id)}
                  className={cn(
                    "rounded-full border px-4 py-2 text-sm font-medium transition-all duration-300",
                    aktif
                      ? "border-hutan bg-hutan text-krem shadow-md shadow-hutan/25"
                      : "border-hutan/15 bg-awan text-hutan hover:-translate-y-0.5 hover:border-hutan/40"
                  )}
                >
                  {k.label} <span className={cn("text-xs", aktif ? "text-daun" : "text-kayu")}>{jumlah}</span>
                </button>
              );
            })}
          </div>
        </Reveal>

        {/* Kisi kartu menu */}
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {daftar.map((item, i) => (
            <Reveal key={item.id} delay={(i % 4) * 80}>
              <article className="group flex h-full flex-col overflow-hidden rounded-xl border border-kayu/10 bg-awan shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl hover:shadow-hutan/15">
                <div className="relative h-44 overflow-hidden">
                  <img
                    src={item.foto}
                    alt={item.nama}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <span className="absolute left-3 top-3 rounded-full bg-awan/90 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-hutan backdrop-blur-sm">
                    {labelKategori(item.kategori)}
                  </span>
                  {item.terlaris && (
                    <span className="absolute right-3 top-3 inline-flex items-center gap-1 rounded-full bg-kayu px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-awan shadow-md">
                      <IconStar className="size-3" />
                      Paling Laris
                    </span>
                  )}
                </div>

                <div className="flex flex-1 flex-col p-5">
                  <h3 className="font-display text-lg font-bold text-hutan-gelap">
                    {item.nama}
                  </h3>
                  <p className="mt-1.5 line-clamp-2 flex-1 text-[13px] leading-relaxed text-hutan/70">
                    {item.deskripsi}
                  </p>
                  <div className="mt-4 flex items-center justify-between border-t border-krem-tua pt-4">
                    <span className="text-base font-bold text-kayu">
                      {formatRupiah(item.harga)}
                    </span>
                    <button
                      type="button"
                      onClick={() => setDetail(item)}
                      className="group/tombol inline-flex items-center gap-1.5 text-sm font-semibold text-hutan transition-colors hover:text-hutan-tua"
                    >
                      Lihat Detail
                      <IconArrowRight className="size-4 transition-transform duration-300 group-hover/tombol:translate-x-1" />
                    </button>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal delay={100}>
          <p className="mt-10 text-center text-sm text-hutan/60">
            Harga dapat berubah mengikuti musim dan ketersediaan bahan. Semua menu
            ikan juga dapat dipesan langsung dari aquarium — lihat bagian{" "}
            <a href="#pilih-ikan" className="font-semibold text-hutan underline decoration-daun decoration-2 underline-offset-4 hover:text-hutan-tua">
              Pilih Ikan
            </a>
            .
          </p>
        </Reveal>
      </div>

      {/* Modal detail menu */}
      {detail && (
        <div
          className="animate-fade-in fixed inset-0 z-[70] flex items-center justify-center bg-hutan-gelap/70 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label={`Detail ${detail.nama}`}
          onClick={() => setDetail(null)}
        >
          <div
            className="animate-modal-in grid w-full max-w-2xl overflow-hidden rounded-2xl bg-awan shadow-2xl md:grid-cols-2"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative h-52 md:h-auto">
              <img
                src={detail.foto}
                alt={detail.nama}
                className="h-full w-full object-cover"
              />
              {detail.terlaris && (
                <span className="absolute left-4 top-4 inline-flex items-center gap-1 rounded-full bg-kayu px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-awan shadow-md">
                  <IconStar className="size-3.5" />
                  Paling Laris
                </span>
              )}
            </div>
            <div className="flex flex-col p-7">
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-kayu">
                {labelKategori(detail.kategori)}
              </p>
              <h3 className="mt-2 font-display text-2xl font-bold text-hutan-gelap">
                {detail.nama}
              </h3>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-hutan/75">
                {detail.deskripsi}
              </p>
              {detail.catatan && (
                <p className="mt-3 inline-flex w-fit rounded-full bg-langit px-3 py-1 text-xs font-medium text-hutan">
                  {detail.catatan}
                </p>
              )}
              <p className="mt-5 font-display text-3xl font-bold text-hutan">
                {formatRupiah(detail.harga)}
              </p>
              <div className="mt-5 flex flex-wrap gap-3">
                <a
                  href={waLink(
                    `Halo Saung Banyu! Saya ingin memesan ${detail.nama} (${formatRupiah(detail.harga)}). Mohon info ketersediaannya. Terima kasih.`
                  )}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-hutan px-5 py-2.5 text-sm font-semibold text-krem transition-colors hover:bg-hutan-tua"
                >
                  <IconWhatsApp className="size-4" />
                  Pesan via WhatsApp
                </a>
                <button
                  type="button"
                  onClick={() => setDetail(null)}
                  className="inline-flex items-center gap-2 rounded-full border border-kayu/30 px-5 py-2.5 text-sm font-semibold text-kayu transition-colors hover:bg-krem"
                >
                  <IconClose className="size-4" />
                  Tutup
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
