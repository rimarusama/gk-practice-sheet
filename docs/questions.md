# Question format and editing guide

All questions live inside `index.html` in two JSON blocks:

| Block | Holds |
|---|---|
| `<script type="application/json" id="bank">` | Standard (static) GK questions, newest first |
| `<script type="application/json" id="ca-data">` | Current affairs, grouped into dated entries, newest first |

Both are plain JSON arrays. The page reads them when it loads.

> **Keep both opening lines exactly as they are.** The daily update finds `<script type="application/json" id="ca-data">[` and `<script type="application/json" id="bank">[` and inserts new questions right after them. If either line changes, the daily update stops.

---

## Static GK question

```json
{"id":"pol07","t":"pol","x":"SBRM","l":1,"q":"Fundamental Duties were added by which Constitutional Amendment?","o":["42nd","44th","73rd","86th"],"a":0,"e":"The 42nd Amendment (1976), on the Swaran Singh Committee's advice, added Article 51A."}
```

| Field | Meaning |
|---|---|
| `id` | Unique ID: topic code plus a number, e.g. `pol07`. Never reuse an ID: saved mistakes refer to it. |
| `t` | Topic code (see below). |
| `x` | Exams it suits: any mix of `S` (SSC), `B` (Banking), `R` (RRB), `M` (MBA). |
| `l` | Level: `1` easy, `2` medium, `3` hard. Required for static questions; optional for current affairs. |
| `q` | The question. Use `\n` for line breaks, e.g. to list numbered statements. |
| `o` | Exactly **4** different options. |
| `a` | Position of the correct option in `o`, from `0` to `3`. The site shuffles options on screen, so keeping the answer first (`"a":0`) is fine. |
| `e` | Explanation shown after answering: one or two sentences, ideally with a related fact. |

### Hard, exam-style formats

Hard questions often use the formats seen in real papers:

- **Statements:** "Consider the following statements:\n1. …\n2. …\nWhich of the statements given above is/are correct?" with options such as `1 only`, `2 only`, `Both 1 and 2`, `Neither 1 nor 2`.
- **Match the following:** list A–D and 1–4 on separate lines; options like `A-2, B-4, C-1, D-3`.
- **Assertion–reason:** "Assertion (A): …\nReason (R): …" with the four standard options.
- **NOT correctly matched:** four pairs as options, one of them wrong.

`node scripts/check.js` rejects a static question with no level, or with the same question text as another one, so make stems specific.

### Topic codes

| Code | Topic |
|---|---|
| `his` | History |
| `pol` | Polity |
| `geo` | Geography |
| `eco` | Economy & Banking |
| `sci` | Science (including space) |
| `biz` | Business (MBA) |
| `art` | Art & Culture (dances, festivals, paintings, monuments) |
| `book` | Books & Authors |
| `days` | Important Days |
| `award` | Awards & Honours |
| `sport` | Sports |
| `org` | Organisations (headquarters of national and global bodies) |
| `gk` | World GK (countries, capitals, currencies) |

### Exam tags

- Static GK questions: always `SBRM`, since standard GK comes up in all four kinds of exam.
- Current affairs: economy, banking and business items at least `B` and `M`; sports, awards and science at least `S` and `R`; broad national or international items `SBRM`.

---

## Current affairs entry

```json
{"id":"2026-12-09","label":"8 Dec 2026","qs":[
  {"id":"ca261209-01","x":"SBRM","c":"eco","d":"2026-12-08","q":"…","o":["…","…","…","…"],"a":0,"e":"…","s":"https://source-link"}
]}
```

| Field | Meaning |
|---|---|
| Entry `id` | The date the entry was added (`YYYY-MM-DD`). Entries are newest first. |
| Entry `label` | The news date shown in the Day picker, e.g. `8 Dec 2026` or `6 – 8 Dec 2026`. |
| Question `id` | `ca` + entry date as `YYMMDD` + `-` + number, e.g. `ca261209-01`. |
| `d` | Date of the event or report. |
| `s` | Link to one of the sources the fact was checked against. |
| `c` | Category, used by the category filter: `eco` Economy & Banking, `gov` Government & Polity, `intl` International, `rep` Reports & Indices, `def` Defence, `sci` Science & Tech, `sport` Sports, `award` Awards, `appt` Appointments, `state` States, `env` Environment. |

Current affairs questions have no `t`: the page sets it to Current affairs automatically.

---

## Editing on GitHub

1. Open `index.html` in the repository and tap the **pencil** icon.
2. Use the browser's find (Ctrl+F, or "Find in page" on a phone) to locate the question.
3. Edit only the text inside the quotes. Keep commas between questions and the `[` `]` brackets intact.
4. Tap **Commit changes**. The site updates within a couple of minutes.

To **remove** a question, delete its whole `{ … }` object and the comma after it. If it's the last item in a list, delete the comma *before* it instead.

### Rules that keep the site working

- Use straight double quotes `"` around JSON keys and values. Inside text, use a single quote `'` or a curly quote.
- Never write `</` inside any text (it would end the script block early).
- Each question needs exactly 4 different options and an `a` from 0 to 3.
- Every `id` must be unique across the whole file.

If the page shows **"Questions failed to load"**, the JSON has a typo. Run `node scripts/check.js` to find it, or revert your last commit from the repository's commit history.
