# jinhuqi.github.io

Personal academic site for [Jinhu Qi](https://tonyqjh.github.io/jinhuqi.github.io/) — Ph.D. student in
Computer Science and Engineering at CUHK, working on long-context LLM agents,
verifiable planning evaluation, and agent harness engineering.

## Layout

```
_pages/          about (home), research, publications, projects, talks, teaching, cv
_publications/   one file per paper — front matter carries authors, venue, links
_portfolio/      one file per project — front matter carries date, tags, summary
_talks/          one file per talk
_teaching/       one file per course
_layouts/        base, home, page, item  (hand-written; no external theme)
assets/css/      main.scss — the whole design system, light + dark
files/           CV and research statement PDFs
```

Adding a paper means dropping a file in `_publications/` with the right front
matter; the listing page groups and sorts on its own. Same for projects — set
`featured: true` to put one in the top group, `false` to file it under earlier work.

## Local development

Requires Ruby 3+.

```bash
bundle install
bundle exec jekyll serve
# http://127.0.0.1:4000/jinhuqi.github.io/
```

## Notes

- `baseurl` is `/jinhuqi.github.io` because this is a project page, not a user
  page. If the repo is ever renamed to `TonyQJH.github.io`, set `baseurl: ""`
  and `url: https://tonyqjh.github.io` in `_config.yml`.
- The design lives entirely in `assets/css/main.scss` — CSS custom properties at
  the top control the palette for both colour schemes.
