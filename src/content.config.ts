import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const blog = defineCollection({
  loader: glob({
    pattern: '**/*.{md,mdx}',
    base: './content/blog',
    generateId: ({ entry }) => {
      // Turn "2026-12-29-welcome/index.md" -> "2026-12-29-welcome"
      // Turn "2026-12-29-my-note.md" -> "2026-12-29-my-note"
      return entry
        .replace(/\/index\.(md|mdx)$/i, '')
        .replace(/\.(md|mdx)$/i, '');
    },
  }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      date: z.coerce.date(),
      updated: z.coerce.date().optional(),
      lang: z.enum(['zh', 'en']).default('zh'),
      tags: z.array(z.string()).default([]),
      summary: z.string().optional(),
      cover: image().optional(),
      draft: z.boolean().default(false),
      // 可选：如果同一篇文章有另一语言版本，填写另一篇的 slug
      translationSlug: z.string().optional(),
    }),
});

export const collections = { blog };
