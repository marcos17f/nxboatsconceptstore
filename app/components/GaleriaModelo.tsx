"use client";
import { useCallback, useEffect, useState } from "react";
import { fmt } from "@/lib/dicionario";
import { useIdioma } from "@/lib/idioma";

export default function GaleriaModelo({ fotos, dims, nome }: { fotos: string[]; dims: [number, number][]; nome: string }) {
  const [aberta, setAberta] = useState<number | null>(null);
  const { d } = useIdioma();

  const ir = useCallback(
    (delta: number) => setAberta((i) => (i === null ? i : (i + delta + fotos.length) % fotos.length)),
    [fotos.length],
  );

  useEffect(() => {
    if (aberta === null) return;
    const tecla = (e: KeyboardEvent) => {
      if (e.key === "Escape") setAberta(null);
      if (e.key === "ArrowRight") ir(1);
      if (e.key === "ArrowLeft") ir(-1);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", tecla);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", tecla);
    };
  }, [aberta, ir]);

  const m = d.modelo;

  return (
    <>
      <ul className="columns-2 gap-3 md:columns-3 md:gap-4">
        {fotos.map((src, i) => (
          <li key={src} className="mb-3 break-inside-avoid md:mb-4">
            <button type="button" onClick={() => setAberta(i)} aria-label={fmt(m.ampliar, { n: i + 1, nome })} className="block w-full overflow-hidden">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={src} alt={fmt(m.foto, { nome, n: i + 1 })} width={dims[i][0]} height={dims[i][1]} loading="lazy" className="h-auto w-full transition-transform duration-700 hover:scale-105" />
            </button>
          </li>
        ))}
      </ul>

      {aberta !== null && (
        <div role="dialog" aria-modal="true" aria-label={fmt(m.fotosDe, { nome })} className="fixed inset-0 z-[70] flex items-center justify-center bg-black/90 p-4" onClick={() => setAberta(null)}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={fotos[aberta]} alt={fmt(m.foto, { nome, n: aberta + 1 })} className="max-h-full max-w-full object-contain" onClick={(e) => e.stopPropagation()} />
          <button type="button" onClick={() => setAberta(null)} aria-label={m.fechar} className="btn btn-borda absolute right-4 top-4 !px-4 !py-2 text-white">
            {m.fechar}
          </button>
          {fotos.length > 1 && (
            <>
              <button type="button" onClick={(e) => { e.stopPropagation(); ir(-1); }} aria-label={m.anterior} className="absolute left-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white text-white transition-colors hover:bg-white hover:text-petroleo">
                ‹
              </button>
              <button type="button" onClick={(e) => { e.stopPropagation(); ir(1); }} aria-label={m.proxima} className="absolute right-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white text-white transition-colors hover:bg-white hover:text-petroleo">
                ›
              </button>
            </>
          )}
          <p className="absolute bottom-4 text-xs uppercase tracking-[0.2em] text-white/70">
            {aberta + 1} / {fotos.length}
          </p>
        </div>
      )}
    </>
  );
}
