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

// 日記集合：與文章完全分開，只有 /diary/ 看得到
const diary = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/diary' }),
  schema: z.object({
    date: z.coerce.date(),
    title: z.string().default(''),
    mood: z.string().default(''),
    draft: z.boolean().default(false),
  }),
});

export const collections = { posts, diary };
