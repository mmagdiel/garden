import { getCollection, type CollectionEntry, type CollectionKey } from 'astro:content';
import { projectsPath, routes, type Lang } from '@/i18n';

/** "es/my-post" → "my-post", the last part of an entry URL. */
export const slug = (id: string) => id.split('/').pop()!;

export const entryUrl = (collection: CollectionKey, id: string, lang: Lang) =>
  `${collection === 'projects' ? projectsPath[lang] : routes[collection][lang]}${slug(id)}/`;

/** Entries in one language, newest first (projects: by "order", then year). Drafts only in dev. */
export async function listEntries<C extends CollectionKey>(collection: C, lang: Lang): Promise<CollectionEntry<C>[]> {
  const entries = await getCollection(collection, ({ data }) => data.lang === lang && (import.meta.env.DEV || !data.draft));
  const rank = ({ data }: CollectionEntry<CollectionKey>) =>
    'date' in data ? -data.date.valueOf() : data.order * 10_000 - data.year;
  return entries.sort((a, b) => rank(a) - rank(b));
}

/** URL of the same entry in the other language, or undefined if it is not translated yet. */
export async function translationUrl(collection: CollectionKey, pair: string, lang: Lang) {
  const other: Lang = lang === 'es' ? 'en' : 'es';
  const match = (await listEntries(collection, other)).find(e => e.data.pair === pair);
  return match && entryUrl(collection, match.id, other);
}

const wordsPerMinute = 200;

/** Reading time of an entry, from the words in its title, lead and body. Imports and tags do not count. */
export function readingMinutes({ body = '', data }: CollectionEntry<'blog' | 'notes'>) {
  const text = body.replace(/^import .*$/gm, '').replace(/<\/?[A-Za-z][^>]*>/g, ' ');
  const words = `${data.title} ${data.lead ?? data.summary} ${text}`.split(/\s+/).filter(w => /[\p{L}\p{N}]/u.test(w)).length;
  return Math.max(1, Math.round(words / wordsPerMinute));
}

/** Everything a card needs to show a post or a note. */
export const articleCard = (entry: CollectionEntry<'blog' | 'notes'>, lang: Lang) =>
  ({ ...entry.data, minutes: readingMinutes(entry), href: entryUrl(entry.collection, entry.id, lang) });

/** Posts and notes to read next: those that share a topic first, then the newest. */
export async function relatedArticles(entry: CollectionEntry<'blog' | 'notes'>, lang: Lang, count = 3) {
  const all = [...await listEntries('blog', lang), ...await listEntries('notes', lang)]
    .filter(e => e.id !== entry.id || e.collection !== entry.collection)
    .sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
  const shares = (e: (typeof all)[number]) => e.data.topics.some(topic => entry.data.topics.includes(topic));
  return [...all.filter(shares), ...all.filter(e => !shares(e))].slice(0, count);
}
