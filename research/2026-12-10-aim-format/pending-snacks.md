# Aim, background and finding for two unmerged snacks

Drafts in the aim/finding format for two snacks whose pages sit on other branches. The page files themselves are unchanged. Each block is written in the frontmatter style the entries use, ready to replace the `claim`, `claim_source` and `verdict` fields when the format change reaches those branches.

## 2026-12-09-search-smuggling

```yaml
aim: "Apply Dan Shapiro's idea of search smuggling to the agents that build Research Snacks: how often did they type a guessed value into a web search before finding it in data, did any guess reach a published page, and what should the agents do differently. A trial log of calculations for one published snack carries the same question from searches to analysis. Shapiro's own numbers are not rechecked."
prompted_by: {title: "Dan Shapiro, Search smuggling (8 December 2026)", url: "https://www.danshapiro.com/blog/2026/12/search-smuggling/", background: "On 8 December 2026 Dan Shapiro described what he calls search smuggling: “guessing an answer, then searching for websites that support your guess.” He noticed it when ChatGPT gave an improbable $250 for the 95th percentile of therapists' hourly rates in the Seattle area, and its search queries turned out to hold dollar amounts. In his test of 11 models, 579 of 1,075 runs put a price into a search. His advice is “Check what it typed into the search box.”"}
finding: "22 of 1,022 web searches (2.2%) in 38 Research Snacks build sessions put a value nobody had supplied into the query, most of them in two sessions. Of the 20 from published snacks, none of the guessed values appears among the published article figures checked, except one that matches a figure in the published data package; the audit cannot show whether a guess steered which source was chosen. The build instructions now require a full log of searches and calculations, and a note under every figure saying how it was calculated. The trial calculation log for the Czech snack found choices on that page that had been made after seeing the results."
```

## 2026-12-09-openai-water-electricity

```yaml
aim: "Compare the estimate of AI electricity we made on 2 December from API prices, about 2.1 watt-hours for a 500-token answer from Claude Opus 5.5, with OpenAI's measured figures for ChatGPT and Codex. Then work out what the electricity in a query costs, how it compares with hardware in a model of one GPU server, and whether OpenAI's paper can say anything about any model's margin."
prompted_by: {title: "OpenAI, Inference Water and Energy Use (9 December 2026)", url: "https://cdn.openai.com/pdf/inference-energy-and-water-use.pdf", background: "On 9 December 2026 OpenAI published a technical paper, Inference Water and Energy Use, with a post summarising it. It reports the electricity and water used by ChatGPT and Codex queries in July 2026: 0.33 watt-hours for the median query and 2.9 for the mean. A week earlier, for a talk to engineers, we had estimated AI electricity by working backwards from the API price, so the paper gave published figures to set that estimate against."}
finding: "Partly. The estimate is in the right range: 2.1 watt-hours for a 500-token answer sits between OpenAI's median query (0.33) and mean (2.9). But the paper has no figures per model or per token, so it cannot test the estimate, and the comparison moves with the assumed answer length. A median query's electricity costs about 0.003 US cents, hardware in the server model costs far more than its electricity, and no model's margin can be worked out from the paper."
```
