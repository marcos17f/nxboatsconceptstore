"use client";
import { useEffect, useState } from "react";
import Link from "next/link";

const links = [
  ["Modelos", "/#modelos"],
  ["Jornada", "/#jornada"],
  ["Simulador", "/#simulador"],
  ["A loja", "/#loja"],
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 flex items-center justify-between px-5 py-4 text-white transition-colors duration-300 md:px-10 ${
        scrolled
          ? "border-b border-white/15 bg-petroleo/90 shadow-lg backdrop-blur-md"
          : "bg-gradient-to-b from-petroleo/85 via-petroleo/45 to-transparent"
      }`}
    >
      <Link href="/" aria-label="NX Boats Concept Store, início" className="drop-shadow-[0_2px_10px_rgba(10,36,48,0.8)]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/logo-nx.png" alt="NX Boats Concept Store" className="h-10 w-auto md:h-12" />
      </Link>
      <nav
        aria-label="Principal"
        className="hidden gap-8 text-xs font-medium uppercase tracking-[0.2em] [text-shadow:0_1px_10px_rgba(10,36,48,0.9)] md:flex"
      >
        {links.map(([t, h]) => (
          <Link key={h} href={h} className="transition-opacity hover:opacity-75">
            {t}
          </Link>
        ))}
      </nav>
      <Link
        href="/#simulador"
        className="border border-white/80 bg-petroleo/40 px-4 py-2 text-xs font-medium uppercase tracking-[0.2em] backdrop-blur-sm transition-colors hover:bg-white hover:text-petroleo"
      >
        Simular
      </Link>
    </header>
  );
}
