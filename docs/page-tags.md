---
layout: default
title: Page tags
---
# Page tags

All optional, all on your own pages. A page that uses none of them still gets the full panel; these make each tool land better.

## `data-ferris-step="Title"`

One part of "One step at a time". Put it on a `<section>` (or any block) that holds a step. The title is what the parts bar and "Show what happens next" use. A step may also carry `data-ferris-next` and any of the other tags.

If the page has **no** `data-ferris-step` at all, Ferris falls back to splitting the `<main>` or `<article>` at its `<h2>` headings.

## `data-ferris-next="Text"`

What happens on this part. Shown at the top of the page when "Show what happens next" is on, as: your texts joined in order, or — if you gave no texts — a list of the step titles in order.

## `data-ferris-short="Text"`

Your own short wording for a paragraph, shown when "Short reading" is on. Use it for anything you have already written plainer, and keep it genuinely shorter — Ferris uses it as-is, it does not check. This is the only shortening that needs no AI and no extension.

## `data-ferris-detail`

Marks extra text (no value needed). It is hidden while "Short reading" is on, and shown otherwise. Use it for background, examples and asides that help but are not the point.

## `data-ferris-extra`

Content that is hidden in "Focus view" — adverts, side notes, cross-links. Plain `<aside>` and `role="complementary"` content is hidden there too; use this tag for other things.

## `data-ferris-done="Text"`

Any element with this tag celebrates when the visitor presses it, if "Celebrate wins" is on. The value is the toast text. Put it on a button that really means "finished".

## A whole page, tagged

    <section data-ferris-step="Opening times">
      <h2>Opening times</h2>
      <p data-ferris-short="We close at 5 pm on Fridays.">
        Please be aware that on every Friday our office will be
        closing its doors at 5 pm. …
      </p>
      <p data-ferris-detail>We have kept these hours for several years.</p>
    </section>

    <section data-ferris-step="Contact us"
             data-ferris-next="Read how to contact us, then press Done.">
      <h2>Contact us</h2>
      <p>Ask at the front desk.</p>
      <button data-ferris-done="You read the whole page.">Done</button>
    </section>

    <aside data-ferris-extra>Adverts and side notes.</aside>

The [example page](../example.html) is the whole thing, live.
