# 04 — Arquitetura e qualidade do código

## Regras obrigatórias
- Componentização e separação de responsabilidades (UI, estado, dados,
  serviços/integrações).
- Organização por funcionalidade (`features/<nome>/{components,hooks,api,types}`)
  com uma camada compartilhada (`components/ui`, `lib`, `styles/tokens`).
- TypeScript com tipagem estrita quando a stack permitir; sem `any` sem motivo.
- Validação de dados nas bordas (formulários, APIs, variáveis de ambiente),
  ex.: Zod ou equivalente da stack.
- Tratamento de erros explícito: estados de erro na UI, respostas de API
  consistentes, nada de falha silenciosa.
- Segurança: nunca expor segredos no cliente; sanitizar entrada; proteger
  rotas e ações de servidor; dependências atualizadas.
- Sem duplicação desnecessária; extrair lógica repetida para hooks/utilitários.
- Nunca concentrar a aplicação em um único arquivo.

## Stack
- Respeite a stack existente. Não troque tecnologia sem necessidade real.
- Para projetos novos sem stack definida, padrão sugerido: Next.js (App Router)
  + TypeScript + Tailwind CSS (tokens via CSS variables) — ajuste se o
  projeto pedir algo mais simples (site estático → Astro ou HTML/CSS/JS puro).
- Antes de adicionar uma biblioteca, justifique o valor que ela traz versus o
  custo em bundle e manutenção.

## Higiene
- Lint e formatação configurados desde o primeiro commit.
- Nomes claros; comentários explicam o *porquê*, não o *o quê*.
- Commits pequenos e descritivos.
