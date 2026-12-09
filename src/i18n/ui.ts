import type { Lang } from '../lib/content';

// EXEMPLO editável: substitua pelos dados reais antes de publicar.
export const site = {
  name: 'Arthur Markowicz Lopes',
  github: 'https://github.com/Arthur-MARKOWICZ',
  linkedin: 'https://www.linkedin.com/in/usuario-exemplo', // TODO: URL real
  email: 'contato@example.com', // TODO: e-mail real
  cv: '/cv/curriculo-arthur-markowicz.pdf',
};

export const ui = {
  pt: {
    htmlLang: 'pt-BR', ogLocale: 'pt_BR',
    tagline: 'Desenvolvedor de software. Construo aplicações web e cuido da infraestrutura onde elas rodam.',
    siteDesc: 'Portfólio de Arthur Markowicz Lopes: projetos, livros e cursos.',
    coursesDesc: 'Cursos e formações de Arthur Markowicz Lopes: destaques e lista completa.',
    skip: 'Pular para o conteúdo', home: 'Início',
    tabs: { projetos: 'Projetos', livros: 'Livros', cursos: 'Cursos', sobre: 'Sobre' },
    tabsLabel: 'Seções da página inicial', navLabel: 'Principal', langLabel: 'Idioma',
    cv: 'Currículo (PDF)', github: 'GitHub', linkedin: 'LinkedIn', email: 'E-mail',
    contact: 'Contato', example: 'Conteúdo de exemplo',
    live: 'Ver ao vivo', repo: 'Repositório', stack: 'Stack',
    problem: 'Problema', decision: 'Decisão', result: 'Resultado', screenshots: 'Screenshots',
    prev: 'Anterior', next: 'Próximo', allProjects: 'Todos os projetos',
    certificate: 'Certificado', takeaway: 'O que levei disso', seeAll: 'Ver todos os cursos',
    coursesTitle: 'Cursos', coursesHighlights: 'Destaques', coursesAll: 'Lista completa',
    booksIntro: 'O que li e o que levei', review: 'Resenha',
    aboutTitle: 'Sobre', about: 'Texto de exemplo: apresente aqui sua trajetória, o que você gosta de construir e como trabalha.',
    noLink: 'Sem link público',
    projTitle: (n: string) => `${n} | ${site.name}`,
  },
  en: {
    htmlLang: 'en', ogLocale: 'en_US',
    tagline: 'Software developer. I build web applications and run the infrastructure they live on.',
    siteDesc: 'Portfolio of Arthur Markowicz Lopes: projects, books and courses.',
    coursesDesc: 'Courses and training by Arthur Markowicz Lopes: highlights and full list.',
    skip: 'Skip to content', home: 'Home',
    tabs: { projetos: 'Projects', livros: 'Books', cursos: 'Courses', sobre: 'About' },
    tabsLabel: 'Home page sections', navLabel: 'Main', langLabel: 'Language',
    cv: 'Résumé (PDF)', github: 'GitHub', linkedin: 'LinkedIn', email: 'Email',
    contact: 'Contact', example: 'Example content',
    live: 'View live', repo: 'Repository', stack: 'Stack',
    problem: 'Problem', decision: 'Decision', result: 'Result', screenshots: 'Screenshots',
    prev: 'Previous', next: 'Next', allProjects: 'All projects',
    certificate: 'Certificate', takeaway: 'What I took from it', seeAll: 'See all courses',
    coursesTitle: 'Courses', coursesHighlights: 'Highlights', coursesAll: 'Full list',
    booksIntro: 'What I read and what I took from it', review: 'Review',
    aboutTitle: 'About', about: 'Example text: introduce your background, what you like to build and how you work.',
    noLink: 'No public link',
    projTitle: (n: string) => `${n} | ${site.name}`,
  },
} satisfies Record<Lang, unknown>;
