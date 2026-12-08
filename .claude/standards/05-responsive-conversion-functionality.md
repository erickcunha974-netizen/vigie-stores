# 05 — Responsividade, conversão e funcionalidade real

## Responsividade (mobile-first, obrigatório)
Validar em: 360 px (celular pequeno), 414 px (celular grande), 768 px
(tablet), 1280 px (notebook), 1440 px (desktop), 1920 px+ (tela grande).
- A experiência mobile é **redesenhada**, não apenas encolhida: menus em
  drawer, CTAs ao alcance do polegar, cards e grids reorganizados.
- Revisar: menus, navegação, tipografia, imagens (`srcset`/`sizes`), cards,
  grids, formulários, botões (alvo ≥ 44×44 px), espaçamentos, seções.
- Zero rolagem horizontal indesejada (verificar `scrollWidth` ≤ viewport).

## Conversão (projetos comerciais)
Proposta de valor clara acima da dobra, headline persuasiva, benefícios,
diferenciais, prova social, apresentação de produtos/serviços, tratamento de
objeções (FAQ), CTAs estratégicos e uma jornada de conversão definida.
- **Proibido inventar** depoimentos, números, clientes, certificações ou
  resultados. Sem dados reais, use espaço reservado claramente marcado como
  pendente e informe o usuário.
- Nenhum CTA decorativo: todo botão leva a uma ação real.

## Funcionalidade real
Todo elemento interativo funciona de verdade: botões executam, formulários
validam e processam, links têm destino correto, menus abrem e fecham, filtros
filtram, busca busca, autenticação autentica, dados persistem quando preciso.
- Nunca simular uma funcionalidade como se estivesse pronta.
- Se depender de credenciais, API ou configuração externa, informar
  **exatamente** o que falta (variável, serviço, permissão) e onde configurar.
