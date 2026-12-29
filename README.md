<img src="logo.svg" width="96" alt="Ferris logo">

# ferris.js

Free accessibility tools for any website. Early version (0.3.0), so test it on your own pages.

## Add it to your website
Host `ferris.js` and the three `.woff2` files in the same folder, then add this just before `</body>`:

    <script src="https://ferrisa11y.github.io/ferris.js/ferris.js"></script>

See `[example.html](example.html)`.

### Page tags (all optional)
| Tag | What it does |
| --- | --- |
| `data-ferris-step="Title"` | One step for "One step at a time". Without it, pages are split at `<h2>` headings. |
| `data-ferris-next="Text"` | Text for "Show what happens next". |
| `data-ferris-short="Text"` | Your own shorter wording for a paragraph. |
| `data-ferris-detail` | Extra text hidden in "Short reading". |
| `data-ferris-extra` | Hidden in "Focus view". |
| `data-ferris-done="Text"` | Celebrates when clicked, if "Celebrate wins" is on. |

### Script options
- `data-off="sprint,cheer"` hides controls. Names: short, steps, literal, focus, calm, sprint, cheer, space, contrast, ruler, read. Visitors with the extension still get them.
- `data-shorten="off"` removes the site's Shorten button, including for extension users.

### Your own shortener
Define this before loading `ferris.js`:

    <script>window.FerrisConfig = { shorten: async text => yourShorterText };</script>

A result is ignored if it is not shorter or drops a number.

## With the Ferris extension
If a visitor has the [Ferris extension](https://github.com/Ferrisa11y/ferris), it uses your site's button and settings, and can shorten text with AI when you have not supplied your own.

## Licence
Code: GNU GPLv3 (`LICENSE`). Fonts: see `licences/`.
