# Design

## Context

Veja `proposal.md` para a motivação. O repositório local não tem código nem git. A VPS (Hostinger KVM 2, Ubuntu, Docker Compose) já tem Nginx com TLS via certbot e um workflow de deploy por `rsync` no repo privado `vps-infra`. O domínio `arthurmlopes.systems` está ativo e o Grafana já usa `grafana.arthurmlopes.systems`. Decisões de visual (tokens de cor, tipografia) e estrutura de telas estão em `.scratch/portfolio-site/`.

## Goals / Non-Goals

**Goals:**
- Site estático, rápido, sem backend, que cumpre as specs.
- Conteúdo adicionável por commit, sem tocar no layout.
- Evolução futura para API/painel admin sem reescrever as páginas.

**Non-Goals:**
- Backend, painel admin, blog, formulário de contato.
- Alternância manual de tema (só `prefers-color-scheme`).
- Conteúdo real completo dos projetos.

## Decisions

- **Astro estático + TypeScript.** Saída estática atende a v1 e o Astro permite adaptador de servidor depois. Alternativas: Next.js (runtime desnecessário), Hugo (sem tipagem do conteúdo).
- **Content Collections + Zod.** Um arquivo por projeto, curso e livro; o esquema valida visibilidade, limite de 5 projetos e campos obrigatórios no build. Alternativa: JSON solto, sem validação.
- **i18n nativo do Astro** com `/pt/` e `/en/`, PT como padrão. Conteúdo traduzido por campo, com fallback para PT quando o campo EN estiver ausente.
- **Redirect da raiz no Nginx** por `Accept-Language` (`map` + `return 302`), porque o site é estático e não há servidor de aplicação. Alternativa: redirect em JS, que falha sem JavaScript e prejudica SEO.
- **Abas da home como seções com âncora**, com JS mínimo só para alternar. Sem JS, viram sequência de seções.
- **CSS puro com variáveis** (tokens de `SPEC-estrutura-telas.md`), sem Tailwind. Fontes via `@fontsource`, hospedadas no próprio site.
- **Imagem OG única na v1.** Todas as páginas usam `/og.png` como imagem de preview padrão; título e descrição são próprios por página. Imagem por página fica para uma change futura.
- **(Change seguinte) Analytics: Umami na VPS** em Docker, atrás de Nginx, no subdomínio `stats.arthurmlopes.systems`. Alternativa: Plausible, mais pesado de operar.
- **Deploy**: GitHub Actions faz `astro build` e `rsync` do `dist/` para `/srv/portfolio/` na VPS, reaproveitando o padrão e os secrets do `vps-infra`. O vhost Nginx do portfólio fica versionado em `vps-infra/nginx/`, pois ali vive a infra compartilhada.
- **Repositório público novo** (decidido), com código e conteúdo. O currículo PDF só traz informação já pública.
- **Testes**: Playwright sobre o site servido (rotas PT/EN, redirect, cookies, links mortos) e axe para acessibilidade. O redirect da raiz só é testável com Nginx, então os testes de redirect rodam contra a configuração real (container Nginx no CI).

## Risks / Trade-offs

- [Redirect por Accept-Language só existe no Nginx] → versionar o vhost no `vps-infra` e testar a regra no CI com um Nginx em container.
- [Deploy por rsync com `--delete` pode apagar arquivos de outra coisa] → destino exclusivo `/srv/portfolio/` e `rsync` só do `dist/`.
- [Tradução EN revisada manualmente pode atrasar] → fallback para PT garante que o site não quebra.
- [Mudanças em dois repos (portfólio e vps-infra)] → tasks separadas e ordenadas: vhost antes do primeiro deploy.
- [Umami na VPS consome memória] → KVM 2 com 8 GB comporta; monitorar no Grafana existente.

## Migration Plan

Nesta change só o build e os testes locais. Deploy, Nginx e Umami ficam na change `deploy-portfolio-vps`; o resumo abaixo é o plano dela.

1. Criar o repo público e o esqueleto Astro.
2. Subir o vhost Nginx e o diretório de destino na VPS via `vps-infra`.
3. Configurar secrets no repo novo e rodar o workflow de deploy.
4. Emitir certificado para o apex com certbot.
5. Rollback: reenviar o `dist/` do commit anterior (o workflow aceita `workflow_dispatch`).

## Open Questions

- Alternância manual de tema ou só `prefers-color-scheme` (default: só `prefers-color-scheme`).
- Subdomínios finais dos projetos para os links "ao vivo".
- Origem das capas de livros (arquivo próprio ou link) e direitos de imagem.
