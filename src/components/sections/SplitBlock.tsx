import type { CSSProperties } from "react";
import { PART_CENTERS } from "@/components/torre/parts";
import { whatsappLink, type Block, type StepsBlock, type TorrePart } from "@/content/nexfort";
import { cn } from "@/lib/cn";
import { ExternalLink } from "./ExternalLink";
import { Reveal } from "./Reveal";
import { TorreAnchor } from "./TorreAnchor";

/** Lista de itens, etapas, programas ou sócios: um filete marinho no topo e linhas finas entre as linhas. */
const LIST = "list-rule mt-9";

/** Corpo do bloco 7/5: o que muda de um bloco para outro vem dos dados (`kind`). */
function Body({ block }: { block: Extract<Block, { kind: "items" | "steps" }> }) {
  switch (block.kind) {
    case "items":
      return (
        <>
          {block.situation ? (
            <p data-reveal-item="" className="display mt-8 text-[clamp(1.5rem,2vw,1.875rem)] leading-[1.15] tracking-[-0.012em]">
              {block.situation}
            </p>
          ) : null}
          <ul className={LIST}>
            {block.items.map((item) => (
              <li key={item.title} data-reveal-item="" className="border-b border-cinza-linha py-4">
                <p className="font-semibold">{item.title}</p>
                <p className="mt-1 text-[0.9375rem] text-cinza-texto">{item.text}</p>
              </li>
            ))}
          </ul>
          {block.note ? (
            <p data-reveal-item="" className="mt-4 text-sm text-cinza-texto">
              {block.note}
            </p>
          ) : null}
        </>
      );
    case "steps":
      // etapas numeradas sobre o azul médio: a numeração é informação, na ordem das partes da Torre
      return (
        <ol className={cn(LIST, "mt-7")}>
          {block.steps.map((step, i) => (
            <li key={step.verb} data-reveal-item="" className="grid grid-cols-[2.75rem_1fr] gap-x-4 border-b border-branco-fundo/20 py-4">
              <span aria-hidden="true" className="display text-[2.25rem] tabular-nums leading-none text-laranja-ambar">
                {i + 1}
              </span>
              <div>
                <h3 className="display text-[1.5rem]">{step.verb}</h3>
                <p className="mt-1 text-sm font-medium text-laranja-ambar">
                  {step.partName}: {step.label.toLowerCase()}
                </p>
                <p className="mt-2 text-branco-fundo/80">{step.text}</p>
              </div>
            </li>
          ))}
        </ol>
      );
  }
}

/**
 * Meia largura de cada parte da Torre desmontada, em % da altura da âncora (o raio no meio da parte, mais uma
 * folga): é onde começa o filete que liga a parte ao nome da etapa.
 */
const PART_REACH: Record<TorrePart, number> = { base: 24, body: 17, crown: 21 };

/**
 * Os nomes das etapas ao lado de cada parte da Torre desmontada. Só aparecem com a Torre 3D aberta (o palco
 * acende a lista); a informação de verdade está na lista numerada do texto, então isto é só desenho.
 */
function StepLabels({ block }: { block: StepsBlock }) {
  return (
    <ol data-torre-labels="" className="torre-labels">
      {block.steps.map((step, i) => (
        <li key={step.part} style={{ "--at": PART_CENTERS[step.part], "--reach": PART_REACH[step.part] } as CSSProperties}>
          <span className="torre-labels__line" />
          <span className="display torre-labels__number">{i + 1}</span>
          <span className="torre-labels__name">
            {step.verb}
            <small>{step.partName}</small>
          </span>
        </li>
      ))}
    </ol>
  );
}

/**
 * Bloco de largura total (sem a Torre): usado em Programas e Sócios para variar o ritmo da página e fazer
 * o retorno da Torre na Assinatura ter peso real. A âncora `hidden` mantém a Torre fora de cena na coreografia.
 */
function FullWidthBlock({ block }: { block: Extract<Block, { kind: "programs" | "partners" }> }) {
  const titleId = `${block.id}-titulo`;
  const isPrograms = block.kind === "programs";

  return (
    <section
      data-torre-section=""
      id={block.id}
      aria-labelledby={titleId}
      className={cn("layer px-(--gutter) py-24 lg:py-32", isPrograms ? "bg-cinza-fundo" : "bg-branco-fundo")}
    >
      <TorreAnchor id={block.id} hidden fill={0.5} className="pointer-events-none !absolute inset-0" />
      <div className="relative mx-auto w-full max-w-(--page-max)">
        <div className="grid grid-cols-1 gap-y-6 lg:grid-cols-12 lg:items-end lg:gap-x-8">
          <Reveal from="left" className="lg:col-span-7">
            <p data-reveal-item="" className="eyebrow">
              {block.area}
            </p>
            <h2 id={titleId} data-reveal-title="" className="display display-section mt-5">
              {block.title}
            </h2>
          </Reveal>
          <Reveal from="right" className="lg:col-span-5">
            <p data-reveal-item="" className="max-w-[44ch] text-lg leading-relaxed text-cinza-texto">
              {block.text}
            </p>
            <ExternalLink data-reveal-item="" className="text-link mt-5 inline-flex" href={whatsappLink(block.cta.message)}>
              {block.cta.label}
            </ExternalLink>
          </Reveal>
        </div>

        {block.kind === "programs" ? (
          <Reveal from="left" className="mt-14 lg:mt-16">
            <ul className="grid grid-cols-1 gap-x-12 gap-y-12 md:grid-cols-2">
              {block.programs.map((program, i) => (
                <li key={program.name} data-reveal-item="" className="border-t-2 border-azul-marinho pt-7">
                  <div className="flex items-baseline justify-between gap-4">
                    <span className="text-sm font-semibold text-cinza-texto">{program.mode}</span>
                    <span aria-hidden="true" className="display text-2xl tabular-nums text-azul-marinho/40">
                      0{i + 1}
                    </span>
                  </div>
                  <h3 className="display mt-3 text-[clamp(1.75rem,2.4vw,2.25rem)]">{program.name}</h3>
                  <p className="mt-4 max-w-[46ch] text-cinza-texto">{program.text}</p>
                  <p className="mt-4 border-t border-cinza-linha pt-4 text-[0.9375rem] font-medium text-preto-texto">{program.audience}</p>
                </li>
              ))}
            </ul>
          </Reveal>
        ) : (
          <Reveal from="left" className="mt-14 lg:mt-16">
            <ul className="grid grid-cols-1 gap-x-12 gap-y-12 md:grid-cols-2">
              {block.partners.map((partner) => (
                <li key={partner.name} data-reveal-item="" className="flex items-start gap-6 border-t-2 border-azul-marinho pt-7">
                  <span
                    aria-hidden="true"
                    className="display flex h-14 w-14 flex-none items-center justify-center border border-azul-marinho/20 text-2xl"
                  >
                    {partner.name.charAt(0)}
                  </span>
                  <div>
                    <h3 className="display text-[clamp(1.75rem,2.2vw,2.125rem)] leading-tight">{partner.name}</h3>
                    {partner.role ? <p className="mt-1 text-sm font-medium text-cinza-texto">{partner.role}</p> : null}
                    {partner.bio ? <p className="mt-3 max-w-[44ch] text-[0.9375rem] leading-relaxed text-cinza-texto">{partner.bio}</p> : null}
                    <ExternalLink className="text-link mt-4 inline-flex text-[0.9375rem]" href={partner.instagram.url}>
                      {partner.instagram.handle}
                    </ExternalLink>
                  </div>
                </li>
              ))}
            </ul>
          </Reveal>
        )}
      </div>
    </section>
  );
}

/**
 * Bloco imagem/texto: a imagem (a Torre) de um lado (7 colunas, muito ar), o texto do outro (5 colunas, linha
 * curta). Programas e Sócios usam largura total (FullWidthBlock) para quebrar a repetição do molde 7/5.
 * O bloco do método entra em azul médio (`on-navy bg-azul-medio`), marcando a virada em que a Torre se desmonta.
 */
export function SplitBlock({ block }: { block: Block }) {
  if (block.kind === "programs" || block.kind === "partners") {
    return <FullWidthBlock block={block} />;
  }

  const imageLeft = block.torre.side === "left";
  const isSteps = block.kind === "steps";
  const titleId = `${block.id}-titulo`;
  const imageCols = cn("lg:row-start-1 lg:col-span-7", imageLeft ? "lg:col-start-1" : "lg:col-start-6");
  // a Torre fica virada para o lado do texto, que é o oposto dela
  const anchor = {
    id: block.id,
    face: block.torre.face,
    facing: imageLeft ? "direita" : "esquerda",
  } as const;
  return (
    <section
      data-torre-section=""
      id={block.id}
      aria-labelledby={titleId}
      className={cn(
        "relative flex min-h-svh items-center px-(--gutter) py-24 lg:min-h-[120svh]",
        isSteps && "on-navy bg-azul-medio text-branco-fundo",
      )}
    >
      <div className="mx-auto grid w-full max-w-(--page-max) grid-cols-1 items-center gap-y-10 lg:grid-cols-12 lg:gap-x-8">
        {isSteps ? (
          // o método: a Torre se desmonta aqui. No celular a âncora é mais estreita e fica à esquerda, para os
          // nomes das etapas caberem ao lado das partes
          <TorreAnchor {...anchor} explode className={cn("h-[46svh] w-[60%] lg:h-[80svh] lg:w-auto", imageCols)}>
            <StepLabels block={block} />
          </TorreAnchor>
        ) : (
          <TorreAnchor {...anchor} className={cn("h-[40svh] lg:h-[74svh]", imageCols)} />
        )}
        <Reveal from={imageLeft ? "right" : "left"} className={cn("lg:row-start-1 lg:col-span-5", imageLeft ? "lg:col-start-8" : "lg:col-start-1")}>
          <p data-reveal-item="" className="eyebrow">
            {block.area}
          </p>
          <h2 id={titleId} data-reveal-title="" className="display display-section mt-5">
            {block.title}
          </h2>
          <p data-reveal-item="" className={cn("mt-6 max-w-[44ch] text-lg leading-relaxed", isSteps ? "text-branco-fundo/80" : "text-cinza-texto")}>
            {block.text}
          </p>
          <Body block={block} />
          <ExternalLink data-reveal-item="" className="text-link mt-8 inline-flex" href={whatsappLink(block.cta.message)}>
            {block.cta.label}
          </ExternalLink>
        </Reveal>
      </div>
    </section>
  );
}
