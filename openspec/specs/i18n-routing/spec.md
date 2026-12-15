# i18n-routing Specification

## Purpose

Define como o site oferece português e inglês: URLs por idioma, troca de idioma sem perder a página e fallback para conteúdo sem tradução.

## Requirements

### Requirement: Rotas prefixadas por idioma
O site SHALL servir todas as páginas em `/pt/` e `/en/`, com o mesmo mapa de páginas nos dois idiomas.

#### Scenario: Página existe nos dois idiomas
- **WHEN** uma página existe em `/pt/<caminho>`
- **THEN** ela SHALL existir também em `/en/<caminho>`

### Requirement: Seletor de idioma preserva a página
O cabeçalho SHALL exibir um seletor de idioma visível que leva à mesma página no outro idioma.

#### Scenario: Troca em página de projeto
- **WHEN** o visitante está em `/pt/projetos/<slug>` e aciona o seletor para EN
- **THEN** ele SHALL chegar à versão em inglês do mesmo projeto

### Requirement: Fallback para o idioma padrão
Um item sem tradução SHALL ser exibido no idioma padrão (PT) em vez de gerar erro ou página vazia.

#### Scenario: Livro sem versão em inglês
- **WHEN** um livro tem texto só em PT e o visitante está em `/en/`
- **THEN** o livro SHALL aparecer com o texto em PT e o build SHALL NOT falhar
