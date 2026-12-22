/** Site data. An empty link or email is not rendered. Never make up a URL: ask for it. */
export const site = {
  name: 'mmagdiel',
  author: 'Magdiel Márquez Hernández',
  description: {
    es: 'Forward Deployed Engineer y matemático. Desarrollo, IA y proyectos llevados a producción.',
    en: 'Forward Deployed Engineer and mathematician. Software, AI and projects shipped to production.',
  },
  /** Closes every article and note. */
  bio: {
    es: 'Forward Deployed Engineer que explora las conexiones entre las matemáticas, los sistemas inteligentes y el oficio de construir.',
    en: 'Forward Deployed Engineer exploring the connections between mathematics, intelligent systems, and the craft of building.',
  },
  /** Public contact email, shown in the footer. */
  email: 'magdielmarquezhernandez@gmail.com',
  /** Key = Tabler icon "brand-{key}"; the label comes from the key. */
  social: {
    github: 'https://github.com/mmagdiel',
    linkedin: 'https://www.linkedin.com/in/mmagdiel/',
    youtube: '',
  } as Record<string, string>,
};
