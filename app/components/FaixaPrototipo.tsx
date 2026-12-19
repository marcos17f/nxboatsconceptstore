"use client";
import { useIdioma } from "@/lib/idioma";

// Faixa fixa no topo avisando que o site é só um protótipo de demonstração (não oficial).
export default function FaixaPrototipo() {
  const { d } = useIdioma();
  return (
    <div
      role="note"
      className="fixed inset-x-0 top-0 z-[95] flex h-6 items-center justify-center bg-laranja px-3 text-center text-[10px] font-semibold uppercase tracking-[0.16em] text-petroleo"
    >
      <span className="truncate">
        {d.nav.prototipo}
        <span className="hidden sm:inline"> · {d.nav.prototipoResto}</span>
      </span>
    </div>
  );
}
