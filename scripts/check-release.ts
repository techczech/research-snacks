import { chromium } from 'playwright-core';
import { mkdirSync, readFileSync, writeFileSync, existsSync } from 'node:fs';
import { join, extname } from 'node:path';
import { homedir } from 'node:os';
import assert from 'node:assert/strict';
import { getEntries, ROOT } from '../src/lib/content';
import { inspectEntryCharts } from './check-charts';
import {checkCompact} from './check-compact';
import {checkHome} from './check-home';
import {shortlinkProblems,registryChecked} from './check-shortlinks';
const dir=join(ROOT,'.check/release');mkdirSync(dir,{recursive:true});
const servers:any[]=[];
function serve(root:string){const s=Bun.serve({hostname:'127.0.0.1',port:0,async fetch(req){let p=decodeURIComponent(new URL(req.url).pathname);if(p.endsWith('/'))p+='index.html';const f=Bun.file(join(root,p));return await f.exists()?new Response(f):new Response('Not found',{status:404});}});servers.push(s);return `http://127.0.0.1:${s.port}`;}
const current=process.argv[2] || serve(join(ROOT,'site'));
const baseline=existsSync(join(ROOT,'.check/old-site/index.html'))?serve(join(ROOT,'.check/old-site')):undefined;
const executablePath=process.env.CHROMIUM || join(homedir(),'Library/Caches/ms-playwright/chromium_headless_shell-1228/chrome-headless-shell-mac-arm64/chrome-headless-shell');
const browser=await chromium.launch({headless:true,...(existsSync(executablePath)?{executablePath}:{})});
const records:Record<string,any>={target:current,checks:[],comparisons:[]};
const passed=(name:string,detail:any=true)=>{records.checks.push({name,passed:true,detail});console.log(`PASS ${name}`);};
const paths=['/','/about/',...getEntries().map(x=>`/${x.id}/`)];
const label=(path:string)=>path==='/'?'home':path.split('/').filter(Boolean)[0];
try {
  const readerPage = await browser.newPage({colorScheme:'light', reducedMotion:'reduce'});
  for (const width of [390, 1200]) {
    await readerPage.setViewportSize({width, height:900});
    assert.equal((await readerPage.goto(current+'/2026-11-21-roman-numerals-across-periods/'))?.status(), 200);
    const iframe = readerPage.locator('iframe.tool-embed');
    await iframe.scrollIntoViewIfNeeded();
    const reader = iframe.contentFrame();
    const fitFrame = async () => {
      const contentHeight = await reader.locator('main').evaluate(el=>Math.ceil(el.getBoundingClientRect().height));
      await readerPage.waitForFunction(height=>Math.abs(document.querySelector('iframe.tool-embed')!.clientHeight-height)<=1, contentHeight);
      return contentHeight;
    };
    const input = reader.locator('#q');
    await input.waitFor();
    assert(await input.evaluate((el: HTMLTextAreaElement)=>{
      const style = getComputedStyle(el);
      const canvas = document.createElement('canvas').getContext('2d')!;
      canvas.font = style.font;
      return canvas.measureText(el.placeholder).width <= el.clientWidth - parseFloat(style.paddingLeft) - parseFloat(style.paddingRight);
    }), `Reader placeholder clips at ${width}px`);
    assert.equal(await reader.locator('#source-summary').innerText(),'Sources · 43 listed, 2 read in full');
    assert.equal(await reader.locator('#source-list li').count(),43);
    const initialHeight = await fitFrame();
    await iframe.screenshot({path:join(dir,`roman-reader-${width}.png`)});
    const tools = reader.locator('#tools > summary');
    await tools.click();
    assert(await fitFrame() > initialHeight);
    await tools.click();
    assert.equal(await fitFrame(), initialHeight);
    await reader.getByRole('button',{name:/MCMXLIV/}).click();
    const film = reader.getByRole('link',{name:'View the film’s copyright frame',exact:true});
    assert.equal(await film.getAttribute('href'),'https://www.copyrightdata.com/chart/LastParis.jpg');
    assert.match(await reader.locator('.answer-value').innerText(),/1,944/);
    assert(await fitFrame() > initialHeight);
    await readerPage.locator('#where-the-ratings-come-from').evaluate(el=>el.scrollIntoView({block:'start'}));
    await readerPage.screenshot({path:join(dir,`roman-ratings-${width}.png`)});
  }
  await readerPage.close();
  passed('Roman reader at 390px and 1200px: placeholder fits, frame grows and shrinks, source count and film frame agree');

  assert.deepEqual(shortlinkProblems(),[],'Every published entry needs a short link registered on the root site');
  passed(`Every entry has a unique rs- short link${registryChecked()?' registered on the root site':' (root site registry not beside this checkout, so registration was not checked)'}`);
  await checkCompact(browser,current);
  await checkHome(browser,current);
  records.charts = await inspectEntryCharts(browser,current,getEntries().map(entry=>`/${entry.id}/`));
  const chartFailures = records.charts.filter((result:any)=>result.errors.length);
  assert.deepEqual(chartFailures,[],`Vega-Lite chart failures: ${JSON.stringify(chartFailures,null,2)}`);
  passed('Every entry at desktop/phone widths: Vega-Lite renders without errors, draws data marks and has no undefined labels',records.charts);
  // Capture all six original routes at desktop and phone widths, with JS off so the same PNGs are compared.
  const nojs=await browser.newContext({javaScriptEnabled:false,colorScheme:'light'});
  const p=await nojs.newPage();
  for(const width of [1280,390]){
    await p.setViewportSize({width,height:900});
    for(const path of paths){
      for(const [kind,base] of [['new',current],['old',baseline]] as const){
        if(!base)continue;
        const response=await p.goto(base+path);assert.equal(response?.status(),200);
        await p.locator('main').first().waitFor();
        await p.evaluate(async()=>{for(const img of document.images)img.loading='eager';await Promise.all(Array.from(document.images).map(img=>img.complete?Promise.resolve():new Promise(r=>{img.onload=r;img.onerror=r;})));assertImages();function assertImages(){if(Array.from(document.images).some(i=>!i.naturalWidth))throw new Error('Broken image');}});
        assert(await p.locator('main').innerText());
        assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth>innerWidth+1),false,`${kind} ${path} overflow at ${width}`);
        await p.screenshot({path:join(dir,`${kind}-${label(path)}-${width}.png`),fullPage:true});
      }
      records.comparisons.push({path,width,old:!!baseline,new:true});
    }
  }
  await nojs.close();passed('JavaScript off: six routes render, all PNGs load; no page overflow on desktop/phone');
  const jumping=await browser.newContext({reducedMotion:'no-preference'});const jump=await jumping.newPage();
  await jump.goto(current+'/2026-11-19-decipherment-methods-and-agents/');
  assert.equal(await jump.evaluate(()=>getComputedStyle(document.documentElement).scrollBehavior),'auto');
  await jump.locator('.toc a[href="#how-this-was-made"]').click();
  await jump.waitForFunction(()=>document.querySelector('.toc a[href="#how-this-was-made"]')?.getAttribute('aria-current')==='location');
  assert(await jump.locator('#how-this-was-made').evaluate(el=>Math.abs(el.getBoundingClientRect().top)<250));
  await jumping.close();passed('Long-page contents jump immediately with motion enabled; section highlighting follows the jump');
  const ctx=await browser.newContext({colorScheme:'light',reducedMotion:'reduce'});const page=await ctx.newPage();const errors:string[]=[];page.on('pageerror',e=>errors.push(e.message));
  await page.goto(current);await page.locator('.js').waitFor();
  // keyboard open/containment/Esc/focus return for both dialogs.
  for(const [opener,dialog] of [['[data-open-search]','#search-dlg'],['[data-open-keys]','#keys-dlg']]){
    await page.locator(opener).focus();await page.keyboard.press('Enter');assert(await page.locator(dialog).evaluate((d:any)=>d.open));
    for(let i=0;i<14;i++){await page.keyboard.press('Tab');assert(await page.locator(dialog).evaluate(d=>d.contains(document.activeElement)||document.activeElement===document.body),`${dialog} focus escaped to ${await page.evaluate(()=>document.activeElement?.outerHTML.slice(0,200))}`);}
    await page.keyboard.press('Escape');assert.equal(await page.locator(dialog).evaluate((d:any)=>d.open),false);assert(await page.locator(opener).evaluate(el=>el===document.activeElement));
  }
  passed('Native search/keys dialogs: keyboard opening, Tab never reaches background controls, Esc, focus return');
  await page.locator('[data-open-keys]').click();await page.locator('[data-single-keys]').uncheck();await page.keyboard.press('Escape');
  await page.keyboard.press('/');await page.keyboard.press('?');await page.keyboard.press('m');assert.equal(await page.locator('dialog[open]').count(),0);assert.equal(await page.locator('html').getAttribute('data-theme'),null);
  await page.keyboard.press('Control+k');assert(await page.locator('#search-dlg').evaluate((d:any)=>d.open));await page.keyboard.press('Escape');
  await page.locator('[data-open-keys]').click();await page.locator('[data-single-keys]').check();await page.keyboard.press('Escape');passed('Single-key off switch stops /, ?, m; Ctrl+K still works');
  await page.keyboard.press('/');await page.locator('#search-input').fill('cake');await page.locator('#search-results [role=option][href$="/2026-11-17-can-a-cake-be-sickly/"]').waitFor();assert((await page.locator('#search-results').innerText()).includes('Can a cake be sickly?'));await page.keyboard.press('ArrowDown');assert(await page.locator('#search-input').getAttribute('aria-activedescendant'));await page.keyboard.press('Escape');
  passed('Build-time search returns grouped results with combobox selection');
  await page.getByRole('navigation',{name:'Categories',exact:true}).getByRole('link',{name:/Linguistics/}).click();
  assert.equal(await page.locator('.feed-entry:visible').count(),getEntries().filter(x=>x.category==='linguistics').length);
  await page.goBack();assert.equal(await page.locator('.feed-entry:visible').count(),getEntries().length);
  await page.goto(current+'/tags/linguistics/');assert.equal(await page.locator('.feed-entry').count(),getEntries().filter(x=>x.category==='linguistics').length);
  await page.goBack();assert.equal(await page.locator('.feed-entry').count(),getEntries().length);passed('Home subject filters, legacy category pages and Back preserve collection access');
  assert.equal(await page.evaluate(()=>getComputedStyle(document.documentElement).scrollBehavior),'auto');await page.locator('[data-open-keys]').click();assert.equal(await page.locator('#keys-dlg').evaluate(d=>getComputedStyle(d).animationName),'none');await page.keyboard.press('Escape');
  await page.locator('[data-open-keys]').click();assert.equal(await page.locator('#keys-dlg').evaluate(el=>getComputedStyle(el).animationName),'none');await page.keyboard.press('Escape');passed('Reduced motion: instant scrolling and no dialog animation');
  await page.goto(current+'/2026-11-17-can-a-cake-be-sickly/');
  const kwic=page.locator('#sickly-kwic');assert.equal(await kwic.locator('tbody tr').count(),39);
  await kwic.locator('input[type=search]').fill('sole');let count=await kwic.locator('tbody tr:visible').count();assert(count>0&&count<39);
  await kwic.locator('input[type=search]').fill('');await kwic.locator('select').selectOption('OANC');assert.equal(await kwic.locator('tbody tr:visible').count(),6);
  await kwic.locator('[data-sort="0"]').click();assert.equal(await kwic.locator('th').first().getAttribute('aria-sort'),'ascending');
  const download=page.waitForEvent('download');await kwic.locator('#sickly-export').click();const saved=await download;await saved.saveAs(join(dir,'sickly-filtered.csv'));const csv=readFileSync(join(dir,'sickly-filtered.csv'),'utf8');assert.equal(csv.trim().split('\n').length,7);assert(csv.includes('OANC'));passed('Stand-off locators: 39 rows, search, corpus filter, sorting and six-row CSV export');
  await page.locator('#how-this-was-made').scrollIntoViewIfNeeded();await page.waitForFunction(()=>!!document.querySelector('.toc [aria-current="location"]'));assert.equal(await page.locator('.toc [aria-current="location"]').count(),1);assert.equal(await page.locator('.toc li.h2.open').count(),1);passed('TOC observer marks current heading and opens its H3 group');
  // Copy: API success, API rejection + legacy success, total failure visible.
  for(const mode of ['success','fallback','failure']){
    await page.evaluate(mode=>{Object.defineProperty(navigator,'clipboard',{configurable:true,value:{writeText:async()=>{if(mode!=='success')throw new Error('blocked');}}});document.execCommand=()=>mode==='fallback';},mode);
    await page.locator('[data-copy]').click();assert.equal(await page.locator('[data-copy]').innerText(),mode==='failure'?'Copy failed':'Copied');
    if(mode==='failure')assert((await page.locator('#toast').innerText()).includes('select the text'));
    await page.waitForFunction(()=>!document.querySelector('[data-copy]')?.hasAttribute('data-copy-state'));
  }
  passed('Copy: Clipboard API, execCommand fallback and visible failure');
  assert.deepEqual(errors,[]);await ctx.close();
  for(const scheme of ['dark','forced']){
    const c=await browser.newContext({colorScheme:'dark',forcedColors:scheme==='forced'?'active':'none'});const q=await c.newPage();
    for(const path of ['/','/2026-11-17-can-a-cake-be-sickly/']){await q.goto(current+path);await q.screenshot({path:join(dir,`${scheme}-${label(path)}.png`),fullPage:true});}
    await q.goto(current);await q.locator('[data-theme-set=light]').click();assert.equal(await q.locator('html').getAttribute('data-theme'),'light');if(scheme==='dark')assert.equal(await q.evaluate(()=>getComputedStyle(document.body).backgroundColor),'rgb(251, 250, 247)');await c.close();
  }
  passed('Dark and forced-colours screenshots; explicit light overrides dark system');
  const enlarged=await browser.newContext({reducedMotion:'reduce'});const large=await enlarged.newPage();
  for(const width of [1280,390]){await large.setViewportSize({width,height:900});for(const path of paths){await large.goto(current+path);const normal=await large.evaluate(()=>parseFloat(getComputedStyle(document.body).fontSize));await large.addStyleTag({content:'html{font-size:200%}'});const doubled=await large.evaluate(()=>parseFloat(getComputedStyle(document.body).fontSize));assert.equal(doubled,normal*2);assert.equal(await large.evaluate(()=>document.documentElement.scrollWidth>innerWidth+1),false,`${path} overflows with 200% text at ${width}`);}}
  await large.screenshot({path:join(dir,'text-200-percent-phone.png'),fullPage:true});await enlarged.close();passed('200% browser text: body doubles on six routes; no page overflow at desktop/phone widths');
  const blocked=await browser.newContext();await blocked.addInitScript(()=>Object.defineProperty(window,'localStorage',{get(){throw new Error('Storage blocked');}}));const b=await blocked.newPage();await b.goto(current);await b.locator('[data-theme-set=dark]').click();assert.equal(await b.locator('html').getAttribute('data-theme'),'dark');await b.locator('[data-open-keys]').click();await b.locator('[data-single-keys]').uncheck();await b.keyboard.press('Escape');await b.keyboard.press('/');assert.equal(await b.locator('dialog[open]').count(),0);await b.keyboard.press('Control+k');assert(await b.locator('#search-dlg').evaluate((d:any)=>d.open));await blocked.close();passed('Throwing storage: theme, page, shortcut off switch and Ctrl+K work');
  // The medicine tool's two HTML charts (timeline and EU bars) copy a PNG with the standard footer.
  const med=await browser.newContext({viewport:{width:1280,height:900},permissions:['clipboard-read','clipboard-write']});const mp=await med.newPage();
  await mp.goto(current+'/tools/medicine-training-routes/');await mp.locator('.copy-image').first().waitFor();assert.equal(await mp.locator('.copy-image').count(),2);
  for(const index of [0,1]){
    const button=mp.locator('.copy-image').nth(index);await button.scrollIntoViewIfNeeded();await button.click();await mp.waitForFunction(i=>document.querySelectorAll('.copy-image')[i].textContent==='Copied',index,{timeout:15000});
    const png=await mp.evaluate(async()=>{const blob=await (await navigator.clipboard.read())[0].getType('image/png');const img=await createImageBitmap(blob);return {type:blob.type,width:img.width,height:img.height,bytes:blob.size};});
    assert.equal(png.type,'image/png');assert(png.width>800&&png.height>300&&png.bytes>15000,`medicine chart ${index} PNG looks empty: ${JSON.stringify(png)}`);
  }
  assert.equal(await mp.evaluate(()=>getComputedStyle(document.querySelector('.axis')!).position),'sticky','copying must put the timeline layout back');
  // The same through the sandboxed iframe the entry page ships (clipboard-write is delegated to it), with the injected script tag checked.
  const entry=getEntries().find(x=>x.id==='2026-11-22-medicine-training-routes')!;
  const toolHtml=await (await mp.request.get(current+'/tools/medicine-training-routes/')).text();
  assert(toolHtml.includes(`<script src="copy-image.js" data-short="${entry.shortlink}" defer></script></body>`),'built medicine tool lacks the injected copy-image script tag');
  await mp.goto(current+'/2026-11-22-medicine-training-routes/');
  const toolFrame=mp.locator('iframe.tool-embed');await toolFrame.scrollIntoViewIfNeeded();
  assert.equal(await toolFrame.getAttribute('allow'),'clipboard-write');
  const inner=toolFrame.contentFrame();const innerButton=inner.locator('.copy-image:visible').first();await innerButton.waitFor();await innerButton.click();
  await inner.locator('.copy-status:not(:empty)').first().waitFor({timeout:15000});
  assert.equal(await innerButton.textContent(),'Copied','Copy image inside the sandboxed iframe fell back instead of copying');
  const framed=await mp.evaluate(async()=>{const blob=await (await navigator.clipboard.read())[0].getType('image/png');const img=await createImageBitmap(blob);return {type:blob.type,width:img.width,height:img.height,bytes:blob.size};});
  assert.equal(framed.type,'image/png');assert(framed.width>400&&framed.height>600&&framed.bytes>15000,`framed timeline PNG looks empty: ${JSON.stringify(framed)}`);
  await med.close();passed('Medicine tool: Copy image on the six-route timeline and the EU duration bars produces a PNG and restores the layout, standalone and inside the sandboxed iframe on the entry page');
  const offline=await browser.newContext();await offline.route('https://cdn.jsdelivr.net/**',r=>r.abort());const f=await offline.newPage();await f.goto(current+'/2026-11-16-one-in-270-jobs/');const fallback=f.locator('figure.ichart .fallback').first();await fallback.scrollIntoViewIfNeeded();await fallback.waitFor({state:'visible'});await f.waitForFunction(()=>{const img=document.querySelector<HTMLImageElement>('figure.ichart .fallback');return img?.complete && img.naturalWidth>0;});assert(await fallback.isVisible());assert.equal(await f.locator('figure.ichart.live').count(),0);await f.waitForFunction(()=>document.querySelectorAll('figure.ichart .chart-copy, figure.infographic .chart-copy').length===document.querySelectorAll('figure[data-png]').length&&document.querySelectorAll('figure[data-png]').length>0);await offline.close();passed('Chart CDN failure retains PNG fallback and every chart or infographic keeps its Copy image button (copying the stamped PNG)');
  records.passed=true;
} catch(error) {records.passed=false;records.error=String(error);throw error;}
finally{writeFileSync(join(dir,'release.json'),JSON.stringify(records,null,2));await browser.close();for(const s of servers)s.stop(true);}
