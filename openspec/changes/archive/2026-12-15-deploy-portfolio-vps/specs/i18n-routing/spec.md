# Spec Delta

## ADDED Requirements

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
