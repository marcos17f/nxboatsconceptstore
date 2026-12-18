import fotosJson from "./modelos-fotos.json";

// valorReal: preço visto em anúncio do Instagram da NX (confirmar). FICTÍCIO nos demais: substituir pelos reais.
type Base = { slug: string; nome: string; valor: number; valorReal: boolean; video?: string };

const base: Base[] = [
  { slug: "n260", nome: "N260 Evolution", valor: 538000, valorReal: true, video: "/media/n260-evolution.mp4" },
  { slug: "n270", nome: "N270 Challenger", valor: 578000, valorReal: true },
  { slug: "n280", nome: "N280 Xtreme", valor: 658900, valorReal: true },
  { slug: "n290", nome: "N290 Exclusive", valor: 752500, valorReal: true },
  { slug: "n310", nome: "N310 Impact", valor: 968500, valorReal: true, video: "/media/n310-drone.mp4" },
  { slug: "n340", nome: "N340 Sport Coupé", valor: 749900, valorReal: false },
  { slug: "n41", nome: "N41", valor: 1049900, valorReal: false },
  { slug: "n44-cc", nome: "N44 Center Console", valor: 1149900, valorReal: false },
  { slug: "n44-fly", nome: "N44 Flybridge", valor: 1349900, valorReal: false },
  { slug: "n50", nome: "N50 Invictus", valor: 1549900, valorReal: false, video: "/media/n50-invictus.mp4" },
];

const fotosPorSlug = fotosJson as Record<string, string[]>;

export type Modelo = Base & { fotos: string[]; capa: string };

export const modelos: Modelo[] = base.map((b) => {
  const fotos = (fotosPorSlug[b.slug] ?? []).map((f) => `/media/modelos/${b.slug}/${f}`);
  return { ...b, fotos, capa: fotos[0] };
});

export const achaModelo = (slug: string) => modelos.find((m) => m.slug === slug);
