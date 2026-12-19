"use client";
import { useEffect } from "react";
import { ScrollTrigger } from "@/lib/gsap";

// Links como /#simulador: o navegador salta antes de os trechos fixos (pin do GSAP) existirem, e cai no lugar errado.
// Depois que o ScrollTrigger recalcula as posições, rola até a âncora de novo. Parar se a pessoa já estiver rolando.
export default function AncoraAposCarga() {
  useEffect(() => {
    const id = decodeURIComponent(window.location.hash.slice(1));
    if (!id) return;
    const ir = () => {
      ScrollTrigger.refresh();
      document.getElementById(id)?.scrollIntoView();
    };
    const timers = [setTimeout(ir, 400), setTimeout(ir, 1500)]; // 2ª vez: depois de fontes e imagens
    const parar = () => timers.forEach(clearTimeout);
    const eventos = ["wheel", "touchstart", "keydown"] as const;
    eventos.forEach((e) => window.addEventListener(e, parar, { once: true, passive: true }));
    return () => {
      parar();
      eventos.forEach((e) => window.removeEventListener(e, parar));
    };
  }, []);
  return null;
}
