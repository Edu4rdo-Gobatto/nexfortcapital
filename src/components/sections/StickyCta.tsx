"use client";

import { useEffect, useState } from "react";
import { diagnostic, hero, whatsappLink } from "@/content/nexfort";
import { ExternalLink } from "./ExternalLink";

/**
 * Flutuante WhatsApp: círculo 56px à esquerda (brasa com ícone paper), aparece após o hero
 * e some sobre o diagnóstico, o contato e o rodapé, para nunca cobrir ação local.
 */
export function StickyCta() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const heroEl = document.getElementById("topo");
    const diagEl = document.getElementById(diagnostic.id);
    const contactEl = document.getElementById("contato");
    const footerEl = document.querySelector("footer");
    if (!heroEl) return;

    let heroPast = false;
    let blocked = false;
    const compute = () => setVisible(heroPast && !blocked);

    const heroObs = new IntersectionObserver(([entry]) => {
      heroPast = !entry.isIntersecting && entry.boundingClientRect.top < 0;
      compute();
    });
    heroObs.observe(heroEl);

    const blockObs = new IntersectionObserver(
      (entries) => {
        blocked = entries.some((e) => e.isIntersecting);
        compute();
      },
      { threshold: 0.08 },
    );
    [diagEl, contactEl, footerEl].forEach((el) => {
      if (el) blockObs.observe(el);
    });
    return () => {
      heroObs.disconnect();
      blockObs.disconnect();
    };
  }, []);

  if (!visible) return null;
  return (
    <ExternalLink
      className="whatsapp-float"
      href={whatsappLink(hero.cta.message)}
      aria-label="Conversar no WhatsApp"
    >
      <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false">
        <path d="M12 2a10 10 0 0 0-8.5 15.4L2 22l4.7-1.2A10 10 0 1 0 12 2zm0 2a8 8 0 1 1-4.1 14.9l-.3-.2-2.8.7.7-2.7-.2-.3A8 8 0 1 1 12 4zm-3.2 3.5c-.2 0-.5 0-.7.3-.2.3-.9.9-.9 2.1s.9 2.4 1 2.6c.1.2 1.8 2.9 4.4 3.9 2.2.9 2.6.7 3.1.7.5-.1 1.6-.7 1.8-1.3.2-.6.2-1.2.2-1.3-.1-.1-.3-.2-.6-.3l-2-1c-.3-.1-.5-.2-.7.2l-.9 1.1c-.2.2-.3.2-.6.1-.9-.4-1.8-1-2.5-1.9-.2-.3-.2-.4-.4-.7l-.5-.6c-.2-.3-.4-.7-.1-1.1.2-.4.5-.6.7-.8.2-.2.3-.4.4-.6.1-.2.1-.5 0-.7L9.4 7.7c-.2-.4-.4-.2-.6-.2z" />
      </svg>
    </ExternalLink>
  );
}
