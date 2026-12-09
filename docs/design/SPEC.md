# Portfólio pessoal (PT/EN)

Status: rascunho gerado a partir da sessão de grill-me. Decisões marcadas como **ADIADO** ainda não foram tomadas.

## Problem Statement

Arthur tem vários projetos reais rodando na VPS da Hostinger, além de cursos feitos e livros lidos, mas não existe um lugar único que mostre isso. Um recrutador ou gestor técnico não consegue ver, em poucos minutos, o que ele construiu, como pensa e o que estudou. Os projetos estão dispersos entre GitHub e URLs soltas, sem contexto (problema, decisões técnicas, resultado).

## Solution

Um site de portfólio bilíngue (português e inglês) que apresenta Arthur, cada um dos seus projetos em uma página própria, seus cursos e seus livros. O visitante chega na home, entende em segundos quem ele é, navega até um projeto e vê descrição, screenshots, o problema resolvido, decisões técnicas e links para o projeto ao vivo e o GitHub quando existirem. O projeto privado de infra da VPS aparece apenas citado. Contato é feito por links diretos (e-mail, LinkedIn, GitHub), e o currículo fica disponível em PDF.

## User Stories

Visitante (recrutador ou gestor técnico):

1. As a recruiter, I want to understand who Arthur is from the home page in a few seconds, so that I can decide whether to keep reading.
2. As a recruiter, I want to see a list of Arthur's projects with name, short description and stack, so that I can quickly judge his range.
3. As a technical manager, I want a dedicated page per project, so that I can understand the problem, the decisions and the outcome.
4. As a technical manager, I want screenshots on each project page, so that I can see the real product without opening it.
5. As a technical manager, I want a link to the live project when it is public, so that I can try it myself.
6. As a technical manager, I want a link to the GitHub repository when it is public, so that I can read the code.
7. As a visitor, I want private or login-protected projects to show only description and screenshots, so that I still understand them without being sent to a dead link.
8. As a visitor, I want to see the VPS infrastructure project mentioned as a private repository with a short description and general technologies, so that I know Arthur also handles infrastructure.
9. As a visitor, I want to browse the courses Arthur took, so that I can see how he keeps learning.
10. As a visitor, I want each course to show institution, year and a short "what I took from it", so that the list is meaningful and not just titles.
11. As a visitor, I want a link to the course certificate when one exists, so that I can verify it.
12. As a visitor, I want to browse the books Arthur read with cover and a short "what I took from it", so that I get a sense of his interests and thinking.
13. As a visitor, I want a longer review for the few most meaningful books, so that I can see how he reasons.
14. As a visitor, I want an About section on the home with photo and personal text, so that I can get to know him beyond the code.
15. As a visitor, I want to download his résumé as a PDF, so that I can share it internally.
16. As a visitor, I want direct links to e-mail, LinkedIn and GitHub, so that I can contact him without a form.
17. As a visitor, I want the stack and skills visible, so that I can match him against a job description.

Idioma:

18. As an English-speaking visitor, I want the whole site in English, so that I can read it without translating.
19. As a Portuguese-speaking visitor, I want the whole site in Portuguese, so that I read it naturally.
20. As a visitor, I want a visible language switcher in the header, so that I can change language at any time.
21. As a visitor arriving at the root address, I want to be sent to the language of my browser, with Portuguese as fallback, so that I land on a readable page.
22. As a visitor, I want the language switcher to take me to the same page in the other language, so that I do not lose my place.
23. As a visitor, I want an item that has no translation yet to appear in the default language instead of an error, so that the site never looks broken.

Compartilhamento, SEO e privacidade:

24. As a person sharing a link on LinkedIn or WhatsApp, I want a preview with title, description and image for each page, so that the link looks professional.
25. As a search engine, I want proper titles, meta descriptions and language alternates per page, so that the PT and EN versions are indexed correctly.
26. As a visitor, I want to browse without a cookie banner, so that my privacy is respected and the site is not annoying.
27. As Arthur, I want cookieless analytics, so that I know how many people visit and from where without consent banners.

Arthur (autor e mantenedor):

28. As Arthur, I want to add or edit a project, course or book by editing a content file in the repository, so that updating the site is as easy as a commit.
29. As Arthur, I want content to live separate from layout, so that I can add items without touching the design.
30. As Arthur, I want to write in Portuguese and only review the English version prepared for me, so that bilingual content is not a burden.
31. As Arthur, I want to mark each project as public, private or login-protected, so that the page shows the right links and level of detail.
32. As Arthur, I want to launch a lean first version with the full structure and design and only a few real items, so that the site goes live before all the content is ready.
33. As Arthur, I want the repository to be public, so that the code itself works as part of the portfolio.
34. As Arthur, I want the résumé to contain no phone number or address, so that private data is not exposed in a public repository.
35. As Arthur, I want the site architecture to allow a future backend and admin panel, so that I can evolve to dynamic content without a rewrite.
36. As Arthur, I want the site served on my own domain, so that the address stays stable even if I change hosting.

Acessibilidade e dispositivos:

37. As a visitor on a phone, I want the site to be fully usable on a small screen, so that I can read it from a link opened on mobile.
38. As a visitor using a keyboard or screen reader, I want accessible navigation and image alt texts, so that the site is usable by everyone.
39. As a visitor, I want pages to load fast, so that I do not leave before seeing the content.

## Implementation Decisions

Decididos:

- **Páginas e seções**: detalhadas em `SPEC-estrutura-telas.md`, que prevalece sobre este arquivo. Resumo: Home em abas (hero fixo + abas Projetos, Livros, Cursos, Sobre), uma página por projeto (até 5) e uma página de Cursos, mais currículo em PDF. Listagem de projetos, Livros, Sobre e Contato ficam na home, sem páginas próprias. Sem blog e sem linha do tempo na v1.
- **Layouts escolhidos**: Home H9 (abas), Projeto P9 (problema, decisão e resultado em três colunas), Cursos C10 (3 destaques + lista compacta), Livros L6 (cards 2 por linha com capa e resenha curta). Wireframes em `wireframes/`.
- **Prioridade de conteúdo**: projetos, depois livros, depois cursos.
- **Limite de projetos**: no máximo 5.
- **Projeto**: cada um tem página própria com screenshots, problema, decisões técnicas, stack, links opcionais (ao vivo, GitHub) e um estado de visibilidade (público, privado ou com login) que controla o que é exibido.
- **Projeto de infra da VPS**: aparece como card sem link, com uma frase e tecnologias gerais. Nenhum endereço, porta ou detalhe de configuração.
- **Cursos**: título, instituição, ano, frase "o que levei disso" e link opcional para certificado.
- **Livros**: capa, título, autor, frase "o que levei disso", e resenha longa opcional para os mais marcantes.
- **Conteúdo separado do layout**, com um item por projeto, curso e livro, escrito em dados editáveis em arquivos do repositório.
- **Internacionalização**: PT e EN com URLs prefixadas por idioma, raiz redirecionando pelo idioma do navegador com PT de fallback, seletor visível que preserva a página atual. Todo item tem versão nos dois idiomas, e item sem tradução cai no idioma padrão.
- **Tradução**: Arthur escreve em PT, a versão EN é preparada para ele e passa por revisão antes de publicar.
- **Contato**: apenas links diretos (e-mail, LinkedIn, GitHub). Sem formulário e sem envio de mensagens.
- **Edição de conteúdo na v1**: arquivos no repositório. A arquitetura não deve impedir a evolução posterior para backend próprio com painel admin.
- **Analytics e SEO**: analytics sem cookies (Umami ou Plausible), meta tags e preview de compartilhamento por página, sem banner de cookies.
- **Repositório**: público no GitHub, com código e conteúdo. O currículo PDF só traz informação já pública.
- **Domínio**: próprio, com o nome de Arthur, estável independente da hospedagem. Ainda falta confirmar se já existe.
- **Escopo da v1**: estrutura e design completos, com poucos conteúdos reais. O conteúdo entra aos poucos depois.
- **Responsivo e acessível** desde a v1.

**Stack e hospedagem (decidido)**:

- **Estático na v1**: backend e painel admin ficam para depois. O Astro permite trocar os arquivos por uma API ou ligar um adaptador de servidor sem reescrever as páginas.
- **Framework**: Astro (saída estática) com TypeScript.
- **Conteúdo**: Content Collections do Astro, um arquivo Markdown ou YAML por projeto, curso e livro, validado por esquema Zod (inclui o estado de visibilidade).
- **i18n**: roteamento i18n nativo do Astro, `/pt/` e `/en/`, fallback para PT por item.
- **Redirect da raiz**: regra no Nginx por `Accept-Language`, PT de fallback.
- **Abas da home (H9)**: seções com âncora, com JavaScript mínimo só para alternar. Funciona sem JS.
- **Estilo**: CSS puro com variáveis (tokens de `SPEC-estrutura-telas.md`). Sem Tailwind.
- **Fontes**: Schibsted Grotesk e Source Serif 4 via `@fontsource`, hospedadas no próprio site.
- **SEO**: `@astrojs/sitemap`, meta tags e imagem Open Graph por página, `hreflang`.
- **Analytics**: Umami hospedado na própria VPS, sem cookies.
- **Hospedagem**: VPS da Hostinger, Nginx servindo `dist/`.
- **Deploy**: GitHub Actions faz o build e envia por `rsync` para a VPS.
- **Testes**: Playwright (rotas PT/EN, redirect, ausência de cookies, link morto) e axe (acessibilidade), sobre o site servido.

**ADIADO** (decidir antes de implementar):

- **Domínio**: confirmar se já existe (afeta Nginx, HTTPS e `hreflang`).
- **Alternância manual de tema**: ou só `prefers-color-scheme`.

- **Design visual**: personalidade visual, tema claro/escuro, cor de destaque e referências. A estrutura das telas já está decidida (ver `SPEC-estrutura-telas.md`); a paleta também (neutro + azul, tokens em `SPEC-estrutura-telas.md`). A tipografia também (Schibsted Grotesk + Source Serif 4 nas resenhas). O design visual está fechado; faltam só tema manual e referências.
- **Formato das páginas de projeto**: Arthur escolhe entre opções geradas em HTML.
- **Lista final de projetos e seu conteúdo**: levantar GitHub e VPS e propor estrutura quando a base estiver pronta. Excluir o projeto de infra do GitHub privado, que só é citado.

Suposições minhas não contestadas, a conferir: público-alvo é recrutador e gestor técnico, e cursos e livros seguem o formato lista com capa.

## Testing Decisions

- **Seam proposta (a confirmar)**: o site construído e servido, testado pelo comportamento visível ao visitante, página por página e idioma por idioma. Esse é o seam mais alto e independe da stack, que ainda não foi escolhida. Se houver mais de um, preferir o existente.
- **O que é um bom teste**: verifica comportamento externo (o que a página mostra, para onde o link leva, o que acontece com um idioma ausente), não detalhes de implementação ou estrutura de componentes.
- **Cobertura mínima**:
  - Cada rota existe em PT e EN e o seletor leva à mesma página no outro idioma.
  - A raiz redireciona conforme o idioma do navegador, com PT de fallback.
  - Item sem tradução aparece no idioma padrão sem erro.
  - Projeto privado ou com login não exibe link morto, e o card de infra não exibe link nenhum.
  - Cada página tem título, descrição e preview de compartilhamento.
  - O currículo PDF baixa.
  - Nenhum cookie é gravado e não há banner.
  - Verificações de acessibilidade básicas (alt, navegação por teclado) e layout em tela pequena.
- **Prior art**: nenhuma. O repositório ainda não tem código.

## Out of Scope

- Páginas próprias de Livros, Sobre e Contato na v1 (viram seções da home).
- Formulário de contato que envia mensagens.
- Blog, notas e linha do tempo.
- Painel admin e backend próprio na v1 (previsto para depois).
- Banner de cookies e analytics com cookies.
- Decisões de paleta, tipografia, stack e hospedagem, que ficam para sessões próprias.
- Conteúdo real de todos os projetos na v1.
- Detalhes do repositório privado de infra além da citação.

## Further Notes

- Esta spec nasceu de uma sessão de grill-me. As decisões adiadas (design, estático versus backend, stack) devem ser fechadas antes de `/openspec-propose`, ou a proposta precisa tratá-las explicitamente como abertas.
- Pendências de Arthur: confirmar se já tem domínio; ter à mão fotos, capas, certificados e currículo; conferir as duas suposições marcadas.
- Quando o conteúdo for decidido, o levantamento de projetos (GitHub e VPS) é feito por mim, e o resultado volta como proposta de estrutura para Arthur aprovar.
