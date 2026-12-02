import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const projects = defineCollection({
    loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
    schema: z.object({
        title: z.string(),
        description: z.string(),
        date: z.coerce.date(),
        category: z.enum(['web', 'statistics']),
        tags: z.array(z.string()).default([]),
        link: z.string().url().optional(),
        repo: z.string().url().optional(),
        featured: z.boolean().default(false),
        image: z.string().optional(),
    }),
});

export const collections = { projects };