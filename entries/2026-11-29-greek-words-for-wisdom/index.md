---
id: 2026-11-29-greek-words-for-wisdom
title: Greek words for wisdom in Aristotle and on the web
date: 2026-11-29
shortlink: rs-tk6f
author: Dominik Lukeš
aim: "Explore the Greek words behind the 2020 post on wise sayings: how Aristotle separates practical judgement (phronēsis) from theoretical wisdom (sophia) and from the maxim (gnōmē), and how the same words are used in classical drama and on the modern Greek web. The snack counts the words across Aristotle's works and reads samples of their modern uses."
prompted_by: {title: "Potemkin wisdoms, phronesis and Pixar (2020 post)", url: "https://metaphorhacker.net/2020/01/potemkin-wisdoms-phronesis-and-pixar-how-wise-sayings-protect-us-from-meaning/", background: "In a 2020 post, Dominik Lukeš used Ed Catmull's example of film studios that repeat the same advice about story: a studio can agree with a saying even if the saying makes no difference to its decisions. The post called the capacity to judge what to do phronēsis, practical wisdom acquired through experience informed by knowledge, and asked what remains of wisdom when a saying serves mainly to signal agreement."}
finding: "Aristotle separates judgement about what to do (phronēsis) from theoretical wisdom (sophia), mostly in Book VI of the Nicomachean Ethics, which holds about a third of his uses of phronēsis. He explains the appeal of wise-sounding sayings elsewhere, in the Rhetoric, under a separate word, gnōmē: listeners like hearing stated as a general truth what they already believe. On the modern Greek web the words survive with overlapping senses, though gnōmē now usually means an opinion."
time_taken: "About 25 minutes from the question to the local preview checkpoint."
human_time: "About one minute to pose the question. Estimate excludes reading the preview."
tools: [Codex (GPT-6.2 Sol), Claude Code (Claude Opus 5.5), Sketch Engine read-only API, Python, Vega-Lite, web search]
data_sources: [Aristotle Parallel Reader Greek corpus, Greek Drama Corpus (Sketch Engine), Greek Web 2019 (elTenTen19), British National Corpus (BNC1994)]
summary: "Book VI of the Nicomachean Ethics contains 49 of 143 uses of φρόνησις across 30 unflagged works in the Aristotle reader. The Rhetoric gives maxims their own name, γνώμη. The modern web retains words for prudence, wisdom, science, art, mind and opinion, with familiar uses that extend beyond Aristotle’s distinctions."
references:
  - type: post
    authors: [Dominik Lukeš]
    title: "Potemkin wisdoms, phronesis and Pixar: How wise sayings protect us from meaning"
    date: 2020-01-21
    container: Metaphor Hacker
    url: https://metaphorhacker.net/2020/01/potemkin-wisdoms-phronesis-and-pixar-how-wise-sayings-protect-us-from-meaning/
  - type: dataset
    authors: [John Boyer]
    title: Aristotle Parallel Reader (Greek line files)
    year: 2026
    note: Commit 19ac26c00348b4dd38f295add7d30cd3cb80fb99
    url: https://github.com/johnhboyer-sys/aristotle-reader/tree/19ac26c00348b4dd38f295add7d30cd3cb80fb99/corpus/greek
  - type: webpage
    authors: [John Boyer]
    title: Texts and licences for the Aristotle Reader
    url: https://aristotle.johnhboyer.com/attribution/
  - type: webpage
    authors: [Aristotle]
    title: Nicomachean Ethics, Book VI
    note: "Ingram Bywater, ed. Aristotelis Ethica Nicomachea. Oxford: Clarendon Press (Oxford Classical Texts), 1894; repr. 1962."
    url: https://aristotle.johnhboyer.com/EN/book/6/
  - type: webpage
    authors: [Aristotle]
    title: Rhetoric, Book II
    url: https://aristotle.johnhboyer.com/Rhet/book/2/
  - type: webpage
    authors: [Aristotle]
    title: Metaphysics, Book I
    url: https://aristotle.johnhboyer.com/Meta/book/1/
  - type: dataset
    authors: [Lexical Computing CZ]
    corporate: true
    title: Greek Web 2019 (elTenTen19)
    year: 2022
    note: Version 1, preloaded/eltenten19_tt3
    url: https://www.sketchengine.eu/eltenten-greek-corpus/
  - type: dataset
    authors: [DraCor, Lexical Computing CZ]
    corporate: true
    title: Greek Drama Corpus
    year: 2023
    note: Sketch Engine preloaded/drama_el, compiled 14 November 2023
    url: https://www.sketchengine.eu/dracor-drama-corpora/
  - type: article
    authors: [Frank Fischer, Ingo Börner, Mathias Göbel, Angelika Hechtl, Christopher Kittel, Carsten Milling, Peer Trilcke]
    title: "Programmable Corpora: Introducing DraCor, an Infrastructure for the Research on European Drama"
    year: 2019
    container: "Proceedings of DH2019: Complexities"
    doi: 10.5281/zenodo.4284002
    url: https://doi.org/10.5281/zenodo.4284002
  - type: webpage
    authors: [Aristotle]
    title: Posterior Analytics, Book II
    url: https://aristotle.johnhboyer.com/APo/book/2/
  - type: webpage
    authors: [Centre for the Greek Language]
    corporate: true
    title: Λεξικό της κοινής νεοελληνικής (Dictionary of Standard Modern Greek)
    note: Headwords φρόνηση and σοφία
    url: https://www.greek-language.gr/greekLang/modern_greek/tools/lexica/triantafyllides/
  - type: webpage
    authors: [Henry George Liddell, Robert Scott]
    title: An Intermediate Greek–English Lexicon
    year: 1889
    note: Greek-language edition hosted by the Centre for the Greek Language. Headwords μῆτις and νόος.
    url: https://www.greek-language.gr/digitalResources/ancient_greek/tools/liddel-scott/
---

## The claim

### What was said

In his [2020 post](https://metaphorhacker.net/2020/01/potemkin-wisdoms-phronesis-and-pixar-how-wise-sayings-protect-us-from-meaning/), Dominik Lukeš uses Ed Catmull’s example of film studios repeating the same advice about story. A studio can agree with a saying even if the saying makes no difference to its decisions. The post calls the capacity to judge what to do **phronēsis**, practical wisdom acquired through experience informed by knowledge. It also names *sophia* (wisdom), *epistēmē* (knowledge) and *technē* (skill or craft). It asks what remains of wisdom when a saying serves mainly to signal agreement. The post also allows that a concise saying can prompt the work of understanding.

## The answer

### Aristotle separates practical judgement, theoretical wisdom and maxims

The post’s distinction between practical judgement and theoretical wisdom has a clear basis in Aristotle. Book VI of the *Nicomachean Ethics* says that **φρόνησις** concerns what to do in particular circumstances. It also says that **σοφία** involves knowing first principles and what follows from them. Aristotle calls a maxim **γνώμη**. In the *Rhetoric*, Aristotle explains how such a maxim can win approval by voicing a view the audience already holds. [*Nicomachean Ethics* VI](https://aristotle.johnhboyer.com/EN/book/6/), [*Rhetoric* II.21](https://aristotle.johnhboyer.com/Rhet/book/2/).

The Greek web still has words for prudence, wisdom, science, art, mind and opinion. Their uses overlap with the ancient senses in places. For example, modern **φρόνηση** can describe sensible conduct, and **σοφία** can describe wisdom drawn from experience. Modern **γνώμη** usually denotes an opinion in the sample, with one clear example of the older sense “maxim”. [Modern Greek dictionary, φρόνηση](https://www.greek-language.gr/greekLang/modern_greek/tools/lexica/triantafyllides/search.html?lq=φρόνηση), [modern Greek dictionary, σοφία](https://www.greek-language.gr/greekLang/modern_greek/tools/lexica/triantafyllides/search.html?lq=σοφία), [sample totals](data/web-reading-totals.csv).

## The five ways of getting at the truth

### What Book VI distinguishes

At 1139b15–17 Aristotle names five dispositions through which the soul reaches truth. **νοῦς** is the fifth word missing from the post’s list. It supplies the grasp of principles on which rational demonstration depends. **σοφία** combines this grasp with demonstrative knowledge of the highest things. Aristotle puts the relationship in four words, *σοφία νοῦς καὶ ἐπιστήμη* (1141a19). [*Nicomachean Ethics* VI.3 and VI.6–7](https://aristotle.johnhboyer.com/EN/book/6/).

| Greek noun | Transliteration and gloss | What it does in *Nicomachean Ethics* VI |
|---|---|---|
| φρόνησις | *phronēsis*, practical judgement | Deliberating well and acting concerning human goods. It requires familiarity with particular cases and is bound up with moral virtue (1140a24–b30, 1142a11–16, 1144b30–1145a11). |
| σοφία | *sophia*, theoretical wisdom | Intellect plus demonstrative knowledge of the highest things. Aristotle also records ordinary Greek calling expert makers wise, including the sculptors Pheidias and Polycleitus (1141a9–20). |
| ἐπιστήμη | *epistēmē*, demonstrative knowledge | Knowledge of what holds of necessity, with demonstration from principles (1139b18–36, 1140b31–35). |
| τέχνη | *technē*, craft or art | A reasoned capacity to make something. Building is Aristotle’s example (1140a6–23). |
| νοῦς | *nous*, intellect or grasp | Grasps the first principles of demonstration. Aristotle also applies it to the grasp of the particular that matters for action (1140b31–1141a8, 1143a35–b5). |
| γνώμη | *gnōmē*, judgement, opinion or maxim | The right judgement of what is equitable. Aristotle discusses this in VI.11, after the five-item list (1143a19–24). |
| μῆτις | *mētis*, cunning intelligence or counsel | The search finds it in two quotations from Empedocles elsewhere in the reader, both versions of the same line (De Anima 427a23, Metaphysics 1009b19). |

Book VI opens with an example close to Catmull’s. Aristotle says the rule to choose the mean according to right reason is true and still leaves the matter unclear. Telling someone to do whatever medicine prescribes gives them no specific treatment. Later in the book he observes that a young person can learn mathematics before acquiring the experience needed for practical judgement. He says what has to develop is familiarity with particular cases. [*Nicomachean Ethics* VI.1 and VI.8](https://aristotle.johnhboyer.com/EN/book/6/).

### How much of Aristotle’s usage is in Book VI?

Book VI is **0.52% of the Greek running words** in the 30 works the reader leaves unflagged for authorship. It contains **49 of 143 φρόνησις matches (34%)** and **17 of 61 σοφία matches (28%)**. The chart uses the share of each noun’s occurrences. The dashed line shows the book’s share of all running words.

![Percentage of occurrences of each of the seven Greek nouns in Nicomachean Ethics VI, with a dashed 0.52% reference line for the book’s share of running words](charts/1-book-vi-concentration.png)

| Work or subset | Greek words | φρόνησις | σοφία | ἐπιστήμη | τέχνη | νοῦς | γνώμη | μῆτις |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| *Nicomachean Ethics* VI | 4,209 | 49 | 17 | 30 | 22 | 20 | 8 | 0 |
| *Nicomachean Ethics* outside VI | 52,387 | 13 | 3 | 30 | 25 | 24 | 0 | 0 |
| *Eudemian Ethics* | 26,297 | 19 | 2 | 40 | 9 | 12 | 1 | 0 |
| *Metaphysics* | 78,944 | 5 | 20 | 192 | 50 | 35 | 0 | 1 |
| *Posterior Analytics* | 22,671 | 1 | 1 | 86 | 6 | 10 | 0 | 0 |
| *De Anima* | 20,982 | 3 | 0 | 27 | 2 | 72 | 0 | 1 |
| *Rhetoric* | 43,197 | 9 | 5 | 18 | 29 | 8 | 27 | 0 |
| 30 unflagged works, including the rows above | 808,696 | 143 | 61 | 789 | 287 | 233 | 49 | 2 |

The [full table](data/aristotle-counts.csv) has counts for **46 texts**, with the reader’s 3 dubious and 13 spurious works identified. The two *Ethics* rows together make up the full *Nicomachean Ethics*. Editions and file checksums are in the [source inventory](data/aristotle-sources.csv).

In the five-word window on either side of each target in Book VI, **σοφία** occurs near **ἐπιστήμη** six times and near **νοῦς** five times. **τέχνη** has four neighbouring tokens of **τύχη** (*tychē*, chance), two of which occur in Aristotle’s quotation pairing the words. Such counts largely reflect where Aristotle makes a distinction or draws an analogy. Even within his own works, the subject matters. The *Metaphysics* treats wisdom as knowledge of first causes and says that craft develops from experience into a general account. The *Posterior Analytics* ends by assigning first principles to intellect. [Window counts](data/aristotle-collocates.csv), [*Metaphysics* I.1–2, 980b25–982b10](https://aristotle.johnhboyer.com/Meta/book/1/), [*Posterior Analytics* II.19, 100b5–17](https://aristotle.johnhboyer.com/APo/book/2/).

## What a maxim does

### Aristotle on agreement and character

The *Rhetoric* accounts for **27 of the 49 γνώμη matches** in the unflagged works. Aristotle defines a *gnōmē* here as a general pronouncement about human actions and choices (1394a21–28). He says that listeners enjoy hearing someone state as a general truth what they already believe about their own case. A listener who has had bad neighbours readily agrees that there is nothing worse than having neighbours. Aristotle also says that a maxim reveals the speaker’s choices, and a good maxim makes the speaker appear to have good character (1395b1–17). [*Rhetoric* II.21](https://aristotle.johnhboyer.com/Rhet/book/2/).

That account gives a Greek term to the social function in the Pixar example. People can recognise their own experience in a saying and hear what the speaker stands for. Book VI asks how someone comes to see what a particular situation calls for. Both accounts sit in Aristotle’s own writing, under different headings and with different senses of **γνώμη**. [2020 post](https://metaphorhacker.net/2020/01/potemkin-wisdoms-phronesis-and-pixar-how-wise-sayings-protect-us-from-meaning/), [*Nicomachean Ethics* VI.11](https://aristotle.johnhboyer.com/EN/book/6/), [*Rhetoric* II.21](https://aristotle.johnhboyer.com/Rhet/book/2/).

## Classical drama and the Greek web

### A different classical genre

In Sketch Engine’s **Greek Drama Corpus**, the two noun hits for φρόνησις both occur in Sophocles. In *Oedipus Tyrannus* the chorus denies harbouring an intention. In *Philoctetes* someone hopes that Philoctetes will come to a better understanding. In *Frogs*, σοφία is the skill or cleverness at stake in a contest between poets. In Euripides’ *Ion*, a character describes someone weaving one τέχνη from another, with the sense of contrivance. The drama examples show why Aristotle’s distinctions need their book and genre attached. [Drama corpus](https://www.sketchengine.eu/dracor-drama-corpora/), [query and context records](data/sketch-receipts.csv).

### The modern senses in use

The web column is from **elTenTen19**, v1 (May 2022), crawled in December 2019 and January 2020, with 2,342,091,029 running words. The figures count matches for the listed CQL lemma, or the listed spelling query for μῆτις. The drama column is from **Greek Drama**, the Sketch Engine build compiled in November 2023. It uses Ancient Greek surface forms. The table gives raw counts and modern hits per million **words**. The two corpora and their query methods differ. [Exact CQL and denominators](data/sketch-counts.csv).

| Ancient Greek | Modern Greek query | Drama matches | Web matches | Web hits per million words | What the modern contexts show |
|---|---|---:|---:|---:|---|
| φρόνησις · *phronēsis* | φρόνηση | 2 | 2,664 | 1.14 | Prudence in using power or managing money, alongside philosophy and religious writing. Window neighbours include σύνεση (good sense, 95) and αρετή (virtue, 175). |
| σοφία · *sophia* | σοφία | 20 | 50,996 | 21.77 | Wisdom from experience, divine wisdom and traditional wisdom. Its sketch links it with λαϊκός (folk, 887) and also captures names. |
| ἐπιστήμη · *epistēmē* | επιστήμη | 4 | 278,393 | 118.87 | Sciences and disciplines. Its sketch includes πολιτικός (political, 16,849) and φυσικός (natural, 15,344). |
| τέχνη · *technē* | τέχνη | 82 | 434,344 | 185.45 | Art, the arts and skilled practices. Its sketch includes εικαστικός (visual, 6,848) and πολεμικός (martial, 14,086). |
| νοῦς · *nous* | νους | 115 | 70,977 | 30.30 | Mind, attention and recollection. Examples include έρχεται στον νου (comes to mind) and έχω κατά νου (bear in mind). |
| γνώμη · *gnōmē* | γνώμη | 150 | 272,262 | 116.25 | Opinion, consent and public opinion. Its sketch includes αλλάζω (change one’s opinion, 9,763) and κοινός (as in public opinion, 43,767). |
| μῆτις · *mētis* | selected spellings of μήτις, μῆτις and inflections | 5 | 219 | 0.09 | Mythology, classical discussion and names. The drama figure includes one uncertain reading, Μήτιδος in [*Suppliants* 61](https://resources.warburg.sas.ac.uk/pdf/ekh210b2445841v1.pdf). |

There are 25 read contexts per web query. **Seven of 25 σοφία hits were names**, including Hagia Sophia. The separate capitalised lemma query, `[lemma="Σοφία"]`, returns 83,946 hits and still requires sense checking. **Four of 25 νους hits were tokenisation or abbreviation errors.** One **γνώμη** passage introduces a collection of aphorisms. The **μῆτις** sample contains 15 mythological names and six discussions of classical usage. The names, quoting practices and segmentation errors all affect the counts. The 625 matches for selected learned φρόνησις spellings are a separate probe, with possible overlap with the φρόνηση lemma count. [Reading totals](data/web-reading-totals.csv).

The patterns qualify the idea that Greek divides wisdom in a fixed way. A modern writer can use **σοφία** for wisdom acquired through experience, and the web still has **φρόνηση** for practical good sense. The modern associations of **επιστήμη** with academic fields and **τέχνη** with art and skilled activity give each a familiar centre of gravity. Philosophical writing can still use the words in Aristotle’s narrower senses. [Modern dictionary, σοφία](https://www.greek-language.gr/greekLang/modern_greek/tools/lexica/triantafyllides/search.html?lq=σοφία), [Sketch Engine word sketches](data/sketch-word-sketches.csv).

## Words in context

The concordance highlights how published translators render each keyword in Aristotle and Greek drama. Select a line to read its full sentence, source and optional Greek glosses. Book VI has its own sections for φρόνησις and σοφία. The Greek web results are available as aggregate counts and collocates.

[Open the concordance](#kwic-inspector "Embed concordance")

## Limits of this check

- The study compares a philosophical collection, plays and a web crawl. The corpus mix changes as well as the date, so these counts cannot tell when a sense emerged or how it spread.
- The Aristotle and drama counts are finite lists of noun forms. They leave out adjectives, verbs and compounds such as φρόνιμος (*phronimos*, prudent). Dialect spellings and editorial readings can affect recall. The check rejected several homographs after inspecting their accents and contexts.
- The Greek web uses automated lemmatisation and can contain ancient quotations. The 25-line readings are an exploratory single-agent reading of each web query. The whole-corpus frequencies are counts of matches.
- The study traces a distinction between judging an action and pronouncing a maxim. Whether repeating a motto changes a team’s behaviour would require different evidence.

## How this was made

### Timeline

- 29 November (Sun), UK time. The coordinator received the question at 23:37. A Codex research agent read the 2020 post, checked corpus coverage and pinned the Aristotle text.
- The research agent ran and checked the three datasets, read concordances and prepared a local preview. The first Sketch Engine concordance route returned an unsupported action. Initial counts from an asynchronous request were partial. The saved counts come from its completed, synchronous requests.
- 30 November (Mon), 00:02 UK time. Local preview checkpoint.

### Data and method

The Aristotle files are from [reader commit `19ac26c00348b4dd38f295add7d30cd3cb80fb99`](https://github.com/johnhboyer-sys/aristotle-reader/tree/19ac26c00348b4dd38f295add7d30cd3cb80fb99). Its main line files come from digital editions exported from TLG via Diogenes. The Ethics uses Bywater’s 1894 edition. Some manifests use Perseus or First1KGreek for chapter boundaries or alignment. The two separately supplied texts are *De Plantis* (First1KGreek, relined to Bekker) and *Rhetorica ad Alexandrum* (Fuhrmann via TLG, relined to Bekker).

The line folder gives this [licence notice](https://github.com/johnhboyer-sys/aristotle-reader/blob/19ac26c00348b4dd38f295add7d30cd3cb80fb99/corpus/greek/README.md#licence).

> These files are released under CC0 1.0 Universal
> (https://creativecommons.org/publicdomain/zero/1.0/). The texts are
> ancient; the files add no claim of their own.

The project software has a separate MIT licence. *De Plantis* carries CC BY-SA 4.0 in its file header. The reader’s attribution page lists *Rhetorica ad Alexandrum* among its public-domain Greek texts. The XML identifies its source edition and lineation. [Reader attribution](https://aristotle.johnhboyer.com/attribution/). The checking package contains aggregates, locators, code and short illustrative material.

The [noun-form query inventory](code/forms.json) specifies the spellings and accent-sensitive exceptions used with [the count script](code/count_aristotle.py). It rejoins line-end hyphenations and slices the shared Analytics source at 71a. The Book VI slice runs from 1138b18 to 1145a11. The analysis excludes Porphyry’s *Isagoge*. Aristotle windows use the five preceding and five following Greek words, with target forms grouped by noun. The collocate table gives counts and an association score based on logDice.

Sketch Engine’s Ancient Greek language page listed no corpora. Its **Greek Drama** entry is filed under Greek. Sketch Engine describes 39 plays from DraCor and the API reports 269,334 words in 40 document units. Its Modern Greek tagging and sketch grammar supplied few useful Ancient Greek relations. For example, the ancient φρόνησις and ἐπιστήμη noun sketches returned no matching lemma. The comparison uses the surface concordances and reports the sketch results separately. In modern Greek, the study uses completed `view` counts, `collx` with a ±5-position window ranked by logDice, and `wsketch` with the noun part of speech. The [API result ledger](data/sketch-receipts.csv) records the method, exact arguments and response hash. [Greek Drama documentation](https://www.sketchengine.eu/dracor-drama-corpora/), [elTenTen documentation](https://www.sketchengine.eu/eltenten-greek-corpus/), [Sketch Engine API methods](https://www.sketchengine.eu/documentation/methods-documentation/).

### Models, tools and tokens

The research used Codex (GPT-6.2 Sol), Claude Code (Claude Opus 5.5) for coordination, the Sketch Engine read-only API, web search, Python and Vega-Lite.

<!-- Agent usage start -->
T3 resolved the commissioning minute of the Research Snacks coordinator’s Claude Code thread and the dedicated Codex research thread through the local preview checkpoint. The coordinator’s other turns are outside this estimate.

| Agent | Harness | Model | Calls | Input (uncached) | Cached read | Cache write | Reasoning | Output | Total |
|---|---|---|---:|---:|---:|---:|---:|---:|---:|
| Coordinator | Claude Code | claude-opus-5-5 | 6 | 16 | 792,240 | 129,345 | 1,068 | 4,069 | 925,670 |
| Research agent | Codex | gpt-6.2-sol | 73 | 344,418 | 15,076,224 | 0 | 21,208 | 62,500 | 15,483,142 |
| **Total** |  |  | 79 | 344,434 | 15,868,464 | 129,345 | 22,276 | 66,569 | 16,408,812 |

Input (uncached) excludes cached reads and cache writes. Total adds uncached input, cached reads, cache writes and output. Reasoning is included in output. Only recorded calls in the task windows are counted.
<!-- Agent usage end -->

## Updates

- 10 December 2026: The summary at the top now sets out the snack's aim, what prompted it and the finding, in place of a claim and a verdict.
