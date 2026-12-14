// AI electricity calculator: the one place for its numbers. Used by the web calculator (client script),
// the page's reference tables, the share card and the share-card template for agents.
// Keep the data package in step: research-snacks-data/snacks/2026-12-10-ai-electricity-calculator/data/everyday-units.csv
// (same keys and Wh values; code/reproduce.py reads it) and the units table in content/ai-electricity/method.md.

export const ENERGY_BASE = 'https://energycalculator.semanticmachines.fyi';
export const SNACKS_BASE = 'https://researchsnacks.semanticmachines.fyi';
export const ESTIMATE_SNACK = `${SNACKS_BASE}/2026-12-09-openai-water-electricity/`;
export const TOOL_SNACK = `${SNACKS_BASE}/2026-12-10-ai-electricity-calculator/`;

export type R = [number, number, number]; // central, low, high (90% interval)

// List prices, US dollars per million tokens (input, output), checked 10 December 2026.
export const PRICES: Record<string, ['anthropic' | 'openai' | 'other', number, number]> = {
  'Claude Fable 5.2': ['anthropic', 8, 40], 'Claude Opus 5.5': ['anthropic', 4, 20], 'Claude Sonnet 5.5': ['anthropic', 2, 10], 'Claude Haiku 5.5': ['anthropic', 0.1, 0.5],
  'Gemini 4 Carbon': ['other', 4, 20], 'Gemini 4 Neon': ['other', 3, 15], 'Gemini 4 Hydrogen': ['other', 1.5, 7.5], 'Gemini 3.8 Flash': ['other', 0.75, 3.75],
  'GPT-6.2 Astra': ['openai', 8, 40], 'GPT-6.2 Sol': ['openai', 2, 10], 'GPT-6.1 Terra': ['openai', 1, 5], 'GPT-6 Luna': ['openai', 0.1, 0.5], 'GPT-5.6 Sol': ['openai', 5, 30],
};
export const PROVIDER_NAME = { anthropic: 'Anthropic', openai: 'OpenAI', other: 'Google' } as const;
export const DEFAULT_MODEL = 'Claude Opus 5.5';

// Wh of data-centre electricity per list-price dollar, by token type (model council round 2, 10 December 2026).
export const RATES: Record<string, { out: R; inp: R; write: R; read: R; agentUsd: R; chatUsd: R }> = {
  anthropic: { out: [55, 20, 150], inp: [38, 12, 110], write: [33, 10, 100], read: [20, 6, 65], agentUsd: [25, 8, 80], chatUsd: [50, 18, 140] },
  openai: { out: [88, 32, 240], inp: [61, 19, 176], write: [53, 16, 160], read: [32, 10, 104], agentUsd: [40, 13, 128], chatUsd: [80, 29, 224] },
  other: { out: [82, 30, 225], inp: [57, 20, 165], write: [50, 17, 150], read: [30, 9, 100], agentUsd: [38, 12, 120], chatUsd: [75, 27, 210] },
};

// Subscriptions: price a month, published-estimate multiplier of API value (central, low, high), default model. Sources: the plans table.
export const PLANS: Record<string, { price: number; mult: R; model: string }> = {
  'Claude Pro ($20)': { price: 20, mult: [20, 10, 45], model: 'Claude Opus 5.5' },
  'Claude Max ($100)': { price: 100, mult: [20, 10, 45], model: 'Claude Opus 5.5' },
  'Claude Ultra ($200)': { price: 200, mult: [20, 10, 45], model: 'Claude Opus 5.5' },
  'ChatGPT Plus ($20)': { price: 20, mult: [13, 11, 15], model: 'GPT-6.2 Sol' },
  'ChatGPT Pro ($100)': { price: 100, mult: [8, 7, 15], model: 'GPT-6.2 Sol' },
  'ChatGPT Pro ($200)': { price: 200, mult: [24, 22, 29], model: 'GPT-6.2 Sol' },
};
export const DEFAULT_PLAN = 'Claude Ultra ($200)';

// Average tokens per agent call in Dominik's measured week (Claude Code, 3 to 10 December 2026).
export const CALL = { read: 162800, write: 4230, inp: 16, out: 830 };
export const CALLS_PER_HOUR = 235;

// Tokens in one chat exchange (units-evidence, unit 14): a new question about 300 in and 400 out;
// in a long conversation the history is re-read, about 3,500 in.
export const CHAT_TOKENS = { fresh: { inp: 300, out: 400 }, long: { inp: 3500, out: 400 } };
// OpenAI's reported figures per ChatGPT message (median, mean), shown as a reference point only.
export const OPENAI_CHAT_WH = { typical: 0.33, average: 2.9 };

// Electricity prices: Ofgem price cap (GB, Direct Debit) and US EIA industrial average (July 2026).
export const CAP_PENCE_NOW = 26.32, CAP_PENCE_JAN = 32.69, CAP_CHANGE = Date.UTC(2027, 0, 1);
export const US_INDUSTRIAL_CENTS = 9.77;

// Everyday units, biggest first. wh = Wh for one unit (count), one hour or one minute (time), one mile (dist).
// Sources and quotes: units-evidence (data package) and the units section of the page.
export const EV_MI_PER_KWH = 3.1; // at the wall: 303 Wh/mi at the battery (EV Database) plus about 7% charging loss (ADAC)
export const COMMUTE = { milesPerTrip: 10.5, tripsPerWeek: 5 }; // NTS0409 2024, car or van driver; trips a week assumed
export const COMMUTE_WEEK_WH = COMMUTE.milesPerTrip * COMMUTE.tripsPerWeek / EV_MI_PER_KWH * 1000;
export type Unit = {
  k: string; icon: string; wh: number; kind: 'count' | 'hour' | 'minute' | 'dist';
  one?: string; many?: string; of?: string; big?: boolean; short?: string; // short: the noun on the picture row's scale (one icon = 10 mugs)
};
export const UNITS: Unit[] = [
  { k: 'evCharge', icon: 'car', wh: 70000, kind: 'count', one: 'full charge of an electric car', many: 'full charges of an electric car', big: true, short: 'charge' },
  { k: 'commute', icon: 'briefcase', wh: COMMUTE_WEEK_WH, kind: 'count', one: 'week of commuting by electric car', many: 'weeks of commuting by electric car', big: true, short: 'week' },
  { k: 'heater', icon: 'heater', wh: 2000, kind: 'hour', of: 'of a 2 kW heater at full power', big: true },
  { k: 'oven', icon: 'cooking-pot', wh: 1000, kind: 'hour', of: 'of an electric oven', big: true },
  { k: 'wash', icon: 'washing-machine', wh: 800, kind: 'count', one: 'washing-machine load at 40 °C', many: 'washing-machine loads at 40 °C', short: 'load' },
  { k: 'evMile', icon: 'route', wh: 1000 / EV_MI_PER_KWH, kind: 'dist' },
  { k: 'airfryer', icon: 'wind', wh: 300, kind: 'count', one: 'air-fryer session', many: 'air-fryer sessions', short: 'session' },
  { k: 'projector', icon: 'projector', wh: 300, kind: 'hour', of: 'of a room projector' },
  { k: 'display', icon: 'monitor', wh: 180, kind: 'hour', of: 'of a large meeting-room display' },
  { k: 'shower', icon: 'shower-head', wh: 158, kind: 'minute', of: 'of an electric shower' },
  { k: 'mug', icon: 'coffee', wh: 26.5, kind: 'count', one: 'mug of tea', many: 'mugs of tea', short: 'mug' },
  { k: 'toast', icon: 'sandwich', wh: 25, kind: 'count', one: 'slice of toast', many: 'slices of toast', short: 'slice' },
  { k: 'microwave', icon: 'microwave', wh: 20, kind: 'minute', of: 'of a microwave' },
  { k: 'stream', icon: 'tv', wh: 1.28, kind: 'minute', of: 'of streaming video' },
];
export const BIG_FROM_WH = 1000; // large units (1 kWh or more each) join the comparisons from 1 kWh up

// Sources for the units section (checked against the source pages, 14 December 2026).
export const UNIT_SOURCES: { k: string; label: string; value: string; text: string; url: string; publisher: string }[] = [
  { k: 'evCharge', label: 'Full charge of an electric car', value: '70 kWh', publisher: 'IEA', url: 'https://www.iea.org/reports/global-ev-outlook-2026/electric-vehicle-batteries', text: 'the average battery of battery-electric cars in the EU in 2025, "close to 70 kWh". Charging losses (about 7%) are not included here; the miles figure includes them.' },
  { k: 'evMile', label: 'Mile in an electric car', value: '0.32 kWh', publisher: 'EV Database; ADAC', url: 'https://ev-database.org/uk/cheatsheet/energy-consumption-electric-car', text: 'average 303 Wh a mile at the battery across the cars listed, plus about 7% lost charging from a wallbox (ADAC measured under 7%): 3.1 miles per kWh from the wall.' },
  { k: 'commute', label: 'Week of commuting by electric car', value: `${(COMMUTE_WEEK_WH / 1000).toFixed(0)} kWh`, publisher: 'DfT National Travel Survey', url: 'https://assets.publishing.service.gov.uk/media/6a9ecd5ff36e1f225ecb7e8d/nts0409.ods', text: 'car drivers in England drove 631 miles on 60 commuting trips a person a year in 2024, averaged over everyone, including people who do not commute (table NTS0409), 10.5 miles a trip. We assume 5 one-way trips a week (a DfT study of 2013/14 found 5.7), so 52.5 miles at 3.1 miles per kWh.' },
  { k: 'heater', label: 'Hour of a 2 kW heater', value: '2 kWh', publisher: 'Which?', url: 'https://www.which.co.uk/news/article/cheap-electric-heaters-apTMt6P91fwW', text: '"Most electric heaters run at a maximum output of 2kW." At full power; a heater on its thermostat uses less.' },
  { k: 'oven', label: 'Hour of an electric oven', value: '1.0 kWh', publisher: 'Which?', url: 'https://www.which.co.uk/reviews/air-fryers/article/air-fryer-vs-oven-energy-cost-cooking-results-compared-aPpAt8D1Agy5', text: 'a built-in oven used 1.084 kWh for a 68-minute jacket potato and 1.157 kWh for a 76-minute roast chicken, preheating included.' },
  { k: 'wash', label: 'Washing-machine load at 40 °C', value: '0.8 kWh', publisher: 'eceee; Bosch', url: 'https://proceedings.eceee.org/docs/2015/7-187-15_Josephy.pdf', text: 'an EU review study assumed 0.57 kWh for an average 40 °C part load, plus 12% for a slightly fuller, warmer wash; a Bosch 9 kg washer uses 0.62 kWh for a 4 kg mixed load and 1.35 kWh for a full cotton load at 40 °C (consumption table). 0.8 kWh sits between a part load and a full one.' },
  { k: 'airfryer', label: 'Air-fryer session', value: '0.3 kWh', publisher: 'Which?', url: 'https://www.which.co.uk/reviews/air-fryers/article/air-fryer-vs-oven-energy-cost-cooking-results-compared-aPpAt8D1Agy5', text: 'chips in an air fryer took 23 minutes and 0.287 kWh, preheating included.' },
  { k: 'projector', label: 'Hour of a room projector', value: '0.30 kWh', publisher: 'Epson', url: 'https://files.support.epson.com/docid/cpd6/cpd63079/source/specifications/reference/plebl210w_265f/spex_electrical_plebl210w_l265f.html', text: 'a laser projector for meeting rooms draws 260 W in its normal mode; brighter models draw more.' },
  { k: 'display', label: 'Hour of a large meeting-room display', value: '0.18 kWh', publisher: 'Sharp NEC Display Solutions', url: 'https://www.sharpdisplays.eu/p/datasheet/en/datasheet/rp/e868.pdf', text: 'a 75-inch display draws 145 W and an 86-inch one 250 W; 0.18 kWh lies between the two, nearer the more common 75-inch size.' },
  { k: 'shower', label: 'Minute of an electric shower', value: '158 Wh', publisher: 'Triton Showers', url: 'https://www.tritonshowers.co.uk/showers-taps/electric-showers?p=2', text: 'electric showers rated "from 7.5kW to 10.5kW"; a 9.5 kW shower uses 158 Wh a minute.' },
  { k: 'mug', label: 'Mug of tea', value: '26.5 Wh', publisher: 'UK Tea & Infusions Association', url: 'https://www.tea.co.uk/news/article/join-the-smart-boil-campaign-and-help-save-the-planet', text: '"0.106 kWh energy required to heat one litre of water in a kettle"; "One mug of tea is 250ml". Only the water needed is boiled.' },
  { k: 'toast', label: 'Slice of toast', value: '25 Wh', publisher: 'Eco Cost Savings', url: 'https://ecocostsavings.com/toaster-wattage/', text: 'an energy monitor measured 0.05 kWh to toast 2 slices at the medium setting.' },
  { k: 'microwave', label: 'Minute of a microwave', value: '20 Wh', publisher: 'Sharp', url: 'https://www.manualslib.com/manual/655460/Sharp-R-247.html?page=38', text: 'an 800 W microwave draws 1.21 kW from the socket. The manual page blocks automated readers; the figure was read from a search index and agrees with other Sharp manuals (a 900 W model draws 1.45 kW).' },
  { k: 'stream', label: 'Minute of streaming video', value: '1.28 Wh', publisher: 'IEA', url: 'https://www.iea.org/commentaries/the-carbon-footprint-of-streaming-video-fact-checking-the-headlines', text: 'streaming "typically consumed around 0.077 kWh of electricity per hour" in 2019, counting the screen, the network and the data centre.' },
];
