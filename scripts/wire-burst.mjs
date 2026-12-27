// Burst helper: wires every guide in burst-targets.tsv into the guide list, the sitemap paths, the hub topics
// and the guide count test. Run once all the JSON files exist. Safe to rerun.
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
const R = (p) => new URL(`../${p}`, import.meta.url);
const rows = readFileSync(R('docs/research/buyer-searches/burst-targets.tsv'), 'utf8').trim().split('\n').slice(1).map((l) => l.split('\t'));
const topic = (path) =>
  /hosting|pricing|cost|too-expensive|lifetime|vs-labor/.test(path) ? 'pricing'
  : /private|chatgpt-safe|claude-ai|own-server|self-hosted-vs/.test(path) ? 'private-ai'
  : /alternative|vs-|zapier-keeps/.test(path) ? 'compare-tools'
  : /insurance|accounting|consultant|clinic|patient|agency/.test(path) ? 'by-business'
  : 'automation-ideas';
const camel = (s) => 'b' + s.replace(/[^a-z0-9]+(.)/g, (_, c) => c.toUpperCase()).replace(/^./, (c) => c.toUpperCase());
const missing = rows.filter(([, p]) => !existsSync(R(`src/lib/guides${p}.json`)));
if (missing.length) { console.log('missing:', missing.map((r) => r[1]).join(' ')); process.exit(1); }
let idx = readFileSync(R('src/lib/guides/index.ts'), 'utf8');
let meta = readFileSync(R('src/lib/site-meta.ts'), 'utf8');
let art = readFileSync(R('src/lib/articles.ts'), 'utf8');
for (const [, p] of rows) {
  const slug = p.slice(1), v = camel(slug);
  if (!idx.includes(`./${slug}.json'`)) {
    idx = idx.replace("\ntype GuideWords", `import ${v} from './${slug}.json' with { type: 'json' };\n\ntype GuideWords`).replace('\n\n\ntype GuideWords', '\n\ntype GuideWords');
    idx = idx.replace(/\n\]\.map\(withSteps\);/, `\n  ${v},\n].map(withSteps);`);
  }
  if (!meta.includes(`'${p}',`)) meta = meta.replace(/\n\] as const;/, `\n  '${p}',\n] as const;`);
  if (!art.includes(`'${p}':`)) art = art.replace(/\n\};\n\n\/\/ Featured/, `\n  '${p}': '${topic(p)}',\n};\n\n// Featured`);
}
writeFileSync(R('src/lib/guides/index.ts'), idx); writeFileSync(R('src/lib/site-meta.ts'), meta); writeFileSync(R('src/lib/articles.ts'), art);
const n = (idx.match(/^  [A-Za-z]\w*,$/gm) || []).length;
let t = readFileSync(R('test/guides.test.ts'), 'utf8').replace(/assert\.equal\(GUIDES\.length, \d+\)/, `assert.equal(GUIDES.length, ${n})`).replace(/test\('there are [\w-]+ guides/, `test('there are ${n} guides`);
writeFileSync(R('test/guides.test.ts'), t);
console.log(`wired ${rows.length} burst guides; ${n} guides in all`);
