# Deploy na VPS

O site é estático: o GitHub Actions valida (`.github/workflows/deploy.yml`) e, na `main`, envia `dist/` por `rsync` para a VPS, onde o Nginx o serve em `https://portfolio.arthurmlopes.systems`. Nenhuma chave ou senha vai para o repositório; tudo fica em segredos do GitHub.

## 1. Provisionar a VPS (uma vez)

Exemplo para Debian/Ubuntu, como root ou com `sudo`. O registro DNS A de `portfolio.arthurmlopes.systems` deve apontar para o IP da VPS antes de rodar o certbot.

> Em uma VPS que já hospeda outros sites (o caso real), não crie/reuse o usuário `deploy` (pode ter grupo `docker`): use `portfolio-deploy`, coloque o site em `/etc/nginx/sites-enabled/portfolio.conf` e emita o certificado com o webroot `/var/www/html` já usado pelo certbot da máquina.

```bash
apt install nginx certbot
install -d -o portfolio-deploy -g portfolio-deploy /var/www/portfolio   # após criar o usuário (passo 2)
```

Instale a config do site e emita o certificado em modo `webroot`, para que a renovação automática funcione com o Nginx no ar. Como a config final referencia um certificado que ainda não existe, a primeira emissão usa um bloco HTTP temporário:

```bash
mkdir -p /var/www/html
rm -f /etc/nginx/sites-enabled/default      # evita conflito com o site padrão
cat > /etc/nginx/conf.d/portfolio.conf <<'CONF'
server {
    listen 80;
    server_name portfolio.arthurmlopes.systems;
    location /.well-known/acme-challenge/ { root /var/www/html; }
}
CONF
nginx -t && systemctl restart nginx
certbot certonly --webroot -w /var/www/html -d portfolio.arthurmlopes.systems
cp portfolio.conf /etc/nginx/conf.d/portfolio.conf   # config final do repositório
nginx -t && systemctl reload nginx
```

O certbot instala um timer de renovação que reutiliza o modo `webroot` (a config final serve o desafio em HTTP, sem redirecionar). Registre o reload do Nginx: `certbot reconfigure --cert-name portfolio.arthurmlopes.systems --deploy-hook "systemctl reload nginx"`; confira com `certbot renew --dry-run`. Qualquer mudança futura na config do Nginx é aplicada à mão: copiar o arquivo, `nginx -t` e `systemctl reload nginx`.

## 2. Usuário de deploy restrito

Crie um usuário sem shell interativo livre e uma chave **dedicada** ao deploy (nunca reuse a sua):

```bash
adduser --disabled-password --gecos "" portfolio-deploy
ssh-keygen -t ed25519 -f deploy_key -N "" -C "github-deploy"   # na sua máquina
```

Em `/home/portfolio-deploy/.ssh/authorized_keys`, restrinja a chave a `rsync` dentro do diretório do site (`rrsync` vem com o pacote `rsync`; o caminho pode ser `/usr/bin/rrsync` ou `/usr/share/doc/rsync/scripts/rrsync`):

```
restrict,command="/usr/bin/rrsync /var/www/portfolio" ssh-ed25519 AAAA... github-deploy
```

Sem `rrsync` (só `restrict` sem `command=`), a chave fica sem restrição de comando: quem a tiver executa qualquer comando como `deploy`. Prefira sempre `rrsync`.

Com `rrsync`, o destino do `rsync` vira relativo ao diretório do site (use `DEPLOY_PATH=.` abaixo). Apague `deploy_key` local depois de cadastrá-la nos segredos.

## 3. Segredos do GitHub

Em Settings > Secrets and variables > Actions, crie:

| Segredo | Valor |
|---|---|
| `DEPLOY_SSH_KEY` | conteúdo da chave privada `deploy_key` |
| `DEPLOY_KNOWN_HOSTS` | saída de `ssh-keyscan -t ed25519 portfolio.arthurmlopes.systems` (confira a impressão digital com a da VPS) |
| `DEPLOY_HOST` | `portfolio.arthurmlopes.systems` |
| `DEPLOY_USER` | `portfolio-deploy` |
| `DEPLOY_PATH` | `.` com `rrsync`; sem `rrsync`, `/var/www/portfolio` |

Atenção: o `rsync --delete` apaga tudo que não está em `dist/` dentro do destino. O diretório deve ser exclusivo do site.

## 4. Primeira publicação (manual, com `--dry-run`)

```bash
npm ci && npm run build
rsync -az --delete --dry-run -e "ssh -i deploy_key" dist/ portfolio-deploy@portfolio.arthurmlopes.systems:./   # confira a lista
rsync -az --delete -e "ssh -i deploy_key" dist/ portfolio-deploy@portfolio.arthurmlopes.systems:./
```

Valide em `https://portfolio.arthurmlopes.systems`: certificado, HTTP -> HTTPS, redirect de `/` e ausência de cookie:

```bash
curl -I http://portfolio.arthurmlopes.systems/pt/
curl -I -H 'Accept-Language: en-US' https://portfolio.arthurmlopes.systems/
curl -I https://portfolio.arthurmlopes.systems/pt/    # sem Set-Cookie
```

Só então faça o merge na `main` para ativar o workflow.

## 5. Teste local da config do Nginx

Com Docker e `npm run build` feito: `deploy/test-nginx.sh` roda `nginx -t` e confere redirect, cabeçalhos e cache contra um container. O CI executa o mesmo script.

## Rollback

Reexecute o workflow (Actions > Re-run) em um commit anterior da `main`, ou faça `git checkout <commit> && npm ci && npm run build` e o `rsync` manual do passo 4.

## Limites conhecidos

- `shortcut:` deploy por `rsync --delete` direto no diretório servido: há uma janela curta de inconsistência durante o envio. Migrar para releases com symlink atômico se o site crescer.
- O redirect da raiz considera só o primeiro idioma do `Accept-Language`.
