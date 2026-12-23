import { readFile } from 'node:fs/promises';
import { load } from 'cheerio';
import { key, localizedText, normalize, visitStrings } from './localization.mjs';
import overrides from '../../src/i18n/overrides.json' with { type: 'json' };

// Fill only absent translations. Reviewed blanks, CMS edits, editorial overrides
// and generated UI messages keep the same precedence as in the final HTML.
export async function fillArticleText(catalog, language, sources) {
  const segments = [];
  for (const source of new Set(sources.map(normalize))) {
    if (!source) continue;
    const en = localizedText(catalog, overrides, source, 'en');
    const es = localizedText(catalog, overrides, source, 'es');
    if (en !== undefined && es !== undefined) continue;
    segments.push({
      source,
      en: en ?? (language === 'en' ? source : undefined),
      es: es ?? (language === 'es' ? source : undefined),
      reviewed: false,
    });
  }
  if (!segments.length) return segments;

  const { translateBatch } = await import('./offline-translation.mjs');
  const toEnglish = segments.filter((s) => s.en === undefined);
  const english = await translateBatch(
    toEnglish.map((s) => s.source),
    `${language}-en`,
  );
  toEnglish.forEach((s, i) => {
    s.en = english[i];
  });
  // Portuguese articles use the English translation as a bridge to Spanish.
  const toSpanish = segments.filter((s) => s.es === undefined);
  const spanish = await translateBatch(
    toSpanish.map((s) => s.en || s.source),
    'en-es',
  );
  toSpanish.forEach((s, i) => {
    s.es = spanish[i];
  });
  for (const segment of segments) {
    const generated = ['es', 'en'].filter(
      (target) =>
        target !== language &&
        localizedText(catalog, overrides, segment.source, target) === undefined,
    );
    catalog.set(key(segment.source), { ...segment, generated });
  }
  return segments;
}

// Collect from Astro's published articles before localizing any page. A title
// can appear on the home page, blog, RSS and other articles in a different order.
export async function translateArticles(files, catalog) {
  const documents = [];
  for (const file of files) {
    const html = await readFile(file, 'utf8');
    if (!html.includes('article:published_time')) continue;
    const $ = load(html, { scriptingEnabled: false });
    const article = $('.article-header').closest('article')[0];
    if (!article || !$('meta[property="article:published_time"]').length) continue;
    const language = $('html').attr('lang');
    const route = new URL($('link[rel="canonical"]').attr('href')).pathname;
    const title = normalize($('.article-header h1').text());
    const sources = [];
    // Exclude navigation and related stories. They may have a different source language.
    visitStrings($, (source) => sources.push(source), article);
    const segments = await fillArticleText(catalog, language, sources);
    if (segments.length) documents.push({ title, route, language, segments });
  }
  return documents;
}

// Keep emphasis and link text in sentence context. Only send text in synthetic
// spans to the local engine. The model never supplies markup, hrefs or attributes
// to the page. Ambiguous alignments keep the existing per-segment translations.
export async function inlineTranslations($, catalog, target) {
  const result = new Map();
  const language = $('html').attr('lang');
  if (language === target || !$('.article-header').length) return result;
  const groups = [];
  $('.reading-body .prose')
    .find('p,li,h2,h3,h4,h5,h6,td,th')
    .each((_, block) => {
      const children = $(block).find('*');
      if (!children.length || children.not('strong,em,a,b,i,del,s').length) return;
      const nodes = [];
      function collect(node) {
        if (node.type === 'text' && node.data.trim()) nodes.push(node);
        for (const child of node.children || []) collect(child);
      }
      collect(block);
      if (
        nodes.length < 2 ||
        !nodes.every((node) => catalog.get(key(node.data))?.generated?.includes(target))
      )
        return;
      groups.push(nodes);
    });
  if (!groups.length) return result;

  const { translateBatch } = await import('./offline-translation.mjs');
  const text = groups.map((nodes) =>
    nodes.map((node) => $('<span>').text(node.data).prop('outerHTML')).join(''),
  );
  const pair = language === 'pt' ? 'pt-en' : language + '-' + target;
  let translated = await translateBatch(text, pair, { html: true });
  if (language === 'pt' && target === 'es')
    translated = await translateBatch(translated, 'en-es', { html: true });
  for (const [i, nodes] of groups.entries()) {
    const fragment = load(translated[i], {}, false);
    const parts = fragment('span')
      .map((_, el) => fragment(el).text().trim())
      .get();
    if (parts.length !== nodes.length || parts.some((s) => !s)) continue;
    const joined = nodes
      .map((node, j) => node.data.replace(/\S[\s\S]*\S|\S/, () => parts[j]))
      .join('');
    if (normalize(joined) !== normalize(fragment.root().text())) continue;
    nodes.forEach((node, j) => result.set(node, parts[j]));
  }
  return result;
}
