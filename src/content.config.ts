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

// Text that is the same in both languages, or { en: "…", sv: "…" }.
const text = z.union([z.string(), z.object({ en: z.string(), sv: z.string() })]);

const projects = defineCollection({
  loader: glob({ base: './src/content/projects', pattern: '**/[^_]*.md' }),
  schema: z.object({
    name: text,
    description: text,
    tech: text,
    year: text,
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
// theme: "jul" or "rosa-vinter".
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
    // Look of the card and test pages: "jul" (Christmas, the default) or "rosa-vinter" (pink winter wonderland).
    theme: z.enum(['jul', 'rosa-vinter']).default('jul'),
  }),
});

export const collections = { posts, projects, glosor, laxforhor };
