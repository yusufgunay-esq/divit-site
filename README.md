<p align="center">
  <img src="assets/img/logo.svg" alt="divit" width="210">
</p>

<p align="center">
  <b>A calm, offline writing desk for Windows.</b><br>
  You write markdown; the screen shows prose, never markup.<br>
  Select a word and real color appears.
</p>

<p align="center">
  <a href="https://apps.microsoft.com/detail/9PMPC54QC459"><b>Get it on Microsoft Store</b></a>
  &nbsp;·&nbsp;
  <a href="https://yusufgunay-esq.github.io/divit-site/">Website</a>
  &nbsp;·&nbsp;
  <a href="https://yusufgunay-esq.github.io/divit-site/tr/">Türkçe</a>
</p>

<p align="center">
  <a href="assets/img/renk-en.webp"><img src="assets/img/renk-en.webp" alt="Selecting a word raises the color bar" width="720"></a>
</p>

## Why people keep it open

- **Prose, not source.** Headlines look like headlines, lists flow like lists. The markdown braces never show on screen.
- **Color without syntax.** Select text, tap one of five dots. The red square in the logo is the only accent in the app, on purpose.
- **Your files, your folder.** Plain `.md` files, no account, no cloud, no lock. It writes with the network cable unplugged.
- **Quiet by default.** It follows the Windows theme and never interrupts with modals or setup wizards.

## Screens

| | |
|---|---|
| <img src="assets/img/bant-en.webp" alt="Screenplay mode"><br><sub>Screenplays: .fountain in, .fountain out</sub> | <img src="assets/img/yaz-en.webp" alt="Book mode"><br><sub>Books: each document keeps its own typeface</sub> |
| <img src="assets/img/koyu.webp" alt="Dark theme"><br><sub>Dark: follows Windows, one click to switch</sub> | <img src="assets/img/dosya-en.webp" alt="Chapter outline"><br><sub>Long documents: chapters listed beside the page</sub> |

## What is in the box

Turkish, English, German, Spanish, French, Arabic (right to left), Japanese and Korean interface · import and export `.docx` and `.odt`, export PDF · per-file version history · Turkish spell check that leaves proper nouns alone · image paste straight into the document · voice dictation on F8 · working folder strip · Windows 10 and 11 · one-time purchase, no subscription, no tracking.

## About this repository

This is the source of the official website, served by GitHub Pages from `main`. No framework, no build step, no tracking.

```
index.html          English home page (primary, x-default)
tr/index.html       Turkish home page
privacy.html        privacy (EN)      tr/gizlilik.html  privacy (TR)
404.html            not found page (absolute /divit-site/ paths)
assets/stil.css     one stylesheet, brand tokens from the app's marka/MARKA.md
assets/site.js      live writing field, selection color bar, reveals
assets/fonts/       self-hosted Lato + Newsreader (latin, latin-ext)
assets/img/         brand svg, app screenshots (webp), og.png
robots.txt sitemap.xml llms.txt
```

English is the primary language at the root; Turkish mirrors it under `/tr/` with `hreflang` pairs.


- The hero is a real writing surface: visitors type into it, and selecting text raises the same five colors the app shows (`CUBUK_RENKLERI` in the app's `src/app.js`).
- Screenshots come from the app repository (`divit/magaza/goruntuler/`); regenerate the webp set with `python araclar/gorsel-kirp.py <goruntuler> assets/img` when the store art changes.
- Absolute URLs in canonical, hreflang, sitemap, robots and the OG tags point at the GitHub Pages address. Connecting a custom domain (e.g. `divit.app`) means updating those, plus the paths in `404.html`.
- Local preview: any static server, e.g. `npx serve .`

## License

Site content, design and brand marks are All Rights Reserved. The Divit app itself is closed source and distributed through the Microsoft Store.
