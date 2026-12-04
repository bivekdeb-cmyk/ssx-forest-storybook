// Mirrors a static Storybook build: starts from its entry files and follows every relative reference in
// HTML/JS/CSS/JSON (./x.js, ../sb-manager/x.js, assets/x, url(...), "/static/x.png") until nothing new is found.
import { mkdirSync, writeFileSync, existsSync } from 'node:fs';
import { dirname, posix } from 'node:path';
const [, , base, outDir] = process.argv;
const queue = ['index.html', 'iframe.html', 'index.json', 'project.json', 'favicon.svg', 'vite-inject-mocker-entry.js'];
const seen = new Set(), failed = [];
const textExt = /\.(html|js|mjs|css|json|svg)$/i;
const refRe = /(?:["'`(]|\bfrom\s+["']|import\(\s*["'])((?:\.{1,2}\/|\/)?[A-Za-z0-9_@.\-\/]+\.(?:js|mjs|css|json|svg|png|jpe?g|webp|avif|gif|woff2?|ttf|otf|mp4|webm|ico|txt))(?=["'`)?#])/g;
async function get(path) {
  const url = base.replace(/\/$/, '') + '/' + path;
  const res = await fetch(url);
  if (!res.ok) { failed.push(`${res.status} ${path}`); return; }
  const buf = Buffer.from(await res.arrayBuffer());
  const file = outDir + '/' + path; mkdirSync(dirname(file), { recursive: true }); writeFileSync(file, buf);
  if (!textExt.test(path)) return;
  const text = buf.toString('utf8');
  for (const m of text.matchAll(refRe)) {
    let ref = m[1];
    if (/^(https?:)?\/\//.test(ref)) continue;
    let resolved;
    if (ref.startsWith('/')) resolved = ref.slice(1);
    else if (ref.startsWith('./') || ref.startsWith('../')) resolved = posix.normalize(posix.join(posix.dirname(path), ref));
    else if (/^(assets|sb-manager|sb-addons|sb-common-assets|static|media|images|logos|fonts)\//.test(ref)) resolved = ref;
    else continue;
    if (resolved.startsWith('..') || resolved.includes('node_modules')) continue;
    if (!seen.has(resolved)) { seen.add(resolved); queue.push(resolved); }
  }
}
for (const q of queue) seen.add(q);
let i = 0; const workers = Array.from({ length: 12 }, async () => { while (i < queue.length) { const p = queue[i++]; try { await get(p); } catch (e) { failed.push(`ERR ${p} ${e.message}`); } } });
await Promise.all(workers);
console.log(`fetched ${seen.size - failed.length} files, ${failed.length} failed`);
console.log(failed.filter((f) => !f.startsWith('404')).slice(0, 20).join('\n'));
console.log('404s:', failed.filter((f) => f.startsWith('404')).length, failed.filter((f) => f.startsWith('404')).slice(0, 15).join(' | '));
