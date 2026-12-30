/* Bundle everything into one file, twice: a standalone page and an artifact page. */
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..');
const read = p => fs.readFileSync(path.join(ROOT, p), 'utf8');

const html = read('index.html');
/* v1.20.1: the fonts go inside the bundle too, as data URIs, so the
   single-file page needs nothing from anywhere else */
/* v1.150.1: tidied first (tests/tidy.js): no notes, and rules written the
   same for every table written once */
const tidy = require('./tidy.js');
const cssSrc = read('css/style.css');
const fonts = c => c.replace(/url\("\.\.\/fonts\/([^"]+\.woff2)"\)/g, (m, f) =>
  'url("data:font/woff2;base64,' + fs.readFileSync(path.join(ROOT, 'fonts', f)).toString('base64') + '")');

/* The cache name has to CHANGE every release or the browser never notices a
   new service worker and the "Update ready" bar never appears. So it is
   derived from GG.VERSION rather than typed in by hand. */
const versionMatch = read('src/data/changelog.js').match(/GG\.VERSION\s*=\s*'([^']+)'/);
if (!versionMatch) { console.error('could not find GG.VERSION in src/data/changelog.js'); process.exit(1); }
const VERSION = versionMatch[1];
const CACHE_NAME = 'guins-garden-v' + VERSION;

/* v1.105.1: the single-file pages leave out the scripts' comments and
   indenting (about a quarter of their size). The scripts on the site itself
   keep theirs. bare() only drops comments, blank lines and the spaces at the
   start and end of lines, never anything inside a string or a regular
   expression, and keeps every line break where code was, so the code is
   exactly the same. If it cannot read a file it leaves that file as it is. */
/* v1.180.1: and most line breaks too: a line that ends with ; { , ( [ or :
   (or } just before a line that starts with } ) ] , or ;) runs on into the
   next one, which is never where the browser adds a missing semicolon, and a
   0 before a decimal point goes (0.5 is .5). The browser builds exactly the
   same program from it (tests20470/joined.js compares every script's tree). */
/* v1.129.1: and the spaces inside a line too, except where they are
   needed: between two words (var x, return a, in, typeof), between two
   pluses, two minuses or two slashes (a + +b, a - -b), and between a
   number and a dot. A space before a comment is kept for the comment to
   take. The words and signs the browser reads are the same; only the gaps
   between them go (tests19450/tokens.js reads every script both ways). */
var WORD = /[\w$\\\u0080-\uffff]/;
function keep(pv, nx, nx2) {
  if (!pv || nx === undefined || nx === '\n' || nx === '\r') return false;
  if (nx === '/' && (nx2 === '/' || nx2 === '*')) return true;
  if (WORD.test(pv) && WORD.test(nx)) return true;
  if (pv === nx && (pv === '+' || pv === '-' || pv === '/')) return true;
  return /[0-9]/.test(pv) && nx === '.';
}
/* v1.230.1: and in a string in quotes, a letter written as its code
   (\u2019 for a curly apostrophe, \u00b0 for the degree sign, about 1,700
   of them) is written as the letter itself, one character for six; the
   page is UTF-8, and the string holds exactly the same letters. Codes
   that do not show (spaces of no width, marks that join or turn text,
   line and paragraph separators, halves of a pair) and any below U+00A0
   stay as they are, and so does anything in a `template`. */
function plainU(s) {
  var o = '', k = 0;
  while (k < s.length) {
    if (s[k] !== '\\') { o += s[k]; k++; continue; }
    var m = /^u([0-9a-fA-F]{4})/.exec(s.slice(k + 1, k + 6)), cp = m ? parseInt(m[1], 16) : -1;
    if (cp >= 0xA0 && cp !== 0xAD && !(cp >= 0x300 && cp <= 0x36F) && !(cp >= 0x2000 && cp <= 0x200F) && !(cp >= 0x2028 && cp <= 0x202F) && !(cp >= 0x205F && cp <= 0x206F) &&
        !(cp >= 0xD800 && cp <= 0xDFFF) && !(cp >= 0xFE00 && cp <= 0xFE0F) && cp !== 0xFEFF && cp < 0xFFF0) { o += String.fromCharCode(cp); k += 6; continue; }
    o += s.substr(k, 2); k += 2;
  }
  return o;
}
function bare(src) {
  var out = [], i = 0, n = src.length, line = '';
  function nl() { line = line.replace(/[ \t]+$/, ''); if (line) out.push(line); line = ''; while (i < n && (src[i] === ' ' || src[i] === '\t')) i++; }
  function prevSig() { var t = line.replace(/\s+$/, ''); if (t) return t; for (var k = out.length - 1; k >= 0; k--) if (out[k]) return out[k]; return ''; }
  var reBefore = /[(,=:[!&|?{};+\-*%<>~^]$/, kwBefore = /(^|[^\w$.])(return|typeof|case|do|else|in|instanceof|void|delete|new|throw)$/;
  while (i < n && (src[i] === ' ' || src[i] === '\t')) i++;
  while (i < n) {
    var c = src[i], d = src[i + 1], j;
    if (c === '\r') { i++; continue; }
    if (c === '\n') { i++; nl(); continue; }
    if (c === '/' && d === '/') { while (i < n && src[i] !== '\n') i++; continue; }
    if (c === '/' && d === '*') {
      j = src.indexOf('*/', i + 2); if (j < 0) throw new Error('unclosed comment at ' + i);
      var multi = src.slice(i, j).indexOf('\n') >= 0; i = j + 2;
      if (multi) nl(); else if (line && !/\s$/.test(line)) line += ' ';
      continue;
    }
    if (c === '"' || c === "'" || c === '`') {
      j = i + 1; while (j < n && src[j] !== c) { if (src[j] === '\\') j++; else if (c !== '`' && src[j] === '\n') throw new Error('newline in string at ' + i); j++; }
      line += c === '`' ? src.slice(i, j + 1) : plainU(src.slice(i, j + 1)); i = j + 1; continue;
    }
    if (c === '/') {
      var p = prevSig();
      if (p === '' || reBefore.test(p) || kwBefore.test(p)) {
        j = i + 1; var cls = false;
        while (j < n) { var x = src[j]; if (x === '\\') { j += 2; continue; } if (x === '\n') throw new Error('newline in regex at ' + i); if (x === '[') cls = true; else if (x === ']') cls = false; else if (x === '/' && !cls) break; j++; }
        j++; while (j < n && /[a-z]/.test(src[j])) j++;
        line += src.slice(i, j); i = j; continue;
      }
    }
    if (c === '0' && d === '.' && /[0-9]/.test(src[i + 2] || '') && !/[\w$.?\\\u0080-\uffff]/.test(line.charAt(line.length - 1))) { i++; continue; }
    if (c === ' ' || c === '\t') {
      j = i; while (j < n && (src[j] === ' ' || src[j] === '\t')) j++;
      if (keep(line.charAt(line.length - 1), src[j], src[j + 1])) line += ' ';
      i = j; continue;
    }
    line += c; i++;
  }
  nl();
  var r = out[0] || '';
  for (var k = 1; k < out.length; k++) {
    var e = r.charAt(r.length - 1), f = out[k].charAt(0);
    r += (/[;{,(\[:]/.test(e) || (e === '}' && /[})\],;]/.test(f)) ? '' : '\n') + out[k];
  }
  return r + '\n';
}
function bareOr(s, name) {
  try { return bare(s); } catch (e) { console.warn('kept ' + name + ' as it is: ' + e.message); return s; }
}

const scripts = [...html.matchAll(/<script src="([^"]+)"><\/script>/g)].map(m => m[1]);
/* v1.192.1: without the comment line naming each script before it (about
   8 KB over 230 scripts); they are joined by a line break as before. */
const joined = scripts.map(s => bareOr(read(s), s)).join('\n');
/* v1.294.1: and the names used only inside a script's own functions (its
   local variables, the names of its own functions and their arguments) are
   given short ones, by terser's mangler and nothing else: no property, no
   global and no name in GG is touched, and nothing is moved, joined or
   dropped (compress is off). That is about 390 KB less. The site itself
   keeps its scripts as they are. Where terser cannot be found, or fails,
   the scripts go in as bare() left them, with a warning
   (tests23300/mangled.js plays the mangled page against the site). */
function mangled(code) {
  var T = null;
  try { T = require('terser'); } catch (e) { console.warn('terser not found: the scripts keep their own names'); return code; }
  try {
    var r = T.minify_sync(code, { compress: false, mangle: { toplevel: false, keep_fnames: false }, ecma: 2015,
      format: { ascii_only: false, comments: false, inline_script: true, max_line_len: 32000, semicolons: true } });
    if (r && typeof r.code === 'string' && r.code.length > 1000) return r.code + '\n';
    console.warn('terser gave nothing back: the scripts keep their own names');
  } catch (e) { console.warn('terser failed (' + e.message + '): the scripts keep their own names'); }
  return code;
}
const js = mangled(joined);

// body markup only (between <body> and the first <script>)
const bodyStart = html.indexOf('<body>') + '<body>'.length;
const bodyEnd = html.indexOf('<script src=');
const markupSrc = html.slice(bodyStart, bodyEnd).trim();
const markup = tidy.tidyMarkup(markupSrc);
const css = fonts(tidy.mergeCss(cssSrc, markupSrc));
/* v1.197.1: and each long list of table ids in it written once as a short
   code, written out again by a few lines of script before the page shows
   (tests/tidy.js packCss); the same style sheet reaches the browser */
const packed = tidy.packCss(css);
if (!packed) console.warn('kept the style sheet as it is');
const styleBlock = packed ? '<style id="ggcss">\n' + packed.css + '\n</style>\n<script>' + packed.script + '</script>' : '<style>\n' + css + '\n</style>';

const iconData = {};
['icon-192.png', 'icon-512.png', 'icon-512-maskable.png'].forEach(n => {
  iconData[n] = 'data:image/png;base64,' + fs.readFileSync(path.join(ROOT, 'icons', n)).toString('base64');
});

fs.mkdirSync(path.join(ROOT, 'dist'), { recursive: true });

/* --- 1. standalone page for GitHub Pages (flat file layout) --- */
const standalone = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,maximum-scale=1,viewport-fit=cover,user-scalable=no">
<meta name="theme-color" content="#5fa855">
<meta name="description" content="Guin's Garden - a gentle bug catching adventure.">
<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-status-bar-style" content="black-translucent">
<link rel="manifest" href="manifest.json">
<link rel="icon" href="icon-192.png">
<link rel="apple-touch-icon" href="icon-192.png">
<title>Guin's Garden</title>
${styleBlock}
</head>
<body>
${markup}
<script>
${js}
</script>
</body>
</html>
`;
/* v1.450.1: the one-file page goes out packed, as the copy in Claude is
   (tests/pack.js): its one big script deflated, in a script the browser
   does not run, and a little script that unpacks it and runs it in its
   place before the page goes on; under half the size, the same program.
   If it cannot be packed, it goes out as it is. */
let standaloneOut = standalone;
try { const pk = require('./pack.js').packPage(standalone); if (pk) standaloneOut = pk; else console.warn('kept the one-file page unpacked'); } catch (e) { console.warn('kept the one-file page unpacked (' + e.message + ')'); }
fs.writeFileSync(path.join(ROOT, 'dist', 'index.html'), standaloneOut);

/* --- 2. artifact page (no doctype/head/body wrapper; fully self-contained) --- */
const artifact = `<title>Guin's Garden</title>
${styleBlock}
${markup}
<script>
${js.replace("navigator.serviceWorker.register('sw.js')", "Promise.reject()")}
</script>
`;
fs.writeFileSync(path.join(ROOT, 'dist', 'artifact.html'), artifact);

/* --- 3. flat manifest + service worker for the Pages build --- */
fs.writeFileSync(path.join(ROOT, 'dist', 'manifest.json'), JSON.stringify({
  name: "Guin's Garden", short_name: "Guin's Garden",
  description: 'A gentle bug catching adventure - explore, collect and build terrariums.',
  start_url: './index.html', scope: './', display: 'fullscreen', orientation: 'any',
  background_color: '#9ed98a', theme_color: '#5fa855',
  icons: [
    { src: 'icon-192.png', sizes: '192x192', type: 'image/png', purpose: 'any' },
    { src: 'icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'any' },
    { src: 'icon-512-maskable.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' }
  ]
}, null, 2));

fs.writeFileSync(path.join(ROOT, 'dist', 'sw.js'), `/* Guin's Garden service worker */
const CACHE = '${CACHE_NAME}';
const ASSETS = ['./', './index.html', './manifest.json',
  './icon-192.png', './icon-512.png', './icon-512-maskable.png'];
self.addEventListener('install', e => {
  /* v1.36: fetch every file fresh from the site (cache: 'reload'), not
     from the browser's own short-term copy, so a new version can never
     be stored with an older version's files in it */
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(ASSETS.map(u => new Request(u, { cache: 'reload' })))).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  /* only the page itself falls back to the saved page with no internet */
  const page = e.request.mode === 'navigate';
  e.respondWith(caches.match(e.request).then(hit => hit || fetch(e.request).then(res => {
    if (res.ok && !new URL(e.request.url).search) {
      const copy = res.clone();
      caches.open(CACHE).then(c => c.put(e.request, copy)).catch(() => {});
    }
    return res;
  }).catch(() => page ? caches.match('./index.html') : Response.error())));
});
self.addEventListener('message', e => {
  if (e.data && e.data.type === 'SKIP_WAITING') self.skipWaiting();
});
`);

['icon-192.png', 'icon-512.png', 'icon-512-maskable.png'].forEach(n => {
  fs.copyFileSync(path.join(ROOT, 'icons', n), path.join(ROOT, 'dist', n));
});

const kb = f => (fs.statSync(path.join(ROOT, 'dist', f)).size / 1024).toFixed(1) + ' KB';
console.log('dist/index.html   ', kb('index.html'));
console.log('dist/artifact.html', kb('artifact.html'));
/* keep the source service worker in step, so a local run matches the build */
{
  const swPath = path.join(ROOT, 'sw.js');
  const sw = fs.readFileSync(swPath, 'utf8');
  let fixed = sw.replace(/const CACHE = '[^']*';/, "const CACHE = '" + CACHE_NAME + "';");
  /* v1.92.1: the hash of every file in ASSETS (the first 16 hex digits of
     its SHA-256), so an update only downloads the files that changed. './'
     is the page itself. A file of the page that is missing from ASSETS
     stops the build, since it would not work offline. */
  const am = fixed.match(/const ASSETS = (\[[\s\S]*?\]);/);
  if (!am) { console.error('could not find ASSETS in sw.js'); process.exit(1); }
  const assets = new Function('return ' + am[1])();
  const missing = scripts.map(s => './' + s).filter(s => assets.indexOf(s) < 0);
  if (missing.length) { console.error('missing from ASSETS in sw.js: ' + missing.join(', ')); process.exit(1); }
  const crypto = require('crypto'), hashes = {};
  assets.forEach(u => {
    const f = path.join(ROOT, u === './' ? 'index.html' : u.replace(/^\.\//, ''));
    hashes[u] = crypto.createHash('sha256').update(fs.readFileSync(f)).digest('hex').slice(0, 16);
  });
  fixed = fixed.replace(/const HASHES = \{[^}]*\};/, 'const HASHES = ' + JSON.stringify(hashes) + ';');
  if (fixed !== sw) fs.writeFileSync(swPath, fixed);
}

console.log('version ' + VERSION + '  cache ' + CACHE_NAME);
console.log('files:', fs.readdirSync(path.join(ROOT, 'dist')).join(', '));
