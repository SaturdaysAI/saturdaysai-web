# English, Spanish and appearance

Spanish uses the original URLs. English uses the same path below `/en/`. The two pre-existing English WordPress paths remain at their original URLs and gain matching Spanish pages. Each page has a self-referencing canonical and reciprocal `hreflang` alternatives, including the sitemap. There are also separate RSS feeds and English sharing cards.

On an unprefixed first visit, the earliest supported language in `navigator.languages` chooses Spanish or English. Unsupported languages fall back to English. This is a language preference, not a geographic lookup: the website does not request location access or contact an IP lookup service. A manually selected language takes priority and is saved locally. Direct English links remain English. `?lang=es` or `?lang=en` explicitly selects a language, including when sharing a link. The selector preserves filters and anchors.

The first theme follows the operating system. The small sun/moon button saves an explicit choice in local storage. The early head script applies the theme before rendering; storage failures do not prevent access. Both controls work with a keyboard. Language links also work without JavaScript.

## Editing and publishing

In Pages CMS, write a single entry in **Articles & projects**. Choose the original language under **Article language** (`es`, `en` or `pt`), turn off **Draft** and save. GitHub Actions translates new or changed text and publishes Spanish and English together. Scheduled posts are translated when due. Drafts and future articles remain off the site.

The build reads published articles before rendering the two languages. It reuses existing translations across article pages, listings, RSS, metadata and social cards. For missing text, Bergamot runs locally with the language packs pinned in `package-lock.json`. Spanish and English translate directly. Portuguese uses English as an intermediate step for Spanish. Translation needs no API key or external translation request. The model files stay on the build machine.

Each build regenerates missing article translations in memory. It leaves the repository unchanged. The **publication-diagnostics** artifact includes the generated segments in `automatic-translations.json`. These are machine translations and can need editorial corrections. The build still checks both languages, including site copy outside articles that needs a catalog entry. If verification fails, the previous release stays online.

### Optional editorial corrections

The **English & Spanish translations** collection contains saved text segments grouped by the page where each text first appears. Identical original text shares one entry. Edit `Español` and `English` and mark the segment reviewed. Reviewed CMS entries take precedence over initial copy in `src/i18n/overrides.json`, including titles on sharing cards. A segment flag does not approve an entire page.

The archive began with automatic translations approved for the pilot, imported with Google Translate and local Argos Translate models. Local model runtimes are import tools only and are not deployed. The complete article and page review is recorded in [the 26 October report](EDITORIAL-COMPLETE-2026-10-26.md). The automatic-translation notice is removed only for the exact reviewed language version. Audio, video and text embedded inside images retain their original language. This is an editorial review by Codex, not professional medical or legal certification or an independent reproduction of project results.

To save new segments in the CMS collection for later editing, run `npm ci` and `npm run translations:collect` locally. That command writes new entries to `src/translations/` and pre-fills article translations. Review the text, complete any other site copy, run `npm run verify` and commit the catalog files you want to keep. Publishing articles does not require this step.

The separate `npm run translations:translate` import helper sends untranslated public text to Google's translation service. It remains optional and never runs during deployment or in visitors' browsers.

## Local preview

Use `npm run build` followed by `npm run preview` to inspect both final static languages. `astro dev` remains a source/design preview; localization runs after Astro's build. Use the same `SITE_URL`, `BASE_PATH` and `PUBLIC_SITE_MODE` environment variables as GitHub Actions when testing the GitHub Pages base path.

Production is now hosted at `https://saturdays.ai/`; use `SITE_URL=https://saturdays.ai`, `BASE_PATH=/` and `PUBLIC_SITE_MODE=production`. See [the production record](PRODUCTION-CUTOVER.md).

## Editorial safeguards

The [25 October editorial review](EDITORIAL-REVIEW-2026-10-25.md) records the reviewed core narrative, owner-confirmed facts, legal identity, corrections and limits of the archive review. Automatically refreshed segments retain `reviewed: false`; their quality checks are not editorial approval. Agent-reviewed segments identify the agent, date and scope separately.

`src/i18n/glossary.json` protects programme, brand and technical names during translation. The local translator also preserves inline addresses and URLs. If a placeholder changes, it translates the surrounding text separately and restores the name. Add new names to the glossary when necessary.

`src/i18n/editorial-reviews.json` records a separate fingerprint for each reviewed page and language. It covers the rendered body, title, description, captions, image descriptions, code and links. A content change restores the translation notice until the new version has been read and reviewed. Layout-only changes and article recommendations do not invalidate an article's review. Historical programme notices remain where relevant; reviewed podcasts retain a note about the recording's original language.

After reading the complete built page in both languages, record that review explicitly:

```powershell
node scripts/record-editorial-review.mjs --reviewer Codex --language both /reviewed-page/
npm run verify
```

Use `--language es` or `--language en` if only that version was reviewed. The command requires explicit routes and a localized build; it cannot approve the entire archive implicitly. Rebuild after recording, and commit the review record with the content. Run it with production URL/base settings so links match the deployed version. The regression tests check that changed copy or destinations restore the notice and that CMS edits remain effective.
