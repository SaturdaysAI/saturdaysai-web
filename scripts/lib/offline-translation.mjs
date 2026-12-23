import { readFile } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import createBergamot from '@anylang/bergamot-wasm';
import { protectTerms } from './translation-terms.mjs';

// The engine and the three Mozilla language packs are pinned in package-lock.json.
// Load only the directions actually needed in this build process.
const wasm = new URL(import.meta.resolve('@anylang/bergamot-wasm/wasm'));
const engine = await createBergamot({ wasmBinary: await readFile(wasm) });
const service = new engine.BlockingService({ cacheSize: 0 });
const models = new Map();

async function loadModel(pair) {
  const manifest = new URL(import.meta.resolve(`@langle/mt-${pair}/manifest.json`));
  const { files, gemmPrecision } = JSON.parse(await readFile(manifest, 'utf8'));
  async function memory({ parts, sha256 }, alignment) {
    const data = Buffer.concat(
      await Promise.all(parts.map(({ path }) => readFile(new URL(path, manifest)))),
    );
    if (createHash('sha256').update(data).digest('hex') !== sha256)
      throw new Error(`Invalid translation pack: ${pair}`);
    const buffer = new engine.AlignedMemory(data.length, alignment);
    buffer.getByteArrayView().set(data);
    return buffer;
  }

  const config = `beam-size: 1
normalize: 1.0
cpu-threads: 0
gemm-precision: ${gemmPrecision}
skip-cost: true
alignment: soft
quiet: true
quiet-translation: true
max-length-break: 128
mini-batch-words: 1024
workspace: 128
max-length-factor: 2.0`;
  const vocabs = new engine.AlignedMemoryList();
  try {
    vocabs.push_back(await memory(files.vocab, 64));
    // The model takes ownership of all three aligned buffers.
    return new engine.TranslationModel(
      config,
      await memory(files.model, 256),
      await memory(files.lex, 64),
      vocabs,
      null,
    );
  } finally {
    vocabs.delete();
  }
}

function infer(model, texts, html = false) {
  const input = new engine.VectorString();
  const options = new engine.VectorResponseOptions();
  let output;
  try {
    for (const text of texts) {
      input.push_back(text);
      options.push_back({ html, alignment: false, qualityScores: false });
    }
    output = service.translate(model, input, options);
    return texts.map((_, i) => {
      const result = output.get(i);
      try {
        return result.getTranslatedText().trim().replaceAll('·', '-');
      } finally {
        result.delete();
      }
    });
  } finally {
    output?.delete();
    options.delete();
    input.delete();
  }
}

// A model can reformat a placeholder. Retry just the surrounding prose in
// that case, inserting each name/URL verbatim instead of dropping the sentence.
function restore(model, protectedText, translation) {
  try {
    return protectedText.restore(translation);
  } catch {
    return protectedText
      .parts()
      .map((part, i) => {
        if (i % 2 || !/\p{L}/u.test(part)) return part;
        const [text] = infer(model, [part.trim()]);
        if (!text) throw new Error('Empty translation around a protected name');
        return part.replace(part.trim(), () => text);
      })
      .join('');
  }
}

export async function translateBatch(texts, pair, { html = false } = {}) {
  if (!texts.length) return [];
  if (!['es-en', 'en-es', 'pt-en'].includes(pair)) throw new Error(`Unsupported pair: ${pair}`);
  if (!models.has(pair)) models.set(pair, loadModel(pair));
  const model = await models.get(pair);
  const translations = [];
  for (let i = 0; i < texts.length; i += 32) {
    const batch = texts.slice(i, i + 32).map(protectTerms);
    const results = infer(
      model,
      batch.map((item) => item.text),
      html,
    );
    for (const [j, item] of batch.entries()) {
      // Formatted phrases have a complete plain-text translation to fall back on.
      if (html) {
        try {
          translations.push(item.restore(results[j]));
        } catch {
          translations.push('');
        }
        continue;
      }
      const value = restore(model, item, results[j]);
      if (!value.trim()) throw new Error(`Empty ${pair} translation`);
      translations.push(value);
    }
  }
  return translations;
}
