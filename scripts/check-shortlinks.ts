import { existsSync, readFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { BASE, ROOT, SHORTLINK_RE, getEntries } from '../src/lib/content';

// The short link code is the entry's own `shortlink` field. This returns every way the entries and the root site's registry disagree.
// The registry (semanticmachines repo, shortlinks/shortlinks.json) is only read when that checkout sits beside this repo's bucket.
export function shortlinkProblems(): string[] {
  const problems: string[] = [], seen = new Map<string,string>();
  const registryPath = resolve(ROOT, '../../02_lovable/semanticmachines/shortlinks/shortlinks.json');
  const registry = existsSync(registryPath) ? JSON.parse(readFileSync(registryPath, 'utf8')).links ?? {} : null;
  for (const entry of getEntries()) {
    const code = entry.shortlink;
    if (!code) { problems.push(`${entry.id}: no shortlink. Mint one in the semanticmachines repo (node scripts/shortlinks.mjs mint rs ${BASE}/${entry.id}/), deploy it, and add shortlink: rs-xxxx to the frontmatter`); continue; }
    if (!SHORTLINK_RE.test(code)) problems.push(`${entry.id}: shortlink ${code} is not rs- plus 4 characters from abcdefghjkmnpqrstuvwxyz234567`);
    if (seen.has(code)) problems.push(`${entry.id}: shortlink ${code} is already used by ${seen.get(code)}`);
    seen.set(code, entry.id);
    if (registry && registry[code]?.target !== `${BASE}/${entry.id}/`) problems.push(`${entry.id}: ${code} is not registered for this entry in the root site's shortlinks.json`);
  }
  return problems;
}
export const registryChecked = () => existsSync(resolve(ROOT, '../../02_lovable/semanticmachines/shortlinks/shortlinks.json'));
