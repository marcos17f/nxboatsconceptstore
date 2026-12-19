"use client";
import { useEffect, useRef, useState } from "react";
import { gsap } from "@/lib/gsap";
import { modelos, type Modelo } from "@/data/modelos";
import { brl } from "@/lib/simulador";
import { useIdioma } from "@/lib/idioma";

type Filtro = "todos" | "ate9" | "m10" | "m12" | "pininfarina" | "fly";
const filtros: Filtro[] = ["todos", "ate9", "m10", "m12", "pininfarina", "fly"];

const passa = (m: Modelo, f: Filtro) => {
  if (f === "todos") return true;
  if (f === "pininfarina") return m.pininfarina;
  if (f === "fly") return m.fly;
  return m.grupo === f;
};

export default function Modelos() {
  const { d } = useIdioma();
  const [filtro, setFiltro] = useState<Filtro>("todos");
  const lista = useRef<HTMLUListElement>(null);
  const primeira = useRef(true);
  const visiveis = modelos.filter((m) => passa(m, filtro));

  // os cards entram suavemente quando o filtro muda
  useEffect(() => {
    if (primeira.current) {
      primeira.current = false;
      return;
    }
    const itens = lista.current?.querySelectorAll("li");
    if (itens?.length) gsap.fromTo(itens, { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.5, stagger: 0.05, ease: "power2.out" });
  }, [filtro]);

  return (
    <section id="modelos" className="bg-petroleo px-5 py-20 text-creme md:px-10 md:py-28">
      <p className="cursiva text-3xl md:text-5xl">{d.modelos.sub}</p>
      <h2 className="titulo mb-8 text-[clamp(2.5rem,7vw,6rem)]">{d.modelos.titulo}</h2>

      <div role="group" aria-label={d.modelos.filtros.aria} className="mb-10 flex flex-wrap gap-2 md:gap-3">
        {filtros.map((f) => (
          <button key={f} type="button" aria-pressed={filtro === f} onClick={() => setFiltro(f)} className="btn btn-chip">
            {d.modelos.filtros[f]}
          </button>
        ))}
      </div>

      {visiveis.length === 0 ? (
        <p className="text-sm opacity-70">{d.modelos.filtros.vazio}</p>
      ) : (
        <ul ref={lista} className="grid gap-3 sm:grid-cols-2 md:gap-4 lg:grid-cols-3">
          {visiveis.map((b) => (
            <li key={b.slug} className="group relative aspect-square overflow-hidden">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={b.thumb} alt={b.nome} loading="lazy" className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-petroleo/90 via-petroleo/20 to-transparent" />
              <div className="relative flex h-full flex-col justify-end gap-3 p-6">
                <h3 className="titulo text-4xl md:text-5xl">{b.nome}</h3>
                <p className="text-xs uppercase tracking-[0.2em] opacity-80">
                  {brl(b.valor)} <span className="opacity-60">{b.valorReal ? d.modelos.anuncio : d.modelos.ilustrativo}</span>
                </p>
                <div className="flex flex-wrap gap-3">
                  <a href={`/modelos/${b.slug}`} className="btn btn-claro !px-5 !py-2.5">
                    {d.modelos.detalhes}
                  </a>
                  <a
                    href="#simulador"
                    onClick={() => window.dispatchEvent(new CustomEvent("nx:modelo", { detail: b.slug }))}
                    className="btn btn-borda !px-5 !py-2.5"
                  >
                    {d.modelos.simular}
                  </a>
                </div>
              </div>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
