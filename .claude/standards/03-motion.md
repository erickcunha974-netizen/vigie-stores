# 03 — Animações e experiência visual

Animação existe para orientar, dar feedback ou contar a história. Se não faz
nenhum dos três, remova.

## Repertório
Scroll/reveal, parallax sutil, transições entre seções e rotas, hover,
microinterações, skeletons/loading, entradas, profundidade, vídeo de fundo
(quando a marca pede e o peso é aceitável).

## Regras
- Anime apenas `transform` e `opacity` sempre que possível (GPU, sem reflow).
- Durações: 150–250 ms para microinterações, 400–800 ms para entradas.
  Easing consistente definido como token (ex.: `--ease-out-expo`).
- **Obrigatório** respeitar `prefers-reduced-motion: reduce` (desligar
  parallax/autoplay, reduzir a fades curtos).
- Nada pode bloquear conteúdo ou atrasar LCP; o conteúdo é visível sem JS.
- Vídeo de fundo: `muted playsinline`, poster otimizado, sem autoplay em
  reduced-motion ou conexões lentas quando detectável.

## Ferramentas (escolha pela stack, nesta ordem)
1. CSS nativo (transitions, `@keyframes`, scroll-driven animations,
   View Transitions API) + `IntersectionObserver`.
2. Framer Motion / Motion — se o projeto já é React e precisa de
   orquestração ou layout animations.
3. GSAP (+ ScrollTrigger) — timelines complexas, narrativas cinematográficas.
Não adicione biblioteca de animação para o que CSS resolve.
