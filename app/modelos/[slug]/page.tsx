import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Cursor from "../../components/Cursor";
import Nav from "../../components/Nav";
import Footer from "../../components/Footer";
import ModeloView from "../../components/ModeloView";
import { achaModelo, modelos } from "@/data/modelos";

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
  const outros = modelos.filter((o) => o.slug !== m.slug).map((o) => ({ slug: o.slug, nome: o.nome }));

  return (
    <>
      <Cursor />
      <Nav />
      <ModeloView m={m} outros={outros} />
      <Footer />
    </>
  );
}
