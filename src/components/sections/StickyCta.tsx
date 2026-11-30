"use client";

import { useEffect, useState } from "react";
import { diagnostic, footer, hero, whatsappLink } from "@/content/nexfort";
import { ExternalLink } from "./ExternalLink";

/**
 * CTA fixo do celular: aparece depois do hero (56px + safe area, âmbar/marinho, as mesmas palavras do hero),
 * some quando o diagnóstico está ativo ou o fecho (contato/rodapé) está visível, para nunca cobrir conteúdo
 * nem competir com a ação da tela. Só no celular: no desktop o cabeçalho já leva o CTA.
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
    <div className="sticky-cta lg:hidden" data-sticky-cta="">
      <ExternalLink className="button" href={whatsappLink(hero.cta.message)} aria-label={hero.cta.label}>
        {hero.cta.label}
      </ExternalLink>
      <span className="sr-only">{footer.note}</span>
    </div>
  );
}
