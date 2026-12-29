---
layout: default
title: Script options
---
# Script options

Everything ferris.js reads from its `<script>` tag, plus your own shortener.

## `data-off`

Hides chosen controls for ordinary visitors:

    <script src="/ferris/ferris.js" data-off="sprint,cheer"></script>

Names (comma- or space-separated) may be any of:

`short` `steps` `literal` `focus` `calm` `sprint` `cheer` `space` `contrast` `ruler` `read`

- Hidden controls are reset to their defaults for ordinary visitors, so a visitor who found them in an earlier visit does not get them back.
- The hiding only applies to ordinary visitors. A visitor with the [Ferris extension](extension) has said the controls are useful to *them* — they keep all of them.

Use it for controls your design simply cannot stand, not for controls a visitor might need: hiding **Stop motion** for a site full of animations is the wrong direction.

## `data-shorten="off"`

Hides the Shorten text and Show original buttons when there is nothing local to do the shortening: no `data-ferris-short` tags, no own shortener (below). Visitors with the extension keep the AI button.

    <script src="/ferris/ferris.js" data-shorten="off"></script>

Without it, the Shorten button appears whenever *something* can answer it — your own short texts, your own shortener, or a visitor with the extension. See [Shorten text](shorten).

## `window.FerrisConfig` — your own shortener

A script that must come **before** ferris.js:

    <script>
      window.FerrisConfig = {
        shorten: async text => yourShorterText(text)
      };
    </script>
    <script src="/ferris/ferris.js"></script>

`shorten` receives one long paragraph and must return a shorter plain rewrite. It is your code running in the visitor's browser: call your own API, or return pre-computed shorter text, but the result must be plain text.

Ferris checks each result: if it is not shorter than the original, or it drops a number that was in the original, it is ignored. That is deliberate — a "shortening" that loses a figure is worse than none.

With an own shortener in place, the Shorten button works for every visitor, no extension needed and nothing sent to the cloud. The [example site](../example-options.html) shows `data-shorten="off"` with no shortener at all; the [live example](../example.html) shows the tags in action.
