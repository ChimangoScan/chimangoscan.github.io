# chimangoscan-page

Project page for the paper *Vulnerabilities, Secrets and Misconfiguration in the
Highest-Exposure Docker Hub Images* (Kapelinski, Machado and Kreutz,
[arXiv:2608.02669](https://arxiv.org/abs/2608.02669)).

**Live:** <https://chimangoscan.github.io/chimangoscan-page/>

Hand-written HTML and CSS. No framework, no build step, no external requests: the
page uses system font stacks and every asset is local, so it renders identically
offline and behind a strict content policy.

| File | What it is |
|---|---|
| `index.html` | The page. Every number on it comes from the paper's LaTeX source. |
| `style.css` | All styling. The accent system is the paper's own six-level severity scale. |
| `og.html` | Source of the link-preview card, rendered at 1200x630. |
| `og.png` | The rendered card, referenced from the Open Graph tags. |
| `favicon.svg` | Layer-stack mark. |

## Related repositories

- [`ChimangoScan/chimangoscan`](https://github.com/ChimangoScan/chimangoscan) — the
  reproduction artifact for this paper: crawl, layer graph, six-scanner scan, and the
  scripts that regenerate every figure and table.
- [`ChimangoScan/chimango-baseline`](https://github.com/ChimangoScan/chimango-baseline) —
  the companion uniform random-sample study, run on the same pipeline and crawl.

## Editing

Serve the directory and open it; there is nothing to build.

```sh
python3 -m http.server 8080
```

## License

The page content summarises the paper by the same authors. Code in this repository is
MIT licensed.
