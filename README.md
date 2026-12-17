# Farweave (placeholder name)

A text-grid page format with its own "code-syntax" look, rendered in the browser.
Stage one: site only. The core library has no dependencies and could be packaged later.

## Layout
- `schema/page.schema.json`: JSON Schema for page v0.1 (block types: heading, field, text, note, links)
- `pages/`: sample pages (invented content)
- `src/`: `layout.js` (page -> lines), `html.js` (lines -> escaped HTML), `browser.js` (routing, keys, theme), `farweave.css` (light and dark), `index.d.ts` (types)
- `site/index.html`: demo that loads `pages/` over fetch
- `ingest/`: Python RSS ingester with licence guard rails (all sources disabled by default)
- `tools/validate.py`, `test/test.mjs`: schema validation and layout tests
- `.github/workflows/pages.yml`: draft GitHub Pages workflow (untested)

## Run
- Double-click `farweave_demo_standalone.html` (pages inlined), or
- `python3 -m http.server 8000` in this folder, then open `http://localhost:8000/site/`
- `node test/test.mjs` and `python3 tools/validate.py` for checks

## Design rules
- Real text in the DOM, never images (accessibility, search, copy-paste)
- Everything escaped; page JSON is treated as untrusted
- Navigation by named routes (`#/news/world`) and number keys, not page numbers
- Keys: 1-9 follow links, t toggles theme

## Licence
AGPL-3.0-or-later (draft choice). See NOTICE.md, TRADEMARKS.md and CONTENT-LICENCE.md. `COPYING` is not included yet: run `tools/get-licence.py`.

## Status
Written in JavaScript (ES modules) with a hand-written `index.d.ts`. A TypeScript conversion was not
done because no TypeScript compiler was available to verify it.
