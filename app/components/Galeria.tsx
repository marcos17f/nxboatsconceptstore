"use client";
import { useIdioma } from "@/lib/idioma";

const fotos = [
  { src: "/media/n44-08.jpg", span: "md:col-span-2" },
  { src: "/media/n44-09.jpg", span: "" },
  { src: "/media/n44-10.jpg", span: "" },
  { src: "/media/n44-06.jpg", span: "" },
  { src: "/media/n44-07.jpg", span: "md:col-span-3" },
];

export default function Galeria() {
  const { d } = useIdioma();
  return (
    <section className="bg-creme px-5 py-24 md:px-10 md:py-36">
      <p className="cursiva text-3xl md:text-5xl">{d.galeria.sub}</p>
      <h2 className="titulo mb-10 text-[clamp(2.5rem,7vw,6rem)]">{d.galeria.titulo}</h2>
      <div className="grid gap-4 md:grid-cols-4">
        {fotos.map((f, i) => (
          <figure key={f.src} className={`h-64 overflow-hidden md:h-80 ${f.span}`}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={f.src} alt={d.galeria.alts[i]} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 hover:scale-105" />
          </figure>
        ))}
      </div>
    </section>
  );
}
