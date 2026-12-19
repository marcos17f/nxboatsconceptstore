"use client";
import { loja } from "@/data/barcos";
import { useIdioma } from "@/lib/idioma";
import LojaVideo from "./LojaVideo";

export default function Loja() {
  const { d } = useIdioma();
  const mapa = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(loja.endereco)}`;
  return (
    <section id="loja" className="relative flex min-h-svh items-end overflow-hidden bg-[#061923] text-creme">
      <LojaVideo />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#061923]/85 via-[#061923]/35 to-transparent" />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#061923]/90 via-transparent to-[#061923]/40" />

      <div className="relative w-full px-5 pb-28 pt-32 md:px-10 md:pb-32">
        <p className="cursiva text-3xl md:text-5xl">{d.loja.sub}</p>
        <h2
          className="mb-8 text-[clamp(2.8rem,7.5vw,7rem)] leading-[0.95] tracking-[-0.02em]"
          style={{ fontFamily: "var(--font-serif), serif", textShadow: "0 2px 36px rgba(0,0,0,.45)" }}
        >
          {d.loja.titulo}
        </h2>
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <address className="max-w-md text-lg not-italic text-creme/90">{loja.endereco}</address>
          <div className="flex flex-wrap gap-4">
            <a href={mapa} target="_blank" rel="noopener noreferrer" className="btn btn-laranja">
              {d.loja.mapa}
            </a>
            <a href={loja.instagram} target="_blank" rel="noopener noreferrer" className="btn btn-borda">
              {d.loja.instagram}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
