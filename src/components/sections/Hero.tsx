import type { CSSProperties } from "react";
import { areas, hero } from "@/content/nexfort";
import { TorreAnchor } from "./TorreAnchor";

const order = (i: number) => ({ "--i": i }) as CSSProperties;

/**
 * Hero: o que a empresa faz, em uma frase, sem botão nem segundo caminho na abertura.
 * A Torre ocupa a direita, com a frente virada para o texto, direto sobre o fundo abismo: a
 * escultura é a única coisa colorida da tela. No pé da primeira tela (desktop), as três frentes como índice.
 * A entrada é CSS
 * puro (keyframes no compositor): não espera o JavaScript. O texto está à esquerda e entra da esquerda (no
 * celular, sobe).
 */
export function Hero() {
  const lines = hero.titleLines;
  return (
    <section
      data-torre-section=""
      id="topo"
      className="on-navy relative flex min-h-svh items-center bg-azul-royal px-(--gutter) pt-[calc(5.5rem+env(safe-area-inset-top))] pb-[calc(4rem+env(safe-area-inset-bottom))] text-branco-fundo lg:py-24"
    >
      <div className="mx-auto grid w-full max-w-(--page-max) grid-cols-1 items-center gap-y-6 lg:grid-cols-12 lg:gap-x-8">
        {/* no celular a Torre é mais baixa (26svh, -15%): título e subtítulo cabem na primeira tela */}
        <TorreAnchor id="hero" face="frente" facing="esquerda" className="order-2 h-[26svh] lg:order-2 lg:col-span-5 lg:col-start-8 lg:h-[66svh]" />

        <div className="layer order-1 lg:order-1 lg:col-span-7">
          <p className="eyebrow hero-fade" style={order(0)}>
            {hero.eyebrow}
          </p>
          <h1 className="display mt-5 font-medium text-[clamp(2.5rem,11vw,2.75rem)] lg:text-[clamp(2.5rem,5vw,4.5rem)]">
            {lines.map((line, i) => (
              <span key={line} className="hero-line" style={order(i + 1)}>
                {line}
                {i < lines.length - 1 ? " " : null}
              </span>
            ))}
          </h1>
          {/* brasa reprovou como texto sobre o abismo (4,34:1): âmbar mede 8,89:1 */}
          <p className="hero-fade mt-6 max-w-[40ch] text-lg leading-relaxed text-laranja-ambar lg:mt-8" style={order(lines.length + 1)}>
            {hero.lead}
          </p>
        </div>
      </div>

      {/* índice das três frentes, no pé da primeira tela: só onde sobra altura (desktop) */}
      <nav aria-label="Frentes de atuação" className="layer hero-fade !absolute inset-x-(--gutter) bottom-7 hidden lg:block" style={order(lines.length + 3)}>
        <ul className="mx-auto flex w-full max-w-(--page-max) gap-x-10 text-sm">
          {hero.index.map((key) => (
            <li key={key}>
              <a className="hero-index" href={areas[key].href}>
                {areas[key].label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </section>
  );
}
