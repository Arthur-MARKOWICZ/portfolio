# site-deployment Specification

## Purpose
Define como o portfólio é publicado e mantido no ar: servido com HTTPS na VPS e atualizado automaticamente a partir da `main`, apenas quando build e testes passam.

## Requirements

### Requirement: Site servido em HTTPS
O site SHALL ser servido em `https://portfolio.arthurmlopes.systems` com certificado TLS válido, e requisições HTTP SHALL ser redirecionadas para HTTPS.

#### Scenario: Acesso por HTTP
- **WHEN** um visitante abre `http://portfolio.arthurmlopes.systems/pt/`
- **THEN** ele SHALL ser redirecionado permanentemente para `https://portfolio.arthurmlopes.systems/pt/`

### Requirement: Servidor não grava cookies
O servidor web SHALL NOT definir cookies em nenhuma resposta, preservando o requisito de privacidade do site.

#### Scenario: Resposta de página
- **WHEN** qualquer página é requisitada
- **THEN** a resposta SHALL NOT conter o cabeçalho `Set-Cookie`

### Requirement: Publicação automática a partir da main
Um push na branch `main` SHALL acionar build, verificação de tipos e testes, e publicar `dist/` na VPS somente se todas as etapas passarem.

#### Scenario: Testes verdes
- **WHEN** um commit é integrado na `main` e build e testes passam
- **THEN** o conteúdo de `dist/` SHALL ser enviado à VPS e passar a ser servido

#### Scenario: Teste falhando
- **WHEN** um commit é integrado na `main` e algum teste falha
- **THEN** nada SHALL ser enviado à VPS e o site publicado SHALL permanecer inalterado

### Requirement: Publicação não deixa arquivos órfãos
A publicação SHALL deixar na VPS exatamente o conteúdo de `dist/`, removendo arquivos que não existem mais no build.

#### Scenario: Página removida
- **WHEN** uma página deixa de existir no build e a publicação roda
- **THEN** o arquivo correspondente SHALL deixar de existir na VPS

### Requirement: Credenciais fora do repositório
Chaves e dados de acesso à VPS SHALL ser guardados como segredos do GitHub e SHALL NOT ser versionados.

#### Scenario: Inspeção do repositório
- **WHEN** o repositório e a configuração versionada do Nginx são inspecionados
- **THEN** nenhuma chave privada ou senha SHALL estar presente
