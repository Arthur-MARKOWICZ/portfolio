# Design

## Context

`src/content/` tem 3 projetos, 3 livros e 3 cursos de exemplo. O schema em `src/content.config.ts` já aceita coleções vazias (arrays simples) e já proíbe link em projeto `login`/`private`/infra. A home e `cursos.astro` renderizam grades sem tratar lista vazia, então ficariam em branco. Vários testes dependem dos itens de exemplo (`routes-i18n.spec.ts` usa "Livro de exemplo", `pages.spec.ts` usa "Exemplo - faltava" e os slugs). Ver proposal.md.

## Goals / Non-Goals

**Goals:**
- 5 projetos reais, com screenshots reais, respeitando as regras de visibilidade existentes.
- Esvaziar livros e cursos sem quebrar build, páginas nem testes.

**Non-Goals:**
- Conteúdo de cursos e livros, capas e direitos de imagem (issue 05).
- Mudança de schema: não é necessária.

## Decisions

- **Controle de Gastos como `login`, sem links**, mesmo com o site no ar: o spec e o schema proíbem link em projeto com login, e o teste atual cobre isso. Alternativa descartada: marcar `public` e exibir o link, que exigiria mudar o spec e o schema. Se o Arthur quiser o link, é uma decisão dele que reabre este design.
- **Nomes pelos sites**: Verbas (gastos) e Caminhos da Fé; slugs mantidos (`controle-de-gastos`, `controle-de-rotina`) para não quebrar URLs e testes, novos: `controle-de-horas`, `caminho-de-fe`.
- **Textos PT/EN a partir dos READMEs e do que o site mostra**, com problema/decisão/resultado escritos por Claude e revisados pelo Arthur; sem inventar métricas.
- **Screenshots por navegador embutido** em `public/img/projetos/<slug>/`, em PNG/WebP otimizado. O Controle de Gastos exige que o Arthur entre no navegador; Claude não digita senha. Telas com dado pessoal (e-mail, valores reais) são evitadas ou borradas.
- **Estado vazio** com texto em `ui.ts` (PT/EN) e `{lista.length ? grade : <p class="muted">...}`, sem componente novo. O link "ver todos" da aba Cursos some quando não há cursos.
- **Testes de exemplo** são reescritos para os itens reais (projetos) ou para o estado vazio (livros e cursos). O teste de livro só-PT em `/en/` é removido, pois não há livros; a regra de fallback PT continua coberta nos projetos.

## Risks / Trade-offs

- [Print vazar dado pessoal do app logado] → Arthur revisa os prints antes do commit.
- [Site fora do ar na hora do print] → conferido antes; os 4 respondiam 200 na exploração.
- [Aba vazia parece site inacabado] → mensagem clara "em breve", e a home continua abrindo em Projetos.
- [Perder cobertura de fallback EN dos livros] → mantida via projeto com campo só PT, ou teste de unidade do componente.

## Open Questions

- Se o Arthur preferir link público para o Controle de Gastos, abrir uma change que altere a regra de visibilidade.
