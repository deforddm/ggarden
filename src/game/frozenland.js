/* Guin's Garden - v1.439: Pingo, palsa, ice wedge or stone circle?

   A board of four shapes that frost makes in cold places where the
   ground stays frozen: pingos, palsas, ice wedges and stone circles.
   Each day three cards come up, each about one of them, and she says
   which it is about. On the board on the right, the card's one forms in
   its little window: ice grows under the ground and pushes up a hill, a
   mound of peat rises out of a bog, the frozen ground cracks and the
   crack fills with water that freezes, or freezing and thawing push the
   stones out into rings.

   Sources (Wikipedia, Pingo, Pingo Canadian Landmark, Palsa, Ice wedge and
   Patterned ground):
   - pingos: hills with a core of ice, 3 to 70 metres high, found only
     where the ground stays frozen, as in the Arctic; the word was first
     borrowed from the Inuvialuit in 1938, and in Inuvialuktun it means a
     cone-shaped hill; water is pushed up and freezes into the ice core;
     Ibyuk Pingo is the tallest in Canada, is at least 1,000 years old and
     still grows about 2 cm a year; the Tuktoyaktuk peninsula area has the
     most, 1,350;
   - palsas: peat mounds with a core of peat and soil that stays frozen;
     up to 150 metres across and 12 metres high; the word is Finnish, for
     a hummock rising out of a bog with a core of ice, borrowed from
     Northern Sami; they start where thin snow lets the winter frost go
     deeper, and an ice lens grows inside, drawing up water;
   - ice wedges: in the coldest weather the frozen ground shrinks and
     cracks, a few centimetres wide and a couple of metres deep; in spring
     meltwater fills the crack and freezes, and this happens again each
     year; they can grow to the size of a swimming pool; they usually make
     a pattern of polygons;
   - stone circles (sorted circles, a kind of patterned ground): fine soil
     in the middle with a circle of bigger stones round it; freezing and
     thawing push the bigger stones up to the surface, and frost sorts
     them; they range from a few centimetres to several metres across;
     patterned ground is found in the Arctic and Antarctica, and has been
     seen in the Atacama Desert and on Mars.
   (The biomes board has a card on frozen ground under the tundra, and the
   ice shapes board has needle ice; no board has these four, so this board
   keeps to them.)

   Other files: index.html (#screen-frozenland), css/style.css (#xc-stage),
   src/data/changelog.js and the notebook's topic list (Landscapes, with
   famous caves). */
(function (GG) {
  'use strict';
  var label = GG.dr.pillFn('rgba(64,96,110,0.84)');
  var rect = GG.dr.rect, nib = GG.dr.nib, sline = GG.dr.sline;
  var clamp = GG.dr.clamp, ease = GG.dr.ease, circ = GG.dr.circ;
  var WAIT = 11025;
  var CW = 600, CH = 400;
  var PER_DAY = 3;
  var KINDS = [
    { id: 'pin', name: 'Pingo', short: 'Pingo', secret: 'An ice-cored hill' },
    { id: 'pal', name: 'Palsa', short: 'Palsa', secret: 'A mound in a bog' },
    { id: 'iwd', name: 'Ice wedge', short: 'Ice wedge', secret: 'Ice filling a crack' },
    { id: 'stc', name: 'Stone circle', short: 'Stone circle', secret: 'Stones in a ring' }
  ];
  var CARDS = [
    { id: 'conehill', k: 'pin', name: 'A cone-shaped hill', ask: 'Its name is a word from Inuvialuktun, a language of the Arctic, that means a cone-shaped hill.',
      says: 'Pingo! The word was first borrowed in 1938.' },
    { id: 'iceinside', k: 'pin', name: 'Ice inside', ask: 'A hill of earth with a big core of ice inside it, from 3 to 70 metres high.',
      says: 'Pingo! It lasts only where the ground stays frozen.' },
    { id: 'slowgrow', k: 'pin', name: 'Growing slowly', ask: 'The tallest one in Canada, Ibyuk, is at least 1,000 years old and still grows about 2 cm a year.',
      says: 'Pingo! The Tuktoyaktuk area has 1,350 of them.' },
    { id: 'finnish', k: 'pal', name: 'A Finnish word', ask: 'Its name is a Finnish word for a hummock rising out of a bog with a core of ice.',
      says: 'Palsa! Finnish took the word from Northern Sami.' },
    { id: 'frozenpeat', k: 'pal', name: 'Frozen peat', ask: 'A mound of peat in a bog, with a core of peat and soil that stays frozen all year round.',
      says: 'Palsa! Some are as much as 12 metres high.' },
    { id: 'thinsnow', k: 'pal', name: 'Thin snow', ask: 'It starts where the snow on a bog is thin in winter, so the frost can reach much deeper.',
      says: 'Palsa! An ice lens grows inside it, drawing up water.' },
    { id: 'wintercrack', k: 'iwd', name: 'Cracks in winter', ask: 'In the coldest weather, frozen ground shrinks and cracks open, only a few centimetres wide.',
      says: 'Ice wedge! The crack goes a couple of metres down.' },
    { id: 'springfill', k: 'iwd', name: 'Filled in spring', ask: 'Each spring, meltwater runs into a crack in the frozen ground and freezes there, year after year.',
      says: 'Ice wedge! It grows a little wider every year.' },
    { id: 'polygons', k: 'iwd', name: 'Ground in polygons', ask: 'Lots of them together split the frozen ground into a pattern of polygons.',
      says: 'Ice wedge! Some grow as big as a swimming pool.' },
    { id: 'stonesup', k: 'stc', name: 'Stones pushed up', ask: 'Freezing and thawing, again and again, push the bigger stones up to the surface.',
      says: 'Stone circle! The frost sorts big stones from fine soil.' },
    { id: 'fineinside', k: 'stc', name: 'Fine soil inside', ask: 'A patch of fine soil in the middle, with a ring of bigger stones all round it.',
      says: 'Stone circle! Some are a few centimetres across, some several metres.' },
    { id: 'onmars', k: 'stc', name: 'Even on Mars', ask: 'It is a kind of patterned ground, and patterned ground has even been seen on Mars.',
      says: 'Stone circle! Patterned ground is found in Antarctica too.' }
  ];
  var RUN = 3.6, HOLD = 2.4;
  var QS = [
    { id: 'wordq', q: 'What does the word pingo mean?',
      opts: ['A cone-shaped hill', 'A frozen lake', 'A white fox'], right: 0,
      why: 'In Inuvialuktun, pingo means a cone-shaped hill.' },
    { id: 'coreq', q: 'What is inside a pingo?',
      opts: ['A core of ice', 'A cave', 'Hot water'], right: 0,
      why: 'A pingo is a hill with a core of ice inside.' },
    { id: 'langq', q: 'Which language does the word palsa come from?',
      opts: ['Finnish', 'Spanish', 'Japanese'], right: 0,
      why: 'Palsa is a Finnish word.' },
    { id: 'whereq', q: 'Where do palsas form?',
      opts: ['In bogs', 'On beaches', 'In deserts'], right: 0,
      why: 'Palsas are mounds of peat that rise out of bogs.' },
    { id: 'snowq', q: 'Thin snow on a bog in winter lets what reach deeper?',
      opts: ['The frost', 'The sunlight', 'The rain'], right: 0,
      why: 'With thin snow, the frost reaches deeper, and a palsa can start.' },
    { id: 'fillq', q: 'What fills the crack of an ice wedge each spring?',
      opts: ['Meltwater', 'Sand', 'Leaves'], right: 0,
      why: 'Meltwater runs into the crack and freezes.' },
    { id: 'patternq', q: 'What pattern do lots of ice wedges make on the ground?',
      opts: ['Polygons', 'Circles', 'Spirals'], right: 0,
      why: 'Ice wedges usually make a pattern of polygons.' },
    { id: 'stonesq', q: 'What pushes the bigger stones of a stone circle up to the surface?',
      opts: ['Frost', 'Strong winds', 'Animals digging'], right: 0,
      why: 'Freezing and thawing, again and again, push them up.' }
  ];
  GG.FROZENLAND_FACTS = [
    'Pingos, palsas, ice wedges and stone circles are shapes made by frost and frozen ground in cold places.',
    'A pingo is a hill of earth with a core of ice, from 3 to 70 metres high.',
    'The word pingo comes from Inuvialuktun and means a cone-shaped hill.',
    'Ibyuk Pingo, the tallest pingo in Canada, is at least 1,000 years old and still grows about 2 cm a year.',
    'The Tuktoyaktuk peninsula, in northern Canada, has 1,350 pingos, more than anywhere else.',
    'A palsa is a mound of peat in a bog, with a core of peat and soil that stays frozen all year.',
    'Palsa is a Finnish word for a hummock rising out of a bog with a core of ice.',
    'Palsas start where thin snow lets the winter frost reach deeper, and an ice lens grows inside.',
    'An ice wedge forms when frozen ground cracks in the coldest weather, and meltwater fills the crack and freezes.',
    'Ice wedges grow a little each year, and lots of them together make a pattern of polygons on the ground.',
    'A stone circle has fine soil in the middle and a ring of bigger stones round it, sorted by freezing and thawing.',
    'Patterned ground, such as stone circles, is found in the Arctic and Antarctica, and has even been seen on Mars.'
  ];
  /* ---------- drawing helpers ---------- */
  var TAU = Math.PI * 2, GOLD = '#ffd84a', INK = '#2e3440';
  var TUN = '#8a9a5e', TUND = '#6a7a46', TUNL = '#a8b878', SOIL = '#7a5a3c', SOILD = '#5a4028', SOILL = '#9a7a56',
    ICE = '#c8e8f6', ICED = '#94c8e2', ICEL = '#eef8fc', SNOW = '#f6fafc', PEAT = '#5e4230', PEATL = '#7a5a40',
    BOG = '#4a5a48', BOGW = 'rgba(80,110,120,0.75)', ROCK = '#9a9aa2', ROCKD = '#6e6e78', ROCKL = '#c2c2c8',
    SKY0 = '#c4dcec', SKY1 = '#eaf2f6', WATER = '#6aa8e0';
  function tag(c, txt, x, y) {
    c.font = '800 15px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
    var w = c.measureText(txt).width + 14;
    c.fillStyle = 'rgba(255,255,255,0.92)'; c.fillRect(x - w / 2, y - 12, w, 24);
    c.fillStyle = INK; c.fillText(txt, x, y);
  }
  function backdrop(c, x, y, w, h, col0, col1) {
    var g = c.createLinearGradient(0, y, 0, y + h);
    g.addColorStop(0, col0); g.addColorStop(1, col1);
    c.fillStyle = g; c.fillRect(x, y, w, h);
  }
  function ell(c, x, y, rx, ry, a) { c.beginPath(); c.ellipse(x, y, Math.max(0.1, rx), Math.max(0.1, ry), a || 0, 0, TAU); c.fill(); }
  function words(c, txt, x, y, size, col) {
    c.font = '800 ' + (size || 18) + 'px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
    c.fillStyle = col || INK; c.fillText(txt, x, y);
  }
  function box(c, txt, x, y, w) { c.fillStyle = '#ffffff'; c.fillRect(x - w / 2, y - 15, w, 30); words(c, txt, x, y, 18, INK); }
  /* a little steady wobble, the same each time, from a number */
  function jit(n) { var s = Math.sin(n * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); }
  function arrow(c, x0, y0, x1, y1, col) {
    nib(c, col || GOLD, 3.4); sline(c, x0, y0, x1, y1);
    var a = Math.atan2(y1 - y0, x1 - x0);
    c.fillStyle = col || GOLD; c.beginPath(); c.moveTo(x1 + Math.cos(a) * 8, y1 + Math.sin(a) * 8); c.lineTo(x1 + Math.cos(a + 2.4) * 10, y1 + Math.sin(a + 2.4) * 10); c.lineTo(x1 + Math.cos(a - 2.4) * 10, y1 + Math.sin(a - 2.4) * 10); c.closePath(); c.fill();
  }
  /* a pingo seen from the side, standing on the ground at yb, its middle
     at cx: w across its foot and h tall, a cone with a rounded top */
  function pingoPath(c, cx, yb, w, h) {
    c.beginPath(); c.moveTo(cx - w / 2, yb);
    c.bezierCurveTo(cx - w * 0.3, yb, cx - w * 0.16, yb - h, cx, yb - h);
    c.bezierCurveTo(cx + w * 0.16, yb - h, cx + w * 0.3, yb, cx + w / 2, yb);
    c.closePath();
  }
  function pingo(c, cx, yb, w, h, snow) {
    if (h < 0.5) return;
    c.fillStyle = TUN; pingoPath(c, cx, yb, w, h); c.fill();
    c.save(); pingoPath(c, cx, yb, w, h); c.clip();
    c.fillStyle = TUND; c.fillRect(cx, yb - h - 2, w, h + 4);
    c.fillStyle = TUNL; ell(c, cx - w * 0.1, yb - h * 0.72, w * 0.08, h * 0.16, -0.3);
    if (snow) { c.fillStyle = SNOW; ell(c, cx - w * 0.06, yb - h * 0.98, w * 0.1, h * 0.06); ell(c, cx + w * 0.2, yb - h * 0.3, w * 0.07, h * 0.04); }
    c.restore();
  }
  /* the same pingo cut in half, to show inside: a thin skin of earth over
     a big core of ice; ice from 0 to 1, how big the core has grown */
  function pingoCut(c, cx, yb, w, h, ice) {
    if (h < 0.5) return;
    c.fillStyle = SOIL; pingoPath(c, cx, yb, w, h); c.fill();
    c.save(); pingoPath(c, cx, yb, w, h); c.clip();
    nib(c, TUN, Math.max(2, h * 0.08)); pingoPath(c, cx, yb, w, h); c.stroke();
    var k = clamp(ice, 0, 1);
    c.fillStyle = ICED; ell(c, cx, yb + h * 0.05, w * 0.32 * k + 0.1, h * 0.78 * k + 0.1);
    c.fillStyle = ICE; ell(c, cx, yb + h * 0.05, w * 0.27 * k + 0.1, h * 0.7 * k + 0.1);
    nib(c, ICEL, Math.max(1, w * 0.025 * k)); c.beginPath(); c.ellipse(cx, yb + h * 0.05, w * 0.21 * k + 0.1, h * 0.6 * k + 0.1, 0, Math.PI * 1.12, Math.PI * 1.38); c.stroke();
    c.restore();
  }
  /* the frozen ground under a cut: from y down to yb, x0 to x1 */
  function frozenGround(c, x0, x1, y, yb, top) {
    c.fillStyle = SOIL; c.fillRect(x0, y, x1 - x0, yb - y);
    c.fillStyle = 'rgba(200,232,246,0.28)'; c.fillRect(x0, y + 10, x1 - x0, yb - y - 10);
    c.fillStyle = top || TUN; c.fillRect(x0, y - 3, x1 - x0, 6);
    c.fillStyle = 'rgba(255,255,255,0.35)';
    for (var i = 0; i < 18; i++) { var sx = x0 + jit(i * 3.1) * (x1 - x0), sy = y + 14 + jit(i * 7.7) * (yb - y - 16); c.fillRect(sx, sy, 2.5, 1.2); }
  }
  /* a palsa: a low, rounded mound of peat in a bog, w across, h tall */
  function palsa(c, cx, yb, w, h, snow) {
    if (h < 0.5) return;
    c.fillStyle = PEAT; c.beginPath(); c.moveTo(cx - w / 2, yb); c.bezierCurveTo(cx - w * 0.42, yb - h * 1.1, cx + w * 0.42, yb - h * 1.1, cx + w / 2, yb); c.closePath(); c.fill();
    c.save(); c.beginPath(); c.moveTo(cx - w / 2, yb); c.bezierCurveTo(cx - w * 0.42, yb - h * 1.1, cx + w * 0.42, yb - h * 1.1, cx + w / 2, yb); c.closePath(); c.clip();
    c.fillStyle = PEATL; ell(c, cx - w * 0.14, yb - h * 0.7, w * 0.22, h * 0.18);
    c.fillStyle = TUND; for (var i = 0; i < 7; i++) ell(c, cx - w * 0.4 + i * w * 0.13, yb - h * (0.55 + 0.3 * Math.sin(i / 6 * Math.PI)), w * 0.05, h * 0.08);
    if (snow) { c.fillStyle = SNOW; c.fillRect(cx - w / 2, yb - h * 1.2, w, h * 0.16); }
    c.restore();
  }
  /* a bog seen from the side: dark wet ground with pools, x0 to x1, its
     top at y, down to yb */
  function bog(c, x0, x1, y, yb) {
    c.fillStyle = PEAT; c.fillRect(x0, y, x1 - x0, yb - y);
    c.fillStyle = BOG; c.fillRect(x0, y - 3, x1 - x0, 6);
    c.fillStyle = BOGW; c.fillRect(x0, y - 1, x1 - x0, 3);
    nib(c, TUND, 1.4);
    for (var i = 0; i < 12; i++) { var gx = x0 + 6 + jit(i * 5.3) * (x1 - x0 - 12); sline(c, gx, y - 2, gx - 2, y - 8); sline(c, gx, y - 2, gx + 2, y - 9); }
  }
  /* an ice wedge, seen in a cut: a narrow wedge of ice from (x, y), w
     across its top and d deep, with faint upright bands, one a year */
  function wedge(c, x, y, w, d, bands) {
    if (w < 0.3 || d < 0.5) return;
    c.fillStyle = ICE; c.beginPath(); c.moveTo(x - w / 2, y); c.lineTo(x + w / 2, y); c.lineTo(x + w * 0.06, y + d); c.lineTo(x - w * 0.06, y + d); c.closePath(); c.fill();
    nib(c, ICED, 1);
    var n = bands || 0;
    for (var i = 1; i < n; i++) { var u = i / n - 0.5; sline(c, x + u * w, y + 1, x + u * w * 0.12, y + d - 1); }
    nib(c, 'rgba(148,200,226,0.9)', 1.4); c.beginPath(); c.moveTo(x - w / 2, y); c.lineTo(x - w * 0.06, y + d); c.moveTo(x + w / 2, y); c.lineTo(x + w * 0.06, y + d); c.stroke();
  }
  /* a crack in frozen ground, from (x, y), w wide at the top, d deep */
  function crack(c, x, y, w, d) {
    if (w < 0.2) return;
    c.fillStyle = SOILD; c.beginPath(); c.moveTo(x - w / 2, y); c.lineTo(x + w / 2, y); c.lineTo(x + 0.6, y + d); c.lineTo(x - 0.6, y + d); c.closePath(); c.fill();
  }
  /* ground seen from above, split into polygons by ice wedges: from (x, y),
     w by h, each about cell across; the cells' middles in green, the
     troughs between them darker, with a little water in some */
  function NET(i, j, cell, x, y) { return [x + (j - 1 + (i % 2) * 0.5) * cell + (jit(i * 31 + j) - 0.5) * cell * 0.4, y + (i - 1) * cell * 0.86 + (jit(i * 17 + j * 7 + 3) - 0.5) * cell * 0.36]; }
  function polyNet(c, x, y, w, h, cell, trough, fill, edge, pool) {
    c.save(); c.beginPath(); c.rect(x, y, w, h); c.clip();
    c.fillStyle = edge; c.fillRect(x, y, w, h);
    var rows = Math.ceil(h / (cell * 0.86)) + 2, cols = Math.ceil(w / cell) + 2;
    for (var i = 0; i < rows; i++) for (var j = 0; j < cols; j++) {
      var m = NET(i, j, cell, x, y), pts = [];
      for (var k = 0; k < 6; k++) { var a = k * TAU / 6 + Math.PI / 6 + (jit(i * 7 + j * 13 + k) - 0.5) * 0.4, r = cell * (0.52 + jit(i + j * 5 + k * 3) * 0.1) - trough * 0.5; pts.push([m[0] + Math.cos(a) * r, m[1] + Math.sin(a) * r * 0.95]); }
      c.fillStyle = fill; c.beginPath(); pts.forEach(function (p, n) { if (!n) c.moveTo(p[0], p[1]); else c.lineTo(p[0], p[1]); }); c.closePath(); c.fill();
      if (pool && jit(i * 3 + j * 11) > 0.62) { c.fillStyle = pool; ell(c, pts[0][0] - cell * 0.08, pts[0][1] + cell * 0.08, trough * 0.6, trough * 0.45); }
    }
    c.restore();
  }
  /* stone circles seen from above: patches of fine soil, each with a ring
     of bigger stones round it; sort from 0 (stones scattered) to 1 (stones
     pushed out into the rings) */
  function stoneNet(c, x, y, w, h, cell, sort, soil, stone, stoneD) {
    c.save(); c.beginPath(); c.rect(x, y, w, h); c.clip();
    c.fillStyle = soil || SOILL; c.fillRect(x, y, w, h);
    var rows = Math.ceil(h / (cell * 0.86)) + 2, cols = Math.ceil(w / cell) + 2, s = ease(clamp(sort, 0, 1));
    for (var i = 0; i < rows; i++) for (var j = 0; j < cols; j++) {
      var m = NET(i, j, cell, x, y);
      c.fillStyle = 'rgba(214,184,140,' + (0.25 + 0.5 * s) + ')'; ell(c, m[0], m[1], cell * 0.36, cell * 0.33);
      for (var k = 0; k < 13; k++) {
        var a = k * TAU / 13 + jit(i * 5 + j * 3 + k) * 0.25, r1 = cell * 0.5 * (0.94 + jit(k + i * 9 + j) * 0.1), r0 = cell * 0.42 * jit(k * 3 + i + j * 7);
        var a0 = a + (jit(i + j + k * 11) - 0.5) * 2, r = r0 + (r1 - r0) * s, aa = a0 + (a - a0) * s;
        var sz = cell * (0.065 + jit(i * 13 + j + k) * 0.04);
        c.fillStyle = stoneD || ROCKD; ell(c, m[0] + Math.cos(aa) * r + sz * 0.18, m[1] + Math.sin(aa) * r * 0.95 + sz * 0.2, sz, sz * 0.8);
        c.fillStyle = stone || ROCK; ell(c, m[0] + Math.cos(aa) * r, m[1] + Math.sin(aa) * r * 0.95, sz * 0.9, sz * 0.72);
      }
    }
    c.restore();
  }
  function flake(c, x, y, r) {
    nib(c, '#ffffff', 1.8);
    for (var i = 0; i < 3; i++) { var a = i * Math.PI / 3; sline(c, x - Math.cos(a) * r, y - Math.sin(a) * r, x + Math.cos(a) * r, y + Math.sin(a) * r); }
  }
  /* ---------- the pictures on the left, painted once ---------- */
  var MARS = '#c47a52', MARSD = '#9a5a3a', MARSL = '#dc9a70';
  function tundraSky(c) { backdrop(c, 18, 54, 184, 248, SKY0, SKY1); }
  function paintThing(c, id) {
    c.lineCap = 'round'; c.lineJoin = 'round';
    c.save(); c.beginPath(); c.rect(18, 54, 184, 248); c.clip();
    var i;
    if (id === 'conehill') {
      tundraSky(c);
      c.fillStyle = TUN; c.fillRect(18, 224, 184, 78);
      pingo(c, 152, 228, 70, 30, true);
      pingo(c, 96, 230, 150, 88, true);
      c.fillStyle = TUND; c.fillRect(18, 228, 184, 4);
      tag(c, 'a cone-shaped hill', 110, 282);
    } else if (id === 'iceinside') {
      tundraSky(c);
      frozenGround(c, 18, 202, 232, 302);
      pingoCut(c, 110, 234, 170, 130, 1);
      tag(c, 'ice inside', 110, 282);
    } else if (id === 'slowgrow') {
      tundraSky(c);
      c.fillStyle = TUN; c.fillRect(18, 220, 184, 82);
      c.globalAlpha = 0.35; pingo(c, 100, 224, 132, 86, false); c.globalAlpha = 1;
      pingo(c, 100, 224, 132, 96, true);
      arrow(c, 164, 196, 164, 122);
      box(c, '2 cm a year', 110, 84, 136);
      tag(c, 'growing slowly', 110, 282);
    } else if (id === 'finnish') {
      tundraSky(c);
      c.fillStyle = '#6a8a7a'; c.fillRect(18, 186, 184, 18);
      bog(c, 18, 202, 210, 302);
      palsa(c, 66, 212, 80, 32, false);
      palsa(c, 150, 212, 64, 24, false);
      c.fillStyle = '#4a6a5a'; c.beginPath(); c.moveTo(18, 188); for (i = 0; i <= 184; i += 14) c.lineTo(18 + i, 182 - (i % 28 ? 6 : 12)); c.lineTo(202, 190); c.closePath(); c.fill();
      tag(c, 'a Finnish word', 110, 282);
    } else if (id === 'frozenpeat') {
      tundraSky(c);
      bog(c, 18, 202, 224, 302);
      c.fillStyle = BOGW; c.fillRect(18, 222, 184, 8);
      palsa(c, 110, 226, 150, 64, false);
      c.save(); c.beginPath(); c.rect(18, 226, 184, 76); c.clip();
      c.fillStyle = PEAT; ell(c, 110, 226, 75, 36);
      c.restore();
      /* the frozen core, cut through: peat and soil with thin layers of ice in it */
      c.save(); c.beginPath(); c.ellipse(110, 226, 54, 34, 0, 0, TAU); c.clip();
      c.fillStyle = '#7a7470'; c.fillRect(56, 192, 108, 68);
      c.fillStyle = 'rgba(200,232,246,0.3)'; c.fillRect(56, 192, 108, 68);
      c.fillStyle = ICE; for (i = 0; i < 14; i++) ell(c, 66 + jit(i * 5 + 1) * 88, 198 + jit(i * 9 + 2) * 56, 5 + jit(i * 3) * 9, 1.6 + jit(i * 7) * 1.4, (jit(i * 11) - 0.5) * 0.5);
      c.restore();
      tag(c, 'frozen peat', 110, 282);
    } else if (id === 'thinsnow') {
      backdrop(c, 18, 54, 184, 248, '#b8cede', '#e2ecf2');
      bog(c, 18, 202, 220, 302);
      c.fillStyle = SNOW; c.fillRect(18, 206, 184, 16);
      palsa(c, 110, 222, 110, 44, false);
      c.fillStyle = SNOW; c.beginPath(); c.moveTo(62, 206); c.bezierCurveTo(80, 170, 140, 170, 158, 206); c.bezierCurveTo(140, 176, 80, 176, 62, 206); c.closePath(); c.fill();
      nib(c, '#2e6a9a', 2); c.setLineDash([5, 5]);
      c.beginPath(); c.moveTo(18, 240); c.lineTo(62, 240); c.quadraticCurveTo(110, 300, 158, 240); c.lineTo(202, 240); c.stroke();
      c.setLineDash([]);
      for (i = 0; i < 5; i++) flake(c, 40 + i * 36, 80 + (i % 2) * 22, 5);
      tag(c, 'thin snow', 110, 282);
    } else if (id === 'wintercrack') {
      backdrop(c, 18, 54, 184, 248, '#9ab4c8', '#d6e2ea');
      frozenGround(c, 18, 202, 148, 302, SNOW);
      crack(c, 70, 148, 6, 92);
      crack(c, 150, 148, 5, 80);
      for (i = 0; i < 6; i++) flake(c, 34 + i * 30, 80 + (i % 2) * 24, 5);
      tag(c, 'cracks in winter', 110, 282);
    } else if (id === 'springfill') {
      backdrop(c, 18, 54, 184, 248, SKY0, SKY1);
      c.fillStyle = 'rgba(255,230,120,0.9)'; circ(c, 176, 82, 16);
      frozenGround(c, 18, 202, 148, 302);
      wedge(c, 100, 148, 30, 110, 6);
      c.fillStyle = 'rgba(106,168,224,0.8)'; c.beginPath(); c.moveTo(94, 148); c.lineTo(106, 148); c.lineTo(100.6, 230); c.lineTo(99.4, 230); c.closePath(); c.fill();
      c.fillStyle = SNOW; ell(c, 46, 146, 24, 5); ell(c, 168, 146, 20, 4);
      nib(c, WATER, 2.4); sline(c, 64, 145, 92, 147); sline(c, 140, 145, 108, 147);
      tag(c, 'filled in spring', 110, 282);
    } else if (id === 'polygons') {
      polyNet(c, 18, 54, 184, 248, 46, 7, TUN, TUND, 'rgba(106,168,224,0.75)');
      tag(c, 'ground in polygons', 110, 282);
    } else if (id === 'stonesup') {
      tundraSky(c);
      frozenGround(c, 18, 202, 132, 302, SOILL);
      var ST = [[46, 250, 9], [96, 274, 8], [150, 244, 10], [178, 284, 7], [70, 198, 8], [128, 206, 9]];
      ST.forEach(function (q) { c.fillStyle = ROCKD; ell(c, q[0] + 1, q[1] + 1, q[2], q[2] * 0.78); c.fillStyle = ROCK; ell(c, q[0], q[1], q[2] * 0.9, q[2] * 0.7); });
      c.fillStyle = ROCK; ell(c, 60, 128, 11, 7); ell(c, 160, 129, 10, 6);
      arrow(c, 46, 236, 46, 182); arrow(c, 150, 228, 150, 172);
      for (i = 0; i < 3; i++) flake(c, 70 + i * 40, 84, 5);
      tag(c, 'stones pushed up', 110, 282);
    } else if (id === 'fineinside') {
      stoneNet(c, 18, 54, 184, 248, 62, 1);
      tag(c, 'fine soil inside', 110, 282);
    } else if (id === 'onmars') {
      backdrop(c, 18, 54, 184, 248, '#d8b088', '#e8c8a0');
      polyNet(c, 18, 128, 184, 174, 40, 5, MARSL, MARSD);
      c.fillStyle = MARS; c.beginPath(); c.moveTo(18, 132); c.lineTo(60, 112); c.lineTo(110, 124); c.lineTo(160, 106); c.lineTo(202, 120); c.lineTo(202, 134); c.lineTo(18, 134); c.closePath(); c.fill();
      tag(c, 'even on Mars', 110, 282);
    }
    c.restore();
  }
  /* ---------- the board on the right: four windows, one for each ---------- */
  var BG = '#40606e';
  var IX = { pin: 238, pal: 284, iwd: 330, stc: 376 }, IY = 86;
  var WX = { pin: 222, pal: 310, iwd: 222, stc: 310 }, WY = { pin: 140, pal: 140, iwd: 206, stc: 206 }, WW = 84, WH = 62;
  /* each window's go lasts 4 seconds; how far through it is, from 0 to 1 */
  function beat(t) { return (((+t || 0) % 4) + 4) % 4 / 4; }
  /* ice growing under the ground and pushing a hill up: how far, 0 to 1 */
  function rising(f) { return ease(clamp((+f || 0) / 0.8, 0, 1)); }
  /* a mound of peat rising out of a bog: [how deep the frost has gone, 0
     to 1; how high the mound has risen, 0 to 1] */
  function mounding(f) { var u = +f || 0; return [ease(clamp(u / 0.4, 0, 1)), ease(clamp((u - 0.3) / 0.5, 0, 1))]; }
  /* frozen ground cracking, the crack filling with meltwater, then the
     water freezing: [how far open, 0 to 1; how full of water, 0 to 1; how
     frozen, 0 to 1] */
  function cracking(f) { var u = +f || 0; return [ease(clamp(u / 0.25, 0, 1)), ease(clamp((u - 0.3) / 0.3, 0, 1)), ease(clamp((u - 0.65) / 0.25, 0, 1))]; }
  /* freezing and thawing pushing the stones out into rings: how far, 0 to 1 */
  function sorting(f) { return clamp((+f || 0) / 0.85, 0, 1); }
  function windowArt(c, k, x, y, t, lit) {
    c.save(); c.beginPath(); c.rect(x, y, WW, WH); c.clip();
    var f = lit ? beat(t) : 0, q;
    c.lineCap = 'round'; c.lineJoin = 'round';
    if (k === 'pin') {
      q = lit ? rising(f) : 1;
      backdrop(c, x, y, WW, WH, SKY0, SKY1);
      frozenGround(c, x, x + WW, y + 46, y + WH);
      pingoCut(c, x + 42, y + 48, 62, 4 + 30 * q, 0.15 + 0.85 * q);
      if (lit) { nib(c, WATER, 2); var wy = y + 58 - 8 * ((f * 3) % 1); sline(c, x + 42, y + WH, x + 42, wy); }
    } else if (k === 'pal') {
      q = lit ? mounding(f) : [1, 1];
      backdrop(c, x, y, WW, WH, '#b8cede', '#e2ecf2');
      bog(c, x, x + WW, y + 44, y + WH);
      c.fillStyle = SNOW; c.fillRect(x, y + 36, WW, 9);
      c.fillStyle = 'rgba(200,232,246,0.75)'; ell(c, x + 42, y + 46, 20, 4 + 12 * q[0]);
      palsa(c, x + 42, y + 45, 50, 2 + 16 * q[1], false);
      c.fillStyle = SNOW; ell(c, x + 42, y + 45.8 - (2 + 16 * q[1]) * 0.825, 11, 1.4);
    } else if (k === 'iwd') {
      q = lit ? cracking(f) : [1, 1, 1];
      backdrop(c, x, y, WW, WH, '#a8c0d2', '#dce6ee');
      frozenGround(c, x, x + WW, y + 18, y + WH, lit && q[1] < 0.5 ? SNOW : TUN);
      wedge(c, x + 42, y + 18, 14, 40, 5);
      crack(c, x + 42, y + 18, 3.4 * q[0], 40 * q[0]);
      if (q[1] > 0) {
        var wl = 40 * q[1];
        c.fillStyle = q[2] > 0.5 ? ICE : 'rgba(106,168,224,0.9)';
        c.beginPath(); c.moveTo(x + 42 - 1.7 * q[1], y + 58 - wl); c.lineTo(x + 42 + 1.7 * q[1], y + 58 - wl); c.lineTo(x + 42.6, y + 58); c.lineTo(x + 41.4, y + 58); c.closePath(); c.fill();
      }
    } else {
      q = lit ? sorting(f) : 1;
      stoneNet(c, x, y, WW, WH, 34, q);
    }
    c.restore();
  }
  var SAY = { pin: 'ice pushes the hill up', pal: 'it rises from the bog', iwd: 'crack, fill, freeze!', stc: 'frost sorts the stones' };
  function board(c, C, e, t) {
    GG.dr.signs(c, SET, 'screen-frozenland', BG, 0.6, function (e2) {
      KINDS.forEach(function (K) { sign(e2, K.id, IX[K.id], IY); });
      e2.globalAlpha = 0.6;
      KINDS.forEach(function (K) { windowArt(e2, K.id, WX[K.id], WY[K.id], 0, false); });
      e2.globalAlpha = 1;
    });
    if (e <= 0) return;
    var k = C.k, g = ease(clamp((e - 0.05) / 0.4, 0, 1)), d = clamp((e - 0.5) / 0.3, 0, 1);
    c.globalAlpha = clamp(e * 3, 0, 1); nib(c, GOLD, 3); c.beginPath(); c.arc(IX[k], IY, 17, 0, TAU); c.stroke();
    c.globalAlpha = g;
    windowArt(c, k, WX[k], WY[k], t, true);
    nib(c, GOLD, 3); c.strokeRect(WX[k] - 1.5, WY[k] - 1.5, WW + 3, WH + 3);
    c.globalAlpha = d;
    c.font = '800 15px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
    c.fillStyle = GOLD; c.fillText(SAY[k], 308, 288);
    c.fillStyle = '#f6f4ea'; c.fillText(kindOf(k).name, 308, 122);
    c.globalAlpha = 1;
  }

  /* the key at the side: a little picture of each */
  function sign(c, k, x, y) {
    c.save(); c.beginPath(); c.arc(x, y, 15, 0, TAU); c.clip();
    c.lineCap = 'round'; c.lineJoin = 'round';
    if (k === 'pin') { backdrop(c, x - 15, y - 15, 30, 30, SKY0, SKY1); c.fillStyle = TUN; c.fillRect(x - 15, y + 6, 30, 10); pingo(c, x, y + 7, 26, 18, true); }
    else if (k === 'pal') { backdrop(c, x - 15, y - 15, 30, 30, SKY0, SKY1); bog(c, x - 15, x + 15, y + 6, y + 15); palsa(c, x, y + 6, 24, 9, false); }
    else if (k === 'iwd') { frozenGround(c, x - 15, x + 15, y - 9, y + 15); c.fillStyle = SKY0; c.fillRect(x - 15, y - 15, 30, 4); wedge(c, x, y - 9, 10, 22, 3); }
    else stoneNet(c, x - 15, y - 15, 30, 30, 18, 1);
    c.restore();
  }
  function icon(c, id, x, y) {
    rect(c, BG, x - 16, y - 16, 32, 32);
    sign(c, id, x, y);
  }
  var effect = GG.dr.keyFx('Which shape is it?', KINDS, icon, [430, 156, 456, 528, 110, [140, 48, 44, 15, 'short', 1]]);

  /* ------------------------------------------------------------------ */
  var SET = GG.FrozenLand = GG.dr.kit('frozenland', CARDS, KINDS, QS, RUN, HOLD, PER_DAY), order = SET.order, cardOf = SET.cardOf, kindOf = SET.kindOf;
  SET.beat = beat; SET.rising = rising; SET.mounding = mounding; SET.cracking = cracking; SET.sorting = sorting;
  GG.pickTable(SET, {
    key: 'frozenland', pre: 'xc', per: PER_DAY, order: order, qs: QS, facts: GG.FROZENLAND_FACTS, next: 'nextCard',
    intro: 'Pingos, palsas, ice wedges and stone circles are shapes made by frost where the ground stays frozen.',
    q: 'Which shape is it?',
    run: 'Off to find out\u2026', more: 'And a question about frozen ground:',
    at: 'the frozen ground board'
  });
  GG.tableBase(SET, { label: ['FROZEN GROUND', 'frozen ground board'], prompt: ['Tap to look at the frozen ground', 'Tap to look at today\u2019s frozen ground cards'], spot: [366, -300, -1180, 14, true, 2], key: 'frozenland', pre: 'xc', hint: 'Near here there is a frozen ground board. Is each card about a pingo, a palsa, an ice wedge or a stone circle?', wait: WAIT, qs: QS, cw: CW, ch: CH,
    /* a little board on a stand, with a pingo on it. Painted once */
    sprite: [50, 54, function (c) {
      GG.dr.stand(c);
      c.fillStyle = BG; c.fillRect(-18, -50, 36, 34);
      c.lineCap = 'round'; c.lineJoin = 'round';
      c.fillStyle = SKY0; c.fillRect(-15, -47, 30, 28);
      c.fillStyle = TUN; c.fillRect(-15, -26, 30, 7);
      pingo(c, 0, -25, 24, 18, true);
    }], draw: ['xc-stage', GG.dr.scene(SET, 'screen-frozenland', BG, '#f6f4ea', '#faf8f0', '#f6f4ea', paintThing, board, label, SAY), effect, cardOf, order, kindOf, RUN, HOLD, 508, true] });
})(window.GG = window.GG || {});
