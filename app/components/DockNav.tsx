"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import "./dock.css";

// Menu "dock" flutuante (o mesmo dos sites Triccy e Patrícia): pílula de vidro que abre painéis com prévia.
export type DockItem = { title: string; desc: string; href: string; img: string };
export type DockPanel =
  | { type: "split"; items: DockItem[] }
  | { type: "cards"; items: DockItem[] };
export type DockTab = { label: string; href?: string; panel?: DockPanel };
export type DockCta = { label: string; href: string };

const WIDTH = { split: 660, cards: 560 } as const;

export default function DockNav({
  brand,
  tabs,
  cta,
  textos,
  centro,
}: {
  brand: { label: ReactNode; href: string; aria: string };
  tabs: DockTab[];
  cta: DockCta;
  textos: { aria: string; menu: string; fechar: string };
  /** quantas abas ficam antes do logo; o logo fica no meio e o resto à direita (só no computador) */
  centro?: number;
}) {
  const [open, setOpen] = useState<number | null>(null);
  const [hover, setHover] = useState(0);
  const [mob, setMob] = useState(false);
  const [mt, setMt] = useState<number | null>(null);
  const ref = useRef<HTMLDivElement>(null);
  const tab = open !== null ? tabs[open] : null;
  const panel = tab?.panel;

  useEffect(() => {
    if (open === null && !mob) return;
    const away = (e: Event) => {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(null);
        setMob(false);
      }
    };
    const esc = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(null);
        setMob(false);
      }
    };
    const y0 = window.scrollY;
    const close = () => {
      if (!mob) setOpen(null);
      else if (Math.abs(window.scrollY - y0) > 40) setMob(false);
    };
    document.addEventListener("pointerdown", away);
    document.addEventListener("keydown", esc);
    window.addEventListener("scroll", close, { passive: true });
    return () => {
      document.removeEventListener("pointerdown", away);
      document.removeEventListener("keydown", esc);
      window.removeEventListener("scroll", close);
    };
  }, [open, mob]);

  const go = () => {
    setOpen(null);
    setMob(false);
  };

  const chev = (
    <svg className="dk-chev" width="9" height="9" viewBox="0 0 10 10" aria-hidden="true">
      <path d="m2 3.5 3 3 3-3" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );

  return (
    <div className="dk-wrap">
      <div
        ref={ref}
        className={`dk${panel ? " dk-open" : ""}${mob ? " dk-mob" : ""}${centro !== undefined ? " dk-centro" : ""}`}
        style={{ ["--dk-w" as string]: panel ? `${WIDTH[panel.type]}px` : undefined }}
      >
        <div className="dk-bar" role="navigation" aria-label={textos.aria}>
          <a className="dk-brand" href={brand.href} aria-label={brand.aria} onClick={go}>
            {brand.label}
          </a>
          {tabs.map((t, i) =>
            t.panel ? (
              <button
                key={t.label}
                type="button"
                className={`dk-tab${open === i ? " on" : ""}${centro === undefined ? "" : i < centro ? " dk-l" : " dk-r"}`}
                aria-expanded={open === i}
                onClick={() => {
                  setHover(0);
                  setOpen(open === i ? null : i);
                }}
              >
                {t.label}
                {chev}
              </button>
            ) : (
              <a key={t.label} className={`dk-tab${centro === undefined ? "" : i < centro ? " dk-l" : " dk-r"}`} href={t.href} onClick={go}>
                {t.label}
              </a>
            ),
          )}
          <button
            type="button"
            className="dk-menubtn"
            aria-expanded={mob}
            onClick={() => {
              setMob(!mob);
              setOpen(null);
              setMt(null);
            }}
          >
            {mob ? textos.fechar : textos.menu}
            {chev}
          </button>
          <a className="dk-cta" href={cta.href} onClick={go}>
            {cta.label}
          </a>
        </div>

        <div className="dk-body" aria-hidden={!panel}>
          <div className="dk-inner">
            {panel?.type === "split" && (
              <div key={`s${open}`} className="dk-split dk-in">
                <ul>
                  {panel.items.map((it, i) => (
                    <li key={it.title}>
                      <a className={hover === i ? "on" : ""} href={it.href} onClick={go} onMouseEnter={() => setHover(i)} onFocus={() => setHover(i)}>
                        <span>
                          <b>{it.title}</b>
                          <small>{it.desc}</small>
                        </span>
                        <i aria-hidden="true">→</i>
                      </a>
                    </li>
                  ))}
                </ul>
                <div className="dk-prev">
                  {panel.items.map((it, i) => (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img key={it.title} src={it.img} alt="" className={hover === i ? "on" : ""} />
                  ))}
                  <em className="dk-arrow" aria-hidden="true">↗</em>
                  <span className="dk-count">
                    {String(hover + 1).padStart(2, "0")} / {String(panel.items.length).padStart(2, "0")}
                  </span>
                </div>
              </div>
            )}

            {panel?.type === "cards" && (
              <div key={`c${open}`} className="dk-cards dk-in">
                {panel.items.map((it) => (
                  <a key={it.title} href={it.href} onClick={go} style={{ backgroundImage: `url(${it.img})` }}>
                    <em className="dk-arrow" aria-hidden="true">↗</em>
                    <span>
                      <b>{it.title}</b>
                      <small>{it.desc}</small>
                    </span>
                  </a>
                ))}
              </div>
            )}
          </div>
        </div>

        <div className="dk-mbody">
          <div className="dk-minner">
            {tabs.map((t, i) =>
              t.panel ? (
                <div key={t.label} className="dk-mgrp">
                  <button type="button" className={`dk-mrow${mt === i ? " on" : ""}`} aria-expanded={mt === i} onClick={() => setMt(mt === i ? null : i)}>
                    {t.label}
                    {chev}
                  </button>
                  <div className={`dk-msub${mt === i ? " on" : ""}`}>
                    <div>
                      {t.panel.items.map((it) => (
                        <a key={it.title} className="dk-mitem" href={it.href} onClick={go}>
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img src={it.img} alt="" loading="lazy" />
                          <span>
                            <b>{it.title}</b>
                            <small>{it.desc}</small>
                          </span>
                          <i aria-hidden="true">↗</i>
                        </a>
                      ))}
                    </div>
                  </div>
                </div>
              ) : (
                <a key={t.label} className="dk-mrow" href={t.href} onClick={go}>
                  {t.label}
                  <i aria-hidden="true">↗</i>
                </a>
              ),
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
