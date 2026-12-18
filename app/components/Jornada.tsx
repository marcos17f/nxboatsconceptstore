"use client";
import { useRef, useState } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "@/lib/gsap";

// Etapas genéricas da compra. Confirmar com a NX antes de publicar.
const etapas = [
  { t: "Conheça", d: "Visite a Concept Store em Maringá e veja os modelos de perto." },
  { t: "Escolha", d: "Defina o modelo e a configuração ideais para o seu uso." },
  { t: "Financie", d: "Simule entrada e parcelas e fale com a equipe." },
  { t: "Navegue", d: "Receba a sua NX e comece a viver a água." },
];

const R = 150;
const C = 2 * Math.PI * R;

export default function Jornada() {
  const root = useRef<HTMLElement>(null);
  const arco = useRef<SVGCircleElement>(null);
  const [passo, setPasso] = useState(0);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.set(arco.current, { strokeDasharray: C, strokeDashoffset: C });
        gsap.to(arco.current, {
          strokeDashoffset: 0,
          ease: "none",
          scrollTrigger: {
            trigger: root.current,
            start: "top top",
            end: "+=200%",
            scrub: 0.5,
            pin: true,
            onUpdate: (s) => setPasso(Math.min(etapas.length - 1, Math.floor(s.progress * etapas.length))),
          },
        });
      });
      mm.add("(prefers-reduced-motion: reduce)", () => {
        gsap.set(arco.current, { strokeDasharray: C, strokeDashoffset: 0 });
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section
      id="jornada"
      ref={root}
      className="relative flex min-h-svh flex-col items-center justify-center gap-10 bg-creme px-5 py-20 md:flex-row md:gap-24 md:px-10"
    >
      <div className="relative aspect-square w-[min(80vw,420px)]">
        <svg viewBox="0 0 340 340" className="h-full w-full -rotate-90" aria-hidden>
          <circle cx="170" cy="170" r={R} fill="none" stroke="currentColor" strokeOpacity="0.15" strokeWidth="2" />
          <circle ref={arco} cx="170" cy="170" r={R} fill="none" stroke="var(--turquesa)" strokeWidth="3" strokeLinecap="round" />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
          <span className="cursiva text-3xl">0{passo + 1}</span>
          <span className="titulo text-6xl">{etapas[passo].t}</span>
        </div>
      </div>
      <div className="max-w-md">
        <p className="cursiva text-3xl md:text-5xl">da primeira visita</p>
        <h2 className="titulo text-[clamp(2.5rem,6vw,5rem)]">à sua entrega</h2>
        <ol className="mt-8 space-y-4">
          {etapas.map((e, i) => (
            <li key={e.t} className={`transition-opacity duration-300 ${i === passo ? "opacity-100" : "opacity-35"}`}>
              <span className="titulo text-xl">{e.t}</span>
              <p className="text-sm">{e.d}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
