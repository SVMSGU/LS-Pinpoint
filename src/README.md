# LS Pinpoint source

Question banks and build files for the LS Pinpoint quiz and reports.

- `t1/`, `t4/`, `t5/`: question banks. Each `lN.js` holds concepts ("ladders"), each with Recall (R), One step (O) and Multi-step (M) items. The correct option is listed first; the build shuffles options.
- `quiz-template.html`: student quiz page.
- `strategist-template.html`: report page. Built twice: table only (FULL false) and full version (FULL true).
- `style.css`: shared styles.
- `build.js`: run `node build.js` to write `site/index.html`, `strategist.html` and `strategist-full.html`. It stops if an item is malformed or contains a dash.
- `btest.js`: browser test of the full quiz and report flow (needs Playwright and Chrome).
- `brief.md`, `brief-other.md`, `review-ladder.md`: drafting and review rules for new concepts.

## Publish after a rebuild
- `site/index.html` goes to the repo root `index.html`.
- `strategist.html` goes to `report-83ee2be8/index.html` (strategists, table only).
- `strategist-full.html` goes to `report-0153e6cd-full/index.html` (Dr. Azziz, full report).

Keep ids stable when editing items: student result codes refer to concept ids.
