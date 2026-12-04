# ce414-exam-prep

Study page for BYU CE 414 (Engineering Applications of GIS), Fall 2026: a study guide for each midterm and full practice exams in the real format. Plain HTML, CSS and JavaScript with no build step, built the same way as the GIS study hub on [My-Page](https://github.com/TheOnlyRealAgentP/My-Page) (`teach/gis/`) and using the same theme.

Live at https://theonlyrealagentp.github.io/ce414-exam-prep/. It's kept separate from harrisonpstewart.com on purpose: My-Page doesn't link to it, and the page asks search engines not to index it (`noindex` in `index.html`). It includes quiz questions from Dr. Ames's course site, the class slides and lab pages, and the course's Learning Suite reading quizzes, shared with permission. Slide and lab figures in `img/` are © Daniel P. Ames (slides CC BY 4.0, course site CC BY-NC-SA 4.0) and are credited under each figure on the page.

## Structure

```
index.html                  page shell: loads core, content, then the app
css/style.css               theme tokens (top of file) and base, same tokens as harrisonpstewart.com
css/exam.css                hub, guide and test styles from the GIS study hub, plus the exam pieces at the bottom
js/exam-core.js             EX.week()/EX.exam() registry, seeded random, buildExam(), buildDrill(), buildFromIds(), grade()
js/exam-gen.js              hand calculations with new numbers each test (IDW, RMSE, cut/fill, HAND, CSI, ...)
img/wNN/                    slide and lab figures used by questions
js/materials.js             the class slide decks and lab pages for weeks 1–12 (links to the course site)
js/lab-cards.js             each lab question's step and figure, for the flash cards
js/exam-app.js              hub, study guide, full exam, results, drill, slides-and-labs and viewer views

data/exam1.js, exam2.js     one file per midterm: format, dates, facts, hand-calc list, traps, questions per week
data/wNN.js                 one file per week: notes for the guide and that week's questions (see below)
validate.py / validate.mjs  check every content file: python validate.py   (or node validate.mjs)
favicon.svg                 same icon as harrisonpstewart.com
```

## What's on the page

- **Study guides** (`#/guide/1`, `#/guide/2`): exam facts, a section of notes per week, a hand-calculation list and the likely traps. `#/guide/1/w06` jumps to Week 6.
- **Full practice exam** (`#/exam/1`, `#/exam/2`): matches what the course says about the midterms: **100 multiple-choice questions, 1 point each, grouped by week, 3 hours, closed book.** One question at a time, a countdown clock, a question grid and flags. Answers show only after you submit. The exam in progress is saved in this browser, so a reload or a closed tab picks up where you left off, with the clock still running. When time runs out it submits itself.
- **Results** (`#/results/1`): score by week, every question with the right answer and explanation, and a drill of the ones I missed.
- **Drills** (`#/drill?w=6,7&n=20&seed=123456&instant=1`): any weeks, 10 to 50 questions or all of them (`n=all`), from all sources or one (`only=self-check`, `reading`, `slides` or `hand-calc`), with answers as you go or at the end. Same seed, same drill. Drills print with or without an answer key.
- **Slides and labs** (`#/materials`): every slide deck and lab handout for weeks 1–12, by week. They load in a frame straight from Dr. Ames's course site, so nothing is copied and they always match what's posted. The viewer (`#/view/w08-hand`) has previous/next, full screen and a link out to the course site.
- **Side by side** (`#/view/w08-hand?with=lab07`): a week's slides next to its lab. `?with=notes` puts that week's study-guide notes beside it instead.
- **Lab flash cards** (`#/cards/all`, `#/cards/w08`): every lab question for Labs 7–11 as a visual flip card. The front shows the lab step, the figure from that step of the lab page (loaded from the course site) and the what-if; the back shows what happens and why. "Again" sends a card to the back of the pile. `#/view/lab07?with=cards` puts the cards beside the lab page. `js/lab-cards.js` maps each question to its step and figure; it was made by matching each question's words to the figures' descriptions in that step of the lab page.
- **Hand-calc quiz** (`#/drill?w=8,9,10,11,12&n=all&only=hand-calc`): every hand calculation for an exam's weeks, with the equations given. Hand calculations are only here: `EX.onTests` keeps them (and the lab flash cards) off the full exams and all-sources drills.
- **All questions and answers** (`#/answers/1`, `#/answers/2`): every question for an exam's weeks with the right answer marked and the reason, filterable by source and searchable. Prints.
- **Missed last time**: every exam and drill records, in this browser only, whether you got each question right. Each exam card offers a drill of the questions whose last answer was wrong, and a new full exam puts the questions you've seen least first, so back-to-back exams overlap as little as the bank allows. A saved exam keeps its list of question ids, so its results still rebuild exactly after the bank grows.

## How the full exam picks questions

The course gives the format but not how many questions come from each week, so each exam file has a `target` per week that adds to 100 (Exam 1: 12–16 per week; Exam 2: 22 each for Weeks 8, 11 and 12, 24 for Week 9 and 10 for Week 10, since the class was told the exam leans on HAND, interpolation and shortest paths). A week with too few questions gives its extra places to the other weeks, one at a time, so the total stays at 100. An exam file can also rank the sources with `prefer` (Exam 2: self-check, then slides, then reading, because the exam leans on the QR-code quizzes); those are picked first. After that, questions with four choices come first, since every real question has four. Some quiz questions have two or three.

## Question sources

Every question has `from` and `source`:

- `self-check`: Dr. Ames's self-check quizzes on the course site (byu-hydroinformatics.github.io/ce414-gis-applications), with his explanations.
- `reading`: my Learning Suite reading quizzes, from my own submitted attempts (Quizzes 1, 4, 6, 7, 8, 9 and 10). Quizzes 2, 3 and 5 had no attempt to review. None of Quizzes 7 to 10 has a figure.
- `slides`: the "Discuss with a Neighbor" / "What Do You Think?" questions in the Week 8–12 decks, with the figure from the slide and the answer reasoning from the speaker notes. `slide: "w08-hand#20"` names the deck (an id in `js/materials.js`) and slide number; a "Show the slide" box opens that slide in place.
- `lab`: lab what-ifs for Labs 7–11: the warnings and "Check the result" boxes on each lab page (the mistakes that change an answer with no error message), plus "what happens if you skip or change this step" questions built from each step and sensitivity run, with the page's own numbers. They are flash cards only (`#/cards/all`): `EX.onTests` in `exam-core.js` keeps them off every practice exam and drill.
- `hand-calc`: hand calculations written for this guide. A `{ type: "gen", gen: "idw" }` question is generated by `js/exam-gen.js` with new numbers on every test (seeded, so a test code repeats exactly); its wrong choices are the usual slips. Like Dr. Ames's exams, each hand calculation gives you its equations: an `eq: ["..."]` list on the question, shown in a "Given" box under the prompt.

Two questions that ask the same thing (a self-check question and the Learning Suite question built from it, say) share a `same` tag, and a test never includes both. A question can carry a `figure: { src, alt, credit }`.

## Editing content

Each week is one file in `data/` that calls `EX.week({...})`:

```js
EX.week({
  id: "w06", num: 6, exam: 1,
  title: "Watersheds", reading: "Ch. 10 review", lab: "Lab 5",
  blurb: "One line for the week card.",
  notes: ["A guide bullet", { text: "A bullet with children", sub: ["child", "child"] }],
  questions: [
    { id: "w06-q01", from: "self-check", source: "Self-check quiz: Which Way Does Water Go?",
      type: "mc", prompt: "...", detail: "optional context line", choices: ["...", "..."], answer: 1, explain: "..." },
    { id: "w06-q20", from: "reading", source: "Learning Suite Reading Quiz 6",
      type: "tf", prompt: "...", answer: false, explain: "..." }
  ]
});
```

- `answer` is the index of the right choice for `mc`, or `true`/`false` for `tf`. Choices are shuffled on every test, so don't write "all of the above".
- Notes and prompts take `**bold**`, `*italic*` and `` `code` ``.
- After editing, run `python validate.py`.

## Run locally

Open `index.html` in a browser, or:

```bash
python -m http.server 8000
# open http://localhost:8000
```

Saved progress (the exam in progress, last results, drill scores) lives in the browser's local storage under `ce414:` keys, so it stays on the machine and browser you used.

## Deploy to GitHub Pages

1. Push to `main`.
2. Repo **Settings → Pages → Build and deployment → Source: Deploy from a branch**, branch `main`, folder `/ (root)`.
3. The site appears at `https://theonlyrealagentp.github.io/ce414-exam-prep/`. `.nojekyll` makes Pages serve the files as they are.

## License

Not licensed for reuse. Shared with permission; the self-check quiz questions and explanations belong to Dr. Ames's CE 414 course, and the reading-quiz questions come from the course's Learning Suite quizzes. My own notes and code are © 2026 Harrison Stewart.
