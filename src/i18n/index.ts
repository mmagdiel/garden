export const languages = ['es', 'en'] as const;
export type Lang = (typeof languages)[number];

/** Public URL of each section. Register every new section here. */
export const routes = {
  home:  { es: '/',          en: '/en/' },
  learn: { es: '/aprende/',  en: '/en/learn/' },
  blog:  { es: '/blog/',     en: '/en/blog/' },
  notes: { es: '/notas/',    en: '/en/notes/' },
  talks: { es: '/charlas/',  en: '/en/talks/' },
  about: { es: '/sobre-mi/', en: '/en/about/' },
} as const;
export type SectionKey = keyof typeof routes;

/** Where each project page lives. Its index is the home page. */
export const projectsPath: Record<Lang, string> = { es: '/proyectos/', en: '/en/projects/' };

/** Main menu order: Learn, Blog, Notes, Talks, About. Projects are the home page, so the logo leads to them.
    List only sections whose pages exist in both languages; add each one when it is built. */
export const menu: SectionKey[] = [];

const strings = {
  es: {
    home: 'Inicio', learn: 'Aprende', blog: 'Blog', notes: 'Notas', talks: 'Charlas', about: 'Sobre mí', projects: 'Proyectos',
    skip: 'Saltar al contenido', openMenu: 'Abrir menú', closeMenu: 'Cerrar menú', mainNav: 'Principal',
    toggleTheme: 'Cambiar entre tema claro y oscuro', otherLang: 'English', otherLangShort: 'EN',
    copy: 'Copiar', copied: 'Copiado', close: 'Cerrar', all: 'Todos', noResults: 'Nada con este filtro todavía.',
    minutes: 'min de lectura', previous: 'Anterior', next: 'Siguiente', nextProject: 'Siguiente proyecto', filterByTopic: 'Filtrar por tema', breadcrumbs: 'Ruta de navegación',
    pagination: 'Paginación', featured: 'destacado', viewCase: 'Ver el caso', liveDemo: 'Ver en vivo', sourceCode: 'Ver el código',
    tutorial: 'Tutorial', guide: 'Guía', course: 'Curso', video: 'Video',
    note: 'nota', experiment: 'experimento', paper: 'paper',
    email: 'Correo', footerNav: 'Pie de página', closing: 'Hecho con intención. Escrito con curiosidad.',
  },
  en: {
    home: 'Home', learn: 'Learn', blog: 'Blog', notes: 'Notes', talks: 'Talks', about: 'About', projects: 'Projects',
    skip: 'Skip to content', openMenu: 'Open menu', closeMenu: 'Close menu', mainNav: 'Main',
    toggleTheme: 'Switch between light and dark theme', otherLang: 'Español', otherLangShort: 'ES',
    copy: 'Copy', copied: 'Copied', close: 'Close', all: 'All', noResults: 'Nothing under this filter yet.',
    minutes: 'min read', previous: 'Previous', next: 'Next', nextProject: 'Next project', filterByTopic: 'Filter by topic', breadcrumbs: 'Breadcrumb',
    pagination: 'Pagination', featured: 'featured', viewCase: 'See the case study', liveDemo: 'See it live', sourceCode: 'See the code',
    tutorial: 'Tutorial', guide: 'Guide', course: 'Course', video: 'Video',
    note: 'note', experiment: 'experiment', paper: 'paper',
    email: 'Email', footerNav: 'Footer', closing: 'Built with intention. Written with curiosity.',
  },
} as const;

export const t = (lang: Lang) => strings[lang];
export const getLang = (url: URL): Lang => (url.pathname.startsWith('/en/') ? 'en' : 'es');
export const formatDate = (date: Date, lang: Lang) =>
  new Intl.DateTimeFormat(lang === 'es' ? 'es-CO' : 'en-US', { dateStyle: 'long', timeZone: 'UTC' }).format(date);
