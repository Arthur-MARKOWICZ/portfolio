# Proposal

## Why

A base do portfólio (change `bootstrap-portfolio-astro`) gera um site estático em `dist/`, mas ele só roda localmente. Falta publicá-lo na VPS com HTTPS, entregar cada visitante no idioma certo ao abrir a raiz `/` (hoje é só um índice estático) e automatizar o build, os testes e a publicação. Ver issue #2.

## What Changes

- Servir `dist/` na VPS com Nginx, em HTTPS, no domínio `portfolio.arthurmlopes.systems`, com redirect HTTP → HTTPS.
- Redirecionar `/` para `/pt/` ou `/en/` conforme o `Accept-Language` do visitante, com PT como fallback (regra no Nginx).
- Workflow de GitHub Actions: build, `check`, testes e publicação por `rsync` via SSH ao integrar na `main`.
- Versionar no repositório a configuração do Nginx e o passo a passo de provisionamento da VPS.
- Manter `src/pages/index.astro` como fallback estático para quando o redirect do Nginx não estiver ativo (ex.: `npm run preview`).

Fora de escopo: Umami/analytics, conteúdo real, decisões de design (issues #3, #4, #5).

## Capabilities

### New Capabilities
- `site-deployment`: publicação do site estático na VPS com HTTPS e entrega automatizada (CI/CD) condicionada a build e testes verdes.

### Modified Capabilities
- `i18n-routing`: a raiz `/` passa a redirecionar para o idioma preferido do visitante.

## Impact

- Novo: `.github/workflows/deploy.yml`, `deploy/nginx/` (config do site), `deploy/README.md` (provisionamento).
- Segredos do GitHub: chave SSH, host e usuário da VPS (configuração manual do Arthur).
- VPS: instalação/configuração de Nginx e certificado TLS (Let's Encrypt), feita pelo Arthur.
- `README.md`: seção "Fora do escopo" atualizada. Sem mudança no código do site nem em dependências.
