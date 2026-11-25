# TeamField project page

Static project page for *TeamField: Reinforcement Learning for Humanoid Teams with Cooperative Motion Fields*.
Plain HTML, CSS and JavaScript with no build step, served as is by GitHub Pages.

## Layout

```
index.html              the page
static/css/style.css    styles
static/js/main.js       video gallery, twist illustration, result charts
static/images/          figures (rendered from the paper's PDF figures), favicon, link-preview image og.jpg
static/videos/          22 comparison videos (H.264, 1920x1080)
static/posters/         one frame per video, shown before it plays
static/thumbs/          gallery thumbnails (TeamField's panel of each video)
.nojekyll               tells GitHub Pages to serve the files without Jekyll
```

External resources: the Inter font (Google Fonts) and KaTeX 0.16.11 (jsDelivr) for the equations.

## Preview locally

```bash
python3 -m http.server 8000
```

Then open http://localhost:8000.

## Before publishing

Every place to edit is marked `EDIT` in `index.html`:

- authors, their links, and affiliations;
- the resource buttons (Paper, Supplementary, Code, CarryBench): replace a `<span class="btn is-soon">` with `<a class="btn" href="...">` once the link exists;
- the BibTeX entry;
- the venue line, which stays out until the paper is accepted;
- the two link-preview image URLs (`og:image`, `twitter:image`) in the head, which need absolute URLs once the page has its address.

## Publish with GitHub Pages

1. Create a public repository (for example `TeamField`) and push this folder to its `main` branch.
2. In the repository, open Settings, then Pages, and choose "Deploy from a branch" with `main` and `/ (root)`.
3. The page appears at `https://<user>.github.io/<repository>/` after a minute or two.

The videos are about 81 MB in total, well below GitHub's limits (100 MB per file, 1 GB per Pages site).

## Credits

The layout follows academic project pages such as [Nerfies](https://nerfies.github.io).
