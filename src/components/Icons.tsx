interface IconProps {
  className?: string;
}

const base = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.7,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

/* ---------- Alam ---------- */

export function IconLeaf({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} {...base}>
      <path d="M4.5 19.5C4.5 10.5 10.5 4.5 20 4.5c0 9.5-6 15.5-15.5 15Z" />
      <path d="M4.5 19.5C8 15 12.5 10.5 20 4.5" />
    </svg>
  );
}

export function IconFish({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} {...base}>
      <path d="M4.5 12c2.2-3.1 5-4.6 8.3-4L17.5 5l-1 3.5L20 12l-3.5 3.5 1 3.5-4.7-3c-3.3.6-6.1-.9-8.3-4Z" />
      <circle cx="8.6" cy="11.2" r="0.5" fill="currentColor" stroke="none" />
      <path d="M2.5 8.5c.8 2.2.8 4.8 0 7" />
    </svg>
  );
}

export function IconWave({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} {...base}>
      <path d="M2.5 9c2 0 2.5 1.6 4.5 1.6S9.5 9 11.5 9s2.5 1.6 4.5 1.6S18.5 9 21.5 9" />
      <path d="M2.5 15c2 0 2.5 1.6 4.5 1.6S9.5 15 11.5 15s2.5 1.6 4.5 1.6 2.5-1.6 5.5-1.6" />
    </svg>
  );
}

export function IconBamboo({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} {...base}>
      <path d="M8 3v18M8 9.5c1.2.4 1.2 2.1 0 2.5M8 15c1.2.4 1.2 2.1 0 2.5" />
      <path d="M16 3v18M16 6.5c-1.2.4-1.2 2.1 0 2.5M16 12c-1.2.4-1.2 2.1 0 2.5" />
      <path d="M8 6c2-1.5 4-1.5 6 0" />
    </svg>
  );
}

/* ---------- Cara olah ---------- */

export function IconFlame({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} {...base}>
      <path d="M12 3c1 3-1 4.6-2.1 6.1C8.7 10.8 8 12.3 8 14a4.6 4.6 0 0 0 9.2 0c0-2.2-1-3.8-2.2-5.3C13.8 7.2 13 5.4 12 3Z" />
      <path d="M12 21c-1.7 0-2.9-1.2-2.9-2.9 0-1.4.9-2.3 1.7-3.2.5-.6.9-1.2 1.2-2.1.9 1.2 2.9 2.9 2.9 5.3 0 1.7-1.2 2.9-2.9 2.9Z" />
    </svg>
  );
}

export function IconPan({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} {...base}>
      <circle cx="9.5" cy="14" r="5.5" />
      <path d="M13.6 10 21 3.5" />
      <path d="M7.5 14a2 2 0 0 0 2 2" />
    </svg>
  );
}

export function IconDrop({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} {...base}>
      <path d="M12 3.5C15 7.4 17.5 10.4 17.5 14a5.5 5.5 0 0 1-11 0c0-3.6 2.5-6.6 5.5-10.5Z" />
      <path d="M9.3 14.2c0 1.5 1 2.6 2.4 2.7" />
    </svg>
  );
}

export function IconChili({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} {...base}>
      <path d="M18.5 7.5C20 13 14.5 18.5 5.5 19.5c-1 .1-1.5-1-.7-1.7C10.5 12.5 13 11 14.5 6.5" />
      <path d="M14.5 6.5C14.5 4.6 16 3 18 3c.5 1.6 0 3.3-1.4 4.2" />
    </svg>
  );
}

export function IconChiliLeaf({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} {...base}>
      <path d="M16.5 8.5C18 13 13.5 17.5 5.5 18.5c-.9.1-1.3-.9-.6-1.5C9.5 12.5 11.5 11 13 7" />
      <path d="M13 7c0-1.7 1.3-3 3-3 .4 1.4-.1 2.8-1.3 3.6" />
      <path d="M18.5 14.5c2.2.2 3.5 1.5 4 3.5-2.2.2-3.7-.8-4.6-2.6" />
    </svg>
  );
}

/* ---------- Antarmuka ---------- */

export function IconStar({ className, muted = false }: IconProps & { muted?: boolean }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill="currentColor"
      opacity={muted ? 0.25 : 1}
    >
      <path d="M12 3l2.7 5.6 6.1.8-4.5 4.3 1.1 6-5.4-2.9-5.4 2.9 1.1-6L3.2 9.4l6.1-.8L12 3Z" />
    </svg>
  );
}

export function IconQuote({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor">
      <path d="M7.6 6C5 7.5 3.5 9.9 3.5 13v5h6.2v-6.2H6.4c0-2 .8-3.6 2.6-4.8L7.6 6Zm10 0c-2.6 1.5-4.1 3.9-4.1 7v5h6.2v-6.2h-3.3c0-2 .8-3.6 2.6-4.8L17.6 6Z" />
    </svg>
  );
}

export function IconCheck({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} {...base} strokeWidth={2.2}>
      <path d="M4.5 12.5l5 5L19.5 6.5" />
    </svg>
  );
}

export function IconArrowRight({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} {...base} strokeWidth={2}>
      <path d="M4 12h15M13.5 6l6 6-6 6" />
    </svg>
  );
}

export function IconClose({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} {...base} strokeWidth={2}>
      <path d="M6 6l12 12M18 6L6 18" />
    </svg>
  );
}

export function IconBars({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} {...base} strokeWidth={2}>
      <path d="M4 7h16M4 12h16M4 17h10" />
    </svg>
  );
}

export function IconMapPin({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} {...base}>
      <path d="M12 21.5s-7-5.6-7-11.2a7 7 0 0 1 14 0c0 5.6-7 11.2-7 11.2Z" />
      <circle cx="12" cy="10" r="2.6" />
    </svg>
  );
}

export function IconClock({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} {...base}>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M12 7.5V12l3 2" />
    </svg>
  );
}

export function IconUsers({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} {...base}>
      <circle cx="9" cy="8" r="3.2" />
      <path d="M3.5 19.5c.5-3.2 2.7-5.2 5.5-5.2s5 2 5.5 5.2" />
      <circle cx="17" cy="9" r="2.5" />
      <path d="M16.8 14.4c2.2.4 3.5 2 3.9 4.4" />
    </svg>
  );
}

export function IconCalendar({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} {...base}>
      <rect x="3.5" y="5" width="17" height="15.5" rx="2.5" />
      <path d="M3.5 9.5h17M8 3v3.5M16 3v3.5" />
    </svg>
  );
}

export function IconPhone({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} {...base}>
      <path d="M5.5 3.5h3l1.7 4.2-2.1 1.6a12.5 12.5 0 0 0 5.6 5.6l1.6-2.1 4.2 1.7v3a2 2 0 0 1-2.2 2A16.5 16.5 0 0 1 3.5 5.7a2 2 0 0 1 2-2.2Z" />
    </svg>
  );
}

export function IconMail({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} {...base}>
      <rect x="3" y="5.5" width="18" height="13" rx="2.5" />
      <path d="m3.5 7 8.5 6 8.5-6" />
    </svg>
  );
}

export function IconNote({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} {...base}>
      <path d="M6 3.5h9.5L19.5 7v13.5h-13z" />
      <path d="M15 3.5V7.5h4.5M9 12h6M9 15.5h4" />
    </svg>
  );
}

export function IconScale({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} {...base}>
      <path d="M12 3.5V6M7 6h10M7 6 4.5 11.5a2.8 2.8 0 0 0 5 0L7 6ZM17 6l-2.5 5.5a2.8 2.8 0 0 0 5 0L17 6Z" />
      <path d="M12 6v13.5M8 19.5h8" />
    </svg>
  );
}

export function IconSparkle({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor">
      <path d="M12 3.5 13.8 9l5.7 1.9-5.7 1.9L12 18.5l-1.8-5.7L4.5 10.9 10.2 9 12 3.5Z" />
      <path d="M19 15.5l.9 2.6 2.6.9-2.6.9-.9 2.6-.9-2.6-2.6-.9 2.6-.9.9-2.6Z" />
    </svg>
  );
}

export function IconWhatsApp({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor">
      <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2c-1.6 0-3.1-.4-4.4-1.2l-.3-.2-2.9.8.8-2.8-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.6-6.1c-.3-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1-.2.3-.7.8-.8 1-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.4-3c-.3-.4 0-.6.2-.8l.5-.6c.1-.2.1-.4 0-.5l-.8-1.9c-.2-.5-.4-.4-.6-.4h-.5c-.2 0-.5.1-.7.3-.9.9-1.2 2.2-.7 3.7.7 2 2.4 3.9 4.4 5 2.1 1.1 4.2 1.4 5.5.7.5-.3.9-.8 1-1.5.1-.5 0-.9-.2-1-.1-.2-.3-.3-.6-.4Z" />
    </svg>
  );
}

/* ---------- Media sosial ---------- */

export function IconInstagram({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} {...base}>
      <rect x="3.5" y="3.5" width="17" height="17" rx="4.5" />
      <circle cx="12" cy="12" r="3.8" />
      <circle cx="17.2" cy="6.8" r="0.9" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function IconFacebook({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor">
      <path d="M14 8.2h3.2V4.6H14c-2.3 0-4.2 1.9-4.2 4.2v2.4H6.9v3.6h2.9V21h3.7v-6.2h3l.6-3.6h-3.6V8.9c0-.4.3-.7.5-.7Z" />
    </svg>
  );
}

export function IconTikTok({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor">
      <path d="M16.2 2.5c.4 2.4 1.9 3.9 4.3 4.2v3.1c-1.6 0-3-.5-4.1-1.4v6.9a6.1 6.1 0 1 1-6.1-6.1c.3 0 .7 0 1 .1v3.3a2.9 2.9 0 1 0 2 2.7V2.5h2.9Z" />
    </svg>
  );
}

/* ---------- Pembatas gelombang ---------- */

export function WaveDivider({
  fill,
  className,
  flip = false,
}: {
  fill: string;
  className?: string;
  flip?: boolean;
}) {
  return (
    <svg
      viewBox="0 0 1440 80"
      preserveAspectRatio="none"
      aria-hidden="true"
      className={`${className ?? ""} ${flip ? "rotate-180" : ""}`}
    >
      <path
        d="M0 50C180 88 360 90 540 62 720 34 900 20 1080 38c180 18 270 26 360 12v30H0Z"
        fill={fill}
      />
    </svg>
  );
}
