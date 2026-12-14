// The share-card template for agents (method Step 8): the same card the web calculator draws, with placeholder text in
// elements that carry ids (lead1-3, energy, who1-2, note, row1n/row1t … row3n/row3t).
import { cardSvg } from '../../lib/aie/engine';
export function GET() {
  const svg = cardSvg({ lead: ['LEAD LINE 1', 'LEAD LINE 2', 'LEAD LINE 3'], energy: 'ENERGY in the data centre', who: 'WHAT WAS COUNTED · PERIOD', note: 'Central estimate',
    rows: [{ icon: 'coffee', n: 'N', t: 'mugs of tea' }, { icon: 'tv', n: 'N', t: 'hours of streaming video' }, { icon: 'heater', n: 'N', t: 'hours of a 2 kW heater at full power' }] }, true);
  return new Response(`<?xml version="1.0" encoding="UTF-8"?>\n<!-- AI electricity calculator share card, 1200 × 630. Replace the text of each element with an id; see ${'https://energycalculator.semanticmachines.fyi/method.md'} Step 8. -->\n` + svg, { headers: { 'Content-Type': 'image/svg+xml' } });
}
