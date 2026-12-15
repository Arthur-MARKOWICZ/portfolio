# Proposal

## Why

Os dados de identidade do site ainda são placeholder (e-mail e LinkedIn de exemplo, texto Sobre genérico, sem foto, currículo e `og.png` provisórios). Issue 04, parte 1: o que não depende de levantamento de projetos.

## What Changes

- Trocar e-mail (`arthurlopes25072005@gmail.com`) e LinkedIn (`https://www.linkedin.com/in/arthur-markowicz-lopes/`) em `src/i18n/ui.ts`, removendo os `TODO`.
- Escrever o texto da seção Sobre em PT e EN (EN revisado), com base no currículo e no LinkedIn.
- Adicionar a foto na seção Sobre, usando o avatar do GitHub baixado para `public/img/` (sem hotlink externo). Exige campo de foto na UI.
- Atualizar o currículo: gerar um **rascunho** a partir do PDF atual (projetos novos, tecnologias novas como Go, React/TypeScript e Spring Boot 4, link quebrado do FinanCerto corrigido, IP cru removido), ser revisado pelo Arthur, e só então substituir `public/cv/curriculo-arthur-markowicz.pdf`. O LinkedIn exige login do Arthur para ser lido.
- Gerar o `public/og.png` final.

## Capabilities

### New Capabilities

### Modified Capabilities
- `site-pages`: a seção Sobre SHALL exibir foto além do texto.

## Impact

- `src/i18n/ui.ts`, componente/página da aba Sobre, `public/img/` (foto), `public/cv/`, `public/og.png`.
- Fora de escopo: projetos, cursos e livros (change `conteudo-projetos-reais`).
