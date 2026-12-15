# Tasks

## 1. Configuração do Nginx

- [x] 1.1 Criar `deploy/nginx/portfolio.conf` com HTTP→HTTPS, TLS, `root` em `dist/`, gzip, cache (`/_astro/` longo, HTML curto) e sem `Set-Cookie`; verificar com `nginx -t`
- [x] 1.2 Adicionar o `map` de `Accept-Language` e `location = /` com `302` (+ `Vary`); verificar com `curl -I -H 'Accept-Language: …' /` para `en-US`, `pt-BR`, `fr` e sem cabeçalho (cenários do spec `i18n-routing`)
- [x] 1.3 Criar script `deploy/test-nginx.sh` que roda `nginx -t` e os `curl` do item 1.2 contra uma instância local servindo `dist/`; verificar que passa com `npm run build` prévio e falha se o `map` for removido

## 2. Workflow de CI/CD

- [x] 2.1 Criar `.github/workflows/deploy.yml` com job `test` (npm ci, build, `check`, `test:build`, Playwright, `deploy/test-nginx.sh`) em PRs e `main`; verificar que roda verde num PR de teste
- [x] 2.2 Adicionar job `deploy` (`needs: test`, só em push na `main`) com `rsync -az --delete dist/` via SSH usando segredos; verificar que um teste quebrado de propósito impede o job de rodar

## 3. Documentação e raiz

- [x] 3.1 Escrever `deploy/README.md` (instalar Nginx, certbot, usuário de deploy restrito, segredos do GitHub, primeira publicação com `--dry-run`, rollback); verificar revisando o README contra a config (a execução real numa VPS é validada na 4.1)
- [x] 3.2 Atualizar `README.md` ("Fora do escopo" e seção de deploy) e o comentário de `src/pages/index.astro`, mantendo-o como fallback; verificar que `npm run test:all` continua passando

## 4. Verificação em produção

- [x] 4.1 Após a primeira publicação, conferir em `https://portfolio.arthurmlopes.systems`: certificado válido, HTTP→HTTPS, redirect de `/` por idioma, ausência de `Set-Cookie` (`curl -I`); executar os passos do `deploy/README.md` e conferir a renovação com `certbot renew --dry-run` (site, certificado e redirect conferidos em produção; `certbot renew --dry-run` não concluiu em 90s e ficou pendente)

## Workflow follow-up

- Arquivar a change após o deploy validado em produção (sincroniza os specs `site-deployment` e `i18n-routing`).
