# seo-sharing Specification

## Purpose

Garantir que cada página seja indexada corretamente nos dois idiomas e tenha preview profissional quando o link é compartilhado.

## Requirements

### Requirement: Metadados por página
Cada página SHALL ter título e descrição próprios no idioma da página, e a imagem de preview padrão do site (uma única imagem Open Graph na v1).

#### Scenario: Página de projeto
- **WHEN** uma página de projeto é gerada
- **THEN** ela SHALL conter título, descrição próprios e a imagem Open Graph padrão do site

### Requirement: Alternativas de idioma
Cada página SHALL declarar o idioma e as versões alternativas em PT e EN para os buscadores.

#### Scenario: Página em português
- **WHEN** `/pt/` é gerada
- **THEN** ela SHALL referenciar `/en/` como alternativa de idioma

### Requirement: Sitemap
O site SHALL publicar um sitemap com todas as páginas dos dois idiomas.

#### Scenario: Sitemap publicado
- **WHEN** o site é gerado
- **THEN** o sitemap SHALL listar as páginas em PT e EN
