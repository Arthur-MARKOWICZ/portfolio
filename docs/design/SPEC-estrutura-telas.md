# Portfólio: mapa de telas e seções (v1)

Status: decisões da sessão de design de estrutura. Complementa e, onde houver conflito, **substitui** a seção "Páginas e seções" de `SPEC.md`. Paleta, tipografia e visual continuam em aberto (vêm depois da estrutura).

## Objetivo

Definir quais telas existem, o que cada uma contém e em que ordem, antes de qualquer decisão visual. Ponto de partida: estrutura primeiro, wireframe em baixa fidelidade, só depois paleta e tipografia.

## Estrutura escolhida: híbrida em camadas

Home curta que mostra tudo de relance, com páginas próprias só para o que precisa de profundidade (projetos e cursos).

### Prioridade de conteúdo

1. **Projetos** (principal)
2. **Livros** (secundário)
3. **Cursos** (terciário)

Essa ordem define a ordem das seções na home e o peso visual de cada uma.

## Telas

Total: **7 telas** e **3 layouts** (Home, Projeto, Cursos).

### 1. Home (uma página de rolagem, nesta ordem)

1. **Hero**: nome, uma frase do que faz, links para projetos, CV, GitHub e LinkedIn.
2. **Projetos**: de 3 a 5 cards grandes. Cada card tem nome, uma linha do problema, stack e selo de estado (por exemplo "no ar").
3. **Livros**: grade de 3 a 6 itens. Cada um tem capa, título e resenha curta (2 a 3 linhas).
4. **Cursos**: resumo com os 3 mais relevantes e link "ver todos" para a página de cursos.
5. **Sobre + contato**: texto curto, foto e links diretos (e-mail, LinkedIn, GitHub). Sem formulário.

### 2. Página de projeto (até 5, um layout repetido)

Título e links (ao vivo e GitHub, quando existirem), problema, decisões técnicas, stack, screenshots, resultado ou aprendizado, navegação voltar e próximo projeto. O estado de visibilidade (público, privado, com login) controla quais links e detalhes aparecem, como já definido em `SPEC.md`.

### 3. Página de cursos (uma)

Lista completa: título, instituição, ano, frase "o que levei disso" e link opcional para certificado.

## Regras transversais

- **Idioma**: PT e EN em todas as telas, com o mesmo mapa nos dois. Reservar espaço nos wireframes para o texto em inglês, que tende a ter tamanho diferente.
- **Limite de projetos**: no máximo 5.
- **Responsivo e acessível** desde a v1.

## O que mudou em relação a `SPEC.md`

| Tema | `SPEC.md` | Esta decisão |
|---|---|---|
| Listagem de projetos | Página própria de listagem + página por projeto | Lista fica na home. Sem página de listagem separada |
| Livros | Página própria | Seção na home, sem página própria na v1 |
| Sobre | Página própria | Seção dentro da home |
| Contato | Página própria | Seção dentro da home (só links) |
| Cursos | Página própria | Mantida, com resumo na home |

Quando esta spec for aprovada, `SPEC.md` deve ser atualizado para refletir a tabela acima.

## Decisões em aberto

- **Livros**: resenha curta no card basta, ou algum livro ganha resenha longa em página própria? (`SPEC.md` previa resenha longa opcional; por ora fica só a curta, com expandir como opção.)
- **Projeto de infra da VPS**: conta dentro do limite de 5 cards ou aparece à parte, sem link? (`SPEC.md` o trata como card sem link.)
- **Critério dos 3 cursos na home**: recomendação é "os mais relevantes", não os mais recentes.
- **Capas de livros**: origem das imagens (arquivo próprio ou link) e uso de direitos de imagem.
- **Lista final de projetos**: ainda depende do levantamento de GitHub e VPS.
- **Página "Sobre" separada**: decidido que fica na home; reavaliar só se o texto crescer.

## Wireframes escolhidos

Opções em `wireframes/` (home.html, projeto.html, cursos.html, livros.html).

- **Página de projeto**: P9, com problema, decisão e resultado em três colunas.
- **Página de cursos**: C10, com 3 destaques no topo e lista compacta abaixo.
- **Seção de livros (na home)**: L6, com cards em 2 por linha, capa pequena e resenha curta de 2 a 3 linhas.
- **Home**: H9, com hero fixo e abas Projetos / Livros / Cursos / Sobre trocando o conteúdo no lugar. Projetos é a aba aberta por padrão.
  - Efeito: livros (L6), resumo de cursos e sobre + contato ficam dentro de abas, não numa rolagem única como na seção "Telas". A ordem da rolagem lá descrita passa a ser a ordem das abas.
  - A aba ativa deve ter URL própria (por exemplo âncora) para poder ser linkada e para funcionar sem JavaScript, como sequência de seções, caso a aba falhe.
  - Contato (e-mail, LinkedIn, GitHub) e CV devem ficar fora das abas, visíveis no hero, para não ficarem escondidos.

## Paleta escolhida: Neutro + azul

Opção 1 da primeira rodada (`paletas.html`). Neutros frios com azul como único acento.

| Token | Claro | Escuro |
|---|---|---|
| fundo | `#fafafa` | `#0b0b0f` |
| superfície | `#ffffff` | `#16161d` |
| texto | `#18181b` | `#f4f4f5` |
| texto secundário | `#5b5b66` | `#a1a1aa` |
| borda | `#e4e4e7` | `#2a2a33` |
| acento | `#2563eb` | `#6ea0ff` |
| texto sobre acento | `#ffffff` | `#0b0b0f` |

- Contrastes calculados na rodada: texto e texto secundário passam de 4,5 nos dois temas, e o acento como link também. Reconferir ao implementar.
- Regra: acento único, usado só em ação (botões, links, aba ativa) e status. Sem gradiente nem brilho.
- Tema claro e escuro via `prefers-color-scheme`. Se haverá alternância manual ainda não foi decidido.

## Tipografia escolhida: Schibsted Grotesk + Source Serif 4

Opção 2 de `tipografia.html`.

- **Schibsted Grotesk**: títulos (peso 700, espaçamento `-0.02em`) e texto da interface (pesos 400 e 500).
- **Source Serif 4**: só no texto das resenhas de livros (peso 400, e itálico se necessário).
- **Rótulos e dados** (numeração, selo "no ar", stack): fonte monoespaçada do sistema, sem arquivo extra.
- Duas famílias web no total. Hospedar as fontes no próprio site, com `font-display: swap`, e carregar só os pesos usados.
- Reconferir o suporte a acentos do português e o comprimento do inglês ao implementar.

## Fora de escopo desta spec

Paleta de cores, tipografia, tema claro/escuro, personalidade visual, stack, hospedagem, blog, formulário de contato e painel admin.

## Próximos passos

1. Wireframe em baixa fidelidade dos 3 layouts (Home, Projeto, Cursos), em cinza, já com espaço para PT e EN.
2. Validar hierarquia e versão mobile nos wireframes.
3. Só então definir paleta e tipografia.
4. Atualizar `SPEC.md` com a tabela de mudanças.
