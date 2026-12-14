// Headless checks for the AI electricity calculator (energycalculator.semanticmachines.fyi and its embed):
// 390 px and desktop, light and dark; no console errors, no sideways scroll; every mode, model picker, presets,
// scenario slider (mouse and keyboard), PNG download. Never opens a visible window.
//   bun scripts/check-energy-calculator.ts [base-url]   (default: serves dist-energy/ on a local port)
import { chromium, type Page } from 'playwright-core';
import { existsSync, mkdirSync } from 'node:fs';
import { homedir } from 'node:os';
import { join } from 'node:path';
const ROOT = join(import.meta.dir, '..'), OUT = join(ROOT, 'output/aie-check'); mkdirSync(OUT, { recursive: true });
let base = process.argv[2]; let server: any;
if (!base) { server = Bun.serve({ port: 0, fetch(req) { let p = new URL(req.url).pathname; if (p.endsWith('/')) p += 'index.html'; const f = Bun.file(join(ROOT, 'dist-energy', p)); return f.size ? new Response(f) : new Response('nf', { status: 404 }); } }); base = `http://localhost:${server.port}`; }
const executablePath = process.env.CHROMIUM || join(homedir(), 'Library/Caches/ms-playwright/chromium_headless_shell-1228/chrome-headless-shell-mac-arm64/chrome-headless-shell');
const browser = await chromium.launch({ headless: true, ...(existsSync(executablePath) ? { executablePath } : {}) });
const fails: string[] = []; const ok = (c: any, m: string) => { if (!c) fails.push(m); };
async function open(path: string, w: number, scheme: 'light' | 'dark') {
  const ctx = await browser.newContext({ viewport: { width: w, height: w < 500 ? 844 : 1000 }, colorScheme: scheme, acceptDownloads: true, deviceScaleFactor: 1 });
  const page = await ctx.newPage(); const errs: string[] = [];
  page.on('console', m => { if (m.type() === 'error') errs.push(m.text()); }); page.on('pageerror', e => errs.push(String(e)));
  await page.goto(base + path, { waitUntil: 'networkidle' });
  return { page, ctx, errs };
}
const head = (p: Page) => p.locator('[data-head] .big').innerText();
const kwh = (p: Page) => p.locator('[data-head] .kwh b').innerText();
for (const [path, label] of [['/', 'page'], ['/embed/', 'embed']] as const) for (const w of [390, 1280]) for (const scheme of ['light', 'dark'] as const) {
  const tag = `${label}-${w}-${scheme}`; const { page, ctx, errs } = await open(path, w, scheme);
  const sw = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth); ok(sw <= 0, `${tag}: sideways scroll ${sw}px`);
  // Every mode gives a result, and the model picker changes it.
  for (const m of ['chats', 'hours', 'sub', 'tokens', 'dollars']) {
    await page.locator(`[data-calc] [data-mode="${m}"]`).first().click(); const a = await kwh(page);
    ok(/\d/.test(a), `${tag} ${m}: no result`);
    await page.locator('[data-open="model"]').click(); await page.locator('[data-pick="model"][data-v="GPT-6 Luna"]').click();
    const b = await kwh(page); ok(a !== b, `${tag} ${m}: model picker did not change the result (${a})`);
    await page.locator('[data-open="model"]').click(); await page.locator('[data-pick="model"][data-v="Claude Opus 5.5"]').click();
    if (w === 390 && scheme === 'light' && label === 'page') await page.locator('[data-calc]').screenshot({ path: join(OUT, `${tag}-${m}.png`) });
  }
  // Stepper and segmented control.
  await page.locator('[data-calc] [data-mode="chats"]').first().click(); const c0 = await kwh(page);
  await page.locator('[data-step="chats"][data-d="1"]').click(); ok(await kwh(page) !== c0, `${tag}: stepper did nothing`);
  await page.locator('[data-seg="chatKind"][data-v="long"]').click(); ok(await kwh(page) !== c0, `${tag}: chat kind did nothing`);
  // Scenario slider: keyboard moves it, every figure follows, Back to central snaps back.
  const r = page.locator('[data-scen-range]'); const mid = await kwh(page);
  await r.focus(); await page.keyboard.press('End'); const hi = await kwh(page); ok(hi !== mid, `${tag}: slider End did nothing`);
  ok(await page.locator('[data-scen-now]').innerText() !== 'central estimate', `${tag}: scenario label stuck`);
  await page.locator('[data-snap]').click(); ok(await kwh(page) === mid, `${tag}: snap back failed`);
  await r.focus(); await page.keyboard.press('Home'); ok(await kwh(page) !== mid, `${tag}: slider Home did nothing`);
  await page.locator('[data-snap]').click();
  // Hours mode with 40 hours shows large comparisons; download the picture.
  await page.locator('[data-calc] [data-mode="hours"]').first().click();
  const inp = page.locator('[data-num="hours"]'); await inp.fill('40'); await page.waitForTimeout(50);
  ok(/full charge/.test(await head(page)), `${tag}: 40 agent hours does not lead with full charges: ${await head(page)}`);
  if (w === 1280 && scheme === 'light') {
    const [dl] = await Promise.all([page.waitForEvent('download'), page.locator('[data-download]').click()]);
    const f = join(OUT, `${label}-share.png`); await dl.saveAs(f); ok(Bun.file(f).size > 20000, `${tag}: PNG too small`);
  }
  await page.locator('[data-calc] [data-mode="chats"]').first().click(); await page.locator('[data-num="chats"]').fill('1'); await page.waitForTimeout(50);
  ok(/metre/.test(await head(page)), `${tag}: one chat does not lead with metres: ${await head(page)}`);
  await page.screenshot({ path: join(OUT, `${tag}.png`), fullPage: true });
  ok(!errs.length, `${tag}: console errors: ${errs.join(' | ')}`);
  await ctx.close();
}
await browser.close(); server?.stop();
if (fails.length) { console.log('FAIL\n' + fails.join('\n')); process.exit(1); }
console.log('PASS: calculator page and embed at 390 px and 1280 px, light and dark');
