---
id: 2026-12-05-czech-common-crawl-per-speaker
title: Is Czech the most represented language in Common Crawl per speaker?
date: 2026-12-05
author: Dominik Lukeš
claim: "I think I found, if I remember correctly, that Czech was the most represented language per capita of the country or native speakers."
claim_source: https://commoncrawl.github.io/cc-crawl-statistics/plots/languages
verdict: Mostly yes, with one clear exception. Among languages with a million or more speakers Czech has the most Common Crawl pages per speaker, but only narrowly, and Estonian has almost twice as many. Online speakers explain about 40% of the differences between languages; wealth and official status explain much of the rest.
time_taken: "About 25 minutes of agent time, from the request to the local preview checkpoint (5 December, UK time)."
human_time: "About one minute to pose the question (estimate). Excludes reading the preview."
tools: [Claude Code (Claude Sonnet 5.5), Python, Vega-Lite]
data_sources: [Common Crawl crawl statistics, Unicode CLDR 49, World Bank Open Data, FineWeb-2 language distribution, Wikipedia editions, Wikidata, Ethnologue 2026 (via Wikipedia)]
summary: "In the November 2026 Common Crawl, Czech has 26.2 million pages, 1.19% of the crawl, or 1.98 pages per speaker. That is the highest of 119 languages with a million or more speakers, ahead of Latvian (1.92) and Slovene (1.76). Estonian, below that cut-off, has 3.88. Czech ranked first to fourth in all 79 crawls since 2018. Online speakers, national wealth and official status together account for 78% of the variation in pages per language."
references:
  - type: webpage
    authors: [Common Crawl]
    corporate: true
    title: Statistics of Common Crawl Monthly Archives, distribution of languages
    url: https://commoncrawl.github.io/cc-crawl-statistics/plots/languages
  - type: webpage
    authors: [Common Crawl]
    corporate: true
    title: Statistics of Common Crawl Monthly Archives, top-level domains of the latest monthly crawl
    url: https://commoncrawl.github.io/cc-crawl-statistics/plots/tld/latestcrawl.html
  - type: dataset
    authors: [Unicode Consortium]
    corporate: true
    title: Unicode Common Locale Data Repository (CLDR), release 49, supplementalData.xml
    year: 2026
    url: https://github.com/unicode-org/cldr/blob/release-49/common/supplemental/supplementalData.xml
  - type: dataset
    authors: [World Bank]
    corporate: true
    title: "Individuals using the Internet (% of population), IT.NET.USER.ZS"
    url: https://data.worldbank.org/indicator/IT.NET.USER.ZS
  - type: dataset
    authors: [World Bank]
    corporate: true
    title: "School enrollment, tertiary (% gross), SE.TER.ENRR"
    url: https://data.worldbank.org/indicator/SE.TER.ENRR
  - type: dataset
    authors: [Guilherme Penedo, Hynek Kydlíček, Vinko Sabolčec, Bettina Messmer, Negar Foroutan, Amir Hossein Kargaran, Colin Raffel, Martin Jaggi, Leandro Von Werra, Thomas Wolf]
    title: "FineWeb2: One Pipeline to Scale Them All — Adapting Pre-Training Data Processing to Every Language"
    year: 2025
    url: https://huggingface.co/datasets/HuggingFaceFW/fineweb-2
  - type: webpage
    authors: [Wikipedia contributors]
    title: List of Wikipedias
    url: https://en.wikipedia.org/wiki/List_of_Wikipedias
  - type: webpage
    authors: [Wikipedia contributors]
    title: List of languages by total number of speakers
    note: Table of Ethnologue 2026 figures
    url: https://en.wikipedia.org/wiki/List_of_languages_by_total_number_of_speakers
  - type: webpage
    authors: [Wikidata contributors]
    title: Wikidata, language items (ISO 639 codes)
    url: https://www.wikidata.org/
  - type: webpage
    authors: [Google]
    corporate: true
    title: Compact Language Detector 2 (CLD2)
    url: https://github.com/CLD2Owners/cld2
---

## The claim

### What was said

Dominik remembered from an earlier look at Common Crawl that "Czech was the most represented language per capita of the country or native speakers". He asked for the claim to be checked, for other languages to be set beside it, and for guesses at what decides a language's share. His request also asked about the winners and losers and about languages with low digital footprints. The figures he saw are not recorded, so this page measures the claim afresh.

### Where the number seems to come from

[Common Crawl](https://commoncrawl.org/) publishes monthly crawls of the web. Its [crawl statistics](https://commoncrawl.github.io/cc-crawl-statistics/plots/languages) give the number of pages whose main language is each language, from the CLD2 language detector. Those counts do not carry speakers or population, so a per-speaker claim needs a second source. This check uses Unicode's CLDR for speakers and territory data and the World Bank for internet use and education.

The claim has two parts. The fact: is Czech first for pages per speaker? The meaning: what decides how many pages a language has?

## The answer

### In short

Czech is first among languages with a million or more speakers: 26.2 million pages in the November 2026 crawl (CC-MAIN-2026-47), 1.19% of all pages, and 1.98 pages per speaker. English has 0.54. The lead is narrow. Latvian has 1.92 and Slovene 1.76.

It is not the highest overall. Estonian has 3.88 pages per speaker, nearly twice the Czech figure, and Icelandic (2.20) also passes Czech. Both have under a million speakers. Estonian beat Czech in all 79 crawls since 2018-34. On domains the picture is the same: the country domain .ee has 3.31 pages per resident and .cz 2.32, with no language detection involved.

Czech's rank among languages with a million or more speakers was first in 36 of those 79 crawls, and fourth or better in all of them.

![Bar chart of the 20 languages with the most Common Crawl pages per speaker among languages with a million or more speakers; Czech is first at 1.98](charts/1-pages-per-speaker.png)

| Rank | Language | Pages | Speakers (millions) | Pages per speaker |
|---:|---|---:|---:|---:|
| 1 | Czech | 26,205,406 | 13.2 | 1.98 |
| 2 | Latvian | 2,106,702 | 1.1 | 1.92 |
| 3 | Slovene | 3,454,236 | 2.0 | 1.76 |
| 4 | Lithuanian | 3,941,037 | 2.4 | 1.64 |
| 5 | Danish | 11,493,366 | 7.2 | 1.59 |
| – | Estonian (under 1 million speakers) | 3,311,029 | 0.9 | 3.88 |
| – | English | 943,715,040 | 1,733 | 0.54 |

The [full table of 760 language rows](https://github.com/techczech/research-snacks-data/blob/main/snacks/2026-12-05-czech-common-crawl-per-speaker/expected/languages-latest.csv) is in the checking package; 324 have a million or more speakers.

### Does the "most" survive other choices?

Czech's rank depends on where the line is drawn and on the denominator. Seven choices, fixed in the code before the CLDR numbers were first run (the baseline is the first row):

| Choice | Czech rank | Languages ranked | Top three |
|---|---:|---:|---|
| Baseline: 1M+ speakers, latest crawl | 1 | 119 | Czech, Latvian, Slovene |
| 0.5M+ speakers | 2 | 124 | Estonian, Czech, Latvian |
| 2M+ speakers | 1 | 109 | Czech, Lithuanian, Danish |
| 5M+ speakers | 1 | 94 | Czech, Danish, Finnish |
| Per internet-using speaker | 1 | 119 | Czech, Latvian, Slovene |
| Mean of the last four crawls | 1 | 119 | Czech, Latvian, Slovene |
| Country view: pages per resident of the main territory | 2 | 119 | Estonian, Czech, Danish |

So the memory is right for "per speaker among sizeable languages" and wrong for "per capita of the country" unless Estonia is left out. Czech is second in the country view because Estonian is.

![Line chart of pages per speaker in each crawl from 2018-34 to 2026-47 for Czech, Estonian, Danish, Dutch, Polish, German and English; Estonian is highest throughout and Czech second to fifth](charts/4-czech-over-crawls.png)

### What decides a language's share?

The second part of the claim is about meaning: why would Czech do so well? A simple fit to 120 languages with half a million speakers or more shows how far a few measurable things go.

| Model | Languages | Share of variation explained (R²) | Reading |
|---|---:|---:|---|
| A: online speakers | 120 | 0.39 | Ten times more online speakers goes with about fifteen times more pages. |
| B: A plus GDP per head | 120 | 0.66 | Ten times more GDP per head goes with about 46 times more pages, holding online speakers fixed. |
| C: B plus tertiary enrolment | 120 | 0.68 | Education adds almost nothing beyond income. |
| D: C plus official status | 120 | 0.78 | A language that is official somewhere has about ten times more pages than one that is not, holding the rest fixed. |

"Online speakers" is speakers multiplied by internet use in the territories where the language is spoken. These are associations in one crawl, not causes, and the models are descriptive.

![Scatter plot of pages in the crawl against online speakers on log scales, with a fitted line; Czech sits well above the line and English at the top right](charts/2-pages-vs-online-speakers.png)

Seven hypotheses, and what the check could say about each:

| Hypothesis | Test | Result |
|---|---|---|
| More speakers online means more pages | Model A | Supported: slope above 1, so large languages gain more than in proportion. |
| Richer countries publish more per speaker | Model B | Supported: the largest single step (0.39 to 0.66). |
| Higher education means more pages | Model C | Barely: adds 0.02 to R² beyond income. |
| Official status brings more pages | Model D | Supported: adds 0.11 to R² beyond the others. |
| Religious or missionary text inflates small languages | Correlation of the residual with FineWeb-2's Bible ratio, 66 languages | Not supported (r = −0.22). |
| The detector (CLD2) creates the pattern | Compare Common Crawl and FineWeb-2 (a different detector, same crawls) ranks per speaker; check .cz and .ee by domain | The top does not depend on it (ranks agree, Spearman 0.96; .ee above .cz without detection). Among tiny languages the two disagree sharply (below). |
| Czech and Estonian specifics: local publishing culture, domain registrations, e-commerce, machine-translated sites, the crawler's seed list | Not tested | Open. The domain data point to local sites: .cz holds 25.1 million pages, close to the 26.2 million that the detector calls Czech. |

The ccTLD figures are one measurement the language statistics cannot supply: they attribute pages to a country rather than a language.

| Country domain | Pages | Residents (CLDR) | Pages per resident |
|---|---:|---:|---:|
| .ee | 3,948,292 | 1,193,790 | 3.31 |
| .cz | 25,146,730 | 10,837,900 | 2.32 |
| .nl | 33,253,194 | 17,772,400 | 1.87 |
| .dk | 11,120,224 | 5,973,140 | 1.86 |
| .ch | 14,486,200 | 8,860,570 | 1.64 |
| .sk | 9,047,020 | 5,563,650 | 1.63 |

## Winners and losers

### Against what the model expects

Model B predicts each language's page count from online speakers and income. The chart shows the biggest gaps among languages with a million or more speakers. A value of ×10 means ten times as many pages as predicted.

![Bar chart on a log scale of observed pages as a multiple of expected pages for the twelve largest over-performers and twelve largest under-performers; Kirundi at 21.5 times and Kashmiri at 0.003 times](charts/3-winners-losers.png)

| | Language | Pages | Expected | Times expected | Speakers (millions) |
|---|---|---:|---:|---:|---:|
| Winners | Kirundi | 2,900 | 134 | 21.5 | 8.6 |
| | Lingala | 13,566 | 635 | 21.3 | 4.0 |
| | Malagasy | 84,095 | 4,237 | 19.8 | 26.5 |
| | Latvian | 2,106,702 | 119,910 | 17.6 | 1.1 |
| | Ukrainian | 14,886,150 | 962,504 | 15.5 | 24.7 |
| | Macedonian | 903,684 | 68,353 | 13.2 | 1.6 |
| | Slovene | 3,454,236 | 330,399 | 10.5 | 2.0 |
| | Czech | 26,205,406 | 2,667,153 | 9.83 | 13.2 |
| Losers | Kashmiri | 159 | 50,172 | 0.003 | 6.0 |
| | Zhuang | 1,694 | 227,607 | 0.007 | 4.4 |
| | Northern Sotho | 2,704 | 123,803 | 0.022 | 5.7 |
| | Javanese | 77,792 | 3,029,827 | 0.026 | 96.2 |
| | Scots | 14,119 | 350,684 | 0.040 | 1.7 |
| | Sundanese | 37,722 | 869,921 | 0.043 | 33.8 |
| | Quechua | 19,750 | 272,349 | 0.073 | 11.9 |

Two groups of winners: central and eastern European languages (Latvian, Macedonian, Slovene, Czech, Lithuanian, Slovak, Ukrainian) and a few African languages. The African winners sit on very low expected counts (a few hundred to a few thousand pages), so one website or a detector slip could account for them. This check did not look at the pages.

The losers are mostly languages with large speaker numbers and weak web publication: Indonesian regional languages (Javanese, Sundanese), South African languages (Northern Sotho, Tswana, Venda, Swazi, Xhosa), Andean languages (Quechua, Aymara) and Kashmiri. Hindi, Chinese and Arabic sit at 0.44, 0.49 and 0.69 times what the model expects, while Vietnamese, Persian and Indonesian are above it (6.9, 5.3 and 3.7). The model's expectations for the very largest languages are the least certain, because few languages are near them.

## Low digital footprints

### Languages the crawl barely holds

Among languages the detector recognises, with a million or more speakers, pages per speaker fall to about a thousandth of Czech's or lower:

![Bar chart on a log scale of the 20 lowest pages per speaker among recognised languages with a million or more speakers](charts/5-lowest-per-speaker.png)

| Language | Speakers (millions) | Common Crawl pages per speaker | FineWeb-2 words per speaker | Wikipedia articles |
|---|---:|---:|---:|---:|
| Czech (for comparison) | 13.2 | 1.98 | 2,680 | 603,840 |
| Welsh | 0.9 | 0.28 | 568 | 284,939 |
| Basque | 1.0 | 0.84 | 688 | 506,692 |
| Hausa | 45.2 | 0.0019 | 6.1 | 122,352 |
| Yoruba | 31.8 | 0.0012 | 1.9 | 41,392 |
| Swahili | 194.1 | 0.0013 | 3.0 | 139,892 |
| Amharic | 39.2 | 0.0025 | 6.1 | 15,752 |
| Quechua | 11.9 | 0.0017 | 0.2 | 24,750 |
| Wolof | 13.2 | 0.0003 | 0.3 | 1,766 |
| Cebuano | 28.4 | 0.0018 | 4.7 | 6,116,380 |

Some languages have no detector category at all. 205 languages with a million or more speakers appear in the speaker data but have no page count in Common Crawl's statistics. Many look like varieties that the detector would count under a larger language (Egyptian, Algerian and Sudanese Arabic; Yue, Wu and Hakka Chinese; languages of northern India such as Awadhi and Bhojpuri), so absence there may reflect the detector's categories more than an absent web; this was not checked page by page. Fula (9.0 million speakers) has no category but a Wikipedia edition with 22,897 articles.

### Three footprints disagree at the margin

Wikipedia gives a second footprint that does not depend on Common Crawl. FineWeb-2 is built from Common Crawl but identifies languages with a different tool. Across 113 languages with all three, Common Crawl and FineWeb-2 ranks per speaker agree closely (Spearman 0.96). Common Crawl and Wikipedia agree less (0.78). Czech is 1st on Common Crawl, 8th on FineWeb-2 and 23rd on Wikipedia.

The Wikipedia ranking is led by languages with huge editions of a different kind (Cebuano and Waray editions are widely reported to be largely bot-created; not checked here): Cebuano has 6.1 million articles for 28.4 million speakers and 0.0018 Common Crawl pages per speaker; Waray has 1.27 million articles and 0.0096. Basque is first on Wikipedia and fifteenth on Common Crawl.

Where Common Crawl and FineWeb-2 disagree most, Common Crawl ranks the language much higher than FineWeb-2 does: Waray (64th against 112th), Sango, Guarani, Scots (69th against 89th) and Quechua.

## Limits of this check

- **Speaker counts are estimates.** CLDR counts people who use a language, including second-language users, from territory-level percentages. It is not a census and not native speakers. Czech gets 13.2 million, above common first-language figures, because Czech users are counted in several territories. CLDR and the Ethnologue 2026 totals agree for 36 large languages (correlation of logarithms 0.94), but that check covers only large languages and the Ethnologue figures are read from a Wikipedia table, not from Ethnologue.
- **The cut-off decides the winner.** At 1 million speakers Czech is first, at half a million Estonian is. The cut-off was fixed at the outset and is varied in the multiverse above.
- **One detector.** Common Crawl's language is the first language [CLD2](https://github.com/CLD2Owners/cld2) returns for a page. CLD2 knows a limited set of languages, folds closely related varieties together (it reports Norwegian Bokmål and Nynorsk, and Bosnian, Croatian and Serbian, under separate codes, which a user may or may not merge) and can mistake short or mixed pages. 3.0% of pages have no confident language and are left out of every per-language figure. The number of pages is also not the amount of text: a page may be a product listing or a machine translation.
- **Pages are not people or quality.** The crawl is shaped by Common Crawl's seeds and crawler rules, not by who reads a page. A language with a very large number of near-duplicate pages (shops, listings, translated spam) scores high.
- **A crawl is one month.** Czech's own figure ranges from 1.71 to 2.93 pages per speaker across the 79 crawls, so its first place in one month is not a stable fact.
- **The model is a description.** It fits 120 languages, uses territory averages for internet use and income, and does not control for the language's script, history, state or diaspora. The standard errors are not reported.
- **The ccTLD table lists only the larger domains,** so smaller territories are missing from it. A domain is not a language: pages on .cz include non-Czech pages and some Czech pages sit on .com.
- **Languages with fewer than half a million speakers** are not in the model, and Latin and Esperanto (no CLDR speaker figure to speak of) are not ranked.

## How this was made

### Timeline

- 5 December (Sat), UK time. The request arrived through the research coordinator. The agent read the research-snack process, set the question out in two parts (the Czech fact and what drives representation), and fetched the sources.
- The first speaker source tried, Wikidata's speaker-count property, held mixed years and definitions (French at 77 million, Spanish at 89 million) and was dropped for Unicode CLDR, which uses one method throughout. Wikipedia's Ethnologue table became the cross-check.
- A first draft of the by-crawl chart title said Czech "led since 2018". The rank column showed it was first in only 36 of 79 crawls, so the title changed.
- The Wikipedia language list and the FineWeb-2 dataset card gave 80 languages, not the full set, until the card's link to the full distribution file was followed.
- The ccTLD check was added after the first Estonian result, to test whether the Czech and Estonian pattern comes from the language detector.
- Local preview checkpoint: about 21:35 UK time.

### Data and method

The footprint is Common Crawl's own count of pages by primary language in crawl CC-MAIN-2026-47, with all crawls since 2018-34 for the over-time chart. Speakers, territory income and literacy come from Unicode CLDR release 49. Internet use and tertiary enrolment come from the World Bank (latest value 2015 to 2024). FineWeb-2 and Wikipedia are secondary footprints. Wikidata links the ISO 639-1, ISO 639-3 and Wikimedia language codes.

The code is plain Python. The judgement steps are the 1 million speaker threshold, the code matching between sources, the country assignment (60% or more of speakers in one territory), the mapping of domains to territories and the choice of model variables. They are described in the [method note](https://github.com/techczech/research-snacks-data/blob/main/snacks/2026-12-05-czech-common-crawl-per-speaker/METHOD.md).

The plan was not committed before the data were pulled (rigour check 1 not used). Added after seeing first results, and so exploratory: the country-domain check, model D (official status), the Bible-ratio test and the rank-by-crawl column. Checks that ran: a check-log entry; the data-hygiene script on every table (FineWeb-2 dashes in the word column read as zero words, others kept as missing); a source-number check of CLDR speakers against Ethnologue totals for 36 languages; a small multiverse on Czech's rank (seven choices); a cross-check against two other footprints; and a detector-free check by country domain. No second coder was used, as nothing was hand-coded, and there was no blind rerun. No model council was used.

### Models, tools and tokens

The research used Claude Code (Claude Sonnet 5.5) with Python and Vega-Lite for the charts. The data came from public statistics pages and APIs, with no other model.

<!-- Agent usage start -->
The research agent's Claude Code session, resolved up to the preview deploy (first call 21:09 UK time on 5 December; about 25 minutes of wall-clock time). The repository's usage script did not read the Claude Code transcript folder on this machine, so the same per-message count was run inline on the session's own transcript (deduplicated by message identifier). The coordinating thread that commissioned the work and its other turns are outside this estimate. No subagents or delegated threads were used.

| Agent | Harness | Model | Calls | Input (uncached) | Cached read | Cache write | Reasoning | Output | Total |
|---|---|---|---:|---:|---:|---:|---:|---:|---:|
| Research agent | Claude Code | claude-sonnet-5-5 | 103 | 206 | 17,766,446 | 236,090 | 32,305 | 104,984 | 18,107,726 |
| **Total** |  |  | 103 | 206 | 17,766,446 | 236,090 | 32,305 | 104,984 | 18,107,726 |

Input (uncached) excludes cached reads and cache writes. Total adds uncached input, cached reads, cache writes and output. Reasoning is included in output.
<!-- Agent usage end -->
