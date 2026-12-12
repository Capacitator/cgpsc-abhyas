# CGPSC Abhyas · सीजीपीएससी अभ्यास

A free, standalone practice site for the **Chhattisgarh PSC State Service Preliminary Examination**.
No login, no server, no build step: plain HTML, CSS and JavaScript. Progress is saved in the browser.

## What it does

- **Practice by topic**: pick syllabus topics, answer one question at a time, see the answer and explanation at once.
- **Quick 10**: ten mixed questions for a five-minute break.
- **Mock tests**: full Paper 1 (100 questions, 2 hours, 200 marks, +2 / −2/3), half mocks, part-wise tests and a
  Paper 2 aptitude test, with timer, question palette, mark-for-review and topic-wise analysis afterwards.
- **Mistakes notebook**: every question answered wrong is collected; two correct answers in a row clear it.
- **Bookmarks**, Hindi / English / side-by-side display, keyboard shortcuts (1–4, arrows), backup and restore.

Questions are bilingual, have four options like the recent papers, and option order is shuffled on every attempt
(except where the order matters).

## Run it

Open `index.html` in a browser, or serve the folder:

```bash
python3 -m http.server 8020
```

To publish, enable GitHub Pages for this repository (branch `main`, folder `/`).

## Where things are

| Path | What |
|---|---|
| `index.html`, `css/`, `js/app.js` | the site |
| `data/questions.js` | the built question bank (generated, do not edit) |
| `content/verified/*.json` | checked question files, one per topic slice: edit these |
| `content/raw/*.json` | first drafts before checking |
| `tools/build_bank.py` | validates, de-duplicates and builds `data/questions.js` |
| `tools/validate_slice.py` | checks one question file |
| `docs/QUESTION_WRITING_GUIDE.md` | rules and JSON format for questions |
| `docs/PATTERN.md` | what the 2017–2025 papers look like: topic weights, formats |
| `docs/VERIFICATION.md` | how every question was checked, counts of drops and corrections, facts not web-verified |
| `analysis/pyq/` | transcribed real papers used to study the pattern (not shown on the site) |
| `analysis/research/` | dated, sourced fact sheets for current affairs and changeable Chhattisgarh facts |
| `papers/README.md` | where to download the original papers |

## Add or fix questions

1. Edit or add a file in `content/verified/` following `docs/QUESTION_WRITING_GUIDE.md`.
2. `python3 tools/validate_slice.py content/verified/<file>.json`
3. `python3 tools/build_bank.py`
4. Reload the site.

## Honest notes

- This is unofficial. The questions are original practice questions written on the pattern of the real papers;
  they are not the Commission's questions. The official papers and syllabus are at https://psc.cg.gov.in.
- Questions were drafted and cross-checked by AI models against public sources (two blind solves by different models,
  web checks of dated facts; see `docs/VERIFICATION.md`). Errors can remain:
  please open an issue with the question id (shown in the mistakes notebook) if you find one.
- Current-affairs questions show the date their fact was checked.

Base stylesheet: [Pico CSS](https://picocss.com) (MIT).
