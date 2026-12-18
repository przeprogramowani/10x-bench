# /10xworkflow — model evaluation results

`https://10xbench.ai/10xworkflow/` shows the current executive results page
from the przeprogramowani-edu bench instance (`przeprogramowani/przeprogramowani-edu-bench`).
The page grows as models and tasks are added there.

Files, all static and self-contained (served as-is from `public/`):

- `public/10xworkflow/index.html` — the latest page. Replace it on every
  refresh.
- `public/10xworkflow/<yyyy-mm>-<milestone>/index.html` — a frozen copy for
  each closed milestone, so links to an earlier decision keep working.
  `2026-12-research/` is the first: codebase research, Gemini 4 Neon vs
  Claude Opus 5.5 (3 tasks × 3 attempts each).

## Refreshing the page

Render it with the instance's bench-analysis skill, from a clean checkout of
the instance's `main`:

```bash
node .claude/skills/bench-analysis/summarize.mjs --root . --environment-verified \
  --exec index.html --editorial reports/<decision>.editorial.json --lang en
```

Copy the result to `public/10xworkflow/index.html`. When a milestone closes,
also copy it to its own `public/10xworkflow/<yyyy-mm>-<milestone>/` folder and
add a line above. Pushing to `master` deploys the site.
