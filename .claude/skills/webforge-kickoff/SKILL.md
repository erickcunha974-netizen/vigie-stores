---
name: webforge-kickoff
description: Use when starting a new site, landing page, e-commerce, dashboard or any new web app/page in this repo — runs the WebForge art-direction phase (business, audience, goal, visual language, palette, type, page map) and records it before any code is written.
---

# WebForge Kickoff — direção de arte antes do código

Siga o padrão em `CLAUDE.md` e `.claude/standards/`. Esta skill conduz as
fases 1 e 2 (Análise e Planejamento) e produz um registro reutilizável.

## Passos

1. **Analisar o contexto**: stack existente, pastas, dependências, materiais
   do cliente (logo, cores, fotos, textos). Se nada existir, siga com padrões
   do módulo 04.
2. **Escolher a linguagem visual** pela matriz do módulo 01 (A/B/C e apoio).
3. **Preencher o brief** abaixo e salvá-lo em
   `<projeto>/docs/art-direction.md` (ou no `CLAUDE.md` local do projeto,
   usando `.claude/templates/project-CLAUDE.md`).
4. **Gerar os tokens** (cores, tipografia, espaçamento, raio, sombra, easing)
   como CSS variables / tema da stack antes de qualquer componente.
5. **Listar componentes e páginas** com a ordem de implementação.
6. Só então implementar (fase 3) e seguir o quality gate do módulo 07.

Pergunte ao usuário apenas o indispensável (nome/segmento do negócio se
desconhecido, materiais de marca, conteúdos reais que não podem ser
inventados). O resto decida e registre.

## Brief

```markdown
# Direção de arte — <Projeto>
- Segmento:
- Público-alvo:
- Objetivo principal (conversão/tarefa nº 1):
- Linguagem visual: <A|B|C> dominante, <apoio>
- Personalidade: <3–5 adjetivos> · Não é: <...>
- Paleta (tokens): bg, surface, text, text-muted, primary, accent, border, estados
- Tipografia: <display> / <texto> · escala <razão> · corpo ≥ 16px
- Grid e espaçamento: <colunas por breakpoint> · base <4|8>px
- Motion: <intenção> · ferramenta <CSS|Motion|GSAP> · reduced-motion: <estratégia>
- Mapa de páginas: <página → seções em ordem>
- Jornada de conversão: <entrada → ... → ação>
- Integrações externas e o que depende de credenciais:
- Conteúdo pendente do cliente (não inventar):
```
