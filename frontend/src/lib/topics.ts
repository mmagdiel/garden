/** Content topics and their color. Only AI uses tech; the rest use brand.
    Accent (copper) is reserved for what is featured, not for classifying. */
export const topics = {
  ai:     { es: 'IA',      en: 'AI',     color: 'tech' },
  web:    { es: 'Web',     en: 'Web',    color: 'brand' },
  cloud:  { es: 'Cloud',   en: 'Cloud',  color: 'brand' },
  data:   { es: 'Datos',   en: 'Data',   color: 'brand' },
  design: { es: 'Diseño',  en: 'Design', color: 'brand' },
  math:   { es: 'Matemáticas', en: 'Mathematics', color: 'brand' },
  career: { es: 'Carrera', en: 'Career', color: 'brand' },
} as const;
export type Topic = keyof typeof topics;
export const topicKeys = Object.keys(topics) as [Topic, ...Topic[]];

/** Free-form tags that do not repeat a topic already on screen ("AI" next to the AI badge). */
export const extraTags = (tags: string[], list: Topic[], lang: 'es' | 'en') =>
  tags.filter(tag => !list.some(topic => topics[topic][lang].toLowerCase() === tag.toLowerCase()));
