import { collectTranslations, htmlFiles, localizedText, readCatalog } from './lib/localization.mjs';
import { translateArticles } from './lib/article-translations.mjs';
import overrides from '../src/i18n/overrides.json' with { type: 'json' };

// Only this explicit editorial command writes new segments to the CMS collection.
const suggestions = await readCatalog();
await translateArticles(await htmlFiles('dist'), suggestions);
const suggest = (source, language) => localizedText(suggestions, overrides, source, language);
console.log(await collectTranslations(suggest));
