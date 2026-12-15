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

### Requirement: Raiz redireciona pelo idioma preferido
Ao acessar `/`, o visitante SHALL ser redirecionado para `/en/` se o `Accept-Language` preferir inglês, e para `/pt/` nos demais casos, incluindo cabeçalho ausente.

#### Scenario: Navegador em inglês
- **WHEN** o visitante acessa `/` com `Accept-Language: en-US,en;q=0.9`
- **THEN** ele SHALL ser redirecionado para `/en/`

#### Scenario: Navegador em português
- **WHEN** o visitante acessa `/` com `Accept-Language: pt-BR,pt;q=0.9`
- **THEN** ele SHALL ser redirecionado para `/pt/`

#### Scenario: Idioma não suportado ou ausente
- **WHEN** o visitante acessa `/` com `Accept-Language: fr` ou sem o cabeçalho
- **THEN** ele SHALL ser redirecionado para `/pt/`

### Requirement: Redirect da raiz não afeta URLs com idioma
O redirect por `Accept-Language` SHALL se aplicar somente à raiz `/`; URLs que já têm prefixo de idioma SHALL ser servidas no idioma da URL.

#### Scenario: Link direto em português com navegador em inglês
- **WHEN** o visitante acessa `/pt/cursos/` com `Accept-Language: en`
- **THEN** a página SHALL ser servida em português, sem redirect
