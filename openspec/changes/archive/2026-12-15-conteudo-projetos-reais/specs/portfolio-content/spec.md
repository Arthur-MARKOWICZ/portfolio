## ADDED Requirements

### Requirement: Coleções de cursos e livros podem estar vazias
O build SHALL ser concluído com sucesso quando não houver nenhum curso ou nenhum livro no conteúdo.

#### Scenario: Build sem cursos e sem livros
- **WHEN** os diretórios de cursos e de livros não têm itens
- **THEN** o build SHALL passar e as páginas SHALL ser geradas

### Requirement: Projetos reais publicados
O conteúdo de projetos SHALL conter apenas projetos reais do Arthur, sem texto de exemplo, e cada projeto de aplicação SHALL ter ao menos um screenshot real.

#### Scenario: Nenhum placeholder nos projetos
- **WHEN** o conteúdo dos projetos é inspecionado
- **THEN** nenhum campo SHALL conter "Exemplo -" nem referenciar a imagem de placeholder

#### Scenario: Projeto com login sem link
- **WHEN** um projeto tem visibilidade `login`
- **THEN** a página SHALL exibir descrição e screenshots e SHALL NOT exibir link do repositório nem do site
