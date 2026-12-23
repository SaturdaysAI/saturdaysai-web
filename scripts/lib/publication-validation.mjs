import { isPublished, assertPublishedBodies } from '../../src/lib/content-rules.mjs';
import * as schemas from '../../src/lib/content-schemas.mjs';
import { contentImageSources } from './content-images.mjs';

export function includedInBuild(entry, now = new Date()) {
  return entry.collection === 'posts' ? isPublished(entry.data, now) : entry.data.draft === false;
}

export async function inspectPublication(entries, mediaExists, now = new Date()) {
  const errors = [],
    warnings = [],
    excluded = [];
  let published = 0;
  const postPaths = new Map();
  for (const raw of entries) {
    // Astro loads drafts and future entries too. Check their frontmatter before
    // spending time on assets, while still skipping unpublished bodies and images.
    const parsed = schemas[raw.collection].safeParse(raw.data);
    if (!parsed.success) {
      for (const issue of parsed.error.issues)
        errors.push({ file: raw.file, message: `${issue.path.join('.')}: ${issue.message}` });
      continue;
    }
    const entry = { ...raw, data: parsed.data };
    if (entry.collection === 'posts') {
      const path = entry.data.legacyPath;
      if (postPaths.has(path)) {
        errors.push({
          file: entry.file,
          message: `legacyPath: la ruta ${path} ya está en uso en ${postPaths.get(path)}.`,
        });
        continue;
      }
      postPaths.set(path, entry.file);
    }
    if (entry.data.updatedDate && new Date(entry.data.updatedDate) < new Date(entry.data.pubDate))
      warnings.push({
        file: entry.file,
        message:
          'La fecha de actualización es anterior a la publicación y se omitirá en la web. Puedes vaciar Last meaningful update; este aviso no bloquea la publicación.',
      });
    if (!includedInBuild(entry, now)) {
      excluded.push({
        file: entry.file,
        reason: entry.data.draft !== false ? 'draft' : 'future-date',
      });
      continue;
    }
    published++;
    try {
      if (entry.collection === 'posts') assertPublishedBodies([entry], now);
      for (const source of contentImageSources(entry.body, entry.data.image)) {
        if (!(await mediaExists(source)))
          errors.push({
            file: entry.file,
            message: `Falta la imagen ${source}. Súbela o corrige su referencia en Pages CMS; revisa también las mayúsculas del nombre.`,
          });
      }
    } catch (error) {
      errors.push({ file: entry.file, message: error.message });
    }
  }
  return { published, excluded, errors, warnings };
}
