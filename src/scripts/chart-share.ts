// Sharing for interactive charts: one attribution footer inside the Vega view (so the page, the copied PNG
// and the ⋯ menu's PNG and SVG all carry it) and a "Copy image" button. The static PNGs get the same
// footer from scripts/stamp-charts.py.
import { toast } from './kit/toast';

export const SITE_NAME = 'Research Snacks';
export const SITE_HOST = 'researchsnacks.semanticmachines.fyi';
const FONT = 'Inter, system-ui, sans-serif';
const FONT_SIZE = 11;

/** Entry id from a chart spec URL such as /2026-12-05-slug/charts/1-name.vl.json. */
export const entryIdFromSpec = (specURL: URL) => specURL.pathname.split('/charts/')[0].split('/').filter(Boolean).at(-1) ?? '';

/** vega-embed `patch`: add the footer as a text mark whose text and position are signals set by placeAttribution. */
export function attributionPatch(spec: any, room: number) {
  wrapTitle(spec, room);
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

/** Break a long title or subtitle into lines no wider than `room`. A title wider than the container otherwise
 *  makes Vega squeeze the plot itself to nothing on a phone. Wording is untouched; only line breaks are added. */
function wrapTitle(spec: any, room: number) {
  const t = spec.title; if (!t || typeof t !== 'object' || room < 150) return;
  const wrap = (text: unknown, size: number, weight: string) => {
    if (typeof text !== 'string') return text;
    const lines: string[] = [];
    for (const word of text.split(' ')) {
      const last = lines.at(-1);
      if (last !== undefined && textWidth(`${last} ${word}`, size, weight) <= room) lines[lines.length - 1] = `${last} ${word}`; else lines.push(word);
    }
    return lines.length > 1 ? lines : text;
  };
  t.text = wrap(t.text, t.fontSize ?? 17, t.fontWeight ?? 'bold');
  t.subtitle = wrap(t.subtitle, t.subtitleFontSize ?? 13, 'normal');
}

let measuring: CanvasRenderingContext2D | null = null;
const textWidth = (text: string, size = FONT_SIZE, weight = 'normal') => {
  measuring ??= document.createElement('canvas').getContext('2d');
  if (!measuring) return text.length * size * 0.6;
  measuring.font = `${weight} ${size}px ${FONT}`;
  return measuring.measureText(text).width;
};

/** Put the footer at the bottom left of whatever the chart has drawn. Safe to call again after a resize. */
export async function placeAttribution(view: any, id: string, host: HTMLElement) {
  view.signal('rsText', '').signal('rsX', 0).signal('rsY', 0);
  await view.runAsync();
  const b = view.scenegraph().root.items[0].bounds;
  const room = Math.min(b.x2 - b.x1, host.clientWidth - 40);
  const path = `/${id}/`, site = `${SITE_NAME} · ${SITE_HOST}`;
  // Prefer one line; on a narrow chart break the address after the host, and if need be before it too, rather
  // than let the footer widen the chart (vega-embed leaves about 40px beside the chart for its ⋯ menu).
  const options = [[site + path], [site, path], [`${SITE_NAME} ·`, SITE_HOST, path]];
  const lines = options.find(o => Math.max(...o.map(l => textWidth(l))) <= room) ?? options[2];
  view.signal('rsText', lines).signal('rsX', b.x1).signal('rsY', b.y2 + 10);
  // The footer sits below the old bounds: ask Vega to re-measure so the canvas grows to include it.
  await view.resize().runAsync();
}

export function keepAttributionPlaced(view: any, id: string, host: HTMLElement) {
  let timer = 0, busy = false;
  addEventListener('resize', () => {
    clearTimeout(timer);
    timer = window.setTimeout(async () => { if (busy) return; busy = true; try { await placeAttribution(view, id, host); } finally { busy = false; } }, 250);
  });
}

const pngBlob = async (view: any): Promise<Blob> => {
  const canvas: HTMLCanvasElement = await view.toCanvas(2);
  return new Promise((resolve, reject) => canvas.toBlob(blob => blob ? resolve(blob) : reject(new Error('No PNG')), 'image/png'));
};

function download(blob: Blob, name: string) {
  const url = URL.createObjectURL(blob);
  const a = Object.assign(document.createElement('a'), { href: url, download: `${name}.png` });
  document.body.append(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 10_000);
}

/** Add the "Copy image" button above the figure's caption. */
export function addCopyButton(figure: HTMLElement, view: any, name: string) {
  const caption = figure.querySelector('figcaption'); if (!caption || figure.querySelector('.chart-copy')) return;
  const row = document.createElement('div'); row.className = 'chart-actions';
  const button = document.createElement('button'); button.type = 'button'; button.className = 'chart-copy'; button.textContent = 'Copy image';
  row.append(button); caption.before(row);
  let reset = 0;
  const say = (label: string, message: string, error = false) => {
    button.textContent = label; toast(message, { error }); clearTimeout(reset);
    reset = window.setTimeout(() => { button.textContent = 'Copy image'; }, 2200);
  };
  button.addEventListener('click', async () => {
    // Safari only allows the clipboard write inside the click, so hand it a promise and render while it waits.
    const blob = pngBlob(view);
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
