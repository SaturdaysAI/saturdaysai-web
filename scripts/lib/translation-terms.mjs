import glossary from '../../src/i18n/glossary.json' with { type: 'json' };

// Protect longer names before their shorter components and keep inline addresses intact.
const terms = [...glossary.preserve].sort((a, b) => b.length - a.length);
const escaped = terms.map((term) => term.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
const pattern = new RegExp(
  `(https?://[^\\s<>]+|[^\\s<>@]+@[^\\s<>@]+|(?<![\\p{L}\\p{N}_])(?:${escaped.join('|')})(?![\\p{L}\\p{N}_]))`,
  'gu',
);

export function protectTerms(text) {
  const replacements = [];
  const protectedText = text.replace(pattern, (term) => {
    const token = `QZXBRAND${replacements.length}QZX`;
    replacements.push({ token, term });
    return token;
  });
  return {
    text: protectedText,
    // Odd parts are the exact protected spans. This also handles a model
    // splitting or reformatting a placeholder in an otherwise valid sentence.
    parts: () => text.split(pattern),
    restore(value) {
      for (const { token, term } of replacements) {
        if (value.indexOf(token) < 0 || value.indexOf(token) !== value.lastIndexOf(token))
          throw new Error(`Translation lost protected term or repeated it: ${term}`);
        value = value.replace(token, () => term);
      }
      if (/QZXBRAND/.test(value)) throw new Error('Unresolved translation placeholder');
      return value;
    },
  };
}
