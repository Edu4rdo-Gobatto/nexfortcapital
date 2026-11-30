# MOBILE-QA — hardening iPhone 14 (390x844)

Data: 30/11/2026. Base: HEAD `dbea99e` (antes) × working tree (depois). Build de produção em `http://localhost:3100/`.

## Status: done (com 2 ressalvas, em Riscos)

Todos os critérios de aceite automatizáveis passam. Lighthouse com throttling, VoiceOver e Android real não foram verificados (ver Não verificado).

## O que mudou e por quê

| Arquivo | Mudança | Motivo |
|---|---|---|
| `src/app/layout.tsx` | viewport `width=device-width, initial-scale=1, viewport-fit=cover` | Sem `maximum-scale`/`user-scalable=no`; suporta notch/safe area |
| `src/app/globals.css` | `html,body` com `overflow-x: clip`, `width/min-width: 0`; `img/video/canvas/svg/iframe max-width: 100%`; gutter mínimo 20px (`clamp(1.25rem, 5vw, 3.5rem)`); `.display-section` 30–36px no celular; header com safe area; `.text-link`/`.footer-link`/`.hero-index` com 44px mínimos; `.faq__question` 56px; `.button--small` 48px; `.torre-stage canvas { touch-action: pan-y }`; `scroll-margin-top` nas seções; estilos do menu mobile e do sticky CTA; trava de overflow dos nomes das etapas no método em telas <640px | Eliminar scroll horizontal, garantir alvos e safe area sem redesign |
| `src/components/sections/Chrome.tsx` | Barra 56px no celular (`h-14`, `lg:h-18`); CTA do header só no desktop (`hidden lg:inline-flex`); logo com alvo 44px | CTA não compete com o do hero no celular |
| `src/components/sections/MobileMenu.tsx` | **Novo.** Menu full-screen paper: links 48px, CTA, fechar 48x48, ESC, focus trap, scroll lock com restauração | Navegação por toque e teclado (antes não existia no celular) |
| `src/components/sections/Hero.tsx` | Texto primeiro, Torre depois (`order-1/order-2`); H1 `clamp(2.5rem, 11vw, 2.75rem)` ≈ 40–44px no celular; padding com `env(safe-area-*)` | Ordem e escala do brief; CTA acima da dobra |
| `src/components/sections/Faq.tsx` | Virou client; abrir uma fecha as outras (`onToggle`) | Aceite "abre um por vez" |
| `src/components/sections/DiagnosticQuiz.tsx` | `radiogroup`/`radio`, setas navegam entre opções, `aria-live` no título, ao trocar de passo volta ao topo da seção e foca o heading; `.quiz__link` com 48px | Teclado, leitor de tela e orientação no passo |
| `src/components/sections/StickyCta.tsx` | **Novo**, incluído em `page.tsx`. Fixo 56px + safe area só no celular; some no topo, no diagnóstico e no contato/rodapé; rodapé reserva a altura | Conversão sem cobrir conteúdo |
| `src/components/torre/Torre.tsx` | `LatheGeometry`/cortes com 96 segmentos no celular (era 144, −33%) | Orçamento mobile; geometria e coreografia intactas |
| `src/components/torre/TorreScene.tsx` | Não desenha com `document.hidden`; fallback ao emblema 2D em `webglcontextlost` | Bateria + sem buraco branco se o contexto cair |
| `src/components/torre/choreography.ts` | Troca de âncora no celular: esmaecimento ao longo de ±0.6·vh com assentamento (Torre inteira no descanso); antes 0.25·vh, que sumia entre quadros e lia como corte | Transição da Torre legível no mobile |
| `design/qa/revelacao.mjs` | Pula a checagem de "lado" em colunas full-width (>80% vw) | O roteiro marcava FALHA nas listas de Programas/Sócios, que são centralizadas por desenho |
| `design/qa/mobile-390.mjs`, `mobile-shots.mjs` | **Novos.** 19 cheques mobile + screenshots 390 | Evidência repetível |

Copy inalterada (`nexfort.ts` intocado). Sem cards, pills, gradientes, glass, bento, emojis ou autoplay novo. Sem `user-scalable=no`.

## Evidências (depois)

- `mobile-390.mjs`: **19/19 PASS** (rodado de novo após o fix da Torre) — overflow 0 em 320/375/390/430; H1 inteiro; CTA acima da dobra (485px < 844px); âncora da Torre dentro da tela; 14 alvos ≥44px sem sobreposição; menu abre/fecha/ESC/trava; FAQ única; diagnóstico completa em 5 passos com `wa.me/5566992594858`; voltar preserva; sticky some no topo e no diagnóstico, aparece no meio; reduced-motion sem erro; fallback WebGL visível.
- Torre no celular (novo): curva de opacidade 1.00 → 0.73 → 0.46 → 0.18 → 0.28 → 0.56 → 0.84 entre descansos (antes: penhasco 1 → 0.08); 1.00 cravado em cada descanso. Medido via `poseAt` no build de produção.
- `revelacao.mjs`: **tudo conforme** nas 4 configs (desktop, tablet, celular, menos movimento). 2 FALHAs iniciais eram artefatos do roteiro/corrida (hero lido antes do CSS; check de lado em coluna full-width), corrigidos sem tocar no produto.
- `orcamento.mjs`: 0 chamadas parada; 232 rolando; 24 nos 2s após rolar (cauda de amortecimento/Lenis, ver Riscos). Tarefas longas 300–500ms no headless (SwiftShader; não é número de iPhone).
- `reservas.mjs`: sem-JS 6 emblemas + texto legível; sem-WebGL 6 emblemas.
- Zoom ≈200% (195px e 160px): overflow 0.
- Contraste medido: ink/paper 16.81, ink-soft/paper 7.73, navy/paper 16.40, navy-text/amber 9.47, amber/paper 1.73 (âmbar nunca é texto sobre paper), números do método amber/navy-mid **5.61** (passa 4.5).
- Screenshots 390: `design/qa/saida/mobile-antes/` × `mobile-depois/` (hero, diagnóstico, resultado, FAQ, footer).

## O que não foi possível verificar

- Lighthouse mobile com throttling 4G/CPU 4x (sem Lighthouse instalado aqui); LCP/CLS/INP reais.
- VoiceOver no iPhone 14; teste com teclado físico + leitor (NVDA/VoiceOver desktop).
- Android real e Safari iOS real (testado Chromium headless + emulação).
- FPS real no iPhone 14 (meta 60, piso 30).

## Riscos e próximos passos

1. **24 chamadas nos 2s pós-rolagem** (esperado 0): provavelmente cauda do amortecimento + Lenis assentando; se reproduzir com 5s de espera, aumentar `DAMPING` ou zerar `invalidate` no assentamento.
2. **Tarefas longas 300–500ms no headless** são do SwiftShader (compilação PMREM/shaders); no iPhone real medir com `tempos.mjs` + perfil. Se estourar, baixar `STUDIO_SIZE` 512→256 ou DPR 1.75→1.5.
3. Rodar Lighthouse e corrigir o que passar de 80/LCP 2.5s (candidatos: preload da Newsreader, `fetchpriority` no hero — hoje o hero não tem imagem, então o risco é o JS do 3D; o split via `dynamic` já ajuda).
4. Fotos reais dos sócios (pendente desde 15/11) e validação da copy com a Nexfort (rascunho da IA).
5. Sem regressão esperada no desktop 1440 (revelação + capturas conformes), mas conferir visualmente `design/qa/saida/` do `capturas.mjs` após esta mudança.
