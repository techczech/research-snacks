// Sharing for chart figures: an attribution footer inside every live Vega view (so the page, the copied PNG and the
// ⋯ menu's PNG and SVG all carry it), a phone-width layout that keeps the plot usable, and a "Copy image" button on every
// chart figure. Static PNGs get the same footer from scripts/stamp-charts.py; the button copies those when there is no
// live chart to render (infographic panels, or when the Vega libraries do not load).
import { toast } from './kit/toast';

export const SITE_NAME = 'Research Snacks';
export const AUTHOR = 'Dominik Lukeš';
export const SHORT_HOST = 'semanticmachines.fyi';
const FULL_HOST = 'researchsnacks.semanticmachines.fyi';
const FONT = 'Inter, system-ui, sans-serif';
const FONT_SIZE = 11;
/** Narrowest plot (px) a live chart may have; a chart whose labels leave less than this scrolls sideways instead. */
export const MIN_PLOT = 240;
/** Space vega-embed keeps beside a chart for its ⋯ menu. */
const MENU = 40;

/** Entry id from a chart spec URL such as /2026-12-05-slug/charts/1-name.vl.json. */
export const entryIdFromSpec = (specURL: URL) => specURL.pathname.split('/charts/')[0].split('/').filter(Boolean).at(-1) ?? '';

const textWidth = (() => {
  let ctx: CanvasRenderingContext2D | null = null;
  return (text: string, size = FONT_SIZE, weight = 'normal') => {
    ctx ??= document.createElement('canvas').getContext('2d');
    if (!ctx) return text.length * size * 0.6;
    ctx.font = `${weight} ${size}px ${FONT}`;
    return ctx.measureText(text).width;
  };
})();

/** The footer lines that fit `room`: one line if possible, else the address on its own line, else three lines. */
export function footerLines(code: string | undefined, id: string, room: number): string[] {
  const address = code ? `${SHORT_HOST}/${code}` : `${FULL_HOST}/${id}/`;
  const options = [[`${SITE_NAME} · ${AUTHOR} · ${address}`], [`${SITE_NAME} · ${AUTHOR} ·`, address], [`${SITE_NAME} ·`, `${AUTHOR} ·`, address]];
  return options.find(o => Math.max(...o.map(l => textWidth(l))) <= room) ?? options[2];
}

/** vega-embed `patch`: add the footer as a text mark whose text and position are signals set by placeAttribution. */
export function attributionPatch(spec: any, room: number, tight = false) {
  wrapTitle(spec, room);
  // Never cut a label with an ellipsis: a chart whose labels need more room than the screen has scrolls sideways instead.
  for (const node of [...(spec.axes || []), ...(spec.legends || [])]) { node.labelLimit = 0; node.titleLimit = 0; }
  // Legend entries side by side would run off a phone screen: stack them.
  if (room < 520) for (const legend of spec.legends || []) { legend.direction = 'vertical'; delete legend.columns; }
  // A margin all round, so a copied or saved image does not crop the footer; `tight` trims the right one when a legend leaves no room.
  spec.padding = { left: 12, top: 10, right: tight ? 2 : 12, bottom: 12 };
  spec.signals = [...(spec.signals || []), { name: 'rsText', value: '' }, { name: 'rsX', value: 0 }, { name: 'rsY', value: 0 }];
  spec.marks = [...(spec.marks || []), {
    type: 'text', name: 'research-snacks-attribution', aria: false, interactive: false,
    encode: { update: {
      x: { signal: 'rsX' }, y: { signal: 'rsY' }, text: { signal: 'rsText' },
      align: { value: 'left' }, baseline: { value: 'top' }, lineHeight: { value: 15 },
      font: { value: FONT }, fontSize: { value: FONT_SIZE }, fill: { value: '#52514e' },
    } },
  }];
  return spec;
}

/** Break a long title or subtitle into lines no wider than `room`. Wording is untouched; only line breaks are added. */
function wrapTitle(spec: any, room: number) {
  const t = spec.title; if (!t || typeof t !== 'object' || room < 150) return;
  room *= 0.94; // canvas text measurement runs a little narrower than the SVG text Vega draws
  const wrapLine = (text: string, size: number, weight: string) => {
    const lines: string[] = [];
    for (const word of text.split(' ')) {
      const last = lines.at(-1);
      if (last !== undefined && textWidth(`${last} ${word}`, size, weight) <= room) lines[lines.length - 1] = `${last} ${word}`; else lines.push(word);
    }
    return lines;
  };
  // A title or subtitle is a string or an array of lines; either way each line is wrapped on its own.
  const wrap = (text: unknown, size: number, weight: string) => {
    if (typeof text !== 'string' && !Array.isArray(text)) return text;
    const lines = (Array.isArray(text) ? text : [text]).flatMap((line: string) => wrapLine(String(line), size, weight));
    return lines.length > 1 || Array.isArray(text) ? lines : text;
  };
  t.text = wrap(t.text, t.fontSize ?? 17, t.fontWeight ?? 'bold');
  t.subtitle = wrap(t.subtitle, t.subtitleFontSize ?? 13, 'normal');
}

/** Put the footer at the bottom left of whatever the chart has drawn. Safe to call again after a resize. */
async function placeAttribution(view: any, code: string | undefined, id: string, host: HTMLElement) {
  view.signal('rsText', '').signal('rsX', 0).signal('rsY', 0);
  await view.runAsync();
  const b = view.scenegraph().root.items[0].bounds;
  // Break the footer to the visible width rather than widen the chart.
  const lines = footerLines(code, id, Math.min(b.x2 - b.x1, host.clientWidth - MENU));
  view.signal('rsText', lines).signal('rsX', b.x1).signal('rsY', b.y2 + 10);
  // The footer sits below the old bounds: ask Vega to re-measure so the canvas grows to include it.
  await view.resize().runAsync();
}

const pngBlob = async (view: any): Promise<Blob> => {
  const canvas: HTMLCanvasElement = await view.toCanvas(2);
  return new Promise((resolve, reject) => canvas.toBlob(blob => blob ? resolve(blob) : reject(new Error('No PNG')), 'image/png'));
};

/** The figure's stamped static PNG (it carries the footer). */
async function stampedPng(figure: HTMLElement): Promise<Blob> {
  const response = await fetch(new URL(figure.dataset.png!, location.href).href);
  if (!response.ok) throw new Error('No PNG');
  return new Blob([await response.arrayBuffer()], { type: 'image/png' });
}

function download(blob: Blob, name: string) {
  const url = URL.createObjectURL(blob);
  const a = Object.assign(document.createElement('a'), { href: url, download: `${name}.png` });
  document.body.append(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 10_000);
}

/** Add the "Copy image" button above the figure's caption. `getBlob` is called inside the click. */
export function addCopyButton(figure: HTMLElement, getBlob: () => Promise<Blob>, name: string) {
  if (figure.querySelector('.chart-copy')) return;
  const row = document.createElement('div'); row.className = 'chart-actions';
  const button = document.createElement('button'); button.type = 'button'; button.className = 'chart-copy'; button.textContent = 'Copy image';
  row.append(button);
  const caption = figure.querySelector('figcaption');
  if (caption) caption.before(row); else figure.append(row);
  let reset = 0;
  const say = (label: string, message: string, error = false) => {
    button.textContent = label; toast(message, { error }); clearTimeout(reset);
    reset = window.setTimeout(() => { button.textContent = 'Copy image'; }, 2200);
  };
  button.addEventListener('click', async () => {
    // Safari only allows the clipboard write inside the click, so hand it a promise and render while it waits.
    const blob = getBlob();
    try {
      if (!('ClipboardItem' in window) || !navigator.clipboard?.write) throw new Error('No image clipboard');
      await navigator.clipboard.write([new ClipboardItem({ 'image/png': blob })]);
      say('Copied', 'Copied');
    } catch {
      try { download(await blob, name); say('Saved PNG', 'Copy was not possible here, so the PNG was downloaded'); }
      catch { say('Failed', 'The image could not be copied or saved', true); }
    }
  });
}

/** Copy button for a figure that has only its stamped PNG to copy (infographic panels; charts whose libraries did not load). */
export const addPngCopyButton = (figure: HTMLElement) => addCopyButton(figure, () => stampedPng(figure), figure.dataset.name || 'chart');

/** The unit charts of a spec (a facet's cell, each hconcat child, the spec itself), in the order their widths are scaled. */
const units = (s: any): any[] => s.hconcat ? s.hconcat.flatMap(units) : s.vconcat ? s.vconcat.flatMap(units) : s.concat ? s.concat.flatMap(units) : s.spec ? units(s.spec) : [s];
/** The least a plot may be narrowed to: MIN_PLOT, or 70% of its designed width when it was designed narrower than that. */
const floorFor = (natural: number) => natural < MIN_PLOT ? Math.round(natural * 0.7) : MIN_PLOT;
const px = (v: string) => parseFloat(v) || 0;

/**
 * Draw one live chart. `vegaEmbed` is the global from the CDN. The chart is fitted to the width of its figure by narrowing
 * its plot (labels, legends and titles keep their full wording). Only when the plot would fall below MIN_PLOT, as on a
 * phone, is it drawn at that width and left to scroll sideways inside its figure. It is redrawn when the window width changes.
 */
export async function mountChart(el: HTMLElement, spec0: any, figure: HTMLElement, id: string, vegaEmbed: any) {
  const code = figure.dataset.short, name = el.dataset.name!;
  let current: any, drawn = 0, busy = false, timer = 0, tight = false;
  const measure = () => {
    const cs = getComputedStyle(el);
    // The svg of a fit-to-container chart is never wider than the figure, so also ask Vega how much it wants to draw.
    const bounds = current.view.scenegraph().root.items[0].bounds;
    const content = Math.max(el.querySelector('svg.marks')!.getBoundingClientRect().width, bounds.x2 - bounds.x1 + current.view.padding().left + current.view.padding().right);
    return { content, avail: el.clientWidth - px(cs.paddingLeft) - px(cs.paddingRight) };
  };
  const draw = async () => {
    drawn = el.clientWidth; tight = false;
    const single = spec0.width === 'container' && units(spec0)[0] === spec0; // Vega-Lite ignores width: container on a facet or concatenation itself
    // `natural` is each unit's designed plot width: from the spec; 0 for a container-width unit, set after it is first drawn.
    let natural: number[] = units(spec0).map(u => typeof u.width === 'number' ? u.width : u.width === 'container' ? 0 : -1);
    const embedAt = async (factor: number) => {
      const spec = structuredClone(spec0);
      units(spec).forEach((u, i) => { if (natural[i] > 0) u.width = Math.max(floorFor(natural[i]), Math.round(natural[i] * factor)); });
      if (units(spec0).some((u, i) => u.width === 'container' && natural[i] > 0)) delete spec.autosize; // numeric widths replace fit-to-container
      current?.finalize(); el.replaceChildren();
      current = await vegaEmbed(el, spec, { renderer: 'svg', scaleFactor: 2, patch: (vega: any) => attributionPatch(vega, drawn - MENU, tight), actions: { export: true, source: false, compiled: false, editor: true }, downloadFileName: name });
    };
    await embedAt(1);
    let { content, avail } = measure();
    let plot = NaN; try { plot = current.view.signal('width'); } catch { /* facets and concatenations have no single plot width */ }
    if (natural.includes(0)) {
      natural = natural.map(n => n === 0 ? Math.max(single ? plot || 0 : avail, MIN_PLOT) : n);
      if (single && plot < MIN_PLOT) { await embedAt(1); ({ content, avail } = measure()); }
    }
    let factor = 1, previous: { factor: number; content: number } | null = null;
    const widths = () => natural.map(n => n > 0 ? Math.max(floorFor(n), Math.round(n * factor)) : 0);
    for (let pass = 0; pass < 6 && content > avail + 1; pass++) {
      const before = widths(), here = { factor, content };
      // First a proportional step, then a secant step on the two measurements so labels and legends (which do not shrink) are allowed for.
      const slope = previous && previous.factor !== here.factor ? (previous.content - here.content) / (previous.factor - here.factor) : 0;
      factor = slope > 0 ? Math.max(0.2, here.factor - (here.content - avail + 8) / slope) : here.factor * (avail - 8) / content;
      previous = here;
      if (widths().every((w, i) => w === before[i])) break; // every plot is already at its narrowest
      await embedAt(factor); ({ content, avail } = measure());
    }
    const shown = widths()[0];
    el.dataset.plotWidth = shown > 0 ? String(shown) : '';
    await placeAttribution(current.view, code, id, el);
    // Placing the footer can widen the drawing a little, and a legend wider than the column cannot be narrowed by the plot:
    // nudge the plot once more, then trim the right margin.
    ({ content, avail } = measure());
    if (content > avail + 1) {
      const before = widths(); factor *= (avail - 8) / content;
      if (!widths().every((w, i) => w === before[i])) { await embedAt(factor); el.dataset.plotWidth = String(widths()[0] || ''); await placeAttribution(current.view, code, id, el); ({ content, avail } = measure()); }
    }
    if (content > avail + 1 && content - avail <= 12) { tight = true; await embedAt(factor); await placeAttribution(current.view, code, id, el); }
  };
  await draw();
  addCopyButton(figure, async () => { try { return await pngBlob(current.view); } catch { return stampedPng(figure); } }, name);
  figure.classList.add('live');
  addEventListener('resize', () => {
    clearTimeout(timer);
    timer = window.setTimeout(async () => {
      if (busy || Math.abs(el.clientWidth - drawn) < 16) return;
      busy = true; try { await draw(); } finally { busy = false; }
    }, 250);
  });
}
