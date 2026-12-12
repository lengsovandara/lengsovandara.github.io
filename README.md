# Sovandara LENG: Portfolio

A modern, minimal portfolio site with dark and light themes, built with plain HTML, CSS and JavaScript. It has no framework and no build step.

## Structure

```
index.html              Page content, SEO meta tags and structured data (JSON-LD)
css/style.css           Theme colors (dark + light) at the top, then components
js/main.js              Theme switch, mobile menu, active nav link, scroll reveal, typewriter, filter
assets/favicon.svg      Browser tab icon
assets/apple-touch-icon.png   Home-screen icon for phones
assets/og-image.png     1200×630 preview image shown when the link is shared
robots.txt              Tells search engines they may crawl the site
sitemap.xml             Lists the page for search engines
site.webmanifest        App name and icons for "Add to home screen"
```

## Site address

The site is set up for **https://lengsovandara.github.io**. That address is used in:

- `index.html` (canonical link, Open Graph, Twitter and JSON-LD tags)
- `sitemap.xml`
- `robots.txt`

To publish there, create a public GitHub repository named exactly `lengsovandara.github.io` under the GitHub account `lengsovandara`, push these files to it, and turn on Pages (Settings → Pages → deploy from the `main` branch). If you move to a different address later, replace `https://lengsovandara.github.io` in those three files.

## After you publish

1. Add the site to [Google Search Console](https://search.google.com/search-console) and submit `sitemap.xml`.
2. Check the share preview with LinkedIn's [Post Inspector](https://www.linkedin.com/post-inspector/).
3. Add the site URL to your LinkedIn profile (Contact info → Website). That link back helps Google connect the site to you.
4. When you change the content, update `<lastmod>` in `sitemap.xml`.

## Dark / light mode

- The top bar has a three-way picker: **System** (monitor icon), **Light** (sun) and **Dark** (moon).
- **System** is selected by default. It follows the visitor's device setting and switches live if they change it.
- When a visitor picks Light or Dark, the site remembers that choice in `localStorage`. Picking System again clears it.
- To change the colors, edit the `:root` (dark) and `:root[data-theme="light"]` blocks at the top of `css/style.css`.

## Customize

1. **Rotating words**: edit the `data-words` attribute on the `.rotating` span in the hero.
2. **Work cards**: copy an `<article class="project-card">` block. `data-category` is `web` (Software), `backend` (Infrastructure) or `tools` (Teaching).
3. **Experience**: copy a `<li class="timeline-item">` block.
4. **Avatar**: to use a photo, replace `<div class="avatar">…</div>` with `<img class="avatar" src="assets/me.jpg" alt="Sovandara LENG" width="300" height="300">`.
5. **Share image**: replace `assets/og-image.png` with any 1200×630 image.

## Run locally

Open `index.html` directly in a browser, or serve the folder:

```
python -m http.server 8000
```

## Deploy

The site is fully static, so you can deploy the folder as-is to GitHub Pages, Netlify, Vercel or Cloudflare Pages.
