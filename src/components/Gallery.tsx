import Reveal from "./Reveal";
import { IconArrowRight, IconLeaf } from "./Icons";
import { GALERI } from "../data/content";

export default function Gallery() {
  return (
    <section id="galeri" className="relative scroll-mt-28 bg-krem py-24 sm:py-28">
      <div className="mx-auto max-w-6xl px-6 sm:px-8">
        <Reveal className="flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-xl">
            <p className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.28em] text-kayu">
              <IconLeaf className="size-5 text-daun-tua" />
              Galeri Restoran
              <span className="h-px w-14 bg-kayu/40" />
            </p>
            <h2 className="mt-4 font-display text-4xl font-bold leading-tight text-hutan-gelap sm:text-5xl">
              Suasana Nyaman,{" "}
              <em className="italic text-hutan">Pengalaman yang Berkesan</em>
            </h2>
          </div>
          <a
            href="#lokasi"
            className="group inline-flex items-center gap-2 rounded-full border border-hutan/25 px-5 py-2.5 text-sm font-semibold text-hutan transition-all duration-300 hover:-translate-y-0.5 hover:bg-hutan hover:text-krem"
          >
            Kunjungi Kami
            <IconArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
          </a>
        </Reveal>

        {/* Galeri masonry */}
        <div className="mt-12 columns-2 gap-4 md:columns-3 [&>*]:mb-4">
          {GALERI.map((foto, i) => (
            <Reveal key={foto.keterangan} delay={(i % 3) * 90} className="break-inside-avoid">
              <figure className="group relative overflow-hidden rounded-xl shadow-sm transition-shadow duration-300 hover:shadow-xl hover:shadow-hutan/20">
                <img
                  src={foto.src}
                  alt={foto.keterangan}
                  loading="lazy"
                  decoding="async"
                  className="w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <figcaption className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-hutan-gelap/85 via-hutan-gelap/25 to-transparent p-4 opacity-0 transition-opacity duration-500 group-hover:opacity-100">
                  <span className="translate-y-3 font-display text-sm font-bold text-awan transition-transform duration-500 group-hover:translate-y-0 sm:text-base">
                    {foto.keterangan}
                  </span>
                  <span className="translate-y-3 text-[11px] uppercase tracking-[0.2em] text-daun transition-transform delay-75 duration-500 group-hover:translate-y-0">
                    Saung Banyu
                  </span>
                </figcaption>
                <span className="absolute right-3 top-3 rounded-full bg-awan/85 px-2.5 py-1 font-display text-xs font-bold text-hutan opacity-0 backdrop-blur-sm transition-opacity duration-500 group-hover:opacity-100">
                  {String(i + 1).padStart(2, "0")}
                </span>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
