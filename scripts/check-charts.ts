import type { Browser } from 'playwright-core';

// SVG scaffolding and export controls can exist even when Vega failed to load data.
// Inspect the rendered data marks, excluding axes, legends and plot backgrounds.
export async function inspectEntryCharts(browser: Browser, base: string, paths: string[]) {
  const results = [];
  const context = await browser.newContext({ colorScheme: 'light', reducedMotion: 'reduce' });
  try {
    for (const width of [1280, 390]) {
      for (const path of paths) {
        const page = await context.newPage();
        await page.setViewportSize({ width, height: 900 });
        const errors: string[] = [];
        page.on('pageerror', error => errors.push(error.message));
        page.on('console', message => {
          if (message.type() === 'error' ||
              (message.type() === 'warning' && /\b(error|failed|invalid|infinite extent)\b/i.test(message.text()))) {
            errors.push(message.text());
          }
        });
        try {
          const response = await page.goto(base + path);
          if (response?.status() !== 200) errors.push(`Page returned HTTP ${response?.status()}`);
          const count = await page.locator('figure.ichart').count();
          if (count) {
            try {
              await page.waitForFunction(n => document.querySelectorAll('figure.ichart.live').length === n,
                count, { timeout: 30000 });
            } catch {
              errors.push('Not every embedded chart completed Vega enhancement within 30 seconds');
            }
          }
          const charts = await page.locator('figure.ichart').evaluateAll(figures => figures.map(figure => {
            const svg = figure.querySelector('svg.marks');
            const marks = svg ? Array.from(svg.querySelectorAll('.role-mark:not(.research-snacks-attribution) > path, .role-mark:not(.research-snacks-attribution) > rect, .role-mark:not(.research-snacks-attribution) > circle, .role-mark:not(.research-snacks-attribution) > line, .role-mark:not(.research-snacks-attribution) > polygon, .role-mark:not(.research-snacks-attribution) > text, .role-mark:not(.research-snacks-attribution) > image')) : [];
            const dataMarks = marks.filter(mark => {
              const box = (mark as SVGGraphicsElement).getBBox();
              const style = getComputedStyle(mark);
              const geometry = mark.getAttribute('d') ?? '';
              return (box.width > 0 || box.height > 0) &&
                style.display !== 'none' && style.visibility !== 'hidden' && Number(style.opacity) > 0 &&
                !/NaN|Infinity/.test(geometry) &&
                (mark.tagName !== 'path' || geometry.length > 0);
            }).length;
            // Measure, not just look: bar widths, text outside the drawing, truncated labels and the plot width.
            const box = svg?.getBoundingClientRect();
            const bars = svg ? Array.from(svg.querySelectorAll('g.mark-rect.role-mark')).filter(g => !g.closest('.role-legend, .role-axis, .role-title'))
              .flatMap(g => Array.from(g.querySelectorAll('path')).map(p => p.getBoundingClientRect().width)) : [];
            const texts = svg ? Array.from(svg.querySelectorAll('text')) : [];
            const plot = Number(figure.querySelector<HTMLElement>('.vl')?.dataset.plotWidth || 0);
            const host = figure.querySelector<HTMLElement>('.vl');
            const hostStyle = host ? getComputedStyle(host) : null;
            const overflow = host && hostStyle && box ? Math.round(box.width - (host.clientWidth - parseFloat(hostStyle.paddingLeft) - parseFloat(hostStyle.paddingRight))) : 0;
            return {
              overflow,
              spec: figure.querySelector<HTMLElement>('[data-spec]')?.dataset.spec,
              short: (figure as HTMLElement).dataset.short || '',
              bars: bars.length,
              zeroBars: bars.filter(w => w < 0.5).length,
              plot,
              clippedText: box ? texts.filter(t => { const b = t.getBoundingClientRect(); return b.width > 0 && (b.left < box.left - 1 || b.right > box.right + 1); }).map(t => (t.textContent || '').slice(0, 40)) : [],
              truncated: texts.filter(t => /…$/.test(t.textContent || '')).map(t => (t.textContent || '').slice(0, 40)),
              live: figure.classList.contains('live'),
              svg: !!svg,
              exports: !!figure.querySelector('.vega-actions'),
              copyButton: !!figure.querySelector('button.chart-copy'),
              // The attribution lines may be split across <tspan>s on a narrow chart, so join them.
              attribution: (figure.querySelector('.research-snacks-attribution text')?.textContent || '').replace(/\s+/g,''),
              dataMarks,
              // Inspect all SVG labels: this includes both facet headers and axis text.
              undefinedLabels: svg ? Array.from(svg.querySelectorAll('text')).filter(text => text.textContent?.trim() === 'undefined').length : 0,
            };
          }));
          for (const chart of charts) {
            if (!chart.live || !chart.svg || !chart.exports) errors.push(`${chart.spec}: missing rendered SVG or export controls`);
            if (!chart.copyButton) errors.push(`${chart.spec}: missing Copy image button`);
            if (!/^rs-[a-z2-7]{4}$/.test(chart.short) || !chart.attribution.includes(`semanticmachines.fyi/${chart.short}`) || !chart.attribution.includes('ResearchSnacks·DominikLukeš')) errors.push(`${chart.spec}: attribution footer should read Research Snacks · Dominik Lukeš · semanticmachines.fyi/<short link>`);
            if (width >= 1200 && chart.overflow > 1) errors.push(`${chart.spec}: chart is ${chart.overflow}px wider than its column at ${width}px`);
            if (chart.plot && chart.plot < 100) errors.push(`${chart.spec}: plot only ${chart.plot}px wide at ${width}px`);
            if (chart.bars && chart.zeroBars / chart.bars > 0.5) errors.push(`${chart.spec}: ${chart.zeroBars} of ${chart.bars} bars are zero width at ${width}px`);
            if (chart.clippedText.length) errors.push(`${chart.spec}: text outside the chart at ${width}px: ${chart.clippedText.join(' | ')}`);
            if (chart.truncated.length) errors.push(`${chart.spec}: truncated labels at ${width}px: ${chart.truncated.join(' | ')}`);
            if (!chart.dataMarks) errors.push(`${chart.spec}: no visible data marks`);
            if (chart.undefinedLabels) errors.push(`${chart.spec}: ${chart.undefinedLabels} undefined labels`);
          }
          // Infographic panels have no live chart, but they get the same Copy image button (it copies the stamped PNG).
          const panels = await page.locator('figure.infographic[data-png]').evaluateAll(figures => figures.map(figure => ({ png: (figure as HTMLElement).dataset.png, button: !!figure.querySelector('button.chart-copy') })));
          for (const panel of panels) if (!panel.button) errors.push(`${panel.png}: infographic is missing the Copy image button`);
          results.push({ path, width, charts, panels, errors });
        } catch (error) {
          results.push({ path, width, charts: [], errors: [...errors, String(error)] });
        } finally {
          await page.close();
        }
      }
    }
  } finally {
    await context.close();
  }
  return results;
}
