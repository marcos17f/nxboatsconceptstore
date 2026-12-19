"use client";
import { useEffect, useSyncExternalStore } from "react";
import { dicionarios, htmlLang, type Idioma } from "./dicionario";

// O idioma escolhido fica no navegador (localStorage). O servidor sempre renderiza em português.
const CHAVE = "nx-idioma";
const ouvintes = new Set<() => void>();

const ler = (): Idioma => {
  try {
    const v = localStorage.getItem(CHAVE);
    if (v === "en" || v === "es" || v === "pt") return v;
  } catch {
    // sem localStorage (janela privada): fica em português
  }
  return "pt";
};

export function definirIdioma(l: Idioma) {
  try {
    localStorage.setItem(CHAVE, l);
  } catch {
    // sem localStorage: a troca vale só até recarregar
  }
  ouvintes.forEach((f) => f());
}

const assinar = (f: () => void) => {
  ouvintes.add(f);
  window.addEventListener("storage", f);
  return () => {
    ouvintes.delete(f);
    window.removeEventListener("storage", f);
  };
};

export function useIdioma() {
  const idioma = useSyncExternalStore<Idioma>(assinar, ler, () => "pt");
  return { idioma, d: dicionarios[idioma] };
}

/** Mantém o atributo lang do <html> igual ao idioma escolhido. */
export function IdiomaHtml() {
  const { idioma } = useIdioma();
  useEffect(() => {
    document.documentElement.lang = htmlLang[idioma];
  }, [idioma]);
  return null;
}
