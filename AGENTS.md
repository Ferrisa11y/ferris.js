# AGENTS — ferris.js

## Stack
Plain static site + GitHub Pages. `ferris.js` (MIT-licenced single file: website script and extension content script), three `.woff2` fonts, Jekyll via `_config.yml`/`_layouts/`/`style.css`. No build step for the library; Jekyll only for the docs site. The docs site dogfoods ferris.js: `_layouts/default.html` loads `{{ '/ferris.js' | relative_url }}` on every page (fonts resolve relative to the script's URL on the deployed site).

## Commands
- `jekyll build` — builds the Pages site into `_site/` (ignore the output; it's gitignored).
- `node --check check.js` — syntax check.
- Headless verification (used by agents): `puppeteer-core` + local Chrome, load each `example*.html`, assert no page errors and `document.documentElement.hasAttribute('data-ferris-site')`, then `evaluate(check.js source)` and call `window.ferrisCheck()`.

## Directory map
- `ferris.js`, `check.js` — the deliverables (root, served by Pages).
- `example.html` (all tags), `example-h2.html` (h2 fallback), `example-options.html` (`data-off` + `data-shorten="off"`) — relative `src="ferris.js"`; keep it that way so they work on Pages.
- `docs/*.md` — Jekyll pages, `layout: default`. Most cross-doc links use **plain relative** links (`shorten`, `../example.html`); the layout, README and docs/index use `{{ '...' | relative_url }}`.
- `PROGRESS.md`, `DECISIONS.md`, this file — update after every meaningful change.
- `_site/`, `.jekyll-cache/` — gitignored build output.

## Rules
- `ferris.js` is the source of truth for every docs claim; read it before changing docs. Do not modify it without an explicit task.
- Version string lives in `README.md` ("v0.x.0"); bump per commit (fix→patch, feat→minor).
- Commits: conventional type, imperative ≤72-char subject, Co-authored-by trailer (git-release skill), docs files travel in the same commit.
- Keep everything cookie/localStorage-free on the site side; `ferris-a11y` localStorage key is the only storage ferris.js uses.

## Gotchas
- PowerShell: passing `.example-h2.html` in a `-Path` array is parsed as a drive-qualified path — use `.\<name>.html`.
- The relative_link tag does not exist in the local Jekyll build; don't reintroduce it. GitHub Pages renders every .md file as a Jekyll page, so never write literal Liquid tags in markdown docs.
- Liquid `|` inside a markdown table cell must be escaped `\|` — it breaks the table; prefer plain relative links in docs tables.
- `check.js` shadow UI host is appended to `<html>`, not `<body>` — DOM probes must check the document element.
