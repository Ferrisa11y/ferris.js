---
layout: default
title: ferris.js docs
---
# ferris.js docs

Free accessibility tools for any website: a floating button that lets visitors fix the things that make reading hard, on your site, with one click. Nothing to install on the visitor's machine, no build step.

<div class="docs-links">
  <a href="{{ '/docs/getting-started' | relative_url }}"><strong>Getting started</strong> Add ferris.js to your website, fully, in about five minutes.</a>
  <a href="{{ '/docs/page-tags' | relative_url }}"><strong>Page tags</strong> data-ferris-step, -next, -short, -detail, -extra, -done.</a>
  <a href="{{ '/docs/script-options' | relative_url }}"><strong>Script options</strong> data-off and data-shorten attributes.</a>
  <a href="{{ '/docs/shorten' | relative_url }}"><strong>Shorten text</strong> Your own shortener, or the extension's AI.</a>
  <a href="{{ '/docs/check' | relative_url }}"><strong>check.js</strong> Run the Ferris accessibility score in your console.</a>
  <a href="{{ '/docs/extension' | relative_url }}"><strong>The extension</strong> How site visitors with Ferris get more.</a>
</div>

## What the panel can do

| Control | What it does |
| --- | --- |
| Short reading | Swaps in your `data-ferris-short` texts, or shortens long paragraphs |
| One step at a time | Shows one part of the page at a time (your steps, or split at `<h2>`), with a back/next bar |
| Show what happens next | Repeats your `data-ferris-next` text, or lists the parts, at the top |
| Focus view | Hides `aside`, `role="complementary"` and `data-ferris-extra` content |
| Stop motion | Kills every animation and transition on the page |
| Wider spacing | Adds letter and word spacing everywhere |
| Sprint timer | A 5-minute countdown for focused reading |
| Celebrate wins | A toast when a `data-ferris-done` button is pressed |
| High contrast | Resets colours to the browser's own |
| Reading ruler | A tracking bar that follows your mouse and focus |
| Font | Lexend, Atkinson Hyperlegible or OpenDyslexic, plus A− / A+ zoom |
| Overlays | Yellow, peach, pink, green, blue or purple tint, with a strength slider |

Presets: Standard, ADHD, Autism, AuDHD, Focus.

## Where settings live

Visitors' choices are saved in `localStorage` under the key `ferris-a11y` on your site, so they come back the same way next time. No cookies, no requests to other servers, no analytics.
