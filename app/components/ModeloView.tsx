"use client";
import Link from "next/link";
import type { Modelo } from "@/data/modelos";
import { traduzSpec } from "@/lib/dicionario";
import { useIdioma } from "@/lib/idioma";
import { brl } from "@/lib/simulador";
import GaleriaModelo from "./GaleriaModelo";

export default function ModeloView({ m, outros }: { m: Modelo; outros: { slug: string; nome: string }[] }) {
  const { idioma, d } = useIdioma();
  const t = d.modelo;
  const specs = m.specs.map((s) => traduzSpec(d, s.k, s.v));

  return (
    <main>
      <section className="relative flex min-h-[80svh] items-end overflow-hidden bg-petroleo text-white">
        {m.capa && (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={m.capa} alt={m.nome} className="absolute inset-0 h-full w-full object-cover" />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-petroleo/90 via-petroleo/20 to-petroleo/40" />
        <div className="relative w-full px-5 pb-12 md:px-10 md:pb-16">
          <Link href="/#modelos" className="mb-6 inline-block text-xs uppercase tracking-[0.2em] opacity-80 hover:opacity-100">
            {t.todos}
          </Link>
          <h1 className="titulo text-[clamp(3rem,10vw,9rem)]">{m.nome}</h1>
          <p className="mt-3 text-sm uppercase tracking-[0.2em] opacity-90">
            {brl(m.valor)} <span className="opacity-60">{m.valorReal ? t.valorAnuncio : t.ilustrativo}</span>
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link href={`/?modelo=${m.slug}#simulador`} className="btn btn-laranja">
              {t.simularFin}
            </Link>
            <Link href="/#loja" className="btn btn-borda">
              {t.visitar}
            </Link>
          </div>
        </div>
      </section>

      {(m.descricao.length > 0 || specs.length > 0) && (
        <section className="grid gap-12 bg-creme px-5 py-20 md:grid-cols-[1.1fr_1fr] md:px-10 md:py-28">
          <div>
            <p className="cursiva text-3xl md:text-5xl">{t.sobre}</p>
            <h2 className="titulo mb-8 text-[clamp(2.5rem,6vw,5rem)]">{m.nome}</h2>
            <div className="max-w-xl space-y-4 text-base leading-relaxed">
              {m.descricao.map((p) => (
                <p key={p}>{p}</p>
              ))}
              {idioma !== "pt" && m.descricao.length > 0 && <p className="text-xs italic opacity-60">{t.descNota}</p>}
            </div>
          </div>
          {specs.length > 0 && (
            <div>
              <p className="titulo mb-4 text-2xl">{t.ficha}</p>
              <dl className="border-t border-petroleo/20">
                {specs.map((s) => (
                  <div key={s.k} className="flex items-baseline justify-between gap-6 border-b border-petroleo/20 py-3">
                    <dt className="text-xs uppercase tracking-[0.18em] opacity-70">{s.k}</dt>
                    <dd className="text-right text-lg">{s.v}</dd>
                  </div>
                ))}
              </dl>
            </div>
          )}
        </section>
      )}

      <section className="bg-creme px-5 py-20 md:px-10 md:py-28">
        <p className="cursiva text-3xl md:text-5xl">{t.galeria}</p>
        <h2 className="titulo mb-10 text-[clamp(2.5rem,6vw,5rem)]">{t.veja}</h2>
        {m.fotos.length > 1 ? <GaleriaModelo fotos={m.fotos} dims={m.dims} nome={m.nome} /> : <p className="text-sm opacity-70">{t.poucas}</p>}
      </section>

      <section className="bg-petroleo px-5 py-20 text-creme md:px-10 md:py-28">
        <h2 className="titulo mb-8 text-3xl md:text-5xl">{t.outros}</h2>
        <ul className="flex flex-wrap gap-3">
          {outros.map((o) => (
            <li key={o.slug}>
              <Link href={`/modelos/${o.slug}`} className="btn btn-chip">
                {o.nome}
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
