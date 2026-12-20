import { cn } from "../utils/cn";
import Reveal from "./Reveal";
import { IconLeaf, IconQuote, IconSparkle, IconStar } from "./Icons";
import { CATATAN_ULASAN, ULASAN } from "../data/content";

export default function Testimonials() {
  return (
    <section
      id="ulasan"
      className="relative scroll-mt-28 bg-[linear-gradient(180deg,#F5F1E8_0%,#DCEEF5_100%)] py-24 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-6 sm:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="inline-flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.28em] text-kayu">
            <span className="h-px w-10 bg-kayu/40" />
            <IconLeaf className="size-5 text-daun-tua" />
            Ulasan Pelanggan
            <span className="h-px w-10 bg-kayu/40" />
          </p>
          <h2 className="mt-4 font-display text-4xl font-bold leading-tight text-hutan-gelap sm:text-5xl">
            Cerita dan <em className="italic text-hutan">Pengalaman Pelanggan</em>
          </h2>
        </Reveal>

        <div className="mt-14 grid gap-6 md:grid-cols-2">
          {ULASAN.map((u, i) => (
            <Reveal key={u.nama} delay={(i % 2) * 120}>
              <article
                className={cn(
                  "group flex h-full flex-col rounded-xl border p-7 shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl",
                  u.unggulan
                    ? "border-hutan bg-hutan text-krem hover:shadow-hutan/30"
                    : "border-kayu/10 bg-awan hover:shadow-hutan/15"
                )}
              >
                <div className="flex items-center justify-between">
                  <IconQuote
                    className={cn(
                      "size-9 transition-transform duration-500 group-hover:-rotate-6",
                      u.unggulan ? "text-daun" : "text-daun-tua"
                    )}
                  />
                  <div className="flex gap-0.5" aria-label={`Rating ${u.rating} dari 5`}>
                    {[1, 2, 3, 4, 5].map((b) => (
                      <IconStar
                        key={b}
                        muted={b > u.rating}
                        className={cn("size-4", u.unggulan ? "text-daun" : "text-kayu")}
                      />
                    ))}
                  </div>
                </div>

                <p
                  className={cn(
                    "mt-5 flex-1 leading-relaxed",
                    u.unggulan ? "text-krem/85" : "text-hutan/80"
                  )}
                >
                  “{u.komentar}”
                </p>

                <footer
                  className={cn(
                    "mt-6 flex items-center gap-3.5 border-t border-dashed pt-5",
                    u.unggulan ? "border-awan/20" : "border-kayu/25"
                  )}
                >
                  <span
                    className={cn(
                      "flex size-11 items-center justify-center rounded-full font-display text-base font-bold",
                      u.unggulan ? "bg-daun text-hutan-gelap" : "bg-hutan text-krem"
                    )}
                  >
                    {u.nama
                      .split(" ")
                      .slice(0, 2)
                      .map((n) => n[0])
                      .join("")}
                  </span>
                  <div>
                    <p className={cn("text-sm font-semibold", u.unggulan ? "text-awan" : "text-hutan-gelap")}>
                      {u.nama}
                    </p>
                    <p className={cn("text-xs", u.unggulan ? "text-krem/60" : "text-kayu")}>
                      {u.kota}
                    </p>
                  </div>
                </footer>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal delay={150}>
          <p className="mx-auto mt-10 flex max-w-xl items-start justify-center gap-2 text-center text-xs leading-relaxed text-hutan/50">
            <IconSparkle className="mt-0.5 size-4 shrink-0 text-kayu/60" />
            {CATATAN_ULASAN}
          </p>
        </Reveal>
      </div>
    </section>
  );
}
