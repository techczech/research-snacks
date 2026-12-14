// AI electricity calculator: arithmetic, wording and the share card. Pure functions (no DOM), so the
// client script, the build (share-card template) and tests all use the same code.
import { PRICES, RATES, PLANS, CALL, CALLS_PER_HOUR, CHAT_TOKENS, UNITS, BIG_FROM_WH, DEFAULT_MODEL, DEFAULT_PLAN,
  CAP_PENCE_NOW, CAP_PENCE_JAN, CAP_CHANGE, US_INDUSTRIAL_CENTS, ENERGY_BASE, type R, type Unit } from './data';
import ICONS from './icons.json';

export type Mode = 'chats' | 'hours' | 'sub' | 'tokens' | 'dollars';
export type State = {
  mode: Mode; model: string; chats: number; chatKind: 'fresh' | 'long'; hours: number; cph: number;
  tRead: number; tWrite: number; tIn: number; tOut: number; usd: number; profile: 'agent' | 'chat';
  plan: string; months: number; util: number; scenario: number;
};
export const newState = (): State => ({ mode: 'chats', model: DEFAULT_MODEL, chats: 10, chatKind: 'fresh', hours: 1, cph: CALLS_PER_HOUR,
  tRead: 38.3, tWrite: 0.99, tIn: 0, tOut: 0.195, usd: 200, profile: 'agent', plan: DEFAULT_PLAN, months: 1, util: 80, scenario: 0 });

type Tokens = { read: number; write: number; inp: number; out: number };
export function tokWh(model: string, t: Tokens): R {
  const [p, i, o] = PRICES[model]; const r = RATES[p];
  return [0, 1, 2].map(k => t.read * i * 0.1 / 1e6 * r.read[k] + t.write * i * 1.25 / 1e6 * r.write[k] + t.inp * i / 1e6 * r.inp[k] + t.out * o / 1e6 * r.out[k]) as R;
}
export const planUsd = (s: State, k = 0) => { const p = PLANS[s.plan]; return p.price * p.mult[k] * s.months * s.util / 100; };
export const perDollar = (s: State): R => RATES[PRICES[s.model][0]][s.profile === 'agent' ? 'agentUsd' : 'chatUsd'];
/** Central, low and high Wh for the state (90% interval of the rates). */
export function compute(s: State): R {
  if (s.mode === 'chats') { const c = CHAT_TOKENS[s.chatKind]; return tokWh(s.model, { read: 0, write: 0, inp: c.inp * s.chats, out: c.out * s.chats }); }
  if (s.mode === 'hours') return tokWh(s.model, CALL).map(x => x * s.hours * s.cph) as R;
  if (s.mode === 'tokens') return tokWh(s.model, { read: s.tRead * 1e6, write: s.tWrite * 1e6, inp: s.tIn * 1e6, out: s.tOut * 1e6 });
  const usd = s.mode === 'sub' ? planUsd(s) : s.usd;
  return perDollar(s).map(x => x * usd) as R;
}
/** Scenario −100 (lean: low end) … 0 (central) … +100 (heavy: high end), interpolated on a log scale. */
export const atScenario = ([c, lo, hi]: R, t: number) => c <= 0 ? 0 : t >= 0 ? c * Math.pow(hi / c, t / 100) : c * Math.pow(lo / c, -t / 100);
export const scenarioLabel = (t: number) => t === 0 ? 'central estimate' : t <= -100 ? 'lean end of the range' : t >= 100 ? 'heavy end of the range' : t < 0 ? 'leaner than central' : 'heavier than central';

// ---------- numbers and words ----------
export const fmt = (x: number) => x >= 100 ? Math.round(x).toLocaleString('en-GB') : x >= 10 ? x.toFixed(0) : x >= 1 ? String(+x.toFixed(1)) : x >= 0.01 ? String(+x.toFixed(2)) : x > 0 ? String(Number(x.toPrecision(1))) : '0';
export const energy = (wh: number) => wh >= 1000 ? fmt(wh / 1000) + ' kWh' : fmt(wh) + ' Wh';
const cap = () => Date.now() >= CAP_CHANGE ? CAP_PENCE_JAN : CAP_PENCE_NOW;
const money = (units: number, big: string, small: string) => units >= 100 ? big + (units / 100).toLocaleString('en-GB', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) : units >= 1 ? (units >= 10 ? Math.round(units) : units.toFixed(1)) + small : 'less than ' + (small === 'p' ? '1p' : '1 cent');
export const costLine = (wh: number) => `At home this electricity would cost ${money(wh / 1000 * cap(), '£', 'p')} (UK price cap, ${cap()}p a kWh); a data centre paying the US industrial average (${US_INDUSTRIAL_CENTS} cents) pays ${money(wh / 1000 * US_INDUSTRIAL_CENTS, '$', ' cents')}.`;
export const capPence = cap;

/** Duration in words for a number of seconds, or null when under a second. */
export function duration(sec: number): [string, string] | null {
  if (sec >= 7200) return [fmt(sec / 3600), 'hours'];
  if (sec >= 3600) return [fmt(sec / 3600), fmt(sec / 3600) === '1' ? 'hour' : 'hours'];
  if (sec >= 120) return [fmt(sec / 60), 'minutes'];
  if (sec >= 60) return [fmt(sec / 60), fmt(sec / 60) === '1' ? 'minute' : 'minutes'];
  if (sec >= 1) return [fmt(sec), fmt(sec) === '1' ? 'second' : 'seconds'];
  return null;
}
export type Phrase = { n: string; t: string; count: number; scaleUnit: string };
/** How many of a unit the energy is, in words, or null if too small to read (under 1/100 of a unit or a second). */
export function phrase(u: Unit, wh: number): Phrase | null {
  const n = wh / u.wh;
  if (u.kind === 'hour' || u.kind === 'minute') {
    const sec = n * (u.kind === 'hour' ? 3600 : 60); const d = duration(sec); if (!d) return null;
    const div = d[1].startsWith('hour') ? 3600 : d[1].startsWith('minute') ? 60 : 1;
    return { n: d[0], t: `${d[1]} ${u.of}`, count: sec / div, scaleUnit: d[1].replace(/s$/, '') };
  }
  if (u.kind === 'dist') {
    if (n >= 1) return { n: fmt(n), t: (fmt(n) === '1' ? 'mile' : 'miles') + ' in an electric car', count: n, scaleUnit: 'mile' };
    const m = n * 1609.344; return m >= 1 ? { n: fmt(m), t: (fmt(m) === '1' ? 'metre' : 'metres') + ' in an electric car', count: m, scaleUnit: 'metre' } : null;
  }
  if (n >= 1) return { n: fmt(n), t: fmt(n) === '1' ? u.one! : u.many!, count: n, scaleUnit: u.short || u.one! };
  if (n >= 0.1) return { n: fmt(n), t: 'of a ' + u.one!, count: n, scaleUnit: u.short || u.one! };
  if (n >= 0.01) return { n: '1/' + fmt(1 / n), t: 'of a ' + u.one!, count: n, scaleUnit: u.short || u.one! };
  return null;
}
const U = Object.fromEntries(UNITS.map(u => [u.k, u]));
/** The lead comparison: charging an electric car (full charges, or miles, or metres for small amounts). */
export function lead(wh: number): { u: Unit; p: Phrase } {
  const c = wh / U.evCharge.wh;
  if (c >= 0.1) return { u: U.evCharge, p: { n: fmt(c), t: fmt(c) === '1' ? U.evCharge.one! : U.evCharge.many!, count: c, scaleUnit: 'charge' } };
  return { u: U.evMile, p: phrase(U.evMile, wh) || { n: 'under 1', t: 'metre in an electric car', count: 0, scaleUnit: 'metre' } };
}
/** Comparison rows after the lead, in the fixed order of UNITS; large units only from 1 kWh up. */
export function rows(wh: number) {
  return UNITS.filter(u => u.k !== 'evCharge' && u.k !== 'evMile' && (!u.big || wh >= BIG_FROM_WH))
    .map(u => ({ u, p: phrase(u, wh) })).filter((x): x is { u: Unit; p: Phrase } => !!x.p);
}
/** One icon stands for a power of ten, so a row never has more than ten icons. */
export function pictoScale(count: number) { let scale = 1; while (count / scale > 10) scale *= 10; return scale; }

// ---------- icons ----------
const ICON = ICONS as Record<string, string>;
export const iconSvg = (name: string, cls = 'aie-i') => `<svg class="${cls}" viewBox="0 0 24 24" aria-hidden="true">${ICON[name] || ''}</svg>`;
const iconAt = (name: string, x: number, y: number, s: number, col: string) => `<svg x="${x}" y="${y}" width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="${col}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${ICON[name]}</svg>`;

// ---------- describing the input (for the share card) ----------
export function describe(s: State): string {
  const per = s.mode === 'chats' ? `${fmt(s.chats)} ${s.chats === 1 ? 'chat' : 'chats'}${s.chatKind === 'long' ? ' in a long conversation' : ''}`
    : s.mode === 'hours' ? `${fmt(s.hours)} ${s.hours === 1 ? 'hour' : 'hours'} of a coding agent`
    : s.mode === 'sub' ? `${s.plan.replace(/ \(.*\)$/, '')}, ${fmt(s.months)} ${s.months === 1 ? 'month' : 'months'} at ${fmt(s.util)}% of its limit`
    : s.mode === 'tokens' ? `${fmt(s.tRead + s.tWrite + s.tIn + s.tOut)} million tokens` : `$${fmt(s.usd)} of API use`;
  return `${per} · ${s.model}`;
}

// ---------- share card (C2, 1200 × 630) ----------
// Fixed rows so the web card and the agent's card match: mugs of tea, streaming time, and heater hours (1 kWh up) or slices of toast.
export const CARD_W = 1200, CARD_H = 630;
const SERIF = "'Source Serif 4',Georgia,'Times New Roman',serif", SANS = "Inter,'Helvetica Neue',Arial,sans-serif";
const CC = { bg: '#fbfaf7', fg: '#1d2433', mut: '#626e83', pri: '#202f61', card: '#f6f5f1', bd: '#e8e2d9', car: '#1f5f8b', row: ['#a8650f', '#2f7a55', '#2b7f7d'] };
const esc = (t: string) => String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
export function wrap(t: string, max: number): string[] { const lines: string[] = []; let l = ''; for (const w of t.split(' ')) { if ((l + ' ' + w).trim().length > max && l) { lines.push(l.trim()); l = w; } else l += ' ' + w; } lines.push(l.trim()); return lines; }
export type CardText = { lead: string[]; energy: string; who: string; note: string; rows: { icon: string; n: string; t: string }[] };
export function cardText(s: State, wh: number): CardText {
  const L = lead(wh); const fixed = ['mug', 'stream', wh >= BIG_FROM_WH ? 'heater' : 'toast'];
  const rs = fixed.map(k => { const p = phrase(U[k], wh); return { icon: U[k].icon, n: p ? p.n : 'under 1/100', t: p ? p.t : 'of a ' + (U[k].one || U[k].of!.replace(/^of an? /, '')) }; });
  return { lead: wrap(`${L.p.n} ${L.p.t}`, 15).slice(0, 3), energy: `${energy(wh)} in the data centre`, who: describe(s),
    note: s.scenario === 0 ? 'Central estimate' : `Scenario: ${scenarioLabel(s.scenario)}`, rows: rs };
}
/** The card as standalone SVG (system fonts, icons inlined), so it renders the same in a browser canvas or a converter. */
export function cardSvg(d: CardText, ids = false): string {
  const id = (k: string) => ids ? ` id="${k}"` : '';
  const leadIcon = /metre|mile/.test(d.lead.join(' ')) ? 'route' : 'car';
  const y0 = 262 + (Math.max(1, d.lead.filter(Boolean).length) - 1) * 56; const who = wrap(d.who, 32).slice(0, 2);
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${CARD_W} ${CARD_H}" width="${CARD_W}" height="${CARD_H}" role="img" aria-label="${esc(d.lead.join(' ') + ', ' + d.energy)}">
<rect width="${CARD_W}" height="${CARD_H}" fill="${CC.bg}"/><rect width="480" height="${CARD_H}" fill="${CC.card}"/>
<text x="60" y="82" font-family="${SANS}" font-size="26" font-weight="700" fill="${CC.mut}">My AI's electricity</text>
${iconAt(leadIcon, 60, 116, 96, CC.car)}
${[0, 1, 2].map(i => `<text${id('lead' + (i + 1))} x="60" y="${262 + i * 56}" font-family="${SERIF}" font-size="46" font-weight="700" fill="${CC.pri}">${esc(d.lead[i] || '')}</text>`).join('')}
<text${id('energy')} x="60" y="${y0 + 52}" font-family="${SANS}" font-size="28" fill="${CC.fg}">${esc(d.energy)}</text>
${[0, 1].map(i => `<text${id('who' + (i + 1))} x="60" y="${y0 + 92 + i * 30}" font-family="${SANS}" font-size="22" fill="${CC.mut}">${esc(who[i] || '')}</text>`).join('')}
<text${id('note')} x="60" y="${y0 + 162}" font-family="${SANS}" font-size="21" fill="${CC.mut}">${esc(d.note)}</text>
<text x="540" y="100" font-family="${SERIF}" font-size="40" font-weight="700" fill="${CC.fg}">That is also</text>
${d.rows.map((r, i) => { const y = 200 + i * 118; return iconAt(r.icon, 540, y - 50, 64, CC.row[i]) + `<text${id('row' + (i + 1) + 'n')} x="626" y="${y - 6}" font-family="${SANS}" font-size="46" font-weight="700" fill="${CC.fg}">${esc(r.n)}</text><text${id('row' + (i + 1) + 't')} x="626" y="${y + 32}" font-family="${SANS}" font-size="27" fill="${CC.mut}">${esc(r.t)}</text>`; }).join('')}
<line x1="540" x2="1140" y1="548" y2="548" stroke="${CC.bd}" stroke-width="2"/>
<text x="540" y="590" font-family="${SANS}" font-size="25" font-weight="700" fill="${CC.pri}">${esc(ENERGY_BASE.replace('https://', ''))}</text>
</svg>`;
}
