import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

// 文章集合：把 src/content/posts 下所有 .md 檔讀進來
const posts = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/posts' }),
  schema: z.object({
    title: z.string(),
    description: z.string().default(''),
    pubDate: z.coerce.date(),
    tags: z.array(z.string()).default([]),
    draft: z.boolean().default(false),
  }),
});

export const collections = { posts };
