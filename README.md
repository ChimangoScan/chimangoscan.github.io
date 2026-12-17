# chimangoscan-page

Project page for the paper *Vulnerabilities, Secrets and Misconfiguration in the
Highest-Exposure Docker Hub Images* (Cristhian Kapelinski, Beatriz Machado and Diego Kreutz,
[arXiv:2608.02669](https://arxiv.org/abs/2608.02669)).

**Live:** <https://chimangoscan.github.io/chimangoscan-page/>

The page is drawn as an engraved genealogical chart in the ChimangoScan colours. The opening
is a 3D tree rendered with an engraving shader: `alpine` is the ancestor image, the images
built on it are the branches and containers, and a flaw in its `zlib` layer runs up in red
ink to the part of the family that inherited it. Each chapter below has its own animated
figure. English is the primary language, with Portuguese and Spanish from the top bar.

Hand-written HTML, CSS and JavaScript. No framework, no build step and no external
requests: fonts and libraries are served from this repository.

| Path | What it is |
|---|---|
| `index.html` | The page, in English. Every number on it comes from the paper. |
| `css/site.css` | Paper, ink, typography and layout. |
| `js/fatos.js` | Every number and link used on the page, each with its place in the paper. |
| `js/textos.js` | The page text in Portuguese and Spanish. |
| `js/app.js` | Language switch, counters, video, authors, citation, and the chapter loader. |
| `js/arvore.js` | The engraved 3D tree of the opening (three.js and custom shaders). |
| `js/cap-*.js`, `css/cap-*.css` | One animated figure per chapter, loaded when it comes near the screen. |
| `js/icones.js` | Lucide icons (ISC) and profile marks (Simple Icons CC0, Font Awesome Free CC BY 4.0, Academicons SIL OFL 1.1). |
| `vendor/` | three.js 0.171.0 (MIT) and GSAP 3.13.0 with ScrollTrigger, DrawSVGPlugin and MotionPathPlugin (GSAP standard license). |
| `fonts/` | EB Garamond and Courier Prime (SIL Open Font License). |
| `assets/video/` | The paper's explainer video in English, Portuguese and Spanish, with captions. |
| `assets/logos/` | ChimangoScan and UNIPAMPA marks. |

## Related repositories

- [`ChimangoScan/chimangoscan`](https://github.com/ChimangoScan/chimangoscan), the
  reproduction artifact for this paper: crawl, layer graph, six-scanner scan, and the
  scripts that regenerate every figure and table.
- [`ChimangoScan/os-census`](https://github.com/ChimangoScan/os-census) and
  [`ChimangoScan/chimango-baseline`](https://github.com/ChimangoScan/chimango-baseline),
  the companion SBSeg 2026 studies run on the same pipeline.

## Editing

Serve the directory over HTTP and open it; there is nothing to build. The page loads
ES modules, so opening `index.html` straight from the disk does not work.

```sh
python3 -m http.server 8080
```

## License

The page content summarises the paper by the same authors. Code in this repository is
MIT licensed; the bundled fonts and libraries keep their own licenses, listed above.
