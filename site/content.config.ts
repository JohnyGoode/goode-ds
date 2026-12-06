// Typed content: the build fails if a spec's frontmatter breaks this schema.
// The specs live next to their component (components/<id>/), not in the site.
import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const components = defineCollection({
  loader: glob({
    pattern: ['*/*.md', '!*/*-a11y.md'],
    base: './components',
    generateId: ({ data }) => String(data.id),
  }),
  schema: z.object({
    id: z.string().regex(/^[a-z0-9]+(-[a-z0-9]+)*$/),
    name: z.string(),
    version: z.string().regex(/^\d+\.\d+\.\d+$/),
    status: z.enum(['draft', 'in-review', 'stable', 'deprecated']),
    summary: z.string(),
    figma: z.string().nullable(),
    updated: z.coerce.date(),
  }),
});

const a11y = defineCollection({
  loader: glob({
    pattern: '*/*-a11y.md',
    base: './components',
    generateId: ({ data }) => String(data.component),
  }),
  schema: z.object({
    component: z.string(),
    version: z.string().regex(/^\d+\.\d+\.\d+$/),
  }),
});

export const collections = { components, a11y };
