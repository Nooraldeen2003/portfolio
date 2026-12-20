import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    order: z.number().int(),
    draft: z.boolean().default(true),
    role: z.string(),
    category: z.string(),
    year: z.string(),
    stack: z.array(z.string()),
    architecture: z.array(z.object({ title: z.string(), detail: z.string() })),
    links: z.array(z.object({ label: z.string(), href: z.url() })),
  }),
});
export const collections = { projects };
