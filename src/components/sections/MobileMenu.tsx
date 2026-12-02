"use client";

import { useEffect, useRef, useState } from "react";
import { hero, nav, whatsappLink } from "@/content/nexfort";
import { ExternalLink } from "./ExternalLink";

/**
 * Menu mobile: painel full-screen paper com os links a 48px, CTA e fechar 48x48.
 * Teclado: ESC fecha, foco vai para o botão ao abrir e volta ao fechar; scroll do fundo trava com restauração.
 */
export function MobileMenu() {
  const [open, setOpen] = useState(false);
  const openBtn = useRef<HTMLButtonElement>(null);
  const closeBtn = useRef<HTMLButtonElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const scrollY = useRef(0);

  useEffect(() => {
    if (!open) return;
    scrollY.current = window.scrollY;
    const opener = openBtn.current;
    document.body.style.overflow = "hidden";
    closeBtn.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
      // focus trap simples: circula entre os focáveis do painel
      if (e.key === "Tab" && panel.current) {
        const items = [...panel.current.querySelectorAll<HTMLElement>("a[href], button:not(:disabled)")].filter(
          (el) => el.offsetParent !== null,
        );
        if (!items.length) return;
        const first = items[0];
        const last = items[items.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
      window.scrollTo({ top: scrollY.current, behavior: "instant" as ScrollBehavior });
      opener?.focus();
    };
  }, [open ]);

  return (
    <div className="lg:hidden">
      <button
        ref={openBtn}
        type="button"
        aria-expanded={open}
        aria-controls="menu-mobile"
        aria-label="Abrir menu"
        onClick={() => setOpen(true)}
        className="focus-ring flex h-12 w-12 items-center justify-center"
      >
        <svg width="22" height="22" viewBox="0 0 22 22" aria-hidden="true" focusable="false">
          <path d="M2 6h18M2 11h18M2 16h18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </svg>
      </button>
      {open ? (
        <div ref={panel} id="menu-mobile" role="dialog" aria-modal="true" aria-label="Menu" className="mobile-menu__panel">
          <div className="flex h-12 items-center justify-between">
            <span className="text-sm font-semibold text-cinza-texto">Menu</span>
            <button
              ref={closeBtn}
              type="button"
              aria-label="Fechar menu"
              onClick={() => setOpen(false)}
              className="focus-ring flex h-12 w-12 items-center justify-center"
            >
              <svg width="22" height="22" viewBox="0 0 22 22" aria-hidden="true" focusable="false">
                <path d="M4 4l14 14M18 4L4 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              </svg>
            </button>
          </div>
          <nav aria-label="Menu">
            <ul className="grid">
              {nav.map((item) => (
                <li key={item.href}>
                  <a href={item.href} onClick={() => setOpen(false)} className="mobile-menu__link focus-ring">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div className="mt-4">
            <ExternalLink className="button" href={whatsappLink(hero.cta.message)}>
              {hero.cta.label}
            </ExternalLink>
          </div>
        </div>
      ) : null}
    </div>
  );
}
