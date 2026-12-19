"use client";
import { useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { loja } from "@/data/barcos";
import { fmt } from "@/lib/dicionario";
import { useIdioma } from "@/lib/idioma";

const NX_INSTAGRAM = "https://www.instagram.com/nxboats/";

// o ano vem só do cliente (o servidor usa 2026), para a data instável não entrar na renderização estática
const semInscricao = () => () => {};
const anoAtual = () => new Date().getFullYear();

export default function Footer() {
  const ano = useSyncExternalStore(semInscricao, anoAtual, () => 2026);
  const [nome, setNome] = useState("");
  const { d } = useIdioma();
  const f = d.footer;

  const enviar = (e: React.FormEvent) => {
    e.preventDefault();
    const n = nome.trim();
    const msg = fmt(f.msg, { nome: n ? fmt(f.sou, { n }) : "" });
    const url = loja.whatsapp ? `https://wa.me/${loja.whatsapp}?text=${encodeURIComponent(msg)}` : loja.instagram;
    window.open(url, "_blank", "noopener,noreferrer");
  };

  const mapa = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(loja.endereco)}`;
  const col = "mb-3 text-[10px] uppercase tracking-[0.25em] text-turquesa";
  const link = "block py-1 text-sm text-creme/75 transition-colors hover:text-creme";

  return (
    <footer className="relative mt-[-1px] bg-[#061923] text-creme">
      <svg className="pointer-events-none absolute inset-x-0 top-0 h-16 w-full -translate-y-[calc(100%-1px)] text-[#061923] md:h-24" viewBox="0 0 1440 120" preserveAspectRatio="none" aria-hidden>
        <path fill="currentColor" d="M0 120V0c260 0 330 120 720 120S1180 0 1440 0v120Z" />
      </svg>

      <div className="grid gap-12 px-5 pb-12 pt-10 md:grid-cols-[1.2fr_1fr] md:px-10 md:pt-16">
        <div>
          <h2 className="text-[clamp(2.2rem,5vw,4.4rem)] leading-[1]" style={{ fontFamily: "var(--font-serif), serif" }}>
            {f.titulo}
            <br />
            <span className="cursiva text-turquesa">{f.titulo2}</span>
          </h2>
          <form onSubmit={enviar} className="mt-8 max-w-md">
            <p className="mb-3 text-sm text-creme/70">{f.texto}</p>
            <label className="sr-only" htmlFor="rodape-nome">
              {f.nome}
            </label>
            <div className="flex flex-col gap-3 sm:flex-row">
              <input
                id="rodape-nome"
                value={nome}
                onChange={(e) => setNome(e.target.value)}
                placeholder={f.nome}
                autoComplete="given-name"
                className="min-w-0 flex-1 rounded-full border border-creme/30 bg-transparent px-5 py-3 text-sm placeholder:text-creme/40"
              />
              <button type="submit" className="btn btn-laranja">
                {f.botao}
              </button>
            </div>
          </form>
        </div>

        <nav aria-label={f.aria} className="grid grid-cols-2 gap-8 sm:grid-cols-3">
          <div>
            <p className={col}>{f.modelos}</p>
            <Link href="/#modelos" className={link}>{f.todos}</Link>
            <Link href="/modelos/n310" className={link}>NX 310 Impact</Link>
            <Link href="/modelos/n44" className={link}>NX 44 Pininfarina</Link>
            <Link href="/modelos/n50" className={link}>NX 50 Invictus</Link>
          </div>
          <div>
            <p className={col}>{f.loja}</p>
            <Link href="/#loja" className={link}>{f.visite}</Link>
            <Link href="/#simulador" className={link}>{f.simulador}</Link>
            <a href={mapa} target="_blank" rel="noopener noreferrer" className={link}>{f.chegar}</a>
          </div>
          <div>
            <p className={col}>{f.siga}</p>
            <a href={loja.instagram} target="_blank" rel="noopener noreferrer" className={link}>{f.conceptStore}</a>
            <a href={NX_INSTAGRAM} target="_blank" rel="noopener noreferrer" className={link}>NX Boats</a>
          </div>
        </nav>
      </div>

      <div className="px-5 pb-6 md:px-10">
        <a
          href={loja.instagram}
          target="_blank"
          rel="noopener noreferrer"
          className="group flex flex-col gap-3 border-y border-creme/15 py-8 transition-colors hover:border-turquesa md:flex-row md:items-center md:justify-between"
        >
          <span className="flex items-center gap-4 text-xs uppercase tracking-[0.25em] text-creme/70">
            <svg viewBox="0 0 24 24" className="h-6 w-6 text-turquesa" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
              <rect x="3" y="3" width="18" height="18" rx="5" />
              <circle cx="12" cy="12" r="4" />
              <circle cx="17.4" cy="6.6" r="1" fill="currentColor" stroke="none" />
            </svg>
            {f.insta}
          </span>
          <span className="text-[clamp(1.8rem,4.5vw,3.6rem)] leading-none transition-transform duration-300 group-hover:translate-x-1" style={{ fontFamily: "var(--font-serif), serif" }}>
            @nxboatsconceptstore <span className="text-turquesa">↗</span>
          </span>
        </a>
      </div>

      <div className="titulo pointer-events-none select-none overflow-hidden whitespace-nowrap px-5 text-center text-[clamp(5rem,23vw,22rem)] leading-[0.78] tracking-[0.02em] text-creme/[0.06] md:px-10" aria-hidden>
        NX BOATS
      </div>

      <div className="flex flex-col gap-3 border-t border-creme/10 px-5 py-6 text-[11px] uppercase tracking-[0.18em] text-creme/60 md:flex-row md:items-center md:justify-between md:px-10">
        <span>
          © {ano} {f.copy}
        </span>
        <span>
          {f.dev} <b className="font-semibold text-creme">MarcosLab</b>
        </span>
        <button type="button" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} className="text-left uppercase tracking-[0.18em] hover:text-creme md:text-right">
          {f.topo}
        </button>
      </div>
    </footer>
  );
}
