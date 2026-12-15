# Tasks

## 1. Contatos e Sobre

- [x] 1.1 Trocar e-mail e LinkedIn em `src/i18n/ui.ts` e remover os `TODO`; verificar com `grep -rn "example" src/i18n/ui.ts` sem resultados e o teste do hero (`tests/pages.spec.ts`) passando
- [x] 1.2 Baixar o avatar do GitHub para `public/img/arthur.webp` (ou `.jpg`) e verificar que o arquivo abre e tem tamanho razoável
- [x] 1.3 Adicionar foto e texto Sobre PT/EN em `index.astro` e `ui.ts` com `alt` por idioma; verificar com teste Playwright de foto visível e `alt` correto em `/pt/` e `/en/`, sem requisição externa
- [x] 1.4 Redigir o texto Sobre PT/EN com base no currículo e no LinkedIn e verificar que o Arthur aprovou o texto

## 2. Currículo

- [x] 2.1 Com o Arthur logado, ler o LinkedIn no navegador embutido e listar o que falta no currículo; verificar com a lista apresentada ao Arthur
- [x] 2.2 Gerar o rascunho do currículo atualizado (sem telefone e bairro, FinCerto corrigido, sem IP cru, 1 ou 2 projetos novos) e enviá-lo ao Arthur; verificar com a aprovação dele
- [x] 2.3 Após aprovação, substituir `public/cv/curriculo-arthur-markowicz.pdf` e adicionar teste que extrai o texto e falha se achar telefone ou bairro; verificar com o teste passando e o download do teste existente em `tests/pages.spec.ts`

## 3. Imagem de compartilhamento

- [x] 3.1 Gerar o `public/og.png` final (1200x630) e verificar dimensões e que `og:image` aponta para ele no HTML de `/pt/` e `/en/`

## 4. Integração

- [x] 4.1 Rodar `npm run build` e a suíte completa de testes e verificar que tudo passa
