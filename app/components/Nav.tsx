"use client";
import { modelos } from "@/data/modelos";
import { useIdioma } from "@/lib/idioma";
import DockNav, { type DockTab } from "./DockNav";
import FaixaPrototipo from "./FaixaPrototipo";
import IdiomaSeletor from "./IdiomaSeletor";

// Modelos em destaque no painel do menu (o último item leva à grade completa)
const DESTAQUES = ["n260", "n310", "n340", "n44", "n50", "n62"];
const comprimento = (m: (typeof modelos)[number]) => m.specs.find((s) => /comprimento/i.test(s.k))?.v ?? "";

export default function Nav() {
  const { d } = useIdioma();

  const itensModelos = DESTAQUES.flatMap((slug) => {
    const m = modelos.find((x) => x.slug === slug);
    return m ? [{ title: m.nome, desc: comprimento(m), href: `/modelos/${m.slug}`, img: m.thumb }] : [];
  });
  itensModelos.push({ title: d.footer.todos, desc: `${modelos.length} ${d.nav.modelos.toLowerCase()}`, href: "/#modelos", img: modelos.find((m) => m.slug === "n310")?.thumb ?? modelos[0].thumb });

  const tabs: DockTab[] = [
    { label: d.nav.modelos, panel: { type: "split", items: itensModelos } },
    {
      label: d.nav.experiencia,
      panel: {
        type: "cards",
        items: [
          { title: d.nav.loja, desc: "Maringá-PR", href: "/#loja", img: "/media/loja-fachada.jpg" },
          { title: d.nav.simulador, desc: d.simulador.titulo, href: "/#simulador", img: "/media/n44-08.jpg" },
          { title: d.nav.jornada, desc: d.jornada.sub, href: "/#jornada", img: "/media/n44-05.jpg" },
        ],
      },
    },
    { label: d.nav.loja, href: "/#loja" },
  ];

  return (
    <>
      <FaixaPrototipo />
      <DockNav
        centro={2}
        brand={{
          label: (
            // eslint-disable-next-line @next/next/no-img-element
            <img src="/logo-nx.png" alt="NX Boats Concept Store" />
          ),
          href: "/",
          aria: d.nav.inicio,
        }}
        tabs={tabs}
        cta={{ label: d.nav.simular, href: "/#simulador" }}
        textos={{ aria: d.nav.principal, menu: d.nav.menu, fechar: d.nav.fechar }}
      />
      <IdiomaSeletor />
    </>
  );
}
