# Daily updates

The site updates itself every morning through a **scheduled task in Claude** (named "Daily GK site update"), running from the owner's Claude account.

## Schedule

**Every day at 6:42 AM IST.** The owner gets a phone notification when each run finishes.

## What each run does

1. **Gets the repository** and reads every existing question so nothing is repeated.
2. **Works out the period to cover:** each entry is dated the day it was added and covers the days before it, so a run covers from the newest entry's date up to yesterday. Normally that's just yesterday; if a run was missed, the next one covers the gap.
3. **Researches the news** for that period: RBI, SEBI and banking, economic data, government schemes, bills and Supreme Court rulings, appointments, summits and international organisations, reports and rankings, defence and space, sports, awards and important days.
4. **Verifies every fact.** A fact goes in only if **at least two independent sources** agree on the exact detail being tested. Preferred sources: PIB, All India Radio (newsonair.gov.in), RBI, ministry websites and major newspapers. Coaching sites count only as a second source. Anything single-sourced, disputed or with conflicting numbers is skipped.
5. **Writes 6–10 current affairs questions** in its own words, each with an explanation, a source link and a category, as one dated entry.
6. **Writes 3 new standard GK questions**, rotating across the 13 topics so the bank stays balanced. Only stable textbook facts; nothing that changes, like current office-holders. Each gets a level (`l`: 1 easy, 2 medium, 3 hard), and usually one of the three is a hard, exam-style question (statements, match the following or assertion–reason).
7. **Validates the file:** JSON parses, every question has 4 distinct options, IDs are unique, exam tags are valid, and the page script has no syntax errors.
8. **Commits and pushes** to `main`. GitHub Pages republishes within a few minutes, and the "last update" date on the site updates itself.
9. **Sends a short summary:** how many questions were added, the date covered, and any notable stories left out for lack of a second source.

If nothing can be verified, it still adds the 3 static questions. If everything fails, it commits nothing.

## Deployment

The site is served by **GitHub Pages from the `main` branch** (Settings → Pages → Deploy from a branch → `main` / root).

The repository also has `.github/workflows/static.yml` ("Deploy static content to Pages"), which deploys the same files through GitHub Actions on each push. Both methods publish the same content, so having both is harmless. Its first two runs failed because Pages wasn't fully set up yet; later runs succeed.

## Changing or pausing the updates

In Claude, open your **scheduled tasks** and find "Daily GK site update". There you can pause it, change the time, or edit its instructions. You can also ask Claude in a chat, e.g. "change my GK site update to 7:30 AM" or "pause the GK updates".

## Troubleshooting

| Problem | What to check |
|---|---|
| No notification in the morning | Open the scheduled task in Claude and look at its last run. The run may still be going, may have failed, or may be waiting for an approval. |
| Notification arrived but the site looks old | Wait 2–3 minutes and refresh. Then check the repository's **Actions** tab: "pages build and deployment" should show a green tick. |
| Site shows "Questions failed to load" | The JSON in `index.html` is broken. Open the repository's commit history, find the last commit and revert it, or run `node scripts/check.js` to locate the error. |
| A question looks wrong | Fix it directly on GitHub; see [questions.md](questions.md). Wrong-answer reports are worth taking seriously, since trust is what keeps students coming back. |
| Push refused in a run's summary | Claude's GitHub access to this repository was removed. Re-add the repository in the Claude GitHub App settings: https://github.com/apps/claude/installations/select_target |

## Cost

Each run uses some of the owner's Claude plan usage. If that becomes a concern, switching to a weekly run (e.g. Sundays, 15–20 questions) uses about one-seventh as much.
