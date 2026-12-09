# portfolio-content Specification

## Purpose

Definir o conteúdo do portfólio (projetos, cursos, livros) como dados editáveis, separados do layout, e como a visibilidade de cada projeto controla o que é exibido.

## Requirements

### Requirement: Conteúdo separado do layout
Cada projeto, curso e livro SHALL ser um item de conteúdo próprio no repositório, editável sem alterar o layout.

#### Scenario: Adicionar um curso
- **WHEN** um novo item de curso válido é adicionado ao conteúdo
- **THEN** o curso SHALL aparecer na página de cursos sem mudança em componentes

### Requirement: Validação do conteúdo no build
O build SHALL falhar quando um item tiver campo obrigatório ausente ou inválido.

#### Scenario: Projeto sem estado de visibilidade
- **WHEN** um projeto não declara visibilidade
- **THEN** o build SHALL falhar indicando o item e o campo

### Requirement: Limite de cinco projetos
O site SHALL aceitar no máximo 5 projetos.

#### Scenario: Sexto projeto
- **WHEN** existem 6 projetos no conteúdo
- **THEN** o build SHALL falhar com mensagem sobre o limite

### Requirement: Visibilidade controla links e detalhes
Cada projeto SHALL ter visibilidade pública, privada ou com login, e a página SHALL exibir apenas os links e detalhes compatíveis.

#### Scenario: Projeto público
- **WHEN** a visibilidade é pública e há URL ao vivo e repositório
- **THEN** a página SHALL exibir os dois links

#### Scenario: Projeto privado ou com login
- **WHEN** a visibilidade é privada ou com login
- **THEN** a página SHALL exibir descrição e screenshots e SHALL NOT exibir link morto

### Requirement: Projeto de infraestrutura sem link
O projeto de infraestrutura da VPS SHALL aparecer como card sem link, com uma frase e tecnologias gerais, sem endereço, porta ou configuração.

#### Scenario: Card de infra
- **WHEN** a home é exibida
- **THEN** o card de infra SHALL NOT conter link nem dados de configuração

### Requirement: Campos de cursos e livros
Cursos SHALL ter título, instituição, ano e frase "o que levei disso", com link de certificado opcional. Livros SHALL ter capa, título, autor e frase "o que levei disso", com resenha longa opcional.

#### Scenario: Curso sem certificado
- **WHEN** um curso não tem link de certificado
- **THEN** a página SHALL omitir o link
