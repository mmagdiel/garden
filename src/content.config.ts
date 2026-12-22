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
const from = (folder: string) => glob({ pattern: '**/[^_]*.{md,mdx}', base: `./src/content/${folder}` });

export const collections = {
  /** Case studies. Listed on the home page. */
  projects: defineCollection({
    loader: from('projects'),
    schema: ({ image }) => z.object({
      ...base, year: z.number().int(), role: z.string(), stack: z.array(z.string()).max(8),
      image: image().optional(), url: z.url().optional(), repo: z.url().optional(), featured: z.boolean().default(false),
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
    schema: z.object({ ...base, date: z.coerce.date(), updated: z.coerce.date().optional(), minutes: z.number().int().positive() }),
  }),
  /** Short and unpolished: something learned, an experiment, a paper being read. */
  notes: defineCollection({
    loader: from('notes'),
    schema: z.object({ ...base, date: z.coerce.date(), kind: z.enum(['note', 'experiment', 'paper']).default('note') }),
  }),
  /** Talks given at events. */
  talks: defineCollection({
    loader: from('talks'),
    schema: z.object({ ...base, date: z.coerce.date(), event: z.string(), city: z.string().optional(), slides: z.url().optional(), youtube: z.string().optional() }),
  }),
};
