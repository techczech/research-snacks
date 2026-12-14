// energycalculator.semanticmachines.fyi/method.md: the method prompt (canonical source content/ai-electricity/method.md).
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { ROOT } from '../../lib/content';
export function GET() { return new Response(readFileSync(join(ROOT, 'content/ai-electricity/method.md'), 'utf8'), { headers: { 'Content-Type': 'text/markdown; charset=utf-8' } }); }
