import { loja } from "@/data/barcos";

export default function Loja() {
  const mapa = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(loja.endereco)}`;
  return (
    <section id="loja" className="relative overflow-hidden bg-petroleo text-creme">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/media/loja-fachada.jpg" alt="Fachada da NX Boats Concept Store à noite" loading="lazy" className="absolute inset-0 h-full w-full object-cover opacity-40" />
      <div className="absolute inset-0 bg-gradient-to-r from-petroleo via-petroleo/80 to-petroleo/40" />
      <div className="relative grid items-center gap-12 px-5 py-24 md:grid-cols-2 md:px-10 md:py-32">
        <div>
          <p className="cursiva text-3xl md:text-5xl">visite a loja</p>
          <h2 className="titulo mb-8 text-[clamp(2.5rem,7vw,6rem)]">Concept Store Maringá</h2>
          <address className="mb-8 max-w-md text-lg not-italic">{loja.endereco}</address>
          <div className="flex flex-wrap gap-4">
            <a href={mapa} target="_blank" rel="noopener noreferrer" className="bg-laranja px-6 py-3 text-xs uppercase tracking-[0.2em] text-petroleo">
              Abrir no mapa
            </a>
            <a href={loja.instagram} target="_blank" rel="noopener noreferrer" className="border border-creme px-6 py-3 text-xs uppercase tracking-[0.2em]">
              Instagram
            </a>
          </div>
        </div>
        <video
          src="/media/loja-apresentacao.mp4"
          poster="/media/loja-apresentacao.jpg"
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          aria-label="Apresentação da NX Boats Concept Store"
          className="mx-auto aspect-[9/16] max-h-[80svh] w-full max-w-sm bg-black object-cover shadow-2xl"
        />
      </div>
    </section>
  );
}
