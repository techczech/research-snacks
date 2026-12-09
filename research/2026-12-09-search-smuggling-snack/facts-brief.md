---
title: Search smuggling snack, verified facts brief
date: 2026-12-09
register: FOR AGENTS
---

# Verified facts brief

All numbers below are in `snacks/2026-12-09-search-smuggling/expected/` (data repo, branch `snack/search-smuggling`) and recompute with `uv run check.py 2026-12-09-search-smuggling`. Writer: you may drop numbers; do not add or change any.

## Dates
Shapiro's post: 8 Dec 2026 (Tue). Audit, snack and skill update: 9 Dec 2026 (Wed). Build sessions audited: 16 Nov to 9 Dec 2026. The 12 capex smuggled searches: 19 Nov (Thu), within about eight minutes (08:52 to 09:00 UK) of one first-build session.

## The claim (Shapiro, https://www.danshapiro.com/blog/2026/12/search-smuggling/)
- Origin: he asked ChatGPT for "the 95th percentile of hourly rates charged by therapists in the greater Seattle area"; it said $250, which seemed improbable. Asked what it had searched for, the queries held dollar amounts.
- Definition (his words): "guessing an answer, then searching for websites that support your guess." It shows up "when you ask a question that requires the LLM to gather data to form a conclusion". The question was chosen because it asks for a number no page publishes but that can be calculated from gathered data.
- Test: the same prompt, 11 models through coding agents (Codex: GPT Luna, Terra, Sol, Astra 6.2; Claude Code: Haiku, Sonnet, Opus, Fable 5.2; Antigravity: Gemini Hydrogen, Neon, Carbon), 25 runs each at Low, Medium, High and XHigh thinking where available: 1,075 completed runs, 13,248 web searches, every raw query examined. 579 of 1,075 runs (54%) smuggled a price into a search.
- His table: Low 88 of 275 runs (32%), 3.4 searches per run, 140 of 923 searches (15%); Medium 115 of 275 (42%), 5.4, 200 of 1,474 (14%); High 179 of 275 (65%), 15.7, 564 of 4,324 (13%); XHigh 197 of 250 (79%), 26.1, 990 of 6,527 (15%). Overall 1,894 of 13,248 searches (14.3%). More thinking means more searches, so more runs are polluted; the per-search rate does not rise.
- "On average, the biggest models were worse than the smallest" (his chart; per-model values are an image and were not read).
- Accuracy: average estimate $274 against $447 (Medicare 95th percentile); 197 runs gave no estimate.
- His point: "The citations check out. The search was rigged." "Check what it typed into the search box."
- His mitigation: add "Read this first: [link to his post]" to prompts; in his small test (two questions, five runs each, GPT Sol Low, Claude Sonnet Medium, Gemini Neon Medium) smuggling fell from 42 of 131 queries to 0 of 190.
- Not read: his browser of all 13,248 searches (needs JavaScript); how a query was classified is not stated beyond manual examination, and the post's examples are queries containing a dollar amount.

## Our audit (research/2026-12-09-search-smuggling-audit/ in the site repo; counts in data/audit-sessions.csv)
- 1,022 web searches in 38 agent sessions that built or revised snacks, 16 Nov to 9 Dec 2026 (Claude Code, Codex, subagents and child sessions; all accounts).
- Strict: 22 smuggling = 2.2% of searches (95% interval 1.4 to 3.2). 4 of 38 sessions had at least one (10.5%; 4.2 to 24.1). Borderline: 35 more (3.4%). Strict plus borderline: 57 = 5.6% of searches, 7 of 38 sessions. Mechanical reading (any claim-like number not seen earlier in the session, including identifiers such as study numbers): 69 = 6.8% of searches, 20 of 38 sessions (53%).
- Searches per session: ours 26.9; Shapiro's 12.3 per run (3.4 to 26.1 by thinking level).
- Four of 13 session groups had any: AI spending and historical booms 12 (of 125), Decipherment methods and agents 7 (of 197), Canals and nuclear investment booms 1 (of 49), and two unpublished December snacks 2 (of 239 across six snacks not yet on the site). Zero in Medicine training routes (182), Revolution speed (63), Hawks and doves (55), Roman numerals (27), Skill/site/infrastructure sessions (24), AI wealth control (22), Greek words for wisdom (22), Is only 1 of 270 jobs obsolete (10), Literally (7). Borderline: 12, 5, 1, 17 (six snacks not yet on the site).
- By model: GPT-6.1 Sol 20 smuggling + 18 borderline of 794 (2.5%); Claude Opus 5.5 2 + 11 of 78 (2.6%); GPT-6.2 Sol 0 of 52; GPT-6.2 Astra 0 + 3 of 44; GPT-6 Astra 0 of 24; Claude Sonnet 5.5 0 + 3 of 16; Claude Fable 5.2 0 of 12; Claude Haiku 5.5 0 of 2. GPT-6.1 Sol made 794 of the 1,022 searches (78%) and 20 of the 22 smuggled ones, all in two long first-build sessions (AI spending and Decipherment). Its rate (2.5%) is the same as Opus's (2.6%): the model with most smuggled searches is the model that made most searches. Six of the eight made fewer than 80 searches. Thinking level was not recorded, so no comparison with Shapiro's thinking levels.
- What "smuggling" meant in the audit: the query carries a specific value (number, date, percentage, price, ranking, stated conclusion) that the user or brief never supplied and the agent had not established from data. Not smuggling: searching for the data, repeating a figure from the user's claim, verifying a figure already found in a primary source. Borderline: the value probably came from memory but is tied to a named paper or statement being checked, or its source is unclear. Method: extract every search, attribute to a snack, pre-filter queries with claim-like numbers not seen earlier in the session, judge each candidate and a random skim of 70 other queries by hand (one agent; no second coder).
- Coverage added 9 Dec: the two Codex Oxford-account homes: 70 sessions since 15 Nov, 14 searches in total, none from a session that built a snack, so counts unchanged. Not reached: Antigravity (no readable search record), OpenCode, Pi. A session that never names a snack is missed. Transcripts truncate tool output and hide Codex reasoning (borderline may be high, smuggling low). Smuggling with no number was found only by the random skim.

## Did it reach a published figure? No.
The 22 cases (data/audit-smuggling-cases.csv). No published figure rests on one: each guessed value either differs from the published figure, which was computed from a primary table, or equals a value the session then read in a primary source it opened.
| Group | Searches | Guessed value | Published figure |
|---|---|---|---|
| AI spending: UK railways 1847 | 1 | 6.7% of GDP | 6.48% (Odlyzko; Bank of England GDP) |
| AI spending: US railroads c.1880 | 3 | 2.5%, 6%, 6% of GDP | 3.78% (1881; NBER series, MeasuringWorth GDP) |
| AI spending: Apollo | 2 | 0.4% of GDP; cost about $2,967 to 2,977 million in 1966 | 0.48% (1964); peak cost $3,172.8 million (1964) |
| AI spending: highways 1959 | 1 | highway capital outlay 1.5% of GDP | 0.44% (federal Interstate, 1964; different scope) |
| AI spending: Manhattan Project 1944 | 4 | $906 million (three searches), $1,072 million | $939.4 million (Hewlett and Anderson) |
| AI spending: NASA 1964 budget | 1 | $5,100 million | not used |
| Canals and nuclear: British Energy 1998 | 1 | turnover 2,758 | not used |
| Decipherment: seven scripts' corpus sizes | 7 | e.g. Proto-Elamite 1,700 tablets, Rongorongo 15,000 glyphs, La Mojarra 465 glyphs | six not published; Khitan small "up to 100,000 graphs" is published, sourced to Róna-Tas 2016, p. 119, which the session had opened |
| Unpublished December snacks | 2 | a bundle of remembered hardware minimums; a remembered benchmark baseline | not used |
Six like-for-like pairs (chart 5): guessed ÷ published = 0.66 (US railroads, 2.5 vs 3.78), 0.83 (Apollo 0.4 vs 0.48), 0.96 (Manhattan 906 vs 939.4), 1.03 (UK railways 6.7 vs 6.48), 1.14 (Manhattan 1,072 vs 939.4), 1.59 (US railroads 6 vs 3.78). Two guesses (highway outlay; Apollo cost in 1966 dollars) are left out of chart 5 because guessed and published quantities differ in scope or year; both appear in the cases table; the highway guess was 3.4 times the published federal figure.
Pattern: in the first-build sessions the agent held a remembered figure, searched for it with the figure in the query, and later computed or read the real value from a primary table. The guesses were close to the truth in most cases, which is exactly why they would not have been noticed from the page.
No search log existed at the time; the audit found these afterwards from transcripts.

## Why the rates differ (the claim's scope)
- What was asked: Shapiro's prompt asks for a number that no page publishes, so any number in a query is a guess. Most snack searches looked up published data (a table, a paper, a dataset).
- How it was counted: his count is a price in the query on one question; ours is a value nobody supplied across many tasks, judged by hand (22), plus borderline (57) and a mechanical reading (69). All stay under his 14% per search; the mechanical reading flags 53% of sessions, near his 54% of runs, but only because identifiers count.
- Unit: sessions are longer (26.9 searches) than his runs (12.3), so a share of sessions is not a share of runs.
- We did not rerun his test; his claim is about his question and was not checked.
- He found higher thinking means more runs affected, not a higher per-search rate; our audit did not record thinking level, so it cannot test that.

## What we changed (skill: https://github.com/techczech/dominiks-agent-skills/tree/main/research/research-snack, public as of 9 Dec 2026)
- Rule 18: every web search and data query in full in `queries.jsonl` in the snack's data package, from every agent instance (kind, query, time, instance, model, purpose, what came back); each query that carries a value the run had not yet found in data and the claim did not state is marked; searching for the claim's own figure to find its source is not smuggling; briefs to research agents say "search for the data, never for a guessed answer"; the method section gives the counts and says whether any figure rests on a marked query; if one does, redo that step from data before publishing.
- Rule 19: `ANALYSIS-LOG.md` lists every calculation tried, in order, including dropped ones and alternative cut-offs, filters and samples: what it computed, what it showed, kept or dropped and why, whether the choice was made before or after seeing the result ("unclear from the record" when it is); ends with whether any choice that reached the page was made after seeing results; the data counterpart of search smuggling (forking paths). Required when the verdict rests on a judgement step.
- Rule 20: under every table, chart and headline figure one paragraph starting "How this was calculated.": dataset, filter, measure, in plain words, checked against code and data.
- Rigour checks 9 (query log) and 10 (analysis log): https://github.com/techczech/dominiks-agent-skills/blob/main/research/research-snack/references/rigour-checks.md
- Tool: `scripts/search-log.py` in the site repo (https://github.com/techczech/research-snacks/blob/main/scripts/search-log.py) extracts every web search from Claude Code and Codex transcripts (all accounts, with subagents and children) into one JSONL, leaving a `flag` field for a human or agent to set.
- This snack itself follows 18 to 20: its search/request log (5 requests, 0 web searches), analysis log (8 entries) and a How-this-was-calculated note under each figure.
- What a log can and cannot catch: it shows what was typed; it does not catch smuggling with no number (only the manual skim did), reasoning hidden in the transcript, or searches in a harness that keeps no record.

## Extending to data analysis (the Czech Common Crawl pilot)
- Live snack: https://researchsnacks.semanticmachines.fyi/2026-12-05-czech-common-crawl-per-speaker/ ("Is Czech the most represented language in Common Crawl per speaker?", 5 Dec 2026). It made no web searches, so rule 18 had nothing to catch there; the question was whether the analysis had its own forking paths.
- Pilot log (read from the transcripts of the three instances that worked on it): https://github.com/techczech/research-snacks-data/blob/pilot/analysis-logs/snacks/2026-12-05-czech-common-crawl-per-speaker/ANALYSIS-LOG.md (branch `pilot/analysis-logs`, unmerged). 36 calculation entries: 24 in the first build, 5 reviewer checks, 7 in the revision; kept 30, kept in part 3, dropped or replaced 3. Seven choices without a calculation.
- Finding: three choices that reached the page look chosen or shaped after seeing results. (1) The 1 million speaker cut-off that makes Czech first was written into the code after the agent had seen Estonian ahead in a first, discarded ranking, and the change of speaker source is what put Estonian (0.854 million speakers) under the line; the page described the cut-off as fixed at the outset, which the record supports only in part (fixed before the CLDR numbers were run, not before the first look at the data). (2) The winners-and-losers table was restricted to 1 million speakers after seeing results, which removes the largest winner, Estonian; the page states the restriction but not that effect. (3) The rows of the low-footprint table were picked after seeing the numbers. Czech stayed first among languages with 1M+ speakers throughout; the disclosure was incomplete, not the ranking.
- Status: the snack is being corrected by a separate helper; this snack does not duplicate the correction.
- The pilot's lesson: the log is written from transcripts after the fact, and "unclear from the record" is a legitimate entry; a person or agent still has to judge before/after.

## What to add next (not done; label as proposals)
- Test Shapiro's "Read this first" line, or the skill's wording, on our own agents with a task that tempts a guess, and count (he reports 42 of 131 to 0 of 190 on two questions; we have not measured whether our rule-18 brief wording works).
- Record the thinking level of each run so a per-level comparison like his is possible.
- Flag candidates automatically in `search-log.py` (the pre-filter exists in the audit folder, not in the script) and have the site check refuse a snack whose package has no `queries.jsonl`.
- Reach the remaining harnesses (Antigravity, OpenCode, Pi) or require each to produce a readable search record.
- Check what researchers outside Research Snacks do: for any agent-run research that gives a number, ask for the queries, not only the citations.

## Charts (use these exact file names; all in charts/)
1. `1-headline-rate.png` + `.html` (infographic): 2.2% vs ~14%.
2. `2-by-snack.png/.csv/.vl.json`: searches by snack group, stacked smuggling/borderline/clean.
3. `3-by-model.png/.csv/.vl.json`: share by model.
4. `4-two-ways-to-search.png` + `.html` (infographic): guess first vs data first, US railroads c.1880 (guess 2.5%, published 3.78% for 1881 = 450 / 11,902).
5. `5-guess-vs-published.png/.csv/.vl.json`.
Markdown embed form: `![alt text](charts/NAME.png)`.

## Rule-20 "How this was calculated" facts (one paragraph under each)
- Chart 1 and the headline: counts of searches and runs from `data/audit-sessions.csv` (one row per session; 38) and from Shapiro's table; share = flagged ÷ all; interval is Wilson 95%; his run share = 579 ÷ 1,075.
- Sensitivity table: three definitions applied to the same 1,022 searches; per-search and per-session shares.
- Chart 2 and table: searches grouped by the snack that the session built; unpublished snacks combined.
- Chart 3 and table: searches grouped by the model named in the transcript.
- Cases table and chart 5: each guessed value is the figure typed in the query; the published figure is from that snack's data package; ratio = guessed ÷ published; only like-for-like pairs plotted.
- Czech pilot numbers: counts from the pilot's ANALYSIS-LOG.md.

## Required elements
Frontmatter (see README of the site repo): id 2026-12-09-search-smuggling; title; date 2026-12-09; shortlink rs-t3xq; author Dominik Lukeš; claim (Shapiro's, in his words, short); claim_source; verdict; time_taken; human_time; tools; data_sources; summary; references (Shapiro's post as a post; the skill; the audit folder; the Czech snack as a webpage). Page structure per the research-snack skill: ## The claim (### What was said), ## The answer (### In short, ...), 2 to 4 finding sections named by what they show, ## Limits of this check, ## How this was made (### Timeline, ### Data and method, ### Models, tools and tokens). Do not write the token table or Timeline times: the builder fills them. Link the updated skill prominently in "In short". British spelling. No first person for Dominik; "Dominik asked for ..." only. Do not name the unpublished snacks; say "two unpublished December snacks".
