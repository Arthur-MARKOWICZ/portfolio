# Proposal

## Why

Arthur tem projetos reais na VPS da Hostinger, cursos e livros, mas não há um lugar único que mostre isso a recrutadores e gestores técnicos. As decisões de estrutura, visual, stack e hospedagem já estão fechadas (`.scratch/portfolio-site/SPEC.md` e `SPEC-estrutura-telas.md`), então falta criar a base do site para o conteúdo poder entrar aos poucos.

## What Changes

- Criar o site estático bilíngue (PT/EN) com Astro + TypeScript, em um **repositório público novo** no GitHub.
- Implementar a home em abas (H9), a página de projeto (P9), a página de cursos (C10) e a seção de livros (L6), com poucos conteúdos reais na v1.
- Modelar o conteúdo em Content Collections (projetos, cursos, livros) validadas por Zod, incluindo o estado de visibilidade do projeto (público, privado, com login).
- Aplicar tokens de cor (neutro + azul, claro/escuro por `prefers-color-scheme`) e fontes Schibsted Grotesk e Source Serif 4 hospedadas no próprio site.
- Adicionar SEO (meta tags, Open Graph, `hreflang`, sitemap) e garantir ausência de cookies e de banner.
- Criar testes com Playwright e axe sobre o site servido.

## Capabilities

### New Capabilities
- `i18n-routing`: URLs prefixadas `/pt/` e `/en/`, seletor de idioma que preserva a página atual, fallback por item sem tradução.
- `portfolio-content`: coleções de projetos, cursos e livros com esquema validado, limite de 5 projetos e estado de visibilidade que controla links e detalhes exibidos.
- `site-pages`: home em abas com hero fixo (contato e CV visíveis), página de projeto, página de cursos, funcionamento das abas sem JavaScript, responsividade e acessibilidade.
- `seo-sharing`: título, descrição, preview de compartilhamento, `hreflang` e sitemap por página.
- `privacy-analytics`: nenhum cookie gravado e sem banner de consentimento.

### Modified Capabilities

Nenhuma. O projeto ainda não tem specs.

## Impact

- **Código novo**: todo o repositório do portfólio (Astro, conteúdo, estilos, testes, workflow).
- **Infra e deploy**: ficam na change seguinte `deploy-portfolio-vps` (vhost Nginx, redirect da raiz por idioma, Umami, workflow de `rsync`, secrets), pois exigem acesso à VPS.
- **Dependências**: Astro, `@astrojs/sitemap`, `@fontsource/*`, Playwright, axe.
- **Em aberto (não bloqueia a base)**: alternância manual de tema, subdomínios dos projetos (README do `vps-infra` marca "preencher"), se o card de infra conta dentro dos 5 projetos (default assumido: conta) e se o portfólio fica no apex `arthurmlopes.systems` (default assumido: sim).
- **Fora de escopo**: deploy na VPS, redirect da raiz e analytics (change seguinte), backend, painel admin, blog, linha do tempo, formulário de contato e conteúdo real completo.
