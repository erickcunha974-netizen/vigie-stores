# 02 — Direção de arte e padrão de design

## Direção de arte antes do código (obrigatório)
Antes de implementar, defina e registre (no `CLAUDE.md` local do projeto ou em
`docs/art-direction.md`):
1. Segmento do negócio.
2. Público-alvo.
3. Objetivo principal da aplicação (a conversão ou tarefa nº 1).
4. Personalidade visual (3–5 adjetivos + o que a marca **não** é).
5. Paleta (tokens semânticos, ver abaixo).
6. Tipografia (máx. 2 famílias; escala definida).
7. Mapa de páginas e estrutura das seções.
8. Hierarquia de informação por página.
9. Plano de interações e motion.
Só então implemente. Interfaces genéricas não são aceitas.

## Layout
- Grid consistente (ex.: 4 col mobile / 8 tablet / 12 desktop) e escala de
  espaçamento fixa (base 4 ou 8 px) exposta como tokens.
- Alinhamento rigoroso, hierarquia evidente, espaço em branco intencional.
- Cada seção tem uma composição pensada, não uma pilha de blocos iguais.

## Tipografia
- Fontes modernas e profissionais; no máximo duas famílias.
- Escala tipográfica modular (ex.: razão 1.25) com `clamp()` para fluidez.
- Corpo de texto ≥ 16 px; altura de linha 1.5–1.7 para texto corrido.
- Títulos, subtítulos e apoio com pesos/tamanhos claramente distintos.

## Cores
- Tokens por projeto, nomeados por função: `--color-bg`, `--color-surface`,
  `--color-text`, `--color-text-muted`, `--color-primary`, `--color-accent`,
  `--color-border`, `--color-success|warning|danger`.
- Contraste WCAG AA no mínimo (4.5:1 texto, 3:1 elementos grandes/UI).
- Gradientes só quando comunicam algo (luz, profundidade, foco), nunca como
  enfeite gratuito. Consistência em toda a aplicação.

## Componentes reutilizáveis
Navbar, Header, Hero, Button, Card, Form/Field, Modal, Menu/Drawer, Section,
Testimonial, Pricing, Footer, elementos de navegação (breadcrumb, tabs,
pagination). Cada um:
- Consome apenas tokens (sem cores/espacamentos mágicos).
- Tem variantes e estados: default, hover, focus-visible, active, disabled,
  loading, erro, vazio.
- Fica em um arquivo próprio, com API (props) clara.
