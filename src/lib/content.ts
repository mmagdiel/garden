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
