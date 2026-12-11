import {initTables} from './tables';
import { initDialogs, openDialog, closeDialog, isOpen } from './kit/dialog';
import { initKeyboard, bindSingleKeysSwitch } from './kit/keys';
import { cycleTheme } from './kit/theme';
import { initCopy } from './kit/copy';
import { toast } from './kit/toast';
import { addPngCopyButton, mountChart, entryIdFromSpec } from './chart-share';
import { scrollToSafe } from './kit/motion';
import { h, terms, matchesAll, highlight, listboxNav, loadJSON } from './kit/search';
import { keyMap } from '../lib/keys';

initDialogs(); initCopy(); initTables();

const toolFrames = Array.from(document.querySelectorAll<HTMLIFrameElement>('iframe.tool-embed'));
if (toolFrames.length) {
  // Opaque-origin tools cannot read their visible bounds in the host page.
  const sendViewport = (frame: HTMLIFrameElement) => {
    const box=frame.getBoundingClientRect();
    const headerBottom=document.querySelector('header.site')?.getBoundingClientRect().bottom || 0;
    frame.contentWindow?.postMessage({type:'research-snack:tool-viewport',
      top:Math.max(0,headerBottom-box.top-frame.clientTop),
      bottom:Math.min(frame.clientHeight,innerHeight-box.top-frame.clientTop),
      theme:document.documentElement.dataset.theme || (matchMedia('(prefers-color-scheme:dark)').matches?'dark':'light')},'*');
  };
  window.addEventListener('message', ({origin, source, data}) => {
    // Bundled tools are sandboxed (origin 'null'); /ai-electricity/embed/ is a same-origin page.
    if ((origin !== 'null' && origin !== location.origin) || data?.type !== 'research-snack:tool-height'
        || !Number.isInteger(data.height) || data.height < 1 || data.height > 100_000) return;
    const frame = toolFrames.find(tool => tool.contentWindow === source);
    if (frame) {frame.style.height = `${data.height + frame.offsetHeight - frame.clientHeight}px`;sendViewport(frame);}
  });
  let viewportFrame=0;
  const updateViewport=()=>{if(viewportFrame)return;viewportFrame=requestAnimationFrame(()=>{viewportFrame=0;toolFrames.forEach(sendViewport);});};
  window.addEventListener('scroll',updateViewport,{passive:true});window.addEventListener('resize',updateViewport);
  new MutationObserver(updateViewport).observe(document.documentElement,{attributes:true,attributeFilter:['data-theme']});
  matchMedia('(prefers-color-scheme:dark)').addEventListener('change',updateViewport);
  for (const frame of toolFrames) {
    const measure = () => {frame.contentWindow?.postMessage('research-snack:measure-tool', '*');sendViewport(frame);};
    frame.addEventListener('load', measure);measure();
  }
}
const search = document.querySelector<HTMLDialogElement>('#search-dlg')!;
const keys = document.querySelector<HTMLDialogElement>('#keys-dlg')!;
const input = search.querySelector<HTMLInputElement>('input')!;
const results = search.querySelector<HTMLElement>('[role=listbox]')!;
const status = search.querySelector<HTMLElement>('.search-status')!;
const nav = listboxNav(input,results);
type Item = {s:string;t:string;d:string;u:string;k?:string;x?:string};
type Index = {sections:{slug:string;name:string;href:string}[];items:Item[]};
const safeURL = (url: string) => { try { const u=new URL(url,location.origin); return ['http:','https:'].includes(u.protocol) ? u.href : null; } catch {return null;} };
let renderId=0;
async function renderSearch() {
  const id=++renderId;
  const q=input.value.trim(), ts=terms(q);
  try {
    const index=await loadJSON<Index>('/search-index.json'); if(id!==renderId)return;
    results.replaceChildren(); let count=0;
    for(const section of index.sections) {
      const all=index.items.filter(x=>x.s===section.slug && matchesAll(`${x.t} ${x.d} ${x.k || ''}`,ts)).sort((a,b)=>Number(matchesAll(b.t,ts))-Number(matchesAll(a.t,ts)));
      if(!all.length)continue;
      const group=h('div',{role:'group','aria-label':`${section.name}: ${all.length} ${all.length===1?'result':'results'}`});
      group.append(h('h3',{},`${section.name} (${all.length})`));
      for(const x of all) {
        const url=safeURL(x.u); if(!url)continue;
        const link=h('a',{href:url,role:'option',id:`search-result-${count++}`,'data-source':x.x ? safeURL(x.x) : null},h('strong',{},highlight(x.t,ts)),h('span',{},highlight(x.d,ts)));
        group.append(link);
      }
      results.append(group);
    }
    status.textContent = count ? q ? `${count} ${count===1?'result':'results'} for “${q}”` : 'Search entry titles, summaries and text. Try “jobs”, “cake” or “wealth”.' : `No results for “${q}”. Try a different search.`;
    if(!q) {
      const suggestions=h('div',{class:'search-suggestions'});
      for(const word of ['jobs','cake','wealth']) {const b=h('button',{type:'button'},word); b.addEventListener('click',()=>{input.value=word;void renderSearch();input.focus();});suggestions.append(b);}
      results.prepend(suggestions);
    }
    nav.reset();
  } catch {
    if(id!==renderId)return;
    results.replaceChildren(h('p',{},'Search is unavailable. Browse ',h('a',{href:'/'},'all entries'),' or ',h('a',{href:'/about/'},'About'),'. Open search again to retry.'));
    status.textContent='The search index could not be loaded.';
  }
}
function openSearch() {openDialog(search,{focus:'input',onClose:()=>input.setAttribute('aria-expanded','false')});input.setAttribute('aria-expanded','true');void renderSearch();}
function openKeys(){openDialog(keys,{focus:'[data-single-keys]'});}
input.addEventListener('input',()=>void renderSearch());
input.addEventListener('keydown',e=>{
  if(e.key==='Escape'){e.preventDefault();closeDialog(search);}
  if(e.key==='Enter') {const current=nav.current();const url=e.shiftKey ? current?.dataset.source : current?.getAttribute('href');if(url){e.preventDefault();location.assign(url);}}
});
document.querySelectorAll('[data-open-search]').forEach(a=>a.addEventListener('click',e=>{if(e instanceof MouseEvent && (e.metaKey||e.ctrlKey||e.altKey||e.shiftKey))return;e.preventDefault();openSearch();}));
document.querySelectorAll<HTMLFormElement>('[data-home-search]').forEach(form=>form.addEventListener('submit',e=>{
  e.preventDefault();
  const query=form.querySelector<HTMLInputElement>('input[name=q]')!;
  input.value=query.value;
  // An Enter submission and a button click must each return focus to their actual opener.
  if(!form.contains(document.activeElement))query.focus();
  openSearch();
}));
document.querySelectorAll('[data-open-keys]').forEach(b=>b.addEventListener('click',openKeys));
bindSingleKeysSwitch(document.querySelector<HTMLInputElement>('[data-single-keys]')!,toast);
const actions: Record<string,()=>void>={theme:()=>{cycleTheme();},top:()=>scrollToSafe(window,{top:0})};
initKeyboard({search:openSearch,toggleSearch:()=>isOpen(search)?closeDialog(search):openSearch(),help:openKeys,keys:Object.fromEntries(keyMap.filter(k=>k.action).map(k=>[k.key,actions[k.action!]]))});
document.querySelectorAll('[data-top]').forEach(b=>b.addEventListener('click',actions.top));
if(location.pathname.replace(/\/$/,'')==='/search') {input.value=new URLSearchParams(location.search).get('q') || '';openSearch();}

const headings=Array.from(document.querySelectorAll<HTMLElement>('main.entry h2[id],main.entry h3[id]'));
const tocLinks=Array.from(document.querySelectorAll<HTMLAnchorElement>('.toc a[href^="#"],.toc-m a[href^="#"]'));
if(headings.length && 'IntersectionObserver' in window) {
  let current=headings[0];
  const observer=new IntersectionObserver(()=>{
    current=headings.filter(h=>h.getBoundingClientRect().top<Math.max(160,innerHeight*.3)).at(-1) || headings[0];
    tocLinks.forEach(a=>{if(a.hash===`#${current.id}`)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current');a.classList.toggle('on',a.hash===`#${current.id}`);});
    document.querySelectorAll('.toc li.h2').forEach(li=>li.classList.toggle('open',!!li.querySelector('[aria-current=location]')));
  },{rootMargin:'-10% 0px -65% 0px',threshold:[0,1]});
  headings.forEach(h=>observer.observe(h));
}
document.querySelectorAll('.toc-m a').forEach(a=>a.addEventListener('click',()=>{a.closest('details')!.open=false;}));
const header=document.querySelector('header.site')!;
if('ResizeObserver' in window)new ResizeObserver(()=>document.documentElement.style.setProperty('--header-height',`${header.getBoundingClientRect().height}px`)).observe(header);

// Every chart figure gets a Copy image button. CDN failures leave the server-rendered PNG visible and its button copies that PNG.
async function charts() {
  const figures=Array.from(document.querySelectorAll<HTMLElement>('figure[data-png]'));
  const liveFigures=figures.filter(f=>f.querySelector('.vl[data-spec]'));
  figures.filter(f=>!liveFigures.includes(f)).forEach(addPngCopyButton);
  if(!liveFigures.length)return;
  function load(src:string){return new Promise<void>((resolve,reject)=>{const s=document.createElement('script');s.src=src;s.onload=()=>resolve();s.onerror=reject;document.head.append(s);});}
  try {
    await load('https://cdn.jsdelivr.net/npm/vega@5.30.0');await load('https://cdn.jsdelivr.net/npm/vega-lite@5.21.0');await load('https://cdn.jsdelivr.net/npm/vega-embed@6.26.0');
    await Promise.all(liveFigures.map(async figure=>{const el=figure.querySelector<HTMLElement>('.vl[data-spec]')!;try{const r=await fetch(el.dataset.spec!);if(!r.ok)throw new Error('Chart not available');const spec=await r.json();
      const entryRoot=new URL(el.dataset.spec!,location.href);entryRoot.pathname=entryRoot.pathname.split('/charts/')[0]+'/';
      const assets=(node:any)=>{if(!node||typeof node!=='object')return;for(const [key,value] of Object.entries(node)){if(key==='url'&&typeof value==='string'&&!/^(https?:|\/|data:)/.test(value))node[key]=new URL(value,entryRoot).href;else if(value&&typeof value==='object')assets(value);}};assets(spec);
      await mountChart(el,spec,figure,entryIdFromSpec(entryRoot),(window as any).vegaEmbed);}catch{addPngCopyButton(figure);/* PNG fallback remains. */}}));
  }catch{liveFigures.forEach(addPngCopyButton);/* All PNG fallbacks remain. */}
}
void charts();

