"use client";
import { useRef, useState } from "react";
import { useGSAP } from "@gsap/react";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { useIdioma } from "@/lib/idioma";

// Artes 2000x1125 com fundo #061923. x/y em % da arte original.
// Legendas descrevem só o que aparece nos desenhos e nas fotos oficiais. As vistas "Lazer" e "Cabines" são ilustrativas.
type Chamada = { x: number; y: number; lado: "cima" | "baixo"; t: string; s: string };

// estrutura e posições; os textos (nome, rótulo, alt, legendas) vêm do dicionário, na mesma ordem
const estrutura: { nome: string; rotulo: string; img: string; alt: string; chamadas: Chamada[] }[] = [
  {
    nome: "Convés",
    rotulo: "Convés principal",
    img: "/media/bp-conves.jpg",
    alt: "Desenho em linhas do convés do N44 visto de cima",
    chamadas: [
      { x: 9.2, y: 66, lado: "baixo", t: "Motores de popa", s: "três motores de popa" },
      { x: 25, y: 48, lado: "cima", t: "Solário de popa", s: "área de descanso na popa" },
      { x: 28.8, y: 78, lado: "baixo", t: "Plataformas laterais", s: "asas de popa com piso de teca" },
      { x: 50.7, y: 57, lado: "cima", t: "Posto de comando & hardtop", s: "console, cockpit e painel" },
      { x: 59.3, y: 77, lado: "baixo", t: "Passadiços", s: "circulação lateral" },
      { x: 72.4, y: 54, lado: "cima", t: "Solário de proa", s: "visto de cima, com almofadas" },
      { x: 82.2, y: 66, lado: "baixo", t: "Mesa de apoio, proa", s: "área auxiliar na proa" },
    ],
  },
  {
    nome: "Lazer",
    rotulo: "Área de lazer (ilustrativo)",
    img: "/media/bp-lazer.jpg",
    alt: "Desenho em linhas da área de lazer do N44 (ilustrativo)",
    chamadas: [
      { x: 9.2, y: 64, lado: "baixo", t: "Motores de popa", s: "três motores de popa" },
      { x: 25.5, y: 53, lado: "cima", t: "Espreguiçadeiras", s: "três, de frente para a popa" },
      { x: 37, y: 57, lado: "baixo", t: "Lounge em U", s: "sofá com mesa central" },
      { x: 50.5, y: 54, lado: "cima", t: "Bar e pia", s: "bancada com pia" },
      { x: 58, y: 64, lado: "baixo", t: "Posto de comando", s: "dois assentos e painel" },
      { x: 72, y: 58, lado: "cima", t: "Solário de proa", s: "assentos estofados" },
    ],
  },
  {
    nome: "Cabines",
    rotulo: "Abaixo do convés (ilustrativo)",
    img: "/media/bp-cabines.jpg",
    alt: "Desenho em linhas da planta das cabines (ilustrativo)",
    chamadas: [
      { x: 9.2, y: 57, lado: "baixo", t: "Motores de popa", s: "três motores de popa" },
      { x: 30, y: 53, lado: "cima", t: "Cockpit e salão", s: "área aberta ao centro" },
      { x: 46, y: 48, lado: "baixo", t: "Cabine de beliches", s: "duas camas individuais" },
      { x: 59.5, y: 46, lado: "cima", t: "Banheiros", s: "com chuveiro" },
      { x: 76.5, y: 57, lado: "baixo", t: "Cabine de proa", s: "cama de casal" },
    ],
  },
];

// Recorte justo em volta do barco (em % da arte). As legendas ficam em faixas fora do desenho, em cima e embaixo.
const X0 = 3, X1 = 98, Y0 = 30, Y1 = 81;
const W = X1 - X0;
const H = Y1 - Y0;
const ASPECTO = (2000 * W) / (1125 * H);
const X = (v: number) => ((v - X0) * 100) / W;
const Y = (v: number) => ((v - Y0) * 100) / H;
const FAIXA = "3.5rem";
const RECORTE = {
  maskImage: "linear-gradient(to right, transparent, #000 2%, #000 98%, transparent), linear-gradient(to bottom, transparent, #000 2%, #000 98%, transparent)",
  WebkitMaskImage: "linear-gradient(to right, transparent, #000 2%, #000 98%, transparent), linear-gradient(to bottom, transparent, #000 2%, #000 98%, transparent)",
  maskComposite: "intersect",
  WebkitMaskComposite: "source-in",
} as const;

export default function Blueprint() {
  const root = useRef<HTMLElement>(null);
  const st = useRef<ScrollTrigger | null>(null);
  const marcas = useRef<{ alvo: number[]; total: number }>({ alvo: [], total: 1 });
  const [tab, setTab] = useState(0);
  const { d } = useIdioma();
  const abas = estrutura.map((a, i) => ({
    ...a,
    ...d.blueprint.abas[i],
    chamadas: a.chamadas.map((c, j) => ({ ...c, ...d.blueprint.abas[i].chamadas[j] })),
  }));

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(min-width: 768px) and (prefers-reduced-motion: no-preference)", () => {
        const el = root.current!;
        const q = <T extends Element = HTMLElement>(s: string) => gsap.utils.toArray<T>(s, el);
        gsap.set(q("[class*='bp-img-'], [class*='bp-grupo-']"), { autoAlpha: 1 });
        gsap.set(q("[class*='bp-img-']"), { clipPath: "inset(0 100% 0 0)" });
        gsap.set(q(".bp-c"), { opacity: 0 });
        gsap.set(q(".bp-linha"), { scaleY: 0 });
        gsap.set(".bp-scan", { opacity: 0 });

        const meios: number[] = [];
        const alvo: number[] = [];
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: el,
            start: "top top",
            end: "+=450%",
            scrub: 0.6,
            pin: true,
            onUpdate: (s) => {
              const t = s.progress * marcas.current.total;
              setTab(meios.filter((m) => t >= m).length);
            },
          },
        });
        st.current = tl.scrollTrigger ?? null;

        let t = 0;
        abas.forEach((_, k) => {
          const cs = q(`.bp-grupo-${k} .bp-c`);
          const ls = q(`.bp-grupo-${k} .bp-linha`);
          if (k > 0) {
            tl.to(q(`.bp-grupo-${k - 1} .bp-c`), { opacity: 0, duration: 0.3 }, t).to(
              q(`.bp-grupo-${k - 1} .bp-linha`),
              { scaleY: 0, duration: 0.3 },
              t,
            );
            t += 0.3;
          }
          // a varredura revela a nova vista e apaga a anterior da esquerda para a direita
          tl.to(".bp-scan", { opacity: 1, duration: 0.1 }, t)
            .fromTo(".bp-scan", { left: "0%" }, { left: "100%", duration: 1.1, ease: "none" }, t)
            .to(`.bp-img-${k}`, { clipPath: "inset(0 0% 0 0)", duration: 1.1, ease: "none" }, t)
            .to(".bp-scan", { opacity: 0, duration: 0.1 }, t + 1.05);
          if (k > 0) {
            tl.to(`.bp-img-${k - 1}`, { clipPath: "inset(0 0 0 100%)", duration: 1.1, ease: "none" }, t);
            meios.push(t + 0.55);
          }
          t += 1.1;
          tl.to(cs, { opacity: 1, duration: 0.4, stagger: 0.1 }, t).to(ls, { scaleY: 1, transformOrigin: "top", duration: 0.5, stagger: 0.1 }, t);
          t += 0.4 + cs.length * 0.1;
          alvo.push(t + 0.3);
          t += 1.2;
        });
        tl.to({}, { duration: 0.3 }, t);
        marcas.current = { alvo, total: tl.duration() };
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  const irPara = (i: number) => {
    setTab(i);
    const s = st.current;
    if (!s) return;
    const { alvo, total } = marcas.current;
    window.scrollTo({ top: s.start + (s.end - s.start) * (alvo[i] / total), behavior: "smooth" });
  };

  return (
    <section
      ref={root}
      data-tab={tab}
      className="bp relative flex min-h-svh flex-col overflow-hidden bg-[#071c27] px-5 pb-4 pt-[4.5rem] text-creme md:h-svh md:px-10"
      style={{
        backgroundImage:
          "linear-gradient(rgba(43,179,168,.05) 1px,transparent 1px),linear-gradient(90deg,rgba(43,179,168,.05) 1px,transparent 1px)",
        backgroundSize: "72px 72px",
      }}
    >
      <div className="grid gap-4 md:grid-cols-[1fr_26rem] md:items-end">
        <h2 className="flex flex-wrap items-baseline gap-x-4 leading-none">
          <span className="cursiva text-[clamp(2.6rem,4.6vw,4.4rem)]">{d.blueprint.t1}</span>
          <span className="text-[clamp(1.7rem,3.2vw,3rem)]" style={{ fontFamily: "var(--font-serif), serif" }}>
            {d.blueprint.t2}
          </span>
        </h2>
        <p className="text-sm leading-relaxed opacity-75 md:text-right">
          {d.blueprint.texto}
        </p>
      </div>

      <div className="mt-3 flex items-center justify-between gap-4 border-b border-turquesa/25 pb-2">
        <div role="tablist" aria-label={d.blueprint.aria} className="flex gap-6 md:gap-8">
          {abas.map((a, i) => (
            <button
              key={a.nome}
              role="tab"
              type="button"
              aria-selected={tab === i}
              onClick={() => irPara(i)}
              className={`relative pb-2 text-xs uppercase tracking-[0.2em] transition-colors ${tab === i ? "text-creme" : "text-creme/50 hover:text-creme/80"}`}
            >
              0{i + 1} {a.nome}
              <span className={`absolute inset-x-0 -bottom-[9px] h-[2px] bg-turquesa transition-opacity ${tab === i ? "opacity-100" : "opacity-0"}`} />
            </button>
          ))}
        </div>
        <div className="hidden items-center gap-3 text-[10px] uppercase tracking-[0.2em] text-creme/60 sm:flex">
          <svg viewBox="0 0 60 20" className="hidden h-4 w-12 text-turquesa sm:block" fill="none" stroke="currentColor" strokeWidth="1.2" aria-hidden>
            <path d="M2 13 L10 17 L50 17 L58 8 L40 8 L34 3 L18 3 L16 8 L6 9 Z" />
          </svg>
          {abas[tab].rotulo}
        </div>
      </div>

      <div className="-mx-5 flex min-h-0 flex-1 items-center justify-center md:-mx-10">
        <div
          className="relative"
          style={{ width: `min(100vw, calc((100svh - 12.5rem - 2 * ${FAIXA}) * ${ASPECTO.toFixed(3)}))`, aspectRatio: `${ASPECTO.toFixed(3)} / 1`, containerType: "inline-size" }}
        >
          <div className="absolute inset-0 overflow-hidden" style={RECORTE}>
            {abas.map((a, i) => (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                key={a.img}
                src={a.img}
                alt={a.alt}
                className={`bp-img-${i} absolute max-w-none`}
                style={{
                  width: `${10000 / W}%`,
                  left: `${-(X0 * 100) / W}%`,
                  top: `${-(Y0 * 100) / H}%`,
                  height: "auto",
                  filter: "brightness(1.12) saturate(1.1)",
                }}
              />
            ))}
          </div>
          <span
            className="bp-scan pointer-events-none absolute top-0 h-full w-px bg-turquesa opacity-0"
            style={{ boxShadow: "0 0 16px 3px rgba(43,179,168,.85)" }}
            aria-hidden
          />
          {abas.map((a, g) => (
            <div key={a.nome} className={`bp-grupo-${g} pointer-events-none absolute inset-0 hidden md:block`}>
              {a.chamadas.map((c) => {
                const x = X(c.x);
                const y = Y(c.y);
                const cima = c.lado === "cima";
                return (
                  <div key={c.t}>
                    <span
                      className="bp-linha absolute w-px bg-turquesa/80"
                      style={
                        cima
                          ? { left: `${x}%`, top: `calc(${FAIXA} * -1 + 0.3rem)`, height: `calc(${y}% + ${FAIXA} - 0.3rem)` }
                          : { left: `${x}%`, top: `${y}%`, height: `calc(${100 - y}% + ${FAIXA} - 0.3rem)` }
                      }
                      aria-hidden
                    />
                    <span
                      className="bp-c absolute h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-turquesa"
                      style={{ left: `${x}%`, top: `${y}%`, boxShadow: "0 0 10px 2px rgba(43,179,168,.9)" }}
                      aria-hidden
                    />
                    <div
                      className="bp-c absolute"
                      style={{ ...(cima ? { bottom: "calc(100% + 0.5rem)" } : { top: "calc(100% + 0.5rem)" }), left: `${x}%`, paddingLeft: "0.8cqw" }}
                    >
                      <p className="whitespace-nowrap font-semibold leading-tight" style={{ fontSize: "clamp(9px, 1.25cqw, 16px)" }}>{c.t}</p>
                      <p className="whitespace-nowrap leading-tight text-creme/60" style={{ fontSize: "clamp(8px, 1cqw, 13px)" }}>{c.s}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          ))}
        </div>
      </div>

      <ul className="mt-4 grid gap-2 text-sm md:hidden">
        {abas[tab].chamadas.map((c) => (
          <li key={c.t} className="border-t border-creme/15 pt-2">
            <span className="font-semibold">{c.t}</span> <span className="text-creme/60">· {c.s}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
