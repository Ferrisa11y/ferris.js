---
title: ferris.js
layout: default
permalink: /
---
<img src="{{ '/logo.svg' | relative_url }}" width="96" alt="Ferris logo">

# ferris.js

**Free accessibility tools for any website.** One file, no build step, no sign-up. Visitors get a floating button that fixes the things that make reading hard — short text, one step at a time, focus view, calm motion, spacing, contrast, fonts, a ruler, an overlay, a sprint timer, and celebrations for finished jobs.

v0.4.1 · early version, so [check your own pages]({{ '/docs/check' | relative_url }}) before relying on them.

| | |
| --- | --- |
| **Docs** | [docs](docs/) — full implementation, every tag, every option |
| **Ferris accessibility score** | run [check.js](check.js) in your browser's DevTools console, on any site |
| **Live examples** | [every tag on one page](example.html) · [step fallback](example-h2.html) · [script options](example-options.html) |

## Add it to your website

Host `ferris.js` and the three `.woff2` files in the same folder, then add this just before `</body>`:

    <script src="https://ferrisa11y.github.io/ferris.js/ferris.js"></script>

Or self-host all four files (the private option — no third-party request) and point the `src` at your own copy. Full walkthrough, privacy notes and troubleshooting: [Getting started]({{ '/docs/getting-started' | relative_url }}).

## Page tags (all optional)

| Tag | What it does |
| --- | --- |
| `data-ferris-step="Title"` | One step for "One step at a time". Without it, pages are split at `<h2>` headings. |
| `data-ferris-next="Text"` | Text for "Show what happens next". |
| `data-ferris-short="Text"` | Your own shorter wording for a paragraph. |
| `data-ferris-detail` | Extra text hidden in "Short reading". |
| `data-ferris-extra` | Hidden in "Focus view". |
| `data-ferris-done="Text"` | Celebrates when clicked, if "Celebrate wins" is on. |

Reference: [Page tags]({{ '/docs/page-tags' | relative_url }}).

## Script options

- `data-off="sprint,cheer"` hides controls. Names: short, steps, literal, focus, calm, sprint, cheer, space, contrast, ruler, read. Visitors with the extension still get them.
- `data-shorten="off"` removes the Shorten button for ordinary visitors.
- Your own shortener, defined before ferris.js loads:

      <script>window.FerrisConfig = { shorten: async text => yourShorterText };</script>

  A result is ignored if it is not shorter or drops a number. See [Shorten text]({{ '/docs/shorten' | relative_url }}) and [Script options]({{ '/docs/script-options' | relative_url }}).

## With the Ferris extension

If a visitor has the [Ferris extension](https://github.com/Ferrisa11y/ferris), it uses your site's button and settings, and can shorten text with AI when you have not supplied your own. How they meet: [The extension]({{ '/docs/extension' | relative_url }}).

## Check any page's score

`check.js` is a one-file accessibility audit that runs in the visitor's own browser console: no server, no data sent, nothing stored. Six areas, weighted to a 0–100 score, each weak area naming the Ferris tool that fixes it. How to run it: [check.js]({{ '/docs/check' | relative_url }}).

## Licence

Code: GNU GPLv3 (`LICENSE`). Fonts: see `licenses/`.
