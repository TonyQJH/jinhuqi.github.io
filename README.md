# Jinhu Qi · 齐金虎

Personal [academic website](https://jinhuqi.github.io/) for a Ph.D.
student at CUHK working on reliable LLM agents, conversational memory and
verifiable planning. Jekyll builds the pages, including the complete publication
list and citations. The fonts and illustrations are served locally.

## Maintaining the site

- Edit `_pages/about.md` for the short bio and `_data/news.yml` for news (newest
  month first). The three peaks link to `context`, `planning` and `verification`
  in `_pages/research.md`.
- `_data/citations.yml` is a dated snapshot of the [Scholar profile](https://scholar.google.com/citations?user=chfNrdYAAAAJ).
  Copy the total, both indices and each year's bar independently. Scholar's
  overall count is not necessarily the sum of the displayed years.
- Add a paper in `_publications/` with a stable `/publication/YYYY-MM-DD-slug`
  permalink. Preserve the permalink when a preprint is accepted. Use `preprints`,
  `conferences` (including workshops) or `manuscripts` (journals) for `category`.
  Keep `authors` complete, comma-separated, with `**Jinhu Qi**` highlighted.
  The list, detail page, citation tags and BibTeX all use the same front matter.
  `paperurl` is the preferred reading link, followed by `doi` and `arxiv`.
  `selected` specifies homepage display order, starting at zero. Set `art`
  to the corresponding SVG filename. For accepted work with an arXiv version,
  `forthcoming: true` keeps the arXiv citation until proceedings are published.
- Projects, talks and courses live in `_portfolio/`, `_talks/` and `_teaching/`.
  A `featured: true` project appears above earlier work.
- Layouts and shared components are in `_layouts/` and `_includes/`. Styling is
  in `assets/css/`, artwork in `assets/art/` and interactions in `assets/js/site.js`.
  The OFL licenses for Inter and Newsreader are included with the fonts.

## Curriculum vitae

The web and print editions share `_pages/cv.md`, `_layouts/cv.html` and
`assets/css/cv.css`. The CV uses publication permalinks, not duplicate copies of
titles or venues. After editing the data, update `updated` in `_pages/cv.md`
and run `bundle exec ruby _scripts/build-cv.rb`. It prints the two-page A4 PDF
with Chrome. Outside macOS, set `CHROME` to the browser executable. Check the
page breaks and links in `files/Jinhu_Qi_CV.pdf` before publishing.

## Local development

Use a recent Ruby with Bundler. No Node build step is required.

```bash
bundle install
bundle exec jekyll serve
# http://127.0.0.1:4000/jinhuqi.github.io/
```

## Publishing

The primary site is [jinhuqi.github.io](https://jinhuqi.github.io/), served from
the [organization's Pages repository](https://github.com/jinhuqi/jinhuqi.github.io).
This repository remains the Jekyll source. `primary_url` is used for sharing,
canonical metadata and the CV. `url` and `baseurl` in `_config.yml` are the
original project deployment's settings; keep its `/jinhuqi.github.io` prefix.

Pushing `master` updates the [original project site](https://tonyqjh.github.io/jinhuqi.github.io/).
The [previous root site](https://github.com/TonyQJH/TonyQJH.github.io) and
the new organization site use static builds. Both legacy sites send visitors
to the corresponding primary page, retaining queries and section anchors.
The rendered pages also work without JavaScript.

```bash
# Once, in a fresh source checkout
gh repo clone jinhuqi/jinhuqi.github.io local/jinhuqi.github.io
gh repo clone TonyQJH/TonyQJH.github.io local/tonyqjh.github.io

# Build both from the same source revision
git -C local/jinhuqi.github.io pull --ff-only
git -C local/tonyqjh.github.io pull --ff-only
bundle exec ruby _scripts/build-root.rb
bundle exec ruby _scripts/build-root.rb TonyQJH
git -C local/jinhuqi.github.io status --short
git -C local/tonyqjh.github.io status --short
```

Review, commit and push `main` in each output checkout, publishing the primary
site first. The script uses an empty `baseurl`, includes only site assets,
linked images and the two public downloads, and writes `.nojekyll`. Do not edit
generated files by hand.
