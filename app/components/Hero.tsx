"use client";
import { useEffect, useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "@/lib/gsap";
import { useIdioma } from "@/lib/idioma";
import { useSemMovimento } from "@/lib/movimento";

const cenas = [
  { video: "/media/hero-drone.mp4", img: "/media/hero-drone.jpg", hora: 7 * 60 },
  { img: "/media/n44-04.jpg", hora: 12 * 60 },
  { img: "/media/n44-05.jpg", hora: 18 * 60 },
];

const hhmm = (m: number) => `${String(Math.floor(m / 60)).padStart(2, "0")}:${String(Math.round(m) % 60).padStart(2, "0")}`;
const circulo = (r: number) => `circle(${r}px at 50% 50%)`;

export default function Hero() {
  const root = useRef<HTMLElement>(null);
  const { d } = useIdioma();
  // a animação (criada uma vez) lê o idioma atual por aqui
  const dRef = useRef(d);
  useEffect(() => {
    dRef.current = d;
  }, [d]);

  // movimento reduzido ou economia de dados: o vídeo não toca sozinho
  const semMov = useSemMovimento();
  useEffect(() => {
    if (semMov) root.current?.querySelectorAll("video").forEach((v) => v.pause());
  }, [semMov]);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const el = root.current!;
        const imgs = gsap.utils.toArray<HTMLElement>(".cena-img", el);
        const txt = gsap.utils.toArray<HTMLElement>(".cena-txt", el);
        const hora = el.querySelector<HTMLElement>(".dial-hora")!;
        const legenda = el.querySelector<HTMLElement>(".dial-legenda")!;

        // c = raio do círculo no centro; R = raio que cobre a tela inteira. Recalculados quando a janela muda.
        const medidas = () => ({
          c: Math.min(120, Math.min(window.innerWidth, window.innerHeight) * 0.17),
          R: Math.hypot(window.innerWidth, window.innerHeight) / 2 + 40,
        });
        const ajustaC = () => el.style.setProperty("--c", `${medidas().c}px`);
        ajustaC();

        gsap.set(imgs.slice(1), { clipPath: circulo(0) });
        gsap.set(txt.slice(1), { opacity: 0, y: 40 });
        gsap.set(".dial", { opacity: 0 });
        gsap.set([hora, legenda], { opacity: 0 });
        gsap.set(".dial-arco", { strokeDashoffset: 1 });

        const tl = gsap.timeline({
          scrollTrigger: { trigger: el, start: "top top", end: "+=320%", scrub: 0.6, pin: true, invalidateOnRefresh: true, onRefresh: ajustaC },
        });

        for (let i = 1; i < imgs.length; i++) {
          const A = imgs[i - 1];
          const B = imgs[i];
          const t = `c${i}`;
          const clock = { m: cenas[i - 1].hora };
          const atualiza = () => {
            hora.textContent = hhmm(clock.m);
            const nomes = dRef.current.hero.cenas;
            legenda.textContent = `${nomes[i - 1].nome} › ${nomes[i].nome}`;
          };

          tl.addLabel(t, i === 1 ? 0 : ">")
            // camadas antigas saem de trás da cena que vai encolher
            .set(imgs.slice(0, Math.max(0, i - 1)), { autoAlpha: 0 }, t)
            .to(txt[i - 1], { opacity: 0, y: -40, duration: 0.5 }, t)
            // 1. a cena atual encolhe até virar o círculo do mostrador
            .fromTo(A, { clipPath: () => circulo(medidas().R) }, { clipPath: () => circulo(medidas().c), duration: 1.3, ease: "power2.inOut" }, t)
            .fromTo(".dial", { opacity: 0, scale: 0.85 }, { opacity: 1, scale: 1, duration: 0.6, ease: "power2.out" }, `${t}+=0.7`)
            .to([hora, legenda], { opacity: 1, duration: 0.4 }, `${t}+=1`)
            // 2. o horário corre e a próxima cena abre dentro do círculo
            .to(clock, { m: cenas[i].hora, duration: 1, ease: "none", onUpdate: atualiza, onStart: atualiza }, `${t}+=1.4`)
            .to(".dial-arco", { strokeDashoffset: 0, duration: 2.2, ease: "none" }, `${t}+=0.7`)
            .to(".dial-giro", { rotation: "+=120", transformOrigin: "150px 150px", duration: 2.6, ease: "none" }, `${t}+=0.7`)
            .fromTo(B, { clipPath: circulo(0) }, { clipPath: () => circulo(medidas().c), duration: 0.6, ease: "power2.out" }, `${t}+=1.5`)
            // 3. o círculo cresce com o mostrador até ocupar a tela
            .to([hora, legenda], { opacity: 0, duration: 0.3 }, `${t}+=2.3`)
            .to(B, { clipPath: () => circulo(medidas().R), duration: 1.3, ease: "power2.inOut" }, `${t}+=2.4`)
            .fromTo(B, { scale: 1.15 }, { scale: 1, duration: 1.3, ease: "none" }, `${t}+=2.4`)
            .to(".dial", { scale: () => medidas().R / medidas().c, duration: 1.3, ease: "power2.inOut" }, `${t}+=2.4`)
            .to(".dial", { opacity: 0, duration: 0.5 }, `${t}+=3.1`)
            .set(".dial-arco", { strokeDashoffset: 1 }, `${t}+=3.7`)
            .to(txt[i], { opacity: 1, y: 0, duration: 0.6 }, `${t}+=3.3`);
        }
        tl.to({}, { duration: 0.6 });
      });
      mm.add("(prefers-reduced-motion: reduce)", () => {
        const el = root.current!;
        gsap.set(gsap.utils.toArray(".cena-img", el).slice(1), { autoAlpha: 0 });
        gsap.set(gsap.utils.toArray(".cena-txt", el).slice(1), { autoAlpha: 0 });
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section id="topo" ref={root} className="relative h-svh w-full overflow-hidden bg-petroleo text-white">
      {cenas.map((c) =>
        c.video ? (
          <video
            key={c.img}
            src={c.video}
            poster={c.img}
            autoPlay
            muted
            loop
            playsInline
            aria-hidden
            className="cena-img absolute inset-0 h-full w-full object-cover"
          />
        ) : (
          // eslint-disable-next-line @next/next/no-img-element
          <img key={c.img} src={c.img} alt="" className="cena-img absolute inset-0 h-full w-full object-cover" />
        ),
      )}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-petroleo/90 via-petroleo/35 to-petroleo/65" />

      <div
        className="dial pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 opacity-0"
        style={{ width: "calc(var(--c, 110px) * 300 / 110)", height: "calc(var(--c, 110px) * 300 / 110)" }}
        aria-hidden
      >
        <Dial />
      </div>
      <p
        className="dial-hora pointer-events-none absolute left-1/2 -translate-x-1/2 font-[family-name:var(--font-cond)] text-2xl tracking-[0.25em] opacity-0"
        style={{ top: "calc(50% + var(--c, 110px) * 1.45)" }}
        aria-hidden
      >
        07:00
      </p>
      <p
        className="dial-legenda pointer-events-none absolute left-1/2 -translate-x-1/2 text-[10px] uppercase tracking-[0.3em] opacity-0"
        style={{ top: "calc(50% + var(--c, 110px) * 1.45 + 2.4rem)" }}
        aria-hidden
      />

      {cenas.map((c, i) => (
        <div
          key={c.img}
          className="cena-txt absolute inset-x-0 bottom-[14svh] px-5 [text-shadow:0_4px_24px_rgba(10,36,48,0.85)] md:px-10"
        >
          {i === 0 ? <h1>{linha(d.hero.cenas[i])}</h1> : <p>{linha(d.hero.cenas[i])}</p>}
        </div>
      ))}

      <p className="absolute bottom-5 left-5 text-[10px] font-medium uppercase tracking-[0.3em] text-white/90 [text-shadow:0_1px_8px_rgba(10,36,48,0.9)] md:left-10">
        {d.hero.local}
      </p>
      <p className="absolute bottom-5 right-5 hidden text-[10px] font-medium uppercase tracking-[0.3em] text-white/90 [text-shadow:0_1px_8px_rgba(10,36,48,0.9)] md:right-10 md:block">
        {d.hero.rolar}
      </p>
    </section>
  );
}

// Mostrador em viewBox 300 (círculo central de raio 110, centro 150,150): aro, marcas, números e arco de progresso.
// arredonda para o HTML do servidor e do navegador saírem idênticos
const p = (n: number) => Math.round(n * 100) / 100;

function Dial() {
  return (
    <svg viewBox="0 0 300 300" className="h-full w-full" fill="none">
      <g className="dial-giro">
        <circle cx="150" cy="150" r="146" stroke="white" strokeOpacity="0.18" strokeWidth="0.6" />
        {Array.from({ length: 60 }, (_, k) => {
          const a = (k * 6 * Math.PI) / 180;
          const r1 = k % 5 === 0 ? 120 : 123;
          return (
            <line
              key={k}
              x1={p(150 + Math.sin(a) * r1)}
              y1={p(150 - Math.cos(a) * r1)}
              x2={p(150 + Math.sin(a) * 127)}
              y2={p(150 - Math.cos(a) * 127)}
              stroke="white"
              strokeOpacity={k % 5 === 0 ? 0.9 : 0.5}
              strokeWidth="0.8"
            />
          );
        })}
      </g>
      {[["12", 150, 140], ["03", 262, 153], ["06", 150, 268], ["09", 38, 153]].map(([l, x, y]) => (
        <text key={String(l)} x={x as number} y={y as number} textAnchor="middle" fontSize="7" fill="white" fillOpacity="0.8" fontFamily="var(--font-cond), sans-serif" letterSpacing="1">
          {l}
        </text>
      ))}
      <circle className="dial-arco" cx="150" cy="150" r="136" stroke="#2bb3a8" strokeWidth="1.6" strokeLinecap="round" pathLength={1} strokeDasharray="1" strokeDashoffset="1" transform="rotate(-90 150 150)" />
    </svg>
  );
}

function linha(c: { a: string; b: string }) {
  return (
    <>
      <span className="cursiva block text-[clamp(1.8rem,4.4vw,3.8rem)] leading-none opacity-90" style={{ textShadow: "0 2px 24px rgba(0,0,0,.35)" }}>
        {c.a}
      </span>
      <span
        className="mt-1 block text-[clamp(2.7rem,8vw,7.4rem)] leading-[0.95] tracking-[-0.02em]"
        style={{ fontFamily: "var(--font-serif), serif", textShadow: "0 2px 36px rgba(0,0,0,.4)" }}
      >
        {c.b}
      </span>
    </>
  );
}
