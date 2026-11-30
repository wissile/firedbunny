# FiredBunny in other languages

Plan (owner's decisions, Nov 27 2026): French for France (`/fr/`), Spanish for Mexico and Colombia (`/es/`), Portuguese
for Brazil (`/pt/`) and Danish for Denmark (`/da/`), launched together with narration. US-only lessons are rewritten
per country (sourced like the English ones) or hidden until a local version exists. Work happens on the `i18n` branch
and, once wired in, stays hidden on the live site (noindex, menu only with `?preview=languages`) until launch.

## How text gets translated

- `tools/i18n/segments.js` parses every `src/*.js` file (acorn) and finds the visible text: template-literal and string
  text between block-level HTML tags (inline tags and `${...}` placeholders, written `{0}`, stay inside a segment),
  plus `title` / `aria-label` / `placeholder` / `alt` attributes. Each segment is keyed by the sha1 of its English.
- Where a string sits decides how it is translated (`classify`):
  - **in the code**: sentences, HTML, lesson and page text are replaced in a translated copy of the source;
  - **on screen**: short labels the code may also use as values (button options, compared strings, table row names,
    state defaults) stay English in the code and `src/i18n.js` swaps them by exact match as pages draw;
  - **never**: keys, selectors, ids, classes, event names, CSS, URLs.
- A translation must keep every `{N}` placeholder and every tag, or it is ignored and the English stays.

## Checking the extractor

```
node tools/i18n/pseudo.js /tmp/xx/src                       # every segment becomes ⟦àççéñtéd⟧ text
FB_SRC=/tmp/xx/src FB_DIST=/tmp/xx/dist FB_BUILD=/tmp/xx/build python3 tools/build.py --no-prerender
python3 tools/i18n/crawl.py /tmp/xx/dist --compare dist     # script errors, pages that stopped drawing
```
`crawl.gaps()` lists visible English without a ⟦marker⟧ (text the extractor missed). Nov 27 2026: 286 pages, no
errors, about 470 missed strings left (calendar data rows, dates, a few concatenations), to be fixed in the source.

Install the parser once: `cd tools/i18n && npm ci`.

## Building the languages (Nov 28 2026)

- `tools/i18n/langs.json`: each language's address prefix, page names, section folders, countries (locale, currency,
  time zones, money scale) and `live` flag. French and Danish are `paused` (EU legal questions).
- `python3 tools/build.py` builds English, then each active language that has a `tools/i18n/<lang>/` folder:
  `make.js build` writes the translated copy, and build.py runs again with `FB_LANG` into `dist/<prefix>/`
  (`app-<lang>.<hash>.js`, its own 404 page, its pre-built pages). `FB_LANGS=es,pt` limits the languages,
  `FB_LANGS=none` skips them, `FB_PSEUDO=1` fills untranslated text with pseudo-text (testing).
- Spanish (Colombia) is live as a beta since Nov 30 2026 (`live: true`, `beta: true`): its pages are indexed, listed in
  `/es/sitemap.xml` (named in robots.txt, read by `tools/seo_check.py`, announced to IndexNow by the deploy) and joined to
  the English pages by hreflang. Every Spanish page shows a slim note under the header (`langNote` in `src/pages.js`,
  words in `langs.json`: `betaNote`, `betaLink`) saying it is a beta translated with AI, that the help chat and lesson
  audio are still in English, with a link to the English page. English pages offer the Spanish page once to browsers whose
  first language is Spanish (`hint`, `hintGo`, `hintClose`; dismissed for good with its ✕, `fb-lang-hint`). Remove
  `beta` when the chat and audio are in Spanish. The deploy installs the parser with `npm ci --prefix tools/i18n`.
- Spanish addresses are frozen in `tools/i18n/es/frozen.json`: never change one. A new page gets an automatic address and
  the build lists it ("freeze them in tools/i18n/es/frozen.json"): add it there in the same change.
- Words built in code from pieces ("FIRE" + " lessons") can't be translated: write whole phrases (`TRACK_WORDS` in
  `src/seo.js`), or pass one-word labels through `SML.tr`. Property names that look like code (`tools:`, `kind:`; see
  `CODE_KEYS` in `tools/i18n/segments.js`) are never extracted: bracket the key (`['tools']: ...`).
- Until a language is `live`: every page is noindex, it has no sitemap, lastmod record, preview images or hreflang, and
  the footer language menu shows only in a browser that opened `?preview=languages`.
- Addresses: `/es/lecciones/<slug>/` etc., made from the translated titles (accents removed). They are frozen into
  `tools/i18n/<lang>/frozen.json` at launch. The language menu links `/<prefix>/?to=<token>`; that language's router
  opens the page and shows its own address.
- Money: `SML.fmt.usd` stays US dollars (US$ outside English: US stocks and options); `SML.fmt.loc` / slider formats
  `loc`, `loc0` are local money (MXN, COP, BRL), and local-money sliders scale their range by the country's
  `scale`. In English `loc` is dollars, so switching a personal-finance calculator to `loc` changes nothing there.
  Dates and numbers use `SML.locale` everywhere (no more hard-coded en-US).
- Spanish: Mexico and Colombia share `/es/`; the footer has a country picker (`fb-country`), and the first visit picks
  Colombia from the America/Bogota time zone.
- The service worker serves each language's own shell (`BUILD.langs`), saved on the first visit to that language.
- Text the code reads (a range written in a sentence, a label compared in code) must not depend on English: keep such
  values as data (example: `SML.realco.spacex.call.guide`).
