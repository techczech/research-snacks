---
id: 2026-12-09-search-smuggling
title: "Search smuggling: how often did our research agents guess first?"
date: 2026-12-09
shortlink: rs-t3xq
author: Dominik Lukeš
claim: Asked a question that needs data gathered, agents guess an answer first and then search for websites that support the guess; in a test of 11 models, 579 of 1,075 runs (54%) put a price into a search.
claim_source: https://www.danshapiro.com/blog/2026/12/search-smuggling/
verdict: "Search smuggling, in which an agent guesses an answer and then searches for pages that agree, was rare in the coding agents that build Research Snacks (short public write-ups in which an agent checks a claim against primary data). Of 1,022 web searches in 38 build sessions, 22 (2.2%) put a value nobody had supplied into the query, in 4 sessions. None of the 22 was taken as a published figure: each guessed value differs from the figure the snack published, was not used, or (in one case) matches a figure in the published data package whose source the session had opened. The audit compared values and cited sources only, so it cannot show whether a guess steered which source, year or statistic was chosen, and the two unpublished December snacks cannot yet be checked against a released result. The skill the builders follow now requires a full search log, an analysis log and a note under every figure saying how it was calculated. Shapiro's 14.3% of searches counts a price in a query on one benchmark question, so it is not like for like."
time_taken: "TBC"
human_time: "TBC"
tools: [Claude Code (Claude Sonnet 5.5), Codex (GPT-6.2 Sol), Python, Vega-Lite]
data_sources: [Shapiro's published results table, Research Snacks build-session transcripts]
summary: "Dan Shapiro found that agents asked a question whose target number does not appear in search often guess it first and then search for pages that agree: 1,894 of 13,248 searches (14.3%) and 579 of 1,075 runs (54%) in his test. An audit of 1,022 web searches in 38 Research Snacks build sessions between 16 November and 9 December 2026 found 22 that put a value nobody had supplied into the query (2.2%), in 4 sessions. None of the 22 was taken as a published figure. The audit cannot show whether a guess steered which source, year or statistic was chosen, and two unpublished snacks cannot yet be checked against a released result. The two rates are not like for like. The research-snack skill now requires a full search log, an analysis log and a note under every figure saying how it was calculated."
references:
  - type: post
    authors: [Dan Shapiro]
    title: Search smuggling
    date: 2026-12-08
    url: https://www.danshapiro.com/blog/2026/12/search-smuggling/
  - type: webpage
    authors: [Dominik Lukeš]
    title: "research-snack: Agent Skill for checking public claims against primary data (rules 18 to 20 added 9 December 2026)"
    url: https://github.com/techczech/dominiks-agent-skills/tree/main/research/research-snack
  - type: webpage
    authors: [Dominik Lukeš]
    title: "Search smuggling audit of the Research Snacks build sessions (pipeline and counts)"
    url: https://github.com/techczech/research-snacks/tree/main/research/2026-12-09-search-smuggling-audit
  - type: webpage
    authors: [Dominik Lukeš]
    title: AI spending, railway booms and the revenue test (Research Snack)
    url: https://researchsnacks.semanticmachines.fyi/2026-11-19-ai-capex-historical-booms/
  - type: webpage
    authors: [Dominik Lukeš]
    title: Which scripts were deciphered, and where could AI agents help? (Research Snack)
    url: https://researchsnacks.semanticmachines.fyi/2026-11-19-decipherment-methods-and-agents/
  - type: webpage
    authors: [Dominik Lukeš]
    title: "Canals and nuclear: smaller booms, long earnings and expensive failures (Research Snack)"
    url: https://researchsnacks.semanticmachines.fyi/2026-11-19-canals-nuclear-investment-booms/
  - type: webpage
    authors: [Dominik Lukeš]
    title: Is Czech the most represented language in Common Crawl per speaker? (Research Snack)
    url: https://researchsnacks.semanticmachines.fyi/2026-12-05-czech-common-crawl-per-speaker/
  - type: webpage
    authors: [Dominik Lukeš]
    title: "Analysis log of the Czech Common Crawl snack (pilot, branch pilot/analysis-logs)"
    url: https://github.com/techczech/research-snacks-data/blob/pilot/analysis-logs/snacks/2026-12-05-czech-common-crawl-per-speaker/ANALYSIS-LOG.md
  - type: report
    authors: [Andrew Odlyzko]
    title: "Collective hallucinations and inefficient markets: The British Railway Mania of the 1840s"
    date: 2010-01-15
    publisher: University of Minnesota
    url: https://www-users.cse.umn.edu/~odlyzko/doc/hallucinations.pdf
    pages: "32–34, 262"
    note: "Tables 1–2; footnote 42 identifies the older GDP series as factor cost."
  - type: report
    authors: [Melville J. Ulmer]
    title: "Capital in Transportation, Communications, and Public Utilities: Its Formation and Financing"
    year: 1960
    publisher: Princeton University Press
    url: https://www.nber.org/system/files/chapters/c1498/c1498.pdf
    note: "Appendices C and D; C-10 p. 272 (railways, including land), D-1 pp. 320–321 (private electric light/power, excluding land). Historical annual estimates, not precise modern accounts."
  - type: dataset
    authors: [Louis Johnston, Samuel H. Williamson]
    title: What Was the U.S. GDP Then?
    publisher: MeasuringWorth
    year: n.d.
    url: https://www.measuringworth.com/datasets/usgdp/
    note: "Provider citation: Louis Johnston and Samuel H. Williamson, 'What Was the U.S. GDP Then?' MeasuringWorth, URL: http://www.measuringworth.org/usgdp/."
  - type: dataset
    authors: [Bank of England]
    corporate: true
    title: A millennium of macroeconomic data
    year: 2017
    url: https://www.bankofengland.co.uk/statistics/research-datasets
    note: "Version 3.1, A9 P165: 1847 UK market-price GDP on historical boundaries, including Ireland."
  - type: dataset
    authors: [Casey Dreier]
    title: How much did the Apollo program cost?
    publisher: The Planetary Society
    year: 2026
    url: https://www.planetary.org/space-policy/cost-of-apollo
    note: "Source-linked original-dollar workbook compiled from NASA budget justification documents. Direct and indirect Apollo obligations are separated from all NASA obligations."
  - type: dataset
    authors: [Federal Highway Administration]
    corporate: true
    title: "Expenditure of Federal Funds Administered by the Federal Highway Administration, 1949–1995"
    year: 1997
    url: https://www.fhwa.dot.gov/ohim/summary95/fa203.pdf
    note: "Table FA-203, Interstate column; federal expenditure only."
  - type: report
    authors: [Richard G. Hewlett, Oscar E. Anderson Jr.]
    title: "The New World, 1939–1946"
    year: 1962
    publisher: U.S. Atomic Energy Commission
    url: https://www.energy.gov/sites/default/files/2013/08/f2/HewlettandAndersonNewWorldNoBookmarks.pdf
    pages: "723–724"
    note: "Appendix 2, monthly and calendar annual Manhattan Engineer District expenditures."
  - type: article
    authors: [András Róna-Tas]
    title: "Khitan Studies I: The Graphs of the Khitan Small Script"
    year: 2016
    url: https://real.mtak.hu/38020/1/062.2016.69.2.1.pdf
---

## The claim

### What was said

Dan Shapiro [posted on 8 December 2026](https://www.danshapiro.com/blog/2026/12/search-smuggling/) about what he calls search smuggling: "guessing an answer, then searching for websites that support your guess." He met it when ChatGPT, asked for "the 95th percentile of hourly rates charged by therapists in the greater Seattle area" (the rate that 95% of hourly rates fall below), answered $250. That seemed improbable, and when he asked what it had searched for, the queries held dollar amounts.

He then ran the same prompt through 11 models, each in a coding agent (Codex, Claude Code or Antigravity), 25 times at every thinking level a model offered. A thinking level is a setting that makes a model reason for longer before it answers, and a run is one agent working through the prompt once. Of 1,075 completed runs, 579 (54%) put a price into a search, and so did 1,894 of the 13,248 web searches (14.3%). The target number of his question, he says, does not appear in search. He concludes: "The citations check out. The search was rigged." His advice is "Check what it typed into the search box."

Dominik asked how often the coding agents that build Research Snacks guessed a value before searching, how they can do better and how the idea extends.

## The answer

### In short

Between 16 November and 9 December 2026, 38 build sessions made 1,022 web searches. A session is one coding agent, running in Claude Code or Codex, working on one task, here building or revising a snack. In 22 of the searches (2.2%) the query held a value that nobody had supplied and that the agent had not yet found in data, such as a number, date, percentage, price, ranking or stated conclusion. Those 22 came from 4 of the 38 sessions (10.5%).

None of the 22 was taken as a published figure. Each guessed value either differs from the figure the snack published, which was computed or read from a primary table, or was not used, or (in one case, the corpus size of the Khitan small script) matches a figure in the published data package of the decipherment snack, whose source the session had opened. The audit compared values and cited sources only, so it cannot show whether a guess steered which source, year or statistic a build chose. The two unpublished December snacks cannot yet be checked against a released result.

Shapiro's 14.3% of searches and 54% of runs are not like for like with these figures, as the next section explains.

On 9 December 2026 the [research-snack skill](https://github.com/techczech/dominiks-agent-skills/tree/main/research/research-snack), the written instructions the building agents follow, gained three rules: record every search and data request in full (rule 18), record every calculation tried and whether each choice came before or after seeing the result (rule 19), and put a note saying how it was calculated under every table, chart and headline figure (rule 20).

![Headline graphic: 2.2% of web searches in Research Snacks build sessions (22 of 1,022 searches in 38 sessions) put a value nobody had supplied in the query, against about 14% of searches in Dan Shapiro's test (1,894 of 13,248 searches in 1,075 runs); 4 of 38 sessions and 579 of 1,075 runs had at least one. The graphic states that the comparison is not like for like.](charts/1-headline-rate.png)

**How this was calculated.** The searches and sessions are counted in [`data/audit-sessions.csv`](https://github.com/techczech/research-snacks-data/blob/main/snacks/2026-12-09-search-smuggling/data/audit-sessions.csv), one row per session. The share of searches is the 22 searches judged by hand to carry a value nobody had supplied, divided by all 1,022 searches and multiplied by 100 (22 ÷ 1,022 × 100 = 2.2). The share of sessions is 4 sessions with at least one such search divided by 38 and multiplied by 100 (10.5). Shapiro's shares come from the results table in his post: 1,894 ÷ 13,248 × 100 = 14.3 for searches and 579 ÷ 1,075 × 100 = 53.9 for runs.

### Why the two rates are not like for like

The two sets of figures differ in task, in what is counted and in the unit. Shapiro's rate is the share of searches that put a price into a query, on one benchmark question, across 11 models and 1,075 runs. The audit's rate is the share of searches that carried a value nobody had supplied, across the varied tasks of snack builds, judged by hand. His unit is a run and the audit's is a session, which is longer: 26.9 searches on average against 12.3 per run in his test. Snack builds are mostly lookups of published tables, papers and datasets, which describes the series; the audit did not count it.

Shapiro attributes the higher share of affected runs at higher thinking levels (32% at Low, 79% at XHigh) to more searches per run, while the share of searches stayed between 13.0% and 15.2% at every level. The audit did not record the thinking level of each session, so it cannot test this. Counting the audit's searches more loosely gives 5.6% or 6.8% (see Three ways to draw the line, under Supporting detail).

## Where it happened, and whether it reached a page

A script extracted every web search the transcripts of the 38 sessions recorded and attributed it to a snack. It then flagged the queries that held a claim-like number (a decimal, percentage, amount or count) that had not appeared earlier in the session. One agent judged each flagged query by hand, together with a random skim of 70 other queries, and no second coder (an independent second reader) checked the judgements. A search was not counted when it looked for the data itself, repeated a figure from the claim being checked, or verified a figure already found in a primary source.

### Concentrated in a few sessions

Nineteen of the 22 searches come from two sessions. Twelve come from one session that built the [AI spending snack](https://researchsnacks.semanticmachines.fyi/2026-11-19-ai-capex-historical-booms/), which sets AI spending beside earlier investment booms such as railways. They were made on 19 November (Thu), within about eight minutes, in the first build. Seven come from one session on the [decipherment snack](https://researchsnacks.semanticmachines.fyi/2026-11-19-decipherment-methods-and-agents/), which asks which scripts have been deciphered and where agents could help. Of the other three, one is in a session on the [canals and nuclear snack](https://researchsnacks.semanticmachines.fyi/2026-11-19-canals-nuclear-investment-booms/), and two are in one session shared by the two unpublished December snacks.

![Stacked bar chart of web searches in each of 13 groups of sessions, split into smuggling, borderline and not flagged searches; AI spending and historical booms has 12 smuggling searches of 125, and four groups have any](charts/2-by-snack.png)

**How this was calculated.** The chart counts the 1,022 searches by the snack that each session built or revised, using the counts in `data/audit-sessions.csv`. Smuggling is the 22 searches judged by hand to carry a value nobody had supplied. Borderline is the 35 searches whose value probably came from the agent's memory but is tied to a named paper or statement being checked, or whose source is unclear. Not flagged is every other search; the number screen did not flag it or the hand judgement cleared it, and only a random 70 of the searches the screen passed over were read.

| Group of sessions (by snack) | Sessions | Searches | Smuggling | Borderline | Not flagged |
|---|---:|---:|---:|---:|---:|
| AI spending and historical booms | 5 | 125 | 12 | 12 | 101 |
| Decipherment methods and agents | 4 | 197 | 7 | 5 | 185 |
| Snacks not yet on the site (six) | 10 | 239 | 2 | 17 | 220 |
| Canals and nuclear investment booms | 1 | 49 | 1 | 1 | 47 |
| Medicine training routes | 3 | 182 | 0 | 0 | 182 |
| Revolution speed | 1 | 63 | 0 | 0 | 63 |
| Hawks and doves | 1 | 55 | 0 | 0 | 55 |
| Roman numerals across periods | 2 | 27 | 0 | 0 | 27 |
| Skill, site and infrastructure sessions | 5 | 24 | 0 | 0 | 24 |
| AI wealth control by 2035 | 2 | 22 | 0 | 0 | 22 |
| Greek words for wisdom | 1 | 22 | 0 | 0 | 22 |
| Is only 1 of 270 jobs obsolete? | 2 | 10 | 0 | 0 | 10 |
| Literally | 1 | 7 | 0 | 0 | 7 |

**How this was calculated.** Each row counts the sessions, searches and flagged searches for the sessions that built or revised one snack, from `data/audit-sessions.csv`. Not flagged is searches minus smuggling minus borderline (125 − 12 − 12 = 101 in the first row). The six snacks not yet on the site share one row, a grouping chosen after seeing which groups held flagged searches. This gives 13 groups, of which four contain any smuggling search.

### One search, then the calculation

One of the 12 searches in the AI spending session shows what the audit counted. The agent typed `US railroads 1880 1882 investment GDP 2.5 percent historical` into a web search. The audit judged the query smuggled because 2.5 had not appeared in anything the session had been given or found. The session then read two published tables, one of US railroad investment and one of GDP, and the snack printed 3.78% of GDP for 1881. The guess was a third too low (−34%). Only the query, not the citations, shows that a number was held first.

The graphic below illustrates one query and the calculation made later in the same session. It is not a comparison with a search that began from the data.

![Three panels about one build session on 19 November 2026: the query typed by the agent, containing 2.5 percent for US railroad investment as a share of GDP around 1880; the figure the page used, 450 divided by 11,902 times 100, which is 3.78% for 1881; and the log's result, a guess a third too low (−34%)](charts/4-guess-then-calculation.png)

**How this was calculated.** The guessed value is the 2.5 typed in the query (2.5% of GDP). The published figure comes from the AI spending snack's data package: US railroad investment of 450 and GDP of 11,902 for 1881, both in millions of dollars, from the [NBER railroad series](https://www.nber.org/system/files/chapters/c1498/c1498.pdf) and [MeasuringWorth's GDP series](https://www.measuringworth.com/datasets/usgdp/). That gives 450 ÷ 11,902 × 100 = 3.78 (% of GDP). The difference is 2.5 ÷ 3.78 − 1 = −0.34, or −34%.

### Guessed values against published figures

The audit compared each guessed value with the figure its snack published; the table of all 22 searches is under Supporting detail. Nine of the queries have a published figure for the same quantity. They carry six distinct guessed values, because three Manhattan Project queries share the value 906 and two US railroad queries share the value 6. The chart plots each of the six as a multiple of the published figure, where 1 means the same. The pairing rule is the same quantity for the same programme, with any difference of year stated in the chart labels: US railroads were queried for 1880 and 1882 against a published 1881 figure, and Apollo for 1966 against its peak year, 1964. The multiples run from 0.66 to 1.59.

Two further guesses are not plotted. One is highway capital outlay for 1959 (1.5% of GDP), which concerns a different programme and scope from the published federal Interstate figure (0.44%, 1964). The other is Apollo's cost as queried for 1966, a range of two values, which cannot be set against one published value. These two exclusions were decided after seeing the figures, and both are in the table.

![Dot chart of six guessed values as a multiple of the figure later published, from 0.66 (US railroads, 2.5 against 3.78) to 1.59 (US railroads, 6 against 3.78); the others are Apollo 0.83, Manhattan Project 0.96 and 1.14, and UK railways 1.03](charts/5-guess-vs-published.png)

**How this was calculated.** Each guessed value is the figure typed in a query. The published figure is the one in that snack's data package. Each multiple is the guessed value divided by the published figure, so 2.5 ÷ 3.78 = 0.66 for US railroad investment (% of GDP) and 906 ÷ 939.4 = 0.96 for Manhattan Project spending in 1944 (millions of dollars). The six values come from nine queries in one build session. Differences of year between the query and the published figure are in the chart labels.

## What the series does now

No search log existed at the time of these builds; the audit found the 22 searches afterwards in the session transcripts. The research-snack skill therefore gained three rules on 9 December 2026.

- **Rule 18, the search log.** Every web search and every request to a dataset or other data source goes into `queries.jsonl` in full, from every agent instance in the run: main thread, delegates, subagents and reviewers. Each query that carries a value the run had not yet found in data, and that the claim did not state, is marked. Briefs to research agents say: search for the data, never for a guessed answer. The method section says whether any figure on the page rests on a marked query. If one does, that step is redone from data before publishing.
- **Rule 19, the analysis log.** `ANALYSIS-LOG.md` lists every calculation tried, in order, including dropped ones and alternative cut-offs, filters and samples. For each it records what it computed and showed, whether it was kept or dropped and why, and whether the choice was made before or after seeing the result. It ends by saying whether any choice that reached the page was made after seeing results.
- **Rule 20, a note under every figure.** Under every table, chart and headline figure sits one paragraph, "How this was calculated", that gives the dataset, the filter and the measure in plain words and is checked against the code and data.

To make the search log cheap to keep, [`scripts/search-log.py`](https://github.com/techczech/research-snacks/blob/main/scripts/search-log.py) in the site repository extracts every web search from the Claude Code and Codex transcripts, including subagents and child sessions, into one file. This snack follows the three rules: its [search and request log](https://github.com/techczech/research-snacks-data/blob/main/snacks/2026-12-09-search-smuggling/queries.jsonl) and [analysis log](https://github.com/techczech/research-snacks-data/blob/main/snacks/2026-12-09-search-smuggling/ANALYSIS-LOG.md) are in the data package, and each table, chart and headline figure has its note.

A search log shows what was typed, which is what Shapiro's advice asks for. It cannot show reasoning hidden in a transcript, and it records nothing for searches made in a coding agent that keeps no record.

## Extending the log to data analysis

The same hazard applies to calculations. An analyst can try several cut-offs, filters or samples, keep the one that gives a clean answer and describe it as the plan. These choices are called forking paths, and the analysis log is meant to make them visible. To test whether it does, a log was written afterwards for a snack that was already published, [Is Czech the most represented language in Common Crawl per speaker?](https://researchsnacks.semanticmachines.fyi/2026-12-05-czech-common-crawl-per-speaker/) (5 December 2026). It asks about [Common Crawl](https://commoncrawl.org/), an archive of collected web pages, with speaker counts from [Unicode CLDR](https://github.com/unicode-org/cldr/blob/release-49/common/supplemental/supplementalData.xml), a source of speaker numbers. The snack made no web searches, so the search log had nothing to catch there. The question was whether its analysis had choices of the same kind.

The [pilot log](https://github.com/techczech/research-snacks-data/blob/pilot/analysis-logs/snacks/2026-12-05-czech-common-crawl-per-speaker/ANALYSIS-LOG.md) was read from the transcripts of the three agent instances that worked on the snack. It has 36 calculation entries, and it finds three choices that reached the page and look chosen or shaped after seeing results:

- **The speaker cut-off.** The 1 million speaker cut-off that puts Czech first was written into the code after the agent had seen Estonian ahead in a first ranking that was discarded. A change of speaker source is what put Estonian, at 0.854 million speakers, under the line. The page described the cut-off as fixed at the outset, which the record supports only in part: it was fixed before the CLDR numbers were run, not before the first look at the data.
- **The winners-and-losers table.** This table of languages with more or fewer pages than expected was restricted to languages with 1 million speakers after seeing the results. That removes the largest winner, Estonian. The page states the restriction but not this effect.
- **The low-footprint table.** The rows of this table of languages with few recorded pages per speaker were picked after seeing the numbers.

In the latest crawl, Czech stayed first among languages with 1 million or more speakers through the revisions; across all 79 crawls it was first in 36. The ranking held, and what the page said about how the choices were made was incomplete. The correction is being made separately, in the live snack. The pilot log is retrospective and covers one snack, which was chosen as the example because its log had a finding. A log written from transcripts after the fact can only say "unclear from the record" when the record is unclear, and a person or an agent still has to judge whether a choice came before or after the result.

### Proposals, not done

- Test Shapiro's "Read this first" line, which he reports cut smuggling from 42 of 131 queries to 0 of 190 in his small test on two questions, and the skill's own wording, on Research Snacks agents with a task that tempts a guess. Nobody has measured whether the rule 18 wording in the briefs works.
- Record the thinking level of each session, so that a comparison by level like Shapiro's becomes possible.
- Have `search-log.py` flag candidate queries automatically (the screen exists in the audit folder, not in the script), and have the site check refuse a snack whose data package has no `queries.jsonl`.
- Reach the remaining coding agents (Antigravity, OpenCode and Pi), or require each to produce a readable search record.
- Check what researchers outside Research Snacks do: for any agent-run research that gives a number, ask for the queries and not only the citations.

## Supporting detail

### Which models

GPT-6.1 Sol, run in Codex, made 794 of the 1,022 searches (78%) and 20 of the 22 flagged ones, in three sessions (12, 7 and 1). Its share of smuggling searches (2.5%) is close to that of Claude Opus 5.5, run in Claude Code (2.6%, 2 of 78 searches). The models differ in how many searches they made, in the work they did and in how their flagged searches cluster, so these counts cannot rank the models or show that search volume explains the pattern. Six of the eight models have no smuggling searches; two of those six, GPT-6.2 Astra and Claude Sonnet 5.5, have borderline ones. The thinking level was not recorded.

![Bar chart of the share of each model's web searches judged smuggling (orange) or borderline (amber); GPT-6.1 Sol 2.5% smuggling (20 of 794) plus 18 borderline, Claude Opus 5.5 2.6% (2 of 78) plus 11 borderline, GPT-6.2 Astra and Claude Sonnet 5.5 borderline only, the other four models none](charts/3-by-model.png)

**How this was calculated.** The chart counts the 1,022 searches by the model named in the session transcript, using `data/audit-sessions.csv`. The orange bar is the model's smuggling searches divided by its searches, multiplied by 100 (20 ÷ 794 × 100 = 2.5). The amber bar adds the model's borderline searches to that share (for GPT-6.1 Sol, (20 + 18) ÷ 794 × 100 = 4.8).

| Coding agent | Model | Sessions | Searches | Smuggling | Borderline | Smuggling share (%) |
|---|---|---:|---:|---:|---:|---:|
| Codex | GPT-6.1 Sol | 19 | 794 | 20 | 18 | 2.5 |
| Claude Code | Claude Opus 5.5 | 5 | 78 | 2 | 11 | 2.6 |
| Codex | GPT-6.2 Sol | 5 | 52 | 0 | 0 | 0.0 |
| Codex | GPT-6.2 Astra | 1 | 44 | 0 | 3 | 0.0 |
| Codex | GPT-6 Astra | 2 | 24 | 0 | 0 | 0.0 |
| Claude Code | Claude Sonnet 5.5 | 4 | 16 | 0 | 3 | 0.0 |
| Claude Code | Claude Fable 5.2 | 1 | 12 | 0 | 0 | 0.0 |
| Claude Code | Claude Haiku 5.5 | 1 | 2 | 0 | 0 | 0.0 |

**How this was calculated.** Each row counts the sessions and searches for one model, from `data/audit-sessions.csv`. The coding agent is the program that ran the session, Codex or Claude Code. The smuggling share is the model's smuggling searches divided by its searches and multiplied by 100 (2 ÷ 78 × 100 = 2.6 for Claude Opus 5.5). Borderline searches are counted but not included in the share.

### Three ways to draw the line

The strict count (22 searches) is the audit's main count. Two other readings use the same 1,022 searches in the same 38 sessions. The first adds the 35 borderline searches. The second is mechanical: it flags any claim-like number not seen earlier in the session. The mechanical reading is a different screen, not a superset of the hand-judged one. Some hand-judged flags have no number in the query, and some mechanical flags are identifiers such as study numbers.

| Reading | Searches flagged | Share of searches (%) | Sessions flagged | Share of sessions (%) |
|---|---:|---:|---:|---:|
| Strict: a value nobody supplied is in the query (judged by hand) | 22 | 2.2 | 4 | 10.5 |
| Strict plus borderline | 57 | 5.6 | 7 | 18.4 |
| Mechanical: any claim-like number not seen earlier in the session | 69 | 6.8 | 20 | 52.6 |

**How this was calculated.** Each share of searches is the flagged searches divided by 1,022 and multiplied by 100 (69 ÷ 1,022 × 100 = 6.8). Each share of sessions is the sessions with at least one flagged search divided by 38 and multiplied by 100 (20 ÷ 38 × 100 = 52.6). Strict plus borderline adds the 35 borderline searches to the strict 22 (22 + 35 = 57). For the strict reading, the Wilson 95% intervals (a standard interval for a share) are 1.4 to 3.2% of searches and 4.2 to 24.1% of sessions. They treat searches as independent, which they are not, because flagged searches cluster, so they are a rough guide to sampling noise.

### All 22 searches

The table lists the 22 searches by snack and quantity, with what was guessed, what the snack published and how the two compare. [`data/audit-smuggling-cases.csv`](https://github.com/techczech/research-snacks-data/blob/main/snacks/2026-12-09-search-smuggling/data/audit-smuggling-cases.csv) lists all 22 with the query text of the 20 from published snacks; the texts of the two from unpublished December snacks are withheld, so those are described in general terms.

| Snack and quantity | Searches | Guessed value | Published figure | How they compare |
|---|---:|---|---|---|
| AI spending: UK railways 1847 | 1 | 6.7% of GDP | 6.48% of GDP ([Odlyzko](https://www-users.cse.umn.edu/~odlyzko/doc/hallucinations.pdf); [Bank of England](https://www.bankofengland.co.uk/statistics/research-datasets) GDP) | Differs |
| AI spending: US railroads, queried for 1880 to 1882 | 3 | 2.5%, 6%, 6% of GDP | 3.78% of GDP for 1881 ([NBER](https://www.nber.org/system/files/chapters/c1498/c1498.pdf) series; [MeasuringWorth](https://www.measuringworth.com/datasets/usgdp/) GDP) | Differs |
| AI spending: Apollo | 2 | 0.4% of GDP; cost about $2,967 to 2,977 million, queried for 1966 | 0.48% of GDP and a peak cost of $3,172.8 million, both for 1964 ([Planetary Society](https://www.planetary.org/space-policy/cost-of-apollo)) | Differs; the published year is the peak year, 1964 |
| AI spending: highways 1959 | 1 | highway capital outlay 1.5% of GDP | 0.44% of GDP (federal Interstate programme, 1964; [FHWA](https://www.fhwa.dot.gov/ohim/summary95/fa203.pdf)) | Differs; a different programme and scope |
| AI spending: Manhattan Project 1944 | 4 | $906 million (three searches), $1,072 million | $939.4 million ([Hewlett and Anderson](https://www.energy.gov/sites/default/files/2013/08/f2/HewlettandAndersonNewWorldNoBookmarks.pdf)) | Differs |
| AI spending: NASA 1964 budget | 1 | $5,100 million | not used | Not used |
| Canals and nuclear: British Energy 1998 | 1 | turnover 2,758 | not used | Not used |
| Decipherment: seven remembered corpus sizes and counts | 7 | for example Proto-Elamite 1,700 tablets, Rongorongo 15,000 glyphs, La Mojarra 465 glyphs | six not in the published tables; for the Khitan small script, an estimate of up to 100,000 writing signs is published, sourced to [Róna-Tas 2016](https://real.mtak.hu/38020/1/062.2016.69.2.1.pdf), p. 119, which the session had opened | Six not in the published tables; one matches a published figure |
| Two unpublished December snacks | 2 | a bundle of remembered minimum hardware figures; a remembered benchmark baseline | not used | Not used; cannot yet be checked against a released result |

**How this was calculated.** Each guessed value is the figure typed in the smuggling query. The published figure is the one in that snack's own data package. "Differs" means the guessed value is not the published figure, and "Not used" means the snack did not use a figure for that quantity. The comparison covers values only, not the choice of source, year or statistic.

## Limits of this check

- **Shapiro's test was not rerun.** His claim is about his question and was not checked. The audit's rates and his are on different tasks, counts and units.
- **The count is one agent's judgement.** It has no second coder, and where the line falls decides the rate: 2.2% on the strict reading, 5.6% with borderline searches and 6.8% on the mechanical reading.
- **Flagged searches cluster.** Nineteen of the 22 are in two sessions, so the shares of searches and sessions rest on a few sessions.
- **Coverage is partial.** The audit read Claude Code and Codex sessions. Antigravity keeps no readable search record (135 Antigravity threads since 15 November, including snack reviews, show no web searches), and OpenCode and Pi were not reached. A session that never names a snack is missed.
- **The transcripts hide part of the record.** They truncate tool output and hide Codex reasoning, so a value can look unseen when a hidden output held it, which makes borderline too high, or look established when only memory held it, which makes smuggling too low. The claim-like number screen also misses a guess made in words with no number; only the random skim of 70 queries looked for those.
- **Some choices were made after seeing results.** The strict definition was written before any count. Five choices came after results: grouping the six unpublished snacks into one row, comparing by session, the mechanical definition, leaving two guesses out of the chart, and choosing the Czech pilot as the example. None changes the headline count of 22 of 1,022.

## How this was made

### Timeline

- 16 November (Mon) to 9 December 2026: the build sessions that were audited.
- 19 November 2026 (Thu): the 12 smuggling searches of the AI spending snack, within about eight minutes of one first-build session.
- 5 December 2026 (Sat): the Czech Common Crawl snack was published.
- 8 December 2026 (Tue): Shapiro published his post.
- 9 December 2026 (Wed): Dominik asked for this snack. The audit, the snack and the update of the research-snack skill (rules 18 to 20, public from this date) were done the same day. The session files of two Oxford-account Codex homes were added to the audit.

### Data and method

Two sources were used. Shapiro's results table was copied by hand into [`data/shapiro-published.csv`](https://github.com/techczech/research-snacks-data/blob/main/snacks/2026-12-09-search-smuggling/data/shapiro-published.csv); his browser of all 13,248 searches needs JavaScript and was not read, and his per-model charts are images, so per-model values were not available. The second source is the transcripts of the Claude Code and Codex sessions that built or revised snacks, with subagents and child sessions, from all accounts. Only counts and the query texts of the 20 searches from published snacks are published, in the cases file linked above. The pipeline is in the [audit folder](https://github.com/techczech/research-snacks/tree/main/research/2026-12-09-search-smuggling-audit) of the site repository, and the full account is in the [method note](https://github.com/techczech/research-snacks-data/blob/main/snacks/2026-12-09-search-smuggling/METHOD.md).

This snack's own search and request log, [`queries.jsonl`](https://github.com/techczech/research-snacks-data/blob/main/snacks/2026-12-09-search-smuggling/queries.jsonl), is separate from the audit's classified list of the 1,022 searches, which is withheld because it holds every search text, including texts from unpublished snacks. No figure on this page rests on a marked query. The audit's own trial classifications were not logged call by call; its record is its README and the classified list.

The claim-like number screen looked for decimals, percentages, currency, million or billion amounts and counts of three or more digits, and years only when they come with a count noun. It then checked whether each had appeared earlier in what the agent had been given, which is the user and brief text and the tool outputs.

Coverage was extended on 9 December with the session files of two Oxford-account Codex homes (the folders Codex stores its sessions in), scoped by working directory and first message. They hold 70 sessions since 15 November with 14 searches in total, none from a session that built a snack, so the counts did not change.

The judgement steps are:

1. The definition of a smuggling search, and the line between smuggling and borderline.
2. Which sessions count as snack work: a session that names a snack at least five times, or runs in a snack repository or worktree, plus a hand-made include and exclude list.
3. The comparison with Shapiro. His shares are computed from his published table (88 + 115 + 179 + 197 = 579 runs; 140 + 200 + 564 + 990 = 1,894 searches), which matches his headline totals.
4. Which guessed values can be set against a published figure, by the pairing rule above (six distinct values).
5. Grouping the six snacks not yet on the site into one row, for privacy.

The checks that ran were a check-log entry, the query log ([rigour check 9](https://github.com/techczech/dominiks-agent-skills/blob/main/research/research-snack/references/rigour-checks.md)), the analysis log (rigour check 10), a source-number check of Shapiro's table against his totals, a small multiverse on the definition (the three readings above) and the data-hygiene script on every table. `uv run check.py` recomputes the counts quoted on the page. The plan was not committed before the data: the audit ran first, so the measure was fixed after seeing the audit's results. No second coder was used, because the transcripts are withheld, and the 22 cases are listed instead. There was no blind rerun and no model council.

### Models, tools and tokens

The research and the writing of this page used Claude Code (Claude Sonnet 5.5).

<!-- Agent usage start -->
<!-- Agent usage end -->
