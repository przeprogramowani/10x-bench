# /examples — case study page

`https://10xbench.ai/examples` lists case studies of the model evaluations we
run on the przeprogramowani-edu bench instance
(`przeprogramowani/przeprogramowani-edu-bench`). It uses the /kit page's look
(shared styles in `src/styles/kit.css`) and sits in the top navigation.

- `src/pages/examples.astro` — the list of case studies: one card per job
  (takeaway, two charts, the pick) and "How we test".
- `src/pages/examples/[slug].astro` — one case study per job at
  `/examples/<slug>/`: takeaway, charts, tip, tasks; rejections, certainty and
  method folded under a "details" toggle.
- `src/data/examples.json` — the content. Each entry of `studies` is one job
  (`slug`, `job`, `job_lead`, `takeaway`, `tip`, models, tasks, rejections,
  certainty, method); `models[0]` is the pick. `how` is the three-step method
  shown on the list; `next` (what is coming) is kept but not shown. `tone` is `teal`, `fuchsia` or
  `amber`. Keep the copy short and about value: what the team gets, not how
  the benchmark works.
- `src/components/examples/Bars.astro` — the two charts (usable results, cost
  per usable result); `Reveal.astro` — reveal-on-scroll;
  `src/styles/examples.css` — shared styles.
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
