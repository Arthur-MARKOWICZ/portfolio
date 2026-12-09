# Tasks

## 1. Repositório e esqueleto

- [x] 1.1 Criar o repositório público no GitHub, rodar `git init` e fazer o primeiro commit; verificar com `gh repo view` que a visibilidade é pública
- [x] 1.2 Criar o projeto Astro (saída estática, TypeScript estrito) e verificar que `npm run build` conclui sem erro
- [x] 1.3 Copiar wireframes e specs de `.scratch/portfolio-site/` para `docs/design/` e verificar que os arquivos abrem

## 2. Conteúdo e esquema

- [x] 2.1 Definir as Content Collections de projetos, cursos e livros com esquema Zod (visibilidade, campos PT/EN, limite de 5 projetos); verificar com um teste de build que um projeto sem visibilidade e um sexto projeto falham
- [x] 2.2 Adicionar conteúdo de exemplo (2 projetos, 3 cursos, 3 livros, card de infra sem link) e verificar que o build conclui
- [x] 2.3 Documentar no README como adicionar um item de conteúdo e verificar seguindo os passos com um item novo

## 3. i18n

- [x] 3.1 Configurar o roteamento i18n `/pt/` e `/en/` com PT padrão e fallback por item; verificar com teste Playwright que todas as rotas existem nos dois idiomas
- [x] 3.2 Implementar o seletor de idioma no cabeçalho que preserva a página; verificar com teste que a troca em uma página de projeto leva ao mesmo projeto
- [x] 3.3 Verificar com teste que um livro só com texto PT aparece em PT em `/en/` sem erro de build

## 4. Estilo e layouts

- [x] 4.1 Criar tokens de cor (claro/escuro por `prefers-color-scheme`) e fontes `@fontsource` hospedadas; verificar com teste de contraste do axe nos dois temas
- [x] 4.2 Implementar a home H9: hero com links de contato e CV, abas por âncora com JS mínimo; verificar com teste Playwright, com JS desativado, que as seções aparecem em sequência
- [x] 4.3 Implementar a página de projeto P9 com links condicionados à visibilidade e navegação anterior/próximo; verificar com teste que projeto privado não tem link morto e que o card de infra não tem link
- [x] 4.4 Implementar a página de cursos C10 e a seção de livros L6; verificar com teste que "ver todos" leva à página de cursos
- [x] 4.5 Adicionar currículo PDF sem telefone e endereço e verificar que o link baixa o arquivo
- [x] 4.6 Verificar com axe e Playwright em viewport móvel: navegação por teclado, alt em imagens e ausência de rolagem horizontal

## 5. SEO e privacidade

- [x] 5.1 Adicionar título, descrição, Open Graph e `hreflang` por página e `@astrojs/sitemap`; verificar com teste que cada página tem os metadados e que o sitemap lista PT e EN
- [x] 5.2 Verificar com teste Playwright que nenhum cookie é gravado e nenhum banner aparece

## Workflow follow-up

- Arquivar a change depois de verificar a implementação.
- Deploy na VPS (vhost Nginx, redirect da raiz, Umami, workflow, secrets, testes em produção) fica na change seguinte `deploy-portfolio-vps`.
