# Portfólio (PT/EN)

Site estático em Astro + TypeScript. Conteúdo em `src/content/` (YAML validado por Zod), CSS puro, fontes via `@fontsource`.
Todo o conteúdo atual é **EXEMPLO editável**; o currículo em `public/cv/` é um PDF placeholder e `src/i18n/ui.ts` tem LinkedIn e e-mail de exemplo (marcados com `TODO`).

## Comandos

```bash
npm ci
npm run dev          # desenvolvimento
npm run build        # saída estática em dist/
npm run check        # astro check (TypeScript)
npm run test:build   # build falha com conteúdo inválido (node --test)
npx playwright install chromium   # uma vez
npm test             # Playwright + axe sobre o site servido (build + preview)
```

Para usar um Chromium já instalado: `PW_CHROMIUM_PATH=/caminho/do/chrome npm test`.

## Como adicionar conteúdo

Crie um arquivo YAML (o nome vira o slug) na pasta da coleção e rode `npm run build`; o layout não muda.
Textos traduzíveis têm `pt` (obrigatório) e `en` (opcional; sem `en` aparece o PT).

- **Projeto** (`src/content/projects/<slug>.yaml`): `order`, `visibility` (`public` | `private` | `login`), `name`, `tagline`, `year`, `stack`, `problem`/`decision`/`result` (obrigatórios, exceto `kind: infra`), opcionais `status`, `repoUrl`, `liveUrl`, `screenshots` (com `alt`). Links só são aceitos em projetos `public`. Máximo de **5** projetos (o card de infra, `kind: infra`, conta no limite e não tem página nem link).
- **Curso** (`src/content/courses/<slug>.yaml`): `title`, `institution`, `year`, `takeaway`, opcionais `featured` (até 3 em destaque) e `certificateUrl`.
- **Livro** (`src/content/books/<slug>.yaml`): `order`, `title`, `author`, `cover` (`src` + `alt`), `takeaway`, opcional `review`.

Imagens ficam em `public/img/`. Erros de esquema derrubam o build indicando arquivo e campo.

## Deploy

Nginx na VPS serve `dist/` em `https://portfolio.arthurmlopes.systems`, com redirect de `/` para `/pt/` ou `/en/` pelo `Accept-Language` (PT como fallback). O workflow `.github/workflows/deploy.yml` valida PRs e `main` e publica por `rsync` na `main`. Config e passo a passo em `deploy/` (`deploy/README.md`); `deploy/test-nginx.sh` testa a config com Docker. `src/pages/index.astro` fica como fallback estático (ex.: `npm run preview`).

## Fora do escopo desta base

Umami/analytics. Referências de design: `docs/design/`.
