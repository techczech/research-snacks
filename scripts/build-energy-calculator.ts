// Assemble energycalculator.semanticmachines.fyi from the Research Snacks build (Dominik, 14 Dec 2026).
// The pages are built by Astro under site/energy-calculator/ from the same components and numbers as
// /ai-electricity/, then moved here to dist-energy/ with the shared stylesheets, scripts and the example report.
// Deploy: scripts/deploy-energy-calculator.sh (Cloudflare Pages project energy-calculator).
import { cpSync, existsSync, mkdirSync, readdirSync, rmSync, writeFileSync, renameSync } from 'node:fs';
import { join } from 'node:path';
const ROOT = join(import.meta.dir, '..'), SITE = join(ROOT, 'site'), SRC = join(SITE, 'energy-calculator'), OUT = join(ROOT, 'dist-energy');
if (!existsSync(join(SRC, 'index.html'))) throw new Error('site/energy-calculator/index.html missing: run astro build first');
rmSync(OUT, { recursive: true, force: true }); mkdirSync(OUT, { recursive: true });
cpSync(SRC, OUT, { recursive: true });
cpSync(join(SITE, '_astro'), join(OUT, '_astro'), { recursive: true });
for (const f of ['style.css', 'house.css', 'compact.css']) cpSync(join(SITE, f), join(OUT, f));
cpSync(join(SITE, 'tools/ai-electricity-report-example'), join(OUT, 'report-example'), { recursive: true });
writeFileSync(join(OUT, 'favicon.svg'), `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><rect width="32" height="32" rx="7" fill="#202f61"/><path d="M18 4 8 18h7l-2 10 10-14h-7z" fill="#f0a830"/></svg>\n`);
writeFileSync(join(OUT, 'robots.txt'), 'User-agent: *\nAllow: /\nSitemap: https://energycalculator.semanticmachines.fyi/sitemap.xml\n');
writeFileSync(join(OUT, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${['/', '/report-example/', '/method.md'].map(p => `<url><loc>https://energycalculator.semanticmachines.fyi${p}</loc></url>`).join('\n')}\n</urlset>\n`);
// Any site may frame any page: no X-Frame-Options and no CSP frame-ancestors (same rule as Research Snacks).
writeFileSync(join(OUT, '_headers'), `/*.md\n  Content-Type: text/markdown; charset=utf-8\n\n/llms.txt\n  Content-Type: text/plain; charset=utf-8\n\n/share-card-template.svg\n  Access-Control-Allow-Origin: *\n\n/_astro/*\n  Access-Control-Allow-Origin: *\n`);
rmSync(SRC, { recursive: true, force: true }); // not part of Research Snacks
console.log(`dist-energy: ${readdirSync(OUT).length} entries`);
