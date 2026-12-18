"use client";
import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "@/lib/gsap";

const itens = [
  { n: 10, label: "anos de mercado" },
  { n: 2000, label: "embarcações entregues" },
  { n: 100, label: "famílias na NX 310 Impact em um ano" },
];

export default function Numeros() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      gsap.utils.toArray<HTMLElement>(".num").forEach((el) => {
        const o = { v: 0 };
        gsap.to(o, {
          v: Number(el.dataset.n),
          duration: 1.8,
          ease: "power2.out",
          scrollTrigger: { trigger: el, start: "top 85%", once: true },
          onUpdate: () => {
            el.textContent = Math.round(o.v).toLocaleString("pt-BR");
          },
        });
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} className="bg-creme px-5 py-24 md:px-10 md:py-36">
      <p className="cursiva mb-12 max-w-3xl text-3xl md:text-5xl">
        A primeira Concept Store de barcos do Brasil, com presença internacional.
      </p>
      <dl className="grid gap-10 md:grid-cols-3">
        {itens.map((i) => (
          <div key={i.label} className="flex flex-col-reverse border-t border-petroleo/30 pt-4">
            <dt className="text-xs uppercase tracking-[0.2em] opacity-70">{i.label}</dt>
            <dd className="titulo text-[clamp(4rem,10vw,8rem)]">
              +<span className="num" data-n={i.n}>{i.n.toLocaleString("pt-BR")}</span>
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
