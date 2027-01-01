import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// One MDX file per stop. The id is the file name and must match an id in docs/curriculum.md.
const stops = defineCollection({
  loader: glob({ base: './src/content/stops', pattern: '*.mdx' }),
  schema: z.object({
    description: z.string().max(160),
    answer: z.string(),
    // One or two sentences that open with a question: the lesson top shows it at Overview instead of `answer`.
    hook: z.string().optional(),
    myth: z.object({ claim: z.string(), truth: z.string() }),
  }),
});

const posts = defineCollection({
  loader: glob({ base: './src/content/posts', pattern: '**/*.{md,mdx}' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.coerce.date(),
    author: z.string(),
  }),
});

// One Markdown file per word page. The id is the file name, not the slug, so two files with one slug both load and src/lib/words.ts rejects them.
const words = defineCollection({
  loader: glob({ base: './src/content/words', pattern: '*.md', generateId: ({ entry }) => entry }),
  schema: z.object({
    slug: z.string().regex(/^[a-z0-9]+(-[a-z0-9]+)*$/),
    title: z.string().min(1),
    definition: z.string().min(1).max(160),
    lessons: z.array(z.string()).min(1),
    sources: z.array(z.object({ key: z.string(), part: z.string().min(1), link: z.url() })).min(1).max(3),
  }),
});

export const collections = { stops, posts, words };
