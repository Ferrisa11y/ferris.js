# Progress

## Spec checklist
- [x] Full-coverage example: `example.html` (all data-* tags, form, >200-char paragraphs, blockquote, CSS animation, `data-ferris-extra`, done button), `example-h2.html` (h2 fallback splitting), `example-options.html` (`data-off` + `data-shorten="off"`) — verified in headless Chrome: ferris.js loads, zero page errors, `data-ferris-site` set.
- [x] check.js console scorer: 0–100 weighted model, 6 areas, WCAG contrast, `window.ferrisCheck()` JSON — verified in headless Chrome on all three examples (scores 95/100/100, grade A, console output prints).
- [x] GitHub Pages site: README renders as homepage (`permalink: /`, `layout: default`), `_layouts/default.html` + `style.css` + `_config.yml`, docs hub + 7 docs pages — verified: `jekyll build` clean, no Liquid warnings, all links resolve, output in `_site/`.
- [x] Full implementation docs: getting-started, page-tags, script-options, shorten, check, extension.
- [x] Project docs: this file + DECISIONS.md; `.gitignore` added for `_site/` + `.jekyll-cache/`.

## Noticed, not touched
- Old README (v0.3.0) claimed `data-shorten="off"` removes the Shorten button "including for extension users". Code check: with `data-shorten="off"`, ordinary visitors' panel hides Shorten/Show-original; a visitor with the extension gets the extension's own panel (EXT path) which keeps AI shortening. New docs state the accurate behaviour.
- `ferris.js` unchanged — out of scope for this task.

## Suggestions
- Add a CI Pages build job (jekyll bundler) to keep `_site` warnings caught.
- `check.js` could export an HTML report element when embedded via `<script src>`.

## 2026-12-29 (v0.5.0)
- [x] ferris.js fully implemented on the docs site itself: `_layouts/default.html` loads `{{ '/ferris.js' | relative_url }}` so every Jekyll page (README homepage + all docs pages) gets the panel; `docs/getting-started.md` carries a live `data-ferris-short` demo plus a dogfood note; h2 fallback gives step splitting on all docs pages automatically.

## 2026-12-29 (post-merge fix, v0.4.1)
- [x] Fixed GitHub Pages build failure: `AGENTS.md` and `DECISIONS.md` contained literal Liquid tags (relative_link syntax) that Pages renders as Jekyll pages. Reworded to plain text; verified no other literal Liquid remains in any .md; local `jekyll build` clean; version bumped 0.4.0 -> 0.4.1 in README.

## Last verified
- 2026-12-29: `node test-site.js` -> index score 98 (A), getting-started score 99 (A), shadow host verified, short tag verified, zero page errors.
