# privacy-analytics Specification

## Purpose

Garantir a privacidade dos visitantes: não gravar cookies nem exibir banner de consentimento.

## Requirements

### Requirement: Nenhum cookie gravado
O site SHALL NOT gravar cookies no navegador do visitante.

#### Scenario: Visita completa
- **WHEN** o visitante navega pela home e por uma página de projeto
- **THEN** nenhum cookie SHALL ser gravado

### Requirement: Sem banner de cookies
O site SHALL NOT exibir banner ou aviso de consentimento de cookies.

#### Scenario: Primeira visita
- **WHEN** o visitante abre o site pela primeira vez
- **THEN** nenhum banner de cookies SHALL ser exibido
