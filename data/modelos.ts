import catalogo from "./catalogo-oficial.json";

// Fotos, fichas técnicas e textos vêm do site oficial da NX (nxboats.com.br).
// valorReal: preço visto em anúncio do Instagram da NX (confirmar). FICTÍCIO nos demais: substituir pelos reais.
const precos: Record<string, { valor: number; real: boolean }> = {
  n260: { valor: 538000, real: true },
  n270: { valor: 578000, real: true },
  n280: { valor: 658900, real: true },
  n290: { valor: 752500, real: true },
  n310: { valor: 968500, real: true },
  n340: { valor: 749900, real: false },
  n350: { valor: 879900, real: false },
  n360: { valor: 1049900, real: false },
  n370: { valor: 1199900, real: false },
  n41: { valor: 1599900, real: false },
  n44: { valor: 2390000, real: false },
  "n44-cc": { valor: 2290000, real: false },
  "n44-fly": { valor: 2690000, real: false },
  n50: { valor: 2990000, real: false },
  "n50-fly": { valor: 3290000, real: false },
  n62: { valor: 7900000, real: false },
};

const ordem = ["n260", "n270", "n280", "n290", "n310", "n340", "n350", "n360", "n370", "n41", "n44", "n44-cc", "n44-fly", "n50", "n50-fly", "n62"];

const rotulo = (k: string) => {
  const s = k.replace(/CALAD0/i, "Calado").trim();
  return s.charAt(0).toUpperCase() + s.slice(1).toLowerCase();
};

export type Modelo = {
  slug: string;
  nome: string;
  valor: number;
  valorReal: boolean;
  url: string;
  specs: { k: string; v: string }[];
  descricao: string[];
  fotos: string[];
  capa: string;
};

export const modelos: Modelo[] = ordem.flatMap((slug) => {
  const c = catalogo.modelos.find((m) => m.slug === slug);
  const p = precos[slug];
  if (!c || !p) return [];
  const fotos = c.fotos.map((f) => `/media/modelos/${slug}/${f}`);
  return [
    {
      slug,
      nome: c.nome,
      valor: p.valor,
      valorReal: p.real,
      url: c.url,
      specs: c.specs.map((s) => ({ k: rotulo(s.k), v: s.v })),
      descricao: c.descricao,
      fotos,
      capa: fotos[0],
    },
  ];
});

export const achaModelo = (slug: string) => modelos.find((m) => m.slug === slug);
