import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';
import { glob } from 'astro/loaders';
import { docsLoader } from '@astrojs/starlight/loaders';
import { docsSchema } from '@astrojs/starlight/schema';

export const collections = {
  docs: defineCollection({ loader: docsLoader(), schema: docsSchema() }),
  sections: defineCollection({
    loader: glob({ base: './src/content/sections', pattern: '*.md' }),
    schema: z.object({
      title: z.string(),
      order: z.number(),
      image: z.string(),
      link: z.string().optional(),
      linkText: z.string().optional(),
    }),
  }),
  projects: defineCollection({
    loader: glob({ base: './src/content/projects', pattern: '*.md' }),
    schema: z.object({
      title: z.string(),
      repo: z.string(),
      group: z.enum(['Language and compilation', 'Application building blocks', 'Data']),
      order: z.number(),
    }),
  }),
};
