---
layout: default
title: The extension
---
# The Ferris extension

ferris.js is both the website script and the extension's content script: the same file, and the two parts find each other on a page when a visitor has the [Ferris extension](https://github.com/Ferrisa11y/ferris) installed.

## What the extension adds for a site's visitors

- **AI shortening.** The Shorten button asks the extension to rewrite the page's longest paragraphs, keeping every fact, number and step in order. It refuses outright on pages with a password box, and asks the visitor before any text goes to a cloud model. See [Shorten text](shorten).
- **Fix with AI.** A button that inspects the page's layout and, where the site's styles override the accessibility settings, applies a targeted fix. Only tag and class names are ever sent to the AI — never the page's text — and the fix is remembered for that site.
- **Read aloud** works through the browser's own speech synthesis, no extension needed.
- **Per-site off.** "Off on this site" turns the panel off for that hostname, remembered in the extension's storage.

## How the two meet (for people who maintain sites)

The events ferris.js listens for and sends on the page's `<document>`, with a JSON-string payload:

| Event | Sent by | Meaning |
| --- | --- | --- |
| `ferris:ready` | the site's ferris.js | the site's panel is up; the extension joins it |
| `ferris:ext` | the extension | this visitor has the extension; adopt its saved settings |
| `ferris:change` | both | the visitor's settings changed; save them |
| `ferris:msg` | both | a status line ("Shortened by…", "No long paragraphs found.") |
| `ferris:ai-shorten` / `ferris:ai-undo` | the site's button, the extension answers | run / undo an AI shortening |

When the extension joins a page it removes the site's panel and builds its own — same settings, plus the AI features — and stores settings in the extension's synced storage instead of `localStorage`, so they follow the visitor across sites. Ordinary visitors (no extension) use the site panel and `localStorage` under the key `ferris-a11y`.

## Privacy

Settings are the visitor's own data, kept locally (per site) or in their extension's synced storage. Nothing is sent anywhere except, with the visitor's explicit say-so, paragraph text to the AI for shortening — and never on a page with a password box.
