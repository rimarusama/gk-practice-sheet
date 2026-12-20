# How the app works

Everything runs in the visitor's browser. There's no server, database or account system.

## Sets

| Set | How questions are picked |
|---|---|
| **Daily 10** | Up to 3 current affairs questions from the last 7 days of entries, plus standard GK to make 10. The pick is seeded by the date and the chosen exam, so everyone on the same exam gets the same set that day. It changes at local midnight. |
| **Current affairs: last 7 days** | Every current affairs question from entries dated within 7 days of the newest entry. |
| **Current affairs panel** | Pick a period (last 7 days, a month, or a single day) and optionally a category; months are grouped by the date each entry was added. |
| **Mock test** | 25 random questions from the bank and current affairs, 15 minutes. See below. |
| **Mixed 25** | 25 random questions from the whole bank plus all current affairs. |
| **Topic** | 10 random questions from that topic. |
| **Weekly review** | Up to 20 questions you last answered 7 or more days ago, mistakes first, then the oldest. Answering one starts its 7-day wait again. |
| **Mistakes** | Every question you've got wrong and not yet answered correctly, in random order. |

All sets respect the **exam filter** and the **level filter** (current affairs questions have no level, so they always show). The one exception is Mistakes, which always shows your own mistakes.

**Once a week:** Daily 10, Mixed 25, the mock test and topic sets pick questions you have not answered in the last 7 days first. Only if there aren't enough do they add the ones you saw longest ago. Questions answered today still count as fresh, so a set stays the same when you reload. Option order is shuffled for every question, so the answer isn't always in the same position.

## Mock test

- Answers stay hidden until you submit. You can change answers, go back, or jump to any question using the numbered bubbles.
- The timer counts down from 15:00 and turns red in the last minute; the test submits itself at 0:00.
- Score = right answers − ¼ × wrong answers. Unanswered questions score zero.
- After submitting you see the score, the time taken and every question you missed or left blank, with the right answer. Wrong answers go into Mistakes.

## Quick revision

A list of every question with its answer, filtered by topic or by current affairs period (last 7 days or a month), and by the exam filter. Search matches question and answer text. "Hide answers" blurs the answers; tap one to reveal it. "Save as PDF" opens the print dialog and prints only the list, in two columns, with answers visible.

## Answering

- Tapping an option locks it in, marks the correct option (✓) and your wrong pick (✕), and shows the explanation.
- **Skip** moves on without counting the question.
- A wrong answer adds the question to Mistakes; a right answer to the same question later removes it.

## Progress and streak

| Shown as | Meaning |
|---|---|
| **Day streak** | Consecutive days with at least one answer, counting today or, if you haven't practised yet today, up to yesterday. |
| **Answered** | Total questions answered, skips excluded. |
| **Accuracy** | Correct answers ÷ answered. |
| **To revise** | Questions currently in Mistakes. |
| **Topic bars** | Accuracy within each topic. |

## Saved data

Progress is stored in the browser's `localStorage`, so it stays on that device and browser only. Clearing site data or switching phones starts fresh.

| Key | Contents |
|---|---|
| `gkps.v1` | `m`: IDs of questions in Mistakes; `st`: per-topic `[answered, correct]`; `d`: dates practised (last 120); `s`: the date each question was last answered; `lg`: log of the last 50 finished sets (time, set name, right, wrong, skipped, total, time taken) |
| `gkps.lv` | The chosen level filter (`1`, `2`, `3`, or empty for all) |
| `gkps.exam` | The chosen exam filter (`S`, `B`, `R`, `M`, or empty for all) |

**Reset my progress**, at the bottom of the page, clears all of it after a confirmation. Because saved mistakes refer to question IDs, an existing question's ID must never be changed or reused.

## Accessibility and devices

- Works from small phones (360px wide) up to desktop, with the question visible on the first screen of a phone.
- On phones, the Next button stays pinned to the bottom of the screen.
- Dark mode follows the device setting.
- All controls work with a keyboard. On a computer, `1`–`4` or `A`–`D` answer and `Enter` moves on.
- Animations are turned off when the device asks for reduced motion.


## Timer and log

Every set shows a running clock next to the question count; the mock test keeps its 15-minute countdown. The score screen shows the time taken. Each finished set with at least one answer is added to **Recent sets** in the side panel (the 10 latest are shown, 50 are kept). Reset my progress clears the log too.

When a set mixes topics, the score screen adds a **By section** table: score and time for each section (Science, Economy & Banking, Current affairs and so on). Time per question runs from when it appears to when you answer or skip. The mock test shows section scores only, since you can jump between questions. The log line for each set lists the section scores too.
