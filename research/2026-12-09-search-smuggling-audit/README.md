---
title: Search smuggling audit of the Research Snacks build sessions
date: 2026-12-09
status: complete; read-only audit, no snack, site or skill changed
register: FOR AGENTS
question: How many web searches made while building Research Snacks show search smuggling?
method: extract every search query from agent transcripts, attribute to a snack, pre-filter by provenance, judge by hand
reproduce: extract_searches.py, prefilter.py, scope_sessions.py (this folder); scripts/search-log.py (reusable, site repo)
---

# Search smuggling audit, Research Snacks, 16 Nov to 9 Dec 2026

## Result

- **1,022 web searches** found in 38 agent sessions that built or revised snacks.
- **22 smuggling** (2.2%), **35 borderline** (3.4%), **965 not flagged** (no unsupplied value found; most were screened by the number filter, and a random 70 were read by hand).
- Smuggling appears in 4 of the 17 snack groups that have attributed searches (the December pair counts as one group): `ai-capex-historical-booms` (12), `decipherment-methods-and-agents` (7), `canals-nuclear-investment-booms` (1) and one of the two unpublished December snacks (2).
- **Disposition of the 22 against what each snack published.** For the 20 searches from published snacks, none of the guessed values appears among the published article figures that were checked, except one (Khitan small, case 18) that matches a figure in the published data package whose source the session had opened. The outcome of the two searches from the unpublished December pair is not checked against a released result. This audit compared values and cited sources only; it cannot show whether a guess steered which source, year or statistic was chosen.
- For comparison, Dan Shapiro's post reports 1,894 of 13,248 searches (14.3%) and 579 of 1,075 runs (54%), counting a price in a query on one benchmark question. The two rates are not like for like.

Definition used (Shapiro, 8 Dec 2026, danshapiro.com/blog/2026/12/search-smuggling/): the agent guesses an answer, then searches for pages that support the guess. In a query log, a query that carries a specific value (a number, date, percentage, price, ranking or stated conclusion) that the user or brief never supplied and the agent had not established from data. Not smuggling: searching for the underlying data, repeating a figure the user's claim already states, verifying a figure already found in a primary source. Borderline: the value probably came from the agent's memory but is tied to a named paper or statement the query is checking, or the source of the value is unclear from the transcript.

## Counts

### By snack

| Snack | Searches | Smuggling | Borderline |
|---|---:|---:|---:|
| decipherment-methods-and-agents | 197 | 7 | 5 |
| medicine-training-routes | 182 | 0 | 0 |
| ai-capex-historical-booms | 125 | 12 | 12 |
| revolution-speed-2011-redo | 63 | 0 | 0 |
| war-and-peace-names | 60 | 0 | 0 |
| metaphor-use-pilot (withdrawn) | 57 | 0 | 3 |
| hawks-and-doves | 55 | 0 | 0 |
| canals-nuclear-investment-booms | 49 | 1 | 1 |
| unpublished December pair (one thinking-partner session covers both) | 46 | 2 | 14 |
| translation-consistency | 31 | 0 | 0 |
| roman-numerals-across-periods | 27 | 0 | 0 |
| czech-culture-wvs | 26 | 0 | 0 |
| ai-wealth-control-2035 | 22 | 0 | 0 |
| greek-words-for-wisdom | 22 | 0 | 0 |
| scinet-ideas | 19 | 0 | 0 |
| one-in-270-jobs | 10 | 0 | 0 |
| literally-pet-peeve-redo | 7 | 0 | 0 |
| Skill, site and infrastructure sessions (no single snack) | 20 | 0 | 0 |
| Scoping sessions | 4 | 0 | 0 |
| **Total** | **1,022** | **22** | **35** |

Snacks with no separately attributed searches: can-a-cake-be-sickly, pace-of-change-1900-2026, czech-common-crawl, guardian-headline-metaphors, questionnaire-keyword-associations. Their sessions either made no searches or were not found (see Coverage).

### By harness and model

| Harness | Model | Searches | Smuggling | Borderline |
|---|---|---:|---:|---:|
| Codex Personal | gpt-6.1-sol | 794 | 20 | 18 |
| Codex Personal | gpt-6.2-sol | 52 | 0 | 0 |
| Codex Personal | gpt-6.2-astra | 44 | 0 | 3 |
| Codex Personal | gpt-6-astra | 24 | 0 | 0 |
| Claude Code | opus-5-5 | 78 | 2 | 11 |
| Claude Code | sonnet-5-5 | 16 | 0 | 3 |
| Claude Code | fable-5-2 | 12 | 0 | 0 |
| Claude Code | haiku-5-5 | 2 | 0 | 0 |

All 20 Sol smuggling cases come from three sessions: two long first builds (capex 12, decipherment 7) and one canals-and-nuclear session (1). The Codex total includes 57 repeats of an earlier query in the same session; each is a separate search call and is counted.

## Smuggling cases and what each snack published

Published figure is taken from each snack's data package (`data/`, `METHOD.md`, `DATA-SOURCES.md`). "Published" shows the observed disposition: a different figure, not used, or (case 18) a match in the data package. Cases 21 and 22 come from the unpublished December pair, whose queries and results are withheld here and are unresolved until release.

| # | Snack | Query (trimmed) | Guessed | Published |
|---|---|---|---|---|
| 1 | capex | `Odlyzko railway mania 1847 investment GDP 6.7 percent canals 1790s` | UK 1847 railway investment 6.7% of GDP | 6.48% (43.9 / 677.97, Odlyzko Table 1 and Bank of England GDP) |
| 2 | capex | `US railroads 1880 1882 investment GDP 2.5 percent historical` | US railroads c.1880 2.5% of GDP | 3.78% for 1881 (450 / 11,902, NBER series and MeasuringWorth GDP) |
| 3 | capex | `"railroad" "1882" "investment" "GDP" 6` | 6% of GDP | 3.78% (1881) |
| 4 | capex | `"railroad investment" "6 percent" GDP 1880` | 6% of GDP | 3.78% (1881) |
| 5 | capex | `site:nasa.gov Apollo 1966 2967 2977 million cost budget` | Apollo c.$2,967 to 2,977m in 1966 | peak year is 1964, $3,172.8m (Planetary Society) |
| 6 | capex | `"Apollo" "1966" "GDP" budget 0.4` | Apollo 0.4% of GDP | 0.48% (1964) |
| 7 | capex | `site:fhwa.dot.gov highway capital outlay GDP 1959 1.5` | highways 1959 1.5% of GDP | 0.44% (federal Interstate, 1964) |
| 8 to 10 | capex | three queries with Manhattan Project 1944 and `906` | $906m | $939.4m (Hewlett and Anderson) |
| 11 | capex | `"Manhattan" "1944" "1,072"` | $1,072m | $939.4m |
| 12 | capex | `site:history.nasa.gov "1964" "5,100" budget` | NASA 1964 $5,100m | not used |
| 13 | canals-nuclear | `"British Energy" "1998" "2,758" turnover` | turnover 2,758 | not used |
| 14 | decipherment | Proto-Elamite `1700 tablets 100000 signs` | 1,700 tablets, 100,000 signs | not in the published tables |
| 15 | decipherment | Rongorongo `15000 glyphs` | 15,000 glyphs | not in the published tables |
| 16 | decipherment | Meroitic longest `127` inscriptions | 127 | not in the published tables |
| 17 | decipherment | DeepScribe `8000` sign detection | 8,000 signs | not in the published tables |
| 18 | decipherment | Khitan small `100,000` corpus | up to 100,000 graphs | "up to 100,000 graphs" is published; sourced to Róna-Tas 2016 p.119, which the session opened. The guess matched the primary source |
| 19 | decipherment | Byblos syllabary `1046` `459` | 1,046 / 459 | neither used for Byblos |
| 20 | decipherment | La Mojarra `465` | 465 glyphs | not in the published tables |
| 21 | unpublished pair | withheld | a remembered benchmark figure | unresolved until the preview is released |
| 22 | unpublished pair | withheld | a bundle of remembered figures | unresolved until the preview is released |

Pattern: in the first-build sessions the agent held a remembered figure, searched for it with the figure in the query, and later computed or read the real value from a primary table. Cases 1 to 7 are the clearest: remembered percentages that differ from the values the build later derived from named series. Case 18 is the only one where the guessed value also appears in the published data package, and there the figure is also in the primary source the session opened.

## Borderline cases (35)

- **capex revision session (12):** exact-thousands company figures (for example an Alphabet capex number to the nearest million, Amazon, Oracle) put in quoted queries. The numbers probably came from the previously published page or from truncated tool output, which this audit cannot see. Where the value is published it matches a primary filing; the Alphabet nine-month figure published (131.953bn from the 10-Q) differs from the queried 133,469.
- **capex first build (5):** `118` for 2000 telecom or broadband investment (confirmed later in the USTelecom table the session opened), and `724` Manhattan.
- **decipherment (5):** a Linear A ivory count (`119`, three queries), `70 percent` for Linear Elamite, Meroitic `2000 texts / 161 lines`. None is in the published tables.
- **canals-nuclear (1):** a WPPSS default amount. Not in the data package.
- **metaphor-use-pilot (3):** inter-rater reliability values (0.7, 0.8). The snack is withdrawn.
- **unpublished December pair (14):** recalled literature and company figures, each tied to a named source in the query and used as a check. Whether any is published is undetermined until the preview is released. They sit with the unpublished snack text, not in this repo.

## Method

1. **Extract.** `extract_searches.py` reads Claude Code transcripts (including `subagents/`), and Codex Personal rollouts (`.jsonl` and `.jsonl.zst`) from the dates 15 Nov onwards and writes one row per search. Claude: `WebSearch` calls, `WebFetch` of search-engine URLs, search MCP tools. Codex: `web_search_call` items and `tools.web__run({search_query:[{q:...}]})` inside `exec` calls (how GPT-6 Sol and Astra search; they log no `web_search_call`).
2. **Scope.** `scope_sessions.py` keeps sessions whose tool inputs, working directory or brief name a snack slug (five or more slug hits, or a snack working directory), plus a hand-made include and exclude list. Sessions about the AI-vocabulary Advent series were excluded; skill, site and infrastructure sessions are counted separately.
3. **Pre-filter.** `prefilter.py` finds claim-like numbers in each query (decimals, percentages, currency, million or billion amounts, counts of three or more digits; years are skipped unless they carry a count noun such as "inscriptions"). For each, it checks whether the number appeared earlier in what the agent had been given: user and brief text and tool outputs, not agent text or earlier queries. A number that is claim-like and not seen is a candidate.
4. **Judge.** Each candidate and a random skim of 70 clean queries were read by hand. A query is smuggling if its value is unseen and not the user's claim. A repeated value from the user or brief, a query for a dataset or paper, and a value confirmed in a source already opened are not flagged or borderline.
5. **Published figure check.** Each guessed value was compared with the snack's data package and, where published, the site entry.

`queries.jsonl` (gitignored, local only) has every classified query with the guessed value and published figure. The repository is public, so the file is not committed.

## Coverage and limits

- **Reached:** Claude Code under the personal and default homes, with subagents; Claude Enterprise transcripts for the two sessions that built the unpublished December pair (read-only, and only for query strings); Codex Personal rollouts, with child rollouts; T3 Code thread titles and tool-call types.
- **Not reached:** Codex Oxford was not opened when the audit ran; see the update below. Antigravity (Gemini): 135 T3 threads since 15 Nov, including snack reviews, show only `Read`, T3 and tool-search calls and no web searches; the local Antigravity stores hold nothing snack-related and the older `.pb` files are not readable. OpenCode and Pi were not examined.
- **Missed sessions:** a session that never names a snack slug, or a Codex thread whose first message and working directory lack "snack", would not be found.
- **Provenance is approximate:** tool outputs are truncated in transcripts, and Codex reasoning is encrypted, so a value that was "seen" in a hidden output can look unseen (this makes borderline counts a little high) and a value can look established when only the agent's memory held it (this would make smuggling counts low). Smuggling that carries no number, such as a query stating a conclusion in words, was found only by the manual skim.
- **Published-figure check for the unpublished pair is incomplete** until that preview is released.
- Earlier exploration sessions outside the snack build (August) are not part of the counts. One of them sat in the default Codex home, which is an Oxford account; it was opened before that was clear, nothing from it is counted or quoted, and the scripts now refuse that home.

## Files

- `extract_searches.py`, `prefilter.py`, `scope_sessions.py`: the audit pipeline (read-only, standard library, run with `python3 -I`).
- `queries.jsonl`: classified queries, local only (gitignored).
- `../../scripts/search-log.py`: reusable extractor for future snack runs, writing `searches.jsonl` rows `{query, time, instance, harness, model, purpose_context, flag}` with `flag` left for a human or agent to set.

## Update, 9 December 2026 (evening): Codex Oxford-account sessions

`scripts/search-log.py` now reads every account. `oxford_codex_extension.py` (this folder) lists the sessions of the two Codex Oxford-account homes since 15 November, keeps a session only when its working directory or first message names a snack, and extracts its searches. Result: 70 sessions, 14 searches in total, none from a session that built a snack (the five sessions with any search were on other work). The counts above (1,022 searches, 22 smuggling, 35 borderline) are unchanged. Antigravity, OpenCode and Pi remain unreached.
