import type { Lang } from '@/i18n';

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
  /** WhatsApp number with country code, digits only. It is public once written here: use a business number, never the personal one. */
  whatsapp: '',
  /** Key = Tabler icon "brand-{key}"; the label comes from the key. */
  social: {
    github: 'https://github.com/mmagdiel',
    linkedin: 'https://www.linkedin.com/in/mmagdiel/',
    youtube: '',
  } as Record<string, string>,
};

/** Link that opens a chat with a first message. Without a number: empty in a build, a demo link in development. */
export function whatsappUrl(lang: Lang) {
  if (!site.whatsapp && !import.meta.env.DEV) return '';
  const text = { es: 'Hola, Magdiel. Quiero contarte sobre un proyecto.', en: 'Hi, Magdiel. I want to tell you about a project.' }[lang];
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;
}
