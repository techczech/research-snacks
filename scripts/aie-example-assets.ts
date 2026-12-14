// Regenerate the AI electricity calculator's example report and example share picture from the calculator's own
// units and wording (src/lib/aie), so they never drift from the calculator. Week figures: research-snacks-data
// snacks/2026-12-10-ai-electricity-calculator/expected/ (week-summary, week-by-token-type, week-by-model).
//   bun scripts/aie-example-assets.ts
import { chromium } from 'playwright-core';
import { existsSync, writeFileSync } from 'node:fs';
import { homedir } from 'node:os';
import { join } from 'node:path';
import { energy, fmt, lead, rows, pictoScale, cardSvg, wrap, phrase, costLine, CARD_W, CARD_H } from '../src/lib/aie/engine';
import { UNITS, ENERGY_BASE, COMMUTE } from '../src/lib/aie/data';
import ICONS from '../src/lib/aie/icons.json';
const OUT = join(import.meta.dir, 'assets/tools/ai-electricity-report-example');
const W = { wh: 85500, lo: 27400, hi: 259900, calls: 31945, agentH: 136.1, wallH: 67.6, usd: 3392.08, perDay: 12200, perHour: [629, 201, 1910], perCall: [2.68, 0.86, 8.13] };
const TYPES = [['Cache read', 5201.2, 1960.06, 39.2, 45.8], ['Cache write', 135.0, 956.92, 20.2, 23.6], ['Output', 26.5, 473.03, 26.0, 30.4], ['Uncached input', 0.5, 2.06, 0.1, 0.1]] as const;
const MODELS = [['Claude Opus 5.5', 25559, 2837.17, 70.67], ['Claude Sonnet 5.5', 5392, 332.90, 9.19], ['Claude Fable 5.2', 646, 221.04, 5.63], ['Claude Haiku 5.5', 348, 0.96, 0.03]] as const;
const U = Object.fromEntries(UNITS.map(u => [u.k, u]));
const ic = (n: string) => `<svg class="i" viewBox="0 0 24 24" aria-hidden="true">${(ICONS as any)[n]}</svg>`;
const say = (wh: number, k: string) => { const p = phrase(U[k], wh); return p ? `${p.n} ${p.t}` : '–'; };
const usd = (x: number) => '$' + x.toLocaleString('en-GB', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const L = lead(W.wh);
const picto = [{ u: L.u, p: L.p }, ...rows(W.wh)].map(({ u, p }) => { const sc = pictoScale(p.count); const q = p.count / sc; const full = Math.floor(q); const part = q - full;
  return `<li><div class="row">${ic(u.icon).repeat(full)}${part > 0.04 ? `<span class="pi"><span style="width:${(part * 100).toFixed(0)}%">${ic(u.icon)}</span>${ic(u.icon).replace('class="i"', 'class="i ghost"')}</span>` : ''}</div><div class="lbl"><span><b>${p.n}</b> ${p.t}</span><span>one icon = ${fmt(sc)}</span></div></li>`; }).join('\n');
const html = `<!doctype html>
<html lang="en-GB">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="color-scheme" content="light dark">
<title>AI electricity: one week of Claude Code use, December 2026</title>
<style>
:root{--bg:#fbfaf7;--fg:#1d2433;--mut:#5c6678;--card:#f2f1ec;--bd:#e3ddd2;--c1:#1f5f8b;--c2:#3e9c9a;--c3:#e0a030;--c4:#8b95a7;--accent:#1f5f8b}
@media (prefers-color-scheme:dark){:root{--bg:#14171f;--fg:#e6e8ee;--mut:#a0a9ba;--card:#1d2230;--bd:#2e3547;--c1:#5ea8dc;--c2:#5cc2bf;--c3:#f0b44a;--c4:#8b95a7;--accent:#7fb6e6}}
*{box-sizing:border-box}
body{margin:0;background:var(--bg);color:var(--fg);font:16px/1.5 system-ui,-apple-system,"Segoe UI",sans-serif}
main{max-width:760px;margin:0 auto;padding:20px 16px 40px}
.kicker{color:var(--mut);font-size:.9rem;margin:0}
.big{font-size:clamp(2rem,7vw,3rem);font-weight:750;line-height:1.1;margin:.2em 0 .15em;color:var(--accent)}
.sub{font-size:1.1rem;margin:0 0 .8em}
h2{font-size:1.1rem;margin:1.8em 0 .5em}
.panel{background:var(--card);border:1px solid var(--bd);border-radius:10px;padding:14px 16px}
svg text{fill:var(--fg);font:13px system-ui,sans-serif}
svg .mut{fill:var(--mut)}
.legend{display:flex;flex-wrap:wrap;gap:6px 16px;margin:8px 0 0;padding:0;list-style:none;font-size:.9rem}
.legend i{display:inline-block;width:12px;height:12px;border-radius:2px;margin-right:6px;vertical-align:-1px}
.picto{list-style:none;margin:0;padding:0}
.picto li{padding:8px 0;border-bottom:1px solid var(--bd)}
.picto li:last-child{border-bottom:0}
.picto .row{display:flex;flex-wrap:wrap;gap:2px;color:var(--c1)}
.i{width:24px;height:24px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}
.pi{position:relative;display:inline-block;width:24px;height:24px}.pi>span{position:absolute;inset:0;overflow:hidden}.pi .ghost{opacity:.2}
.picto .lbl{display:flex;justify-content:space-between;gap:12px;font-size:.95rem}
.picto .lbl span:last-child{color:var(--mut);font-size:.85rem;white-space:nowrap}
table{width:100%;border-collapse:collapse;font-size:.95rem}
th,td{padding:6px 8px;border-bottom:1px solid var(--bd);text-align:left}
td.n,th.n{text-align:right;font-variant-numeric:tabular-nums}
.tw{overflow-x:auto}
.how{font-size:.92rem;color:var(--mut)}
.how b{color:var(--fg)}
.say{font-size:1.05rem}
.share img{display:block;width:100%;height:auto;border-radius:8px;border:1px solid var(--bd)}
</style>
</head>
<body>
<main>
<p class="kicker">One week of Dominik's Claude Code use in December 2026 · example report written by an agent from usage counts</p>
<p class="big">≈ ${L.p.n} ${L.p.t}</p>
<p class="sub">${energy(W.wh)} in the data centre (${energy(W.lo)} to ${energy(W.hi)}) · ${say(W.wh, 'mug')} · ${say(W.wh, 'stream')}</p>
<p class="sub">${costLine(W.wh)}</p>

<p class="say">In one week, Claude Code agents made ${W.calls.toLocaleString('en-GB')} calls over ${Math.round(W.agentH)} agent hours (${Math.round(W.wallH)} hours of wall-clock time, with agents often running side by side). At list prices that work would cost ${usd(W.usd).replace(/\\.\\d\\d$/, '')}. It took about ${energy(W.wh)} in the data centre, with a 90% range of ${energy(W.lo)} to ${energy(W.hi)}: about ${L.p.n} ${L.p.t} (${fmt(W.lo / 70000)} to ${fmt(W.hi / 70000)}), ${say(W.wh, 'commute')}, or ${say(W.wh, 'mug')}. Most of it came from re-reading and writing cached context, not from writing answers.</p>

<h2>Picture to share</h2>
<p class="share"><a href="share-example.png"><img src="share-example.png" width="1200" height="630" alt="${L.p.n} ${L.p.t}: ${energy(W.wh)} in the data centre, one week of Claude Code."></a></p>
<p class="how">Saved next to this report as a PNG (1200 × 630), for a post or a slide.</p>

<h2>How sure is this?</h2>
<div class="panel">
<svg viewBox="0 0 640 86" width="100%" role="img" aria-label="Range: low ${energy(W.lo)}, central ${energy(W.wh)}, high ${energy(W.hi)}, on a log scale from 10 to 1,000 kWh">
 <line x1="20" y1="40" x2="620" y2="40" stroke="var(--bd)" stroke-width="10" stroke-linecap="round"/>
 <line x1="151" y1="40" x2="444" y2="40" stroke="var(--c2)" stroke-width="10" stroke-linecap="round"/>
 <circle cx="300" cy="40" r="11" fill="var(--c1)" stroke="var(--bg)" stroke-width="3"/>
 <text x="151" y="70" text-anchor="middle">27</text><text x="300" y="22" text-anchor="middle" font-weight="700">${energy(W.wh)}</text><text x="444" y="70" text-anchor="middle">260</text>
 <text x="20" y="70" class="mut">10</text><text x="620" y="70" text-anchor="end" class="mut">1,000 kWh</text>
</svg>
<p class="how">Log scale. The band is the 90% interval from the electricity-per-dollar rates; the dot is the central estimate.</p>
</div>

<h2>Where it went</h2>
<div class="panel">
<svg viewBox="0 0 640 48" width="100%" role="img" aria-label="Cache read 46%, output 30%, cache write 24%, uncached input under 1%">
 <rect x="0" y="6" width="293" height="36" fill="var(--c1)"/><rect x="293" y="6" width="151" height="36" fill="var(--c2)"/><rect x="444" y="6" width="196" height="36" fill="var(--c3)"/>
 <text x="12" y="30" style="fill:#fff">46%</text><text x="305" y="30" style="fill:#fff">24%</text><text x="456" y="30" style="fill:#1d2433">30%</text>
</svg>
<ul class="legend"><li><i style="background:var(--c1)"></i>Cache read 39.2 kWh</li><li><i style="background:var(--c2)"></i>Cache write 20.2 kWh</li><li><i style="background:var(--c3)"></i>Output 26.0 kWh</li><li><i style="background:var(--c4)"></i>Uncached input 0.1 kWh</li></ul>
</div>

<h2>What ${energy(W.wh)} is</h2>
<div class="panel"><ul class="picto">
${picto}
</ul></div>
<p class="how">A week of commuting is ${COMMUTE.tripsPerWeek} one-way trips of ${COMMUTE.milesPerTrip} miles by electric car (an assumption). The AI figures count the data centre only; the household comparisons count the appliance only, and streaming also counts the screen and the network.</p>

<h2>Per day, hour and call</h2>
<div class="tw"><table>
<thead><tr><th></th><th class="n">Central</th><th class="n">Range</th><th class="n">Mugs of tea</th><th class="n">Streaming</th></tr></thead>
<tbody>
<tr><td>Per day</td><td class="n">${energy(W.perDay)}</td><td class="n">3.9–37 kWh</td><td class="n">${fmt(W.perDay / U.mug.wh)}</td><td class="n">${fmt(W.perDay / U.stream.wh / 60)} h</td></tr>
<tr><td>Per agent hour</td><td class="n">${energy(W.perHour[0])}</td><td class="n">201–1,910 Wh</td><td class="n">${fmt(W.perHour[0] / U.mug.wh)}</td><td class="n">${fmt(W.perHour[0] / U.stream.wh / 60)} h</td></tr>
<tr><td>Per call</td><td class="n">${energy(W.perCall[0])}</td><td class="n">0.86–8.1 Wh</td><td class="n">${fmt(W.perCall[0] / U.mug.wh)}</td><td class="n">${fmt(W.perCall[0] / U.stream.wh)} min</td></tr>
</tbody></table></div>
<p class="how">235 calls per agent hour (136 agent hours); 472 calls per wall-clock hour (68 hours).</p>

<h2>By token type</h2>
<div class="tw"><table>
<thead><tr><th>Type</th><th class="n">Tokens (m)</th><th class="n">List price</th><th class="n">kWh</th><th class="n">Share</th><th class="n">Mugs of tea</th></tr></thead>
<tbody>
${TYPES.map(([t, tok, d, k, sh]) => `<tr><td>${t}</td><td class="n">${tok.toLocaleString('en-GB', { maximumFractionDigits: 1 })}</td><td class="n">${usd(d)}</td><td class="n">${k.toFixed(1)}</td><td class="n">${sh}%</td><td class="n">${fmt(k * 1000 / U.mug.wh)}</td></tr>`).join('\n')}
<tr><td><b>Total</b></td><td class="n"></td><td class="n"><b>${usd(W.usd)}</b></td><td class="n"><b>85.5</b></td><td class="n"></td><td class="n"><b>${fmt(W.wh / U.mug.wh)}</b></td></tr>
</tbody></table></div>

<h2>By model</h2>
<div class="tw"><table>
<thead><tr><th>Model</th><th class="n">Calls</th><th class="n">List price</th><th class="n">kWh</th><th class="n">Mugs of tea</th></tr></thead>
<tbody>
${MODELS.map(([m, c, d, k]) => `<tr><td>${m}</td><td class="n">${c.toLocaleString('en-GB')}</td><td class="n">${usd(d)}</td><td class="n">${k >= 1 ? k.toFixed(1) : k.toFixed(2)}</td><td class="n">${fmt(k * 1000 / U.mug.wh)}</td></tr>`).join('\n')}
</tbody></table></div>

<h2>How this was calculated</h2>
<p class="how"><b>How this was calculated.</b> The agent read the usage counts (model, time, token counts) from Claude Code session logs for the 7 days to 10 December 2026, 22:50 UK time, without opening any message text. Each response was counted once. Tokens were priced at Anthropic list prices of 10 December 2026 (cache read 0.1× input; cache write 1.25× or 2× input for the 5-minute or 1-hour cache; for electricity every cache write counts at 1.25×, because the 1-hour premium pays for storage time, not computing) and converted with the Research Snacks rates for Anthropic: 55 Wh per output dollar, 38 per input dollar, 33 per cache-write dollar and 20 per cache-read dollar, with 90% intervals. Active time counts gaps of 5 minutes or less between calls in each session. Electricity is counted from tokens processed, so time agents spend waiting on tools adds nothing. Not counted: Codex, Gemini and chat-app use. Method: ${ENERGY_BASE.replace('https://', '')}/method.md</p>
</main>
</body>
</html>
`;
writeFileSync(join(OUT, 'index.html'), html);
// Example share picture: the same card the calculator downloads, for this week.
const svg = cardSvg({ lead: wrap(`${L.p.n} ${L.p.t}`, 15), energy: `${energy(W.wh)} in the data centre`, who: 'One week of Claude Code · mostly Claude Opus 5.5 · 3–10 Dec 2026', note: 'Central estimate (27 to 260 kWh)',
  rows: [{ icon: 'coffee', ...pick('mug') }, { icon: 'tv', ...pick('stream') }, { icon: 'heater', ...pick('heater') }] });
function pick(k: string) { const p = phrase(U[k], W.wh)!; return { n: p.n, t: p.t }; }
const exe = process.env.CHROMIUM || join(homedir(), 'Library/Caches/ms-playwright/chromium_headless_shell-1228/chrome-headless-shell-mac-arm64/chrome-headless-shell');
const b = await chromium.launch({ headless: true, ...(existsSync(exe) ? { executablePath: exe } : {}) });
const pg = await b.newPage({ viewport: { width: CARD_W, height: CARD_H } });
await pg.setContent(`<html><body style="margin:0">${svg}</body></html>`);
await pg.locator('svg').first().screenshot({ path: join(OUT, 'share-example.png') });
await b.close();
console.log('wrote example report and share-example.png');
