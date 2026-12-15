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

### Requirement: Contatos reais no hero
Os links de e-mail e LinkedIn do hero SHALL apontar para os contatos reais do Arthur, sem valores de exemplo.

#### Scenario: Link de e-mail
- **WHEN** o visitante inspeciona o link de e-mail do hero
- **THEN** ele SHALL ser `mailto:arthurlopes25072005@gmail.com`

#### Scenario: Link do LinkedIn
- **WHEN** o visitante aciona o link do LinkedIn
- **THEN** ele SHALL ir para `https://www.linkedin.com/in/arthur-markowicz-lopes/`

### Requirement: Seção Sobre com foto e texto bilíngue
A aba Sobre SHALL exibir a foto do Arthur com texto alternativo e o texto de apresentação, ambos em PT e EN, servidos pelo próprio site.

#### Scenario: Sobre em português
- **WHEN** o visitante abre a aba Sobre em `/pt/`
- **THEN** a foto SHALL ser exibida com texto alternativo em PT e o texto SHALL estar em PT

#### Scenario: Sobre em inglês
- **WHEN** o visitante abre a aba Sobre em `/en/`
- **THEN** a foto SHALL ter texto alternativo em EN e o texto SHALL estar em EN

#### Scenario: Foto sem dependência externa
- **WHEN** a página Sobre é carregada
- **THEN** a imagem SHALL vir do domínio do próprio site, sem requisição a hosts de terceiros

### Requirement: Currículo atualizado sem dados privados
O PDF servido em `/cv/` SHALL refletir o currículo vigente aprovado pelo Arthur e SHALL NOT conter telefone nem endereço residencial.

#### Scenario: Conteúdo do PDF publicado
- **WHEN** o texto do PDF publicado é extraído
- **THEN** ele SHALL NOT conter o telefone nem o bairro/endereço, e SHALL conter o e-mail e os links de LinkedIn e GitHub

### Requirement: Estado vazio nas seções sem conteúdo
Quando a aba Livros, a aba Cursos ou a página de cursos não tiver itens, a página SHALL exibir uma mensagem curta em vez de seção em branco.

#### Scenario: Aba Livros vazia
- **WHEN** não há livros e o visitante abre a aba Livros
- **THEN** ela SHALL exibir uma mensagem de que o conteúdo chega em breve, no idioma da página

#### Scenario: Página de cursos vazia
- **WHEN** não há cursos e o visitante abre a página de cursos
- **THEN** ela SHALL exibir a mensagem de estado vazio e SHALL NOT exibir listas vazias nem o link "ver todos" na aba Cursos
