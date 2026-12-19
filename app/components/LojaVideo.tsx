"use client";
import { useSyncExternalStore } from "react";

// Desktop: versão horizontal (recorte do vídeo vertical). Celular: o vídeo vertical original.
// Só um dos dois é baixado; enquanto o tamanho da tela não é conhecido, aparece só a capa.
const MQ = "(min-width: 768px)";
const assinar = (cb: () => void) => {
  const m = window.matchMedia(MQ);
  m.addEventListener("change", cb);
  return () => m.removeEventListener("change", cb);
};
const modoAtual = () => (window.matchMedia(MQ).matches ? "wide" : "tall");

const cls = "absolute inset-0 h-full w-full object-cover";

export default function LojaVideo() {
  const modo = useSyncExternalStore(assinar, modoAtual, () => "ssr");
  if (modo === "ssr") {
    // eslint-disable-next-line @next/next/no-img-element
    return <img src="/media/loja-wide.jpg" alt="" aria-hidden className={cls} />;
  }
  return (
    <video
      key={modo}
      src={modo === "wide" ? "/media/loja-wide.mp4" : "/media/loja-apresentacao.mp4"}
      poster={modo === "wide" ? "/media/loja-wide.jpg" : "/media/loja-apresentacao.jpg"}
      autoPlay
      muted
      loop
      playsInline
      aria-label="Vídeo de apresentação da NX Boats Concept Store"
      className={cls}
    />
  );
}
