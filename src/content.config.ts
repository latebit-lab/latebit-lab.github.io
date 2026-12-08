import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Devlog: kazdy plik .md w src/content/log to jeden wpis.
const log = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/log' }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    summary: z.string(),
    project: z.enum(['latebit.lab', 'SkateSense', 'IMPO', 'IMPO Tracker']),
    image: z.string().optional(),
    youtube: z.string().optional(), // ID filmu, np. dQw4w9WgXcQ
    draft: z.boolean().default(false),
  }),
});

export const collections = { log };
