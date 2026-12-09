---
id: 2026-12-09-openai-water-electricity
title: How far off was an estimate of AI electricity from API prices?
date: 2026-12-09
shortlink: rs-aq53
author: Dominik Lukeš
claim: '"Median: 0.33 watt-hours, about as much as a TV uses in 15 seconds. Average: 2.9 watt-hours, a little over two minutes of TV." The two differ "because a small share of long, demanding jobs … use a lot more power than the typical query."'
claim_source: https://openai.com/index/how-much-water-and-electricity-does-ai-use/
verdict: "At an assumed 500-token answer, the 2 December estimate gives 2.11 watt-hours per query, 6.4 times OpenAI's median query and 0.73 times its average, but OpenAI's paper has no per-model or per-token figures, so no matched comparison is possible. Priced at the US industrial electricity rate, a median query's electricity is 0.18% to 4.61% of a list-price bill at OpenAI's July prices. The paper discloses no hardware costs, throughput or revenue per model, and the one filed margin, Anthropic's 85.5% for the whole company, cannot be split by model, so margins cannot be recovered from it."
time_taken: "TBC"
human_time: "TBC"
tools: [Claude Code (Claude Sonnet 5.5), Codex (GPT-6.2 Sol), Python, Vega-Lite]
data_sources: [OpenAI Inference Water and Energy Use (2026), OpenAI GPT-5.6 launch and July price update, US EIA Electric Power Monthly Tables 5.3 and 5.6.A, NVIDIA DGX B200 user guide, Lenovo Press LP2368, Anthropic PBC final prospectus (424B4)]
summary: "OpenAI's paper puts the median ChatGPT or Codex query in July 2026 at 0.33 Wh of electricity and the mean at 2.9 Wh, above its own 90th percentile of 2.7 Wh. An estimate made on 2 December from Claude Opus 5.5's API price gives 4.21 kWh per million answer tokens, or 2.11 Wh at an assumed 500-token answer: 6.4 times the median and 0.73 times the mean. The estimate equals the median at 78 answer tokens and the mean at 689, and the paper has no per-model or per-token data to say which length is right. At the US industrial rate the median query's electricity is 0.18% to 4.61% of a list-price bill at OpenAI's July GPT-5.6 prices, and a model of a GPU server puts hardware at about 10 to 13 times the electricity. The only filed margin, Anthropic's 85.5% for the first nine months of 2026, covers the whole company and cannot be split by model."
references:
  - type: report
    authors: [Chun, Donnelly, Mohammad, Gaubert]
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
    authors: [OpenAI]
    corporate: true
    title: GPT-5.6 launch
    date: 2026-07-09
    url: https://openai.com/index/gpt-5-6/
  - type: webpage
    authors: [OpenAI]
    corporate: true
    title: GPT-5.6 pricing update
    date: 2026-07-30
    url: https://openai.com/index/advancing-the-price-performance-frontier-with-gpt-5-6/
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
  - type: webpage
    authors: [NVIDIA]
    corporate: true
    title: DGX B200 user guide, power specifications
    url: https://docs.nvidia.com/dgx/dgxb200-user-guide/introduction-to-dgxb200.html#power-specifications
  - type: webpage
    authors: [Lenovo Press]
    corporate: true
    title: "LP2368, On-Premise vs Cloud: Generative AI Total Cost of Ownership, 2026 edition"
    year: 2026
    url: https://lenovopress.lenovo.com/lp2368-on-premise-vs-cloud-generative-ai-total-cost-of-ownership-2026-edition
  - type: report
    authors: [Anthropic PBC]
    corporate: true
    title: Final prospectus (Form 424B4)
    date: 2026-11-19
    url: https://www.sec.gov/Archives/edgar/data/2130357/000162828026074944/anthropicpbc-424b4.htm
  - type: webpage
    authors: [The Information]
    corporate: true
    title: OpenAI Is Getting More Efficient at Running Its AI, Internal Financials Show
    url: https://www.theinformation.com/articles/openai-getting-efficient-running-ai-internal-financials-show
  - type: webpage
    authors: [The Information]
    corporate: true
    title: Why OpenAI, Anthropic Missed Their Own Gross Margin Forecasts
    url: https://www.theinformation.com/newsletters/dealmaker/openai-anthropic-missed-gross-margin-forecasts/
---

## The claim

### What was said

On 9 December 2026 OpenAI published a post, [How much water and electricity does AI use?](https://openai.com/index/how-much-water-and-electricity-does-ai-use/), and a technical paper by Chun, Donnelly, Mohammad and Gaubert, [Inference Water and Energy Use](https://cdn.openai.com/pdf/inference-energy-and-water-use.pdf). Both report the electricity and water used by ChatGPT and Codex queries in July 2026. The headline is the median query, the one in the middle: half of all queries used less. It used 0.33 watt-hours (Wh) of electricity, which the paper puts at "about 15 seconds of TV watching". A watt-hour is the energy a device drawing one watt uses in an hour; the paper's illustrative TV draws 81 watts. The mean query, the plain average, used 2.9 Wh, "about 2 minutes and 9 seconds" of TV. The post explains the gap: the two differ "because a small share of long, demanding jobs … use a lot more power than the typical query. This brings the average up, in some cases even above the 90th percentile." For water, the median query consumed 0.002 mL at the data centre ("about the volume of a sesame seed") and 0.91 mL in generating its electricity at US sites.

Dominik asked two questions of the technical paper rather than the post. How far off was the estimate of AI electricity made from API prices for his talk on 2 December? And can the paper tell us the true electricity cost or the margins of large language models?

### Where the number seems to come from

The paper's method (Sections 3.1 to 3.4) starts from a sample. OpenAI took 0.1% of ChatGPT and Codex user interactions in July 2026, including text, image and audio, and traced each to the requests and servers that handled it. It measured the energy of the GPUs (graphics processing units, the chips that run the models) every hour and shared it among the requests running on them, in proportion to their active tokens. A token is a fragment of a word: the unit models read and write, and the unit APIs charge by. Active tokens are the uncached context plus the generated tokens, including reasoning. The paper then scaled GPU energy up to all the site's computing equipment (processors, memory, networking, spare and idle machines). Finally it applied each site's or region's power usage effectiveness (PUE), the ratio of a data centre's total electricity to what its computing equipment uses, to add cooling and electrical losses. The measurements came from three cloud providers covering "over 27%" of OpenAI's inference capacity. An external reviewer, John Bistline, reviewed the method without access to the data or code.

### The estimate made for Dominik's talk on 2 December

On 2 December an internal scoping estimate was made for Dominik's talk to engineers. It was never published; this page checks it. It worked backwards from an API list price, the published price a developer pays per million tokens. Claude Opus 5.5 cost $20 per million output tokens, the tokens a model writes in its answer (input cost $4 per million), and the estimate charged the whole price to output. It assumed that 20% of the price is the provider's cost (a gross margin of 80%, the share of revenue left after the cost of serving it), that electricity is 10% of that cost, and that electricity costs $0.095 per kilowatt-hour (kWh, 1,000 Wh). That gives $20 × 0.20 × 0.10 ÷ $0.095 = 4.21 kWh per million output tokens. Put another way, the chain assumed electricity is 2% of the price. Its lower and upper cases gave 1.40 and 21.43 kWh per million. The estimate's notes called the upper case a "hard upper bound", but nothing in the calculation sets an empirical bound.

## The answer

### In short

How far off the 2 December estimate was depends on an answer length that has to be assumed. At 500 answer tokens it comes to 2.11 Wh per query: 6.4 times OpenAI's median and 0.73 times its mean. It sits between the median and the mean only for assumed answers of 78 to 689 tokens; at 1,000 tokens it is above the mean. The paper reports no per-model or per-token figures, so there is no matched comparison and nothing in it decides which length is right.

On the second question, the electricity is cheap. At the average US industrial rate of 9.77 cents per kWh, a median query's electricity costs about three thousandths of a US cent. That is 0.18% to 4.61% of what 500 input and 500 output tokens cost at OpenAI's July list prices for its GPT-5.6 models. In a simple model of one GPU server the hardware costs about 10 to 13 times the electricity. A model's margin depends on what its hardware costs, how busy the servers are and what the model earns. The paper gives none of these, so margins cannot be recovered from it.

![Infographic of OpenAI's July 2026 figures per query: median 0.33 Wh, 90th percentile 2.7 Wh, mean 2.9 Wh, median water 0.002 mL at the data centre and 0.91 mL to generate the electricity at US sites](charts/1-headline.png)

**How this was calculated.** The figures are transcribed from Table 1 and Section 4 of OpenAI's paper, which covers a sample of ChatGPT and Codex queries from July 2026. Electricity is facility electricity: the servers plus cooling, electrical losses and idle equipment. Each figure is computed separately for each measure, so the medians describe different distributions and cannot be added. Water used to generate the electricity covers US sites only.

### What "how far off" can mean here

The question has no single answer, because the estimate and OpenAI's figures measure different things. The estimate is for one model, Claude Opus 5.5, from another company, and it is expressed per token. OpenAI's figures pool ChatGPT and Codex queries across its models, with text, image and audio together, and they are expressed per query. Turning one into the other needs an assumed answer length, and that assumption drives the result: doubling the assumed length doubles the ratio between the estimate and any of OpenAI's figures. The comparison below therefore shows how far apart the numbers are at three lengths. It cannot show how wrong the estimate was for Claude.

## What OpenAI measured

### The figures per query

OpenAI's typical query is small, but a few very heavy ones pull the average up so far that the mean is higher than the 90th percentile. The 90th percentile is the query that nine in ten queries stay below: 2.7 Wh. The mean is 2.9 Wh, 8.8 times the median. A mean above the 90th percentile means the heaviest tenth of queries use far more than the rest; these are the long, demanding jobs the post mentions. The table separates IT electricity, used by the computing equipment itself, from facility electricity, which adds cooling and electrical losses.

| Per query | Median | 90th percentile | Mean |
|---|---:|---:|---:|
| Facility electricity | 0.33 Wh | 2.7 Wh | 2.9 Wh |
| IT electricity (part of the above) | 0.25 Wh | 2.5 Wh | 2.5 Wh |
| Water consumed at the data centre | 0.002 mL | 1.0 mL | 0.97 mL |
| Water consumed generating the electricity, US sites only | 0.91 mL | 11 mL | 11 mL |

**How this was calculated.** Transcribed from Table 1 (printed p. 11) and Section 4 of the [paper](https://cdn.openai.com/pdf/inference-energy-and-water-use.pdf#page=11). The paper computes each column independently for each measure, so a row's median and the next row's median come from different distributions and cannot be added together.

### What the figures leave out

The paper's figures cover inference for ChatGPT and Codex only. API traffic, the queries developers send directly to OpenAI's models, is excluded; the paper says it is under 10% of total token volume. So are post-training and fine-tuning, onsite or backup generation, and the making of chips, buildings and devices. The paper gives a separate figure for pretraining one recent model and recommends against adding it to the inference figures. It has no results for any named model, no traffic mix by model, and no median count of input, cached or output tokens. It gives no number for the fleet's PUE. Its figure is each query's allocated share of the site's electricity, including idle equipment, and is not the extra electricity one more query would take.

## How far off was the 2 December estimate?

### The estimate against OpenAI's figures

The assumed answer length decides whether the estimate looks high or low. To compare the two, the estimate is turned into Wh per query by multiplying 4.21 kWh per million answer tokens by an assumed length. OpenAI's figures can be turned the other way: hold the same length fixed and charge all of a query's electricity, including the work of reading the prompt, to its answer tokens. At 500 tokens OpenAI's median becomes 0.66 kWh per million answer tokens.

| Assumed answer length | Estimate per query | OpenAI median / 90th percentile / mean, per million answer tokens | Estimate ÷ median | Estimate ÷ 90th percentile | Estimate ÷ mean |
|---:|---:|---|---:|---:|---:|
| 250 tokens | 1.05 Wh | 1.32 / 10.8 / 11.6 kWh | 3.19 | 0.39 | 0.36 |
| 500 tokens | 2.11 Wh | 0.66 / 5.4 / 5.8 kWh | 6.38 | 0.78 | 0.73 |
| 1,000 tokens | 4.21 Wh | 0.33 / 2.7 / 2.9 kWh | 12.76 | 1.56 | 1.45 |

**How this was calculated.** The estimate's Wh per query is 4.21 kWh per million answer tokens multiplied by the assumed length. OpenAI's Table 1 values are divided by the same length, with all of a query's facility electricity charged to its answer tokens. Each ratio is the estimate divided by OpenAI's statistic at that length.

![Bar chart of electricity per query: OpenAI median 0.33 Wh, 90th percentile 2.7 Wh, mean 2.9 Wh, and the price-based estimate at 2.11 Wh for a 500-token answer with a range line from 1.05 to 4.21 Wh](charts/2-estimate-vs-paper.png)

**How this was calculated.** The blue bars are OpenAI's Table 1 figures. The orange bar is the estimate at a 500-token answer (4.21 kWh per million × 500 tokens = 2.11 Wh); its line runs from 250 tokens (1.05 Wh) to 1,000 tokens (4.21 Wh).

The estimate equals OpenAI's median at 78 answer tokens, its 90th percentile at 641 and its mean at 689. These are only the lengths at which the numbers coincide; none is a measured property of any workload.

### What moves the estimate

The other inputs of the chain move the result too. Running the same chain on GPT-5.6 Sol's July output price of $30 per million gives 6.32 kWh per million output tokens, 9.57 times OpenAI's median at 500 tokens. That removes the change of company, but the paper still has no energy figure for Sol alone. Replacing the assumed 80% margin with Anthropic's filed 85.52% (see below) lowers the estimate to 3.05 kWh per million, 28% less; that margin is for the whole company, not for one model. The 10% electricity share came from cost studies of GPU clusters and was applied to the whole cost of serving. Batching of requests, the mix of cached input, idle capacity and hardware prices can each move the energy per token and the price per token independently, so a price cannot pin down energy.

### A side check on two local machines

These measurements cover only what each machine's own sensors reported: system power on an Apple M4 Max laptop, and GPU power on an NVIDIA DGX Spark. Neither was measured at the wall, idle time between queries and warm-up fall outside the measured windows, and there is no cooling or data-centre overhead. They were taken on 2 December for the same talk, with small quantised models (compressed to run on one machine), short prompts, answers capped at 400 tokens and two completed runs per setting. Gross energy was 0.262 to 0.576 Wh per answer, or 0.671 to 1.440 kWh per million answer tokens. That is the same order of magnitude as OpenAI's median expressed per token. It is an order-of-magnitude side check only; no error in cloud overhead or in the price-based estimate can be inferred from it.

| Short prompt, two completed runs each | Mean answer length | Gross Wh per answer | Gross kWh per million answer tokens |
|---|---:|---:|---:|
| Apple laptop, Gemma 4 31B | 400 tokens | 0.459 | 1.147 |
| Apple laptop, Qwen 3.8 27B, multi-token prediction off | 400 tokens | 0.576 | 1.440 |
| Apple laptop, Qwen 3.8 27B, multi-token prediction on | 400 tokens | 0.420 | 1.049 |
| DGX Spark, Gemma 4 31B | 391 tokens | 0.262 | 0.671 |
| DGX Spark, Qwen 3.8 27B | 400 tokens | 0.325 | 0.811 |

**How this was calculated.** Mean of two completed runs per setting from the 2 December benchmark, on prompts of 83 to 125 input tokens on average; kWh per million answer tokens is summed energy divided by summed answer tokens. The longer-context settings are in the data package.

## What the electricity costs

### Cost per query

At US industrial prices a median query's electricity costs $0.0000322, about three thousandths of a US cent. The rate used is the US industrial average for July 2026, 9.77 cents per kWh, from the US Energy Information Administration's [Electric Power Monthly Table 5.3](https://www.eia.gov/electricity/monthly/epm_table_grapher.php?t=epmt_5_03). At that rate the 90th-percentile query costs $0.000264 and the mean query $0.000283. Industrial rates in Tennessee (6.81 cents) and California (24.17 cents) in September, from [Table 5.6.A](https://www.eia.gov/electricity/monthly/epm_table_grapher.php?t=epmt_5_06_a), put the median between $0.0000225 and $0.0000798. These are sector averages; the large cloud companies may pay different tariffs, and OpenAI's sample is global, so costing it at US rates is a scenario.

| Electricity cost per query | Tennessee, 6.81 cents | US average, 9.77 cents | California, 24.17 cents |
|---|---:|---:|---:|
| Median (0.33 Wh) | $0.0000225 | $0.0000322 | $0.0000798 |
| 90th percentile (2.7 Wh) | $0.000184 | $0.000264 | $0.000653 |
| Mean (2.9 Wh) | $0.000198 | $0.000283 | $0.000701 |

**How this was calculated.** Wh per query from OpenAI's Table 1, divided by 1,000 and multiplied by the industrial electricity price per kWh (EIA Table 5.3 for July 2026, Table 5.6.A for September 2026 states).

### Electricity as a share of an API bill

At the median query, electricity is 0.18% to 4.61% of an illustrative API bill. The bill is 500 input and 500 output tokens at OpenAI's list prices for GPT-5.6 in July. OpenAI describes Sol as its flagship model, Terra as balanced and Luna as its most cost-efficient; Terra and Luna were cut in price on 30 July ([launch](https://openai.com/index/gpt-5-6/), [price update](https://openai.com/index/advancing-the-price-performance-frontier-with-gpt-5-6/)).

| Price per million tokens (input / output) | Bill for 500 in + 500 out | Electricity share, median query | Electricity share, mean query (same bill) |
|---|---:|---:|---:|
| Sol from 9 July ($5 / $30) | $0.01750 | 0.18% | 1.62% |
| Terra 9–29 July ($2.50 / $15) | $0.00875 | 0.37% | 3.24% |
| Terra from 30 July ($2 / $12) | $0.00700 | 0.46% | 4.05% |
| Luna 9–29 July ($1 / $6) | $0.00350 | 0.92% | 8.10% |
| Luna from 30 July ($0.20 / $1.20) | $0.00070 | 4.61% | 40.48% |

**How this was calculated.** Electricity cost per query is Wh ÷ 1,000 × 9.77 US cents per kWh. It is divided by a standard API bill for 500 uncached input and 500 output tokens at July list prices, with no cache pricing and no tools. The same pooled OpenAI energy is applied to every tier, because the paper cannot match energy to a model.

![Bar chart of electricity cost as a share of a list-price bill at five GPT-5.6 July prices: 0.18% to 4.61% at the median query, and 1.6% to 40.5% at the mean query](charts/3-electricity-share-of-bill.png)

**How this was calculated.** The dark bars divide the median query's electricity cost (0.33 Wh at 9.77 cents per kWh) by each bill; the pale bars divide the mean query's (2.9 Wh) by the same bill.

The mean-query column is not like for like. Heavy queries use more electricity, but they also use more tokens and so pay larger bills; pairing the mean's electricity with a fixed light bill overstates the share. It reaches 40.48% at Luna's cut price for that reason. At the Tennessee and California rates the median-based share across tiers runs from 0.13% to 11.39%. The paper's queries also come from ChatGPT and Codex, not the API, so applying API prices shows an order of magnitude, not OpenAI's cost of serving.

The 2 December chain assumed electricity is 2% of price, which falls inside the 0.18% to 4.61% range. That is a coincidence of one assumed workload and one set of prices. It does not validate the 20% and 10% assumptions behind it.

## Hardware and margins

### A model of one GPU server

In a model of one GPU server, electricity is the smallest part of the cost: 7.0% to 9.2% of hardware plus power. The paper gives no costs and OpenAI rented its servers from cloud providers, so the model prices one owned server with eight NVIDIA B200 GPUs. [Lenovo Press LP2368](https://lenovopress.lenovo.com/lp2368-on-premise-vs-cloud-generative-ai-total-cost-of-ownership-2026-edition) quotes $550,475.10 for an eight-B200 system on 15 June 2026. NVIDIA's [DGX B200 guide](https://docs.nvidia.com/dgx/dgxb200-user-guide/introduction-to-dgxb200.html#power-specifications) gives a maximum power input of 14.3 kW; the model assumes 80% of that while busy (11.44 kW) and 25% when idle (3.575 kW). Lenovo's example also gives $7.54 an hour for maintenance and $2.08 an hour for colocation, renting space for the server in a shared data centre.

Throughput, the number of tokens the server produces, is not disclosed. The model infers it from OpenAI's median: to use 0.33 Wh per 500-token answer in the reference case, the server must produce 6,750 answer tokens per second while busy, across all its requests and all eight GPUs. Because the model is anchored to the paper's median in this way, its electricity cost is not independent evidence about the paper.

| Scenario | Server price | Life | Productive time | PUE | US cents per kWh | Power per million answer tokens | Hardware | Hardware + power | With colocation and maintenance |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Lower | $400,000 | 5 years | 85% | 1.10 | 6.81 | $0.037 | $0.442 | $0.48 | $0.95 |
| Reference | $475,000 | 4 years | 65% | 1.20 | 9.77 | $0.064 | $0.858 | $0.92 | $1.53 |
| Higher | $550,475 | 3 years | 40% | 1.30 | 24.17 | $0.217 | $2.155 | $2.37 | $3.36 |

**How this was calculated.** Hardware per million answer tokens is the server price divided by its life in hours (years × 8,760) and by the millions of answer tokens it produces per calendar hour. Power is PUE × (busy power × productive time + idle power × idle time), divided by throughput and multiplied by the electricity price. Colocation and maintenance add $9.62 per server-hour divided by throughput. $400,000 and $475,000 are rounded discount scenarios against Lenovo's price. These are engineering assumptions, not OpenAI's or anyone's actual costs.

![Stacked bar chart of the cost of one million answer tokens on an eight-GPU server in three scenarios: $0.95, $1.53 and $3.36 in all, with electricity $0.04, $0.06 and $0.22](charts/4-server-cost-scenarios.png)

**How this was calculated.** Each bar stacks electricity, straight-line hardware cost, and colocation and maintenance for one scenario in the table above. Tokens per server-hour in the reference case are 6,750 answer tokens per second while busy, times 65% productive time.

Across the three scenarios, hardware costs about 10 to 13 times the electricity, and electricity is 3.9% to 6.5% of the full cost including colocation and maintenance. The model leaves out financing, network fabric, redundancy beyond the modelled idle time, spare inventory, software, model development, staff, third-party serving fees and supplier mark-up.

The same model shows why it cannot give any model's margin. Set against an illustrative bill equal to 500 input and 500 output tokens, the share left after the full modelled cost is 90.4% to 97.3% at Sol's price and −140.1% to 32.5% at Luna's price from 30 July. The same generic cost is applied to every tier, although OpenAI describes Luna as its efficient model. A per-model margin needs that model's measured energy and throughput, real capacity contracts and the prices actually paid.

### What companies disclose

The one filed margin comes from Anthropic, and it covers the whole company. Its [final prospectus](https://www.sec.gov/Archives/edgar/data/2130357/000162828026074944/anthropicpbc-424b4.htm) (filed 19 November 2026) reports revenue and cost of revenue, from which a gross margin follows: 85.52% for the nine months to September 2026. The 2 December estimate had taken its 80% from press reporting. The filed figure says nothing about electricity or about any one model.

| Period | Revenue | Cost of revenue | Gross margin | Compute and infrastructure, all expense lines |
|---|---:|---:|---:|---:|
| 2025 financial year | $4.585bn | $2.773bn | 39.52% | $7.326bn |
| 9 months to September 2025 | $2.545bn | $1.796bn | 29.43% | $4.381bn |
| 9 months to September 2026 | $33.242bn | $4.812bn | 85.52% | $18.808bn |

**How this was calculated.** Gross margin is revenue minus cost of revenue, divided by revenue, from the printed Consolidated Statements of Operations (p. F-8). The last column is from the expense table in Note 8 (p. F-41).

![Bar chart of Anthropic's gross margin: 39.5% in the 2025 financial year, 29.4% in the nine months to September 2025 and 85.5% in the nine months to September 2026](charts/5-anthropic-gross-margin.png)

**How this was calculated.** Each bar is the gross margin from the table above, with that period's revenue printed on the bar.

The filing says the compute and infrastructure that serve customers make up substantially all of cost of revenue, along with some staff and allocated overhead. Model development, research and internal compute sit mainly under research and development, and free access under sales and marketing. Compute and infrastructure across all expense lines came to 56.58% of revenue in the 2026 period, and the company reported an operating loss of $1.260bn for those nine months. Neither ratio isolates electricity or Claude Opus. OpenAI has published no margin; press reports of its margins in The Information ([October 2025](https://www.theinformation.com/articles/openai-getting-efficient-running-ai-internal-financials-show), [2025 inference costs](https://www.theinformation.com/newsletters/dealmaker/openai-anthropic-missed-gross-margin-forecasts/)) are paywalled and could be read only in indexed excerpts, so nothing on this page rests on them.

## Limits of this check

- **No matched comparison.** The paper has no Claude workload and no per-model or per-token result, so the error of the 2 December estimate for Claude Opus 5.5 remains unknown. Every ratio on this page depends on an assumed answer length.
- **Allocated, not marginal.** OpenAI's figure is a query's share of the site's electricity, including idle and spare equipment. It is not the extra electricity of one more query.
- **ChatGPT and Codex, not the API.** The paper excludes API traffic, so the shares of an API bill are illustrations of order of magnitude.
- **US prices on a global sample.** Industrial averages may differ from what cloud companies pay; at state rates the median-based share runs from 0.13% to 11.39%.
- **The server model is a set of assumptions.** It is anchored to OpenAI's median, omits several costs, and is nobody's actual cost.

## How this was made

### Timeline

- 2 December (Wed), about 01:52 to 02:08 UK time. The price-based estimate was made for Dominik's talk to engineers.
- 9 December (Wed), 22:05 to 22:14 UK time. A research run with GPT-6.2 Sol retrieved and archived the sources and did the calculations.
- 9 December, 22:42 UK time. Dominik asked for a Research Snack.
- After that, the page was written and checked.

### Data and method

The energy and water figures come from Table 1 and Section 4 of OpenAI's paper; the GPT-5.6 prices from OpenAI's July launch post and price update; electricity prices from the US Energy Information Administration; server price and running costs from Lenovo Press LP2368 and power ratings from NVIDIA's DGX B200 guide; Anthropic's figures from its final prospectus. The 2 December estimate and the local measurements come from the records made for Dominik's talk.

The judgement steps are the assumed answer lengths (250, 500 and 1,000 tokens, with 500 as the anchor), the illustrative bill of 500 input and 500 output tokens, the use of US industrial electricity prices, and the three server scenarios. The scenario axes, the 500-token anchor, the filters on the local measurements and the main comparison figures were fixed before the outputs were seen. Four choices were made after seeing outputs: the pairing of the mean query with cheap bills and the spread between Sol and Luna were highlighted as warnings about mismatched workloads; the comparison with the chain's implied 2% electricity share was added after the shares were computed; and the mean-query bars were kept on the share chart rather than dropped. No data were excluded and no parameter was changed as a result.

Checks that ran: a check-log entry; a data-hygiene check (the inputs are figures transcribed from documents, not data tables); a reproduction of the paper's Table 1 values from the paper's own text; a small multiverse over three answer lengths, three electricity prices and three server scenarios; and an independent recalculation (not a blind rerun, because the second calculator knew the answers): the research run's calculator was rebuilt byte for byte, an independent calculation recovered 6.38, 0.18%, $0.92 and 85.52%, and this page's package reproduces the same tables. No second coder was used, as nothing was hand-coded, and no model council was used.

The research run logged 81 requests: 11 web searches and 70 page lookups, retrievals or archive requests. One lookup inside a prospectus page carried a value the run had not established; it found nothing, and no figure rests on it. Three further queries carried a capacity figure, a journalist's name or a single word that the record cannot show had already been found; no figure on this page rests on any of them. The writer and the page build ran no searches.

### Models, tools and tokens

The research run used Codex with GPT-6.2 Sol for retrieval, archiving and the calculations, with Python for the calculations and Vega-Lite for the charts. Claude Code (Claude Sonnet 5.5) is also listed among the tools.

TODO: add the token table from the site repository's usage script, with one sentence on how the agent instances were found.
<!-- Agent usage start -->
<!-- Agent usage end -->
