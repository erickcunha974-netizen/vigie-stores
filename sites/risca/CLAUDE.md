# CLAUDE.md — Seven Barber (site)

> Complementa o `CLAUDE.md` da raiz (WebForge Standard). Aqui só o específico deste projeto.

## Negócio
- **Seven Barber**, Av. Tocantins, 184 – Flamboyant, Chapadão do Sul – MS, 79560-000
  (lat -18.7893609, lng -52.6104856; dados do Google Maps enviados pelo usuário). Pasta e
  projeto Vercel ainda se chamam `risca` (nome provisório anterior).
- Barbearia com hora marcada. Objetivo único da página: **agendar horário**
  (todos os CTAs dizem exatamente "Agendar horário" e apontam para `#agendar`).
- Direção de texto (voz, tom, regras, jornada por seção): `docs/copy.md`. Todo texto novo segue ela.
- Estrutura: padrão Profitize "serviço local com agendamento" (header com status ao
  vivo → hero → serviços → 3 blocos de mecanismo → processo em etapas → formulário de
  4 campos → dúvidas (FAQ) → fechamento → rodapé). Sem prova social numérica nem depoimentos até a
  barbearia fornecer dados reais.

## Direção de arte
- Linguagem B (comercial premium) com toque A no hero. Ideia: placa esmaltada de preços + poste de barbeiro.
- Tokens em `assets/css/tokens.css`. Fundo papel `#e8dfcd`, tinta `#131110`, acento `#9b2a1c`.
- Tipografia: Anton (títulos) + Inter (texto). Não adicionar outras famílias.
- Única animação contínua: o poste do hero. Revelação suave ao rolar. Tudo desliga em `prefers-reduced-motion`.

## Stack e comandos
- HTML + CSS + JS (ES modules), sem build. Servir localmente: `python3 -m http.server 8765` dentro de `sites/risca`.
- `assets/js/config.js` — fonte única de WhatsApp, horários e períodos.
- `assets/js/hours.js` — status aberto/fechado e opções de agendamento no fuso `America/Sao_Paulo`.
- `assets/js/booking.js` — validação e montagem da mensagem para `wa.me`.
- `assets/js/ui.js` — status, menu mobile, revelação.

## Pendências do cliente (não inventar)
- Número de WhatsApp (`config.js → whatsapp`, só dígitos com 55 + DDD). Sem ele o envio direto fica desligado e o site oferece copiar a mensagem.
- Logotipo oficial (hoje o logo é tipográfico "SEVEN BARBER"); paleta pode ser ajustada a ele.
- Instagram já é @sev7enbarber (rodapé + JSON-LD sameAs). CNPJ (rodapé, marcados com `.pend`).
- Confirmar preços, durações, horários, nomes da equipe e processo (hoje são exemplos — aviso no rodapé).
- Fotos reais: cadeira 4:5, espelho 5:4, navalha 5:4, equipe 5:4 (substituir os `.photo`).
- Domínio: hoje `sevenbarber-chapadao.vercel.app` (canonical e og:image absolutos). Se vier domínio próprio, trocar os dois.

## Decisões
- Horários aparecem no HTML (hero e rodapé) e no `config.js`. Ao mudar, alterar os três e o JSON-LD.
- O FAQ existe no HTML e no JSON-LD `FAQPage`. Ao mudar uma resposta, alterar os dois.
- A opção "Quem estiver livre" do campo barbeiro é comparada em `booking.js`. Mudou o texto, muda lá também.
- Formulário sem backend: o pedido só é enviado quando o cliente abre o WhatsApp; nunca mostrar "agendado" antes disso.
