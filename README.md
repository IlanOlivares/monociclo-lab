# Monociclo Lab

Wedding photography and film site for Ilan and Aldo. Plain HTML, CSS and JavaScript with no build step, ready for GitHub Pages.

## Files

- `index.html`: page structure and the English copy
- `styles.css`: the full design system (palette and type at the top)
- `main.js`: Spanish copy, language toggle, scroll-turned wheel, film players, inquiry form
- `assets/fonts/`: Bodoni Moda and Jost, self-hosted (SIL Open Font License)
- `assets/favicon.svg`: the wheel mark

## Before launch

1. **Inquiry form.** Create a free form at formspree.io, then paste its URL into `data-endpoint` on the `<form>` in `index.html`. Until then, the form opens the visitor's email app instead.
2. **Email.** Replace `hello@monociclolab.com` (form `data-email` and footer) with your real address.
3. **Photos.** Replace each `<div class="ph ...">` with `<img src="assets/photos/name.jpg" alt="..." loading="lazy">`. Export long edge 2400px, JPG quality around 80. Fill in the captions.
4. **Hero.** `assets/video/hero.mp4` is an original rendered loop of reception lights at dusk (ours to use, no licensing). Swap in your own 6 to 10 second square loop when you have one, under 4 MB, and update `hero.jpg` as its poster.
5. **Films.** Put a YouTube (`https://www.youtube-nocookie.com/embed/ID`) or Vimeo (`https://player.vimeo.com/video/ID`) URL in each `data-embed`.
6. **Studio copy.** Confirm the studio paragraphs (crew size, in-house editing) are accurate, add Aldo's last name, and replace the bracketed testimonial in both `index.html` (English) and `main.js` (Spanish). Use real words from real couples only.
7. **Budget ranges.** Adjust the options in the form to match your collections.
8. **Instagram.** Update the footer link.
9. **Share image.** Uncomment the `og:image` tag and add a 1200×630 photo.

## Editing copy

English is in `index.html`. Spanish is in the `es` object at the top of `main.js`, matched by each element's `data-i18n` key. Change both together. Visitors get Spanish automatically if their browser is set to Spanish; `?lang=es` forces it.

## Hosting on GitHub Pages

Push to a repository, then Settings > Pages > Deploy from branch `main`, root folder. For a custom domain, add a `CNAME` file containing the domain and point DNS at GitHub Pages.
