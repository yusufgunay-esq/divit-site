# divit — official website

Static product site for [Divit](https://apps.microsoft.com/detail/9PMPC54QC459), a calm, offline writing desk for Windows. Served by GitHub Pages from the root of `main`. No framework, no build step, no tracking.

Live: https://yusufgunay-esq.github.io/divit-site/

## Layout

```
index.html          Turkish home page
en/index.html       English home page
gizlilik.html       privacy (TR)
en/privacy.html     privacy (EN)
404.html            not found page (absolute /divit-site/ paths)
assets/stil.css     single stylesheet, brand tokens from marka/MARKA.md
assets/site.js      live demo field, selection color bar, reveals
assets/fonts/       self-hosted Lato + Newsreader (latin, latin-ext)
assets/img/         brand svg, screenshots (webp), og.png
robots.txt sitemap.xml llms.txt
```

The hero is a real writing surface: the visitor types into it, selecting text
raises the same color row the app shows (five colors from `CUBUK_RENKLERI` in
the app's `src/app.js`). Everything else on the page stays quiet.

## Conventions

- Brand colors: paper `#FAF8F4`, ink `#1B1A17`, cinnabar `#D6482C` (dot and accent only).
- Turkish is the primary language (`x-default`); English mirrors it under `/en/` with `hreflang` pairs.
- Screenshots come from `divit/magaza/goruntuler/` in the app repository; regenerate webp at 2000 px when the store art changes.
- Absolute URLs in canonical/hreflang/sitemap/robots point at the GitHub Pages URL. If a custom domain (e.g. `divit.app`) is connected, update those five places and the paths in `404.html`.

## Local preview

```
node <gunay-studio>/skills/tasarim/scripts/serve.mjs .
```

## License

See `LICENSE`. Site content and source are All Rights Reserved; the app is closed source and distributed via the Microsoft Store.
