# Jinhu Qi · 齐金虎

Personal [academic website](https://jinhuqi.github.io/) for a Ph.D.
student at CUHK working on reliable LLM agents, conversational memory and
verifiable planning. Jekyll builds the pages, including the complete publication
list and citations. The fonts and illustrations are served locally.

## Maintaining the site

- Edit `_pages/about.md` for the short bio and `_data/news.yml` for news (newest
  month first). The three peaks link to `context`, `planning` and `verification`
  in `_pages/research.md`.
- `_data/citations.json` holds the last verified citation data for the
  [Scholar profile](https://scholar.google.com/citations?user=chfNrdYAAAAJ).
  The overall count is not necessarily the sum of the years.
  The `papers` keys match publication filenames; `id` is the part of
  `citation_for_view` after the colon. `null` is an unreported count, not zero.
- Add a paper in `_publications/` with a stable `/publication/YYYY-MM-DD-slug`
  permalink. Preserve the permalink when a preprint is accepted. Use `preprints`,
  `conferences` (including workshops) or `manuscripts` (journals) for `category`.
  Keep `authors` complete, comma-separated, with `**Jinhu Qi**` highlighted.
  The list, detail page, citation tags and BibTeX all use the same front matter.
  `paperurl` is the preferred reading link, followed by `doi` and `arxiv`.
  `selected` specifies homepage display order, starting at zero. Set `art`
  to the corresponding SVG filename. For accepted work with an arXiv version,
  `forthcoming: true` keeps the arXiv citation until proceedings are published.
- `_data/papers.yml` uses the same keys for bilingual takeaways, Chinese
  descriptions and the research galaxy. Give each work a unique short `label`
  and a `topic` ID from `_data/galaxy.yml`. The map lays out each topic
  automatically. List related labels in `related` only once per pair; these
  links represent shared themes, not citations. `award: Best Paper Award` in
  the publication front matter adds a gold ring without changing the topic.
- The UI language is remembered locally. `?lang=zh` and `?lang=en` override it.
  Chinese reading versions live in `_data/chinese.yml`, `_data/papers.yml` and
  `_includes/research-zh.html`. News, CV and menu translations sit beside the
  English data. The search index is built at `/site-index.json`.
- Share `/card/` at events. Its vCard is generated from public academic contact
  fields only. If the primary URL changes, regenerate `assets/art/contact-qr.png`
  with the absolute `/card/` URL and a four-module white quiet zone.
- Projects, talks and courses live in `_portfolio/`, `_talks/` and `_teaching/`.
  A `featured: true` project appears above earlier work.
- Layouts and shared components are in `_layouts/` and `_includes/`. Styling is
  in `assets/css/`, artwork in `assets/art/` and interactions in `assets/js/site.js`.
  The OFL licenses for Inter and Newsreader are included with the fonts.
  The journey uses the [Oregon](https://www.uoregon.edu/favicon.svg),
  [USC Viterbi](https://viterbischool.usc.edu/wp-content/uploads/2021/11/cropped-Site-Icon-300x300.jpg)
  and [CUHK](https://www.cuhk.edu.hk/sites/default/files/favicon-96x96_3.png)
  site marks to identify affiliations. The Hunyuan icon includes its MIT notice.

## Citation updates

The `Refresh citation snapshot` GitHub Actions workflow runs Mondays at 02:17 UTC
and can be dispatched manually. Google Scholar blocks requests from the runner,
so the scheduled job checks the [public alphaXiv profile](https://www.alphaxiv.org/@jinhu-qi)
for newer **aggregate** metrics. It verifies the linked Scholar ID, author,
source timestamp and year series. An older snapshot is ignored. A refused
request or changed response format fails closed without modifying any counts.
The visible source and date change with the data.

Per-paper counts have a separate date. To refresh them, open the public
Google Scholar profile, expand the full publication list and save the page
as HTML outside the repository. Run `bundle exec ruby _scripts/update-citations.rb /path/to/profile.html`.
This validates the author and every linked work ID before updating the JSON.
Check the diff and commit only `_data/citations.json`, never the source HTML.

The static sites render bundled data and check the source repository's public
JSON for newer values on the home and publications pages. No credentials are
needed by the browser. Before editing or releasing, pull any scheduled commits
with `git pull --ff-only`. Test the parser offline with
`bundle exec ruby _scripts/test-citations.rb`.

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
