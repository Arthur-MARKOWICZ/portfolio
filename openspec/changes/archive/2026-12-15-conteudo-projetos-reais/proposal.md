# Proposal

## Why

Projetos, cursos e livros são todos de exemplo. Issue 04, parte 2: substituir pelos projetos reais, que já estão no ar, e esvaziar o que ainda não há conteúdo real.

## What Changes

- Substituir os 3 projetos de exemplo por 5 reais, com texto PT/EN, stack, links (repositório e site, só nos públicos) e screenshots:
  - Controle de Rotina: `https://rotina.arthurmlopes.systems`, repo `Controle_de_Rotina`.
  - Controle de Horas: `https://controle-de-horas.arthurmlopes.systems`, repo `Controle-horas`.
  - Controle de Gastos (o site se chama "Verbas"): repo `Controle_de_Gastos`, visibilidade `login`, sem links (regra existente do schema e do spec). Prints tirados de `https://gastos.arthurmlopes.systems` após o Arthur fazer o login no navegador; nenhuma senha é digitada por Claude.
  - Caminho de Fé (o site se chama "Caminhos da Fé"): `https://caminho-de-fe.arthurmlopes.systems`, repo `Caminho_de_Fe`.
  - Card de infraestrutura da VPS, mantido sem link.
- FinCerto fica de fora.
- Remover os cursos e livros de exemplo, deixando as coleções vazias por enquanto. **BREAKING** para o comportamento atual: home e abas precisam renderizar coleção vazia sem erro.

## Capabilities

### New Capabilities

### Modified Capabilities
- `portfolio-content`: cursos e livros SHALL poder estar vazios sem falhar o build.
- `site-pages`: abas e página de cursos SHALL mostrar mensagem de estado vazio em vez de seção em branco.

## Impact

- `src/content/projects/`, `src/content/courses/`, `src/content/books/`, `public/img/` (screenshots), `src/pages/[lang]/cursos.astro` e a aba Livros, caso assumam itens.
- Depende de a lista de projetos acima estar confirmada; screenshots do Controle de Gastos dependem do login do Arthur.
