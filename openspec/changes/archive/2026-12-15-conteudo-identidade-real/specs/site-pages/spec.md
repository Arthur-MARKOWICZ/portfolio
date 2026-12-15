## ADDED Requirements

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
