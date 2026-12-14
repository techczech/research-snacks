---
id: 2026-12-09-openai-water-electricity
title: How much electricity does an AI model use? An estimate from its price
date: 2026-12-09
shortlink: rs-aq53
author: Dominik Lukeš
time_taken: "On 10 December (UK time): the first estimate in about 50 minutes (16:03 to about 16:50), with two independent models built in parallel in about 11 minutes; a fourth model in 15 minutes (19:31 to 19:46); the council in two rounds and a synthesis (19:47 to 20:25); this revision from 22:48. The first version on 9 December took about an hour more"
human_time: "Estimated at 15 minutes of Dominik's time: the reframing, the request for independent models and a council, and choosing the figures and everyday units for the page (not measured)"
tools: [Claude Code (Claude Opus 5.5; first estimate, council synthesis, page build), Claude Fable 5.2 (independent model; council member), Codex (GPT-6.2 Astra; independent model; council member), Antigravity (Gemini 4 Carbon; independent model; council member), Claude Opus 5.5 (writer), Claude Haiku 5.5 (cold reader), Claude Sonnet 5.5 (cost-check sourcing), Python, Vega-Lite]
data_sources: [OpenAI Inference Water and Energy Use (2026), API price pages of Anthropic, Google and OpenAI (10 December 2026), US EIA Electric Power Monthly Tables 5.3 and 5.6.A, NVIDIA DGX B200 user guide, Lenovo Press LP2368, Anthropic PBC final prospectus (424B4), OpenAI usage paper (Chatterji et al. 2025), OpenAI revenue and user announcements (2026), UK Tea and Infusions Association (mug of tea), IEA (streaming video), Centre for Sustainable Energy (toaster power), NVIDIA DGX H100 and GB200 user guides, POLCA (Microsoft), Google, Meta and Microsoft PUE reports, Silicon Data GPU rental index, Ofgem price cap, LevelTen PPA Price Index]
aim: "Estimate how much electricity an AI model uses from its API price, with a 90% interval. A first estimate split the price into the share that pays for serving, the electricity share of that cost and the price of electricity, and checked the result against OpenAI's measured electricity for ChatGPT and Codex. Three more modellers built their own estimates without seeing it, and a council of three models then argued the four estimates into agreed figures, including how much electricity each type of token on a bill carries."
prompted_by: {title: "OpenAI, Inference Water and Energy Use (9 December 2026)", url: "https://cdn.openai.com/pdf/inference-energy-and-water-use.pdf", background: "On 9 December 2026 OpenAI published a technical paper, Inference Water and Energy Use, with the electricity used by ChatGPT and Codex queries in July 2026: 0.33 watt-hours for the median query and 2.9 for the mean. It gives no figures for any single model, and none for API traffic. On 2 December, for a talk to engineers, we had estimated a model's electricity by working backwards from its API price. OpenAI's mean gives a measured figure to check that kind of estimate against. Four modellers and then a council of three models used it to estimate, with an interval, the electricity of any model that has a published price."}
finding: "A dollar spent on AI models through their APIs uses about 65 Wh of electricity (90% interval 22 to 170), about 2.5 mugs of tea or 51 minutes of streaming video, and Claude Opus 5.5 about 1.2 kWh per million output tokens (0.35 to 4.5). One call from a coding agent to Claude Opus 5.5 uses about 2.5 Wh (0.7 to 9), about the same as OpenAI's measured mean ChatGPT query of 2.9 Wh."
summary: "A model's electricity can be estimated from its API price: the share of the price that pays for serving, times the share of serving cost that is electricity, divided by the price of electricity. Four independent estimates, each checked against OpenAI's measured figures for ChatGPT and Codex, were argued by a council of three models into agreed figures: about 65 Wh per dollar of API spend (90% interval 22 to 170) and 1.2 kWh per million output tokens for Claude Opus 5.5 (0.35 to 4.5). One coding-agent call to Opus uses about 2.5 Wh, close to OpenAI's mean ChatGPT query of 2.9 Wh. Not every dollar on a bill carries the same electricity, so a flat rate per dollar overstates a coding agent's bill, which is mostly cached input."
references:
  - type: report
    authors: [Steven Chun, Robert Donnelly, Ali Mohammad, Renaud Gaubert]
    title: Inference Water and Energy Use
    date: 2026-12-09
    url: https://cdn.openai.com/pdf/inference-energy-and-water-use.pdf
  - type: webpage
    authors: [OpenAI]
    corporate: true
    title: How much water and electricity does AI use?
    date: 2026-12-09
    url: https://openai.com/index/how-much-water-and-electricity-does-ai-use/
  - type: webpage
    authors: [Anthropic]
    corporate: true
    title: Pricing (Claude API documentation)
    url: https://platform.claude.com/docs/en/about-claude/pricing
  - type: webpage
    authors: [Google]
    corporate: true
    title: Gemini API pricing
    url: https://ai.google.dev/gemini-api/docs/pricing
  - type: webpage
    authors: [OpenAI]
    corporate: true
    title: API pricing
    url: https://platform.openai.com/docs/pricing
  - type: webpage
    authors: [OpenAI]
    corporate: true
    title: GPT-5.6 launch
    date: 2026-07-09
    url: https://openai.com/index/gpt-5-6/
  - type: report
    authors: [Anthropic PBC]
    corporate: true
    title: Final prospectus (Form 424B4)
    date: 2026-11-19
    url: https://www.sec.gov/Archives/edgar/data/2130357/000162828026074944/anthropicpbc-424b4.htm
  - type: webpage
    authors: [Lenovo Press]
    corporate: true
    title: "LP2368, On-Premise vs Cloud: Generative AI Total Cost of Ownership, 2026 edition"
    year: 2026
    url: https://lenovopress.lenovo.com/lp2368-on-premise-vs-cloud-generative-ai-total-cost-of-ownership-2026-edition
  - type: webpage
    authors: [NVIDIA]
    corporate: true
    title: DGX B200 user guide, power specifications
    url: https://docs.nvidia.com/dgx/dgxb200-user-guide/introduction-to-dgxb200.html#power-specifications
  - type: dataset
    authors: [US Energy Information Administration]
    corporate: true
    title: Electric Power Monthly, Table 5.3
    date: 2026-11-24
    url: https://www.eia.gov/electricity/monthly/epm_table_grapher.php?t=epmt_5_03
  - type: dataset
    authors: [US Energy Information Administration]
    corporate: true
    title: Electric Power Monthly, Table 5.6.A
    date: 2026-11-24
    url: https://www.eia.gov/electricity/monthly/epm_table_grapher.php?t=epmt_5_06_a
  - type: report
    authors: [Chatterji, Cunningham, Deming, Hitzig, et al.]
    title: How People Use ChatGPT
    year: 2025
    url: https://cdn.openai.com/pdf/a253471f-8260-40c6-a2cc-aa93fe9f142e/economic-research-chatgpt-usage-paper.pdf
  - type: webpage
    authors: [OpenAI]
    corporate: true
    title: Accelerating the next phase of AI
    date: 2026-03-31
    url: https://openai.com/index/accelerating-the-next-phase-ai/
  - type: webpage
    authors: [Bloomberg]
    corporate: true
    title: OpenAI third-quarter revenue soars nearly 50% to $10 billion
    url: https://news.bloombergtax.com/private-equity/openai-third-quarter-revenue-soars-nearly-50-to-10-billion
  - type: webpage
    authors: [UK Tea and Infusions Association]
    corporate: true
    title: Join the Smart Boil campaign and help save the planet
    date: 2021-10-23
    url: https://www.tea.co.uk/news/article/join-the-smart-boil-campaign-and-help-save-the-planet
  - type: webpage
    authors: [International Energy Agency]
    corporate: true
    title: "The carbon footprint of streaming video: fact-checking the headlines"
    year: 2020
    url: https://www.iea.org/commentaries/the-carbon-footprint-of-streaming-video-fact-checking-the-headlines
  - type: webpage
    authors: [Eco Cost Savings]
    corporate: true
    title: Toaster wattage
    url: https://ecocostsavings.com/toaster-wattage/
  - type: webpage
    authors: [NVIDIA]
    corporate: true
    title: DGX H100 user guide, introduction
    url: https://docs.nvidia.com/dgx/dgxh100-user-guide/introduction-to-dgxh100.html
  - type: webpage
    authors: [NVIDIA]
    corporate: true
    title: DGX GB200 user guide, hardware
    url: https://docs.nvidia.com/dgx/dgxgb200-user-guide/hardware.html
  - type: report
    authors: [Pratyush Patel, Esha Choukse, Chaojie Zhang, Íñigo Goiri, Brijesh Warrier, Nithish Mahalingam, Ricardo Bianchini]
    title: "POLCA: Power Oversubscription in LLM Cloud Providers"
    year: 2023
    url: https://arxiv.org/pdf/2308.12908.pdf
  - type: webpage
    authors: [Google]
    corporate: true
    title: Operating sustainably (data centers)
    url: https://www.datacenters.google/operating-sustainably
  - type: dataset
    authors: [Meta]
    corporate: true
    title: 2025 Environmental Data Index
    year: 2025
    url: https://sustainability.atmeta.com/asset/2025-environmental-data-index
  - type: report
    authors: [Microsoft]
    corporate: true
    title: 2026 Environmental Sustainability Report
    year: 2026
    url: https://cdn-dynmedia-1.microsoft.com/is/content/microsoftcorp/microsoft/msc/documents/presentations/CSR/2026-Microsoft-Environmental-Sustainability-Report-PDF.pdf
  - type: dataset
    authors: [Silicon Data]
    corporate: true
    title: Silicon Index, GPU rental prices
    date: 2026-12-10
    url: https://www.silicondata.com/products/silicon-index?gpu=h100
  - type: webpage
    authors: [Fortune]
    corporate: true
    title: OpenAI's compute margins, as reported by The Information
    date: 2025-12-21
    url: https://fortune.com/2025/12/21/openai-compute-margins-revenue-chatgpt-earnings-sam-altman/
  - type: webpage
    authors: [Ofgem]
    corporate: true
    title: Energy price cap unit rates and standing charges
    url: https://ofgem.gov.uk/your-energy-supply/your-energy-bill/energy-price-cap-unit-rates-and-standing-charges
  - type: webpage
    authors: [LevelTen Energy]
    corporate: true
    title: LevelTen North American PPA Price Index, Q3 2026
    year: 2026
    url: https://www.leveltenenergy.com/post/levelten-north-american-ppa-price-index-q3-2026
  - type: webpage
    authors: [Reuters]
    corporate: true
    title: Microsoft may pay Constellation premium in Three Mile Island power agreement, Jefferies says
    date: 2024-09-24
    url: https://thestar.com.my/tech/tech-news/2024/09/24/microsoft-may-pay-constellation-premium-in-three-mile-island-power-agreement-jefferies-says
---

## The question

### What is estimated

Can the electricity used by any provider's AI model be estimated from its API price? The API price is what developers pay to use a model directly, quoted per million tokens. A token is a fragment of a word: the unit models read and write, and the unit they are charged by. Output tokens are the ones a model writes, reasoning included; input tokens are the ones it reads. Output tokens cost more.

On 2 December we estimated Claude Opus 5.5's electricity this way, from its [price](https://platform.claude.com/docs/en/about-claude/pricing) of $20 per million output tokens: 4.21 kWh per million output tokens. A watt-hour (Wh) is the electricity a one-watt device uses in an hour, and a kilowatt-hour (kWh) is 1,000 Wh. That single calculation is the starting point of this page.

On 9 December OpenAI published measured figures to check such an estimate against. Its [paper](https://cdn.openai.com/pdf/inference-energy-and-water-use.pdf) and [post](https://openai.com/index/how-much-water-and-electricity-does-ai-use/) give the electricity used by ChatGPT and Codex queries in July 2026: 0.33 Wh for the median query and 2.9 Wh for the mean. The mean is far above the median because a minority of long, reasoning and coding queries use far more. These are facility figures: the servers plus cooling and idle equipment. The paper leaves out API traffic, which it puts at under 10% of tokens, and gives no figure for any single model.

### From price to electricity

The estimate rests on one chain. Part of every dollar a provider earns pays for serving the model; the rest is gross margin, the share of revenue left after the cost of serving customers. Part of the serving cost is electricity. Dividing the money spent on electricity by the price of electricity gives the electricity itself:

> electricity per dollar of API spend = (1 − gross margin) × electricity share of serving cost ÷ price of electricity

A model's electricity is then that figure times what is spent on it. The 2 December estimate used one value for each link: $20 × (1 − 0.80) × 0.10 ÷ $0.095 per kWh = 4.21 kWh per million output tokens, or 210 Wh per dollar.

## The answer

### In short

A dollar spent on AI models through their APIs uses about 65 Wh of electricity, with a 90% interval of 22 to 170 Wh: about 2.5 mugs of tea, or 51 minutes of streaming video, in the everyday units below. This is a blended figure: averaged across providers and across the kinds of tokens on a typical bill. A 90% interval is the range given a 90% chance of holding the true value. Claude Opus 5.5 uses about 1.2 kWh per million output tokens (0.35 to 4.5), counting only the price of the output tokens, as the 2 December estimate did: about 45 mugs of tea, or 16 hours of streaming. The 2 December figure of 4.21 kWh is near the top of that interval.

An agent call is one request from a coding agent to the model. One agent call to Claude Opus 5.5 uses about 2.5 Wh (0.7 to 9). That is about the same as OpenAI's measured mean ChatGPT query, 2.9 Wh, and about a tenth of a mug of tea, or two minutes of streaming video.

These are the figures a council of three models agreed on 10 December, after reading four estimates built independently. The rest of the page says how they were reached.

![Three figure cards: about 65 Wh of electricity per dollar of API spend, about 2.5 mugs of tea or 51 minutes of streaming (90% interval 22 to 170); Claude Opus 5.5 about 1.2 kWh per million output tokens, about 45 mugs of tea or 16 hours of streaming (0.35 to 4.5); one Claude Opus 5.5 agent call about 2.5 Wh, about an eleventh of a mug of tea or 2 minutes of streaming (0.7 to 9), beside OpenAI's measured mean ChatGPT query of 2.9 Wh](charts/1-headline.png)

**How this was calculated.** The per-dollar figure, the Opus figure and the agent-call figure are the council's adopted central values and 90% intervals, from `expected/council-adopted.csv`. Each is a judgement over the three members' second-round figures, not the output of a new model run. The per-dollar figure is blended across providers. The agent call is a typical one of about 80,000 cached-read tokens, 2,500 cache-write tokens, 1,000 uncached input tokens and 800 output tokens (these terms are explained below). The 2.9 Wh is OpenAI's measured mean for ChatGPT and Codex queries in July 2026. The mugs of tea and minutes of streaming are each figure divided by the everyday units below, from `expected/everyday-equivalents.csv`.

### In everyday units

Two everyday units make the figures easier to picture. A mug of tea is 26.5 Wh, the kettle electricity to heat 250 ml of water. The [UK Tea and Infusions Association](https://www.tea.co.uk/news/article/join-the-smart-boil-campaign-and-help-save-the-planet) gives "0.106 kWh energy required to heat one litre of water in a kettle (with 85% efficiency)" and says "One mug of tea is 250ml": 0.106 × 0.25 = 0.0265 kWh. A minute of streaming video is 1.28 Wh. The [IEA](https://www.iea.org/commentaries/the-carbon-footprint-of-streaming-video-fact-checking-the-headlines) found that streaming in 2019 "typically consumed around 0.077 kWh of electricity per hour". That counts the viewing device, the network and the data centre; the AI figures on this page count the data centre only.

A slice of toast uses about the same as a mug of tea: an energy monitor measured 0.05 kWh to toast two slices at the medium setting ([Eco Cost Savings](https://ecocostsavings.com/toaster-wattage/)), 25 Wh a slice. The unit on this page stays the mug.

| Use | Wh | Mugs of tea | Minutes of streaming |
|---|---:|---:|---:|
| One US dollar of API spend | 65 | 2.5 | 51 |
| Claude Opus 5.5, one million output tokens | 1,200 | 45 | about 940 (16 hours) |
| OpenAI's mean ChatGPT or Codex query | 2.9 | 1/9 | 2.3 |
| OpenAI's median ChatGPT or Codex query | 0.33 | 1/80 | about a quarter (16 seconds) |
| One Claude Opus 5.5 agent call | 2.5 | 1/11 | 2 |
| One 93-call agent session (below) | 400 | 15 | about 310 (5 hours) |

**How this was calculated.** From `expected/everyday-equivalents.csv`: each figure in Wh divided by 26.5 Wh per mug of tea, and by 1.28 Wh per minute of streaming (the IEA's 77 Wh an hour divided by 60). The query figures are OpenAI's measured ones; the dollar, the million output tokens, the agent call and the session are the council's adopted figures.

The [AI electricity calculator](https://energycalculator.semanticmachines.fyi/) turns chats, hours of a coding agent, a subscription, a token bill or an API bill into charges of an electric car, mugs of tea, minutes of streaming and other everyday comparisons, and gives your AI agent a method to work it out from your own usage records ([how it was built](https://researchsnacks.semanticmachines.fyi/2026-12-10-ai-electricity-calculator/)).

## How the estimate was reached

### A one-line estimate (2 December)

The first estimate, made for a talk to engineers, used one value per link: a gross margin of 80%, an electricity share of 10% of serving cost and $0.095 per kWh. For Claude Opus 5.5 at $20 per million output tokens that gives 4.21 kWh per million output tokens. It had no range, and nothing to check it against.

### An estimate with a range, checked against OpenAI (10 December)

On the afternoon of 10 December the same chain was rebuilt with a range on each link, and OpenAI's measured mean was used to narrow it. This is the first of four estimates on this page, built by Claude Opus 5.5. It gave 99.5 Wh per dollar of API spend (90% interval 42 to 232) and 2.0 kWh per million output tokens for Claude Opus 5.5 (0.68 to 5.8).

Each link got a median and a 90% range from published figures:

| Link | Median | 90% range | Basis |
|---|---:|---:|---|
| Gross margin | 80% | 56% to 93% | Anthropic's [final prospectus](https://www.sec.gov/Archives/edgar/data/2130357/000162828026074944/anthropicpbc-424b4.htm) gives a gross margin of 85.5% for the nine months to September 2026. |
| Electricity share of serving cost | 4.5% | 2% to 10% | A model of one owned server with eight NVIDIA B200 GPUs ([Lenovo's price](https://lenovopress.lenovo.com/lp2368-on-premise-vs-cloud-generative-ai-total-cost-of-ownership-2026-edition); [NVIDIA's](https://docs.nvidia.com/dgx/dgxb200-user-guide/introduction-to-dgxb200.html#power-specifications) power figure) puts electricity at about 4% to 6% of its hourly cost. |
| Price of electricity | $0.085 per kWh | $0.055 to $0.13 | US industrial averages from the Energy Information Administration ([Table 5.3](https://www.eia.gov/electricity/monthly/epm_table_grapher.php?t=epmt_5_03), [Table 5.6.A](https://www.eia.gov/electricity/monthly/epm_table_grapher.php?t=epmt_5_06_a)). |
| ChatGPT and Codex electricity per dollar ÷ API electricity per dollar | 2 | 1 to 4 | Free users use electricity but pay nothing, and subscriptions are flat-rate, so a ChatGPT dollar carries more electricity than an API dollar. |

**How this was calculated.** Medians and ranges from `data/priors.csv` in the data package; the electricity-share scenarios are in `expected/electricity-share-basis.csv`. Each link is drawn from a distribution whose median and 5th and 95th percentiles match the table.

The estimate before the check is called the prior, and the estimate after it the posterior. The check turns OpenAI's mean query into electricity per dollar for ChatGPT and Codex: the mean times the number of queries is their total electricity, and dividing by their revenue gives electricity per dollar. The last row of the table carries that over to API dollars. Each set of values that predicts close to OpenAI's 2.9 Wh counts for more in the posterior.

OpenAI's figures narrowed the estimate without moving its centre. Before the check, electricity per dollar of API spend had a median of 104 Wh and a 90% interval of 27 to 358, 13-fold from bottom to top. After it, the median was 99.5 Wh and the interval 42 to 232, 5.5-fold.

![Histogram of electricity per US dollar of API spend on a log scale, from the first estimate: the grey prior spreads from about 0.01 to 1 kWh, the blue posterior is narrower around the same centre of 0.10 kWh, and an orange line marks the 2 December assumption of 0.21](charts/2-prior-posterior.png)

**How this was calculated.** From the first estimate's 400,000 draws (`expected/energy-per-dollar.csv` for the medians and percentiles). Each draw gives one value of electricity per dollar of API spend; the values are grouped into bins on a log scale. The grey area is the share of all draws in each bin, the blue area the share after weighting each draw by how close it comes to OpenAI's mean. The orange line is the 2 December chain, (1 − 0.80) × 0.10 ÷ $0.095 = 0.21 kWh per dollar.

### Four modellers, built blind

Three more modellers built their own estimates of the same question, each without seeing the others: Claude Fable 5.2 and GPT-6.2 Astra on the afternoon of 10 December, Gemini 4 Carbon that evening. Each chose its own ranges, data and way of checking against OpenAI's figures, and each counted the output price only. Gemini 4 Carbon also split a bill by token type, which became part of the council's answer (see "Not every dollar is the same" below).

The four put the median for Claude Opus 5.5 between 0.64 and 2.2 kWh per million output tokens. Their intervals differ much more: Carbon's is the narrowest (1.24 to 3.83) and Astra's the widest (0.252 to 19.2).

![Dot and range chart of four modellers' estimates of electricity per million output tokens for seven models; for Claude Opus 5.5 the first estimate gives 1.99 kWh (0.68 to 5.81), Claude Fable 5.2 gives 0.637 (0.151 to 2.73), GPT-6.2 Astra gives 2.21 (0.252 to 19.2) and Gemini 4 Carbon gives 2.18 (1.24 to 3.83)](charts/5-four-models.png)

**How this was calculated.** For the seven models all four modellers priced: each modeller's posterior median and 90% interval, from its own results file, converted to kWh per million output tokens at the model's output price (`expected/four-models.csv`).

| Modeller | Wh per dollar of API spend, median (90%) | Claude Opus 5.5, kWh per million output tokens, median (90%) |
|---|---|---:|
| Claude Opus 5.5 (the first estimate above) | 99.5 (42–232), any model | 1.99 (0.68–5.81) |
| Claude Fable 5.2 | 51 (24–113) for OpenAI's API; 31 (11–91) for Anthropic's | 0.637 (0.151–2.73) |
| GPT-6.2 Astra | 110 (31–382) across providers | 2.21 (0.252–19.2) |
| Gemini 4 Carbon | 88 (57–137) | 2.18 (1.24–3.83) |

**How this was calculated.** The Opus column is from `expected/four-models.csv`. The per-dollar column is each modeller's own posterior for the quantity it estimated; the modellers grouped providers differently, so each row gives the groups that modeller reported.

### Where they disagreed

Four questions account for most of the spread between the four estimates.

1. **How much electricity a dollar of serving cost buys.** The first estimate, Astra and Carbon's first run took electricity as a share of the cost of one owned server and divided by the price of electricity: about 500 to 700 Wh per dollar of serving cost. Fable used rented-GPU prices, power draw and OpenAI's July figures instead: about 290 to 300 Wh per dollar. The council agreed that the labs mostly rent compute. The GPU maker's and the cloud's margins then dilute electricity to about 3% to 4% of serving cost, about 300 to 370 Wh per dollar of serving cost. This alone accounts for about a factor of 1.7.
2. **How much of a dollar pays for serving.** Anthropic's filed cost of revenue is 14.5% of revenue for the nine months to September 2026 (an 85.5% gross margin), the only audited figure. The first estimate used 20% for every provider. The council kept Anthropic's share lower than OpenAI's.
3. **How a ChatGPT dollar compares with an API dollar.** OpenAI measured ChatGPT and Codex, not the API. The first estimate put the ratio of their electricity per dollar at 2, Carbon at 1.7, Astra at 1 (allowing a factor of 6 either way) and Fable at 3, from the paper's statement that the API is under 10% of tokens, together with an estimate that the API brings in about a fifth of OpenAI's revenue (OpenAI publishes no figure). Carbon argued that API traffic leans to larger models, so its share of electricity exceeds its share of tokens; Fable moved from 3 to 2.2.
4. **How wide the interval should be.** The council judged Carbon's interval (57 to 137 Wh per dollar) too narrow, and Astra's (0.25 to 19 kWh for Opus) too wide, because it stacked independent factors for provider and model. It settled on about a fivefold 90% span for a blended per-dollar figure and about sevenfold for a single model.

### A council of three

Between 19:47 and 20:19 on 10 December, Gemini 4 Carbon, GPT-6.2 Astra and Claude Fable 5.2 read all four estimates and argued towards agreed figures over two rounds. In round 1 each gave its own position. In round 2 each read the other two answers and revised. A final synthesis took the round-2 figures and set the adopted ones. The members ran no new models: the council's figures are judgement over the four estimates and their sources, and its intervals are judged 90% intervals.

| Quantity | Astra | Fable | Carbon | Adopted (90%) |
|---|---:|---:|---:|---:|
| Wh per dollar of API spend, blended | 65 | 60 | 65 | 65 (22–170) |
| Anthropic, Wh per dollar | 40 | 40 | 50 | 45 (15–110) |
| OpenAI, Wh per dollar | 60 | 65 | 68 | 65 (28–150) |
| Claude Opus 5.5, kWh per million output tokens, output price only | 1.2 | 1.1 | 1.4 | 1.2 (0.35–4.5) |
| Claude Opus 5.5, kWh per million output tokens, typical agent context | 2.4 | 2.6 | 2.9 | 2.6 (0.8–9) |
| One Claude Opus 5.5 agent call, Wh | 2.4 | 2.1 | 2.9 | 2.5 (0.7–9) |
| The 93-call session (below), kWh | 0.44 | 0.32 | 0.51 | 0.4 (0.1–1.5) |

**How this was calculated.** Each member's round-2 central figure and the adopted central figure and 90% interval, from `expected/council-adopted.csv`. Astra gave its Anthropic and OpenAI figures as working estimates without intervals. "Output price only" counts only the price of output tokens, as the 2 December estimate did. "Typical agent context" divides the whole bill of a typical agent workload by its output tokens.

The second round moved each member towards the others. Fable accepted that API traffic leans to larger models, lowering its ratio from 3 to 2.2 and raising its OpenAI figure from 55 to 65 Wh per dollar. Carbon accepted the lower level for rented compute and lowered its Anthropic figure. Astra recalculated the session at its real average context, 223,000 cached tokens per call instead of the 95,000 it had assumed, which raised its session figure from 0.32 to 0.44 kWh.

![Three panels of round 1 to round 2 central figures for each council member, with a green line at the adopted figure: Wh per dollar of API spend, Fable 50 to 60, Astra 70 to 65, Carbon 73 to 65, adopted 65; Claude Opus 5.5 kWh per million output tokens, output price only, Fable 1.0 to 1.1, Astra 1.2 to 1.2, Carbon 1.6 to 1.4, adopted 1.2; the 93-call session in kWh, Fable 0.28 to 0.32, Astra 0.32 to 0.44, Carbon 0.59 to 0.51, adopted 0.4](charts/6-council-rounds.png)

**How this was calculated.** Each member's central figure in round 1 and round 2 for three quantities, from `expected/council-movement.csv`; the green line is the adopted figure.

Compared with the first estimate, the level fell by about a third: 65 against 99.5 Wh per dollar, and 1.2 against 2.0 kWh per million output tokens for Claude Opus 5.5.

### What stayed open

Two questions were not settled.

- **Anthropic's level.** Carbon put it at 50 Wh per dollar, arguing that Anthropic serves partly on its own chips without a GPU maker's margin. Fable put it at 40, arguing that subscriptions give more tokens per dollar than list prices. The adopted figure is 45, with a wide interval.
- **Calls per hour of agent work.** Astra assumed 30 calls an hour, Carbon 50 and Fable 120, so an hour of Claude Opus 5.5 agent work comes to 72, 145 or 360 Wh. This is to be settled from measured session logs, not by judgement.

## Not every dollar is the same

### Token types

A dollar spent on output tokens carries more electricity than a dollar spent on input, and much more than a dollar spent on cached input. A cached read is input the provider has kept from an earlier call in the same conversation and reuses; Anthropic bills it at 0.1 times the input price. A cache write stores input for reuse and is billed at 1.25 times the input price (for a five-minute cache).

All three council members agreed on these weights, relative to a dollar of output tokens:

- a dollar of uncached input carries about 0.6 as much electricity;
- a dollar of cache writes about 0.55;
- a dollar of cached reads about 0.15, the direct cost of reloading stored work.

Writing output happens one token at a time and is the costly step. Fresh input is read in parallel, which makes it cheaper per token than its price suggests. A cached read skips most of the work. But each new output token still has to attend to the whole cached conversation, and at about 220,000 tokens of context that roughly triples the electricity per output token. The council books that extra on the cached-read dollars, because a bill shows cached-read dollars but not the context length of each call. This is why the council puts Claude Opus 5.5 at 2.6 kWh per million output tokens (0.8 to 9) once the long context of a typical agent workload is counted in, against 1.2 counting the output price only. The council judged that figure and the 2.5 Wh for one agent call separately; one is not converted from the other (2.5 Wh over a call's 800 output tokens would be 3.1 kWh per million, inside the interval).

### One agent session, four ways

A coding agent's bill is mostly cached reads, so a flat rate per dollar overstates it. An agent session is many calls, each re-reading the long conversation so far, mostly from the cache. The example is the session of 93 calls to Claude Opus 5.5 that built the first estimate on 10 December. Its bill was $11.63, at list prices of $4 per million input tokens and $20 per million output tokens.

| Token type | Tokens | Cost | Share of bill | Electricity, Wh |
|---|---:|---:|---:|---:|
| Cached read | 20,738,171 | $8.30 | 71% | 75 |
| Cache write | 298,041 | $1.49 | 13% | 49 |
| Uncached input | 188 | under a tenth of a cent | under 0.1% | 0.03 |
| Output | 92,102 | $1.84 | 16% | 111 |
| Extra attention to the long context | – | – | – | 221 |
| **Total** | | **$11.63** | | **455** |

**How this was calculated.** Token counts from the session's usage record; costs at list prices ($0.40 per million cached-read tokens, $5 per million cache-write tokens). A dollar of Claude Opus 5.5 output is 60 Wh (the council's 1.2 kWh per million output tokens ÷ $20); each other type is its dollars × 60 Wh × the council's weight. The extra attention to the long context is the output's 111 Wh × 2, because the council's rule is that a context of about 220,000 tokens (this session averaged 223,000 cached tokens per call) triples the electricity per output token; it is booked against the cached reads. From `expected/session-by-token-type.csv`.

Counted four ways, the same session gives four answers:

| Method | Wh |
|---|---:|
| Output price only | 111 |
| By token type | 455 |
| Flat 45 Wh per dollar (the council's Anthropic figure) | 523 |
| Flat 99.5 Wh per dollar (the first estimate) | 1,157 |

![Bar chart of the $11.63, 93-call Claude Opus 5.5 session counted four ways: 111 Wh counting the output price only, 455 Wh by token type, 523 Wh at a flat 45 Wh per dollar, 1,157 Wh at the first estimate's flat 99.5 Wh per dollar](charts/7-session-methods.png)

**How this was calculated.** From `expected/session-by-token-type.csv`. Output price only: the output dollars × 60 Wh. By token type: the total of the table above. The two flat rates: the whole $11.63 bill × 45 or × 99.5 Wh per dollar.

The first estimate's flat rate gives 2.5 times the token-type result. Most of that gap is the lower level (99.5 down to 45 Wh per dollar); the rest is the mix, because cached-read dollars carry less electricity than an average dollar. The council's adopted figure for the session is 0.4 kWh (0.1 to 1.5).

## A cross-check from the cost side

### From GPU-hours to a dollar

The council's figures start from API prices. A second route starts from the hardware and works up: how much electricity an AI server uses in an hour, what that hour costs the provider, and how much revenue it has to bring in. It uses none of the council's figures. Dominik's back-of-envelope version, on 11 December: an eight-GPU server draws about 10 kW, which is about $1 of electricity an hour, against $16 to $25 an hour to rent it, so electricity is about 4% of the cost of compute; at a 50% gross margin it is about 2% of revenue, which would mean more than 200 Wh per dollar, well above the council's 65.

The check puts a published figure or a range on each step:

| Step | Central | Range | Source |
|---|---:|---:|---|
| Rated server power per GPU | 1.6 kW | 1.3 to 1.8 | NVIDIA: [DGX H100](https://docs.nvidia.com/dgx/dgxh100-user-guide/introduction-to-dgxh100.html) 10.2 kW for 8 GPUs, [DGX B200](https://docs.nvidia.com/dgx/dgxb200-user-guide/introduction-to-dgxb200.html) 14.3 kW for 8, [DGX GB200](https://docs.nvidia.com/dgx/dgxgb200-user-guide/hardware.html) about 120 kW for 72 |
| Average draw while serving, share of rated | 0.6 | 0.4 to 0.85 | Judgement; Microsoft's [POLCA study](https://arxiv.org/pdf/2308.12908.pdf) found inference clusters use at most 80% of their provisioned power |
| Facility overhead (PUE) | 1.12 | 1.08 to 1.2 | [Google](https://www.datacenters.google/operating-sustainably) 1.09, [Meta](https://sustainability.atmeta.com/asset/2025-environmental-data-index) 1.08, [Microsoft](https://cdn-dynmedia-1.microsoft.com/is/content/microsoftcorp/microsoft/msc/documents/presentations/CSR/2026-Microsoft-Environmental-Sustainability-Report-PDF.pdf) 1.17 |
| What a provider pays per GPU-hour | $4 | $2 to $10 | [Silicon Data](https://www.silicondata.com/products/silicon-index?gpu=h100) index on 10 December 2026: H100 $3.19 from smaller clouds, $7.08 from the largest, B200 $7.68 |
| Gross margin | three cases | 50%, 70%, 85.5% | 50%: the back-of-envelope; 70%: OpenAI's compute margin as [reported by The Information](https://fortune.com/2025/12/21/openai-compute-margins-revenue-chatgpt-earnings-sam-altman/); 85.5%: Anthropic's [prospectus](https://www.sec.gov/Archives/edgar/data/2130357/000162828026074944/anthropicpbc-424b4.htm), nine months to September 2026 |

**How this was calculated.** Server power per GPU is NVIDIA's maximum system power divided by the number of GPUs. Rental prices are per GPU-hour; the largest buyers sign long contracts or use their own chips and pay less than on-demand prices, which reach $14 for a B200 on CoreWeave. Anthropic's margin is revenue of $33,242 million less a cost of revenue of $4,812 million, as a share of revenue. The prospectus describes that cost of revenue as substantially all compute for serving customers; training and free use are counted elsewhere. Inputs and quotes in `data/cost-inputs.csv` and `data/cost-sources.csv`.

At the central values a GPU-hour of serving uses about 1.1 kWh in the data centre, about 2.6% of a $4 GPU-hour at the US industrial average of 9.77 cents per kWh. The price of electricity cancels out of the estimate: it changes what the electricity costs, not how much is used. What decides the answer is the electricity per GPU-hour, the price of a GPU-hour and the margin.

### What it gives

| Gross margin | Wh per dollar of API revenue | 90% interval | Electricity as a share of revenue |
|---|---:|---:|---:|
| 85.5% (Anthropic, filed) | 37 | 13 to 99 | 0.4% |
| 70% (OpenAI, reported) | 77 | 28 to 202 | 0.8% |
| 50% (back-of-envelope) | 128 | 48 to 327 | 1.3% |

**How this was calculated.** Wh per dollar = 1,000 × kW per GPU × average draw share × PUE × (1 − margin) ÷ dollars per GPU-hour. Each input except the margin is drawn from a lognormal (or, for the draw share, logit-normal) distribution through the central value and range above, 200,000 draws, seed 20261211; the share of revenue is the median × 9.77 cents per kWh. From `expected/cost-check-wh-per-usd.csv`.

![Dot and range chart of electricity per dollar of API revenue: council 65 Wh (22 to 170) for all providers and 45 (15 to 110) for Anthropic; cost side 37 (13 to 99) at Anthropic's filed 85.5% margin, 77 (28 to 202) at OpenAI's reported 70%, 128 (48 to 327) at a 50% margin; the back-of-envelope 200 to 312](charts/8-cost-check.png)

**How this was calculated.** Council figures from `expected/council-adopted.csv`; cost-side figures from `expected/cost-check-wh-per-usd.csv`; the back-of-envelope range is 10 kW × (1 − 0.5) ÷ $25 and ÷ $16 an hour, from `expected/cost-check-envelope.csv`.

At the margins the two companies report, the cost side lands close to the council: 37 Wh per dollar against the council's 45 for Anthropic, and 77 at OpenAI's reported margin against the council's 65 for all providers. The cost side uses none of the council's figures, but the council also leaned on Anthropic's filed margin, so the two routes are not fully independent.

The back-of-envelope comes out three to four times higher than the 70% case, for three reasons. It counts the server at its full rated power, not 60% of it (a factor of 1.7). It prices a GPU-hour at $2 to $3, not $4 (1.3 to 2). And it assumes a 50% margin, where the reported and filed margins are 70% and 85.5% (1.7 and 3.4). Changing one input at a time from the central values (70% margin, 81 Wh per dollar; the 77 in the table is the median of the simulation), the price of a GPU-hour moves the answer between 32 and 161, the margin between 39 and 134, the draw share between 54 and 114, and server power and PUE much less (`expected/cost-check-drivers.csv`).

### What the electricity costs

At the council's 65 Wh per dollar, the electricity costs a data centre paying the US industrial average about 0.6 cents per dollar of API use. At home in Great Britain, the same 65 Wh would cost 1.7p at the [price cap](https://ofgem.gov.uk/your-energy-supply/your-energy-bill/energy-price-cap-unit-rates-and-standing-charges) of 26.32p per kWh (to 31 December 2026; 32.69p from 1 January 2027).

The largest buyers sign long-term power purchase agreements. Published prices for new wind and solar in North America were $64 to $68 per MWh in the third quarter of 2026 (the [LevelTen index](https://www.leveltenenergy.com/post/levelten-north-american-ppa-price-index-q3-2026), 25th percentile of offers), and analysts at Jefferies estimated $110 to $115 per MWh for Microsoft's nuclear deal with Constellation ([reported by Reuters](https://thestar.com.my/tech/tech-news/2024/09/24/microsoft-may-pay-constellation-premium-in-three-mile-island-power-agreement-jefferies-says); the price was not disclosed).

| Rate | Price per kWh | Cost of 100 kWh |
|---|---:|---:|
| UK household price cap, 1 October to 31 December 2026 | 26.32p | £26.32 |
| UK household price cap, 1 January to 31 March 2027 | 32.69p | £32.69 |
| US industrial average, July 2026 | 9.77 cents | $9.77 |
| Wind and solar agreements, North America, Q3 2026 | 6.4 to 6.8 cents | $6.42 to $6.83 |
| Microsoft and Constellation nuclear deal (analyst estimate) | 11 to 11.5 cents | $11 to $11.50 |

**How this was calculated.** Price per kWh from Ofgem's unit-rate table (Direct Debit, average for England, Scotland and Wales, no VAT on electricity until 30 June 2027), the US EIA Electric Power Monthly Table 5.3 (industrial sector), LevelTen's North American index ($64.23 solar, $68.27 wind per MWh) and the Jefferies estimate; 100 kWh × the price. Rates in `data/cost-rates.csv`.

## Supporting detail: the first estimate model by model

The first estimate scales with price, so models at the same price get the same estimate. Claude Fable 5.2 and GPT-6.2 Astra, both at $40 per million output tokens, come out at 4.0 kWh per million output tokens; Claude Haiku 5.5 and GPT-6 Luna, both at $0.50, at 0.050 kWh. The council's level is lower: for Claude Opus 5.5 it adopted 1.2 kWh, against 2.0 here.

![Dot and range chart of the first estimate's electricity per million output tokens for 13 models, from Claude Fable 5.2 and GPT-6.2 Astra at 4.0 kWh down to GPT-6 Luna and Claude Haiku 5.5 at 0.05 kWh, with the 2 December figure of 4.21 for Claude Opus 5.5 marked](charts/3-models.png)

**How this was calculated.** For each model: the first estimate's electricity per dollar × the model's own factor × its output price per million tokens, in kWh (`expected/model-estimates.csv`). Each model's factor is drawn separately, so models at the same price differ slightly by chance. The dot is the posterior median and the line the 90% interval. Prices are the [Anthropic](https://platform.claude.com/docs/en/about-claude/pricing), [Google](https://ai.google.dev/gemini-api/docs/pricing) and [OpenAI](https://platform.openai.com/docs/pricing) list prices on 10 December 2026; GPT-5.6 Sol is at its [July 2026 price](https://openai.com/index/gpt-5-6/), the month OpenAI measured.

## Updates

- 14 December 2026: A mug of tea is 26.5 Wh (0.106 kWh a litre × 250 ml), the value the AI electricity calculator uses; it was 26 Wh, the Association's rounded figure. Opus 5.5's million output tokens is now 45 mugs (was 46). The slice of toast is now sourced from an energy-monitor test (25 Wh). The units are no longer called "tea and toast" and "stream and scones". The calculator has moved to [energycalculator.semanticmachines.fyi](https://energycalculator.semanticmachines.fyi/).

- 11 December 2026: A cross-check from the cost side, from GPU-hours, server power and gross margins, and what the electricity costs at household, industrial and power-agreement prices.
- 11 December 2026: The headline figures are also given in mugs of tea and minutes of streaming video, on the figure cards and in the units table, and the units section adds a slice of toast for comparison.
- 10 December 2026: The council's adopted figures replace the first estimate's as the headline (65 Wh per dollar of API spend instead of 99.5; 1.2 kWh per million output tokens for Claude Opus 5.5 instead of 2.0). The page now tells how the estimate was reached, from the 2 December one-line estimate to the council; adds a fourth independent estimate (Gemini 4 Carbon), the split by token type and the 93-call session; and gives the figures in two everyday units. The per-query comparison and the sensitivity table of the first estimate were removed.

## How this was made

### Timeline

- 2 December 2026 (Wed). For a talk to engineers, Claude Opus 5.5's electricity was estimated from its API price with one value per link: 4.21 kWh per million output tokens.
- 9 December (Wed). OpenAI published its paper. A first version of this page compared the 2 December figure with OpenAI's per-query figures.
- 10 December (Thu), 16:03 UK time. The question reframed: estimate any model's electricity from its price, with prior and posterior and intervals.
- 10 December, 16:03 to 16:10. Calibration data and prices retrieved; priors and choices written into the analysis log before the first run.
- 10 December, 16:06 to 16:17. Claude Fable 5.2 and GPT-6.2 Astra built their independent models in parallel.
- 10 December, 16:10. First and only run of the first estimate's model; outputs written to the data package before the other two models were read (16:17).
- 10 December, 16:20 to about 16:50. Comparison, charts, page text, site checks and a cold read of the preview.
- 10 December, 19:31 to 19:46. Gemini 4 Carbon built a fourth independent model, without seeing the other three.
- 10 December, 19:47 to 20:01. Council round 1: Gemini 4 Carbon, GPT-6.2 Astra and Claude Fable 5.2 each read all four estimates and gave a position.
- 10 December, 20:04 to 20:19. Council round 2: each member read the other two round-1 answers and revised.
- 10 December, 20:25. Synthesis of the round-2 figures into adopted figures.
- 10 December, 22:47. The council's figures adopted for this page.
- 11 December, 15:50. Dominik asked for a cross-check from the cost side, with his back-of-envelope figures.
- 11 December, 15:52 to 15:57. Two subagents gathered prices, server power, PUE, GPU rental prices and margins, with quotes.
- 11 December, 15:57 to about 16:20. The cost-side model run, chart and section written.

### Data and method

Prices are the list prices on the Anthropic, Google and OpenAI price pages on 10 December 2026, with GPT-5.6 Sol at its July 2026 price from OpenAI's launch post. OpenAI's mean, median and 90th-percentile query come from Table 1 of its paper. The bases for the first estimate's ranges are in `data/priors.csv`. Its check also needed ranges for ChatGPT and Codex queries per day in July 2026 (median 5 billion, from OpenAI's [usage paper](https://cdn.openai.com/pdf/a253471f-8260-40c6-a2cc-aa93fe9f142e/economic-research-chatgpt-usage-paper.pdf) and its [March 2026 figures](https://openai.com/index/accelerating-the-next-phase-ai/) for weekly users), OpenAI's revenue that month (median $3.0bn, from the same post and [Bloomberg's report](https://news.bloombergtax.com/private-equity/openai-third-quarter-revenue-soars-nearly-50-to-10-billion) of about $10bn in the third quarter) and the API's share of it (median 20%; OpenAI publishes no figure). The everyday-unit sources were opened and checked on 10 December.

The first estimate is a seeded Monte Carlo simulation in Python with 400,000 draws (seed 20261210). Each draw takes one value for every assumption, predicts OpenAI's mean query, and is weighted by how close the prediction comes to 2.9 Wh (importance weighting). The weights are uneven, so the effective sample size, the number of equally weighted draws carrying the same information, is 53,578 of the 400,000. Its priors and other choices were fixed before the first run and written into the analysis log, with one exception: the prior on the ratio of ChatGPT and Codex electricity per dollar to the API's was set after a rough back-of-envelope calculation of the value the check would give. Nothing was changed after seeing the output, and the first estimate was not changed after reading the other modellers' results.

The judgement steps are the ranges set for each link in each modeller's estimate; the ratio of ChatGPT and Codex electricity per dollar to the API's; the factor for each model; counting the output price only per million output tokens; and the council's choices: the level for rented compute, a lower serving share for Anthropic than for OpenAI, the ratio of 2.2, the weights by token type, the make-up of a typical agent call, and the width of the adopted intervals.

Checks that ran: a data-hygiene check of the input tables, and the data repository's check, which rebuilds all fifteen output tables from the inputs, the council and cost-check tables included. The council's positions are transcribed from its answer files into `data/council-positions.csv`.

The query log in the data package (`queries.jsonl`) has 276 entries. The 77 from the cost check on 11 December (22 web searches, 55 page retrievals) carry no guessed values. The 199 before it: 50 web searches, 130 page retrievals and data requests, and 19 unclassified entries from Fable's log. They come from the 9 December run and its cold readers (83), the first estimate (21), Fable (19), Astra (51), Carbon (20) and the check of the everyday-unit sources (5). Three are marked as carrying a value not yet found in data: a lookup inside the prospectus in the 9 December run, which found nothing; Astra's search for DeepSeek's serving figures, which Astra used only for a comparison it gave no weight; and Carbon's search containing "$14.1 billion" for OpenAI's 2026 inference budget, which appears in a comment in Carbon's code and not in its priors. No figure on this page rests on any of them.

### The model council

The council had three members, each run on a different route: Gemini 4 Carbon in Antigravity, GPT-6.2 Astra in Codex and Claude Fable 5.2 in Claude Code. Claude Opus 5.5 wrote the final synthesis. All three members took part in both rounds. [How model councils work](/about/#model-councils) explains the method in general.

What it changed: the headline level fell by about a third, from 99.5 to 65 Wh per dollar of API spend, mainly because the labs rent most of their compute. It kept Anthropic's level below OpenAI's, added weights by token type, and gave figures for one agent call and for the 93-call session. What it did not settle: Anthropic's level (40 or 50 Wh per dollar) and the number of agent calls per hour (30, 50 or 120). The members ran no new models ("No new model run", in Fable's words); their figures are judgement over the four estimates.

The packets and answers are in the data repository:

- Packets: [round 1](https://github.com/techczech/research-snacks-data/blob/main/snacks/2026-12-09-openai-water-electricity/council/PACKET-round1.md), [round 2](https://github.com/techczech/research-snacks-data/blob/main/snacks/2026-12-09-openai-water-electricity/council/PACKET-round2.md).
- Round 1 answers: [Gemini 4 Carbon](https://github.com/techczech/research-snacks-data/blob/main/snacks/2026-12-09-openai-water-electricity/council/round1-carbon.md), [GPT-6.2 Astra](https://github.com/techczech/research-snacks-data/blob/main/snacks/2026-12-09-openai-water-electricity/council/round1-astra.md), [Claude Fable 5.2](https://github.com/techczech/research-snacks-data/blob/main/snacks/2026-12-09-openai-water-electricity/council/round1-fable.md).
- Round 2 answers: [Gemini 4 Carbon](https://github.com/techczech/research-snacks-data/blob/main/snacks/2026-12-09-openai-water-electricity/council/round2-carbon.md), [GPT-6.2 Astra](https://github.com/techczech/research-snacks-data/blob/main/snacks/2026-12-09-openai-water-electricity/council/round2-astra.md), [Claude Fable 5.2](https://github.com/techczech/research-snacks-data/blob/main/snacks/2026-12-09-openai-water-electricity/council/round2-fable.md).
- [Synthesis](https://github.com/techczech/research-snacks-data/blob/main/snacks/2026-12-09-openai-water-electricity/council/SYNTHESIS.md).

### Models, tools and tokens

Claude Code with Claude Opus 5.5 built the first estimate, the data package, the charts and the page. Claude Fable 5.2 and, in Codex, GPT-6.2 Astra each built an independent model; Gemini 4 Carbon built a fourth. The three then formed the model council, and Claude Opus 5.5 wrote the synthesis. Claude Opus 5.5 wrote the page text, and Claude Haiku 5.5 read the preview cold and said back what it claimed. Python ran the calculations and Vega-Lite drew the interactive charts.

The table covers every instance on 10 December: the first estimate with its writer and cold reader, Fable's and Astra's independent models, each council member's two rounds, the council packets and synthesis, and this revision with its source check, writer and cold reader, found by searching the transcripts for their output folders. Gemini 4 Carbon ran in Antigravity, which keeps no readable token record, so its model and its council rounds are not in the table. The 93-call session priced above is the first estimate's thread as recorded when the council met; its full record has 96 calls. The 9 December version's usage is not included.

<!-- Agent usage start -->
| Agent | Harness | Model | Calls | Input (uncached) | Cached read | Cache write | Reasoning | Output | Total |
|---|---|---|---:|---:|---:|---:|---:|---:|---:|
| First estimate: model, data package, charts, page build | Claude Code | claude-opus-5-5 | 96 | 194 | 21,736,242 | 301,725 | 29,910 | 96,249 | 22,134,410 |
| Independent model (Claude Fable 5.2) | Claude Code | claude-fable-5-2 | 21 | 42 | 3,378,916 | 234,190 | 17,320 | 48,796 | 3,661,944 |
| Independent model (GPT-6.2 Astra) | Codex | gpt-6.2-astra | 44 | 126,521 | 4,297,728 | 0 | 2,501 | 19,032 | 4,443,281 |
| Writer of the page text (first estimate) | Claude Code | claude-opus-5-5 | 13 | 26 | 1,234,565 | 158,383 | 14,088 | 33,652 | 1,426,626 |
| Cold reader of the preview (first estimate) | Claude Code | claude-haiku-5-5 | 2 | 4 | 3,970 | 25,778 | 2,563 | 4,053 | 33,805 |
| Council packets and synthesis (Claude Opus 5.5) | Claude Code | claude-opus-5-5 | 34 | 72 | 4,410,537 | 163,206 | 4,552 | 25,640 | 4,599,455 |
| Council round 1 (Claude Fable 5.2) | Claude Code | claude-fable-5-2 | 5 | 10 | 351,641 | 127,049 | 5,289 | 9,476 | 488,176 |
| Council round 1 (GPT-6.2 Astra) | Codex | gpt-6.2-astra | 6 | 65,004 | 260,352 | 0 | 245 | 2,538 | 327,894 |
| Council round 2 (Claude Fable 5.2) | Claude Code | claude-fable-5-2 | 6 | 12 | 455,146 | 67,963 | 5,898 | 11,103 | 534,224 |
| Council round 2 (GPT-6.2 Astra) | Codex | gpt-6.2-astra | 8 | 66,973 | 379,904 | 0 | 317 | 4,113 | 450,990 |
| Revision: council tables, charts, page build | Claude Code | claude-opus-5-5 | 57 | 114 | 10,830,225 | 223,999 | 14,580 | 56,840 | 11,111,178 |
| Revision: source check for everyday units | Claude Code | claude-haiku-5-5 | 2 | 4 | 6,843 | 55,391 | 2,790 | 5,628 | 67,866 |
| Revision: writer of the page text | Claude Code | claude-opus-5-5 | 11 | 22 | 627,296 | 97,159 | 7,520 | 26,030 | 750,507 |
| Revision: cold reader of the preview | Claude Code | claude-haiku-5-5 | 2 | 4 | 3,962 | 24,496 | 8,794 | 10,274 | 38,736 |
| **Subtotal claude-opus-5-5** |  | **claude-opus-5-5** | **211** | **428** | **38,838,865** | **944,472** | **70,650** | **238,411** | **40,022,176** |
| **Subtotal claude-fable-5-2** |  | **claude-fable-5-2** | **32** | **64** | **4,185,703** | **429,202** | **28,507** | **69,375** | **4,684,344** |
| **Subtotal gpt-6.2-astra** |  | **gpt-6.2-astra** | **58** | **258,498** | **4,937,984** | **0** | **3,063** | **25,683** | **5,222,165** |
| **Subtotal claude-haiku-5-5** |  | **claude-haiku-5-5** | **6** | **12** | **14,775** | **105,665** | **14,147** | **19,955** | **140,407** |
| **Total** |  |  | **307** | **259,002** | **47,977,327** | **1,479,339** | **116,367** | **353,424** | **50,069,092** |
<!-- Agent usage end -->

**How this was calculated.** Each row sums the token counts that the model's session file records for that instance (calls, uncached input, cached read, cache write, reasoning, output; total = input + cached read + cache write + output, with reasoning counted inside output). The script is `scripts/agent-usage.py` in the site repository; its raw output is `usage.json` in the data package. Sessions with no readable record are left out of the table, not estimated.
