import { WA_DEFAULT } from "../data/restaurant";
import { IconWhatsApp } from "./Icons";

export default function FloatingWhatsApp() {
  return (
    <a
      href={WA_DEFAULT}
      target="_blank"
      rel="noreferrer"
      aria-label="Chat WhatsApp Saung Banyu"
      className="group fixed bottom-5 right-5 z-40 flex items-center gap-0 rounded-full bg-hutan p-3.5 text-krem shadow-xl shadow-hutan-gelap/35 transition-all duration-300 hover:-translate-y-1 hover:bg-hutan-tua sm:bottom-7 sm:right-7"
    >
      <span className="pointer-events-none absolute inset-0 rounded-full">
        <span className="animate-pulse-ring absolute inset-0 rounded-full bg-daun" />
      </span>
      <IconWhatsApp className="relative size-6" />
      <span className="relative max-w-0 overflow-hidden whitespace-nowrap text-sm font-semibold transition-all duration-300 group-hover:ml-2.5 group-hover:max-w-40">
        Chat WhatsApp
      </span>
    </a>
  );
}
