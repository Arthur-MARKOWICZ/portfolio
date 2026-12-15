# site-pages Specification

## Purpose

Definir as telas do site (home em abas, página de projeto, página de cursos) e os requisitos de uso em qualquer dispositivo, com navegação acessível.

## Requirements

### Requirement: Home com hero fixo e abas
A home SHALL exibir um hero com nome, frase, e links para currículo PDF, GitHub, LinkedIn e e-mail, e abas Projetos, Livros, Cursos e Sobre, com Projetos aberta por padrão.

#### Scenario: Abertura da home
- **WHEN** o visitante abre a home
- **THEN** o hero e os links de contato SHALL estar visíveis e a aba Projetos SHALL estar ativa

### Requirement: Abas funcionam sem JavaScript
Cada aba SHALL ter âncora própria e o conteúdo SHALL ser acessível como sequência de seções quando o JavaScript estiver desativado.

#### Scenario: Link direto para uma aba
- **WHEN** o visitante abre a home com a âncora de Livros
- **THEN** a seção de Livros SHALL ser exibida

### Requirement: Página de projeto
Cada projeto SHALL ter página própria com título, links permitidos, problema, decisão e resultado, stack, screenshots e navegação para o projeto anterior e o próximo.

#### Scenario: Navegar ao próximo projeto
- **WHEN** o visitante aciona "próximo" na página de um projeto
- **THEN** ele SHALL chegar à página do projeto seguinte

### Requirement: Página de cursos
O site SHALL ter uma página de cursos com 3 destaques e a lista completa compacta, e a home SHALL resumir os 3 mais relevantes com link "ver todos".

#### Scenario: Ver todos os cursos
- **WHEN** o visitante aciona "ver todos" na aba Cursos
- **THEN** ele SHALL chegar à página de cursos

### Requirement: Currículo em PDF sem dados privados
O site SHALL oferecer o currículo em PDF para download, sem telefone nem endereço.

#### Scenario: Download do currículo
- **WHEN** o visitante aciona o link de currículo
- **THEN** o PDF SHALL ser baixado

### Requirement: Responsivo e acessível
Todas as páginas SHALL ser utilizáveis em tela pequena, navegáveis por teclado, e ter texto alternativo em imagens.

#### Scenario: Navegação por teclado
- **WHEN** o visitante usa apenas o teclado na home
- **THEN** todas as abas e links SHALL ser alcançáveis com foco visível

#### Scenario: Imagem sem texto alternativo
- **WHEN** uma imagem de conteúdo não tem texto alternativo
- **THEN** a verificação de acessibilidade SHALL falhar
