---
id: 2026-12-10-ai-electricity-calculator
title: "How much electricity does your AI use? Ask your agent"
date: 2026-12-10
shortlink: rs-6svb
author: Dominik Lukeš
kind: tool
time_taken: "About 1 hour 20 minutes of agent work over two sittings, plus about 25 minutes for the embed view and release (UK time, GMT): the method, the log test and a design mock-up from 22:48 on 10 December to 00:04 on 11 December, then the full build from 01:41 on 11 December, after Dominik approved the mock-up at 01:40, and the embed view and release from 09:19."
human_time: "An estimated 15 minutes of Dominik's time: the request, the unit names, the review of the mock-up and the changes he asked for (an estimate, not measured)."
tools: ["Claude Code (Claude Opus 5.5: method, log test, calculator, page)", "Claude Haiku 5.5 (source retrieval; cold reader)", "Web search and source retrieval", "Python (log counts and tables)", "Vega-Lite and vl-convert (chart)"]
data_sources: ["One week of Dominik's Claude Code usage counts (aggregates only)", "Published estimates of what Claude and ChatGPT subscriptions are worth in API dollars (11 December 2026)", "Electricity-per-dollar rates from the Research Snacks electricity estimate (10 December 2026)", "UK Tea & Infusions Association, National Energy Action, IEA, Which? and Bosch figures for the everyday units"]
aim: "Give people a way to estimate the electricity of their own AI use from their own usage records: a method their coding agent follows on their computer, which reads only token counts, prices them at list prices, turns the dollars into data-centre electricity and draws a one-page report. A small calculator on the page illustrates the arithmetic for people without logs to hand."
prompted_by: {title: "Dominik's request for an agent-first calculator", url: "https://researchsnacks.semanticmachines.fyi/2026-12-10-ai-electricity-calculator/#what-dominik-asked-for", background: "On 10 December 2026, after the electricity estimate snack turned API prices into electricity per token, Dominik asked for a calculator that people could run on their own use: point their agent at a method, let it count their tokens and get an answer in everyday units."}
finding: "The method is a single Markdown file at researchsnacks.semanticmachines.fyi/ai-electricity/method.md. Run on one week of Dominik's Claude Code use in December 2026, it counted 31,945 calls over 136 agent hours, worth $3,392 at list prices: about 86 kWh in the data centre (27 to 260 kWh, 90% range): 3,300 mugs of tea, or 270 miles in an electric car. That is about 2.7 Wh a call and 630 Wh an agent hour, and 46% of it came from re-reading cached context. A subscription is turned into API dollars with published estimates of what each plan is worth: a $200 Claude plan used to 80% of its limit comes to about $3,200 of API use and 80 kWh a month."
summary: "Ask your AI agent how much electricity your AI use took. A one-page method tells Claude Code, Codex or another agent to read only the token counts in your local logs, price them at list prices and convert them to data-centre electricity, then report in kWh, mugs of tea and minutes of streaming. Tested on one week of Dominik's Claude Code use: 86 kWh (27 to 260), about 2.7 Wh a call. Subscriptions are turned into API dollars with published estimates of what each plan is worth."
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
  - {"type": "report", "title": "Global EV Outlook 2026: Electric vehicle batteries", "url": "https://www.iea.org/reports/global-ev-outlook-2026/electric-vehicle-batteries", "authors": ["International Energy Agency"], "corporate": true, "year": 2026, "publisher": "IEA", "note": "Average battery size of battery-electric cars, EU, 2025; read 11 December 2026"}
  - {"type": "webpage", "title": "How much does it cost to charge an electric car?", "url": "https://www.which.co.uk/reviews/new-and-used-cars/article/electric-car-charging-guide/how-much-does-it-cost-to-charge-an-electric-car", "authors": ["Which?"], "corporate": true, "year": 2026, "publisher": "Which?", "note": "Dated 30 October 2026; read 11 December 2026"}
  - {"type": "webpage", "title": "Consumption values (washing machine instructions, material number 9001553321)", "url": "https://media3.bosch-home.com/Documents/9001553321_B.pdf", "authors": ["Bosch"], "corporate": true, "year": 2020, "publisher": "BSH Hausgeräte", "note": "Values to EN 60456; read 11 December 2026"}
  - {"type": "webpage", "title": "Gemini CLI: quotas and pricing", "url": "https://geminicli.com/docs/resources/quota-and-pricing", "authors": ["Google"], "corporate": true, "year": 2026, "publisher": "Gemini CLI documentation", "note": "Last updated 18 June 2026; read 11 December 2026"}
  - {"type": "webpage", "title": "Gemini CLI source: chatRecordingTypes.ts", "url": "https://raw.githubusercontent.com/google-gemini/gemini-cli/main/packages/core/src/services/chatRecordingTypes.ts", "authors": ["Google"], "corporate": true, "year": 2026, "publisher": "GitHub", "note": "Token fields of saved chat sessions; read 11 December 2026"}
  - {"type": "webpage", "title": "Generate content API reference: UsageMetadata", "url": "https://aistudio.google.com/api-reference/generate-content", "authors": ["Google"], "corporate": true, "year": 2026, "publisher": "Google AI Studio", "note": "promptTokenCount includes cached content; read 11 December 2026"}
---

## The request

### What Dominik asked for

On 10 December 2026, after the [electricity estimate snack](https://researchsnacks.semanticmachines.fyi/2026-12-09-openai-water-electricity/) had turned API prices into electricity per token, Dominik asked for a calculator people could run on their own use:

> Ask your agent about how much your workflow used in tokens and calculate this exactly — so we could either have people paste into the calculator or better still point at a methods description/skill and say paste this into your agent and it will tell you — so the calculator we have is only an illustration but the main thing is it will be an agent-first calculator — it should include some UI/viz instructions as well as the method.

He named the units: a mug of tea for "tea and toast" and minutes of streaming for "stream and scones". When he approved the design on 11 December, he asked for three changes: count a subscription as a multiple of the same dollars of API use, show every result in mugs and minutes as well as watt-hours, and put a slice of toast on the ladder of everyday equivalents. Later that night he asked for larger household units for big totals: a load of washing, an hour of an electric heater and an electric car's miles and full charges.

## The answer

### In short

The calculator is a method: one Markdown file that a person gives to their coding agent. The agent finds the usage logs on that computer, reads only the model names, times and token counts, prices the tokens at list prices and turns the dollars into data-centre electricity. It then writes a one-page HTML report in the person's own folder. The logs are not uploaded anywhere; the agent passes on only the counts it needs. List prices are what the providers charge per token on their APIs, whatever the person actually paid.

On one week of Dominik's Claude Code use in December 2026, the method gave 86 kWh, with a 90% range of 27 to 260 kWh (the uncertainty in turning prices into electricity). That is about 3,300 mugs of tea or 1,100 hours of streaming: in larger units, about 86 washing-machine loads, 43 hours of a 2 kW heater, or 270 miles in an electric car (one and a fifth full charges).

The figure is counted from the tokens the models processed, so time an agent spends waiting for a tool or a person adds nothing. Agent hours are used only to express the rate per hour.

### Ask your agent

The page at [researchsnacks.semanticmachines.fyi/ai-electricity/](https://researchsnacks.semanticmachines.fyi/ai-electricity/) has a one-line prompt with a copy button:

> Read https://researchsnacks.semanticmachines.fyi/ai-electricity/method.md and follow it to estimate how much electricity my AI use took in the last 7 days. Read only usage counts from my logs and keep everything on this computer.

The agent asks three things before it starts: which period (the prompt suggests the last 7 days), which tools, and whether the person pays by API bill or by subscription. An agent without web access can be given the [whole method](https://researchsnacks.semanticmachines.fyi/ai-electricity/method.md) as text. The method covers Claude Code and Codex logs (both tested on this computer), Gemini CLI logs (from Google's source code, not yet run on real logs; Gemini CLI has since been replaced by Antigravity CLI), API console exports, and chat apps where only message counts or the plan are known. The same page has a small calculator that does the arithmetic for a chat, an hour of agent work, a token bill, an API bill or a subscription, for people without logs to hand.

### What the agent reports

This is the report the method produced for Dominik's week. Every energy figure in it is also given in mugs of tea and minutes or hours of streaming.

[Open the example report full-page](/tools/ai-electricity-report-example/ "Embed interactive tool")

### The quick calculator

For people without logs to hand, the calculator does the same arithmetic with typical numbers: one chat, an hour of a coding agent, a token bill, an API bill or a subscription. Other sites can embed it; the code to copy is under "Embed this calculator on your site" on [the calculator page](https://researchsnacks.semanticmachines.fyi/ai-electricity/#embed).

[Open the AI electricity calculator](/ai-electricity/embed/ "Embed interactive tool")

## What one week of agent work used

### The week in numbers

| Measure | Central | 90% range | Mugs of tea | Streaming |
|---|---:|---:|---:|---:|
| Total | 85.5 kWh | 27.4–259.9 kWh | 3,289 | 1,096 hours |
| Per day | 12.2 kWh | 3.9–37.1 kWh | 470 | 157 hours |
| Per agent hour | 629 Wh | 201–1,910 Wh | 24.2 | 8.1 hours |
| Per call | 2.68 Wh | 0.86–8.13 Wh | 0.10 | 2.1 minutes |

A call is one model response. An agent hour is an hour in which one agent was working, counted from the gaps between its calls; two agents working side by side for an hour make two agent hours. Wall-clock time counts an hour once, however many agents were working in it. The agents made 31,945 calls in 136 agent hours: 235 calls an agent hour. They often ran side by side, so the same work took 68 hours of wall-clock time, or 472 calls an hour. At list prices the week's tokens would have cost $3,392, which works out at 25.2 Wh per list-price dollar. The 90% range is the uncertainty of the electricity-per-dollar rates; the token counts themselves are exact.

In larger units, the week's 85.5 kWh is 86 washing-machine loads at 40 °C, 43 hours of a 2 kW heater, 273 miles in an electric car or 1.2 full charges of its battery. A day of this work (12.2 kWh) would drive an electric car about 39 miles.

**How this was calculated.** Claude Code usage records for the 7 days to 10 December 2026, 22:50 UK time, read from the session logs on one computer (model, time and token counts only; each response counted once). Tokens priced at Anthropic's list prices of 10 December 2026 and converted with the Anthropic rates in the table under [Electricity per dollar](#electricity-per-dollar). An agent hour adds up the gaps of 5 minutes or less between calls in each session; wall-clock time does the same over all sessions merged. Mugs at 26 Wh, streaming at 1.3 Wh a minute; the larger units are in the table under [Tea and toast, stream and scones](#tea-and-toast-stream-and-scones).

### Where it went

![Horizontal bar chart titled "One week of coding agents: 85.5 kWh, mostly re-reading context": data-centre electricity by token type in one week of Dominik's Claude Code use, December 2026. Cache read 39.2 kWh (1,508 mugs of tea), output 26.0 kWh (1,001 mugs), cache write 20.2 kWh (778 mugs), uncached input 0.1 kWh (3 mugs).](charts/1-week-by-token-type.png)

| Token type | Tokens (millions) | List price | kWh | Share |
|---|---:|---:|---:|---:|
| Cache read | 5,201.2 | $1,960.06 | 39.2 | 45.8% |
| Cache write | 135.0 | $956.92 | 20.2 | 23.6% |
| Output | 26.5 | $473.03 | 26.0 | 30.4% |
| Uncached input | 0.5 | $2.06 | 0.1 | 0.1% |

Most of the electricity went on context. A coding agent re-sends its whole conversation with every call. The provider keeps recent context in a cache, so most of it is read back (a cache read) rather than processed afresh; new context is stored first (a cache write). There were 5.2 billion tokens of cache reads against 26.5 million tokens of output. Cache reads are cheap per token, but there were 196 of them for every output token. Opus 5.5 made 80% of the calls and used 71 of the 86 kWh.

**How this was calculated.** Tokens summed by type over all calls. In the list price, cache writes cost 1.25 times the input price for the 5-minute cache and 2 times for the 1-hour cache, as Anthropic lists them. For electricity, every cache write is counted at 1.25 times: the extra price of the 1-hour cache pays for keeping the context longer, not for more computing. This rule was set after the first run, which had used the 2 times price for electricity too and gave 97 kWh. kWh by type from the dollars of each type times the rate for that type.

### How long a pause ends an hour of work

The calls-per-hour figure depends on how long a pause counts as a break. The method uses 5 minutes, fixed before the test was run. Other cut-offs, run afterwards to show the spread:

| Pause that ends active time | Agent hours | Calls per agent hour | Wh per agent hour | Mugs per agent hour |
|---|---:|---:|---:|---:|
| 2 minutes | 93.4 | 342 | 916 | 35.2 |
| 5 minutes (method) | 136.1 | 235 | 629 | 24.2 |
| 10 minutes | 192.9 | 166 | 443 | 17.1 |
| 15 minutes | 236.8 | 135 | 361 | 13.9 |

The total for the week does not change with the cut-off; only the per-hour figures do.

**How this was calculated.** The same calls and total electricity as above, divided by the agent hours each cut-off gives.

## Subscriptions as API dollars

### The rule

Most people using coding agents pay a monthly subscription, not an API bill. When the agent has token counts, it prices them at list prices whatever the person paid: the dollars measure the work, not the bill. When it has only the plan, it turns the plan into the API dollars the same work would have cost:

**API dollars = plan price × multiplier × share of the plan's limit used**

The multiplier is how many dollars of API use the plan gives when its usage limit is used in full, per dollar of its price. Few people use every last bit of a limit, so the share used defaults to 80% and the person can change it. A $200 plan worth 20 times its price, used to 80% of its limit, comes to $200 × 20 × 0.8 = $3,200 of API use. The calculator and the agent's report both show this sum, so the reader can see where the API dollars came from.

### What each plan is worth

Neither Anthropic nor OpenAI says what its plans are worth in API dollars. The multipliers below are published estimates from people who measured their own or their customers' use, plus Anthropic's own statements of how its plans compare with each other. Anthropic renamed its $200 Max 20x plan Ultra; Max is now the $100 plan.

| Plan | Price a month | Multiplier | Range | API dollars at 80% |
|---|---:|---:|---:|---:|
| Claude Pro | $20 | 20× | 10–45× | $320 |
| Claude Max | $100 | 20× | 10–45× | $1,600 |
| Claude Ultra (was Max 20x) | $200 | 20× | 10–45× | $3,200 |
| ChatGPT Plus | $20 | 13× | 11–15× | $208 |
| ChatGPT Pro | $100 | 8× | 7–15× | $640 |
| ChatGPT Pro | $200 | 24× | 22–29× | $3,840 |

**How this was calculated.** Each published figure was turned into dollars a month (a week is 12/52 of a month) and divided by the plan's price; the [list of sources](data/subscription-sources.csv) gives each one with its date and method. Anthropic says Max gives five times Pro's usage for five times the price and Ultra ten times for ten times the price ([Max](https://support.claude.com/en/articles/11049741-what-is-the-max-plan), [Ultra](https://support.claude.com/en/articles/17728952-what-is-the-ultra-plan)), so one multiplier serves all three Claude plans. The Claude range runs from a blogger's unsourced estimate for Max ([MeTechTech](https://dev.to/metechtech/claude-subscription-vs-api-billing-how-anthropic-engineered-a-two-tier-market-153), 12.5×) to one measured month on the former Max 20x plan ([ml0x](https://ml0x.com/research/claude-max-vs-api-cost.html), $26,187, or 131×). Max 20x gave twenty times Pro's usage for $200 and Ultra gives ten times, so 131× halves to 65×; a temporary 50% boost ran during the measurement, so 65× divided by 1.5 gives 44×. The range is rounded out to 10–45×. ChatGPT Plus comes from [Wokey](https://wokey.ai/codex-usage-limits) (36 accounts, $53 a week) and [FinOps LLM](https://finopsllm.com/research/codex-usage-limits-chatgpt-pro) (27 weekly windows, $67 a week). ChatGPT Pro at $100 comes from two single users near 7.6× ([Flavio Copes](https://flaviocopes.com/ai-subscription-vs-api-pricing/) and a case FinOps LLM cites), with FinOps LLM's unmeasured projection of 14.5× as the top of the range. ChatGPT Pro at $200 comes from Wokey's 14 accounts ($1,095 a week), with FinOps LLM's projection (29×) as the top. Most of these sources sell something related, and none is independent research. The central values are a judgement made for this page within each range. No published estimate was found for Google's plans, which give a daily request limit ([1,500 or 2,000 requests a day in Gemini CLI](https://geminicli.com/docs/resources/quota-and-pricing)) and no dollar value, so the calculator does not offer them.

### What a month of each plan comes to

| Plan | API dollars at 80% | kWh a month | 90% range | With the plan's lowest and highest multiplier | Mugs of tea | Streaming |
|---|---:|---:|---:|---:|---:|---:|
| Claude Pro | $320 | 8.0 | 2.6–25.6 | 4.0–18.0 | 308 | 103 hours |
| Claude Max | $1,600 | 40.0 | 12.8–128.0 | 20.0–90.0 | 1,538 | 513 hours |
| Claude Ultra | $3,200 | 80.0 | 25.6–256.0 | 40.0–180.0 | 3,077 | 1,026 hours |
| ChatGPT Plus | $208 | 8.3 | 2.7–26.6 | 7.0–9.6 | 320 | 107 hours |
| ChatGPT Pro ($100) | $640 | 25.6 | 8.3–81.9 | 22.4–48.0 | 985 | 328 hours |
| ChatGPT Pro ($200) | $3,840 | 153.6 | 49.9–491.5 | 140.8–185.6 | 5,908 | 1,969 hours |

Dominik's measured week (86 kWh) used about as much as a month of the $200 Claude plan at 80% of its limit (80 kWh). His week was heavy use, with several agents often running at once; the plan figure is a month of one plan.

**How this was calculated.** API dollars times the per-dollar rate for agent use, which is mostly cached context: 25 Wh per list-price dollar for Anthropic (8 to 80) and 40 for OpenAI (13 to 128), from the token mix of Dominik's week (25.2 Wh per dollar) and the rates by token type. The 90% range uses the central multiplier; the next column keeps the central rate and uses the plan's lowest and highest multipliers.

## Where the rates and units come from

### Electricity per dollar

The method turns list-price dollars into electricity separately for each kind of token. The rates come from the [electricity estimate snack](https://researchsnacks.semanticmachines.fyi/2026-12-09-openai-water-electricity/) and the council of three AI models that reviewed and revised it on 10 December 2026, where the reasoning and the sources are set out.

| Wh per list-price dollar | Output | Uncached input | Cache write | Cache read |
|---|---:|---:|---:|---:|
| Anthropic | 55 (20–150) | 38 (12–110) | 33 (10–100) | 20 (6–65) |
| OpenAI | 88 (32–240) | 61 (19–176) | 53 (16–160) | 32 (10–104) |
| Google and others | 82 (30–225) | 57 (20–165) | 50 (17–150) | 30 (9–100) |

**How this was calculated.** Central estimate with a 90% interval, facility electricity (the data centre including cooling). The cache-read rate includes the extra work a long cached context adds to each output token. The figures are estimates from prices, not measurements: they count the data centre only, not training, the person's computer or the network, and for a single model they can be about three times too high or too low.

### Tea and toast, stream and scones

| Unit | Wh | Source |
|---|---:|---|
| Mug of tea ("tea and toast") | 26 | Boiling a litre takes 0.106 kWh ([UK Tea & Infusions Association](https://tea.co.uk/news/article/join-the-smart-boil-campaign-and-help-save-the-planet)); a mug is 250 ml, which the Association puts at 0.026 kWh. |
| Slice of toast | 20 | A toaster draws 800 to 1,500 W ([National Energy Action](https://www.nea.org.uk/wp-content/uploads/2021/07/advice_leaflet_what_uses_watt.pdf)); 1,000 W for about 2.5 minutes toasts two slices. The time is an assumption. |
| Minute of streaming ("stream and scones") | 1.3 | 77 Wh an hour of streaming video in 2019, counting the screen, the network and the data centre ([IEA](https://www.iea.org/commentaries/the-carbon-footprint-of-streaming-video-fact-checking-the-headlines)). |
| Washing-machine load at 40 °C | 1,000 | A 9 kg washer uses 0.62 kWh for a 4 kg mixed load and 1.35 kWh for a full cotton load at 40 °C ([Bosch consumption values](https://media3.bosch-home.com/Documents/9001553321_B.pdf)); 1 kWh is taken as one load. |
| Hour of a 2 kW electric heater | 2,000 | An electric fire draws 2,000 to 3,000 W ([National Energy Action](https://www.nea.org.uk/wp-content/uploads/2021/07/advice_leaflet_what_uses_watt.pdf)). |
| Mile in an electric car | 313 | 3.19 miles per kWh, the average of the electric cars Which? has tested ([Which?](https://www.which.co.uk/reviews/new-and-used-cars/article/electric-car-charging-guide/how-much-does-it-cost-to-charge-an-electric-car)). |
| Full charge of an electric car | 70,000 | The average battery of battery-electric cars sold in the EU in 2025 was close to 70 kWh ([IEA](https://www.iea.org/reports/global-ev-outlook-2026/electric-vehicle-batteries)). Charging losses are not included. |

Every unit, with its source and date, is in the [units file](data/everyday-units.csv). Results under 1 kWh are shown in mugs, toast and streaming minutes; from 1 kWh, the calculator and the report add washes, heater hours, electric-car miles and full charges, keeping mugs alongside. The AI figures count the data centre only and the household units count the appliance only. Streaming is the one unit with a data-centre share in it. The other rungs of the calculator's ladder assume a 1,000 W microwave, a 9 kW electric shower (the NEA leaflet gives 7,000 to 10,500 W) and a 10 W LED bulb. The names "tea and toast" and "stream and scones" are Dominik's.

## Updates

- 11 December 2026: The result now says what the electricity would cost at home at the UK price cap and in a data centre at the US industrial average, and the method's report gains the same line. The [electricity estimate snack](https://researchsnacks.semanticmachines.fyi/2026-12-09-openai-water-electricity/) has the sources and a cross-check from the cost side.
- 11 December 2026: A mug of tea is now 26 Wh, the UK Tea & Infusions Association's own figure for a 250 ml mug, instead of 25 Wh, in the calculator, the method, the example report and this page. The electricity estimates are unchanged; the week comes to about 3,300 mugs instead of 3,400. This matches the [electricity estimate snack](https://researchsnacks.semanticmachines.fyi/2026-12-09-openai-water-electricity/).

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
| 01:50–02:00 | This entry and the data package were written and a first preview deployed. |
| 02:00–02:03 | A fresh Claude Haiku 5.5 reader read the entry and the tool page cold and listed undefined terms, unexplained steps and mismatches between the two pages. |
| 02:05–02:25 | The coordinating session set the cache-write rule for electricity (above) and passed on Dominik's request for larger household units. The week was rerun with the rule, the units were sourced (NEA, Bosch, Which?, IEA; the Energy Saving Trust pages refused automated access). At 02:08 Dominik dropped a unit for a day of a UK home's electricity (Ofgem's typical figure leaves out heating, which most UK homes do with gas) and asked for a full electric-car charge instead. The cold reader's points were fixed. |
| 02:26 | The full build was deployed to a branch preview for Dominik. |
| 09:18 | Dominik approved publication and asked that the calculator be embeddable on other sites. |
| From 09:19 | Claude Opus 5.5 made a view of the calculator without the site's header and footer for other sites to frame, opened the whole site to framing, added the embed code to the calculator page, minted the short link and released the snack and its data package. |

### Data and method

The method is [method.md](https://researchsnacks.semanticmachines.fyi/ai-electricity/method.md), version 1.0. The log test is a script that follows the method's steps for Claude Code logs ([claude_code_week.py](code/claude_code_week.py)). It reads only model names, times and token counts, and prints aggregates. Its output for the week is the [aggregate file](data/claude-code-week-aggregates.json): token counts by model and type, call counts and active hours, with no session names, file paths, daily breakdown or text. [reproduce.py](code/reproduce.py) rebuilds every table on this page from that file and the [subscription sources](data/subscription-sources.csv) and [multipliers](data/subscription-multipliers.csv); `uv run check.py 2026-12-10-ai-electricity-calculator` in the data repository compares its output with the expected tables.

The first run of the week, on 10 December, counted the 7 days up to the moment it ran, about 22:50. It was rerun on 11 December with the end fixed at 22:50, which counted 14 fewer calls (31,945 against 31,959). Both runs priced the 1-hour cache writes at twice the input price for electricity as well as for dollars, giving 97 kWh. On 11 December, after seeing that result, the coordinating session set the rule that electricity counts every cache write at the 5-minute price, because the 1-hour premium pays for storage time, not computing; the figures on this page use that rule (86 kWh). The judgement steps are the 5-minute pause rule (fixed in the method before the test), the central multiplier for each plan (chosen within the published range after reading the sources) and the per-dollar rates for agent and chat use (from the token mix of the measured week). The [analysis log](https://github.com/techczech/research-snacks-data/blob/main/snacks/2026-12-10-ai-electricity-calculator/ANALYSIS-LOG.md) lists each calculation in order. Every web search and source retrieval is in the [query log](https://github.com/techczech/research-snacks-data/blob/main/snacks/2026-12-10-ai-electricity-calculator/queries.jsonl): 10 searches, all for the data itself (none put a guessed value in the query), 37 pages and documents opened by helpers, and 4 runs over the log counts.

The Gemini CLI field names come from Google's source code and API documentation, not from a test on real Gemini CLI logs, and the method says so. Gemini CLI was replaced by Antigravity CLI in June 2026; the method tells the agent to check the field names of whatever logs it finds.

### Models, tools and tokens

Claude Opus 5.5 wrote the method, ran the log test, searched for the plan values, built the page and its embed view; Claude Haiku 5.5 helpers opened sources, and a fresh Claude Haiku 5.5 reader did the cold read. The instances are the three Claude Code sessions that built and released this snack, with their helpers (the release session is counted up to the build that went live); the coordinating session is not counted, because it ran several projects at once and its calls cannot be split by task.

| Agent | Harness | Model | Calls | Input (uncached) | Cached read | Cache write | Reasoning | Output | Total |
|---|---|---|---:|---:|---:|---:|---:|---:|---:|
| AI electricity calculator ▸ Build: agent-first method and mock-up | Claude Code | claude-opus-5-5 | 47 | 96 | 6,858,493 | 156,762 | 10,618 | 47,840 | 7,063,191 |
| Check everyday-unit sources | Claude Code | claude-haiku-5-5 | 3 | 6 | 83,994 | 81,720 | 1,518 | 3,989 | 169,709 |
| AI electricity calculator ▸ Build: subscriptions, units, full build | Claude Code | claude-opus-5-5 | 125 | 258 | 30,130,775 | 319,385 | 30,137 | 136,531 | 30,586,949 |
| Fetch washing machine kWh sources | Claude Code | claude-haiku-5-5 | 2 | 4 | 6,420 | 35,750 | 442 | 1,414 | 43,588 |
| Fetch UK household unit sources | Claude Code | claude-haiku-5-5 | 3 | 6 | 74,641 | 90,936 | 1,043 | 3,176 | 168,759 |
| Fetch Gemini CLI docs | Claude Code | claude-haiku-5-5 | 3 | 6 | 64,628 | 58,442 | 2,644 | 5,173 | 128,249 |
| Gemini usageMetadata semantics | Claude Code | claude-haiku-5-5 | 3 | 6 | 15,480 | 23,194 | 979 | 2,222 | 40,902 |
| Fetch ChatGPT/Codex value pages | Claude Code | claude-haiku-5-5 | 3 | 6 | 46,651 | 56,729 | 4,669 | 9,232 | 112,618 |
| Fetch Claude sub value pages | Claude Code | claude-haiku-5-5 | 3 | 6 | 49,953 | 54,276 | 3,789 | 7,966 | 112,201 |
| Cold read of calculator snack | Claude Code | claude-haiku-5-5 | 2 | 4 | 5,635 | 34,424 | 16,542 | 19,667 | 59,730 |
| Verify IEA battery size figure | Claude Code | claude-haiku-5-5 | 2 | 4 | 6,349 | 22,790 | 556 | 1,219 | 30,362 |
| AI electricity calculator ▸ Build: embed and go-live | Claude Code | claude-opus-5-5 | 65 | 134 | 8,234,974 | 163,193 | 6,320 | 26,361 | 8,424,662 |
| **Subtotal claude-opus-5-5** |  | **claude-opus-5-5** | **237** | **488** | **45,224,242** | **639,340** | **47,075** | **210,732** | **46,074,802** |
| **Subtotal claude-haiku-5-5** |  | **claude-haiku-5-5** | **24** | **48** | **353,751** | **458,261** | **32,182** | **54,058** | **866,118** |
| **Total** |  |  | **261** | **536** | **45,577,993** | **1,097,601** | **79,257** | **264,790** | **46,940,920** |

Input (uncached) excludes cached reads and cache writes. Total = input (uncached) + cached read + cache write + output. Reasoning is part of Output and is not added again. Totals add recorded values only.
