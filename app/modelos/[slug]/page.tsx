import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Cursor from "../../components/Cursor";
import Nav from "../../components/Nav";
import Footer from "../../components/Footer";
import GaleriaModelo from "../../components/GaleriaModelo";
import { achaModelo, modelos } from "@/data/modelos";
import { brl } from "@/lib/simulador";

export function generateStaticParams() {
  return modelos.map((m) => ({ slug: m.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const m = achaModelo((await params).slug);
  if (!m) return {};
  return {
    title: `${m.nome} | NX Boats Concept Store`,
    description: `Conheça o ${m.nome}: fotos, detalhes e simulação de financiamento na NX Boats Concept Store, em Maringá.`,
    openGraph: m.capa ? { images: [m.capa] } : undefined,
  };
}

export default async function ModeloPage({ params }: { params: Promise<{ slug: string }> }) {
  const m = achaModelo((await params).slug);
  if (!m) notFound();
  const outros = modelos.filter((o) => o.slug !== m.slug);

  return (
    <>
      <Cursor />
      <Nav />
      <main>
        <section className="relative flex min-h-[80svh] items-end overflow-hidden bg-petroleo text-white">
          {m.capa && (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={m.capa} alt={m.nome} className="absolute inset-0 h-full w-full object-cover" />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-petroleo/90 via-petroleo/20 to-petroleo/40" />
          <div className="relative w-full px-5 pb-12 md:px-10 md:pb-16">
            <Link href="/#modelos" className="mb-6 inline-block text-xs uppercase tracking-[0.2em] opacity-80 hover:opacity-100">
              ← Todos os modelos
            </Link>
            <h1 className="titulo text-[clamp(3rem,10vw,9rem)]">{m.nome}</h1>
            <p className="mt-3 text-sm uppercase tracking-[0.2em] opacity-90">
              {brl(m.valor)} <span className="opacity-60">{m.valorReal ? "(valor de anúncio, confirmar com a NX)" : "(valor ilustrativo)"}</span>
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link href={`/?modelo=${m.slug}#simulador`} className="bg-laranja px-6 py-3 text-xs uppercase tracking-[0.2em] text-petroleo">
                Simular financiamento
              </Link>
              <Link href="/#loja" className="border border-white px-6 py-3 text-xs uppercase tracking-[0.2em]">
                Visitar a loja
              </Link>
            </div>
          </div>
        </section>

        {(m.descricao.length > 0 || m.specs.length > 0) && (
          <section className="grid gap-12 bg-creme px-5 py-20 md:grid-cols-[1.1fr_1fr] md:px-10 md:py-28">
            <div>
              <p className="cursiva text-3xl md:text-5xl">sobre o modelo</p>
              <h2 className="titulo mb-8 text-[clamp(2.5rem,6vw,5rem)]">{m.nome}</h2>
              <div className="max-w-xl space-y-4 text-base leading-relaxed">
                {m.descricao.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
            </div>
            {m.specs.length > 0 && (
              <div>
                <p className="titulo mb-4 text-2xl">Ficha técnica</p>
                <dl className="border-t border-petroleo/20">
                  {m.specs.map((s) => (
                    <div key={s.k} className="flex items-baseline justify-between gap-6 border-b border-petroleo/20 py-3">
                      <dt className="text-xs uppercase tracking-[0.18em] opacity-70">{s.k}</dt>
                      <dd className="text-right text-lg">{s.v}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            )}
          </section>
        )}

        <section className="bg-creme px-5 py-20 md:px-10 md:py-28">
          <p className="cursiva text-3xl md:text-5xl">galeria</p>
          <h2 className="titulo mb-10 text-[clamp(2.5rem,6vw,5rem)]">Veja de perto</h2>
          {m.fotos.length > 1 ? (
            <GaleriaModelo fotos={m.fotos} nome={m.nome} />
          ) : (
            <p className="text-sm opacity-70">Mais fotos deste modelo em breve. Visite a loja para ver de perto.</p>
          )}
        </section>

        <section className="bg-petroleo px-5 py-20 text-creme md:px-10 md:py-28">
          <h2 className="titulo mb-8 text-3xl md:text-5xl">Outros modelos</h2>
          <ul className="flex flex-wrap gap-3">
            {outros.map((o) => (
              <li key={o.slug}>
                <Link href={`/modelos/${o.slug}`} className="block border border-creme/40 px-4 py-2 text-xs uppercase tracking-[0.2em] hover:bg-creme hover:text-petroleo">
                  {o.nome}
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </main>
      <Footer />
    </>
  );
}
