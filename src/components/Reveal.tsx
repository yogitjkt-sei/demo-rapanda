import { useEffect, useRef, useState, type ReactNode } from "react";
import { cn } from "../utils/cn";

interface RevealProps {
  children: ReactNode;
  className?: string;
  /** Jeda animasi dalam milidetik (untuk efek beruntun) */
  delay?: number;
  /** Jarak geser awal dalam piksel */
  y?: number;
}

/** Pembungkus animasi fade-up saat elemen masuk viewport */
export default function Reveal({ children, className, delay = 0, y = 26 }: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [tampil, setTampil] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTampil(true);
          io.disconnect();
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -36px 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={{
        transitionDelay: `${delay}ms`,
        transform: tampil ? "none" : `translateY(${y}px)`,
      }}
      className={cn(
        "transition-all duration-700 ease-out will-change-transform",
        tampil ? "opacity-100" : "opacity-0",
        className
      )}
    >
      {children}
    </div>
  );
}
