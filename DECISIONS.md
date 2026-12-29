# Decisions

## 2026-05-05: Jekyll site instead of a theme
- **Decision:** `_config.yml` (`theme: null`), one `default` layout, one `style.css`; README is the homepage (`permalink: /`).
- **Why:** user wants the README to look good on GitHub Pages; a custom layout keeps the Ferris-orange identity without pulling a theme repo into the build.
- **Rejected:** `jekyll-theme-*` (too generic, fights the branding), separate landing HTML (README was the requested hero).
- **Revisit if:** a theme with better docs tooling is wanted.

## 2026-05-05: links
- **Decision:** `{{ '...' | relative_url }}` in layout/README; plain relative links (`docs/`, `../example.html`) inside docs markdown.
- **Why:** `relative_url` is core Liquid and picks up GitHub Pages' auto `baseurl` (`/ferris.js`); the relative_link tag is not in the default local Jekyll build and failed. Plain relative links in docs work both on Pages (files served at their paths) and when browsing the `.md` on GitHub.
- **Rejected:** the relative_link tag (unknown tag locally, not guaranteed on Pages default build).
- **Revisit if:** Pages ever ships a jekyll-liquid-tags default build.

## 2026-05-05: check.js scoring model
- **Decision:** 0–100 across 6 areas — text size 20, line spacing 15, contrast 25, paragraph length 15, motion/distraction 10, structure 15; unmeasurable areas count half; +5 when ferris.js is installed; grades A–E.
- **Why:** weights prioritise what Ferris can fix (contrast, size, spacing); half-marks on unmeasurable keep the score honest without punishing background-image sites; the +5 rewards having the tool present.
- **Rejected:** a raw WCAG-points total (no single official "score" exists; this one maps areas to Ferris controls in the report).
- **Revisit if:** new Ferris controls appear, or a site asks for weighted config.

## 2026-12-29: docs site runs ferris.js on itself (v0.5.0)
- **Decision:** `_layouts/default.html` loads `{{ '/ferris.js' | relative_url }}` on every page; the getting-started page carries a live `data-ferris-short` demo and a dogfood note; docs pages get step splitting from the h2 fallback, no per-page tags.
- **Why:** the docs site is the best possible demo of the library; the script tag in one layout covers the homepage and all docs pages at once, and `relative_url` keeps the font resolution (fonts load relative to the script's URL) correct under the Pages baseurl.
- **Rejected:** per-page script tags (duplication), `data-ferris-step` on every docs page (the h2 fallback already splits the pages correctly and the docs are reference material, not step-by-step instructions).
- **Revisit if:** the docs start to have real step-by-step procedures worth tagging.

## 2026-12-29: no literal Liquid in markdown docs
- **Decision:** reword AGENTS.md and DECISIONS.md so they never contain literal Liquid tag syntax (the relative_link example in curly braces); version 0.4.0 -> 0.4.1.
- **Why:** GitHub Pages renders *every* .md file as a Jekyll page, so literal tag syntax in those files broke the Pages build (Unknown tag 'relative_link' in AGENTS.md) even though local `jekyll build` passed (local jekyll doesn't parse those files the same way).
- **Rejected:** raw-block wrappers around the example (still ugly in rendered docs) or excluding the files from Jekyll (they should stay readable on Pages).
- **Revisit if:** docs start needing real Liquid conditionals.

## 2026-05-05: ferris.js unchanged
- **Decision:** all new work (examples, docs, check.js) sits alongside `ferris.js`; the library itself was not modified.
- **Why:** task scope was examples/docs/checker; docs were corrected to match real code behaviour (e.g. `data-shorten="off"` + extension).
- **Revisit if:** docs reveal a library bug worth fixing.
