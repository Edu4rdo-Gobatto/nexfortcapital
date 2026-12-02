# TeamFan × Nexfort — revisão de integração

Data: 2026-12-02. Base: `pasted-text.txt` (template `cd-team-fan.tsx` + demo) vs diff atual (`git diff`: `globals.css`, `layout.tsx`, `Chrome.tsx`, `Hero.tsx`, `StickyCta.tsx`, `nexfort.ts`).
Limite QA: não altero `src/`. Só este review.

## Veredito

BLOQUEANTE:
- `framer-motion` ausente, template quebra. Ver: `pasted-text.txt:17` importa `from "framer-motion"`; `package.json:11-25` tem `motion ^14.9.0` e `lucide-react`, sem `framer-motion`. Correção: trocar para `from "motion/react"` (regra `CLAUDE.md`), não instalar `framer-motion`.
- Pasta e caminho divergem. Ver: `pasted-text.txt:12,19` pede `/components/ui` e `@/lib/utils`; repo não tem `src/components/ui` (`ls` vazio) e o helper mora em `src/lib/cn.ts:4`. Correção: criar `src/components/ui/cd-team-fan.tsx` e importar `cn` de `@/lib/cn`.
- Tokens shadcn não existem no tema. Ver: `pasted-text.txt:94,99,108,154` usa `border-border bg-card text-muted-foreground bg-background text-foreground bg-muted bg-primary text-primary-foreground outline-ring`; `src/app/globals.css:12-35` só tem `paper navy amber abyss ember sky ink line`. Correção: mapear para tokens Nexfort (`paper/ink/navy/amber`) ou declarar tokens shadcn em `@theme` antes de colar.
- Fundo pedido não aplicado + `themeColor` diverge. Ver: `src/app/globals.css:27` tem `--color-abyss: #01212F` com comentário dizendo `→ #0F3D4D`; `src/app/layout.tsx:19` já está `#0f3d4d`; `Hero.tsx:21` usa `bg-abyss` (renderiza o escuro). Correção: alinhar `globals.css:27` e `layout.tsx:19` em `#0F3D4D` e corrigir o comentário.

AVISO:
- Flutuante sem teste de cobertura. Ver: `StickyCta.tsx:46-56` trocou `div.sticky-cta lg:hidden` por `ExternalLink.whatsapp-float` sem classe responsiva; some via `IntersectionObserver` sobre diagnóstico/contato/rodapé. Correção: testar 390/1440 + teclado + leitor de tela, confirmar que não cobre ação local nem rodapé.
- TeamFan sem teste de integração. Ver: `pasted-text.txt:120-183` (`useDark`, `Escape`, `reduced-motion` ok, mas `skills value 0-100` sem clamp, `ART[n%]` sem negativo, `accentColor` hex sem validação, `size-*` + `color-mix` + `radial-gradient`). Correção: teste 390px, `forced-colors`, `prefers-reduced-motion`, e `tsc` após adaptar imports.
- Carga de animação. Ver: `pasted-text.txt:127,136-142` springs + `pointermove` por card somados a Torre 3D + Lenis + GSAP (`package.json`). Correção: medir em celular médio antes de publicar.

APROVADO: não — template não colado ainda, e o fundo de 2 tons ainda não entrou no `globals.css`.
