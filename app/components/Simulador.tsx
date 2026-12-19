"use client";
import { useEffect, useRef, useState } from "react";
import { gsap } from "@/lib/gsap";
import { financiamento as fin, loja } from "@/data/barcos";
import { modelos as barcos } from "@/data/modelos";
import { brl, simular } from "@/lib/simulador";
import { fmt } from "@/lib/dicionario";
import { useIdioma } from "@/lib/idioma";

const R = 120;
const C = 2 * Math.PI * R;

export default function Simulador() {
  const [id, setId] = useState<string>("n310");
  const [entradaPct, setEntradaPct] = useState(fin.entradaPadrao);
  const [prazo, setPrazo] = useState(fin.prazoPadrao);
  const arco = useRef<SVGCircleElement>(null);
  const { d } = useIdioma();
  const s = d.simulador;

  const barco = barcos.find((b) => b.slug === id) ?? barcos[0];
  const entrada = Math.round(barco.valor * entradaPct);
  const r = simular(barco.valor, entrada, prazo, fin.taxaMensal);

  useEffect(() => {
    const on = (e: Event) => setId((e as CustomEvent<string>).detail);
    const doLink = new URLSearchParams(window.location.search).get("modelo");
    if (doLink && barcos.some((b) => b.slug === doLink)) queueMicrotask(() => setId(doLink));
    window.addEventListener("nx:modelo", on);
    return () => window.removeEventListener("nx:modelo", on);
  }, []);

  useEffect(() => {
    gsap.to(arco.current, { strokeDashoffset: C * (1 - entradaPct), duration: 0.5, ease: "power2.out" });
  }, [entradaPct]);

  const msg = r
    ? fmt(s.msg, { modelo: barco.nome, entrada: brl(entrada), prazo, parcela: brl(r.parcela) })
    : s.msgGeral;
  const href = loja.whatsapp ? `https://wa.me/${loja.whatsapp}?text=${encodeURIComponent(msg)}` : loja.instagram;

  return (
    <section id="simulador" className="bg-petroleo px-5 py-24 text-creme md:px-10 md:py-36">
      <p className="cursiva text-3xl md:text-5xl">{s.sub}</p>
      <h2 className="titulo mb-12 text-[clamp(2.5rem,7vw,6rem)]">{s.titulo}</h2>

      <div className="grid items-center gap-12 md:grid-cols-2">
        <form className="space-y-8" onSubmit={(e) => e.preventDefault()}>
          <label className="block">
            <span className="text-xs uppercase tracking-[0.2em] opacity-70">{s.modelo}</span>
            <select
              value={id}
              onChange={(e) => setId(e.target.value)}
              className="mt-2 w-full border border-creme/40 bg-petroleo px-4 py-3 text-lg"
            >
              {barcos.map((b) => (
                <option key={b.slug} value={b.slug}>
                  {b.nome} · {brl(b.valor)}
                </option>
              ))}
            </select>
          </label>

          <label className="block">
            <span className="flex justify-between text-xs uppercase tracking-[0.2em] opacity-70">
              <span>{s.entrada}</span>
              <span>
                {brl(entrada)} · {Math.round(entradaPct * 100)}%
              </span>
            </span>
            <input
              type="range"
              min={fin.entradaMin}
              max={fin.entradaMax}
              step={0.01}
              value={entradaPct}
              onChange={(e) => setEntradaPct(Number(e.target.value))}
              className="mt-3 w-full"
            />
          </label>

          <fieldset>
            <legend className="text-xs uppercase tracking-[0.2em] opacity-70">{s.prazo}</legend>
            <div className="mt-3 flex flex-wrap gap-2">
              {fin.prazos.map((p) => (
                <button
                  type="button"
                  key={p}
                  onClick={() => setPrazo(p)}
                  aria-pressed={p === prazo}
                  className="btn btn-chip"
                >
                  {p}x
                </button>
              ))}
            </div>
          </fieldset>
        </form>

        <div className="flex flex-col items-center gap-6">
          <div className="relative aspect-square w-[min(80vw,340px)]">
            <svg viewBox="0 0 280 280" className="h-full w-full -rotate-90" aria-hidden>
              <circle cx="140" cy="140" r={R} fill="none" stroke="currentColor" strokeOpacity="0.2" strokeWidth="2" />
              <circle
                ref={arco}
                cx="140"
                cy="140"
                r={R}
                fill="none"
                stroke="var(--turquesa)"
                strokeWidth="4"
                strokeLinecap="round"
                strokeDasharray={C}
                strokeDashoffset={C * (1 - fin.entradaPadrao)}
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center text-center" aria-live="polite">
              <span className="text-[10px] uppercase tracking-[0.3em] opacity-70">{fmt(s.de, { n: prazo })}</span>
              <span className="titulo text-5xl md:text-6xl">{r ? brl(r.parcela) : "—"}</span>
              <span className="text-[10px] uppercase tracking-[0.3em] text-turquesa">{fmt(s.taxa, { n: (fin.taxaMensal * 100).toFixed(2).replace(".", ",") })}</span>
            </div>
          </div>

          {r && (
            <dl className="grid w-full max-w-sm grid-cols-3 gap-4 text-center text-xs uppercase tracking-[0.15em]">
              <div><dt className="opacity-60">{s.financiado}</dt><dd className="mt-1 text-sm">{brl(r.financiado)}</dd></div>
              <div><dt className="opacity-60">{s.total}</dt><dd className="mt-1 text-sm">{brl(r.totalPago)}</dd></div>
              <div><dt className="opacity-60">{s.juros}</dt><dd className="mt-1 text-sm">{brl(r.juros)}</dd></div>
            </dl>
          )}

          <a href={href} target="_blank" rel="noopener noreferrer" className="btn btn-laranja !px-8 !py-4">
            {loja.whatsapp ? s.falarWpp : s.falar}
          </a>
        </div>
      </div>

      <p className="mt-12 max-w-2xl text-xs leading-relaxed opacity-60">
        {s.aviso}
      </p>
    </section>
  );
}
