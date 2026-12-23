import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import * as schemas from './lib/content-schemas.mjs';
const posts = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/posts' }),
  schema: schemas.posts,
});
const pages = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/pages' }),
  schema: schemas.pages,
});
export const collections = { posts, pages };
