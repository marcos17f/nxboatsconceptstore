const fotos = [
  { src: "/media/n44-08.jpg", alt: "Painel e posto de comando do N44", span: "md:col-span-2" },
  { src: "/media/n44-09.jpg", alt: "Cabine com cama do N44", span: "" },
  { src: "/media/n44-10.jpg", alt: "Sala e cozinha do N44", span: "" },
  { src: "/media/n44-06.jpg", alt: "Proa do N44 sobre o mar", span: "" },
  { src: "/media/n44-07.jpg", alt: "Casco e hardtop do N44", span: "md:col-span-3" },
];

export default function Galeria() {
  return (
    <section className="bg-creme px-5 py-24 md:px-10 md:py-36">
      <p className="cursiva text-3xl md:text-5xl">por dentro do N44</p>
      <h2 className="titulo mb-10 text-[clamp(2.5rem,7vw,6rem)]">Design e conforto</h2>
      <div className="grid gap-4 md:grid-cols-4">
        {fotos.map((f) => (
          <figure key={f.src} className={`h-64 overflow-hidden md:h-80 ${f.span}`}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={f.src} alt={f.alt} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 hover:scale-105" />
          </figure>
        ))}
      </div>
    </section>
  );
}
