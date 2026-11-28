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

export const collections = { posts, projects };
