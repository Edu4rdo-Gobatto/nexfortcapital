# Nexfort UI/UX — plano por sessão (tchan sem voltar ao porco)

> Atualização 02/12/2026 (commit `96d7fb7`): tokens renomeados para português (`globals.css:12-35`) — `azul-marinho`, `azul-medio`, `azul-royal #2245A7` (hero + `themeColor`), `azul-claro`, `laranja-ambar`, `laranja-forte`, `branco-fundo`, `cinza-fundo`, `preto-texto`, `cinza-texto`, `cinza-linha`. Tabela abaixo ainda usa os nomes antigos; ler `paper`=branco-fundo, `navy`=azul-marinho, `amber`=laranja-ambar, `ink`=preto-texto. Decisão do `#2245A7` pendente + roteiro `mobile-390.mjs` quebrado (ver MEMORIA 3.5).

Data: 2026-12-01. Origem: prints Deep Current + laranjão, reels com login wall (só capa).
Lido: `globals.css`, `Hero.tsx`, `SplitBlock.tsx`, `Diagnostic.tsx`, `Signature.tsx`, `Chrome.tsx`, `Faq.tsx`, `nexfort.ts`, `MEMORIA 3.4`.
Limite: não edito `src/`. Cada sessão termina com você avaliando antes da próxima.

## Veredito base

BLOQUEANTE:
- Hero, método, diagnóstico, contato, rodapé: 4 escuros quase iguais. Sem ritmo. Ver: `Hero.tsx:22`, `SplitBlock.tsx:196-199`, `Diagnostic.tsx:26`, `Signature.tsx:26,52`, `Chrome.tsx:52`.
- Quente no claro não existe hoje (âmbar 1,73:1 sobre paper). Tchan precisa de quente legível.
AVISO:
- Não trazer de volta: cards, pílulas, faixa de palavras, nicho colorido, cor por frente (era o porco removido em 3.4).
- Azul elétrico como fundo briga com a Torre e vira agência, não finanças.
APROVADO: não — plano atualizado, nada aplicado.

## 1. Cores já usadas — salvas (não mexer sem sessão)

| Token | Hex | Onde está |
|---|---|---|
| `--color-paper` | `#F6F5F9` | fundo página, fundo 3D |
| `--color-paper-deep` | `#EBE9F2` | bloco programas |
| `--color-navy` | `#0C035B` | títulos, diagnóstico, contato, rodapé |
| `--color-navy-mid` | `#2D3880` | hero, método |
| `--color-amber` | `#FBAE14` | botão (texto marinho 9,47:1), filete progresso |
| `--color-amber-hover` | `#FFC247` | hover botão |
| `--color-ink` | `#14122B` | texto |
| `--color-ink-soft` | `#4D4B63` | texto suave 7,73:1 |
| `--color-line` | `rgb(20 18 43 / 0.14)` | fios |

## 2. Cores novas que você trouxe — guardadas

Deep Current (`image.png`):
- `#01212D` petróleo escuro → vira `--color-abyss` (abertura/fecho escuros)
- `#48B2DC` azul-céu → vira `--color-sky` (só sobre escuro: link, foco, medidor)
- `#EF420D` vermelho-laranja → vira `--color-ember` (CTA sobre escuro, texto `#01212D`)

Laranjão (`image-2.png`):
- `#0047F7` azul elétrico, `#FFFFFF` branco, `#FA4802` laranja → referência de energia, não base. Motivo: conflita com marinho da marca.

Paleta = cores com papel fixo. Token = nome no código. Contraste = legibilidade (4,5:1 texto).

## 3. Sessões — uma por vez, você avalia

### S0 — Congelar o limpo (referência)
Objetivo: garantir que o porco não volta.
Faz: rodar `build`, `tsc`, `eslint`, capturas 1440/390 de cada bloco em `design/qa/saida/`.
Avaliar: página quieta, Torre única cor, sem barra horizontal.
Aceite: prints salvos como antes.

### S1 — Hero sem apagado + CTA flutuante (esta sessão — você avalia)
Objetivo: tirar o cinza-apagado da abertura, remover a dupla concorrente de CTAs e levar a conversa para o padrão de mercado (WhatsApp flutuante), com header e subtítulo com presença.
Arquivos: `globals.css:12-31,176-183,490-537`, `Hero.tsx:22,40,43-50`, `Chrome.tsx:22-36`, `StickyCta.tsx:50-56` (ou novo `WhatsFloat.tsx`), `nexfort.ts:61-66` (só leitura).
Muda:
1. Tokens (pré-requisito, sem tela ainda): adicionar `--color-abyss:#01212D`, `--color-ember:#EF420D`, `--color-sky:#48B2DC` em `globals.css:12-31`. Medir `abyss×paper`, `ember×abyss`, `sky×abyss` antes de usar.
2. Fundo hero: `Hero.tsx:22` `bg-navy-mid` → `bg-abyss`. Texto mantém `text-paper`. Torre intacta (única cor quente da tela continua sendo a escultura).
3. Remover do hero (não apagar texto em `nexfort.ts`): `ExternalLink.button "Agendar conversa inicial"` (`Hero.tsx:44-46`) e `a.text-link "Fazer diagnóstico de 1 minuto"` (`Hero.tsx:47-49`). Sem segundo caminho na abertura: uma tela, zero competição.
4. Novo flutuante WhatsApp canto inferior esquerdo: botão circular 56px, `fixed left-6 bottom-6 z-30`, `bg-ember` com ícone WhatsApp em `paper`, `aria-label="Conversar no WhatsApp"`, sombra `0 8px 24px rgb(1 33 45 / .35)`. Aparece após passar o hero, some sobre diagnóstico/contato/rodapé para não cobrir ação local (mesma regra do `StickyCta.tsx:12-46`). Alvo ≥48px, foco `sky` 3:1. Não usar verde-WhatsApp oficial: mantém paleta Deep Current.
5. Header com peso de marca: `.nav-link` (`globals.css:177-183`) `font-weight:500` → `700`, `letter-spacing:.01em`, `text-sm` mantido. Topo (sobre hero): `color:paper`; após scroll (`[data-scrolled]`): `color:ink`. Hover mantém sublinhado/foco `sky` no escuro, `navy` no claro. MobileMenu herda o mesmo peso.
6. Subtítulo com cor própria: `Hero.tsx:40` `text-paper/80` → `text-sky`. Mantém `max-w-[40ch]`, `text-lg`. Se `sky×abyss` <4,5:1, fallback `text-paper` com `sky` só no `eyebrow`/filete — sem texto claro ilegível.
Avaliar: desktop 1440 + celular 390 (CTA flutuante não cobre texto/rodapé? dobra mostra título+sub+Torre?), teclado (foco visível no flutuante?), LCP.
Aceite: fundo profundo legível, nenhum botão quadrado nem link diagnóstico no hero, flutuante à esquerda funciona, nav legível nos dois estados do header, subtítulo em `sky` com contraste ≥4,5:1. Rollback: revert `Hero.tsx`, `Chrome.css`, remover componente flutuante.
Risco: `ember` como fundo circular pequeno tem área menor — exigir ícone `paper` + sombra para 3:1 de UI; `sky` como texto corrido precisa medição real.

### S1.1 — Refino hero após seu print (aplicado — você avalia)
Objetivo: corrigir escala, quebra e cor sem reintroduzir CTA no hero/header. Fundo clareado 2 tons a pedido.
Arquivos: `Hero.tsx:25,31-40`, `nexfort.ts:57-60`, `Chrome.tsx:33-34`, `globals.css:26-29`.
Muda aplicada:
1. Fundo: `--color-abyss` `#01212D` → `#0F3D4D` (2 tons). `Hero.tsx:21` segue `bg-abyss`.
2. Torre 15% menor: `Hero.tsx:25` `lg:h-[78svh]` → `lg:h-[66svh]`, `h-[31svh]` → `h-[26svh]`. Só âncora.
3. Título 2 linhas: `nexfort.ts:59` → `["Organize, multiplique e", "tenha liberdade."]`. `Hero.tsx:31` `lg:text-[clamp(2.5rem,5vw,4.5rem)]` + `font-medium` mesma Newsreader. Sem nowrap forçado.
4. Lead laranja legível: `Hero.tsx:40` → `text-amber` (`#FBAE14`, 8,89:1 sobre abismo antigo). `ember #EF420D` reprovou como texto (4,34:1). Re-medir sobre `#0F3D4D` antes de publicar.
5. Header sem CTA: `Chrome.tsx:34` botão `Agendar conversa inicial` removido. Header só Wordmark + nav 700 + MobileMenu. Conversa só no flutuante S1.
Avaliar: 1440 título em 2 linhas? 390 sem estouro? Torre menor? Lead laranja legível sobre fundo novo? Header sem botão?
Aceite: título 2 linhas, lead ≥4,5:1, torre menor, zero botão no hero/header. Rollback: revert token + 3 arquivos.

### S3 — Blocos claros (empresas/pessoais/investimentos)
Objetivo: melhorar sem pintar. Só ritmo e leitura.
Arquivos: `SplitBlock.tsx:13-36,191-228`.
Muda: nada de cor; ajustar `situation` em serifa, filete marinho, espaço 7/5. Testar número da frente em `navy/40` vs sólido.
Avaliar: os 3 blocos parecem diferentes ou repetidos? Linha <80 chars?
Aceite: leitura fácil, Torre fora do texto nos 3 descansos.

### S4 — Método (o coração)
Objetivo: diferenciar do hero, Torre se abre em 3 partes.
Arquivos: `SplitBlock.tsx:38-86,196-210`, `globals.css:304-345`, `parts.ts`.
Muda: mantém `bg-navy-mid`; números etapa testam ember; nomes paper; filete ember.
Avaliar: a 22° o urso/touro lê? Nomes ao lado não estouram no celular 390?
Aceite: base/corpo/coroa legíveis, sem WebGL a lista numerada basta.

### S5 — Diagnóstico (a interação)
Objetivo: única sala de ação, tem que converter.
Arquivos: `Diagnostic.tsx:26`, `DiagnosticQuiz.tsx`, `globals.css:347-488`.
Muda: mantém `bg-navy`; progresso/resultado ember; contorno medidor sky; botão WhatsApp ember.
Avaliar: 5 perguntas cabem sem empurrar página? `min-h 27rem/31rem` segura? Teclado + leitor de tela ok?
Aceite: completar e enviar gera mensagem certa no WhatsApp, nada salvo no site.

### S6 — Claro de respiro (programas/sócios/dúvidas)
Objetivo: ritmo quieto antes do fecho.
Arquivos: `SplitBlock.tsx:92-169` (FullWidth), `Faq.tsx:27-58`, `globals.css:544-596`.
Muda: zero cor nova. Programas `paper-deep`, sócios/duvidas `paper`, fio `line`. Sócios seguem texto (sem inventar cargo/foto).
Avaliar: quebra do 7/5 funciona? FAQ abre uma por vez? Torre fora de cena aqui?
Aceite: sem cards, sem pílula, sem cara de IA.

### S7 — Fecho (assinatura/contato/rodapé — header já resolvido em S1)
Objetivo: fechar o arco com o hero.
Arquivos: `Signature.tsx:16-79`, `Chrome.tsx:50-115` (só Footer), `globals.css:490-537,598-646`.
Muda: contato+rodapé unificados em `bg-abyss`, fio `paper/15`, botão ember, títulos `footer-title` ember, foco sky. Header não mexe aqui (ver S1).
Avaliar: contato e rodapé parecem um bloco só? Sticky CTA no celular não cobre rodapé?
Aceite: último CTA óbvio, WhatsApp/mapa/endereço clicáveis, `noindex` mantido.

## 4. Regras que valem em toda sessão

- Uma sessão por vez, com captura antes/depois.
- Tipografia fica: Newsreader + Hanken. Movimento fica: 1 entrada `transform+opacity`.
- Logo/Torre intocáveis.
- Se algo lembrar o porco antigo, a sessão volta atrás.

## 5. Não verificado

- Áudio dos reels, contraste exato ember/sky sobre abyss (medir em S1), fotos/cargos reais, textos validados pela Nexfort.
