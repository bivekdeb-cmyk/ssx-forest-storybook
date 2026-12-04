// Adds Forest to a mirrored ssx-ui Storybook build:
//  1. a "Palette: Default / Forest" toolbar item beside Brand / Theme / Pointer (preview annotations)
//  2. forest/forest.css (Forest's CSS, from the kit's docs/forest) and a small script in iframe.html that, when
//     Palette = Forest with Brand SSB and Theme Dark, adds that CSS + the serif and sets data-palette on <html>;
//     otherwise it removes them, so Default is exactly the original build.
import { readFileSync, writeFileSync, readdirSync, mkdirSync } from 'node:fs';
const [, , dir, kit] = process.argv;

// 1. toolbar
const iframeJs = readdirSync(dir + '/assets').find((f) => /^iframe-.*\.js$/.test(f) && readFileSync(`${dir}/assets/${f}`, 'utf8').includes('initialGlobals:{brand:"sst"'));
let js = readFileSync(`${dir}/assets/${iframeJs}`, 'utf8');
const A = 'dynamicTitle:!0}}},initialGlobals:{brand:"sst",theme:"light",pointer:"auto"}';
if (js.split(A).length !== 2) throw new Error('toolbar anchor not found exactly once in ' + iframeJs);
js = js.replace(A, 'dynamicTitle:!0}},palette:{description:"Forest: the SSB dark palette from the UG page (shows with Brand SSB + Theme Dark)",toolbar:{title:"Palette",icon:"contrast",items:[{value:"default",title:"Default"},{value:"forest",title:"Forest"}],dynamicTitle:!0}}},initialGlobals:{brand:"sst",theme:"light",pointer:"auto",palette:"default"}');
writeFileSync(`${dir}/assets/${iframeJs}`, js);

// 2. Forest's CSS, and the switch
mkdirSync(dir + '/forest', { recursive: true });
const css = ['docs/forest/forest.css', 'docs/forest/theme-utilities.css'].map((f) => readFileSync(`${kit}/${f}`, 'utf8')).join('\n');
writeFileSync(dir + '/forest/forest.css', css);
const script = `<script>
/* Forest (review build): Palette = Forest + Brand SSB + Theme Dark turns Forest on; anything else is the original. */
(function () {
  var SERIF = 'https://fonts.googleapis.com/css2?family=Source+Serif+4:opsz,wght@8..60,200..900&display=swap';
  function link(id, href) { if (document.getElementById(id)) return; var l = document.createElement('link'); l.id = id; l.rel = 'stylesheet'; l.href = href; document.head.appendChild(l); }
  function drop(id) { var e = document.getElementById(id); if (e) e.remove(); }
  function apply(g) {
    if (!g) return;
    var on = g.palette === 'forest' && g.brand === 'ssb' && g.theme === 'dark';
    if (on) { link('ssx-forest-css', './forest/forest.css'); link('ssx-forest-serif', SERIF); document.documentElement.setAttribute('data-palette', 'forest'); }
    else { document.documentElement.removeAttribute('data-palette'); drop('ssx-forest-css'); drop('ssx-forest-serif'); }
  }
  function hook() {
    var ch = window.__STORYBOOK_ADDONS_CHANNEL__;
    if (!ch) return setTimeout(hook, 30);
    ch.on('setGlobals', function (e) { apply(e && e.globals); });
    ch.on('globalsUpdated', function (e) { apply(e && e.globals); });
  }
  hook();
})();
</script>`;
let html = readFileSync(dir + '/iframe.html', 'utf8');
if (html.includes('ssx-forest-css')) throw new Error('already patched');
// The five Forest-only stories (Foundations / Forest) live in the kit's Storybook at ./forest-kit/, not in this
// copy of staging. Send any link to them there instead of showing "Couldn't find story".
const toKit = (file) => `<script>
(function () {
  var q = location.search;
  if (/(?:path=\\/(?:story|docs)\\/|[?&]id=)foundations-forest--/.test(q)) location.replace('./forest-kit/${file}' + q + location.hash);
})();
</script>`;
html = html.replace('<head>', '<head>\n' + toKit('iframe.html'));
html = html.replace('</head>', script + '\n</head>');
writeFileSync(dir + '/iframe.html', html);
// One site: show the kit's Forest stories inside this Storybook's sidebar, through Storybook composition
// (refs). The build ships an empty window['REFS']; point it at ./forest-kit (resolved against this page, so it
// works on github.io and on localhost alike). Composed story ids are prefixed with the ref's key, so an old
// link to /story/foundations-forest--x is rewritten to /story/forest_foundations-forest--x.
let manager = readFileSync(dir + '/index.html', 'utf8');
if (manager.split("window['REFS'] = {}").length !== 2) throw new Error("window['REFS'] slot not found exactly once");
manager = manager.replace("window['REFS'] = {}", "window['REFS'] = { forest: { id: 'forest', title: 'Forest theme (SSB dark)', url: new URL('./forest-kit', location.href).href.replace(/\\/$/, '') } }");
manager = manager.replace('<head>', `<head>
<script>
(function () {
  var q = location.search;
  if (/path=\\/(?:story|docs)\\/foundations-forest--/.test(q)) location.replace(location.pathname + q.replace(/(path=\\/(?:story|docs)\\/)(foundations-forest--)/, '$1forest_$2') + location.hash);
})();
</script>`);
writeFileSync(dir + '/index.html', manager);
console.log('patched', iframeJs, '+ iframe.html + index.html + forest/forest.css (' + css.length + ' chars)');
