#!/usr/bin/env bash
# Valida deploy/nginx/portfolio.conf: `nginx -t` e os cenários de redirect/cabeçalhos
# contra um nginx em container servindo dist/. Requer Docker, openssl, curl e `npm run build` prévio.
set -euo pipefail

cd "$(dirname "$0")/.."
CONF="${CONF:-$PWD/deploy/nginx/portfolio.conf}"
IMAGE="${NGINX_IMAGE:-nginx:1.29-alpine}"
[ -f dist/pt/index.html ] || { echo "dist/ ausente: rode npm run build antes" >&2; exit 1; }

TMP=$(mktemp -d)
NAME="portfolio-nginx-test-$$"
trap 'docker rm -f "$NAME" >/dev/null 2>&1 || true; rm -rf "$TMP"' EXIT

# Certificado autoassinado só para o teste, nos caminhos que a config espera.
D=portfolio.arthurmlopes.systems
openssl req -x509 -newkey rsa:2048 -nodes -days 1 -subj "/CN=$D" \
  -keyout "$TMP/privkey.pem" -out "$TMP/fullchain.pem" 2>/dev/null

MOUNTS=(-v "$CONF:/etc/nginx/conf.d/default.conf:ro" -v "$PWD/dist:/var/www/portfolio:ro"
        -v "$TMP/fullchain.pem:/etc/letsencrypt/live/$D/fullchain.pem:ro"
        -v "$TMP/privkey.pem:/etc/letsencrypt/live/$D/privkey.pem:ro")

docker run --rm "${MOUNTS[@]}" "$IMAGE" nginx -t
docker run -d --name "$NAME" -p 127.0.0.1::80 -p 127.0.0.1::443 "${MOUNTS[@]}" "$IMAGE" >/dev/null
HTTP=$(docker port "$NAME" 80/tcp | head -1 | sed 's/.*://')
HTTPS=$(docker port "$NAME" 443/tcp | head -1 | sed 's/.*://')
for _ in $(seq 30); do curl -sk -o /dev/null "https://127.0.0.1:$HTTPS/pt/" && break; sleep 0.5; done

fail=0
# headers URL [curl args...]: imprime os cabeçalhos da resposta
headers() { local u=$1; shift; curl -sk -D - -o /dev/null "$@" "$u"; }
check() { # descrição, saída, regex esperada
  if grep -qiE "$3" <<<"$2"; then echo "ok   $1"; else echo "FAIL $1 (esperado: $3)"; fail=1; fi
}
root() { headers "https://127.0.0.1:$HTTPS/" "$@"; }

h=$(root -H 'Accept-Language: en-US,en;q=0.9'); check "en-US -> 302 /en/" "$h" '^HTTP/[0-9.]+ 302'; check "en-US Location" "$h" '^location: /en/[[:space:]]*$'
h=$(root -H 'Accept-Language: pt-BR,pt;q=0.9'); check "pt-BR -> /pt/" "$h" '^location: /pt/[[:space:]]*$'
h=$(root -H 'Accept-Language: fr');             check "fr -> /pt/" "$h" '^location: /pt/[[:space:]]*$'
h=$(root -H 'Accept-Language:');                check "sem cabeçalho -> /pt/" "$h" '^location: /pt/[[:space:]]*$'
check "Vary: Accept-Language" "$h" '^vary: Accept-Language'

h=$(headers "https://127.0.0.1:$HTTPS/pt/cursos/" -H 'Accept-Language: en')
check "/pt/cursos/ sem redirect" "$h" '^HTTP/[0-9.]+ 200'
h=$(headers "http://127.0.0.1:$HTTP/pt/")
check "HTTP -> HTTPS 301" "$h" '^HTTP/[0-9.]+ 301'; check "HTTP Location" "$h" "^location: https://$D/pt/"

h=$(headers "http://127.0.0.1:$HTTP/.well-known/acme-challenge/x")
check "ACME via HTTP sem redirect (404 do nginx)" "$h" '^HTTP/[0-9.]+ 404'
if grep -qi '^location:' <<<"$h"; then echo "FAIL ACME redirecionado"; fail=1; fi

for p in / /pt/ /en/; do
  h=$(headers "https://127.0.0.1:$HTTPS$p" -H 'Accept-Language: en')
  if grep -qi '^set-cookie' <<<"$h"; then echo "FAIL Set-Cookie em $p"; fail=1; else echo "ok   sem Set-Cookie em $p"; fi
done

ASSET=$(cd dist && find _astro -type f | head -1)
h=$(headers "https://127.0.0.1:$HTTPS/$ASSET"); check "cache longo em /_astro/" "$h" '^cache-control: .*max-age=31536000'
h=$(headers "https://127.0.0.1:$HTTPS/pt/"); check "cache curto no HTML" "$h" '^cache-control: .*max-age=300'

exit $fail
