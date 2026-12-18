export type Simulacao = {
  financiado: number;
  parcela: number;
  totalPago: number;
  juros: number;
};

// Tabela Price. Simulação ilustrativa: o contrato real depende da financeira (CET, IOF, tarifas).
export function simular(valor: number, entrada: number, prazo: number, taxaMensal: number): Simulacao | null {
  if (![valor, entrada, prazo, taxaMensal].every(Number.isFinite)) return null;
  if (valor <= 0 || entrada < 0 || entrada > valor || prazo <= 0 || taxaMensal < 0) return null;
  const financiado = valor - entrada;
  const parcela =
    taxaMensal === 0 ? financiado / prazo : (financiado * taxaMensal) / (1 - Math.pow(1 + taxaMensal, -prazo));
  const totalPago = entrada + parcela * prazo;
  return { financiado, parcela, totalPago, juros: totalPago - valor };
}

export const brl = (n: number) =>
  new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL", maximumFractionDigits: 0 }).format(n);
