# Pickled Pixel

Website for [pickledpixel.co](https://pickledpixel.co). ED SPENCER LTD, trading as Pickled Pixel.

The homepage is the FWRAP landing page. Static HTML and CSS, with no build step.

## Preview

From this folder:

```sh
python3 -m http.server 8765
```

Open [http://127.0.0.1:8765/](http://127.0.0.1:8765/). Use the server rather than opening `index.html` directly, so paths like `/fwrap/` resolve.

## Pages

| URL | File |
| --- | --- |
| `/` | `index.html` |
| `/fwrap/` | `fwrap/index.html` |
| `/about/` | `about/index.html` |
| `/contact/` | `contact/index.html` |
| missing pages | `404.html` |

Shared look is `css/styles.css`. The header and footer are repeated in each HTML file, so a nav change needs the same edit in each one.

The header jar is `brand/mark.png`. The homepage screenshot is `brand/fwrap-macos.png`. The tab icon is `favicon.svg`.

The macOS download button points at `releases/latest/download/FWRAP.zip` on this repository. GitHub redirects that address to the zip on the latest release, so the filename on each release must stay `FWRAP.zip`. The zip is too large to store in this folder: Cloudflare Pages rejects files over 25 MiB.

## Add another tool

1. Copy `fwrap/` to a new folder with its own `index.html`.
2. Add the link to the header and footer on every page.
3. Add a block on the homepage, and a line in `sitemap.xml`.

## Publish

Point the host at this folder. No build command.

Page metadata uses `https://pickledpixel.co` as the canonical host. FWRAP’s README already links to `https://www.pickledpixel.co/`, so redirect one host at the other once DNS is live. Cloudflare Pages, Netlify, and GitHub Pages will all serve `404.html` for missing paths.

This folder is ready to attach to a git remote. Nothing has been committed.
