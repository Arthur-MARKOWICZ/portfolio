## ADDED Requirements

### Requirement: Estado vazio nas seções sem conteúdo
Quando a aba Livros, a aba Cursos ou a página de cursos não tiver itens, a página SHALL exibir uma mensagem curta em vez de seção em branco.

#### Scenario: Aba Livros vazia
- **WHEN** não há livros e o visitante abre a aba Livros
- **THEN** ela SHALL exibir uma mensagem de que o conteúdo chega em breve, no idioma da página

#### Scenario: Página de cursos vazia
- **WHEN** não há cursos e o visitante abre a página de cursos
- **THEN** ela SHALL exibir a mensagem de estado vazio e SHALL NOT exibir listas vazias nem o link "ver todos" na aba Cursos
