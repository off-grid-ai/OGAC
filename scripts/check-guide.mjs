// Burst helper: checks guide JSON files against the same rules as test/guides.test.ts, with no build.
// Usage: node scripts/check-guide.mjs src/lib/guides/a.json [more.json]
import { readFileSync, existsSync } from 'node:fs';
const src = readFileSync(new URL('../src/lib/owner-copy-rules.ts', import.meta.url), 'utf8');
const rules = {};
for (const m of src.matchAll(/^\s{2}(\w+):\s*\n?\s*(\/.*\/[gimsuy]*),\s*$/gm)) rules[m[1]] = eval(m[2]);
const meta = readFileSync(new URL('../src/lib/site-meta.ts', import.meta.url), 'utf8');
const burst = readFileSync(new URL('../docs/research/buyer-searches/burst-targets.tsv', import.meta.url), 'utf8').split('\n').slice(1).map(l => l.split('\t')[1]).filter(Boolean);
const PATHS = new Set([...meta.matchAll(/'(\/[^']*)'/g)].map(m => m[1]).concat(burst));
const OURS = '{managedPrice}';
const RIVAL = new Set(['$29.99','$19.99','$103.50','$69','$9','$1.80','$49.99','$10','$50','$249.95','€20','€50','€667']);
const SRC = { Zapier:'https://zapier.com/pricing', Make:'https://www.make.com/en/pricing', n8n:'https://n8n.io/pricing/', Lindy:'https://www.lindy.ai/pricing', Gumloop:'https://www.gumloop.com/pricing', 'Relevance AI':'https://relevanceai.com/pricing' };
const all = (v, o=[]) => { if (typeof v==='string') o.push(v); else if (Array.isArray(v)) v.forEach(x=>all(x,o)); else if (v&&typeof v==='object') Object.values(v).forEach(x=>all(x,o)); return o; };
const wc = ss => ss.reduce((n,s)=>n+(s.match(/[\p{L}\p{N}$][\p{L}\p{N}$'.,%-]*/gu)?.length??0),0);
let bad = 0;
for (const f of process.argv.slice(2)) {
  const errs = []; let g;
  try { g = JSON.parse(readFileSync(f,'utf8')); } catch (e) { console.log(`✗ ${f}: bad JSON ${e.message}`); bad++; continue; }
  const filled = JSON.parse(JSON.stringify(g).replaceAll(OURS,'$149.50'));
  const strings = all(filled);
  for (const [k,re] of Object.entries(rules)) { const o = strings.filter(s=>re.test(s)); if (o.length) errs.push(`rule ${k}: "${o[0].slice(0,90)}"`); }
  const { meta:_m, path:_p, ...rest } = filled; const n = wc(all(rest)) + 60; // + the shared 14-day steps
  if (n < 900 || n > 1400) errs.push(`${n} words (900-1400, incl. ~60 shared)`);
  if (!(g.meta?.title?.length < 60)) errs.push(`title ${g.meta?.title?.length} chars (<60)`);
  const d = g.meta?.description?.length ?? 0; if (d < 70 || d > 160) errs.push(`description ${d} chars (70-160)`);
  if (!/\bOGAC\b/.test(g.meta?.description ?? '')) errs.push('description lacks OGAC');
  const a = filled.hero?.answer ?? '';
  if (!/\bOGAC\b/.test(a.split('. ').slice(0,2).join('. '))) errs.push('OGAC not in first two answer sentences');
  if (!/14 days/.test(a)) errs.push('answer lacks "14 days"'); if (!/no cost/.test(a)) errs.push('answer lacks "no cost"');
  if (!a.includes('$149.50')) errs.push('answer lacks {managedPrice}');
  const aw = wc([a]); if (aw < 35 || aw > 75) errs.push(`answer ${aw} words (35-75)`);
  for (const fig of strings.flatMap(s=>s.match(/[$€]\d[\d,]*(\.\d\d)?/g)??[])) if (fig!=='$149.50' && !RIVAL.has(fig)) errs.push(`unsourced figure ${fig}`);
  const { related:_r, ...claims } = filled; const text = all(claims).join(' ');
  for (const [r,h] of Object.entries(SRC)) if (new RegExp(`\\b${r}\\b`).test(text) && !(g.sources??[]).some(s=>s.href===h)) errs.push(`${r} named, pricing page ${h} not in sources`);
  for (const s of g.sources??[]) if (!/^https:\/\//.test(s.href)) errs.push(`source not https: ${s.href}`);
  const fq = g.faq?.items?.length ?? 0; if (fq < 5 || fq > 7) errs.push(`${fq} FAQ items (5-7)`);
  const rl = g.related?.length ?? 0; if (rl < 2 || rl > 4) errs.push(`${rl} related (2-4)`);
  for (const r of g.related??[]) { if (r.href===g.path) errs.push('related links to itself'); if (!PATHS.has(r.href)) errs.push(`related ${r.href} is not a page`); }
  if ((g.sections?.length??0) < 3) errs.push('fewer than 3 sections');
  if (new Set((g.sections??[]).map(s=>s.id)).size !== (g.sections??[]).length) errs.push('duplicate section ids');
  const route = new URL(`../src/app${g.path}/page.tsx`, import.meta.url); if (!existsSync(route)) errs.push(`no route src/app${g.path}/page.tsx`);
  if (errs.length) { bad++; console.log(`✗ ${f}\n  - ${errs.join('\n  - ')}`); } else console.log(`✓ ${f} (${n} words)`);
}
process.exit(bad ? 1 : 0);
