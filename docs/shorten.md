---
layout: default
title: Shorten text
---
# Shorten text

The Shorten button turns long paragraphs into plain, shorter rewrites. There are three ways it gets that rewrite, in order of preference — and which one is available depends on your [script options](script-options) and what the visitor has.

## 1. Your own short texts (no AI, no extension)

The only shortening that works for every visitor with nothing extra:

    <p data-ferris-short="We close at 5 pm on Fridays.">
      Please be aware that on every Friday our office will be closing its
      doors at 5 pm. All visitors must have left the building by 6 pm.
    </p>

When "Short reading" is on, the tag's text swaps in for the element's text. Ferris uses it exactly as written — it does not check that it is shorter, so make it genuinely shorter. See [page tags](page-tags).

## 2. Your own shortener (`window.FerrisConfig`)

If you need shortening for paragraphs you have not pre-written:

    <script>
      window.FerrisConfig = {
        shorten: async text => await yourShorterText(text)
      };
    </script>

Your function gets one paragraph and returns its rewrite. Results are checked before they are shown: not shorter than the original, or missing a number that was in the original, are ignored — a "shortening" that drops a figure is treated as no good.

## 3. The extension's AI

When a visitor has the [Ferris extension](extension) and the page has no local shortening, the Shorten button asks the extension to rewrite up to 15 of the page's longest paragraphs with AI, keeping every fact, name, number and step in order. Two refusals are built in:

- A page with a password box is refused outright — nothing is sent to the cloud.
- If the extension's local AI is not ready, it asks the visitor before sending characters to a cloud model; the visitor can cancel and nothing is sent.

Press **Show original** to restore everything, which also re-runs on the page's settings.

## When the button is missing

For ordinary visitors, Shorten and Show original are hidden when `data-shorten="off"` is set, or when there is no `data-ferris-short` tag and no `window.FerrisConfig` shortener. Visitors with the extension are not affected by `data-shorten="off"` in practice: the extension takes over the panel with its own, which always offers the AI button. Live: [example-options.html](../example-options.html) is `data-shorten="off"`; [example.html](../example.html) is the full tag set.
