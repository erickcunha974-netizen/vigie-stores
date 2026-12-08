# 07 — Processo obrigatório, autonomia e quality gate

## Processo
1. **Análise** — inspecionar arquivos, estrutura, dependências e stack.
2. **Planejamento** — arquitetura, identidade visual, componentes, páginas,
   funcionalidades (ver direção de arte no módulo 02).
3. **Implementação** — seguindo todos os módulos deste padrão.
4. **Revisão visual** — screenshots (Playwright) nas larguras do módulo 05;
   olhar de fato cada tela e corrigir o que destoar.
5. **Testes** — rodar testes, lint e typecheck; exercitar cada interação
   (formulários, filtros, menus, links); checar console.
6. **Otimização** — Lighthouse/axe; performance, a11y, SEO, responsividade.
7. **Entrega** — relatar o que foi implementado, o que foi testado (com
   resultado real) e o que depende de configuração externa.

Compilar não é concluir.

## Autonomia
- Decida questões técnicas e visuais com base em boas práticas; não
  interrompa para perguntar o que pode ser resolvido profissionalmente.
- Pergunte apenas quando faltar algo indispensável (ex.: marca, credenciais,
  conteúdo real que não pode ser inventado) — de forma objetiva.
- Respeite materiais, logotipos, cores e referências do usuário.

## Quality gate (responder "sim" a todas antes de entregar)
- [ ] Parece produto feito por equipe profissional?
- [ ] A identidade visual é única e tem personalidade?
- [ ] A hierarquia visual está correta?
- [ ] A experiência mobile está excelente (e sem scroll horizontal)?
- [ ] Todas as funcionalidades funcionam de verdade?
- [ ] O código está organizado e sem duplicação?
- [ ] Performance, SEO e acessibilidade foram verificados?
- [ ] O console está limpo?
- [ ] Os elementos visuais são consistentes (tokens respeitados)?
- [ ] O resultado atende ao objetivo do negócio?
Se alguma resposta for "não", corrija antes de entregar.
