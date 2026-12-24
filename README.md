# Jinhu Qi · 齐金虎

Personal [academic website](https://tonyqjh.github.io/) for a Ph.D.
student at CUHK working on reliable LLM agents, conversational memory and
verifiable planning. Jekyll builds the pages, including the complete publication
list and citations. The fonts and illustrations are served locally.

## Maintaining the site

- Edit `_pages/about.md` for the short bio and `_data/news.yml` for news (newest
  month first). The three peaks link to `context`, `planning` and `verification`
  in `_pages/research.md`.
- Add a paper in `_publications/` with a stable `/publication/YYYY-MM-DD-slug`
  permalink. Preserve the permalink when a preprint is accepted. Use `preprints`,
  `conferences` (including workshops) or `manuscripts` (journals) for `category`.
  Keep `authors` complete, comma-separated, with `**Jinhu Qi**` highlighted.
  The list, detail page, citation tags and BibTeX all use the same front matter.
  `paperurl` is the preferred reading link, followed by `doi` and `arxiv`.
  Add `selected: 1` (or another display order) and `art: cca.svg` to feature it.
- Projects, talks and courses live in `_portfolio/`, `_talks/` and `_teaching/`.
  A `featured: true` project appears above earlier work.
- Layouts and shared components are in `_layouts/` and `_includes/`. Styling is
  in `assets/css/`, artwork in `assets/art/` and interactions in `assets/js/site.js`.
  The OFL licenses for Inter and Newsreader are included with the fonts.

## Local development

Use a recent Ruby with Bundler. No Node build step is required.

```bash
bundle install
bundle exec jekyll serve
# http://127.0.0.1:4000/jinhuqi.github.io/
```

## Publishing

This is the source repository. Pushing `master` updates the
[original project site](https://tonyqjh.github.io/jinhuqi.github.io/). Its
`baseurl` must stay `/jinhuqi.github.io` for existing links. Both deployments
use the short user-domain URL as the canonical address in production.

The [user site](https://github.com/TonyQJH/TonyQJH.github.io) is a separate
static deployment. To refresh it after a source change:

```bash
# Once, in a fresh source checkout:
gh repo clone TonyQJH/TonyQJH.github.io local/tonyqjh.github.io

# Each release, from the source checkout:
git -C local/tonyqjh.github.io pull --ff-only
bundle exec ruby _scripts/build-root.rb
git -C local/tonyqjh.github.io status --short
# Review the generated changes before committing.
git -C local/tonyqjh.github.io add -A
git -C local/tonyqjh.github.io commit -m "Refresh site from $(git rev-parse --short HEAD)"
git -C local/tonyqjh.github.io push origin main
```

The script builds with an empty `baseurl`, includes the site assets, linked
images and the two public downloads, and writes `.nojekyll`. The output
checkout is for generated files only; never edit the website there.
