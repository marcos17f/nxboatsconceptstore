"use client";
import { useCallback, useEffect, useState } from "react";

export default function GaleriaModelo({ fotos, nome }: { fotos: string[]; nome: string }) {
  const [aberta, setAberta] = useState<number | null>(null);

  const ir = useCallback(
    (d: number) => setAberta((i) => (i === null ? i : (i + d + fotos.length) % fotos.length)),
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

  return (
    <>
      <ul className="columns-2 gap-3 md:columns-3 md:gap-4">
        {fotos.map((src, i) => (
          <li key={src} className="mb-3 break-inside-avoid md:mb-4">
            <button type="button" onClick={() => setAberta(i)} aria-label={`Ampliar foto ${i + 1} de ${nome}`} className="block w-full overflow-hidden">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={src} alt={`${nome}, foto ${i + 1}`} loading="lazy" className="w-full transition-transform duration-700 hover:scale-105" />
            </button>
          </li>
        ))}
      </ul>

      {aberta !== null && (
        <div role="dialog" aria-modal="true" aria-label={`Fotos de ${nome}`} className="fixed inset-0 z-[70] flex items-center justify-center bg-black/90 p-4" onClick={() => setAberta(null)}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={fotos[aberta]} alt={`${nome}, foto ${aberta + 1}`} className="max-h-full max-w-full object-contain" onClick={(e) => e.stopPropagation()} />
          <button type="button" onClick={() => setAberta(null)} aria-label="Fechar" className="absolute right-4 top-4 border border-white px-3 py-1 text-xs uppercase tracking-[0.2em] text-white">
            Fechar
          </button>
          {fotos.length > 1 && (
            <>
              <button type="button" onClick={(e) => { e.stopPropagation(); ir(-1); }} aria-label="Foto anterior" className="absolute left-3 top-1/2 -translate-y-1/2 border border-white px-3 py-2 text-white">
                ‹
              </button>
              <button type="button" onClick={(e) => { e.stopPropagation(); ir(1); }} aria-label="Próxima foto" className="absolute right-3 top-1/2 -translate-y-1/2 border border-white px-3 py-2 text-white">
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
