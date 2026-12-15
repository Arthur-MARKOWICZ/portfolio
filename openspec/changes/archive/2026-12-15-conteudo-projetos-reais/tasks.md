# Tasks

## 1. Estado vazio (cursos e livros)

- [x] 1.1 Remover os YAML de exemplo de `src/content/books/` e `src/content/courses/`; verificar com `npm run build` passando
- [x] 1.2 Adicionar mensagem de estado vazio PT/EN em `ui.ts` e tratar lista vazia na aba Livros, aba Cursos e `cursos.astro` (sem "ver todos" quando vazio); verificar com teste Playwright que mostra a mensagem em `/pt/#livros`, `/pt/#cursos`, `/en/#livros` e `/pt/cursos/`
- [x] 1.3 Ajustar `tests/routes-i18n.spec.ts` (remover teste do livro de exemplo) e `tests/pages.spec.ts` ("ver todos"); verificar com a suíte passando

## 2. Projetos reais

- [x] 2.1 Para cada projeto, ler README e o site ao vivo e rascunhar textos PT/EN; verificar com o Arthur aprovando os textos de Rotina, Horas, Gastos e Caminho de Fé
- [x] 2.2 Tirar prints de Rotina, Horas e Caminho de Fé no navegador embutido, salvar em `public/img/projetos/<slug>/` e verificar que os arquivos existem, abrem e não mostram dado pessoal
- [x] 2.3 Avisar o Arthur para fazer login em `gastos.arthurmlopes.systems` no navegador embutido, tirar os prints do Gastos e verificar a revisão dele antes do commit
- [x] 2.4 Criar/atualizar `src/content/projects/*.yaml` (controle-de-rotina, controle-de-horas, controle-de-gastos com `login`, caminho-de-fe, infra-vps) com links só nos públicos e `alt` PT/EN; verificar com `npm run build` passando e limite de 5
- [x] 2.5 Atualizar `tests/seo-privacy.spec.ts`, `routes-i18n.spec.ts` e `pages.spec.ts` para os projetos reais; verificar que não restou "Exemplo -" em `src/content` com `grep -rn "Exemplo -\|placeholder.svg" src/content` vazio

## 3. Integração

- [x] 3.1 Rodar `npm run build` e a suíte completa (Playwright e testes de build) e verificar que tudo passa
- [x] 3.2 Conferir a home em `/pt/` e `/en/` no navegador embutido (abas, cards, páginas dos 5 projetos) e verificar sem erro de console

## Workflow follow-up

- Fechar os itens correspondentes da issue 04 (parte 1 e parte 2) e deixar cursos e livros reais para uma change futura.
