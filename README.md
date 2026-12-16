# GK Practice Sheet

A free, mobile-first GK and current affairs quiz for Indian competitive exams: **SSC, Banking, RRB and MBA entrances** (XAT, SNAP, CMAT, MAT GK sections and interviews).

**Live site:** https://rimarusama.github.io/gk-practice-sheet/

**CAT practice:** https://rimarusama.github.io/gk-practice-sheet/cat/ — timed VARC, DILR and QA sections in the CAT pattern (+3/−1 MCQ, TITA), with worked solutions. Questions are original, in `cat/index.html`.

Nearly **1,000 standard GK questions** at three levels (easy, medium and hard, including exam-style statement, match-the-following and assertion–reason questions), and new current affairs questions **every morning**. Each fact is checked against at least two news reports, and every question links to one of its sources.

---

## Features

| Feature | What it does |
|---|---|
| **Exam filter** | Show only questions relevant to SSC, Banking, RRB or MBA, or all of them. |
| **Level filter** | Practise only easy, medium or hard questions, or all levels. |
| **Once-a-week repeats** | A question you have seen does not come back for 7 days, so sets stay fresh. |
| **Weekly review** | Questions you last saw a week or more ago come back for revision, your mistakes first. |
| **Daily 10** | A fresh set every day: up to 3 recent current affairs plus standard GK. Everyone taking the same exam gets the same set that day. |
| **Current affairs** | Practise the last 7 days, a whole month or a single day, all together or by category (Economy & Banking, Government & Polity, International, Reports & Indices, Defence, Science & Tech, Sports, Awards, Appointments, States, Environment). |
| **Mock test** | 25 questions in 15 minutes, exam-style: answers stay hidden until you submit, you can jump between questions, and each wrong answer costs ¼ mark. |
| **Mixed 25** | 25 random questions across every topic. |
| **Practise by topic** | 10 random questions from any of 13 topics: History, Polity, Geography, Economy & Banking, Science, Business (MBA), Art & Culture, Books & Authors, Important Days, Awards & Honours, Sports, Organisations and World GK, or from all current affairs. |
| **Quick revision** | Every question as a one-liner with its answer, filtered by topic or current affairs month, with search. Hide the answers to test yourself, or save the list as a PDF. |
| **Mistakes list** | Every wrong answer is saved and comes back until you get it right. |
| **Instant explanations** | Each answer shows why it's right, plus a related fact. Current affairs questions link to their source. |
| **Day streak and progress** | Tracks consecutive practice days, total answered, accuracy and accuracy per topic. |
| **Score review** | A score ring at the end of each set, plus a list of what you missed and the right answers. |
| **Keyboard shortcuts** | On a computer: `1`–`4` or `A`–`D` to answer, `Enter` for the next question. |
| **Dark mode** | Follows the phone or computer setting automatically. |

No login, no ads, no tracking. Progress is saved only in the visitor's own browser.

---

## How it stays up to date

A scheduled Claude task runs **every day at 6:42 AM IST**. It:

1. Researches the previous day's exam-relevant news (RBI, economy, schemes, bills, appointments, summits, reports and rankings, defence, space, sports, awards).
2. Keeps only facts confirmed by **at least two independent sources**.
3. Writes 6–10 current affairs questions, each tagged with a category, plus 3 new standard GK questions.
4. Validates the data, commits it to this repository, and GitHub Pages republishes the site.

The full process, and what to do if something goes wrong, is in [docs/daily-updates.md](docs/daily-updates.md).

---

## Project structure

```
index.html              The entire site: layout, styles, logic and all questions
docs/
  questions.md          Question format and how to add or fix a question
  daily-updates.md      How the automatic daily update works, and troubleshooting
  how-it-works.md       How sets, mistakes, streaks and saved progress work
scripts/
  check.js              Validates every question before a commit
.github/workflows/
  static.yml            GitHub Actions workflow that also deploys the site to Pages
.nojekyll               Tells GitHub Pages to serve files as they are
```

The site is a single HTML file with no build step, no framework and no server. Questions are stored as JSON inside `index.html`.

---

## Run it locally

Download or clone the repository and open `index.html` in any browser. Nothing to install.

To check the questions after editing (needs [Node.js](https://nodejs.org)):

```bash
node scripts/check.js
```

---

## Fixing a wrong question

1. Open `index.html` on GitHub and tap the pencil (Edit) icon.
2. Search for the question text and correct it. The format is explained in [docs/questions.md](docs/questions.md).
3. Commit the change. The live site updates within a couple of minutes.

---

## Documentation

- [Question format and editing guide](docs/questions.md)
- [Daily updates and troubleshooting](docs/daily-updates.md)
- [How the app works](docs/how-it-works.md)

---

## Credits

Built and maintained with [Claude](https://claude.ai) by Anthropic. Current affairs questions link to the news reports they were checked against.
