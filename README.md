# Monociclo Lab

Wedding photography and film site. Plain HTML, CSS and JavaScript with no build step, hosted on GitHub Pages. Every push to `main` updates the live site.

## Files

- `index.html`: page structure and the English copy
- `styles.css`: the design (colors and type at the top)
- `media.js`: the list of every photograph and clip on the site
- `main.js`: Spanish copy, language toggle, scroll motion, film viewer, inquiry form
- `assets/fonts/`: Fraunces and Instrument Sans, self-hosted (SIL Open Font License)
- `assets/lenis.min.js`: smooth scrolling (MIT License)
- `assets/video/hero.mp4`: an original light loop, used if the hero clip fails to load

## The page, in three acts

1. Dark: the hero film opens full screen and narrows to a frame as you scroll; the statement lights up word by word.
2. Light: the day in photographs (Morning, Ceremony, a pinned sideways Golden hour strip), then the studio and what it makes.
3. Dark: Night, Films, "Wherever you marry", how booking works, and the inquiry form.

## Before sharing the link

1. **Replace the placeholders.** All photos and clips are free-license stock (Unsplash, Pexels, Mixkit) loaded from their servers. They are not Monociclo's work. Swap each `src` in `media.js` for your own files in `assets/photos/` and `assets/video/`. Export photos at 2400px on the long edge, JPG quality around 80.
2. **Remove the `noindex` line** in the `<head>` of `index.html` once your own work is in, so search engines can list the site.
3. **Inquiry form.** Create a form at formspree.io and paste its URL into `data-endpoint` on the `<form>`. Until then the form opens the visitor's email app.
4. **Email.** Inquiries currently go to a temporary address (form `data-email` and the footer link). Replace it with the studio address when the domain is ready.
5. **Films.** Set `data-embed` on each film card to a YouTube or Vimeo embed URL to play your own film in the viewer.
6. **Studio copy.** Confirm the studio paragraphs are accurate.
7. **Budget ranges and Instagram link.** Adjust in `index.html`.

## Editing copy

English is in `index.html`. Spanish is in the `es` object at the top of `main.js`, matched by each element's `data-i18n` key. Change both together. `?lang=es` forces Spanish.
