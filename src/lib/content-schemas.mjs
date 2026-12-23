import { z } from 'astro/zod';
import { isArticlePath, isSafePath } from './content-rules.mjs';

// Pages CMS stores a text field. All readers need the same directory URL before
// checking collisions, generating routes or looking up the article's social card.
const legacyPath = z
  .string()
  .trim()
  .transform((path) => (path && !path.endsWith('/') ? path + '/' : path));

export const posts = z.object({
  title: z.string().min(3),
  description: z.string().min(10),
  pubDate: z.coerce.date(),
  updatedDate: z.coerce.date().optional(),
  author: z.string().min(1),
  category: z.enum(['Community', 'AI for good', 'Build with AI', 'Podcast']),
  kind: z.enum(['article', 'project']).default('article'),
  tags: z.array(z.string()).default([]),
  image: z.string().default(''),
  imageAlt: z.string().default(''),
  legacyPath: legacyPath.refine(
    isArticlePath,
    'Usa una ruta local no reservada como /2026/12/10/mi-articulo/.',
  ),
  sourceUrl: z.url().optional(),
  sourceId: z.number().optional(),
  language: z.enum(['en', 'es', 'pt']).default('es'),
  draft: z.boolean().default(true),
});

export const pages = z.object({
  title: z.string().min(2),
  description: z.string().min(10),
  image: z.string().default(''),
  legacyPath: legacyPath.refine(
    (path) => path === '/' || isSafePath(path),
    'Usa una ruta local como /mi-pagina/.',
  ),
  sourceUrl: z.url().optional(),
  sourceId: z.number().optional(),
  language: z.enum(['en', 'es', 'pt']).default('en'),
  draft: z.boolean().default(true),
  kind: z.enum(['page', 'city', 'section']).default('page'),
  aliasTarget: z.string().optional(),
});
