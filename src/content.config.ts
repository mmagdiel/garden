import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { topicKeys } from './lib/topics';

// One file per language: src/content/blog/es/mi-post.mdx and src/content/blog/en/my-post.mdx.
// "pair" is the same string in both versions and links one translation to the other.
// Files starting with "_" are ignored. Drafts show in `npm run dev` and never in a build.
const base = {
  title: z.string().max(80),
  summary: z.string().max(180),
  lang: z.enum(['es', 'en']),
  pair: z.string(),
  topics: z.array(z.enum(topicKeys)).min(1).max(3),
  draft: z.boolean().default(false),
};
/** Shared by blog and notes. Reading time is not here: it is computed from the text (src/lib/content.ts). */
const article = {
  ...base,
  date: z.coerce.date(),
  updated: z.coerce.date().optional(),
  /** Small line above the title. */
  eyebrow: z.string().optional(),
  /** Opening paragraph under the title. Falls back to "summary". */
  lead: z.string().optional(),
  /** One sentence for the sidebar: what the reader takes away. */
  takeaway: z.string().optional(),
  /** Free-form labels shown on cards. "topics" is the closed list used to filter. */
  tags: z.array(z.string()).default([]),
  /** Free-form subjects listed in the sidebar. */
  concepts: z.array(z.string()).default([]),
  /** Short title for the cover, 2 to 6 words. Falls back to "title". */
  coverTitle: z.string().optional(),
};
const from = (folder: string) => glob({ pattern: '**/[^_]*.{md,mdx}', base: `./src/content/${folder}` });

export const collections = {
  /** Case studies. Listed on the home page. */
  projects: defineCollection({
    loader: from('projects'),
    schema: ({ image }) => z.object({
      ...base, year: z.number().int(), role: z.string(), stack: z.array(z.string()).max(8),
      image: image().optional(),
      /** What the image shows. Read aloud on the project page. */
      imageAlt: z.string().optional(),
      url: z.union([z.url(), z.string().regex(/^\/[a-z0-9\/-]*\/$/)]).optional(), repo: z.url().optional(), featured: z.boolean().default(false),
      /** Lower goes first. */
      order: z.number().default(100),
    }),
  }),
  /** Teaching material: tutorials, guides, courses and videos. */
  learn: defineCollection({
    loader: from('learn'),
    schema: z.object({ ...base, date: z.coerce.date(), format: z.enum(['tutorial', 'guide', 'course', 'video']), duration: z.string().optional(), youtube: z.string().optional() }),
  }),
  /** Long, edited articles. */
  blog: defineCollection({
    loader: from('blog'),
    schema: z.object(article),
  }),
  /** Brief: a hack or a snippet, like a GitHub gist. */
  notes: defineCollection({
    loader: from('notes'),
    schema: z.object({ ...article, kind: z.enum(['note', 'snippet', 'experiment', 'paper']).default('note') }),
  }),
  /** Talks given at events. */
  talks: defineCollection({
    loader: from('talks'),
    schema: z.object({ ...base, date: z.coerce.date(), event: z.string(), city: z.string().optional(), slides: z.url().optional(), youtube: z.string().optional() }),
  }),
};
