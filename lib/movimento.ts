"use client";
import { useSyncExternalStore } from "react";

// true quando a pessoa pediu "reduzir movimento" no sistema ou ligou a economia de dados.
// Nesses casos os vídeos não tocam sozinhos. No servidor o valor é false (o navegador corrige logo depois).
const MQ = "(prefers-reduced-motion: reduce)";
type ComConexao = Navigator & { connection?: { saveData?: boolean } };

const assinar = (cb: () => void) => {
  const m = window.matchMedia(MQ);
  m.addEventListener("change", cb);
  return () => m.removeEventListener("change", cb);
};
const atual = () => window.matchMedia(MQ).matches || Boolean((navigator as ComConexao).connection?.saveData);

export const useSemMovimento = () => useSyncExternalStore(assinar, atual, () => false);
