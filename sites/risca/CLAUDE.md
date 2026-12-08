# CLAUDE.md — Sev7en Barber (site)

> Complementa o `CLAUDE.md` da raiz (WebForge Standard). Aqui só o específico deste projeto.

## Negócio
- **Sev7en Barber** (Google: "SEVEN BARBER"), Av. Tocantins, 184 – Flamboyant, Chapadão do Sul – MS, 79560-000.
  Instagram @sev7enbarber. Pasta e projeto Vercel ainda se chamam `risca` (nome provisório anterior).
- Objetivo único da página: **agendar horário** pelo WhatsApp (todos os CTAs principais dizem
  "Agendar horário" e apontam para `#agendar`).
- Direção de texto e **fonte de cada dado**: `docs/copy.md`. Nada sem fonte entra no site.

## Dados reais (fonte: prints do usuário, 08/12/2026)
- WhatsApp de agendamento: 5567996593713 (link da bio do Instagram) → `config.js`.
- Telefone do Google Maps: (67) 99659-3714 (difere do WhatsApp no último dígito; os dois estão no rodapé).
- Horário: seg a sáb 7h–19h, domingo fechado (Google Maps). Instagram também diz seg a sáb.
- Google: 4,4 com 7 avaliações; dois depoimentos transcritos sem correção.
- Barbeiros: Vitão, Luizin, Pedro, Nicolas (stories do Instagram).
- Preços: não informados → site pede confirmação no WhatsApp.

## Direção de arte
- Linguagem B (comercial premium) com toque A no hero. Ideia: "dia de rei" — coroa do logo, preto e dourado.
- Tokens em `assets/css/tokens.css`: fundo `#0a0a0a`, superfície `#141311`, texto `#f3eee5`, dourado `#cfa64b`.
- Tipografia: Anton (títulos, mesmo estilo dos posts) + Inter (texto). O logo entra como imagem.
- Imagens: recortadas dos prints do Instagram (baixa resolução). Trocar pelos originais quando a barbearia enviar.
  Logo dourado `logo-sev7en.png` (fundo removido) e monograma `logo-v7.png`.
- Única animação contínua: o poste do hero. Revelação suave ao rolar. Tudo desliga em `prefers-reduced-motion`.

## Stack e comandos
- HTML + CSS + JS (ES modules), sem build. Servir localmente: `python3 -m http.server 8765` dentro de `sites/risca`.
- `assets/js/config.js` — fonte única de WhatsApp, horários e períodos.
- `assets/js/hours.js` — status aberto/fechado e opções de agendamento no fuso `America/Sao_Paulo`.
- `assets/js/booking.js` — validação, pré-seleção (`data-service`, `data-barber`) e mensagem para `wa.me`.
- `assets/js/ui.js` — status, menu mobile, revelação, barra fixa no celular.
- Publicação: Vercel, projeto `risca-barbearia`, domínio `sevenbarber-chapadao.vercel.app` (canonical e og:image).

## Pendências
- Fotos e logo em alta resolução (originais), tabela de preços se a barbearia quiser publicar.
- Confirmar qual número é o certo para WhatsApp (…3713) e ligação (…3714).
- Autorização do dono antes de divulgar.

## Decisões
- Horários aparecem no HTML (hero, casa, FAQ, rodapé), no `config.js` e no JSON-LD. Ao mudar, alterar todos.
- O FAQ existe no HTML e no JSON-LD `FAQPage`. Ao mudar uma resposta, alterar os dois.
- Opções de corte e barbeiro do formulário precisam bater com `data-service` / `data-barber` dos links.
- A opção "Quem estiver livre" é comparada em `booking.js`.
- Formulário sem backend: o pedido só é enviado quando o cliente abre o WhatsApp; nunca mostrar "agendado" antes disso.
