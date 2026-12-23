import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtemp, writeFile, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { load } from 'cheerio';
import {
  fillArticleText,
  translateArticles,
  inlineTranslations,
} from '../scripts/lib/article-translations.mjs';
import { key, localizedText, visitStrings } from '../scripts/lib/localization.mjs';

test('offline translation keeps source wording and produces both published languages', async () => {
  const catalog = new Map();
  const title = 'Nuevos talleres de inteligencia artificial';
  const [spanish] = await fillArticleText(catalog, 'es', [title, title]);
  assert.equal(spanish.es, title);
  assert.match(spanish.en, /artificial intelligence/i);
  assert.equal(spanish.reviewed, false);
  assert.deepEqual(await fillArticleText(catalog, 'es', [title]), []);

  const original = 'How to use artificial intelligence in the classroom';
  const [english] = await fillArticleText(catalog, 'en', [original]);
  assert.equal(english.en, original);
  assert.match(english.es, /inteligencia artificial/i);

  const [portuguese] = await fillArticleText(catalog, 'pt', [
    'Um novo projeto de inteligência artificial',
  ]);
  assert.match(portuguese.en, /artificial intelligence/i);
  assert.match(portuguese.es, /inteligencia artificial/i);
});

test('CMS edits, reviewed blanks and interface templates precede automatic translations', async () => {
  const source = 'Nuevos proyectos para mejorar la educación.';
  const reviewed = { source, es: '', en: 'Editorial title', reviewed: true };
  const catalog = new Map([[key(source), reviewed]]);
  assert.deepEqual(await fillArticleText(catalog, 'es', [source, '208 stories to explore.']), []);
  assert.equal(catalog.get(key(source)), reviewed);
  const partial = { source, es: 'Versión editorial', en: '', reviewed: false };
  catalog.set(key(source), partial);
  const [filled] = await fillArticleText(catalog, 'es', [source]);
  assert.equal(filled.es, partial.es);
  assert.match(filled.en, /education/i);
  assert.equal(partial.en, '');
});

test('inline formatting uses sentence context and keeps original links and manual edits', async () => {
  const $ = load(`<html lang="es"><article><header class="article-header"></header>
    <div class="reading-body"><div class="prose">
      <h2>¿Por qué <strong>compartimos datos</strong> con el barrio?</h2>
      <p>Aprendemos con <a href="/blog/">nuestro equipo</a> en los talleres.</p>
    </div></div></article></html>`);
  const sources = [];
  visitStrings($, (value) => sources.push(value));
  const catalog = new Map();
  await fillArticleText(catalog, 'es', sources);
  const source = 'nuestro equipo';
  catalog.set(key(source), { source, en: 'our volunteers', es: source, reviewed: true });
  const inline = await inlineTranslations($, catalog, 'en');
  visitStrings($, (source, set, node) =>
    set(inline.get(node) ?? localizedText(catalog, {}, source, 'en')),
  );
  assert.match($('h2').text(), /why do we share data/i);
  assert.match($('strong').text(), /share data/);
  assert.equal($('a').text(), 'our volunteers');
  assert.equal($('a').attr('href'), '/blog/');
});

test('automatic copy leaves inline addresses, technical names and long paragraphs intact', async () => {
  const text =
    'El equipo de La Paz comparte ejemplos en https://saturdays.ai/ y con demo@example.org.';
  const long =
    'Este código permite tomar decisiones en tiempo real. '.repeat(24) +
    'El último paso consiste en evaluar el modelo.';
  const [sentence, paragraph] = await fillArticleText(new Map(), 'es', [text, long]);
  for (const token of ['La Paz', 'https://saturdays.ai/', 'demo@example.org'])
    assert.ok(sentence.en.includes(token));
  assert.match(paragraph.en, /evaluate the model/i);
});

test('a published article supplies shared copy while code, bylines and other stories stay out', async (t) => {
  const dir = await mkdtemp(join(tmpdir(), 'cms-translation-'));
  t.after(() => rm(dir, { recursive: true, force: true }));
  const file = join(dir, 'index.html');
  const title = 'Agua limpia para todos';
  const summary = 'Una guía para trabajar con inteligencia artificial.';
  const body = 'Hoy aprendemos a programar con Python en Saturdays.AI.';
  const alt = 'Dos estudiantes preparan un proyecto de ciencia de datos.';
  const html = `<html lang="es"><head><title>${title} | Saturdays.AI</title>
    <link rel="canonical" href="https://saturdays.ai/agua/">
    <meta property="article:published_time" content="2026-01-01">
    <meta name="description" content="${summary}"></head>
    <body><main><article><header class="article-header"><h1>${title}</h1>
    <div class="article-author"><strong>Example Author</strong></div></header>
    <p>${body}</p><a href="/original/"><img src="/media/cover.webp" alt="${alt}"></a>
    <pre><code>input = run()</code></pre></article>
    <section>Another article in English</section></main></body></html>`;
  await writeFile(file, html);
  const catalog = new Map();
  const docs = await translateArticles([file], catalog);
  assert.equal(docs.length, 1);
  assert.equal(docs[0].route, '/agua/');
  assert.deepEqual(new Set(catalog.keys()), new Set([title, summary, body, alt].map(key)));
  const $ = load(html);
  visitStrings($, (source, set) => set(localizedText(catalog, {}, source, 'en') ?? source));
  assert.match($('h1').text(), /clean water/i);
  assert.equal($('title').text(), $('h1').text() + ' | Saturdays.AI');
  assert.match($('p').text(), /Python.*Saturdays\.AI/);
  assert.match($('img').attr('alt'), /students/i);
  assert.equal($('a').attr('href'), '/original/');
  assert.equal($('code').text(), 'input = run()');
  assert.deepEqual(await translateArticles([file], catalog), []);
  await writeFile(
    file,
    html.replace(body, 'La comunidad crea proyectos nuevos para estudiar el aire.'),
  );
  const [edit] = await translateArticles([file], catalog);
  assert.equal(edit.segments.length, 1);
  assert.match(edit.segments[0].en, /air/i);
  await writeFile(file, html.replace('article:published_time', 'other'));
  assert.deepEqual(await translateArticles([file], new Map()), []);
});
