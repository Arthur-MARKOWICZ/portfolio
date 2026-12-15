import type { Lang } from '../lib/content';

// EXEMPLO editável: substitua pelos dados reais antes de publicar.
export const site = {
  name: 'Arthur Markowicz Lopes',
  github: 'https://github.com/Arthur-MARKOWICZ',
  linkedin: 'https://www.linkedin.com/in/arthur-markowicz-lopes/',
  email: 'arthurlopes25072005@gmail.com',
  cv: '/cv/curriculo-arthur-markowicz.pdf',
  photo: '/img/arthur.png',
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
    aboutTitle: 'Sobre', aboutAlt: 'Foto de Arthur Markowicz Lopes', about: 'Sou estudante de Engenharia de Software na PUC-PR e desenvolvedor full-stack com raiz no back-end. Na Furk.Tech, mantenho e evoluo o sistema principal da empresa. Fora do trabalho, construo e publico meus próprios projetos: APIs em Java e Spring Boot, interfaces em React e serviços em Go, com Docker, PostgreSQL e deploy em uma VPS que eu mesmo administro. Levo segurança a sério, como no login com MFA por TOTP que implementei no meu controle de gastos. Busco uma vaga júnior para aprender com um time e contribuir em produtos reais.',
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
    aboutTitle: 'About', aboutAlt: 'Photo of Arthur Markowicz Lopes', about: 'I am a Software Engineering student at PUC-PR and a full-stack developer with a back-end core. At Furk.Tech, I maintain and evolve the company\'s main system. Outside work, I build and ship my own projects: APIs in Java and Spring Boot, React interfaces and services in Go, with Docker, PostgreSQL and deploys to a VPS I run myself. I take security seriously, like the TOTP-based MFA login I built for my expense tracker. I am looking for a junior role to learn from a team and contribute to real products.',
    noLink: 'No public link',
    projTitle: (n: string) => `${n} | ${site.name}`,
  },
} satisfies Record<Lang, unknown>;
