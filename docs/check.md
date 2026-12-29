---
layout: default
title: check.js
---
# check.js

A one-file Ferris accessibility audit. You run it in a web page's own browser console, so it works on any website, sends nothing anywhere, and stores nothing — it only reads the page's DOM and computed styles.

## How to run it

1. Open the website, press **F12** and choose the **Console** tab.
2. In another tab, open `check.js` on your copy of this site (on the live site: https://ferrisa11y.github.io/ferris.js/check.js), press **Ctrl+A**, then **Ctrl+C**.
3. Paste it into the console and press **Enter**. The score prints at once.
4. On later visits to the same tab, you can just run:

       await ferrisCheck()

`ferrisCheck()` returns a machine-readable object: `{ url, score, grade, ferrisInstalled, checks: [...] }` — one entry per area with its points, pass ratio, note and the Ferris tool that fixes it.

## The six areas (100 points)

| Area | Weight | What it measures |
| --- | --- | --- |
| Text size | 20 | Sampled visible text blocks that are 16px or larger |
| Line spacing | 15 | Sampled blocks with at least 1.4 line spacing |
| Colour contrast | 25 | Sampled blocks that pass WCAG AA 4.5:1 (relative luminance, blending semi-transparent backgrounds) |
| Paragraph length | 15 | Text blocks of 250+ characters |
| Motion and distraction | 10 | Elements that animate or transition, side boxes, fixed-position elements |
| Page structure | 15 | `lang` attribute, headings, first heading is `h1`, images with alt text |

Areas the audit cannot measure (for example, contrast behind a background image) count half their weight rather than zero, so a score is always a fair estimate. If ferris.js is already on the page, a +5 bonus applies.

Grades: **A** 85–100 · **B** 70–84 · **C** 50–69 · **D** 30–49 · **E** 0–29.

Each area scoring below half its weight prints the Ferris control that fixes it — A−/A+ zoom and the reading fonts for small text, the spacing controls, High contrast, Shorten, Stop motion and Focus view, and so on. The structure area is the exception: Ferris does not patch markup, it tells you to fix it in your HTML.

## What it does not check

Keyboard reachability, screen-reader labels, focus order, link targets, live regions and anything interactive beyond what the DOM layout shows. Use it as a quick score and a to-do list, not as a full WCAG audit.
