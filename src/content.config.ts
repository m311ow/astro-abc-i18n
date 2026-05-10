import { defineCollection, z } from 'astro:content';
import { createMultilingualLoader } from '@otrodigital/astro-i18n-next';
import { file, glob } from 'astro/loaders';

const references = defineCollection({
  loader: createMultilingualLoader({ contentDir: 'src/content/references' }),
  schema: z.object({
    name: z.object({ en: z.string(), es: z.string().optional() }),
    slugs: z.object({ en: z.string(), es: z.string().optional() }),
    image: z.string(),
    description: z.object({ en: z.string(), es: z.string().optional() }),
    published: z.coerce.date(),
    bodyHtml: z.record(z.string()).optional()
  })
});

const cards = defineCollection({
  loader: file('src/content/cards/emojis.json'),
  schema: z.object({
    id: z.number(),
    english: z.string(),
    spanish: z.string(),
    emoji: z.string().optional(),
    partOfSpeech: z.string().optional(),
    exampleEs: z.string().optional(),
    exampleEn: z.string().optional(),
    tags: z.array(z.string()).optional(),
    deck: z.string().optional()
  })
});

export const collections = { references, cards };
