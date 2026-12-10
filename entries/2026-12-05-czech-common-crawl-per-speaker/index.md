---
id: 2026-12-05-czech-common-crawl-per-speaker
title: Is Czech the most represented language in Common Crawl per speaker?
date: 2026-12-05
shortlink: rs-pnqt
author: Dominik Lukeš
aim: "Check whether Czech is the most represented language in Common Crawl per speaker, set other languages beside it, and see how far online speakers, wealth, education and official status explain how many pages a language has."
prompted_by: {title: "Common Crawl language statistics", url: "https://commoncrawl.github.io/cc-crawl-statistics/plots/languages", background: "Dominik remembered from an earlier look at Common Crawl, a public archive of monthly crawls of the web, that “Czech was the most represented language per capita of the country or native speakers”. The figures he saw were not recorded, so the claim had to be measured afresh. Common Crawl's statistics count pages by language but carry no speaker numbers, so a per-speaker comparison needs a second source."}
finding: "Partly. Among languages with a million or more speakers Czech has the most Common Crawl pages per speaker, but only narrowly, and that cut-off was chosen after Estonian, with almost twice Czech's figure, had come out on top. Online speakers explain about 40% of the differences between languages; wealth and national official status explain much of the rest, and education adds almost nothing."
time_taken: "About 25 minutes of agent time from the request to the first preview (5 December, UK time), then about 20 minutes to revise after an independent review."
human_time: "About one minute to pose the question (estimate). Excludes reading the preview."
tools: [Claude Code (Claude Sonnet 5.5), Python, Vega-Lite]
data_sources: [Common Crawl crawl statistics, Unicode CLDR 49, World Bank Open Data, FineWeb-2 language distribution, Wikipedia editions, Wikidata, Ethnologue 2026 (via Wikipedia)]
summary: "In the November 2026 Common Crawl, Czech has 26.2 million pages, 1.19% of the crawl, or 1.98 pages per speaker. That is the highest of 120 languages with a million or more speakers, ahead of Latvian (1.92) and Slovene (1.76), but the cut-off was set after a first ranking had shown Estonian (3.88, under a million speakers) ahead. Among those languages Czech ranked first to fourth in all 79 crawls since 2018. Online speakers, wealth, education and official status together account for 78% of the variation in pages between 121 languages."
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

The first place depends on the 1 million line, and that line was not fixed in advance. A first ranking, with speaker counts from Wikidata and no minimum, put Estonian ahead of Czech (Czech was eleventh), below a few tiny and constructed languages (Volapük, Latin). A minimum number of speakers was then added, the speaker source was switched to Unicode CLDR because some Wikidata counts looked wrong, and the 1 million line was written into the code. No reason for choosing 1 million rather than another number is recorded. CLDR counts Estonian at 0.85 million, under the line; Wikidata's 1.25 million would have been over it. The record does not settle whether the line was meant to exclude Estonian, but the note written at the time reads "Estonian still tops the list, so I want a minimum speaker threshold". At half a million speakers Estonian is first and Czech second. So Czech is first only among languages above a line chosen after Estonian was seen on top. See [Corrections](#corrections).

With no minimum at all, Czech is sixth of 152 languages with a speaker count and a page: behind Estonian (3.88), Icelandic (2.20) and three languages with 1,000 to 17,000 speakers in CLDR (Latin, Manx, Sanskrit). The chart marks the languages under a million speakers.

![Bar chart of pages per speaker for the top 20 of 152 languages of any size; Latin, Manx, Sanskrit, Estonian and Icelandic, all under a million speakers and shown hatched, are above Czech, which is sixth at 1.98](charts/6-pages-per-speaker-all-sizes.png)

**How this was calculated.** The same pages (latest crawl, CC-MAIN-2026-47) and the same CLDR 49 speaker counts as the first chart, but for every language that has a CLDR speaker count above zero and at least one page: 152, of which 32 have under a million speakers. No minimum is applied, because a minimum is the choice the page is about; a cut at half a million would still leave out Icelandic (0.36 million speakers). Languages without a CLDR speaker count (Esperanto, Volapük and others) cannot be ranked. The chart shows the 20 highest values. Latin, Manx and Sanskrit have a few thousand CLDR speakers or fewer, so their ratios say little about a population; their bars are cut at 4.6 and the real values are in the labels.

**How this was calculated.** Pages are Common Crawl's own count, for the crawl CC-MAIN-2026-47, of pages whose main language, as labelled by the CLD2 detector, is the language named (Norwegian Nynorsk pages are added to Norwegian). Share is those pages divided by all pages in the crawl, including the 3.0% with no confident language. Speakers come from Unicode CLDR 49: for each territory, its population times the share who use the language, added up over territories, second-language users included. Pages per speaker is pages divided by speakers. The rank is among the 120 languages with a million or more speakers and at least one page.

It is not the highest overall. Estonian has 3.88 pages per speaker, nearly twice the Czech figure, and Icelandic (2.20) also passes Czech. Both have under a million speakers. Estonian beat Czech in all 79 crawls since 2018-34. On domains the picture is similar: the country domain .ee has 3.31 pages per resident, .is 3.06 and .cz 2.32, with no language detection involved.

Czech's rank among languages with a million or more speakers was first in 36 of those 79 crawls, and fourth or better in all of them.

**How this was calculated.** Estonian and Icelandic are measured exactly like Czech but are not ranked, because CLDR gives them under a million speakers. For the crawl comparison, pages per speaker is worked out in each of the 79 crawls from CC-MAIN-2018-34 to CC-MAIN-2026-47 with one fixed speaker count per language (today's), and Czech is ranked among the languages with a million or more speakers; for Estonian against Czech the two ratios are compared directly. For domains, pages under the two-letter domain in the latest crawl are divided by the country's population in CLDR.

![Bar chart of the 20 languages with the most Common Crawl pages per speaker among languages with a million or more speakers; Czech is first at 1.98](charts/1-pages-per-speaker.png)

**How this was calculated.** The 20 highest pages-per-speaker values among the 120 languages with a million or more speakers and at least one page, latest crawl, as defined above.

| Rank | Language | Pages | Speakers (millions) | Pages per speaker |
|---:|---|---:|---:|---:|
| 1 | Czech | 26,205,406 | 13.2 | 1.98 |
| 2 | Latvian | 2,106,702 | 1.1 | 1.92 |
| 3 | Slovene | 3,454,236 | 2.0 | 1.76 |
| 4 | Lithuanian | 3,941,037 | 2.4 | 1.64 |
| 5 | Danish | 11,493,366 | 7.2 | 1.59 |
| 6 | Norwegian (Bokmål and Nynorsk) | 8,032,318 | 5.5 | 1.46 |
| – | Estonian (under 1 million speakers) | 3,311,029 | 0.9 | 3.88 |
| – | English | 943,715,040 | 1,733 | 0.54 |

**How this was calculated.** Rows 1 to 6 are the top six of that ranking. Estonian and English are added for comparison and carry no rank. Speakers are rounded to 0.1 million here; pages per speaker uses the unrounded counts. Norwegian adds Nynorsk pages and, within each territory, takes the largest CLDR share among Norwegian's variants instead of summing them.

The [full table of 758 language rows](https://github.com/techczech/research-snacks-data/blob/main/snacks/2026-12-05-czech-common-crawl-per-speaker/expected/languages-latest.csv) is in the checking package; 324 have a million or more speakers.

### Does the "most" survive other choices?

Czech's rank depends on where the line is drawn and on the denominator. Seven choices were listed before the CLDR ranking was first run. The baseline in the first row was not independent of what had been seen: its 1 million line came after an earlier ranking had put Estonian ahead of Czech (see [Corrections](#corrections)). The six variations were fixed before their results were seen.

| Choice | Czech rank | Languages ranked | Top three |
|---|---:|---:|---|
| Baseline: 1M+ speakers, latest crawl | 1 | 120 | Czech, Latvian, Slovene |
| 0.5M+ speakers | 2 | 125 | Estonian, Czech, Latvian |
| 2M+ speakers | 1 | 110 | Czech, Lithuanian, Danish |
| 5M+ speakers | 1 | 94 | Czech, Danish, Norwegian |
| Per internet-using speaker | 1 | 120 | Czech, Latvian, Slovene |
| Mean of the last four crawls | 1 | 120 | Czech, Latvian, Slovene |
| Country view: pages per resident of the main territory (60%+ of speakers there; territories of 1M+ residents, which admits Estonia) | 2 | 120 | Estonian, Czech, Danish |

**How this was calculated.** Each row repeats the ranking with one change. The cut-off is the smallest number of speakers a language needs to be ranked. Per internet-using speaker divides pages by speakers times the World Bank internet-use rate, averaged over the territories where the language is spoken (weighted by speakers; territories with no rate are left out of the average). The four-crawl row uses the average pages of the last four crawls (a language missing from an earlier crawl counts as zero there). The country view needs one territory that holds 60% or more of the language's speakers and has a million or more residents, and divides the language's pages by that territory's population; it has no minimum on speakers, which is why 120 languages are ranked. Czech's rank is its place in each list.

So the memory is right for "per speaker among languages with a million or more speakers", a line that leaves Estonian out, and wrong for "per capita of the country" unless Estonia is left out (and, on country domains, Iceland). In the country view Czech is second, behind Estonian.

![Line chart of pages per speaker in each crawl from 2018-34 to 2026-47 for Czech, Estonian, Danish, Dutch, Polish, German and English; Estonian is highest throughout and Czech second among the seven languages plotted](charts/4-czech-over-crawls.png)

**How this was calculated.** Pages per speaker for seven languages in each crawl from 2018-34 to 2026-47, each crawl's page count is divided by that language's one fixed speaker count from CLDR 49, so changes come from pages, not people.

### What decides a language's share?

The second part of the claim is about meaning: why would Czech do so well? A simple fit to 121 languages with half a million speakers or more shows how far a few measurable things go.

| Model | Languages | Share of variation explained (R²) | Reading |
|---|---:|---:|---|
| A: online speakers | 121 | 0.38 | Ten times more online speakers goes with about fourteen times more pages. |
| B: A plus GDP per head | 121 | 0.65 | Ten times more GDP per head goes with about 48 times more pages, holding online speakers fixed. |
| C: B plus tertiary enrolment | 121 | 0.67 | Education adds almost nothing beyond income. |
| D: C plus national official status | 121 | 0.78 | A language that is an official or de facto official language of some country has about ten times more pages than one that is not, holding the rest fixed. |
| D2: C plus official status including regional | 121 | 0.69 | Counting regional official languages (Basque, Welsh, Marathi and others) as official gives a much smaller gain: the 0.78 depends on how "official" is defined. |

**How this was calculated.** Each row is an ordinary least-squares fit of log10 pages (latest crawl) for the 121 languages with half a million or more speakers, at least one page and complete data. Online speakers is the language's total speakers times its speaker-weighted internet-use rate. GDP per head is CLDR territory GDP (purchasing-power parity) divided by population. Tertiary enrolment is the World Bank gross rate, entered as a fraction. GDP per head and tertiary enrolment are averaged over the territories where the language is spoken, weighted by speakers. Online speakers and GDP per head enter as their base-10 logarithms. R² is the share of the variation in log pages that the model accounts for. D adds a yes-or-no for being an official or de facto official language of some territory; D2 also counts regional official status.

"Online speakers" is speakers multiplied by internet use in the territories where the language is spoken. These are associations in one crawl, not causes, and the models are descriptive.

![Scatter plot of pages in the crawl against online speakers on log scales, with a fitted line; Czech sits well above the line and English at the top right](charts/2-pages-vs-online-speakers.png)

**How this was calculated.** Each point is one of the 121 modelled languages: pages in the latest crawl against online speakers, both on log scales. The line is model A.

Seven hypotheses, and what the check could say about each:

| Hypothesis | Test | Result |
|---|---|---|
| More speakers online means more pages | Model A | Supported: slope above 1, so large languages gain more than in proportion. |
| Richer countries publish more per speaker | Model B | Supported: the largest single step (0.38 to 0.65). |
| Higher education means more pages | Model C | Barely: adds 0.02 to R² beyond income. |
| National official status brings more pages | Models D and D2 | Supported for national status (adds 0.11 to R²); weak when regional official status counts too (adds 0.02). |
| Religious or missionary text inflates small languages | Correlation of the residual with FineWeb-2's Bible ratio, 66 languages | Not supported (r = −0.22), but a weak test: the ratio exists only for lower-resource languages, and the highest ratios (Tsonga, Northern Sotho, Tswana) belong to languages with almost no other web text. |
| The detector (CLD2) creates the pattern | Compare Common Crawl and FineWeb-2 (a different detector, same crawls) ranks per speaker; check country domains | The top does not depend on it (ranks agree, Spearman 0.96; .ee and .is above .cz without detection). Among tiny languages the two disagree sharply (below). |
| Czech and Estonian specifics: local publishing culture, domain registrations, e-commerce, machine-translated sites, the crawler's seed list | Not tested | Open. The domain data point to local sites: .cz holds 25.1 million pages, close to the 26.2 million that the detector calls Czech. |

**How this was calculated.** Results are read from models A to D2 above, the Pearson correlation between model B's log-page residuals and FineWeb-2's Bible ratio (the 66 modelled languages that have a ratio), the Spearman rank correlations in the section on low footprints, and the country-domain table below. The last row was not tested.

The ccTLD figures are one measurement the language statistics cannot supply: they attribute pages to a country rather than a language. Territories under 300,000 residents and domains sold mainly as generic names (.io, .ai, .tv, .me and similar) are left out; Common Crawl's table lists only the larger domains.

| Country domain | Pages | Residents (CLDR) | Pages per resident |
|---|---:|---:|---:|
| .ee | 3,948,292 | 1,193,790 | 3.31 |
| .is | 1,112,248 | 364,036 | 3.06 |
| .cz | 25,146,730 | 10,837,900 | 2.32 |
| .nl | 33,253,194 | 17,772,400 | 1.87 |
| .dk | 11,120,224 | 5,973,140 | 1.86 |
| .ch | 14,486,200 | 8,860,570 | 1.64 |
| .sk | 9,047,020 | 5,563,650 | 1.63 |

**How this was calculated.** Pages under each two-letter domain in the latest crawl (Common Crawl lists the larger domains only) divided by the country's population in CLDR. Left out: countries under 300,000 residents, and domains on a list of 24 names sold mainly as generic (not all of the 24 appear in Common Crawl's table). The table shows the top 7 of 64 domains. No language detection is involved.

## Winners and losers

### Against what the model expects

Model B predicts each language's page count from online speakers and income. The chart and table show the twelve biggest gaps in each direction among the 116 modelled languages with a million or more speakers, with ranks. A value of ×10 means ten times as many pages as predicted. The limit to a million speakers or more was chosen after the results had been seen, and it leaves out Estonian, which has the largest gap of all 121 modelled languages (24.9 times expected, above Kirundi's 21.6). With Estonian included, Czech is 13th of 121 instead of 12th of 116.

![Bar chart on a log scale of observed pages as a multiple of expected pages for the twelve largest over-performers and twelve largest under-performers; Kirundi at 21.6 times and Kashmiri at 0.003 times](charts/3-winners-losers.png)

**How this was calculated.** Each bar is a language's pages divided by the pages model B expects from its online speakers and its territories' GDP per head, for the 116 languages with a million or more speakers: the twelve highest and the twelve lowest, on a log scale.

| | Rank of 116 | Language | Pages | Expected | Times expected | Speakers (millions) |
|---|---:|---|---:|---:|---:|---:|
| Winners | 1 | Kirundi | 2,900 | 134 | 21.6 | 8.6 |
|  | 2 | Lingala | 13,566 | 642 | 21.1 | 4.0 |
|  | 3 | Malagasy | 84,095 | 4,158 | 20.2 | 26.5 |
|  | 4 | Latvian | 2,106,702 | 128,270 | 16.4 | 1.1 |
|  | 5 | Ukrainian | 14,886,150 | 964,156 | 15.4 | 24.7 |
|  | 6 | Macedonian | 903,684 | 71,811 | 12.6 | 1.6 |
|  | 7 | Bosnian | 1,177,468 | 115,304 | 10.2 | 3.8 |
|  | 8 | Serbian | 5,325,029 | 522,140 | 10.2 | 7.8 |
|  | 9 | Somali | 122,696 | 12,138 | 10.1 | 18.6 |
|  | 10 | Slovene | 3,454,236 | 351,670 | 9.82 | 2.0 |
|  | 11 | Kinyarwanda | 69,665 | 7,118 | 9.79 | 12.0 |
|  | 12 | Czech | 26,205,406 | 2,749,610 | 9.53 | 13.2 |
| Losers | 105 | Xhosa | 19,604 | 267,635 | 0.0732 | 10.9 |
|  | 106 | Quechua | 19,750 | 275,055 | 0.0718 | 11.9 |
|  | 107 | Aymara | 2,632 | 38,733 | 0.068 | 3.0 |
|  | 108 | Venda | 1,140 | 23,828 | 0.0478 | 1.5 |
|  | 109 | Tswana | 6,803 | 155,027 | 0.0439 | 6.5 |
|  | 110 | Sundanese | 37,722 | 865,631 | 0.0436 | 33.8 |
|  | 111 | Swazi | 1,539 | 37,068 | 0.0415 | 2.3 |
|  | 112 | Scots | 14,119 | 374,510 | 0.0377 | 1.7 |
|  | 113 | Javanese | 77,792 | 2,964,367 | 0.0262 | 96.2 |
|  | 114 | Northern Sotho | 2,704 | 126,758 | 0.0213 | 5.7 |
|  | 115 | Zhuang | 1,694 | 235,381 | 0.0072 | 4.4 |
|  | 116 | Kashmiri | 159 | 51,053 | 0.00311 | 6.0 |

**How this was calculated.** Expected is model B's prediction in pages; times expected is pages divided by expected; rank is among the 116 languages with a million or more speakers, 1 being the furthest above expectation. The filter to a million speakers or more excludes Estonian (0.85 million speakers). Its figure is 24.9 times expected, the largest gap of the 121 modelled languages, and it would be first in this table. The chart and table each show 24 of the 116 languages. Counting all 121, Czech is 13th instead of 12th of 116.

Two groups of winners: central and eastern European languages (Latvian, Ukrainian, Macedonian, Bosnian, Serbian, Slovene, Czech; Lithuanian and Slovak follow just below) and some African languages (Kirundi, Lingala, Malagasy, Somali, Kinyarwanda). The African winners sit on low expected counts (from about a hundred to about twelve thousand pages), so one website or a detector slip could account for them. This check did not look at the pages.

The losers are mostly languages with large speaker numbers and weak web publication: Indonesian regional languages (Javanese, Sundanese), South African languages (Northern Sotho, Tswana, Venda, Swazi, Xhosa), Andean languages (Quechua, Aymara) and Kashmiri. Hindi, Chinese, Arabic and Tagalog sit at 0.47, 0.53, 0.72 and 0.21 times what the model expects, while Vietnamese, Persian and Indonesian are above it (7.1, 5.4 and 3.8). The model's expectations for the very largest languages are the least certain, because few languages are near them.

## Low digital footprints

### Languages the crawl barely holds

Among languages the detector recognises, with a million or more speakers, pages per speaker fall to about a thousandth of Czech's or lower:

![Bar chart on a log scale of the 20 lowest pages per speaker among recognised languages with a million or more speakers](charts/5-lowest-per-speaker.png)

**How this was calculated.** The 20 lowest pages-per-speaker values among languages that have a Common Crawl category and a million or more speakers, latest crawl, on a log scale.

| Language | Speakers (millions) | Common Crawl pages per speaker | FineWeb-2 words per speaker | Wikipedia articles |
|---|---:|---:|---:|---:|
| Czech (for comparison) | 13.2 | 1.98 | 2,681 | 603,840 |
| Welsh (under 1M speakers, for comparison) | 0.9 | 0.28 | 568 | 284,939 |
| Basque (regional official, for comparison) | 1.0 | 0.84 | 688 | 506,692 |
| Hausa | 42.8 | 0.0020 | 6.4 | 122,352 |
| Yoruba | 31.8 | 0.0012 | 1.9 | 41,392 |
| Swahili | 194.1 | 0.0013 | 3.0 | 139,892 |
| Amharic | 39.2 | 0.0025 | 6.1 | 15,752 |
| Quechua | 11.9 | 0.0017 | 0.2 | 24,750 |
| Wolof | 13.2 | 0.0003 | 0.3 | 1,766 |
| Cebuano | 28.4 | 0.0018 | 4.7 | 6,116,380 |

**How this was calculated.** Pages per speaker is as defined above. FineWeb-2 words per speaker is the words in the language's FineWeb-2 training data (all scripts) divided by its CLDR speakers. Wikipedia articles is the article count of its Wikipedia edition. The rows were picked by hand from a lookup of 47 named languages, no rule for the choice is recorded, and it was made after the numbers had been seen, so the table is illustrative, not a sample. Igbo (0.0010 pages per speaker, 30.8 million speakers) is lower than every row shown except Wolof and was left out. Czech, Welsh and Basque are for comparison. The chart above this table uses a rule (the 20 lowest).

Some languages have no detector category at all. 204 languages with a million or more speakers appear in the speaker data but have no page count in Common Crawl's statistics. Many look like varieties that the detector would count under a larger language (Egyptian, Algerian and Sudanese Arabic; Yue, Wu and Hakka Chinese; languages of northern India such as Awadhi and Bhojpuri), so absence there may reflect the detector's categories more than an absent web; this was not checked page by page. Fula (9.0 million speakers) has no category but a Wikipedia edition with 22,897 articles.

**How this was calculated.** The 204 is the number of languages with a million or more speakers in CLDR that have no row in Common Crawl's language table for the latest crawl.

### Three footprints disagree at the margin

Wikipedia gives a second footprint that does not depend on Common Crawl. FineWeb-2 is built from Common Crawl but identifies languages with a different tool. Across 114 languages with all three (English is not among them: FineWeb-2 has no English), Common Crawl and FineWeb-2 ranks per speaker agree closely (Spearman 0.96). Common Crawl and Wikipedia agree less (0.78). Czech is 1st on Common Crawl, 9th on FineWeb-2 and 23rd on Wikipedia. Norwegian is 6th on Common Crawl and 1st on FineWeb-2.

The Wikipedia ranking is led by languages with huge editions of a different kind (Cebuano and Waray editions are widely reported to be largely bot-created; not checked here): Cebuano has 6.1 million articles for 28.4 million speakers and 0.0018 Common Crawl pages per speaker; Waray has 1.27 million articles and 0.0096. Basque is first on Wikipedia and sixteenth on Common Crawl.

Where Common Crawl and FineWeb-2 disagree most, Common Crawl ranks the language much higher than FineWeb-2 does: Waray (64th against 113th), Sango, Guarani, Scots (69th against 90th) and Quechua.

**How this was calculated.** Languages are ranked by pages per speaker (Common Crawl), words per speaker (FineWeb-2) and Wikipedia articles per million speakers, among the 114 languages with a million or more speakers that have all three. The Spearman correlation compares two such rankings. The disagreement is Common Crawl's rank minus FineWeb-2's. The ranks come from the three-footprint table, the rank gaps from the rank-gap table, the correlations from the summary table and the raw article counts from the language table, all in the checking package.

## Limits of this check

- **Speaker counts are estimates.** CLDR counts people who use a language, including second-language users, from territory-level percentages. It is not a census and not native speakers. Czech gets 13.2 million, above common first-language figures, because Czech users are counted in two territories (the Czech Republic and Slovakia). Where CLDR lists script or standard variants of a language for the same territory (Norwegian as nb, no and nn; Bosnian and Serbian in two scripts; Yue in two scripts) they are counted once, at the largest percentage. CLDR's figures come from varied sources and are not all equally comparable. CLDR and the Ethnologue 2026 totals agree for 37 large languages (correlation of logarithms 0.95), but that check covers only large languages and the Ethnologue figures are read from a Wikipedia table, not from Ethnologue.
- **The cut-off decides the winner, and it was chosen after Estonian had been seen on top.** At 1 million speakers Czech is first, at half a million Estonian is. The first ranking (Wikidata speaker counts, no minimum) put Estonian ahead of Czech. The agent then added a minimum number of speakers and replaced Wikidata with CLDR, and the 1 million line was written into the code with CLDR's Estonian count (0.85 million) under it. Whether the agent had seen that count when it chose 1 million is not in the record, and neither is why 1 million was chosen. The alternatives in the multiverse above were written down before the CLDR ranking was run, but the baseline was not independent of Estonian having been seen first. The [analysis log](https://github.com/techczech/research-snacks-data/blob/main/snacks/2026-12-05-czech-common-crawl-per-speaker/ANALYSIS-LOG.md) has the order of events.
- **One detector.** Common Crawl's language is the first language [CLD2](https://github.com/CLD2Owners/cld2) returns for a page. CLD2 knows a limited set of languages, has no category for many varieties (so their pages fall under a larger language or none) and can mistake short or mixed pages. It reports Norwegian and Nynorsk separately; this check adds the Nynorsk pages to Norwegian, as CLDR counts Norwegian speakers once. 3.0% of pages have no confident language and are left out of every per-language figure. The number of pages is also not the amount of text: a page may be a product listing or a machine translation, and bytes or words per page differ between languages and sites.
- **Pages are not people or quality.** The crawl is shaped by Common Crawl's seeds and crawler rules, not by who reads a page. A language with a very large number of near-duplicate pages (shops, listings, translated spam) scores high.
- **A crawl is one month.** Czech's own figure ranges from 1.71 to 2.93 pages per speaker across the 79 crawls, so its first place in one month is not a stable fact.
- **The model is a description.** It fits 121 languages, uses territory averages for internet use and income, and does not control for the language's script, history, state or diaspora. The standard errors are not reported.
- **The ccTLD comparison is rough.** Common Crawl's language statistics count pages that the detector classified, while its domain table counts every crawled page, so .cz (25.1 million) and Czech (26.2 million) do not share a denominator. Common Crawl's table lists only the larger domains. A domain is not a language: pages on .cz include non-Czech pages and some Czech pages sit on .com. Territories under 300,000 residents and generic-use domains were excluded by choice.
- **FineWeb-2 has no English,** so English is absent from the three-footprint comparison.
- **Languages with fewer than half a million speakers** are not in the model, and Latin and Esperanto (no CLDR speaker figure to speak of) are not ranked.

## Corrections

**9 December 2026 (Wed).** A check of the run's records, listed in the [analysis log](https://github.com/techczech/research-snacks-data/blob/main/snacks/2026-12-05-czech-common-crawl-per-speaker/ANALYSIS-LOG.md), showed that this page described one choice wrongly and left out the effect of two others. No published number changed; one chart was added. What changed:

- **The cut-off.** The page said: "The cut-off was fixed at the outset and is varied in the multiverse above." That was wrong. The 1 million speaker line was set after a first ranking had put Estonian ahead of Czech, and in the same stretch of work that replaced Wikidata's speaker counts, under which Estonian (1.25 million) would have been over the line, with CLDR's, under which it is below it (0.85 million). The log does not say whether the agent knew this when it chose the line. The sentence is replaced by the account in the Limits section.
- **The headline.** The verdict was "Mostly yes, with one clear exception" and is now "Partly". The In short and the summary now say that Czech's first place holds only above a line chosen after Estonian was seen on top.
- **A new chart.** It shows pages per speaker for languages of any size, with those under a million speakers marked, so that Estonian and Icelandic above Czech are visible in a picture. It is in the In short section.
- **Winners and losers.** The restriction to languages with a million or more speakers was also chosen after the results were seen. It leaves out Estonian, the largest winner (24.9 times expected). The table's note already named Estonian as excluded; it now also says that the restriction was chosen after the results were seen and that Estonian would be first.
- **Low digital footprints.** The note under the table already said the rows were picked by hand. It now says that this was done without a written rule and after the numbers were seen, and names Igbo, a lower value that was left out.

Every figure is as published; the corrections add context. The log's closing section lists the three choices it marks as made or shaped after results were seen.
- 10 December 2026: The summary at the top now sets out the snack's aim, what prompted it and the finding, in place of a claim and a verdict.

## How this was made

### Timeline

- 5 December (Sat), UK time. The request arrived through the research coordinator. The agent read the research-snack process, set the question out in two parts (the Czech fact and what drives representation), and fetched the sources.
- The first speaker source tried, Wikidata's speaker-count property, gave a first ranking topped by tiny and constructed languages (Volapük, Latin) and then Estonian, with Czech eleventh. The agent wrote "Estonian still tops the list, so I want a minimum speaker threshold". Wikidata also held mixed years and definitions (French at 77 million, Spanish at 89 million), and it was dropped for Unicode CLDR, which uses one schema throughout. The 1 million line was written into the code after that. Wikipedia's Ethnologue table became the cross-check.
- A first draft of the by-crawl chart title said Czech "led since 2018". The rank column showed it was first in only 36 of 79 crawls, so the title changed.
- The Wikipedia language list and the FineWeb-2 dataset card gave 80 languages, not the full set, until the card's link to the full distribution file was followed.
- The ccTLD check was added after the first Estonian result, to test whether the Czech and Estonian pattern comes from the language detector.
- Local preview checkpoint: about 21:35 UK time.
- 5 December, evening. An independent review by another model found counting and mapping errors: CLDR script and standard variants were summed (Norwegian counted as 12.4 million, Bosnian and Serbian doubled), Tagalog and Nynorsk were orphaned, a Wikipedia code mixed Alemannic with Albanian, and the country-domain filter dropped .is. These were fixed and every number on this page was recomputed. Czech stayed first among languages with 1M+ speakers; .cz fell from second to third on country domains; Czech's FineWeb-2 rank went from 8th to 9th.

### Data and method

The footprint is Common Crawl's own count of pages by primary language in crawl CC-MAIN-2026-47, with all crawls since 2018-34 for the over-time chart. Speakers, territory income and literacy come from Unicode CLDR release 49. Internet use and tertiary enrolment come from the World Bank (latest value 2015 to 2024). FineWeb-2 and Wikipedia are secondary footprints. Wikidata links the ISO 639-1, ISO 639-3 and Wikimedia language codes.

The code is plain Python. The judgement steps are the 1 million speaker threshold (chosen after a first ranking had put Estonian on top), the code matching between sources, the country assignment (60% or more of speakers in one territory), the mapping of domains to territories (and the choice to leave out territories under 300,000 residents and generic-use domains), the merging of script variants and of Nynorsk into Norwegian, and the choice of model variables. They are described in the [method note](https://github.com/techczech/research-snacks-data/blob/main/snacks/2026-12-05-czech-common-crawl-per-speaker/METHOD.md). Two further records list what was tried: [queries.jsonl](https://github.com/techczech/research-snacks-data/blob/main/snacks/2026-12-05-czech-common-crawl-per-speaker/queries.jsonl) holds every web search (none) and every request to a data source (85, of which 1 is marked because its filter named two languages the run had not yet found in the data), and [ANALYSIS-LOG.md](https://github.com/techczech/research-snacks-data/blob/main/snacks/2026-12-05-czech-common-crawl-per-speaker/ANALYSIS-LOG.md) holds the 37 calculations run, 3 of them dropped or replaced, and 7 choices made outside a calculation, each marked as made before or after its result was seen. The log's closing section finds that three choices that reached the page were made or shaped after results were seen (the 1 million cut-off, the restriction of the winners table to a million speakers or more, and the choice of rows in the low-footprint table); each is now stated on the page.

The plan was not committed before the data were pulled (rigour check 1 not used). Added after seeing first results, and so exploratory: the country-domain check, model D (national official status) and the regional-status variant D2, the Bible-ratio test and the rank-by-crawl column. Checks that ran: a check-log entry; the data-hygiene script on every table (FineWeb-2 dashes in the word column read as zero words, others kept as missing); a source-number check of CLDR speakers against Ethnologue totals for 37 languages; a small multiverse on Czech's rank (seven choices); a cross-check against two other footprints; and a detector-free check by country domain. No second coder was used, as nothing was hand-coded, and there was no blind rerun. No model council was used.

### Models, tools and tokens

The research used Claude Code (Claude Sonnet 5.5) with Python and Vega-Lite for the charts. The data came from public statistics pages and APIs, with no other model.

<!-- Agent usage start -->
The research agent's Claude Code session, covering the first build (first call 21:09 UK time on 5 December; preview at about 21:35) and the revision after the independent review (the same evening). The repository's usage script did not read the Claude Code transcript folder on this machine, so the same per-message count was run inline on the session's own transcript (deduplicated by message identifier). The coordinating thread that commissioned the work and its other turns and the reviewing model are outside this estimate. No subagents or delegated threads were used.

| Agent | Harness | Model | Calls | Input (uncached) | Cached read | Cache write | Reasoning | Output | Total |
|---|---|---|---:|---:|---:|---:|---:|---:|---:|
| Research agent | Claude Code | claude-sonnet-5-5 | 138 | 278 | 28,281,242 | 570,365 | 39,397 | 136,408 | 28,988,293 |
| **Total** |  |  | 138 | 278 | 28,281,242 | 570,365 | 39,397 | 136,408 | 28,988,293 |

Input (uncached) excludes cached reads and cache writes. Total adds uncached input, cached reads, cache writes and output. Reasoning is included in output.
<!-- Agent usage end -->
