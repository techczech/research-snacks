---
id: 2026-12-09-openai-water-electricity
title: How much electricity does an AI model use? An estimate from its price
date: 2026-12-09
shortlink: rs-aq53
author: Dominik Lukeš
time_taken: "About 50 minutes of agent time on 10 December (16:03 to about 16:50 UK time), with two independent models built in parallel in about 11 minutes; the first version on 9 December took about an hour more"
human_time: "Estimated at 5 minutes of Dominik's time: the reframing and a request for independent models (not measured)"
tools: [Claude Code (Claude Opus 5.5; model, page build), Claude Fable 5.2 (independent model), Codex (GPT-6.2 Astra; independent model), Claude Opus 5.5 (writer), Claude Haiku 5.5 (cold reader), Python, Vega-Lite]
data_sources: [OpenAI Inference Water and Energy Use (2026), API price pages of Anthropic, Google and OpenAI (10 December 2026), US EIA Electric Power Monthly Tables 5.3 and 5.6.A, NVIDIA DGX B200 user guide, Lenovo Press LP2368, Anthropic PBC final prospectus (424B4), OpenAI usage paper (Chatterji et al. 2025), OpenAI revenue and user announcements (2026)]
aim: "Estimate how much electricity any AI model uses from its API price. The price is split into the provider's serving cost, the electricity share of that cost and the price of electricity, each with a range. OpenAI's measured electricity for ChatGPT and Codex then checks the result, and the estimate is applied to 13 models from Anthropic, Google and OpenAI. Two other modellers built their own versions of the same estimate, and their results are shown beside this one."
prompted_by: {title: "OpenAI, Inference Water and Energy Use (9 December 2026)", url: "https://cdn.openai.com/pdf/inference-energy-and-water-use.pdf", background: "On 9 December 2026 OpenAI published a technical paper, Inference Water and Energy Use, with the electricity used by ChatGPT and Codex queries in July 2026: 0.33 watt-hours for the median query and 2.9 for the mean. It gives no figures for any single model, and none for API traffic. On 2 December, for a talk to engineers, we had estimated a model's electricity by working backwards from its API price. OpenAI's mean gives a measured figure to check that kind of estimate against, and so to estimate, with an interval, the electricity of any model that has a published price."}
finding: "Yes. From its price, Claude Opus 5.5 uses an estimated 2.0 kWh per million output tokens (90% interval 0.68 to 5.8). Any model's API use comes to about 0.10 kWh of electricity per dollar spent (0.04 to 0.23). OpenAI's measured figures narrow that interval from 13-fold to 5.5-fold without moving its centre."
summary: "A model's electricity can be estimated from its API price: the share of the price that pays for serving, times the share of serving cost that is electricity, divided by the price of electricity. Checked against OpenAI's measured figures for ChatGPT and Codex, this gives about 0.10 kWh per dollar of API spend (90% interval 0.04 to 0.23) and 2.0 kWh per million output tokens for Claude Opus 5.5 (0.68 to 5.8). Our 2 December figure of 4.21 is high but inside the interval."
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
    authors: [Sarah Friar]
    title: A business that scales with the value of intelligence
    date: 2026-01-18
    url: https://openai.com/index/a-business-that-scales-with-the-value-of-intelligence/
  - type: webpage
    authors: [Bloomberg]
    corporate: true
    title: OpenAI third-quarter revenue soars nearly 50% to $10 billion
    url: https://news.bloombergtax.com/private-equity/openai-third-quarter-revenue-soars-nearly-50-to-10-billion
  - type: report
    authors: [Elsworth et al.]
    title: Measuring the environmental impact of delivering AI at Google Scale
    year: 2025
    url: https://arxiv.org/abs/2508.15734
---

## The question

### What is estimated

Can the electricity used by any provider's AI model be estimated from its API price? The API price is what developers pay to use a model directly, quoted per million tokens. A token is a fragment of a word: the unit models read and write, and the unit they are charged by. Output tokens are the ones a model generates, reasoning included, and they cost more than input tokens.

On 2 December we estimated Claude Opus 5.5's electricity this way, from its [price](https://platform.claude.com/docs/en/about-claude/pricing) of $20 per million output tokens: 4.21 kWh (kilowatt-hours) per million output tokens. This page turns that single calculation into an estimate with a range for 13 models, and checks it against the electricity OpenAI measured for ChatGPT and Codex.

### From price to electricity

The estimate rests on one chain. Part of every dollar a provider earns pays for serving the model; the rest is gross margin, the share of revenue left after the cost of serving customers. Part of the serving cost is electricity. Dividing the money spent on electricity by the price of electricity gives the electricity itself:

> electricity per dollar of API spend (kWh per $) = (1 − gross margin) × electricity share of serving cost ÷ price of electricity

A model's electricity is then that figure times its price. For a million output tokens, the price used is the output price only, as in the 2 December estimate. For a whole query, it is the bill for a reference query of 1,000 input and 500 output tokens at list prices, with no caching.

The 2 December estimate used one value for each link: $20 × (1 − 0.80) × 0.10 ÷ $0.095 = 4.21 kWh per million output tokens, or 0.21 kWh per dollar. Here each link gets a range instead, and OpenAI's figures check the result.

## The answer

### In short

Claude Opus 5.5 uses an estimated 2.0 kWh per million output tokens, with a 90% interval of 0.68 to 5.8 kWh. A 90% interval is the range the estimate gives a 90% chance of holding the true value: 5% below it, 5% above. For any model, API use comes to about 0.10 kWh per dollar (0.04 to 0.23). A query of 1,000 input and 500 output tokens to a model priced like Claude Sonnet 5.5 or GPT-6.2 Sol uses about 0.7 Wh (watt-hours; a kilowatt-hour is 1,000 of them).

The 2 December figure of 4.21 kWh for Claude Opus 5.5 is high, but inside the interval. The main reason it is high is its 10% electricity share of serving cost, against 4% to 6% in a model of one GPU server (below).

![Infographic: Claude Opus 5.5 uses an estimated 2.0 kWh per million output tokens (90% interval 0.68 to 5.8); any model about 0.10 kWh per dollar of API spend (0.04 to 0.23); OpenAI's figures narrow the 90% interval from 13-fold to 5.5-fold](charts/1-headline.png)

**How this was calculated.** The model draws 400,000 sets of values for every assumption on this page and weights each set by how well it reproduces OpenAI's measured mean query (below). The Opus figure is the weighted median, 5th and 95th percentile of electricity per dollar × a model's own factor × $20. The per-dollar figure is the same for electricity per dollar alone. The interval width is the 95th percentile divided by the 5th, before weighting (13.3) and after (5.46).

### What OpenAI's figures add

OpenAI's figures narrow the estimate without moving its centre. Before checking against them, electricity per dollar of API spend has a median of 0.104 kWh and a 90% interval from 0.027 to 0.358, 13-fold from bottom to top. After, the median is 0.0995 and the interval runs from 0.0425 to 0.232, 5.5-fold. In what follows, "prior" means the estimate before checking against OpenAI's figures, and "posterior" the estimate after.

What OpenAI's figures pin down is the product of the three links, electricity per dollar, and not each link separately. A higher margin with a higher electricity share predicts the same electricity per dollar as a lower margin with a lower share, and OpenAI's figures cannot tell the two apart. The ranges on the margin, the electricity share and the price of electricity therefore barely change, while the range on their product narrows.

## Estimates by model

### Per million output tokens

The estimate scales with price, so models at the same price get the same estimate. Claude Fable 5.2 and GPT-6.2 Astra, both at $40 per million output tokens, come out at 4.0 kWh per million output tokens. Claude Haiku 5.5 and GPT-6 Luna, both at $0.50, come out at 0.050 kWh. The 2 December figure for Claude Opus 5.5 is marked on the chart.

![Dot and range chart of estimated electricity per million output tokens for 13 models, from Claude Fable 5.2 and GPT-6.2 Astra at 4.0 kWh down to GPT-6 Luna and Claude Haiku 5.5 at 0.05 kWh, with the 2 December figure of 4.21 for Claude Opus 5.5 marked](charts/3-models.png)

**How this was calculated.** For each model: electricity per dollar × the model's own factor × its output price per million tokens, in kWh. Each model's factor is drawn separately, so models at the same price differ slightly by chance. The dot is the posterior median and the line the 90% interval. Prices are the providers' list prices on 10 December 2026; GPT-5.6 Sol is at its [July 2026 price](https://openai.com/index/gpt-5-6/), the month OpenAI measured.

The table gives both measures for every model: electricity per million output tokens, and per reference query of 1,000 input and 500 output tokens. Prices are from the [Anthropic](https://platform.claude.com/docs/en/about-claude/pricing), [Google](https://ai.google.dev/gemini-api/docs/pricing) and [OpenAI](https://platform.openai.com/docs/pricing) price pages.

| Model | Price per million tokens, input / output | kWh per million output tokens, median (90% interval) | Wh per reference query, median (90% interval) |
|---|---:|---:|---:|
| Claude Fable 5.2 | $8 / $40 | 4.0 (1.37–11.7) | 2.8 (0.96–8.2) |
| GPT-6.2 Astra | $8 / $40 | 3.97 (1.35–11.6) | 2.78 (0.95–8.1) |
| GPT-5.6 Sol, July 2026 | $5 / $30 | 2.98 (1.02–8.64) | 1.98 (0.68–5.76) |
| Gemini 4 Carbon | $4 / $20 | 2.0 (0.68–5.82) | 1.40 (0.47–4.08) |
| Claude Opus 5.5 | $4 / $20 | 1.99 (0.68–5.81) | 1.39 (0.48–4.06) |
| Gemini 4 Neon | $3 / $15 | 1.5 (0.51–4.39) | 1.05 (0.36–3.07) |
| GPT-6.2 Sol | $2 / $10 | 1.0 (0.34–2.89) | 0.70 (0.24–2.02) |
| Claude Sonnet 5.5 | $2 / $10 | 0.99 (0.34–2.92) | 0.70 (0.24–2.04) |
| Gemini 4 Hydrogen | $1.50 / $7.50 | 0.745 (0.255–2.2) | 0.52 (0.18–1.54) |
| GPT-6.1 Terra | $1 / $5 | 0.50 (0.17–1.46) | 0.35 (0.12–1.02) |
| Gemini 3.8 Flash, price until 31 December 2026 | $0.75 / $3.75 | 0.373 (0.128–1.09) | 0.26 (0.09–0.76) |
| GPT-6 Luna | $0.10 / $0.50 | 0.050 (0.017–0.147) | 0.035 (0.012–0.10) |
| Claude Haiku 5.5 | $0.10 / $0.50 | 0.050 (0.017–0.145) | 0.035 (0.012–0.10) |

**How this was calculated.** Posterior median and 90% interval for each model, from the same draws as the chart above. The kWh column uses the output price only. The Wh column multiplies electricity per dollar and the model's factor by the bill for 1,000 uncached input and 500 output tokens at list prices, (1,000 × input price + 500 × output price) ÷ 1,000,000 dollars, and converts kWh to Wh.

### Per query

For a single query, the estimates sit on both sides of the two published medians. OpenAI's median ChatGPT or Codex query used 0.33 Wh in July 2026. Google's median Gemini Apps text prompt used 0.24 Wh ([Elsworth et al. 2025](https://arxiv.org/abs/2508.15734)). Those are the middle queries of each product's real traffic, while the estimates here are for one fixed query of 1,000 input and 500 output tokens. Mid-priced models such as GPT-6.2 Sol and Claude Sonnet 5.5 come out at 0.70 Wh for that query. The cheapest, Claude Haiku 5.5 and GPT-6 Luna at $0.50 per million output tokens, come out at 0.035 Wh, hundredths of a watt-hour.

![Dot and range chart of estimated electricity for one query of 1,000 input and 500 output tokens for 13 models, from 2.8 Wh for Claude Fable 5.2 and GPT-6.2 Astra to 0.035 Wh for GPT-6 Luna and Claude Haiku 5.5, with lines at OpenAI's median of 0.33 Wh and Google's of 0.24 Wh](charts/4-reference-query.png)

**How this was calculated.** The Wh column of the table above: posterior median and 90% interval for a query of 1,000 uncached input and 500 output tokens at each model's list price. The two dashed lines are published medians per query, OpenAI's from Table 1 of its paper and Google's from Elsworth et al. (2025).

## How the estimate is built

### Before checking: three links with ranges

Each link in the chain gets a median and a 90% range, set from published figures. Multiplying them out over many random draws gives the prior for electricity per dollar: a median of 0.104 kWh, with 90% of draws between 0.027 and 0.358.

| Link | Median | 90% range | Basis |
|---|---:|---:|---|
| Gross margin | 80% | 56% to 93% | Anthropic's [final prospectus](https://www.sec.gov/Archives/edgar/data/2130357/000162828026074944/anthropicpbc-424b4.htm) (19 November 2026) gives revenue of $33.242bn and cost of revenue of $4.812bn for the nine months to September 2026, a gross margin of 85.52% (pp. F-8, F-41); for the 2025 financial year, 39.52%. The range is centred a little below the filed company figure, with a long lower tail. |
| Electricity share of serving cost | 4.5% | 2% to 10% | A model of one owned server with eight NVIDIA B200 GPUs ([Lenovo's price](https://lenovopress.lenovo.com/lp2368-on-premise-vs-cloud-generative-ai-total-cost-of-ownership-2026-edition) $550,475.10; [NVIDIA's](https://docs.nvidia.com/dgx/dgxb200-user-guide/introduction-to-dgxb200.html#power-specifications) maximum power 14.3 kW) puts electricity at 3.94%, 4.21% and 6.46% of the hourly cost in three scenarios. Renting from a cloud and other items in the cost of revenue lower it. The 2 December estimate used 10%. |
| Price of electricity | $0.085 per kWh | $0.055 to $0.13 | US industrial averages from the Energy Information Administration: 9.77 cents for the US in July 2026 ([Table 5.3](https://www.eia.gov/electricity/monthly/epm_table_grapher.php?t=epmt_5_03)); 6.81 cents in Tennessee and 24.17 cents in California in September 2026 ([Table 5.6.A](https://www.eia.gov/electricity/monthly/epm_table_grapher.php?t=epmt_5_06_a)). |

**How this was calculated.** The medians, ranges and bases are from `data/priors.csv` in the data package. The margin is drawn from a logit-normal distribution and the other two from lognormal distributions, each set so that its median and 5th and 95th percentiles match the table. The three server scenarios are in `expected/electricity-share-basis.csv`.

### After checking: OpenAI's measured mean

The check works by turning OpenAI's figures into electricity per dollar for ChatGPT and Codex. OpenAI's [paper](https://cdn.openai.com/pdf/inference-energy-and-water-use.pdf) and [post](https://openai.com/index/how-much-water-and-electricity-does-ai-use/) give a mean of 2.9 Wh per ChatGPT or Codex query in July 2026 (the median was 0.33 and the 90th percentile 2.7). This is facility electricity: the servers plus cooling and idle equipment. API traffic is left out; the paper puts it at under 10% of tokens. The mean is the figure that adds up to a total: mean × number of queries = all the electricity ChatGPT and Codex used. Dividing that total by their revenue gives their electricity per dollar.

Four more numbers are needed to get there, and each gets a range:

| Quantity | Median | 90% range | Basis |
|---|---:|---:|---|
| ChatGPT and Codex queries per day, July 2026 | 5 billion | 3 to 8.5 billion | OpenAI's usage paper ([Chatterji et al. 2025](https://cdn.openai.com/pdf/a253471f-8260-40c6-a2cc-aa93fe9f142e/economic-research-chatgpt-usage-paper.pdf)): 18 billion messages a week from 700 million weekly users in July 2025, after more than fivefold growth in a year. OpenAI on [31 March 2026](https://openai.com/index/accelerating-the-next-phase-ai/): more than 900 million weekly users and 50 million subscribers. |
| OpenAI revenue, July 2026 | $3.0bn | $2.5bn to $3.6bn | OpenAI on [31 March 2026](https://openai.com/index/accelerating-the-next-phase-ai/): "$2B in revenue per month". Third quarter of 2026 about $10bn ([Bloomberg](https://news.bloombergtax.com/private-equity/openai-third-quarter-revenue-soars-nearly-50-to-10-billion) and the Wall Street Journal, from investor documents). |
| API share of OpenAI revenue | 20% | 10% to 35% | OpenAI publishes no figure. |
| ChatGPT and Codex electricity per dollar ÷ API electricity per dollar | 2 | 1 to 4 | Free users use electricity but pay nothing, and subscriptions are flat-rate, so a ChatGPT dollar carries more electricity than an API dollar. |

**How this was calculated.** Medians, ranges and bases from `data/priors.csv`. Each is drawn from a lognormal distribution (the API share from a logit-normal one) matching the median and 90% range.

Each draw of the three links, together with these four numbers, predicts what OpenAI's mean query should have used. Draws that predict close to 2.9 Wh count for more, and draws that predict far from it count for less. OpenAI's 2.9 Wh is allowed an error of about 18% either way. The weighted draws are the posterior.

![Histogram of electricity per US dollar of API spend on a log scale: the grey prior spreads from about 0.01 to 1 kWh, the blue posterior is narrower around the same centre of 0.10 kWh, and an orange line marks the 2 December assumption of 0.21](charts/2-prior-posterior.png)

**How this was calculated.** Each of the 400,000 draws gives one value of electricity per dollar of API spend. The values are grouped into bins on a log scale; the grey area is the share of all draws in each bin, the blue area the share after weighting by fit to OpenAI's mean. The orange line is the 2 December chain, (1 − 0.80) × 0.10 ÷ $0.095 = 0.21 kWh per dollar.

The individual links barely move:

| Quantity | Prior median | Posterior median |
|---|---:|---:|
| Gross margin | 80% | 80.3% |
| Electricity share of serving cost | 4.5% | 4.41% |
| ChatGPT and Codex queries per day | 5.0 billion | 5.05 billion |
| ChatGPT and Codex ÷ API electricity per dollar | 2 | 1.97 |
| Electricity per dollar of API spend, 90% interval | 0.027–0.358 kWh | 0.0425–0.232 kWh |

**How this was calculated.** Medians and 5th and 95th percentiles of each quantity over all draws (prior) and over the weighted draws (posterior), from `expected/energy-per-dollar.csv`.

For ChatGPT and Codex, the posterior is 0.193 kWh per dollar (0.11 to 0.339). That stays well below a ceiling from OpenAI's own figures. Its chief financial officer, Sarah Friar, [gave](https://openai.com/index/a-business-that-scales-with-the-value-of-intelligence/) about 1.9 GW of computing capacity and more than $20bn of annualised revenue for 2025. Running 1.9 GW all year on $20bn would be 0.832 kWh per dollar for everything, training included. The posterior's 95th percentile for ChatGPT and Codex is 0.41 of that.

### From one company to every model

OpenAI's figures describe one company's products, and the estimate has to carry over to Anthropic's and Google's models and to OpenAI's own API. Providers and price tiers differ in hardware, efficiency and margin. Each model therefore gets its own factor on top of the general electricity per dollar, with a 90% range from about half to about twice the general figure (a factor of 1.93 either way). OpenAI's own products get such a factor too in the check above. This factor makes each model's interval wider than the interval for electricity per dollar.

## Three models, built separately

### The other two modellers

Two other modellers built their own estimates of the same question at the same time, without seeing this one or each other: Claude Fable 5.2 (Anthropic) and GPT-6.2 Astra (OpenAI). Each chose its own priors, data and way of checking against OpenAI's figures. Their code, results, methods and logs are in the data package under `independent-models/`. The spread between the three is part of the uncertainty, so the chart shows them side by side and they are not averaged.

![Dot and range chart comparing three modellers' estimates of electricity per million output tokens for seven models; for Claude Opus 5.5 this page gives 1.99 kWh (0.68 to 5.81), Claude Fable 5.2 gives 0.637 (0.151 to 2.73) and GPT-6.2 Astra gives 2.21 (0.252 to 19.2)](charts/5-three-models.png)

**How this was calculated.** For the seven models all three modellers priced: this page's posterior median and 90% interval, and each other modeller's posterior median and 90% interval from its own results file, converted from Wh to kWh. All three count the output price only. The comparison is built by `code/compare.py` into `expected/three-models.csv`.

| Modeller | Claude Opus 5.5, kWh per million output tokens, median (90%) | Electricity per dollar of API spend, Wh, median (90%) |
|---|---:|---|
| This page (Claude Opus 5.5) | 1.99 (0.68–5.81) | 99.5 (42–232), any model |
| Claude Fable 5.2 | 0.637 (0.151–2.73) | 51 (24–113) for OpenAI's API; 31 (11–91) for Anthropic's |
| GPT-6.2 Astra | 2.21 (0.252–19.2) | 110 (31–382) across providers; 136 (36–525) for OpenAI |

**How this was calculated.** The Opus column is from `expected/three-models.csv`. The per-dollar column is each modeller's own posterior for the quantity it estimated, in Wh per dollar (this page's 0.0995 kWh is 99.5 Wh); the modellers grouped providers differently, so each row gives the groups that modeller reported.

### Where they agree

All three put the median for Claude Opus 5.5 between 0.64 and 2.2 kWh per million output tokens. All three put the 2 December figure of 4.21 on the high side. All three make electricity scale with price. And in all three, OpenAI's figures narrow the per-dollar interval: from 13-fold to 5.5-fold here, from about 20-fold to under 5-fold for OpenAI in Fable's model, and from 21-fold to 12-fold in Astra's.

### Why Fable's estimate is lower

Fable's estimates are about 3 times lower than this page's for Anthropic's models, and 1.5 to 2.2 times lower for OpenAI's. Two links account for the gap.

1. **Electricity per dollar of serving cost.** Fable estimates this link on its own, from GPU rental prices and power draw and from a reported projection of OpenAI's inference spending, $1.3bn a month in July ([Fable's method](https://github.com/techczech/research-snacks-data/blob/main/snacks/2026-12-09-openai-water-electricity/independent-models/fable/method.md)). It arrives at about 290 Wh per dollar of computing. This page's prior, electricity share ÷ price of electricity, centres on about 515 Wh per dollar of serving cost. That is a factor of about 1.8.
2. **Anthropic's own margin.** Fable gives each provider its own share of revenue spent on serving: 0.12 for Anthropic, straight from the filing (an 88% margin), and 0.20 for OpenAI's API. This page uses one margin for every provider, centred on 80%, so a share of 0.20. That is a factor of about 1.65.

Together, 1.8 × 1.65 ≈ 3, the gap for Anthropic's models. Fable also handles the step from ChatGPT dollars to API dollars through token shares: the API is under 10% of tokens but about a fifth of revenue. This page uses the ratio of 2 for the same step.

### Why Astra's interval is wider

Astra's centre matches this page: 110 Wh per dollar against 99.5. Its intervals are wider because it allows more room in two places. It lets the step from ChatGPT dollars to API dollars be off by a factor of 6 either way, where this page allows 1 to 4. And it gives each provider a factor of 3 and each model a factor of 4 on top, where this page has a factor of 1.93 for the two combined. Its 90% interval for Claude Opus 5.5 runs from 0.25 to 19 kWh per million output tokens.

Astra also tried a different link between price and electricity. If electricity scales with the square root of price, the ratio between Claude Opus 5.5 and Claude Haiku 5.5 drops from 40 to about 6.

The choice between the three modellers' approaches is itself a source of uncertainty of about a factor of 3 at the median, more than OpenAI's figures remove.

## Supporting detail: which assumptions matter most

Changing one assumption at a time and rerunning the estimate shows which ones move it. The ratio of ChatGPT and Codex electricity per dollar to the API's, and the number of queries per day, move the Claude Opus 5.5 median most, between 1.59 and 2.97 kWh. The spread between models changes the width of the interval and leaves the centre in place. Making OpenAI's measurement error 2.5 times larger changes almost nothing.

| Assumption changed | Claude Opus 5.5, kWh per million output tokens, median (90%) |
|---|---:|
| None (as fixed) | 1.99 (0.68–5.81) |
| ChatGPT ÷ API electricity per dollar centred on 1 | 2.97 (1.0–8.6) |
| ChatGPT ÷ API electricity per dollar centred on 3 | 1.59 (0.54–4.71) |
| Between-model spread narrower (log standard deviation 0.25, from 0.4) | 1.97 (0.81–4.9) |
| Between-model spread wider (log standard deviation 0.6, from 0.4) | 2.03 (0.52–7.8) |
| Queries per day centred on 3.6 billion | 1.65 (0.56–4.85) |
| Queries per day centred on 7 billion | 2.41 (0.83–7.0) |
| Measurement error on OpenAI's mean 2.5 times larger | 2.0 (0.67–5.95) |

**How this was calculated.** Each row reruns the whole estimate with one setting changed and all others as fixed, and reports the posterior median and 90% interval for Claude Opus 5.5 at $20 per million output tokens (`expected/multiverse.csv`). The alternatives were chosen before the first run.

## How this was made

### Timeline

- 2 December 2026 (Wed). For a talk to engineers, Claude Opus 5.5's electricity was estimated from its API price with one value per link: 4.21 kWh per million output tokens.
- 9 December (Wed). OpenAI published its paper. A first version of this page compared the 2 December figure with OpenAI's per-query figures.
- 10 December (Thu), 16:03 UK time. Dominik reframed the question: estimate any model's electricity from its price, with prior and posterior and intervals.
- 10 December, 16:03 to 16:10. Calibration data and prices retrieved; priors and choices written into the analysis log before the first run.
- 10 December, 16:06 to 16:17. Claude Fable 5.2 and GPT-6.2 Astra built their independent models in parallel.
- 10 December, 16:10. First and only run of this page's model; outputs written to the data package before the other two models were read (16:17).
- 10 December, 16:20 to about 16:50. Comparison, charts, page text, site checks and a cold read of the preview.

### Data and method

Prices are the list prices on the Anthropic, Google and OpenAI price pages on 10 December 2026, with GPT-5.6 Sol at its July 2026 price from OpenAI's launch post. OpenAI's mean, median and 90th-percentile query come from Table 1 of its paper. The bases for every range are in the tables above and in `data/priors.csv`.

The estimate is a seeded Monte Carlo simulation in Python with 400,000 draws (seed 20261210). Each draw takes one value for every assumption, predicts OpenAI's mean query, and is weighted by how close the prediction comes to 2.9 Wh (importance weighting). The weights are uneven, so the effective sample size, the number of equally weighted draws carrying the same information, is 53,578 of the 400,000.

The judgement steps are the ranges set for each link and for the four numbers in the check, the ratio of ChatGPT and Codex electricity per dollar to the API's, the factor for each model, the reference query of 1,000 input and 500 output tokens, and counting the output price only per million output tokens. The priors and all other choices were fixed before the first run and written into the analysis log in the data package, with one exception. The prior on the ratio of ChatGPT and Codex electricity per dollar to the API's was set after a rough back-of-envelope calculation of the value the check would give, so it was not set blind to the data; the supporting-detail table shows its effect. Nothing was changed after seeing the output. The other two modellers' results were read only after this estimate had been written to the data package, and this estimate was not changed after reading them.

Checks that ran: a data-hygiene check of the input tables, and the data repository's check, which rebuilds all seven output tables from the inputs. The two independent models were built by Claude Fable 5.2 and by GPT-6.2 Astra in Codex.

The query log in the data package (`queries.jsonl`) has 174 entries: 44 web searches and 130 page retrievals and data requests, from the 9 December run (83), this page's model (21), Fable's (19) and Astra's (51). Two are marked as carrying a value not yet found in data: a lookup inside the prospectus in the 9 December run, which found nothing, and Astra's search for DeepSeek's serving figures using a remembered year and chip name, which Astra used only for a comparison it gave no weight. No figure on this page rests on either.

### Models, tools and tokens

Claude Code with Claude Opus 5.5 built the estimate, the data package, the charts and the page. Claude Fable 5.2 and, in Codex, GPT-6.2 Astra each built an independent model. Claude Opus 5.5 wrote the page text, and Claude Haiku 5.5 read the preview cold and said back what it claimed. Python ran the calculations and Vega-Lite drew the interactive charts.

The table covers this page's main thread with its subagents (the writer and the cold reader), and the Fable and Astra sessions, found by searching the 10 December transcripts for their output folders. The 9 December version's usage is not included.

<!-- Agent usage start -->
| Agent | Harness | Model | Calls | Input (uncached) | Cached read | Cache write | Reasoning | Output | Total |
|---|---|---|---:|---:|---:|---:|---:|---:|---:|
| Main thread: model, data package, charts, page build | Claude Code | claude-opus-5-5 | 93 | 188 | 20,738,171 | 298,041 | 29,692 | 92,102 | 21,128,502 |
| Writer of the page text | Claude Code | claude-opus-5-5 | 13 | 26 | 1,234,565 | 158,383 | 14,088 | 33,652 | 1,426,626 |
| Cold reader of the preview | Claude Code | claude-haiku-5-5 | 2 | 4 | 3,970 | 25,778 | 2,563 | 4,053 | 33,805 |
| Energy from API prices ▸ Research: Fable independent model | Claude Code | claude-fable-5-2 | 21 | 42 | 3,378,916 | 234,190 | 17,320 | 48,796 | 3,661,944 |
| Independent model (GPT-6.2 Astra) | Codex | gpt-6.2-astra | 44 | 126,521 | 4,297,728 | 0 | 2,501 | 19,032 | 4,443,281 |
| **Subtotal claude-opus-5-5** |  | **claude-opus-5-5** | **106** | **214** | **21,972,736** | **456,424** | **43,780** | **125,754** | **22,555,128** |
| **Total** |  |  | **173** | **126,781** | **29,653,350** | **716,392** | **66,164** | **197,635** | **30,694,158** |
<!-- Agent usage end -->

**How this was calculated.** Each row sums the token counts that the model's session file records for that instance (calls, uncached input, cached read, cache write, reasoning, output; total = input + cached read + cache write + output, with reasoning counted inside output). The script is `scripts/agent-usage.py` in the site repository; its raw output is `usage.json` in the data package. Sessions with no readable record are left out of the table, not estimated.
