import { glob } from 'astro/loaders';
import { defineCollection, z } from 'astro:content';

const days = defineCollection({
  loader: glob({ pattern: '*.mdx', base: './src/content/days' }),
  schema: z.object({ summary: z.string() }),
});

export const collections = { days };
