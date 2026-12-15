# Monociclo Lab

Wedding photography and film site. Plain HTML, CSS and JavaScript with no build step, hosted on GitHub Pages. Every push to `main` updates the live site.

## Files

- `index.html`: page structure and the English copy
- `styles.css`: the design (colors and type at the top)
- `media.js`: the list of every photograph and clip on the site
- `wedding.html`, `wedding.js`, `weddings.js`: the gallery page for each wedding and its list of photos (`assets/weddings/`)
- `404.html`: the not-found page. Its links start with `/monociclo-lab/`; change them to `/` when the site moves to its own domain
- `main.js`: Spanish copy, language toggle, scroll motion, film viewer, inquiry form
- `assets/fonts/`: Fraunces and Instrument Sans, self-hosted (SIL Open Font License)
- `assets/lenis.min.js`: smooth scrolling (MIT License)

## The page, in three acts

1. Dark: the hero film opens full screen and narrows to a frame as you scroll; the statement lights up word by word.
2. Light: the day in photographs (Morning, Ceremony, a pinned sideways Golden hour strip), then the studio and what it makes.
3. Dark: Night, Films, "Wherever you marry", and the inquiry form.

## Before sharing the link

1. **Photographs.** All photos are the studio's own and live in `assets/photos/`, listed in `media.js`. Nothing loads from the old Wix site.
2. **Remove the `noindex` line** in the `<head>` of `index.html` once your own work is in, so search engines can list the site.
3. **Inquiry form.** Create a form at formspree.io and paste its URL into `data-endpoint` on the `<form>`. Until then the form opens the visitor's email app.
4. **Email.** Inquiries go to the studio address set in the form's `data-email` and the footer link.
5. **Films.** The three cards play teasers from the Monociclo Lab YouTube channel. Change `data-embed` and the couple's names on each card to feature different films.
6. **Studio copy.** Confirm the studio paragraphs are accurate.
7. **Budget ranges and Instagram link.** Adjust in `index.html`.

## Editing copy

English is in `index.html`. Spanish is in the `es` object at the top of `main.js`, matched by each element's `data-i18n` key. Change both together. `?lang=es` forces Spanish.
