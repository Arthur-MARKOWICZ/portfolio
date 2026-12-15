# Design

## Context

Hoje `site` e `ui` em `src/i18n/ui.ts` guardam e-mail, LinkedIn e o texto Sobre (string única por idioma). A aba Sobre em `src/pages/[lang]/index.astro` renderiza só `<p>{t.about}</p>`. O PDF atual em `public/cv/` é placeholder. O PDF que o Arthur anexou contém telefone e bairro, o que o spec `site-pages` proíbe. Ver proposal.md.

## Goals / Non-Goals

**Goals:**
- Trocar os dados de identidade sem criar novas estruturas além do necessário para a foto.
- Entregar um currículo atualizado, revisado pelo Arthur antes de ser publicado.

**Non-Goals:**
- Projetos, cursos e livros (change `conteudo-projetos-reais`).
- Alternância de tema, ou qualquer outra pendência da issue 05.

## Decisions

- **Foto como arquivo local** em `public/img/` (baixada do avatar do GitHub), em vez de hotlink: o site não depende do GitHub e o teste de privacidade não vê requisição a terceiros. Avatar `u/164639904` é o do repo, escolha do Arthur. O arquivo é baixado uma vez, otimizado (WebP/JPEG, ~512px).
- **Foto no `ui.ts`** como `site.photo` (src) e `alt` por idioma, ao lado do texto `about`; sem nova coleção de conteúdo. Alternativa descartada: coleção `about` em YAML, excesso para uma única seção.
- **Currículo em duas etapas**: Claude gera o rascunho (fora de `public/`, na pasta de trabalho da change), o Arthur aprova, só então substitui o PDF publicado. O rascunho parte do PDF anexado, remove telefone e bairro, corrige o link do FinCerto, tira o IP cru, e acrescenta tecnologias e projetos vistos no GitHub/LinkedIn. Só um ou dois projetos novos entram, escolhidos por Claude e aprovados pelo Arthur.
- **LinkedIn exige login**: o Arthur entra no navegador embutido e Claude lê o perfil; nenhuma senha é digitada por Claude. Se não for possível, o Arthur cola o texto.
- **`og.png`** 1200x630 gerado de HTML/SVG com nome e frase; sem ferramenta nova.

## Risks / Trade-offs

- [Currículo com dado privado publicado] → verificação automatizada extrai o texto do PDF e falha se achar o telefone ou o bairro.
- [Texto do currículo inventar fato] → todo item novo vem do LinkedIn/GitHub e passa pela aprovação do Arthur.
- [Avatar de baixa qualidade na foto do Sobre] → Arthur pode trocar o arquivo depois; o código só aponta para o caminho.
