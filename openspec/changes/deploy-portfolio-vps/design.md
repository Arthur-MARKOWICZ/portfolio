# Design

## Context

O build é estático (`output: 'static'`, `trailingSlash: 'always'`, `site: https://portfolio.arthurmlopes.systems`) e `src/pages/index.astro` é só um índice com meta refresh para `/pt/`. O SPEC (`docs/design/SPEC.md`) já define: VPS Hostinger, Nginx servindo `dist/`, redirect da raiz por `Accept-Language` no Nginx, deploy por GitHub Actions + `rsync`. Os testes atuais (`npm run test:all`) sobem o build via Playwright. Premissa: o domínio é `portfolio.arthurmlopes.systems` (já em `astro.config.mjs`); a VPS já tem acesso SSH e é gerida pelo Arthur.

## Goals / Non-Goals

**Goals:**
- Config do Nginx versionada, reproduzível e testável localmente.
- Pipeline único: validar e publicar a partir da `main`.

**Non-Goals:**
- Umami, Docker, múltiplos ambientes (staging), CDN.
- Automatizar a criação da VPS ou a emissão inicial do certificado.

## Decisions

- **Redirect via `map` do Nginx.** `map $http_accept_language $lang_root { default /pt/; ~*^\s*en\b /en/; }` e `location = / { return 302 $lang_root; }`. Escolhido pelo SPEC e por não exigir JS. Alternativa: JS no `index.astro` (rejeitada: depende de JS e pisca). Limite aceito: só considera o primeiro idioma do cabeçalho, ignorando `q`; basta para PT/EN. Usa 302 (não 301) para não cachear a escolha entre visitantes. Responde com `Vary: Accept-Language`.
- **Manter `index.astro` como fallback.** Serve `preview` e hospedagens sem Nginx; o Nginx nunca o entrega, pois `location = /` retorna antes.
- **TLS com Let's Encrypt (certbot) feito uma vez na VPS.** O repositório guarda só o bloco HTTP(S) do site; a emissão do certificado é passo manual documentado. Alternativa: ACME automatizado no workflow (rejeitada: complexidade sem ganho para um único host).
- **Deploy por `rsync --delete` via SSH** de `dist/` para um diretório do site. Garante o espelho exato (sem órfãos). Alternativa: releases com symlink atômico (rejeitada por ora: site pequeno, janela de inconsistência irrelevante; registrar como `shortcut`).
- **Um workflow, dois jobs:** `test` (npm ci, `check`, `test:build`, Playwright com Chromium) em PRs e `main`; `deploy` só em push na `main`, `needs: test`. Chave SSH, host, usuário e `known_hosts` em segredos/variáveis do GitHub.
- **Cabeçalhos:** sem `Set-Cookie`; `Cache-Control` longo para `/_astro/` (hash no nome) e curto para HTML; gzip ligado.
- **Teste da config:** script que valida `nginx -t` e checa o redirect com `curl` contra uma instância local (container ou nginx local), sem depender da VPS.

## Risks / Trade-offs

- [Deploy `--delete` apontando para o diretório errado apaga arquivos] → caminho de destino fixo em variável, `--dry-run` documentado e diretório dedicado só do site.
- [Chave SSH vazada] → chave dedicada ao deploy, restrita ao diretório do site (usuário/`rrsync`), guardada só em segredos.
- [Mudança na config do Nginx não passa por CI] → `nginx -t` e teste do redirect no job `test`; aplicação na VPS (reload) é manual e documentada.
- [Redirect ignora `q` do `Accept-Language`] → aceito; reavaliar se surgirem outros idiomas.

## Migration Plan

1. Arthur provisiona Nginx e certificado na VPS seguindo `deploy/README.md` e cadastra os segredos no GitHub.
2. Primeira publicação manual (`rsync` documentado) para validar HTTPS e o redirect.
3. Ativar o workflow na `main`.
Rollback: reexecutar o workflow em um commit anterior (ou `rsync` manual de um `dist/` anterior).
