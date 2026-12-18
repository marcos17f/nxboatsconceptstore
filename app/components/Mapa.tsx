"use client";
import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "@/lib/gsap";

// Projeção simples (lon/lat -> viewBox 800x700, 50px por grau). Costa aproximada, só ilustrativa.
const proj = ([lon, lat]: [number, number]) => `${((lon + 57) * 50).toFixed(0)},${((-20 - lat) * 50).toFixed(0)}`;
const xy = (p: [number, number]) => proj(p).split(",").map(Number) as [number, number];

const costa: [number, number][] = [
  [-53.4, -33.7], [-52.1, -32.1], [-50.8, -30.8], [-50.1, -30], [-49.7, -29.3], [-49.2, -28.6], [-48.8, -28.3],
  [-48.6, -27.6], [-48.65, -26.9], [-48.6, -26.2], [-48.5, -25.5], [-47.9, -25], [-47.1, -24.4], [-46.3, -24],
  [-45.4, -23.7], [-44.7, -23.3], [-43.2, -23], [-42, -22.9], [-41, -22],
];
const terra =
  "M" + costa.map(proj).join(" L") + " L800,0 L0,0 L0,685 Z";

const maringa: [number, number] = [-51.94, -23.42];
const saoPaulo: [number, number] = [-46.63, -23.55];
const sul: [number, number] = [-49.27, -25.43];

const paradas = [
  { nome: "Maringá", desc: "Concept Store NX", p: maringa, forte: true },
  { nome: "Sul do Brasil", desc: "Entregas e eventos", p: sul },
  { nome: "São Paulo", desc: "SPBS 2026", p: saoPaulo },
];

const rota = `M${proj(maringa)} Q${xy([-50.3, -25.2]).join(",")} ${proj(sul)} Q${xy([-48, -25]).join(",")} ${proj(saoPaulo)}`;

export default function Mapa() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(".rota", {
          strokeDashoffset: 1,
          ease: "none",
          scrollTrigger: { trigger: root.current, start: "top 60%", end: "center 40%", scrub: 0.6 },
        });
        gsap.from(".pin", {
          scale: 0,
          transformOrigin: "50% 50%",
          stagger: 0.25,
          ease: "back.out(2)",
          scrollTrigger: { trigger: root.current, start: "top 55%", end: "center 45%", scrub: 0.6 },
        });
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section ref={root} className="bg-creme px-5 py-24 md:px-10 md:py-36">
      <div className="grid items-center gap-10 md:grid-cols-[1fr_1.3fr]">
        <div>
          <p className="cursiva text-3xl md:text-5xl">de Maringá</p>
          <h2 className="titulo mb-8 text-[clamp(2.5rem,6vw,5rem)]">para o Brasil</h2>
          <ul className="space-y-4">
            {paradas.map((s) => (
              <li key={s.nome} className="flex items-baseline gap-3 border-t border-petroleo/20 pt-3">
                <span className={`h-2.5 w-2.5 shrink-0 rounded-full ${s.forte ? "bg-laranja" : "bg-turquesa"}`} aria-hidden />
                <span className="titulo text-xl">{s.nome}</span>
                <span className="text-sm opacity-70">{s.desc}</span>
              </li>
            ))}
          </ul>
          <p className="mt-6 text-xs opacity-50">Mapa ilustrativo, posições aproximadas.</p>
        </div>

        <svg viewBox="0 0 800 700" role="img" aria-label="Mapa ilustrado do Sul e Sudeste do Brasil com Maringá, o Sul do Brasil e São Paulo" className="w-full rounded-sm">
          <rect width="800" height="700" fill="#cfe9e4" />
          {[0, 1, 2].map((i) => (
            <path key={i} d={terra} fill="none" stroke="#9ccfc7" strokeWidth={14 + i * 14} strokeOpacity={0.35 - i * 0.1} strokeLinejoin="round" />
          ))}
          <path d={terra} fill="#efe4cb" stroke="#b9a984" strokeWidth="1.5" />
          {/* rosa dos ventos */}
          <g transform="translate(90 600)" stroke="#8a7a58" fill="none" strokeWidth="1">
            <circle r="30" />
            <path d="M0,-40 L6,0 L0,40 L-6,0 Z" fill="#8a7a58" fillOpacity="0.4" />
            <path d="M-40,0 L0,-6 L40,0 L0,6 Z" />
            <text y="-46" textAnchor="middle" fontSize="12" fill="#8a7a58" stroke="none">N</text>
          </g>
          <path className="rota" d={rota} pathLength={1} strokeDasharray="1" fill="none" stroke="#e8743b" strokeWidth="2.5" strokeLinecap="round" style={{ strokeDasharray: "0.012 0.012" }} />
          {paradas.map((s) => {
            const [x, y] = xy(s.p);
            return (
              <g key={s.nome} className="pin">
                <circle cx={x} cy={y} r={s.forte ? 11 : 8} fill={s.forte ? "#e8743b" : "#2bb3a8"} stroke="#fff" strokeWidth="3" />
                <text x={x + 16} y={y + 5} fontSize="20" fontStyle="italic" fontFamily="var(--font-serif), serif" fill="#0a2430">
                  {s.nome}
                </text>
              </g>
            );
          })}
        </svg>
      </div>
    </section>
  );
}
