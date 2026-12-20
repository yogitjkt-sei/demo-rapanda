import { Logo } from "./Navbar";
import {
  IconClock,
  IconFacebook,
  IconFish,
  IconInstagram,
  IconMail,
  IconMapPin,
  IconPhone,
  IconTikTok,
  IconWave,
  IconWhatsApp,
  WaveDivider,
} from "./Icons";
import { RESTO } from "../data/restaurant";

const NAVIGASI = [
  { label: "Beranda", href: "#beranda" },
  { label: "Tentang Kami", href: "#tentang" },
  { label: "Daftar Menu", href: "#menu" },
  { label: "Pilih Ikan", href: "#pilih-ikan" },
  { label: "Galeri", href: "#galeri" },
  { label: "Lokasi & Reservasi", href: "#lokasi" },
];

const IKON_SOSIAL = {
  Instagram: IconInstagram,
  Facebook: IconFacebook,
  TikTok: IconTikTok,
} as const;

export default function Footer() {
  return (
    <footer className="relative bg-hutan-gelap pt-24 text-krem/75">
      <WaveDivider fill="#F5F1E8" flip className="absolute left-0 top-0 h-12 w-full sm:h-16" />

      <div className="mx-auto max-w-6xl px-6 sm:px-8">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1.1fr_1.1fr]">
          {/* Merek */}
          <div>
            <Logo terang />
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-krem/60">
              {RESTO.deskripsi}
            </p>
            <div className="mt-6 flex gap-3">
              {RESTO.sosialMedia.map((s) => {
                const Ikon = IKON_SOSIAL[s.nama as keyof typeof IKON_SOSIAL] ?? IconFish;
                return (
                  <a
                    key={s.nama}
                    href={s.url}
                    aria-label={`${s.nama} ${RESTO.nama} — ${s.akun}`}
                    title={`${s.nama}: ${s.akun}`}
                    className="flex size-10 items-center justify-center rounded-full border border-awan/20 text-krem/70 transition-all duration-300 hover:-translate-y-1 hover:border-daun hover:bg-daun hover:text-hutan-gelap"
                  >
                    <Ikon className="size-4.5" />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Navigasi */}
          <div>
            <h3 className="font-display text-lg font-bold text-awan">Navigasi</h3>
            <ul className="mt-5 space-y-2.5">
              {NAVIGASI.map((n) => (
                <li key={n.href}>
                  <a
                    href={n.href}
                    className="group inline-flex items-center gap-2 text-sm text-krem/60 transition-colors hover:text-daun"
                  >
                    <span className="h-px w-3 bg-daun/50 transition-all duration-300 group-hover:w-5" />
                    {n.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Kontak */}
          <div>
            <h3 className="font-display text-lg font-bold text-awan">Kontak Kami</h3>
            <ul className="mt-5 space-y-3.5 text-sm text-krem/60">
              <li className="flex items-start gap-3">
                <IconMapPin className="mt-0.5 size-4.5 shrink-0 text-daun" />
                {RESTO.alamat}
              </li>
              <li className="flex items-center gap-3">
                <IconWhatsApp className="size-4.5 shrink-0 text-daun" />
                {RESTO.whatsappTampilan}
              </li>
              <li className="flex items-center gap-3">
                <IconPhone className="size-4.5 shrink-0 text-daun" />
                {RESTO.telepon}
              </li>
              <li className="flex items-center gap-3">
                <IconMail className="size-4.5 shrink-0 text-daun" />
                {RESTO.email}
              </li>
            </ul>
          </div>

          {/* Jam operasional */}
          <div>
            <h3 className="font-display text-lg font-bold text-awan">Jam Buka</h3>
            <ul className="mt-5 space-y-3 text-sm">
              {RESTO.jamOperasional.map((j) => (
                <li key={j.hari} className="flex items-center justify-between gap-3 border-b border-awan/10 pb-2.5">
                  <span className="flex items-center gap-2 text-krem/60">
                    <IconClock className="size-4 text-daun" />
                    {j.hari}
                  </span>
                  <span className="font-semibold text-awan">{j.jam}</span>
                </li>
              ))}
            </ul>
            <p className="mt-4 flex items-start gap-2 text-xs leading-relaxed text-krem/45">
              <IconWave className="mt-0.5 size-4 shrink-0 text-daun/70" />
              Ikan aquarium tersedia setiap hari selama jam operasional.
            </p>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-3 border-t border-awan/10 py-7 text-xs text-krem/45 sm:flex-row">
          <p>
            © {new Date().getFullYear()} {RESTO.nama}. Seluruh hak cipta dilindungi.
          </p>
          <p className="flex items-center gap-1.5">
            Dibuat dengan
            <IconFish className="size-3.5 text-daun" />
            untuk pecinta kuliner Nusantara — sebagian foto oleh Pexels (konten demonstrasi).
          </p>
        </div>
      </div>
    </footer>
  );
}
