import {datasetsMarkdown,datasetsForSnack} from '../lib/datasets';
import {tagLabel} from '../lib/labels';
import {getHomeData} from '../lib/home';
import {primaryCategory} from '../lib/feed';
import {readingSurfaces,figuresMarkdown} from '../lib/reading';
import { getEntries, getAbout, NAME, TAGLINE, BASE, pageCitation, files, ROOT, names, renderMarkdown, researchFiles } from '../lib/content';
import { citeText } from '../scripts/kit/citation';
import { relative } from 'node:path';
const entries = getEntries();
const home=getHomeData(entries);
const index = `# ${NAME}\n\n${home.copy.intro}\n\n## Subjects\n\n${home.subjects.map(s=>`- [${s.label} (${s.count})](${BASE}/?cat=${s.id})`).join('\n')}\n\n## Topics\n\n${home.tags.map(t=>`[${t.label} (${t.count})](${BASE}/tags/${encodeURIComponent(t.tag)}/)`).join(' · ')}\n\n## All checks, newest first\n\n`+entries.map(x=>`## [${x.title}](${BASE}/${x.id}/)\n\n${x.date}${x.category ? " · "+x.category : ""}\n\nAim: ${x.aim}\n\n${x.kind === 'tool' ? 'Result' : 'Finding'}: ${x.finding}\n\nTime taken: ${x.time_taken}\n\n${x.summary}\n`).join('\n');
export function getStaticPaths() {
  const pages = [{path:'data-sources/index',body:datasetsMarkdown(entries)},{path:'index',body:index},{path:'about/index',body:getAbout()+'\n\n## Subscribe\n\n[Subscribe (RSS)]('+BASE+'/rss.xml)\n'},{path:'search/index',body:'# Search Research Snacks\n\n'+index}];
  for(const tag of [...new Set(entries.flatMap(x=>[primaryCategory(x),...names(x.tags)]))])pages.push({path:`tags/${tag}/index`,body:`# ${tagLabel(tag)}\n\n`+entries.filter(x=>primaryCategory(x)===tag||names(x.tags).includes(tag)).map(x=>`[${x.title}](/${x.id}/index.md)\n\n${x.summary}`).join('\n\n')});
  for(const x of entries)pages.push({path:`${x.id}/figures/index`,body:figuresMarkdown(readingSurfaces(renderMarkdown(x._body,x._folder),x.id),x.id,x.title)});
  for (const x of entries) pages.push({path:`${x.id}/index`,body:`# ${x.title}\n\n[Figures and tables](/${x.id}/figures/index.md)\n\nDate: ${x.date}\n\nAuthor: ${names(x.author || "Dominik Lukeš").join(", ")}\n\nAim: ${x.aim}\n\nPrompted by: ${x.prompted_by.background} ([${x.prompted_by.title}](${x.prompted_by.url}))\n\n${x.kind === 'tool' ? 'Result' : 'Finding'}: ${x.finding}\n\nTime taken: ${x.time_taken}\n\nHuman time: ${x.human_time}\n\nTools: ${x.tools.join("; ")}\n\nData sources: ${x.data_sources.join("; ")}\n\n${x.summary}\n\n${x._body}\n\n${datasetsForSnack(x.id).length?'### Data sources\n\n'+datasetsForSnack(x.id).map(d=>`- [${d.title}](/data-sources/#${d.id})`).join('\n')+'\n\n':''}### Check it yourself\n\nhttps://github.com/techczech/research-snacks-data/tree/main/snacks/${x.id}\n\nArchived collection: https://doi.org/10.5281/zenodo.24370344\n\n### References\n\n${(x.references || []).map((r:any)=>`${(r.authors || []).join('; ')}. ${r.title}. ${r.doi ? 'https://doi.org/'+r.doi : r.url || ''}`).join('\n\n')}\n\n### Files\n\n${[...files(x._folder).filter(f=>!f.endsWith('/index.md')).map(f=>({path:relative(x._folder,f),url:`${BASE}/${x.id}/${relative(x._folder,f)}`})),...researchFiles(x.id)].map(f=>`- [${f.path}](${f.url})`).join('\n')}\n\n### Cite this page\n\n${citeText(pageCitation(x.title,`/${x.id}/`,x))}\n`});
  return pages.map(p=>({params:{page:p.path},props:{body:p.body}}));
}
export function GET({props}: {props:{body:string}}) { return new Response(props.body,{headers:{'Content-Type':'text/markdown; charset=utf-8'}}); }
