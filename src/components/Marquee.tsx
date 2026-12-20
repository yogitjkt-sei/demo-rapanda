import { Fragment } from "react";
import { IconLeaf } from "./Icons";

const PESAN = [
  "Ikan Segar dari Aquarium",
  "Saung Bambu & Kayu Alami",
  "Sambal Nusantara Autentik",
  "Resep Turun-Temurun",
  "Suasana Asri Pedesaan",
  "Paket Keluarga Hemat",
];

export default function Marquee() {
  const isi = (
    <>
      {PESAN.map((t) => (
        <Fragment key={t}>
          <span className="whitespace-nowrap text-sm font-medium uppercase tracking-[0.22em]">
            {t}
          </span>
          <IconLeaf className="size-4 shrink-0 text-daun" />
        </Fragment>
      ))}
    </>
  );

  return (
    <div className="relative overflow-hidden border-y border-awan/10 bg-hutan py-3.5 text-krem/90">
      <div className="marquee-track flex w-max items-center gap-8 pr-8">
        <div className="flex items-center gap-8">{isi}</div>
        <div className="flex items-center gap-8" aria-hidden="true">
          {isi}
        </div>
      </div>
    </div>
  );
}
