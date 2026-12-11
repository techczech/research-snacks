---
id: 2026-12-10-ai-electricity-calculator
title: "How much electricity does your AI use? Ask your agent"
date: 2026-12-10
author: Dominik Lukeš
kind: tool
time_taken: "About 1 hour 20 minutes of agent work over two sittings (UK time, GMT): the method, the log test and a design mock-up from 22:48 on 10 December to 00:04 on 11 December, then the full build from 01:41 on 11 December, after Dominik approved the mock-up at 01:40."
human_time: "An estimated 15 minutes of Dominik's time: the request, the unit names, the review of the mock-up and the changes he asked for (an estimate, not measured)."
tools: ["Claude Code (Claude Opus 5.5: method, log test, calculator, page)", "Claude Haiku 5.5 (source retrieval; cold reader)", "Web search and source retrieval", "Python (log counts and tables)"]
data_sources: ["One week of Dominik's Claude Code usage counts (aggregates only)", "Published estimates of what Claude and ChatGPT subscriptions are worth in API dollars (11 December 2026)", "Electricity-per-dollar rates from the Research Snacks electricity estimate (10 December 2026)", "UK Tea & Infusions Association, National Energy Action and IEA figures for the everyday units"]
aim: "Give people a way to estimate the electricity of their own AI use from their own usage records: a method their coding agent follows on their computer, which reads only token counts, prices them at list prices, turns the dollars into data-centre electricity and draws a one-page report. A small calculator on the page illustrates the arithmetic for people without logs to hand."
prompted_by: {title: "Dominik's request for an agent-first calculator", url: "https://researchsnacks.semanticmachines.fyi/2026-12-10-ai-electricity-calculator/#what-dominik-asked-for", background: "On 10 December 2026, after the electricity estimate snack turned API prices into electricity per token, Dominik asked for a calculator that people could run on their own use: point their agent at a method, let it count their tokens and get an answer in everyday units."}
finding: "The method is a single Markdown file at researchsnacks.semanticmachines.fyi/ai-electricity/method.md. Run on one week of Dominik's Claude Code use in December 2026, it counted 31,945 calls over 136 agent hours, worth $3,392 at list prices: about 97 kWh in the data centre (31 to 294 kWh), or 3,900 mugs of tea. That is about 3 Wh a call and 712 Wh an agent hour, and 40% of it came from re-reading cached context. A subscription is turned into API dollars with published estimates of what each plan is worth: a $200 Claude plan used to 80% of its limit comes to about $3,200 of API use and 90 kWh a month."
summary: "Ask your AI agent how much electricity your AI use took. A one-page method tells Claude Code, Codex or another agent to read only the token counts in your local logs, price them at list prices and convert them to data-centre electricity, then report in kWh, mugs of tea and minutes of streaming. Tested on one week of Dominik's Claude Code use: 97 kWh (31 to 294), about 3 Wh a call. Subscriptions are turned into API dollars with published estimates of what each plan is worth."
category: technology
tags: ["AI energy use", "electricity", "tokens", "coding agents", "calculators"]
references:
  - {"type": "webpage", "title": "How much electricity does an AI model use? An estimate from its price", "url": "https://researchsnacks.semanticmachines.fyi/2026-12-09-openai-water-electricity/", "authors": ["Dominik Lukeš"], "year": 2026, "publisher": "Research Snacks"}
  - {"type": "webpage", "title": "Join the Smart Boil campaign and help save the planet", "url": "https://tea.co.uk/news/article/join-the-smart-boil-campaign-and-help-save-the-planet", "authors": ["UK Tea & Infusions Association"], "corporate": true, "year": "n.d.", "publisher": "UK Tea & Infusions Association"}
  - {"type": "webpage", "title": "What uses watt? (advice leaflet)", "url": "https://www.nea.org.uk/wp-content/uploads/2021/07/advice_leaflet_what_uses_watt.pdf", "authors": ["National Energy Action"], "corporate": true, "year": 2021, "publisher": "National Energy Action"}
  - {"type": "webpage", "title": "The carbon footprint of streaming video: fact-checking the headlines", "url": "https://www.iea.org/commentaries/the-carbon-footprint-of-streaming-video-fact-checking-the-headlines", "authors": ["George Kamiya"], "year": 2020, "publisher": "International Energy Agency"}
  - {"type": "webpage", "title": "What is the Max plan?", "url": "https://support.claude.com/en/articles/11049741-what-is-the-max-plan", "authors": ["Anthropic"], "corporate": true, "year": 2026, "publisher": "Claude Help Center", "note": "Page dated 30 October 2026; read 11 December 2026"}
  - {"type": "webpage", "title": "What is the Ultra plan?", "url": "https://support.claude.com/en/articles/17728952-what-is-the-ultra-plan", "authors": ["Anthropic"], "corporate": true, "year": 2026, "publisher": "Claude Help Center", "note": "Read 11 December 2026"}
  - {"type": "webpage", "title": "Claude Max vs API cost, measured on 33B tokens", "url": "https://ml0x.com/research/claude-max-vs-api-cost.html", "authors": ["ml0x"], "corporate": true, "year": 2026, "publisher": "ml0x", "note": "Measurement window 29 July to 28 August 2026; read 11 December 2026"}
  - {"type": "post", "title": "Claude subscription vs API billing: how Anthropic engineered a two-tier market", "url": "https://dev.to/metechtech/claude-subscription-vs-api-billing-how-anthropic-engineered-a-two-tier-market-153", "authors": ["MeTechTech"], "corporate": true, "year": 2026, "publisher": "DEV Community", "note": "Read 11 December 2026"}
  - {"type": "webpage", "title": "Codex usage limits", "url": "https://wokey.ai/codex-usage-limits", "authors": ["Wokey"], "corporate": true, "year": 2026, "publisher": "Wokey", "note": "Data updated 7 December 2026; read 11 December 2026"}
  - {"type": "webpage", "title": "How much Codex does ChatGPT Pro include? We priced the weekly limit in dollars", "url": "https://finopsllm.com/research/codex-usage-limits-chatgpt-pro", "authors": ["FinOps LLM"], "corporate": true, "year": 2026, "publisher": "FinOps LLM", "note": "Updated 10 October 2026; read 11 December 2026"}
  - {"type": "post", "title": "API pricing vs subscription: what my month of Codex would cost on the API", "url": "https://flaviocopes.com/ai-subscription-vs-api-pricing/", "authors": ["Flavio Copes"], "year": 2026, "note": "Dated 10 November 2026; read 11 December 2026"}
  - {"type": "webpage", "title": "Gemini CLI: quotas and pricing", "url": "https://geminicli.com/docs/resources/quota-and-pricing", "authors": ["Google"], "corporate": true, "year": 2026, "publisher": "Gemini CLI documentation", "note": "Last updated 18 June 2026; read 11 December 2026"}
  - {"type": "webpage", "title": "Gemini CLI source: chatRecordingTypes.ts", "url": "https://raw.githubusercontent.com/google-gemini/gemini-cli/main/packages/core/src/services/chatRecordingTypes.ts", "authors": ["Google"], "corporate": true, "year": 2026, "publisher": "GitHub", "note": "Token fields of saved chat sessions; read 11 December 2026"}
  - {"type": "webpage", "title": "Generate content API reference: UsageMetadata", "url": "https://aistudio.google.com/api-reference/generate-content", "authors": ["Google"], "corporate": true, "year": 2026, "publisher": "Google AI Studio", "note": "promptTokenCount includes cached content; read 11 December 2026"}
---

## The request

### What Dominik asked for

On 10 December 2026, after the [electricity estimate snack](https://researchsnacks.semanticmachines.fyi/2026-12-09-openai-water-electricity/) had turned API prices into electricity per token, Dominik asked for a calculator people could run on their own use:

> Ask your agent about how much your workflow used in tokens and calculate this exactly — so we could either have people paste into the calculator or better still point at a methods description/skill and say paste this into your agent and it will tell you — so the calculator we have is only an illustration but the main thing is it will be an agent-first calculator — it should include some UI/viz instructions as well as the method.

He named the units: a mug of tea for "tea and toast" and minutes of streaming for "stream and scones". When he approved the design on 11 December, he asked for three changes: count a subscription as a multiple of the same dollars of API use, show every result in mugs and minutes as well as watt-hours, and put a slice of toast on the ladder of everyday equivalents.

## The answer

### In short

The calculator is a method: one Markdown file that a person gives to their coding agent. The agent finds the usage logs on that computer, reads only the model names, times and token counts, prices the tokens at list prices and turns the dollars into data-centre electricity. It then writes a one-page HTML report in the person's own folder. Nothing leaves the computer.

On one week of Dominik's Claude Code use in December 2026, the method gave 97 kWh, somewhere between 31 and 294 kWh. That is about 3,900 mugs of tea or 1,240 hours of streaming.

### Ask your agent

The page at [researchsnacks.semanticmachines.fyi/ai-electricity/](https://researchsnacks.semanticmachines.fyi/ai-electricity/) has a one-line prompt with a copy button:

> Read https://researchsnacks.semanticmachines.fyi/ai-electricity/method.md and follow it to estimate how much electricity my AI use took in the last 7 days. Read only usage counts from my logs and keep everything on this computer.

The agent asks three things before it starts: which period, which tools, and whether the person pays by API bill or by subscription. An agent without web access can be given the [whole method](https://researchsnacks.semanticmachines.fyi/ai-electricity/method.md) as text. The method covers Claude Code and Codex logs, Gemini CLI logs (from the source code, not yet run on real logs), API console exports and chat apps where only message counts are known. The same page has a small calculator that does the arithmetic for a chat, an hour of agent work, a token bill, an API bill or a subscription, for people without logs to hand.

### What the agent reports

This is the report the method produced for Dominik's week. Every energy figure in it is also given in mugs of tea and minutes or hours of streaming.

[Open the example report full-page](/tools/ai-electricity-report-example/ "Embed interactive tool")

## What one week of agent work used

### The week in numbers

| Measure | Central | 90% range | Mugs of tea | Streaming |
|---|---:|---:|---:|---:|
| Total | 96.9 kWh | 30.8–294.3 kWh | 3,875 | 1,242 hours |
| Per day | 13.8 kWh | 4.4–42.0 kWh | 554 | 177 hours |
| Per agent hour | 712 Wh | 226–2,163 Wh | 28.5 | 9.1 hours |
| Per call | 3.03 Wh | 0.96–9.21 Wh | 0.12 | 2.3 minutes |

The agents made 31,945 calls in 136 agent hours: 235 calls an agent hour. Agents often ran side by side, so the same work took 68 hours of wall-clock time, or 472 calls an hour. At list prices the week's tokens would have cost $3,392, which works out at 28.6 Wh per list-price dollar.

**How this was calculated.** Claude Code usage records for the 7 days to 10 December 2026, 22:50 UK time, read from the session logs on one computer (model, time and token counts only; each response counted once). Tokens priced at Anthropic's list prices of 10 December 2026 and converted with the Anthropic rates in the table under [Electricity per dollar](#electricity-per-dollar). An agent hour adds up the gaps of 5 minutes or less between calls in each session; wall-clock time does the same over all sessions merged. Mugs at 25 Wh, streaming at 1.3 Wh a minute.

### Where it went

| Token type | Tokens (millions) | List price | kWh | Share |
|---|---:|---:|---:|---:|
| Cache read | 5,201.2 | $1,960.06 | 39.2 | 40.5% |
| Cache write | 135.0 | $956.92 | 31.6 | 32.6% |
| Output | 26.5 | $473.03 | 26.0 | 26.9% |
| Uncached input | 0.5 | $2.06 | 0.1 | 0.1% |

Most of the electricity went on context. A coding agent re-sends its whole conversation with every call, and the provider reads it back from a cache: 5.2 billion tokens of cache reads against 26.5 million tokens of output. Cache reads are cheap per token, but there were 196 of them for every output token. Opus 5.5 made 80% of the calls and used 80 of the 97 kWh.

**How this was calculated.** Tokens summed by type over all calls. Cache writes priced at 1.25 times the input price for the 5-minute cache and 2 times for the 1-hour cache, as Anthropic lists them. kWh by type from the dollars of each type times the rate for that type.

### How long a pause ends an hour of work

The calls-per-hour figure depends on how long a pause counts as a break. The method uses 5 minutes, fixed before the test was run. Other cut-offs, run afterwards to show the spread:

| Pause that ends active time | Agent hours | Calls per agent hour | Wh per agent hour | Mugs per agent hour |
|---|---:|---:|---:|---:|
| 2 minutes | 93.4 | 342 | 1,038 | 41.5 |
| 5 minutes (method) | 136.1 | 235 | 712 | 28.5 |
| 10 minutes | 192.9 | 166 | 502 | 20.1 |
| 15 minutes | 236.8 | 135 | 409 | 16.4 |

The total for the week does not change with the cut-off; only the per-hour figures do.

**How this was calculated.** The same calls and total electricity as above, divided by the agent hours each cut-off gives.

## Subscriptions as API dollars

### The rule

Most people using coding agents pay a monthly subscription, not an API bill. When the agent has token counts, it prices them at list prices whatever the person paid: the dollars measure the work, not the bill. When it has only the plan, it turns the plan into the API dollars the same work would have cost:

**API dollars = plan price × multiplier × share of the plan's limit used**

The multiplier is how many dollars of API use the plan gives at full use, per dollar of its price. The share used defaults to 80% and the person can change it. A $200 plan worth 20 times its price, used to 80% of its limit, comes to $200 × 20 × 0.8 = $3,200 of API use. The calculator and the agent's report both show this sum, so the reader can see where the API dollars came from.

### What each plan is worth

Neither Anthropic nor OpenAI says what its plans are worth in API dollars. The multipliers below are published estimates from people who measured their own or their customers' use, plus Anthropic's own statements of how its plans compare with each other.

| Plan | Price a month | Multiplier | Range | API dollars at 80% |
|---|---:|---:|---:|---:|
| Claude Pro | $20 | 20× | 10–45× | $320 |
| Claude Max | $100 | 20× | 10–45× | $1,600 |
| Claude Ultra (was Max 20x) | $200 | 20× | 10–45× | $3,200 |
| ChatGPT Plus | $20 | 13× | 11–15× | $208 |
| ChatGPT Pro | $100 | 8× | 7–15× | $640 |
| ChatGPT Pro | $200 | 24× | 22–29× | $3,840 |

**How this was calculated.** Each published figure was turned into dollars a month (a week is 12/52 of a month) and divided by the plan's price; the [list of sources](data/subscription-sources.csv) gives each one with its date and method. Anthropic says Max gives five times Pro's usage for five times the price and Ultra ten times for ten times the price ([Max](https://support.claude.com/en/articles/11049741-what-is-the-max-plan), [Ultra](https://support.claude.com/en/articles/17728952-what-is-the-ultra-plan)), so one multiplier serves all three Claude plans. The Claude range runs from a blogger's unsourced estimate for Max ([MeTechTech](https://dev.to/metechtech/claude-subscription-vs-api-billing-how-anthropic-engineered-a-two-tier-market-153), 12.5×) to one measured month on the former Max 20x plan ([ml0x](https://ml0x.com/research/claude-max-vs-api-cost.html), $26,187, or 131×), scaled to Ultra's ten times Pro and without a temporary 50% boost that ran during the measurement (44×). ChatGPT Plus comes from [Wokey](https://wokey.ai/codex-usage-limits) (36 accounts, $53 a week) and [FinOps LLM](https://finopsllm.com/research/codex-usage-limits-chatgpt-pro) (27 weekly windows, $67 a week). ChatGPT Pro at $100 comes from two single users near 7.6× ([Flavio Copes](https://flaviocopes.com/ai-subscription-vs-api-pricing/) and a case FinOps LLM cites), with FinOps LLM's unmeasured projection of 14.5× as the top of the range. ChatGPT Pro at $200 comes from Wokey's 14 accounts ($1,095 a week), with FinOps LLM's projection (29×) as the top. Most of these sources sell something related, and none is independent research. The central values are a judgement made for this page within each range. No published estimate was found for Google's plans, which give a daily request limit ([1,500 or 2,000 requests a day in Gemini CLI](https://geminicli.com/docs/resources/quota-and-pricing)) and no dollar value, so the calculator does not offer them.

### What a month of each plan comes to

| Plan | API dollars at 80% | kWh a month | 90% range | With the plan's lowest and highest multiplier | Mugs of tea | Streaming |
|---|---:|---:|---:|---:|---:|---:|
| Claude Pro | $320 | 9.0 | 2.9–28.8 | 4.5–20.2 | 358 | 115 hours |
| Claude Max | $1,600 | 44.8 | 14.4–144.0 | 22.4–100.8 | 1,792 | 574 hours |
| Claude Ultra | $3,200 | 89.6 | 28.8–288.0 | 44.8–201.6 | 3,584 | 1,149 hours |
| ChatGPT Plus | $208 | 9.4 | 2.9–30.0 | 7.9–10.8 | 374 | 120 hours |
| ChatGPT Pro ($100) | $640 | 28.8 | 9.0–92.2 | 25.2–54.0 | 1,152 | 369 hours |
| ChatGPT Pro ($200) | $3,840 | 172.8 | 53.8–553.0 | 158.4–208.8 | 6,912 | 2,215 hours |

A month of the $200 Claude plan at 80% of its limit comes out close to Dominik's measured week (97 kWh). The two figures answer different questions: the week counts his actual tokens, and the plan figure assumes a typical heavy user on one plan.

**How this was calculated.** API dollars times the per-dollar rate for agent use, which is mostly cached context: 28 Wh per list-price dollar for Anthropic (9 to 90) and 45 for OpenAI (14 to 144), from the token mix of Dominik's week (28.6 Wh per dollar) and the rates by token type. The 90% range uses the central multiplier; the next column keeps the central rate and uses the plan's lowest and highest multipliers.

## Where the rates and units come from

### Electricity per dollar

The method turns list-price dollars into electricity separately for each kind of token. The rates come from the [electricity estimate snack](https://researchsnacks.semanticmachines.fyi/2026-12-09-openai-water-electricity/) and the three-model council that revised it on 10 December 2026, where the reasoning and the sources are set out.

| Wh per list-price dollar | Output | Uncached input | Cache write | Cache read |
|---|---:|---:|---:|---:|
| Anthropic | 55 (20–150) | 38 (12–110) | 33 (10–100) | 20 (6–65) |
| OpenAI | 88 (32–240) | 61 (19–176) | 53 (16–160) | 32 (10–104) |
| Google and others | 82 (30–225) | 57 (20–165) | 50 (17–150) | 30 (9–100) |

**How this was calculated.** Central estimate with a 90% interval, facility electricity (the data centre including cooling). The cache-read rate includes the extra work a long cached context adds to each output token. The figures are estimates from prices, not measurements: they count the data centre only, not training, the person's computer or the network, and for a single model they can be about three times too high or too low.

### Tea and toast, stream and scones

| Unit | Wh | Source |
|---|---:|---|
| Mug of tea ("tea and toast") | 25 | Boiling a litre takes 0.106 kWh ([UK Tea & Infusions Association](https://tea.co.uk/news/article/join-the-smart-boil-campaign-and-help-save-the-planet)); a mug is 250 ml. |
| Slice of toast | 20 | A toaster draws 800 to 1,500 W ([National Energy Action](https://www.nea.org.uk/wp-content/uploads/2021/07/advice_leaflet_what_uses_watt.pdf)); 1,000 W for about 2.5 minutes toasts two slices. The time is an assumption. |
| Minute of streaming ("stream and scones") | 1.3 | 77 Wh an hour of streaming video in 2019, counting the screen, the network and the data centre ([IEA](https://www.iea.org/commentaries/the-carbon-footprint-of-streaming-video-fact-checking-the-headlines)). |

The AI figures count the data centre only and the kitchen units count the appliance only. Streaming is the one unit with a data-centre share in it.

## How this was made

### Timeline

All times UK (GMT).

| Time | Step |
|---|---|
| 10 Dec, 22:47 | Dominik asked for an agent-first calculator (quoted above). |
| 22:48–23:14 | Claude Opus 5.5 wrote the method, ran it on the Claude Code logs of Dominik's computer and built a design mock-up of the page, the example report and the calculator. A Claude Haiku 5.5 helper opened the sources for the everyday units. |
| 23:14–00:04 | The mock-up was committed and deployed to a branch preview for Dominik; another heavy job on the same computer slowed the build and deploy. |
| 11 Dec, 01:40 | Dominik approved the design with three changes: subscriptions as multiples of API use, mugs and minutes on every result, and a slice of toast on the ladder. |
| 01:41–01:43 | Claude Opus 5.5 searched for published estimates of what each plan is worth; three Claude Haiku 5.5 helpers opened the sources and the Gemini CLI documentation and source code. |
| 01:43–01:49 | The week was rerun over a fixed window ending 10 December, 22:50, so the data package reproduces it (committed 01:45). The calculator, method and example report were updated (committed 01:49). |
| 01:50– | This entry, the data package, a cold read and the preview. |

### Data and method

The method is [method.md](https://researchsnacks.semanticmachines.fyi/ai-electricity/method.md), version 1.0. The log test is a script that follows the method's steps for Claude Code logs ([claude_code_week.py](code/claude_code_week.py)). It reads only model names, times and token counts, and prints aggregates. Its output for the week is the [aggregate file](data/claude-code-week-aggregates.json): token counts by model and type, call counts and active hours, with no session names, file paths, daily breakdown or text. [reproduce.py](code/reproduce.py) rebuilds every table on this page from that file and the [subscription sources](data/subscription-sources.csv) and [multipliers](data/subscription-multipliers.csv); `uv run check.py 2026-12-10-ai-electricity-calculator` in the data repository compares its output with the expected tables.

The first run of the week, on 10 December, counted the 7 days up to the moment it ran, about 22:50. It was rerun on 11 December with the end fixed at 22:50, which counted 14 fewer calls (31,945 against 31,959) and changed no rounded figure on the page. The judgement steps are the 5-minute pause rule (fixed in the method before the test), the central multiplier for each plan (chosen within the published range after reading the sources) and the per-dollar rates for agent and chat use (from the token mix of the measured week). The [analysis log](https://github.com/techczech/research-snacks-data/blob/main/snacks/2026-12-10-ai-electricity-calculator/ANALYSIS-LOG.md) lists each calculation in order. Every web search is in the [query log](https://github.com/techczech/research-snacks-data/blob/main/snacks/2026-12-10-ai-electricity-calculator/queries.jsonl); none of the figures on this page rests on a search that guessed a value.

The Gemini CLI field names come from Google's source code and API documentation, not from a test on real Gemini CLI logs, and the method says so. Gemini CLI was replaced by Antigravity CLI in June 2026; the method tells the agent to check the field names of whatever logs it finds.

### Models, tools and tokens

Claude Opus 5.5 wrote the method, ran the log test, searched for the plan values and built the page; Claude Haiku 5.5 helpers opened sources, and a fresh Claude Haiku 5.5 reader did the cold read. The instances are the two Claude Code sessions that built this snack, with their helpers; the coordinating session is not counted, because it ran several projects at once and its calls cannot be split by task.

| Agent | Harness | Model | Calls | Input (uncached) | Cached read | Cache write | Reasoning | Output | Total |
|---|---|---|---:|---:|---:|---:|---:|---:|---:|
| AI electricity calculator ▸ Build: agent-first method and mock-up | Claude Code | claude-opus-5-5 | 47 | 96 | 6,858,493 | 156,762 | 10,618 | 47,840 | 7,063,191 |
| Check everyday-unit sources | Claude Code | claude-haiku-5-5 | 3 | 6 | 83,994 | 81,720 | 1,518 | 3,989 | 169,709 |
| AI electricity calculator ▸ Build: subscriptions, units, full build | Claude Code | claude-opus-5-5 | 58 | 120 | 9,936,253 | 210,655 | 17,802 | 72,760 | 10,219,788 |
| Fetch Gemini CLI docs | Claude Code | claude-haiku-5-5 | 3 | 6 | 64,628 | 58,442 | 2,644 | 5,173 | 128,249 |
| Gemini usageMetadata semantics | Claude Code | claude-haiku-5-5 | 3 | 6 | 15,480 | 23,194 | 979 | 2,222 | 40,902 |
| Fetch ChatGPT/Codex value pages | Claude Code | claude-haiku-5-5 | 3 | 6 | 46,651 | 56,729 | 4,669 | 9,232 | 112,618 |
| Fetch Claude sub value pages | Claude Code | claude-haiku-5-5 | 3 | 6 | 49,953 | 54,276 | 3,789 | 7,966 | 112,201 |
| **Subtotal claude-opus-5-5** |  | **claude-opus-5-5** | **105** | **216** | **16,794,746** | **367,417** | **28,420** | **120,600** | **17,282,979** |
| **Subtotal claude-haiku-5-5** |  | **claude-haiku-5-5** | **15** | **30** | **260,706** | **274,361** | **13,599** | **28,582** | **563,679** |
| **Total** |  |  | **120** | **246** | **17,055,452** | **641,778** | **42,019** | **149,182** | **17,846,658** |

Input (uncached) excludes cached reads and cache writes. Total = input (uncached) + cached read + cache write + output. Reasoning is part of Output and is not added again. Totals add recorded values only.
