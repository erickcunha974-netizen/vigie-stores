# 06 — Performance, SEO e acessibilidade

## Performance
- Metas: LCP < 2.5 s, INP < 200 ms, CLS < 0.1 (mobile, 4G simulado).
- Imagens em AVIF/WebP, dimensionadas, com `width`/`height`, `loading="lazy"`
  abaixo da dobra e `fetchpriority="high"` na imagem do hero.
- Fontes: auto-hospedadas ou via otimizador da stack, `font-display: swap`,
  subset, preload apenas da fonte crítica.
- Code splitting, sem dependências desnecessárias, JS mínimo em páginas
  de conteúdo.

## SEO
- `<title>` e `meta description` únicos por página; URL canônica.
- Open Graph e Twitter Card com imagem 1200×630.
- HTML semântico (`header`, `nav`, `main`, `section`, `article`, `footer`),
  um `h1` por página, hierarquia de headings correta.
- `sitemap.xml`, `robots.txt` e dados estruturados (JSON-LD) quando aplicável
  (Product, Organization, LocalBusiness, FAQ).

## Acessibilidade (WCAG 2.2 AA)
- Navegação completa por teclado; ordem de foco lógica; `:focus-visible`
  evidente e com contraste.
- Labels associadas a todos os campos; erros anunciados (`aria-live`) e
  descritos em texto.
- `alt` significativo em imagens informativas, `alt=""` nas decorativas.
- Modais com foco preso e retorno de foco; `Esc` fecha.
- Contraste conforme módulo 02; nunca transmitir informação só por cor.

## Ferramentas de verificação
Lighthouse (via Chromium/Playwright disponível no ambiente), axe-core,
validador de HTML e o console do navegador sem erros nem warnings.
