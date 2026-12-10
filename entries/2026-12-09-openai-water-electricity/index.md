---
id: 2026-12-09-openai-water-electricity
title: How far off was an estimate of AI electricity from API prices?
date: 2026-12-09
shortlink: rs-aq53
author: Dominik Lukeš
time_taken: "About an hour of agent time: the research run took about 10 minutes (22:05 to 22:15 UK time on 9 December) and the build, two independent reviews, three cold reads and the revisions about 55 minutes (22:43 to about 23:40)"
human_time: "Estimated at 5 minutes of Dominik's time: two questions and one yes (not measured)"
tools: [Claude Code (Claude Sonnet 5.5), Claude Opus 5.5 (writer), Claude Haiku 5.5 (cold reader), Codex (GPT-6.2 Sol; research and independent review), Python, Vega-Lite]
data_sources: [OpenAI Inference Water and Energy Use (2026), OpenAI GPT-5.6 launch and July price update, US EIA Electric Power Monthly Tables 5.3 and 5.6.A, NVIDIA DGX B200 user guide, Lenovo Press LP2368, Anthropic PBC final prospectus (424B4)]
aim: "Compare the estimate of AI electricity we made on 2 December from API prices, about 2.1 watt-hours for a 500-token answer from Claude Opus 5.5, with OpenAI's measured figures for ChatGPT and Codex. Then work out what the electricity in a query costs, how it compares with hardware in a model of one GPU server, and whether OpenAI's paper can say anything about any model's margin."
prompted_by: {title: "OpenAI, Inference Water and Energy Use (9 December 2026)", url: "https://cdn.openai.com/pdf/inference-energy-and-water-use.pdf", background: "On 9 December 2026 OpenAI published a technical paper, Inference Water and Energy Use, with a post summarising it. It reports the electricity and water used by ChatGPT and Codex queries in July 2026: 0.33 watt-hours for the median query and 2.9 for the mean. A week earlier, for a talk to engineers, we had estimated AI electricity by working backwards from the API price, so the paper gave published figures to set that estimate against."}
finding: "Partly. The estimate is in the right range: 2.1 watt-hours for a 500-token answer sits between OpenAI's median query (0.33) and mean (2.9). But the paper has no figures per model or per token, so it cannot test the estimate, and the comparison moves with the assumed answer length. A median query's electricity costs about 0.003 US cents, hardware in the server model costs far more than its electricity, and no model's margin can be worked out from the paper."
summary: "On 2 December we estimated AI electricity from API prices, assuming an 80% margin and electricity at 10% of serving costs: about 2.1 watt-hours for a 500-token answer from Claude Opus 5.5. OpenAI's new paper puts ChatGPT and Codex queries at 0.33 watt-hours (median) and 2.9 (mean). The estimate is in range, but the paper has no per-model data to test it, or to give any model's margin."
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
---

## The claim

### What was assumed

For a talk to engineers on 2 December, we estimated how much electricity an AI answer uses by working backwards from the API price, the price developers pay per million tokens. A token is a fragment of a word: the unit models read and write, and the unit they are charged by. The estimate rested on three assumptions:

- about 20% of the price is the provider's cost of serving the model (a gross margin of 80%, taken from press reports);
- electricity is about 10% of that cost;
- electricity costs $0.095 per kilowatt-hour (kWh, 1,000 watt-hours).

### What the first calculation gave

Claude Opus 5.5 cost [$20 per million output tokens](https://platform.claude.com/docs/en/about-claude/pricing), the tokens a model generates, reasoning included (called answer tokens on this page). The calculation was $20 × 0.20 × 0.10 ÷ $0.095 = 4.21 kWh per million answer tokens. For an answer of 500 tokens, a length assumed rather than measured, that is about 2.1 watt-hours (Wh). Put another way, the assumptions make electricity 2% of the price.

## The answer

### In short

The estimate is in the right range, but OpenAI's paper cannot say how accurate it is. At 2.1 Wh for a 500-token answer, it sits between OpenAI's median query (0.33 Wh, the one in the middle) and its mean (2.9 Wh, the plain average) for ChatGPT and Codex. The paper gives no figures per model or per token, so there is no like-for-like comparison, and the result moves with the assumed answer length: at 1,000 tokens the estimate is above OpenAI's mean.

Electricity is a small part of the price. A median query's electricity costs about three thousandths of a US cent. Against an example bill of 500 input and 500 output tokens at OpenAI's GPT-5.6 prices, that is 0.2% to 4.6%, the same order as the 2% the estimate assumed, though the two are calculated on different bills. The paper cannot give any model's margin, because it has no costs or revenue by model. Anthropic's prospectus gives a company-wide gross margin of 85.5% for the nine months to September 2026, above the 80% the estimate assumed.


## What OpenAI measured

### The paper

On 9 December 2026 OpenAI published a technical paper, [Inference Water and Energy Use](https://cdn.openai.com/pdf/inference-energy-and-water-use.pdf), by Steven Chun, Robert Donnelly, Ali Mohammad and Renaud Gaubert, and a post summarising it, [How much water and electricity does AI use?](https://openai.com/index/how-much-water-and-electricity-does-ai-use/). Both report the electricity and water used by ChatGPT and Codex (OpenAI's chat and coding products) in July 2026. A "query" in the paper is one user interaction together with all the requests needed to answer it, possibly across several models (Section 3.1.3). The headline is the median query, the one in the middle: half of all queries used less. It used 0.33 watt-hours (Wh) of electricity, which the paper puts at "about 15 seconds of TV watching". A watt-hour is the energy a device drawing one watt uses in an hour; the paper's illustrative TV draws 81 watts. The mean query, the plain average, used 2.9 Wh, "about 2 minutes and 9 seconds" of TV. The post explains the gap: the two differ "because a small share of long, demanding jobs … use a lot more power than the typical query. This brings the average up, in some cases even above the 90th percentile." For water, the paper estimates that the median query consumed 0.002 millilitres (mL) at the data centre ("about the volume of a sesame seed") and 0.91 mL in generating its electricity at US sites; that second figure counts evaporation from hydropower reservoirs, and counting hydropower as zero gives 0.55 mL, with the true value expected between the two (Section 4.1).

The paper's method (Sections 3.1 to 3.5) starts from a 0.1% sample of ChatGPT and Codex user interactions in July 2026, including text, image and audio. Each sampled interaction was traced to the requests it triggered and the servers that handled them. The energy of the GPUs (the chips that run the models) was measured directly every hour for each engine, a deployment of accelerators serving a model, and assigned to the requests the engine served in proportion to their active tokens, so a per-query figure is an allocation, not a meter reading. A token is a fragment of a word: the unit models read and write, and the unit APIs charge by. Active tokens are the uncached context (text the system had to process afresh) plus the generated tokens, including reasoning. The paper then scaled GPU energy up to all the site's computing equipment (processors, memory, networking, spare and idle machines) and applied each site's or region's power usage effectiveness (PUE), the ratio of a data centre's total electricity to what its computing equipment uses, to add cooling and electrical losses. Codex queries were underrepresented in the sample and were upweighted, with ChatGPT downweighted (Section 3.4). The energy and water dataset used data from three cloud providers and covered "over 27%" of OpenAI's inference capacity (the servers that answer users). An external reviewer, John Bistline, reviewed the method (Section 3.5) without access to the data or code; the review did not verify the results independently.

![Infographic of OpenAI's July 2026 figures per query: median 0.33 Wh, 90th percentile 2.7 Wh, mean 2.9 Wh, median water 0.002 mL at the data centre and 0.91 mL to generate the electricity at US sites](charts/1-headline.png)

**How this was calculated.** The figures are transcribed from Table 1 and Section 4 of OpenAI's paper, which covers a sample of ChatGPT and Codex queries from July 2026. Electricity is facility electricity: the servers plus cooling, electrical losses and idle equipment. Each figure is computed separately for each measure, so the medians describe different distributions and cannot be added. Water used to generate the electricity covers US sites only.


### The figures per query

OpenAI's typical query is small, but the mean is higher than the 90th percentile. The 90th percentile is the level that nine in ten queries stay at or below: 2.7 Wh. The mean is 2.9 Wh, 8.8 times the median and above the 90th percentile; the post attributes this to long, demanding jobs, and the three statistics alone cannot show how much of the electricity those jobs account for. The table separates IT electricity, used by the computing equipment itself, from facility electricity, which adds cooling and electrical losses.

| Per query | Median | 90th percentile | Mean |
|---|---:|---:|---:|
| Facility electricity | 0.33 Wh | 2.7 Wh | 2.9 Wh |
| IT electricity (part of the above) | 0.25 Wh | 2.5 Wh | 2.5 Wh |
| Water consumed at the data centre | 0.002 mL | 1.0 mL | 0.97 mL |
| Water consumed generating the electricity, US sites only | 0.91 mL | 11 mL | 11 mL |

**How this was calculated.** Transcribed from Table 1 (printed p. 11) and Section 4 of the [paper](https://cdn.openai.com/pdf/inference-energy-and-water-use.pdf#page=11). Each figure is reported separately for its own measure, so one row's median cannot be added to another's: the sum of medians is not the median of the sums, and the rows cover different sites. Water figures are modelled estimates of water consumed; the paper could not always separate withdrawals from consumption and says the 0.002 mL onsite median may include domestic withdrawals; the 0.91 mL counts reservoir evaporation for hydropower, and treating hydropower as zero gives 0.55 mL (Section 4.1).

### What the figures leave out

The paper's figures cover inference (answering users) for ChatGPT and Codex only. API traffic, the queries developers send directly to OpenAI's models, is excluded; the paper says it is under 10% of total token volume. So are post-training and fine-tuning, onsite or backup generation, and the making of chips, buildings and devices. The paper gives a separate figure for pretraining (the original training run) of one recent model and recommends against adding it to the inference figures. It has no results for any named model, no traffic mix by model, and no median count of input, cached or output tokens. It gives no number for the fleet's PUE. Its figure is each query's allocated share of the site's electricity, including idle equipment, and is not the extra electricity one more query would take.

## How close was the estimate?

### The estimate against OpenAI's figures

The assumed answer length decides whether the estimate looks high or low. To compare, the estimate is turned into Wh per query: 4.21 kWh per million answer tokens is 4.21 Wh per thousand, so a query with N answer tokens comes to 4.21 × N ÷ 1,000 Wh. OpenAI's figures can be turned the other way: hold N fixed and charge all of a query's facility electricity, including the work of reading the prompt, to its answer tokens. At 500 tokens OpenAI's median becomes 0.33 × 1,000 ÷ 500 = 0.66 kWh per million answer tokens. The 500 is a stipulated number of billable output tokens, reasoning included, and not the visible length of an answer.

| Assumed answer tokens per query | Estimate per query | OpenAI median / 90th percentile / mean, per million answer tokens | Estimate ÷ median | Estimate ÷ 90th percentile | Estimate ÷ mean |
|---:|---:|---|---:|---:|---:|
| 250 tokens | 1.05 Wh | 1.32 / 10.8 / 11.6 kWh | 3.19 | 0.39 | 0.36 |
| 500 tokens | 2.11 Wh | 0.66 / 5.4 / 5.8 kWh | 6.38 | 0.78 | 0.73 |
| 1,000 tokens | 4.21 Wh | 0.33 / 2.7 / 2.9 kWh | 12.76 | 1.56 | 1.45 |

**How this was calculated.** The estimate is $20 × 0.20 × 0.10 ÷ $0.095 = 4.2105 kWh per million answer tokens, which is 4.2105 × N ÷ 1,000 Wh for N answer tokens (kWh per million is Wh per thousand). OpenAI's Table 1 values are converted the other way, kWh per million = Wh × 1,000 ÷ N, charging all facility electricity to the answer tokens. Each ratio is the estimate divided by OpenAI's statistic at that length, from the unrounded estimate.

![Bar chart of electricity per query: OpenAI median 0.33 Wh, 90th percentile 2.7 Wh, mean 2.9 Wh, and the price-based estimate at 2.11 Wh for a 500-token answer with a range line from 1.05 to 4.21 Wh](charts/2-estimate-vs-paper.png)

**How this was calculated.** The blue bars are OpenAI's Table 1 figures. The orange bar is the estimate at a 500-token answer (4.2105 kWh per million × 500 ÷ 1,000 = 2.11 Wh); its line is a sensitivity to the assumed answer length, running from 250 tokens (1.05 Wh) to 1,000 tokens (4.21 Wh). It does not show the lower and upper cases of the estimate's inputs.

On the unrounded chain the estimate equals OpenAI's median at about 78 answer tokens, its 90th percentile at about 641 and its mean at about 689; for whole-token lengths it lies strictly between median and mean from 79 to 688 tokens. These are only the lengths at which the numbers coincide; none is a measured property of any workload.

### What moves the estimate

The estimate rests on three assumed inputs, the $20 price, the 80% margin and the 10% electricity share, plus the $0.095 tariff. Changing one at a time shows how far a price can sit from energy. Swapping only the price source to GPT-5.6 Sol's July output price of $30 per million gives 6.32 kWh per million answer tokens, 9.57 times OpenAI's median at 500 tokens; the margin, electricity share and tariff stay at the 2 December values, and the paper still has no energy figure for Sol alone. Swapping only the margin for the 85.52% that Anthropic's filing lets us calculate (below) lowers the estimate to 3.05 kWh per million, 28% below 4.21; that margin is for a whole company, not for one model. The 10% electricity share came from two cost models and was applied to the whole cost of serving. Batching (processing many users' requests together), the mix of cached input (text the provider has already processed) and hardware prices can each move the energy per token and the price per token independently, so a price cannot pin down energy.

### A side check on two local machines

As a side check, the preparation for the same talk included energy measurements on two local machines, to see whether a per-token figure of the order of OpenAI's median expressed per token (0.66 kWh per million at 500 answer tokens) is plausible for small models. It is not a test of the estimate. The meters are each machine's own sensors: system power on an Apple M4 Max laptop, and GPU power on an NVIDIA DGX Spark. Neither was measured at the wall, the windows cover each run including idle and background load sampled within it but not the time between runs or warm-up, and no cooling or data-centre overhead is separately allocated. The runs were made on 2 December with small quantised models (compressed to run on one machine), short prompts, answers capped at 400 tokens and two completed runs per setting. Gross energy was 0.262 to 0.576 Wh per answer, or 0.671 to 1.440 kWh per million answer tokens, the same order of magnitude as OpenAI's median expressed per token. No error in cloud overhead or in the price-based estimate can be inferred from it.

| Short prompt, two completed runs each | Mean answer length | Gross Wh per answer | Gross kWh per million answer tokens |
|---|---:|---:|---:|
| Apple laptop, Gemma 4 31B | 400 tokens | 0.459 | 1.147 |
| Apple laptop, Qwen 3.8 27B, multi-token prediction (drafting several tokens at once) off | 400 tokens | 0.576 | 1.440 |
| Apple laptop, Qwen 3.8 27B, multi-token prediction on | 400 tokens | 0.420 | 1.049 |
| DGX Spark, Gemma 4 31B | 391 tokens | 0.262 | 0.671 |
| DGX Spark, Qwen 3.8 27B | 400 tokens | 0.325 | 0.811 |

**How this was calculated.** Mean of two completed runs per setting from the 2 December benchmark (context target zero, prompts of 83 to 125 input tokens on average); kWh per million answer tokens is summed Wh × 1,000 ÷ summed counted completion tokens (the tokens each run actually generated, which a provider's billing may count differently). Runs with longer prompts are in the data package.

## What the electricity costs

### Cost per query

At the US industrial average for July 2026, 9.77 cents per kWh from the US Energy Information Administration's [Electric Power Monthly Table 5.3](https://www.eia.gov/electricity/monthly/epm_table_grapher.php?t=epmt_5_03), a median query's electricity costs $0.0000322, about three thousandths of a US cent. The table adds the 90th-percentile and mean queries and two state rates from [Table 5.6.A](https://www.eia.gov/electricity/monthly/epm_table_grapher.php?t=epmt_5_06_a) (September 2026: Tennessee 6.81 cents, California 24.17 cents). These are sector averages; large cloud companies may pay different tariffs and OpenAI's sample is global, so costing it at US rates is a scenario.

| Electricity cost per query | Tennessee, 6.81 cents | US average, 9.77 cents | California, 24.17 cents |
|---|---:|---:|---:|
| Median (0.33 Wh) | $0.0000225 | $0.0000322 | $0.0000798 |
| 90th percentile (2.7 Wh) | $0.000184 | $0.000264 | $0.000653 |
| Mean (2.9 Wh) | $0.000197 | $0.000283 | $0.000701 |

**How this was calculated.** Wh per query from OpenAI's Table 1, divided by 1,000 to give kWh, multiplied by the industrial electricity price in dollars per kWh (EIA Table 5.3 for July 2026, Table 5.6.A for September 2026 states); each cell is rounded to three significant figures from the unrounded product.

### Electricity as a share of an API bill

Dividing a median query's electricity by an illustrative API bill gives 0.18% to 4.61%. The bill is 500 input and 500 output tokens at OpenAI's list prices for GPT-5.6 in July; Sol is OpenAI's flagship model, Terra the balanced one and Luna the most cost-efficient, and Terra and Luna were cut in price on 30 July ([launch](https://openai.com/index/gpt-5-6/), [price update](https://openai.com/index/advancing-the-price-performance-frontier-with-gpt-5-6/)). This is a calculation with a fixed example bill. The paper excludes API traffic and says nothing about what any query was charged, and the 30 July post says ChatGPT and Codex subscription prices were unchanged.

| Price per million tokens (input / output) | Bill for 500 in + 500 out | Electricity share, median query | Electricity share, mean query (same bill) |
|---|---:|---:|---:|
| Sol from 9 July ($5 / $30) | $0.01750 | 0.18% | 1.62% |
| Terra 9–29 July ($2.50 / $15) | $0.00875 | 0.37% | 3.24% |
| Terra from 30 July ($2 / $12) | $0.00700 | 0.46% | 4.05% |
| Luna 9–29 July ($1 / $6) | $0.00350 | 0.92% | 8.10% |
| Luna from 30 July ($0.20 / $1.20) | $0.00070 | 4.61% | 40.48% |

**How this was calculated.** Electricity cost per query is Wh ÷ 1,000 × $0.0977 per kWh, in dollars. It is divided by the bill in dollars, for 500 uncached input and 500 output tokens at July list prices with no cache pricing and no tools, and multiplied by 100 for a percentage. The same pooled OpenAI energy is applied to every price tier, because the paper cannot match energy to a model.

![Bar chart of electricity cost as a share of a list-price bill at five GPT-5.6 July prices: 0.18% to 4.61% at the median query, and 1.6% to 40.5% at the mean query](charts/3-electricity-share-of-bill.png)

**How this was calculated.** The dark bars divide the median query's electricity cost (0.33 Wh at 9.77 cents per kWh) by each fixed example bill of 500 input and 500 output tokens; the pale bars divide the mean query's (2.9 Wh) by the same bill. Both are conditional calculations at hypothetical list-price revenue, not observed shares.

Both columns are conditional calculations. Replacing the median with the mean multiplies the numerator by 8.79 (2.9 ÷ 0.33) while the example bill stays fixed, which turns 0.18% to 4.61% into 1.62% to 40.48%. That shows how sensitive the share is to the energy statistic; it does not show the share for any real workload. The paper does not say how a heavy query's tokens divide between input, cached input and output, or what they would cost, so the share for heavy queries could be higher or lower. At the Tennessee and California rates the median-based share across the five prices runs from 0.13% to 11.39%. None of these is an observed share of anyone's revenue or cost.

The 2 December chain assumed electricity is 2% of Claude Opus's output-only list price (20% × 10%). The range above divides by a different denominator, an example bill of input plus output tokens at GPT-5.6 prices, with no matched energy figure. That 2% falls inside 0.18% to 4.61% means only that two different calculations give numbers of similar size. It validates neither the 20% nor the 10%, and the comparison was added after the shares were computed.

## Hardware and margins

### A model of one GPU server

In the three scenarios of a model of one GPU server, hardware costs about 10 to 13 times the electricity, and electricity is 7.0% to 9.2% of hardware plus power. The paper gives no costs, and [OpenAI's post](https://openai.com/index/how-much-water-and-electricity-does-ai-use/) says it has rented capacity rather than built its own, so the model prices one owned server with eight NVIDIA B200 GPUs (a B200 is a data-centre AI chip; the server is the "node"). [Lenovo Press LP2368](https://lenovopress.lenovo.com/lp2368-on-premise-vs-cloud-generative-ai-total-cost-of-ownership-2026-edition) quotes $550,475.10 for an eight-B200 system on 15 June 2026. NVIDIA's [DGX B200 guide](https://docs.nvidia.com/dgx/dgxb200-user-guide/introduction-to-dgxb200.html#power-specifications) gives a maximum power input of 14.3 kW; the model assumes 80% of that while busy (11.44 kW) and 25% when idle (3.575 kW). Lenovo's example also gives $7.54 an hour for maintenance and $2.08 an hour for colocation, renting space for the server in a shared data centre. Lenovo's worked example labels this system "Config B", while its price list gives that price to the eight-B200 "Config C"; the figures are used as the eight-B200 case.

Throughput, the number of tokens the server produces per second, is not disclosed. The model calibrates it to OpenAI's median: at the reference assumptions (0.33 Wh per 500-answer-token query, which is 0.66 kWh per million), the server has to produce 6,750 answer tokens per second while busy, across all its requests and all eight GPUs. That figure is an algebraic result, not a benchmark of a B200 server, Busy throughput is fixed across the three scenarios; the assumed productive fraction converts it to tokens per calendar hour. Because of the calibration, the reference electricity cost per million tokens is just 0.66 kWh times the tariff, so it cannot corroborate the paper.

| Scenario | Server price | Life | Productive time | PUE | Cents per kWh | Electricity per million answer tokens | Hardware | Hardware + power | With colocation and maintenance |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Lower | $400,000 | 5 years | 85% | 1.10 | 6.81 | $0.037 | $0.442 | $0.48 | $0.95 |
| Reference | $475,000 | 4 years | 65% | 1.20 | 9.77 | $0.064 | $0.858 | $0.92 | $1.53 |
| Higher | $550,475 | 3 years | 40% | 1.30 | 24.17 | $0.217 | $2.155 | $2.37 | $3.36 |

**How this was calculated.** Millions of answer tokens per calendar hour = 6,750 tokens per second × 3,600 seconds × productive time (the assumed share of the hour spent generating) ÷ 1,000,000: 20.655 million in the lower case, 15.795 in the reference case and 9.720 in the higher case. Each cost is first put in dollars per server-hour and then divided by the millions of answer tokens per calendar hour. Hardware per hour is the server price divided by its life in hours (years × 8,760). Electricity per hour is PUE (power usage effectiveness: total facility electricity over computing equipment electricity) × (busy kW × productive time + idle kW × idle time) × the price in dollars per kWh. Colocation and maintenance are $9.62 per server-hour ($7.54 + $2.08). $400,000 and $475,000 are rounded discount scenarios against Lenovo's price. These are engineering assumptions, not OpenAI's or anyone's actual costs, and the three scenarios move several assumptions together.

![Stacked bar chart of the cost of one million answer tokens on an eight-GPU server in three scenarios: $0.95, $1.53 and $3.36 in all, with electricity $0.04, $0.06 and $0.22](charts/4-server-cost-scenarios.png)

**How this was calculated.** Each bar stacks electricity, straight-line hardware cost (server price ÷ life in hours) and colocation and maintenance ($9.62 per hour) for one scenario in the table above, each divided by the millions of answer tokens produced per calendar hour: 6,750 answer tokens per second × 3,600 seconds × 65% productive time = 15.795 million in the reference case.

Across the three scenarios, hardware costs 9.9 to 13.3 times the electricity, and electricity is 3.9% to 6.5% of the full cost including colocation and maintenance. Because throughput divides both, these ratios are an hourly cost comparison that follows from the assumed hardware life, utilisation, PUE, tariff and power draw. The model leaves out financing, networking beyond the server, redundancy beyond the modelled idle time, spare inventory, software, model development, staff, third-party serving fees and supplier mark-up.

The same model cannot give any model's margin. The example bill of 500 input and 500 output tokens is $35 per million output tokens at Sol's price and $1.40 at Luna's from 30 July. Against the full modelled cost of $0.95 to $3.36 per million output tokens, what is left of the bill is 90.4% to 97.3% at Sol's price and −140.1% to 32.5% at Luna's. The negative figure means the modelled cost is 2.4 times the example bill. It shows that applying one generic cost to every tier does not give a model's cost (OpenAI describes Luna as its efficient model), not that Luna loses money. A per-model margin needs the costs attributable to that model and the revenue it actually earns, which the paper does not give.

### What companies disclose

Anthropic's [final prospectus](https://www.sec.gov/Archives/edgar/data/2130357/000162828026074944/anthropicpbc-424b4.htm) (filed 19 November 2026) lets us calculate a company-wide margin: 85.52% for the nine months to September 2026, unaudited. It reports revenue and, in a note, cost of revenue, the costs of serving customers. The 2 December estimate had taken its 80% from press reporting. The figure covers every product together and says nothing about electricity or any one model. It is far above the 29.43% for the same nine months of 2025; this check does not explain the jump. OpenAI's paper gives no margin.

| Period | Revenue | Cost of revenue | Gross margin | Compute and infrastructure, all expense lines |
|---|---:|---:|---:|---:|
| 2025 financial year | $4.585bn | $2.773bn | 39.52% | $7.326bn |
| 9 months to September 2025 (unaudited) | $2.545bn | $1.796bn | 29.43% | $4.381bn |
| 9 months to September 2026 (unaudited) | $33.242bn | $4.812bn | 85.52% | $18.808bn |

**How this was calculated.** Gross margin = (revenue − cost of revenue) ÷ revenue. Revenue and the compute and infrastructure column come from the Consolidated Statements of Operations (printed p. F-8); cost of revenue comes from Note 8, Supplemental Operating Expense Information (p. F-41). The two nine-month periods are unaudited interim figures.

![Bar chart of Anthropic's gross margin: 39.5% in the 2025 financial year, 29.4% in the nine months to September 2025 and 85.5% in the nine months to September 2026](charts/5-anthropic-gross-margin.png)

**How this was calculated.** Each bar is (revenue − cost of revenue) ÷ revenue for one period of the table above, with the same locators. Revenue is printed on each bar and also shown in the interactive version's tooltip.

Note 8 says substantially all of cost of revenue consists of compute and infrastructure costs for customer-serving workloads, and that it also includes some personnel costs and allocated overhead. Compute and infrastructure across all expense lines came to 56.58% of revenue in the 2026 period, and the company reported an operating loss of $1.260bn for those nine months. Neither figure isolates electricity or Claude Opus.

## Limits of this check

- **No matched comparison.** The paper has no Claude workload and no per-model or per-token result, so the error of the 2 December estimate for Claude Opus 5.5 remains unknown. The ratios between that estimate and OpenAI's per-query figures depend on an assumed number of answer tokens; OpenAI's mean-to-median ratio, the hardware-to-electricity ratio within the server model and Anthropic's margin do not.
- **Allocated, not marginal.** OpenAI's figure is a query's share of the site's electricity, including idle and spare equipment. It is not the extra electricity of one more query.
- **ChatGPT and Codex, not the API.** The paper excludes API traffic, so the shares of an API bill are calculations at list prices, not observed shares.
- **Token counts are not calibrated across providers.** The assumed billable output tokens, OpenAI's counts and the two local benchmark tokenisers are not calibrated to one another.
- **US prices on a global sample.** Industrial averages may differ from what cloud companies pay; at state rates the median-based share runs from 0.13% to 11.39%.
- **The server model is a set of assumptions.** It is calibrated to OpenAI's median (so it cannot corroborate it), omits several costs, and is nobody's actual cost.

## How this was made

### Timeline

- 2 December (Wed, a week earlier), about 01:52 to 02:08 UK time, from the older note. The price-based estimate and the local measurements were made for Dominik's talk to engineers.
- 9 December (Wed), 22:05 to 22:14 UK time. A research run with GPT-6.2 Sol retrieved and archived the sources and did the calculations.
- 9 December, 22:42 UK time. Dominik asked for a Research Snack.
- 9 December, from 22:43 UK time. The page and data package were built, then read by an independent reviewer from another model family and by a cold reader, and revised. Follow-ups added after the sources were read (state electricity rates, the server model, the local benchmark and the filing accounts) are kept; two candidate sources, a supplier's capacity commitment and a Federal Reserve staff paper, were not used. The analysis log in the data package gives the sequence.

### Data and method

The energy and water figures come from Table 1 and Section 4 of OpenAI's paper; the GPT-5.6 prices from OpenAI's July launch post and price update; electricity prices from the US Energy Information Administration; server price and running costs from Lenovo Press LP2368 and power ratings from NVIDIA's DGX B200 guide; Anthropic's figures from its final prospectus. The 2 December estimate's inputs, including [Anthropic's list price](https://platform.claude.com/docs/en/about-claude/pricing), and the local measurements come from the records made for Dominik's talk; the assumption record is in the data package. Two press reports about OpenAI's margins in The Information ([2025 financials](https://www.theinformation.com/articles/openai-getting-efficient-running-ai-internal-financials-show), [forecast misses](https://www.theinformation.com/newsletters/dealmaker/openai-anthropic-missed-gross-margin-forecasts/)) are paywalled and were seen only in indexed excerpts, so nothing here rests on them and no published OpenAI margin was verified in this check.

The judgement steps are the assumed answer lengths (250, 500 and 1,000 tokens, with 500 as the anchor, inherited from the earlier notes), the illustrative bill of 500 input and 500 output tokens, the use of US industrial electricity prices, and the three server scenarios. The scenario settings, the 500-token anchor, the filters on the local measurements and the main comparison figures were fixed after the sources were read and before the derived results were seen. Four choices were made after seeing outputs: the pairing of the mean query with cheap bills and the spread between Sol and Luna were highlighted; the comparison with the chain's implied 2% electricity share was added after the shares were computed (and is presented as a coincidence of different denominators); and the mean-query bars were kept on the share chart. The data package's analysis log records these choices; independent timestamps for them do not exist, so their order relative to individual outputs is unclear from the record. One interrupted laptop benchmark run was excluded by a completion rule fixed beforehand, and the longer valid runs are in the package.

Checks that ran: a check-log entry; a check of transcription (every paper value on the page was compared with the paper's text; the July telemetry itself is not available); a sensitivity analysis over three answer lengths, three electricity prices and three server scenarios (the server scenarios move several assumptions together, so they are not independent tests of each assumption); a data-hygiene check of the eight input CSVs, which flagged nothing; and two checks by a reviewer from another model family (Codex with GPT-6.2 Sol): it ran the package's own code and matched all ten tables byte for byte (a rerun of the same code, not a second implementation), and it separately recalculated the headline figures with its own arithmetic. The reviewer knew the target numbers, so neither is a blind replication, and a blind rerun was skipped for that reason. No second coder was used, as nothing was hand-coded, and no model council was used.

The research run (GPT-6.2 Sol, 9 December 2026) logged 81 requests: 11 web searches and 70 page lookups, retrievals or archive requests. One lookup inside a prospectus page carried a value the run had not established; it found nothing, and no figure rests on it. Three further queries carried a capacity figure, a journalist's name or a single word that the record cannot show had already been found; no figure on this page rests on any of them. The log covers that run only. The coordinating session, the writer and the reviewers are not recorded as having made any web searches, but their transcripts were not audited for this record. The cold readers' fetches of this page's preview are appended to the log.

### Models, tools and tokens

The research run used Codex with GPT-6.2 Sol for retrieval, archiving and the calculations. Claude Code (Claude Sonnet 5.5) coordinated the work, built the data package, charts and page, and ran the checks; Claude Opus 5.5 wrote the first draft of the page text; Claude Haiku 5.5 acted as a cold reader who said back what each part meant; and Codex with GPT-6.2 Sol reviewed the draft and suggested changes; Claude Opus 5.5 made the final revision. Python made the calculations and Vega-Lite the interactive charts.

The table lists each agent instance that ran for this page, taken from the build thread's own session and the threads it started. The Codex session that did the research (22:05 to 22:15 UK time on 9 December) could not be located on this machine, so its tokens are not recorded; the first reviewer's session was found in an archive and added by hand. Input is uncached input; cached reads and writes are shown separately.

<!-- Agent usage start -->
| Agent | Harness | Model | Calls | Input (uncached) | Cached read | Cache write | Reasoning | Output | Total |
|---|---|---|---:|---:|---:|---:|---:|---:|---:|
| Snacks ▸ Build: OpenAI water and electricity snack | Claude Code | claude-sonnet-5-5 | 171 | 350 | 38,525,434 | 553,628 | 53,052 | 164,890 | 39,244,302 |
| Write OpenAI electricity snack page | Claude Code | claude-opus-5-5 | 11 | 22 | 894,918 | 135,802 | 17,974 | 35,528 | 1,066,270 |
| Cold reader say-back round 3 | Claude Code | claude-haiku-5-5 | 3 | 6 | 110,726 | 77,354 | 4,485 | 5,900 | 193,986 |
| Cold reader say-back round 2 | Claude Code | claude-haiku-5-5 | 3 | 6 | 110,788 | 76,861 | 3,389 | 5,088 | 192,743 |
| Cold reader say-back | Claude Code | claude-haiku-5-5 | 5 | 10 | 232,393 | 76,241 | 4,534 | 6,850 | 315,494 |
| OpenAI electricity ▸ Review: snack draft (critic, round 1) | Codex | gpt-6.2-sol | 22 | 177,362 | 2,552,704 | 0 | 2,530 | 22,083 | 2,752,149 |
| OpenAI electricity ▸ Review: snack draft (critic, round 2) | Codex | gpt-6.2-sol | 16 | 150,542 | 1,566,336 | 0 | 2,379 | 13,706 | 1,730,584 |
| **Subtotal claude-haiku-5-5** |  | **claude-haiku-5-5** | **11** | **22** | **453,907** | **230,456** | **12,408** | **17,838** | **702,223** |
| **Subtotal gpt-6.2-sol** |  | **gpt-6.2-sol** | **38** | **327,904** | **4,119,040** | **0** | **4,909** | **35,789** | **4,482,733** |
| **Total** |  |  | **231** | **328,298** | **43,993,299** | **919,886** | **88,343** | **254,045** | **45,495,528** |
<!-- Agent usage end -->

**How this was calculated.** Each row sums the token counts that the model's session file records for that instance (calls, uncached input, cached read, cache write, reasoning, output; total = input + cached read + cache write + output, with reasoning counted inside output). The script is `scripts/agent-usage.py` in the site repository; its raw output is `usage.json` in the data package. Sessions with no readable record are left out of the table, not estimated.
