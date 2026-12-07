// Copy image for the two HTML charts in this tool (the six-route timeline and the EU duration bars).
// They are built from <div>s, not SVG, so they are painted onto a canvas from the elements' own boxes, colours and text
// (no foreignObject: Safari cannot export that). The PNG ends with the standard Research Snacks footer, the same text
// src/scripts/chart-share.ts puts on the live charts. prepare-site.ts adds this script's tag to the tool at build time, with
// data-short set from the entry's `shortlink` field.
(() => {
  const tag = document.querySelector('script[src="copy-image.js"]');
  const SHORT = (tag && tag.dataset.short) || '';
  const SITE = 'Research Snacks', AUTHOR = 'Dominik Lukeš', HOST = 'semanticmachines.fyi';
  const SCALE = 2, PAD = 14, FOOT_FONT = '11px system-ui, sans-serif';

  const style = document.createElement('style');
  style.textContent = '.copy-image{font:inherit;color:var(--primary);background:var(--card);border:1px solid var(--border);border-radius:6px;min-height:44px;padding:.4rem 1rem;cursor:pointer}.copy-image:hover{border-color:var(--primary)}.copy-image:focus-visible{outline:2px solid var(--ring);outline-offset:2px}.copy-row{display:flex;align-items:center;gap:.8rem;flex-wrap:wrap;margin:.6rem 0}.copy-status{color:var(--muted)}';
  document.head.append(style);

  const visible = (c) => c && c !== 'transparent' && !/^rgba\(.*,\s*0\)$/.test(c);
  const num = (v) => parseFloat(v) || 0;

  function roundPath(ctx, x, y, w, h, [tl, tr, br, bl]) {
    ctx.beginPath();
    ctx.moveTo(x + tl, y); ctx.lineTo(x + w - tr, y); ctx.arcTo(x + w, y, x + w, y + tr, tr);
    ctx.lineTo(x + w, y + h - br); ctx.arcTo(x + w, y + h, x + w - br, y + h, br);
    ctx.lineTo(x + bl, y + h); ctx.arcTo(x, y + h, x, y + h - bl, bl);
    ctx.lineTo(x, y + tl); ctx.arcTo(x, y, x + tl, y, tl); ctx.closePath();
  }
  function radii(cs, w, h) {
    const one = (v) => { const first = v.split(' ')[0]; return Math.min(first.includes('%') ? num(first) / 100 * Math.min(w, h) : num(first), w / 2, h / 2); };
    return [cs.borderTopLeftRadius, cs.borderTopRightRadius, cs.borderBottomRightRadius, cs.borderBottomLeftRadius].map(one);
  }

  /** Box of an element before any rotation: rotated shapes (the diamond marker) report an enlarged bounding box. */
  function box(el, cs) {
    const r = el.getBoundingClientRect();
    const m = /^matrix\(([^)]+)\)$/.exec(cs.transform);
    if (!m) return { x: r.left, y: r.top, w: r.width, h: r.height, angle: 0 };
    const [a, b, c, d] = m[1].split(',').map(Number);
    if (Math.abs(b) < 1e-6 && Math.abs(c) < 1e-6) return { x: r.left, y: r.top, w: r.width, h: r.height, angle: 0 };
    const w = el.offsetWidth, h = el.offsetHeight;
    return { x: r.left + r.width / 2 - w / 2, y: r.top + r.height / 2 - h / 2, w, h, angle: Math.atan2(b, a) };
  }

  function drawText(ctx, node, parent, ps) {
    const text = node.data;
    if (!text.trim() || !visible(ps.color)) return;
    ctx.font = `${ps.fontStyle} ${ps.fontWeight} ${ps.fontSize} ${ps.fontFamily}`;
    ctx.fillStyle = ps.color; ctx.textBaseline = 'middle'; ctx.textAlign = 'left';
    const range = document.createRange();
    const clipped = ps.textOverflow === 'ellipsis' && parent.scrollWidth > parent.clientWidth + 1;
    if (clipped) { // reproduce text-overflow: ellipsis, which the DOM does not expose as text
      let shown = text.trim();
      while (shown.length > 1 && ctx.measureText(shown + '…').width > parent.clientWidth) shown = shown.slice(0, -1);
      range.selectNodeContents(node);
      const r = range.getClientRects()[0];
      if (r) ctx.fillText(shown + '…', r.left, r.top + r.height / 2);
      return;
    }
    for (const word of text.matchAll(/\S+/g)) {
      range.setStart(node, word.index); range.setEnd(node, word.index + word[0].length);
      const r = range.getClientRects()[0];
      if (r && r.width > 0) ctx.fillText(word[0], r.left, r.top + r.height / 2);
    }
  }

  function paint(ctx, el, alpha) {
    const cs = getComputedStyle(el);
    if (cs.display === 'none' || cs.visibility === 'hidden') return;
    alpha *= Number(cs.opacity);
    ctx.save();
    ctx.globalAlpha = alpha;
    const b = box(el, cs);
    if (b.angle) { ctx.translate(b.x + b.w / 2, b.y + b.h / 2); ctx.rotate(b.angle); ctx.translate(-(b.x + b.w / 2), -(b.y + b.h / 2)); }
    const rad = radii(cs, b.w, b.h);
    // Box shadows used here are plain halos (offset 0, blur 0, spread n); draw them as a larger filled shape behind.
    const halo = /(rgba?\([^)]+\))\s+0px\s+0px\s+0px\s+([\d.]+)px/.exec(cs.boxShadow);
    if (halo && b.w > 0) { const s = Number(halo[2]); ctx.fillStyle = halo[1]; roundPath(ctx, b.x - s, b.y - s, b.w + 2 * s, b.h + 2 * s, rad.map(v => v + s)); ctx.fill(); }
    if (visible(cs.backgroundColor) && b.w > 0 && b.h > 0) { ctx.fillStyle = cs.backgroundColor; roundPath(ctx, b.x, b.y, b.w, b.h, rad); ctx.fill(); }
    if (/linear-gradient\(to right/.test(cs.backgroundImage)) { // vertical grid lines drawn as a repeating 1px gradient
      const colour = /(rgba?\([^)]+\))\s+1px/.exec(cs.backgroundImage), size = cs.backgroundSize.split(' ')[0], tile = size.includes('%') ? num(size) / 100 * b.w : num(size);
      if (colour && tile > 1) { ctx.fillStyle = colour[1]; for (let x = b.x; x < b.x + b.w - 0.5; x += tile) ctx.fillRect(x, b.y, 1, b.h); }
    }
    const widths = [cs.borderTopWidth, cs.borderRightWidth, cs.borderBottomWidth, cs.borderLeftWidth].map(num);
    const edges = [[cs.borderTopStyle, cs.borderTopColor], [cs.borderRightStyle, cs.borderRightColor], [cs.borderBottomStyle, cs.borderBottomColor], [cs.borderLeftStyle, cs.borderLeftColor]];
    if (widths.every(w => w === widths[0]) && widths[0] > 0 && edges[0][0] !== 'none' && visible(edges[0][1])) {
      const w = widths[0]; ctx.strokeStyle = edges[0][1]; ctx.lineWidth = w;
      roundPath(ctx, b.x + w / 2, b.y + w / 2, b.w - w, b.h - w, rad.map(v => Math.max(0, v - w / 2))); ctx.stroke();
    } else {
      const sides = [[b.x, b.y, b.w, widths[0]], [b.x + b.w - widths[1], b.y, widths[1], b.h], [b.x, b.y + b.h - widths[2], b.w, widths[2]], [b.x, b.y, widths[3], b.h]];
      sides.forEach((s, i) => { if (widths[i] > 0 && edges[i][0] !== 'none' && visible(edges[i][1])) { ctx.fillStyle = edges[i][1]; ctx.fillRect(...s); } });
    }
    if (cs.overflowX !== 'visible' || cs.overflowY !== 'visible') { roundPath(ctx, b.x, b.y, b.w, b.h, rad); ctx.clip(); }
    for (const child of el.childNodes) {
      if (child.nodeType === 1) paint(ctx, child, alpha);
      else if (child.nodeType === 3) drawText(ctx, child, el, cs);
    }
    ctx.restore();
  }

  /** Run `fn` with some elements hidden and others un-clipped, then put every inline style back. */
  function withLayout(changes, fn) {
    const saved = changes.map(([el, props]) => [el, Object.fromEntries(Object.keys(props).map(k => [k, el.style[k]]))]);
    changes.forEach(([el, props]) => Object.assign(el.style, props));
    try { return fn(); } finally { saved.forEach(([el, props]) => Object.assign(el.style, props)); }
  }

  const footerLines = (ctx, room) => {
    const address = `${HOST}/${SHORT}`;
    ctx.font = FOOT_FONT;
    const options = [[`${SITE} · ${AUTHOR} · ${address}`], [`${SITE} · ${AUTHOR} ·`, address], [`${SITE} ·`, `${AUTHOR} ·`, address]];
    return options.find(o => Math.max(...o.map(l => ctx.measureText(l).width)) <= room) || options[2];
  };

  /**
   * PNG of `keep` (elements inside `container`, in page order); every other child of `container` is hidden while measuring.
   * `unclip` lists scroll boxes to show in full.
   */
  function render(container, keep, unclip = []) {
    const changes = [
      ...[...container.children].filter(c => !keep.some(k => c === k || c.contains(k) || k.contains(c))).map(c => [c, { display: 'none' }]),
      ...unclip.map(el => [el, { maxHeight: 'none', overflow: 'visible' }]),
    ];
    return withLayout(changes, () => {
      const rects = keep.map(k => k.getBoundingClientRect());
      const left = Math.min(...rects.map(r => r.left)), top = Math.min(...rects.map(r => r.top));
      const width = Math.max(...rects.map(r => r.right)) - left, height = Math.max(...rects.map(r => r.bottom)) - top;
      const root = getComputedStyle(document.documentElement);
      const bg = root.getPropertyValue('--background').trim() || '#fff';
      const dark = (() => { const c = document.createElement('canvas').getContext('2d'); c.fillStyle = bg; const m = /#(..)(..)(..)/.exec(c.fillStyle); return m ? (parseInt(m[1], 16) + parseInt(m[2], 16) + parseInt(m[3], 16)) / 3 < 128 : false; })();
      const probe = document.createElement('canvas').getContext('2d');
      const lines = footerLines(probe, width);
      const footH = lines.length * 15 + 12;
      const canvas = document.createElement('canvas');
      canvas.width = Math.ceil((width + PAD * 2) * SCALE); canvas.height = Math.ceil((height + PAD * 2 + footH) * SCALE);
      const ctx = canvas.getContext('2d');
      ctx.scale(SCALE, SCALE);
      ctx.fillStyle = bg; ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.save(); ctx.translate(PAD - left, PAD - top);
      keep.forEach(k => paint(ctx, k, 1));
      ctx.restore();
      ctx.font = FOOT_FONT; ctx.fillStyle = dark ? '#cececa' : '#52514e'; ctx.textBaseline = 'top'; ctx.textAlign = 'left';
      lines.forEach((line, i) => ctx.fillText(line, PAD, PAD + height + 12 + i * 15));
      return canvas;
    });
  }

  const toBlob = (canvas) => new Promise((resolve, reject) => canvas.toBlob(b => b ? resolve(b) : reject(new Error('No PNG')), 'image/png'));

  function addButton(anchor, where, name, makeCanvas) {
    const row = document.createElement('div'); row.className = 'copy-row';
    const button = document.createElement('button'); button.type = 'button'; button.className = 'copy-image'; button.textContent = 'Copy image';
    const status = document.createElement('span'); status.className = 'copy-status'; status.setAttribute('role', 'status');
    row.append(button, status); anchor[where](row);
    let reset = 0;
    const say = (label, message) => { button.textContent = label; status.textContent = message; clearTimeout(reset); reset = setTimeout(() => { button.textContent = 'Copy image'; status.textContent = ''; }, 2500); };
    button.addEventListener('click', async () => {
      // Safari allows the clipboard write only inside the click, so give it a promise and paint while it waits.
      const blob = Promise.resolve().then(makeCanvas).then(toBlob);
      try {
        if (!('ClipboardItem' in window) || !navigator.clipboard || !navigator.clipboard.write) throw new Error('No image clipboard');
        await navigator.clipboard.write([new ClipboardItem({ 'image/png': blob })]);
        say('Copied', 'Copied');
      } catch {
        try {
          const url = URL.createObjectURL(await blob);
          const a = Object.assign(document.createElement('a'), { href: url, download: `${name}.png` });
          document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(url), 10000);
          say('Saved PNG', 'Copying was not possible here, so the PNG was downloaded');
        } catch { say('Failed', 'The image could not be copied or saved'); }
      }
    });
  }

  const timeline = document.getElementById('timeline');
  if (timeline) {
    const keep = [timeline.querySelector('h2'), ...timeline.querySelectorAll(':scope > .legend'), timeline.querySelector('.comparison-scroll')].filter(Boolean);
    addButton(timeline.querySelector('.tools'), 'append', 'medicine-training-routes', () => render(timeline, keep, [timeline.querySelector('.comparison-scroll')]));
  }
  const eu = document.querySelector('.context-chart');
  if (eu) {
    const section = eu.parentElement, h2 = section.querySelector('h2'), caption = eu.nextElementSibling;
    addButton(eu, 'after', 'medicine-eu-education-duration', () => render(section, [h2, eu, caption].filter(Boolean)));
  }
})();
