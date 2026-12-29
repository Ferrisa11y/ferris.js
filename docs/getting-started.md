---
layout: default
title: Getting started
---
# Getting started

Add ferris.js to your website fully. Five steps, about five minutes, no build step.

## 1. Host the files

Ferris is one script and three fonts. Put these four files on your site, in the same folder (a `ferris/` folder is a good home for them):

- `ferris.js` — the script
- `lexend.woff2` — the Lexend font
- `atkinson.woff2` — the Atkinson Hyperlegible font
- `od.woff2` — the OpenDyslexic font

They come from the [ferris.js repository](https://github.com/Ferrisa11y/ferris). If you deploy this repository's Pages site, the files are already hosted at `https://ferrisa11y.github.io/ferris.js/`.

## 2. Add the script tag

Just before the closing `</body>` tag, on every page:

    <script src="/ferris/ferris.js"></script>

The path must be the folder that also holds the fonts, because the fonts are found relative to the script.

## 3. Tag your pages (optional but better)

<p data-ferris-short="No tags needed: the panel works anyway. Steps split at h2 headings, and shortening falls back to the extension's AI. Tags just make each tool land better.">Without any tags the panel still works — steps fall back to your `<h2>` headings, and shortening falls back to the extension's AI. Tags make each tool land better. The full reference is on the [page tags](page-tags) page. Quick start:</p>

This very site runs ferris.js on every page — press the orange button. The step bar at the bottom splits this page at its section headings, and turning on **Short reading** swaps in the shorter wording of that paragraph above. That is the `data-ferris-short` tag working live on the docs.

    <section data-ferris-step="Opening times">
      <h2>Opening times</h2>
      <p>…</p>
    </section>

    <p data-ferris-short="We close at 5 pm on Fridays.">
      Please be aware that on every Friday our office will be closing its doors at 5 pm. …
    </p>

    <button data-ferris-done="You read the whole page.">Done</button>

## 4. Choose your script options (optional)

- `data-off="sprint,cheer"` hides controls for ordinary visitors.
- `data-shorten="off"` hides the Shorten button for ordinary visitors.
- `window.FerrisConfig` (a script that comes **before** ferris.js) can supply your own shortener, so the Shorten button works for everyone with no extension and no cloud.

All of it on the [script options](script-options) page.

## 5. Check your pages

<p data-ferris-short="Run check.js in the DevTools console on each page. 85 or more is grade A; every weak area it names has a fix you can make, or a Ferris control that lets visitors make it.">Run [check.js](check) from your browser's DevTools console on each page. A score of 85 or more (grade A) means most visitors will need little; every weak area it names has a fix you can make or a Ferris control that lets visitors make it. (With **Short reading** on, this very paragraph is what you would have just read instead — the `data-ferris-short` tag in action on this site.)</p>

## Privacy, to note on your own site

- Visitor settings live in `localStorage` under the key `ferris-a11y` on your site only. No cookies, no requests to other servers, no analytics.
- AI shortening happens only through the visitor's own extension, and only with their say-so, never on pages with a password box.
- The extension never receives your page's text unless its AI is used for that.

## Troubleshooting

- **Button not showing** — check the script path, and the fonts next to it. Look for console errors; the panel is built inside a shadow root, so nothing you style will break it and nothing should stop it.
- **Fonts not loading** — the three `.woff2` files must sit in the same folder as `ferris.js` (or be reachable by the same relative path).
- **Steps don't split** — you need `data-ferris-step` on blocks, or at least one `<h2>` inside `<main>` or `<article>`.
- **Shorten button missing** — expected when you set `data-shorten="off"` and have no `data-ferris-short` tags and no own shortener. That is the point.
