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
  const options = [[`${SITE_NAME} · ${AUTHOR} · ${address}`], [`${SITE_NAME} · ${AUTHOR}`, address], [SITE_NAME, AUTHOR, address]];
  return options.find(o => Math.max(...o.map(l => textWidth(l))) <= room) ?? options[2];
}

/** vega-embed `patch`: add the footer as a text mark whose text and position are signals set by placeAttribution. */
export function attributionPatch(spec: any, room: number) {
  wrapTitle(spec, room);
  // Never cut a label with an ellipsis: a chart whose labels need more room than the screen has scrolls sideways instead.
  for (const node of [...(spec.axes || []), ...(spec.legends || [])]) { node.labelLimit = 0; node.titleLimit = 0; }
  // Legend entries side by side would run off a phone screen: stack them.
  if (room < 520) for (const legend of spec.legends || []) { legend.direction = 'vertical'; delete legend.columns; }
  spec.padding = { left: 12, top: 10, right: 12, bottom: 12 }; // so a copied or saved image has a margin around the footer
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

/**
 * Draw one live chart. `vegaEmbed` is the global from the CDN. On a narrow screen a chart whose labels leave the plot
 * narrower than MIN_PLOT is drawn with a fixed plot width instead, so it scrolls sideways inside its figure rather than
 * collapsing; it is redrawn when the window width changes.
 */
export async function mountChart(el: HTMLElement, spec0: any, figure: HTMLElement, id: string, vegaEmbed: any) {
  const code = figure.dataset.short, name = el.dataset.name!;
  let current: any, drawn = 0, busy = false, timer = 0;
  const draw = async () => {
    drawn = el.clientWidth;
    const embedOne = async (fixed?: number) => {
      const spec = structuredClone(spec0);
      if (fixed) { spec.width = fixed; delete spec.autosize; }
      current?.finalize(); el.replaceChildren();
      current = await vegaEmbed(el, spec, { renderer: 'svg', scaleFactor: 2, patch: (vega: any) => attributionPatch(vega, drawn - MENU), actions: { export: true, source: false, compiled: false, editor: true }, downloadFileName: name });
    };
    await embedOne();
    let plot = NaN; try { plot = current.view.signal('width'); } catch { /* facets and concatenations have no single plot width */ }
    if (spec0.width === 'container') {
      // Fixed width when the labels leave too little plot, or when something (a long legend entry) is wider than the screen.
      const bounds = current.view.scenegraph().root.items[0].bounds, content = bounds.x2 - bounds.x1;
      if (plot < MIN_PLOT || content > drawn - MENU + 1) { plot = Math.max(MIN_PLOT, plot || 0); await embedOne(plot); }
    }
    el.dataset.plotWidth = plot > 0 ? String(Math.round(plot)) : '';
    await placeAttribution(current.view, code, id, el);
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
