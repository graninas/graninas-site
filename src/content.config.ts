import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

/**
 * Художественные произведения (рассказы, стихи, циклы, эссе).
 * URL замораживается в `permalink` — его нельзя менять при редактировании текстов.
 */
const works = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/works' }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    slug: z.string(),
    permalink: z.string(),
    kind: z.enum(['prose', 'poem', 'cycle', 'essay']),
    cycle: z.string().optional(),
    genres: z.array(z.string()).default([]),
    lang: z.enum(['ru', 'en']).default('ru'),
    section: z.string().optional(),
    order: z.number().optional(),
    draft: z.boolean().default(false),
    wpId: z.number().optional(),
  }),
});

export const collections = { works };
