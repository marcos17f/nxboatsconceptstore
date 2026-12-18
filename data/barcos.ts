// FICTÍCIO: taxa e prazos de exemplo, substituir pelos reais da financeira.
export const financiamento = {
  taxaMensal: 0.0129,
  prazos: [12, 24, 36, 48, 60],
  entradaMin: 0.3,
  entradaMax: 0.8,
  entradaPadrao: 0.4,
  prazoPadrao: 48,
};

export const loja = {
  endereco: "Av. Carlos Correa Borges, 2648 - Jardim Atami, Maringá-PR, 87060-000",
  instagram: "https://www.instagram.com/nxboatsconceptstore/",
  // Preencher com o número real (somente dígitos, com 55). Sem ele, o botão abre o Instagram.
  whatsapp: process.env.NEXT_PUBLIC_WHATSAPP ?? "",
};
