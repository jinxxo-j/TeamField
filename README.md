# TeamField project page

Static project page for *TeamField: Reinforcement Learning for Humanoid Teams with Cooperative Motion Fields*.
Plain HTML, CSS and JavaScript with no build step, served as is by GitHub Pages.

## Layout

```
index.html              the page
static/css/style.css    styles
static/js/main.js       video gallery with its time bar, result charts
static/images/          figures (rendered from the paper's PDF figures), favicon, link-preview image og.jpg
static/videos/          22 comparison videos (H.264, 1920x1080)
static/posters/         one frame per video, shown before it plays
static/thumbs/          gallery thumbnails (TeamField's panel of each video)
tools/serve.py          local preview server that answers range requests, as GitHub Pages does
.nojekyll               tells GitHub Pages to serve the files without Jekyll
```

External resources: the Inter font (Google Fonts) and KaTeX 0.16.11 (jsDelivr) for the equations.

The time bar under the player moves all four panels of a video through time. Its marks come from `ev` in each entry of
`VIDEOS` in `static/js/main.js`: the times (s) at which the Contact labels of TeamHOI, HumanoidPF and HOTICE and the
Success label of TeamField first appear in that clip, read from its frames. Update them if a clip is replaced.

## Preview locally

```bash
python3 tools/serve.py
```

Then open http://localhost:8000. `python3 -m http.server` also serves the page, but it ignores range requests, so the
browser cannot seek in a video it has not fully loaded and the time bar stalls.

## Before publishing

Every place still to edit is marked `EDIT` in `index.html`:

- the resource buttons (Paper, Code, CarryBench): replace a `<span class="btn is-soon">` with `<a class="btn" href="...">` once the link exists. The Paper button keeps its "under review" badge, which names no venue, until the paper is accepted. The arXiv button links to https://arxiv.org/abs/2612.01924;
- the BibTeX entry, which cites the arXiv version (arXiv:2612.01924) until the proceedings entry exists;
- the venue line, which stays out until the paper is accepted; when it goes in, the Paper button's "under review" badge comes out.

Author names can link to homepages: wrap a name in `<a href="...">`. The link-preview tags in the head (`og:url`, `og:image`, `twitter:image`) point at `https://jinxxo-j.github.io/TeamField/` and must change if the page moves.

## Publish with GitHub Pages

The repository `jinxxo-j/TeamField` keeps this page on the `website` branch and the paper description, later the code, on `main`. It starts private, with Pages off.

1. Push the finished page to `website`.
2. In the repository, open Settings, then General, and under "Danger Zone" change the visibility to Public. The whole history of both branches becomes public with it.
3. Open Settings, then Pages, and choose "Deploy from a branch" with `website` and `/ (root)`.
4. The page appears at `https://jinxxo-j.github.io/TeamField/` after a minute or two.

The videos are about 81 MB in total, well below GitHub's limits (100 MB per file, 1 GB per Pages site).

## Credits

The layout follows academic project pages such as [Nerfies](https://nerfies.github.io).
