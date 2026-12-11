# AI electricity page: design round 1 (mock-up), 10 Dec 2026

FOR AGENTS. Status: mock-up deployed as a branch preview, awaiting Dominik's approval. Nothing beyond the mock-up is to be built until he approves.

## Route

`/ai-electricity/` as a top-level Astro page (`src/pages/ai-electricity.astro`), like `/about/` and `/data-sources/`. Why: it gets the site header, footer, theme and citation block, a Markdown counterpart (`/ai-electricity/index.md`), a sitemap entry and an `llms.txt` line. `/tools/` is the folder for copied iframe assets (`scripts/assets/tools/`), which get no layout, no sitemap and no Markdown counterpart, so the page does not go there. The example report does, because it is an iframe asset.

- Method prompt, canonical: `content/ai-electricity/method.md`; served raw at `/ai-electricity/method.md` (through `src/pages/[...page].md.ts`).
- Example report: `scripts/assets/tools/ai-electricity-report-example/index.html` → `/tools/ai-electricity-report-example/`.

## Journeys

1. A visitor wants their own figure: copy the one-line prompt → paste into their agent → agent fetches the method, asks period/tools/bill type, reads counts, writes the report file. Right when: the visitor never has to understand token types to get a number.
2. A visitor's agent has no web access, or they use a chat app: copy the whole method, or open the raw .md.
3. A visitor with no logs to hand: the illustration calculator, presets first.
4. A sceptic: units section and rates table, links to the estimate snack and the calculator's own snack.
5. An agent arriving cold: `llms.txt` → `/ai-electricity/method.md`.

## Surfaces and states drawn

- Prompt block: default; Copied (button label for 1.5 s). Not drawn: clipboard refused (silently does nothing; full build shows a select-the-text fallback).
- Method preview: collapsed (default); expanded.
- Example report iframe: loaded. Not drawn: blocked iframe (the full-page link below covers it).
- Calculator presets: One chat (default, typical 0.33 Wh), An hour of coding agent, A $200 month.
- Calculator modes: chats (typical/average), agent hours (hours × calls/hour, default 235 measured), token bill, dollars (API bill/subscription; agent/chat profile). Subscription shows a warning and "at least".
- Output: under one mug ("N of these make one mug of tea"); one or more mugs; Wh vs kWh switch; range bar; ladder.
- Model picker disabled in chats mode (chat figures are fleet-wide OpenAI figures).

## Units (Dominik, 10 Dec)

"Tea and toast" = 26 Wh (a mug of tea or a slice of toast). "Stream and scones" = minutes of streaming, 1.3 Wh/min (IEA 77 Wh/h, 2019, device + network + data centre). Names live in one `UNITS` constant in the page script.

## What this round does not settle

- The final visual treatment (cards vs plain sections), and whether the example report sits in an iframe or as a screenshot linking to it.
- The snack entry `2026-12-10-ai-electricity-calculator` is not written yet; the page links to its future URL.
- Whether the calculator's dollar-profile rates (agent 28 / chat 50 Wh per Anthropic dollar, OpenAI 45/80, others 42/75) stay or the dollars mode asks for a token split.
- Ladder items beyond the two named units (microwave, shower, LED) — sources partly checked; EV mile and phone charge left out as unchecked.
- Codex and Gemini CLI field names in the method were checked on one log each on this machine (Codex) or not at all (Gemini CLI); a Gemini run is needed before publishing.
