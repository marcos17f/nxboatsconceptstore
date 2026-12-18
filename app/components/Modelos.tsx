"use client";
import { modelos } from "@/data/modelos";
import { brl } from "@/lib/simulador";

export default function Modelos() {
  return (
    <section id="modelos" className="bg-petroleo px-5 py-20 text-creme md:px-10 md:py-28">
      <p className="cursiva text-3xl md:text-5xl">os modelos</p>
      <h2 className="titulo mb-10 text-[clamp(2.5rem,7vw,6rem)]">Escolha a sua NX</h2>

      <ul className="grid gap-3 sm:grid-cols-2 md:gap-4 lg:grid-cols-3">
        {modelos.map((b) => (
          <li key={b.slug} className="group relative aspect-square overflow-hidden">
            {b.video ? (
              <video
                src={b.video}
                poster={b.capa}
                autoPlay
                muted
                loop
                playsInline
                preload="metadata"
                aria-label={b.nome}
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
            ) : (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={b.capa} alt={b.nome} loading="lazy" className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-petroleo/90 via-petroleo/20 to-transparent" />
            <div className="relative flex h-full flex-col justify-end gap-3 p-6">
              <h3 className="titulo text-4xl md:text-5xl">{b.nome}</h3>
              <p className="text-xs uppercase tracking-[0.2em] opacity-80">
                {brl(b.valor)} <span className="opacity-60">{b.valorReal ? "(anúncio, confirmar)" : "(valor ilustrativo)"}</span>
              </p>
              <div className="flex gap-3">
                <a href={`/modelos/${b.slug}`} className="bg-creme px-4 py-2 text-xs uppercase tracking-[0.2em] text-petroleo">
                  Ver detalhes
                </a>
                <a
                  href="#simulador"
                  onClick={() => window.dispatchEvent(new CustomEvent("nx:modelo", { detail: b.slug }))}
                  className="border border-creme px-4 py-2 text-xs uppercase tracking-[0.2em] hover:bg-creme hover:text-petroleo"
                >
                  Simular
                </a>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
