/* v1.150.1: tidying for the single-file pages only (the site keeps its
   files as they are). Three things, none of which changes what is shown:

   1. The style sheet loses its notes and the gaps between rules.
   2. Rules that are written out the same for every table (#ad-say,
      #mj-say, #ss-say ... all with the same settings) are written once,
      with all their names in front. A rule only joins its group if that
      cannot change which setting wins on any part of the page: when two
      rules could reach the same thing, are just as specific and set the
      same kind of setting, the one written later wins, so such pairs keep
      the order they had (tests19870/tidy.js checks every part of the page
      both ways).
   3. The page's markup loses its notes and the spaces at the start of
      each line. A line break stays wherever there was one. */
'use strict';

function stripComments(css) {
  var out = '', i = 0, n = css.length;
  while (i < n) {
    var c = css[i];
    if (c === '/' && css[i + 1] === '*') {
      var j = css.indexOf('*/', i + 2); if (j < 0) throw new Error('unclosed comment');
      i = j + 2; continue;
    }
    if (c === '"' || c === "'") {
      var k = i + 1; while (k < n && css[k] !== c) { if (css[k] === '\\') k++; k++; }
      out += css.slice(i, k + 1); i = k + 1; continue;
    }
    out += c; i++;
  }
  return out;
}

/* top-level statements: { pre: selector or at-rule text, body: inside the
   braces } (strings and nested braces followed) */
function statements(css) {
  var list = [], i = 0, n = css.length;
  while (i < n) {
    while (i < n && /\s/.test(css[i])) i++;
    if (i >= n) break;
    var start = i, depth = 0, open = -1;
    for (; i < n; i++) {
      var c = css[i];
      if (c === '"' || c === "'") { var k = i + 1; while (k < n && css[k] !== c) { if (css[k] === '\\') k++; k++; } i = k; continue; }
      if (c === ';' && depth === 0) { i++; break; }
      if (c === '{') { if (depth === 0) open = i; depth++; }
      else if (c === '}') { depth--; if (depth === 0) { i++; break; } }
    }
    if (open < 0) { list.push({ raw: css.slice(start, i).trim(), pre: null }); continue; }
    list.push({ pre: css.slice(start, open).trim(), body: css.slice(open + 1, i - 1) });
  }
  return list;
}

function splitTop(s, ch) {
  var parts = [], depth = 0, last = 0, q = null;
  for (var i = 0; i < s.length; i++) {
    var c = s[i];
    if (q) { if (c === '\\') i++; else if (c === q) q = null; continue; }
    if (c === '"' || c === "'") q = c;
    else if (c === '(' || c === '[') depth++;
    else if (c === ')' || c === ']') depth--;
    else if (c === ch && depth === 0) { parts.push(s.slice(last, i)); last = i + 1; }
  }
  parts.push(s.slice(last));
  return parts;
}

/* how specific a single selector is, as one number */
function specificity(sel) {
  var s = sel.replace(/:where\([^)]*\)/g, '').replace(/:(not|is|has)\(([^)]*)\)/g, ' $2 ');
  var a = (s.match(/#[\w-]+/g) || []).length;
  var pe = (s.match(/::[\w-]+|:(before|after|first-line|first-letter)\b/g) || []).length;
  s = s.replace(/::[\w-]+|:(before|after|first-line|first-letter)\b/g, '');
  var b = (s.match(/\.[\w-]+|\[[^\]]*\]|:[\w-]+/g) || []).length;
  var c = pe;
  s.replace(/\[[^\]]*\]/g, '').split(/[\s>+~]+/).forEach(function (part) { if (/^[a-zA-Z][\w-]*/.test(part)) c++; });
  return a * 10000 + b * 100 + c;
}

/* settings that can overwrite each other (margin and margin-top, inset and
   top, gap and row-gap) count as one kind */
function family(prop) {
  var p = prop.trim().toLowerCase().replace(/^-(webkit|moz|ms|o)-/, '');
  if (/^(top|right|bottom|left|inset)(-|$)/.test(p)) return 'inset';
  if (/(^|-)gap$/.test(p)) return 'gap';
  if (/^(place|align|justify)-/.test(p)) return 'align';
  if (/^(min|max)-(width|height)$/.test(p) || /^(width|height)$/.test(p)) return p;
  return p.split('-')[0];
}
function families(body) {
  var set = {};
  splitTop(body, ';').forEach(function (d) { var k = d.indexOf(':'); if (k > 0) set[family(d.slice(0, k))] = 1; });
  return set;
}

/* which ids sit inside which, from the page's markup */
function idTree(markup) {
  var VOID = /^(area|base|br|col|embed|hr|img|input|link|meta|param|source|track|wbr)$/i;
  var stack = [], parent = {}, re = /<!--[\s\S]*?-->|<(\/?)([a-zA-Z][\w-]*)((?:[^>"']|"[^"]*"|'[^']*')*)>/g, m;
  while ((m = re.exec(markup))) {
    if (!m[2]) continue;
    if (m[1]) { while (stack.length && stack.pop().tag !== m[2].toLowerCase()); continue; }
    var idm = /\sid="([^"]+)"/.exec(m[3]), id = idm ? idm[1] : null;
    var up = null; for (var k = stack.length - 1; k >= 0; k--) if (stack[k].id) { up = stack[k].id; break; }
    if (id) parent[id] = up;
    if (!VOID.test(m[2]) && !/\/\s*$/.test(m[3])) stack.push({ tag: m[2].toLowerCase(), id: id });
  }
  return parent;
}

function mergeCss(css, markup) {
  var parent = idTree(markup || '');
  function within(a, b) { /* a is b or inside it (unknown ids: maybe) */
    if (!(a in parent) || !(b in parent)) return true;
    for (var x = a; x; x = parent[x]) if (x === b) return true;
    return false;
  }
  /* where a selector can land: on one id'd element itself, or somewhere
     inside one, or anywhere (null) */
  function region(sel) {
    var flat = sel.replace(/\([^)]*\)|\[[^\]]*\]/g, '');
    if (/[+~]/.test(flat)) return null;
    var parts = flat.trim().split(/\s*>\s*|\s+/);
    for (var i = parts.length - 1; i >= 0; i--) {
      var m = /#([\w-]+)/.exec(parts[i]);
      if (m) return { id: m[1], self: i === parts.length - 1 };
    }
    return null;
  }
  function overlap(sa, sb) {
    var A = region(sa), B = region(sb);
    if (!A || !B) return true;
    if (A.self && B.self) return A.id === B.id;
    if (A.self) return A.id !== B.id && within(A.id, B.id);
    if (B.self) return B.id !== A.id && within(B.id, A.id);
    return within(A.id, B.id) || within(B.id, A.id);
  }
  var st = statements(stripComments(css));
  /* every rule, nested ones included, in the order written */
  var rules = [];
  st.forEach(function (s, si) {
    if (s.pre === null) return;
    if (s.pre[0] === '@') {
      if (/^@(media|supports)/.test(s.pre)) statements(s.body).forEach(function (r) { if (r.pre && r.pre[0] !== '@') rules.push({ si: si, sels: splitTop(r.pre, ',').map(function (x) { return x.trim(); }), fam: families(r.body) }); });
      return;
    }
    s.sels = splitTop(s.pre, ',').map(function (x) { return x.trim(); });
    rules.push(s.rule = { si: si, sels: s.sels, fam: families(s.body) });
  });
  /* groups of one-selector rules that differ only in their two- or
     three-letter table prefix */
  var groups = {};
  st.forEach(function (s, si) {
    if (!s.rule || s.sels.length !== 1) return;
    var m = /^#([a-z]{2,3})-([\w-]+)/.exec(s.sels[0]); if (!m) return;
    var key = s.sels[0].replace(/^#[a-z]{2,3}-/, '#~-') + '{' + s.body.replace(/\s+/g, ' ').trim() + '}';
    (groups[key] = groups[key] || []).push(si);
  });
  var home = {}; /* statement index -> where it will be written */
  Object.keys(groups).forEach(function (k) { if (groups[k].length > 1) groups[k].forEach(function (si) { home[si] = groups[k][0]; }); });
  var pos = function (r) { return r.si in home ? home[r.si] : r.si; };
  rules.forEach(function (r) { r.spec = r.sels.map(specificity); r.fk = Object.keys(r.fam); });
  var bySi = {}; rules.forEach(function (r) { (bySi[r.si] = bySi[r.si] || []).push(r); });
  function fights(a, b) {
    if (!a.fk.some(function (f) { return b.fam[f]; })) return false;
    for (var i = 0; i < a.sels.length; i++) for (var j = 0; j < b.sels.length; j++)
      if (a.spec[i] === b.spec[j] && overlap(a.sels[i], b.sels[j])) return true;
    return false;
  }
  function flips(a, b) { /* would a and b swap places? */
    var before = b.si < a.si, after = pos(b) < pos(a) || (pos(b) === pos(a) && b.si < a.si);
    return before !== after;
  }
  /* undo any move that would swap two rules that could fight, until none would */
  for (;;) {
    var moved = rules.filter(function (r) { return r.si in home && home[r.si] !== r.si; }), undo = [];
    moved.forEach(function (a) {
      var h = home[a.si], hit = false;
      for (var si = h + 1; si < a.si && !hit; si++) (bySi[si] || []).forEach(function (b) { if (!hit && (!(b.si in home) || home[b.si] === b.si) && fights(a, b)) hit = true; });
      for (var k = 0; k < moved.length && !hit; k++) { var b = moved[k]; if (b !== a && flips(a, b) && fights(a, b)) hit = true; }
      if (hit) undo.push(a);
    });
    if (!undo.length) break;
    undo.forEach(function (a) { delete home[a.si]; });
    Object.keys(groups).forEach(function (k) {
      var left = groups[k].filter(function (si) { return si in home; });
      if (left.length === 1) delete home[left[0]];
      else if (left.length > 1) left.forEach(function (si) { home[si] = left[0]; });
    });
  }
  var out = [];
  st.forEach(function (s, si) {
    if (s.pre === null) { out.push(s.raw); return; }
    if (si in home && home[si] !== si) return;
    var pre = s.pre;
    if (si in home) pre = st.map(function (t, ti) { return home[ti] === si ? t.sels[0] : null; }).filter(Boolean).join(',');
    var body = s.pre[0] === '@' ? s.body.replace(/\n\s*/g, '\n').trim() : s.body.replace(/\s*\n\s*/g, ' ').replace(/;\s+/g, ';').trim();
    out.push(pre.replace(/\s*\n\s*/g, ' ') + '{' + body + '}');
  });
  return out.join('\n') + '\n';
}

/* v1.197.1: the one-file pages carry their style sheet with each long list
   of table ids written once as a short code: "#bn-pick .btn,#bt-pick .btn,
   ..." (about 130 tables) becomes `MASK -pick .btn`, where MASK says which
   tables, in 6-table letters over one shared list of table prefixes, in the
   same order. A few lines of script in front of the page write the lists
   out again before anything is shown, so the browser gets exactly the same
   style sheet; the build checks that it does, and if it ever would not, it
   keeps the style sheet as it is. */
var PACK_LETTERS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/';
var UNPACK = "function(t,K){var B='" + PACK_LETTERS + "';return t.replace(/`(\\S+) ([^`]*)`/g,function(m,k,r){for(var o=[],i=0;i<k.length;i++)for(var v=B.indexOf(k.charAt(i)),j=0;j<6;j++)if(v>>j&1)o.push('#'+K[i*6+j]+r);return o.join(',')})}";
function packCss(css) {
  var SEL = /(^|\n)([^@\n{}`][^\n{}`]*)\{/g, ITEM = /^#([a-z]+)(-[^,`]*)$/;
  function runsOf(sel) { /* [start, end, prefixes, rest] for each run of 3 or more items that differ only in their prefix */
    var items = splitTop(sel, ','), out = [], i = 0;
    while (i < items.length) {
      var m = ITEM.exec(items[i]); if (!m) { i++; continue; }
      var j = i + 1, pre = [m[1]];
      while (j < items.length) { var m2 = ITEM.exec(items[j]); if (!m2 || m2[2] !== m[2] || pre.indexOf(m2[1]) >= 0) break; pre.push(m2[1]); j++; }
      if (pre.length >= 3) out.push([i, j, pre, m[2]]);
      i = j;
    }
    return { items: items, runs: out };
  }
  if (css.indexOf('`') >= 0 || splitTop('a,b', ',').length !== 2) return null;
  var all = [];
  css.replace(SEL, function (m, a, sel) { if (sel === sel.trim()) runsOf(sel).runs.forEach(function (r) { all.push(r[2]); }); return m; });
  if (!all.length) return null;
  /* one shared order for every prefix: longest lists first, each new prefix
     placed just after the one before it in its own list */
  var K = [];
  all.slice().sort(function (a, b) { return b.length - a.length; }).forEach(function (seq) {
    var at = -1;
    seq.forEach(function (p) { var k = K.indexOf(p); if (k < 0) { K.splice(at + 1, 0, p); at = at + 1; } else at = k; });
  });
  function code(seq) { /* null if this list is not in K's order */
    var last = -1, bits = [];
    for (var n = 0; n < seq.length; n++) { var k = K.indexOf(seq[n]); if (k <= last) return null; last = k; bits[k] = 1; }
    var s = '';
    for (var c = 0; c * 6 < K.length; c++) { var v = 0; for (var j = 0; j < 6; j++) if (bits[c * 6 + j]) v |= 1 << j; s += PACK_LETTERS.charAt(v); }
    return s.replace(/A+$/, '');
  }
  var packed = css.replace(SEL, function (m, a, sel) {
    if (sel !== sel.trim()) return m;
    var R = runsOf(sel); if (!R.runs.length) return m;
    var items = R.items.slice();
    for (var q = R.runs.length - 1; q >= 0; q--) {
      var r = R.runs[q], c = code(r[2]); if (!c) continue;
      var short = '`' + c + ' ' + r[3] + '`';
      if (short.length < items.slice(r[0], r[1]).join(',').length) items.splice(r[0], r[1] - r[0], short);
    }
    return a + items.join(',') + '{';
  });
  /* the page must get back exactly what it had */
  var back = (new Function('return ' + UNPACK))()(packed, K);
  if (back !== css) return null;
  return { css: packed, keys: K.join(' '), script: "(function(e){e.textContent=(" + UNPACK + ")(e.textContent,'" + K.join(' ') + "'.split(' '))})(document.getElementById('ggcss'))" };
}

function tidyMarkup(markup) {
  return markup.replace(/<!--[\s\S]*?-->/g, '').replace(/\n[ \t]*(?=\n)/g, '').replace(/\n[ \t]+/g, '\n').replace(/[ \t]+\n/g, '\n').replace(/\n{2,}/g, '\n');
}

module.exports = { stripComments: stripComments, statements: statements, specificity: specificity, family: family, mergeCss: mergeCss, tidyMarkup: tidyMarkup, splitTop: splitTop, packCss: packCss, UNPACK: UNPACK };
