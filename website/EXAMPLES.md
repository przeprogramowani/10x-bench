# /examples — case study page

`https://10xbench.ai/examples` is a case study of the model evaluations we
run on the przeprogramowani-edu bench instance
(`przeprogramowani/przeprogramowani-edu-bench`). It uses the /kit page's look
(shared styles in `src/styles/kit.css`) and sits in the top navigation.

- `src/pages/examples.astro` — the page.
- `src/data/examples.json` — its content. `studies[0]` is the featured study
  (the hero and the first set of sections); every later study is shown below
  it, as interim results when its `status` is `"in progress"`, otherwise with
  its headline and summary. Every study is listed under Milestones.
  `next` lists what is coming. Studies take any number of models; `tone` is
  `teal`, `fuchsia` or `amber`.
- `src/components/examples/StudySections.astro` — one study's sections.
- `public/examples/<yyyy-mm>-<milestone>/index.html` — the full executive
  report of each closed milestone, frozen, linked as "Full report".
  `2026-12-research/`: codebase research, Gemini 4 Neon vs GLM 5.4 vs Claude
  Opus 5.5. `2026-12-planning/`: implementation planning, Gemini 4 Neon vs GLM
  5.4 vs Claude Opus 5.5.

## Adding models, tasks or a milestone

1. Render the report in the instance, from a clean checkout of its `main`:

   ```bash
   node .claude/skills/bench-analysis/summarize.mjs --root . --environment-verified \
     --exec index.html --editorial reports/<decision>.editorial.json --lang en
   ```

2. Copy it to `public/examples/<yyyy-mm>-<milestone>/index.html`.
3. Put the study first in `src/data/examples.json`, with the numbers from
   that report, and update `next`.

Pushing to `master` deploys the site.

The page used to live at `/10xworkflow`; `public/_redirects` sends old links
to `/examples/`.
