import Reveal from "./Reveal";
import { IconCheck, IconFish, IconLeaf } from "./Icons";

const KEUNGGULAN = [
  "Bahan segar didatangkan setiap hari",
  "Aquarium ikan hidup di pendopo utama",
  "Saung bambu & area lesehan keluarga",
  "Ramah anak dengan taman bermain kecil",
];

const STATISTIK = [
  { angka: "26+", label: "Menu Nusantara" },
  { angka: "5", label: "Ikan Hidup di Aquarium" },
  { angka: "4.9/5", label: "Ulasan Pengunjung" },
];

export default function About() {
  return (
    <section id="tentang" className="relative scroll-mt-28 overflow-hidden bg-krem py-24 sm:py-28">
      {/* Ornamen latar lembut */}
      <IconLeaf className="absolute -left-10 top-16 size-44 rotate-12 text-daun/15" />
      <IconLeaf className="absolute -right-12 bottom-10 size-52 -rotate-45 text-kayu/10" />

      <div className="mx-auto grid max-w-6xl items-center gap-16 px-6 sm:px-8 lg:grid-cols-2 lg:gap-20">
        {/* Kolase foto */}
        <Reveal className="relative mx-auto w-full max-w-md lg:max-w-none">
          <div className="absolute -inset-4 -z-10 rounded-[45%_55%_60%_40%/50%_45%_55%_50%] bg-daun/35" />
          <img
            src="https://images.pexels.com/photos/6130075/pexels-photo-6130075.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=900&h=1150"
            alt="Teras makan tropis dengan meja kayu di bawah atap rumbia"
            loading="lazy"
            decoding="async"
            className="aspect-[4/5] w-full rounded-t-full rounded-b-[2rem] border-8 border-awan object-cover shadow-xl shadow-hutan/20"
          />
          <img
            src="images/aquarium-besar.jpg"
            alt="Aquarium besar berisi ikan hidup di dalam restoran"
            loading="lazy"
            decoding="async"
            className="absolute -bottom-10 -right-3 hidden w-52 rotate-3 rounded-2xl border-8 border-awan object-cover shadow-xl shadow-hutan/25 transition-transform duration-500 hover:rotate-0 sm:block lg:-right-8 lg:w-60"
          />
          <div className="absolute -left-4 top-10 flex size-28 -rotate-6 flex-col items-center justify-center rounded-full bg-kayu text-center text-krem shadow-lg shadow-hutan/25 transition-transform duration-500 hover:rotate-0 lg:-left-8">
            <span className="text-[10px] uppercase tracking-[0.2em]">Sejak</span>
            <span className="font-display text-3xl font-bold leading-none">2014</span>
            <IconFish className="mt-1 size-5 text-daun" />
          </div>
        </Reveal>

        {/* Teks */}
        <div>
          <Reveal>
            <p className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.28em] text-kayu">
              <IconLeaf className="size-5 text-daun-tua" />
              Tentang Kami
              <span className="h-px w-14 bg-kayu/40" />
            </p>
            <h2 className="mt-4 font-display text-4xl font-bold leading-tight text-hutan-gelap sm:text-5xl">
              Cita Rasa Tradisional dalam{" "}
              <em className="italic text-hutan">Suasana Alami</em>
            </h2>
          </Reveal>

          <Reveal delay={120}>
            <p className="mt-6 leading-relaxed text-hutan/80">
              Kami menghadirkan pengalaman bersantap yang berbeda dengan perpaduan
              hidangan khas Nusantara, bahan makanan segar, serta suasana restoran
              bernuansa bambu dan kayu yang nyaman.
            </p>
            <p className="mt-4 leading-relaxed text-hutan/80">
              Di sini, pelanggan juga dapat memilih ikan segar langsung dari aquarium
              sebelum diolah menjadi hidangan favorit.
            </p>
          </Reveal>

          <Reveal delay={200}>
            <ul className="mt-8 grid gap-3.5 sm:grid-cols-2">
              {KEUNGGULAN.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <span className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full bg-daun/60 text-hutan-gelap">
                    <IconCheck className="size-3.5" />
                  </span>
                  <span className="text-sm font-medium text-hutan-gelap/85">{item}</span>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={280}>
            <div className="mt-10 flex flex-wrap gap-x-10 gap-y-6 border-t border-kayu/20 pt-7">
              {STATISTIK.map((s) => (
                <div key={s.label}>
                  <p className="font-display text-3xl font-bold text-hutan sm:text-4xl">
                    {s.angka}
                  </p>
                  <p className="mt-1 text-xs uppercase tracking-[0.14em] text-kayu">
                    {s.label}
                  </p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
