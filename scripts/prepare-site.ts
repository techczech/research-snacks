import { cpSync, existsSync, mkdirSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { getEntries, getAbout, referencesRIS, ROOT, renderMarkdown } from '../src/lib/content';
import {resolveDatasets, catalogueSource} from '../src/lib/datasets';
import {createHash} from 'node:crypto';
import {readFileSync} from 'node:fs';
import {readingSurfaces} from '../src/lib/reading';
const entries = getEntries(); getAbout(); // Fail before touching the previous output.
resolveDatasets(entries); // A stale catalogue snack link must fail every build.
for(const [name,sha] of Object.entries(catalogueSource.sha256)){
  if(createHash('sha256').update(readFileSync(join(ROOT,'data',name))).digest('hex')!==sha)throw new Error(`Catalogue snapshot checksum differs: ${name}; re-sync it`);
}
const dest = join(ROOT,'.generated/public');
rmSync(dest,{recursive:true,force:true}); mkdirSync(dest,{recursive:true});
for (const asset of ['style.css','copy.js','_headers','_redirects']) cpSync(join(ROOT,'scripts/assets',asset),join(dest,asset));
cpSync(join(ROOT,'scripts/assets/tools'),join(dest,'tools'),{recursive:true});
// A bundled tool that ships a copy-image.js gets its script tag here, not in the generated HTML (which is rebuilt from the data
// repository and would drop it). The tool belongs to the entry whose body embeds it; data-short is that entry's short link.
for(const x of entries)for(const [,slug] of String(x._body).matchAll(/\]\(\/tools\/([a-z0-9-]+)\//g)){
  const page=join(dest,'tools',slug,'index.html');
  if(!existsSync(page)||!existsSync(join(dest,'tools',slug,'copy-image.js')))continue;
  if(!x.shortlink)throw new Error(`${x.id}: the ${slug} tool needs the entry's shortlink for its Copy image footer`);
  const html=readFileSync(page,'utf8');
  if(html.includes('copy-image.js'))continue;
  if(!html.includes('</body>'))throw new Error(`${slug}: no </body> to add the Copy image script before`);
  writeFileSync(page,html.replace('</body>',`<script src="copy-image.js" data-short="${x.shortlink}" defer></script></body>`));
}
for(const name of ['house','compact'])cpSync(join(ROOT,'src/styles',name+'.css'),join(dest,name+'.css'));
mkdirSync(join(dest,'data-sources'),{recursive:true});
for(const name of ['datasets.csv','datasets.json'])cpSync(join(ROOT,'data',name),join(dest,'data-sources',name));
for (const x of entries) {
  const unexpected=readdirSync(x._folder).filter(n=>!['index.md','charts','.DS_Store'].includes(n));
  if(unexpected.length)throw new Error(`${x.id}: entries contain only index.md and charts/; put research files in the checking repository`);
  mkdirSync(join(dest,x.id),{recursive:true});
  if(existsSync(join(x._folder,'charts')))cpSync(join(x._folder,'charts'),join(dest,x.id,'charts'),{recursive:true});
  const reading=readingSurfaces(renderMarkdown(x._body,x._folder),x.id);
  mkdirSync(join(dest,x.id,'tables'),{recursive:true});
  for(const v of reading.visuals)if(v.csv)writeFileSync(join(dest,x.id,'tables',v.id+'.csv'),v.csv);
  if (x.references?.length) writeFileSync(join(dest,x.id,'references.ris'),referencesRIS(x.references));
}
console.log(`Prepared ${entries.length} entries; privacy checks passed.`);
