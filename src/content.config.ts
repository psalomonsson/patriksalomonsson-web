import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Files starting with "_" are ignored, so they can be used as templates or drafts.
const posts = defineCollection({
  loader: glob({ base: './src/content/posts', pattern: '**/[^_]*.md' }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    description: z.string(),
    draft: z.boolean().default(false),
  }),
});

const projects = defineCollection({
  loader: glob({ base: './src/content/projects', pattern: '**/[^_]*.md' }),
  schema: z.object({
    name: z.string(),
    description: z.string(),
    tech: z.string(),
    year: z.string(),
    link: z.string().optional(),
    // Lower numbers are listed first.
    order: z.number(),
  }),
});

// Melvin's vocabulary lists, shown on the hidden /melvin pages.
// Each word is [question, answer]; use "/" for alternatives that all count as right, e.g. "stänka/strö".
const glosor = defineCollection({
  loader: glob({ base: './src/content/glosor', pattern: '**/[^_]*.json' }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    from: z.string(),
    to: z.string(),
    words: z.array(z.tuple([z.string(), z.string()])).min(1),
  }),
});

// Homework quiz sets ("läxförhör"), shown on /laxforhor.
// cards: [section, question, answer]; quiz: [section, question, right answer, [three wrong answers]].
const laxforhor = defineCollection({
  loader: glob({ base: './src/content/laxforhor', pattern: '**/[^_]*.json' }),
  schema: z.object({
    title: z.string(),
    subject: z.string(),
    date: z.coerce.date(),
    description: z.string(),
    sections: z.record(z.string(), z.string()),
    cards: z.array(z.tuple([z.string(), z.string(), z.string()])).min(1),
    quiz: z.array(z.tuple([z.string(), z.string(), z.string(), z.array(z.string()).min(1)])).default([]),
  }),
});

export const collections = { posts, projects, glosor, laxforhor };
