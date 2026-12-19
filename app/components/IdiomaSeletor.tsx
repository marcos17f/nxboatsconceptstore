"use client";
import type { ReactNode } from "react";
import type { Idioma } from "@/lib/dicionario";
import { definirIdioma, useIdioma } from "@/lib/idioma";

// Bandeiras em SVG (emoji de bandeira não aparece no Windows). Cada uma ocupa um quadrado 24x24 e é recortada em círculo.
const bandeiras: Record<Idioma, ReactNode> = {
  pt: (
    <svg viewBox="0 0 24 24" className="h-full w-full" aria-hidden>
      <rect width="24" height="24" fill="#009b3a" />
      <path d="M12 3.6 21.4 12 12 20.4 2.6 12Z" fill="#fedf00" />
      <circle cx="12" cy="12" r="4.4" fill="#002776" />
      <path d="M7.7 11.2c3-.9 5.7-.5 8.5 1.4" fill="none" stroke="#fff" strokeWidth="0.9" />
    </svg>
  ),
  en: (
    <svg viewBox="0 0 24 24" className="h-full w-full" aria-hidden>
      <rect width="24" height="24" fill="#fff" />
      {[0, 2, 4, 6, 8, 10, 12].map((i) => (
        <rect key={i} y={(i * 24) / 13} width="24" height={24 / 13} fill="#b22234" />
      ))}
      <rect width="11.5" height={(24 / 13) * 7} fill="#3c3b6e" />
      {[2.5, 6, 9].map((x) =>
        [2.2, 5, 7.8, 10.6].map((y) => <circle key={`${x}-${y}`} cx={x} cy={y} r="0.55" fill="#fff" />),
      )}
    </svg>
  ),
  es: (
    <svg viewBox="0 0 24 24" className="h-full w-full" aria-hidden>
      <rect width="24" height="24" fill="#c60b1e" />
      <rect y="6" width="24" height="12" fill="#ffc400" />
    </svg>
  ),
};

const nomes: Record<Idioma, string> = { pt: "Português", en: "English", es: "Español" };
const ordem: Idioma[] = ["pt", "en", "es"];

/** Seletor de idioma discreto, num canto da tela (canto superior direito no computador, inferior direito no celular). */
export default function IdiomaSeletor() {
  const { idioma, d } = useIdioma();
  return (
    <div
      role="group"
      aria-label={d.nav.idioma}
      className="fixed bottom-3 right-3 z-[85] flex items-center gap-1.5 rounded-full border border-white/20 bg-petroleo/35 p-1 backdrop-blur-md md:bottom-auto md:right-4 md:top-[38px]"
    >
      {ordem.map((l) => (
        <button
          key={l}
          type="button"
          onClick={() => definirIdioma(l)}
          aria-pressed={idioma === l}
          aria-label={nomes[l]}
          title={nomes[l]}
          className={`h-6 w-6 overflow-hidden rounded-full ring-1 transition-all duration-200 ${
            idioma === l ? "opacity-100 ring-white" : "opacity-50 ring-white/25 hover:opacity-90"
          }`}
        >
          {bandeiras[l]}
        </button>
      ))}
    </div>
  );
}
