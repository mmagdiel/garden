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
  /** Not in the menu: every invitation to talk leads here. */
  contact: { es: '/contacto/', en: '/en/contact/' },
} as const;
export type SectionKey = keyof typeof routes;

/** Where each project page lives. Its index is the home page. */
export const projectsPath: Record<Lang, string> = { es: '/proyectos/', en: '/en/projects/' };

/** Page not found. Hosts serve the Spanish one for any missing URL; it sends /en/ visitors to the English one. */
export const notFoundPath: Record<Lang, string> = { es: '/404/', en: '/en/404/' };

/** Linked from the footer: it shows visitors how the site is built. Not in the menu. */
export const styleguidePath: Record<Lang, string> = { es: '/guia-de-estilos/', en: '/en/styleguide/' };

/** Main menu order: Learn, Blog, Notes, Talks, About. Projects are the home page, so the logo leads to them.
    It lists every section, including the ones still to be built. */
export const menu: SectionKey[] = ['learn', 'blog', 'notes', 'talks', 'about'];

const strings = {
  es: {
    home: 'Inicio', learn: 'Aprende', blog: 'Blog', notes: 'Notas', talks: 'Charlas', about: 'Sobre mí', projects: 'Proyectos', styleguide: 'Guía de diseño',
    skip: 'Saltar al contenido', openMenu: 'Abrir menú', closeMenu: 'Cerrar menú', mainNav: 'Principal',
    toggleTheme: 'Cambiar entre tema claro y oscuro', otherLang: 'English', otherLangShort: 'EN',
    copy: 'Copiar', copied: 'Copiado', close: 'Cerrar', all: 'Todos', noResults: 'Nada con este filtro todavía.',
    minutes: 'min de lectura', previous: 'Anterior', next: 'Siguiente', nextProject: 'Siguiente proyecto', filterByTopic: 'Filtrar por tema', breadcrumbs: 'Ruta de navegación',
    pagination: 'Paginación', featured: 'destacado', viewCase: 'Ver el caso', liveDemo: 'Ver en vivo', sourceCode: 'Ver el código',
    tutorial: 'Tutorial', guide: 'Guía', course: 'Curso', video: 'Video',
    note: 'nota', snippet: 'snippet', experiment: 'experimento', paper: 'paper',
    newestFirst: 'Más recientes primero', oldestFirst: 'Más antiguos primero', showing: 'Mostrando {n} de {total}', readArticle: 'Leer el artículo',
    updated: 'Actualizado', writtenBy: 'Escrito por', footnote: 'Nota al pie', backToText: 'Volver al texto', share: 'Compartir', copyLink: 'Copiar enlace', linkCopied: 'Enlace copiado', linkNotCopied: 'No se pudo copiar. Copia la dirección desde el navegador.',
    whatsapp: 'WhatsApp', contact: 'Contacto', email: 'Correo', footerNav: 'Pie de página', closing: 'Hecho con intención. Escrito con curiosidad.',
  },
  en: {
    home: 'Home', learn: 'Learn', blog: 'Blog', notes: 'Notes', talks: 'Talks', about: 'About', projects: 'Projects', styleguide: 'Style guide',
    skip: 'Skip to content', openMenu: 'Open menu', closeMenu: 'Close menu', mainNav: 'Main',
    toggleTheme: 'Switch between light and dark theme', otherLang: 'Español', otherLangShort: 'ES',
    copy: 'Copy', copied: 'Copied', close: 'Close', all: 'All', noResults: 'Nothing under this filter yet.',
    minutes: 'min read', previous: 'Previous', next: 'Next', nextProject: 'Next project', filterByTopic: 'Filter by topic', breadcrumbs: 'Breadcrumb',
    pagination: 'Pagination', featured: 'featured', viewCase: 'See the case study', liveDemo: 'See it live', sourceCode: 'See the code',
    tutorial: 'Tutorial', guide: 'Guide', course: 'Course', video: 'Video',
    note: 'note', snippet: 'snippet', experiment: 'experiment', paper: 'paper',
    newestFirst: 'Newest first', oldestFirst: 'Oldest first', showing: 'Showing {n} of {total}', readArticle: 'Read the article',
    updated: 'Updated', writtenBy: 'Written by', footnote: 'Footnote', backToText: 'Back to the text', share: 'Share', copyLink: 'Copy link', linkCopied: 'Link copied', linkNotCopied: 'Could not copy. Copy the address from your browser.',
    whatsapp: 'WhatsApp', contact: 'Contact', email: 'Email', footerNav: 'Footer', closing: 'Built with intention. Written with curiosity.',
  },
} as const;

export const t = (lang: Lang) => strings[lang];
export const getLang = (url: URL): Lang => (url.pathname.startsWith('/en/') ? 'en' : 'es');
export const formatDate = (date: Date, lang: Lang) =>
  new Intl.DateTimeFormat(lang === 'es' ? 'es-CO' : 'en-US', { dateStyle: 'long', timeZone: 'UTC' }).format(date);
