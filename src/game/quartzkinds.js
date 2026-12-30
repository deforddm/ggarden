/* Guin's Garden - v1.456: Amethyst, citrine, rose quartz or smoky quartz?

   A board of four kinds of quartz, each its own colour, and the stories
   behind them: violet amethyst, yellow citrine, light pink rose quartz
   and brown to black smoky quartz. Each day three cards come up, each
   about one of them, and she says which it is about. On the board on the
   right, the card's one comes to life in its little window: violet
   crystals grow, point by point; a violet crystal is warmed and turns
   yellow; a brush sweeps the dust off a pink lump in a rock; or a clear
   crystal slowly darkens as faint rays reach it from the rock around it.

   Sources (Wikipedia, Amethyst, Citrine (quartz), Rose quartz and Smoky
   quartz):
   - Amethyst: a violet variety of natural quartz; it owes its violet
     colour to irradiation, impurities of iron and in some cases other
     transition metals; when heated it turns yellow-orange, yellow-brown
     or dark brownish and may resemble citrine; it can fade in tone if
     overexposed to light; it is considered the birthstone of February;
     its hardness is the same as quartz;
   - Citrine: a transparent, yellow variety of quartz, natural citrine
     ranging from yellow to yellow-orange or yellow-green; natural citrine
     is rare, and most citrine sold is produced by heating amethyst or
     smoky quartz; the causes of its colour are not well agreed upon; it
     is a modern, more affordable alternative to the traditional November
     birthstone, yellow topaz; Bolivia is among its notable sources;
   - Rose quartz: light pink, rose; always anhedral, it does not occur as
     well-formed crystals, its habit massive; a fibrous mineral related to
     dumortierite is a common impurity; unlike massive rose quartz, pink
     quartz is photosensitive and subject to fading, and gets its colour
     from aluminium and phosphorus colour centres;
   - Smoky quartz: a brown to black, translucent variety of quartz; its
     colour is produced when natural gamma radiation from the surrounding
     rock activates colour centres around aluminium impurities; it fades
     if heated above 200 to 300 degrees Celsius; Cairngorm quartz is a
     variety found in the Cairngorm Mountains of Scotland and used in
     Scottish jewellery; morion is a very dark brown to black opaque
     variety.

   Other files: index.html (#screen-quartzkinds), css/style.css
   (#yl-stage), src/data/changelog.js and the notebook's topic list
   (Rocks and the Earth, with the four kinds of quartz). */
(function (GG) {
  'use strict';
  var label = GG.dr.pillFn('rgba(60,48,76,0.84)');
  var rect = GG.dr.rect, nib = GG.dr.nib, sline = GG.dr.sline;
  var clamp = GG.dr.clamp, ease = GG.dr.ease, circ = GG.dr.circ;
  var WAIT = 11535;
  var CW = 600, CH = 400;
  var PER_DAY = 3;
  var KINDS = [
    { id: 'ame', name: 'Amethyst', short: 'Amethyst', secret: 'Violet' },
    { id: 'cit', name: 'Citrine', short: 'Citrine', secret: 'Yellow' },
    { id: 'rose', name: 'Rose quartz', short: 'Rose quartz', secret: 'Light pink' },
    { id: 'smoky', name: 'Smoky quartz', short: 'Smoky quartz', secret: 'Brown to black' }
  ];
  var CARDS = [
    { id: 'ironinside', k: 'ame', name: 'Iron inside', ask: 'It gets its colour from natural radiation and a little iron mixed into the quartz.',
      says: 'Amethyst! It is a violet kind of quartz.' },
    { id: 'heatedchange', k: 'ame', name: 'Heated, it changes', ask: 'When it is heated, it turns yellow-orange or brown, and can look like citrine.',
      says: 'Amethyst! Left out in strong light for too long, it can fade.' },
    { id: 'february', k: 'ame', name: 'February', ask: 'It is thought of as the birthstone of February.',
      says: 'Amethyst! It is just as hard as any other quartz.' },
    { id: 'rarenature', k: 'cit', name: 'Rare in nature', ask: 'The natural kind is rare, so most of it that is sold is made by heating amethyst or smoky quartz.',
      says: 'Citrine! Natural citrine is yellow to yellow-orange or yellow-green.' },
    { id: 'clearstone', k: 'cit', name: 'A clear stone', ask: 'It is a see-through, golden kind of quartz.',
      says: 'Citrine! No one quite agrees on what gives it its colour.' },
    { id: 'november', k: 'cit', name: 'November', ask: 'It is a newer, cheaper choice for the birthstone of November, in place of yellow topaz.',
      says: 'Citrine! Bolivia is one of the places where it is found.' },
    { id: 'biglumps', k: 'rose', name: 'Big lumps', ask: 'It never grows as well-shaped crystals, only as big lumps of stone.',
      says: 'Rose quartz! Its colour is a soft pink, like a rose.' },
    { id: 'tinyfibres', k: 'rose', name: 'Tiny fibres', ask: 'Its colour comes from tiny fibres of another mineral, spread all through it.',
      says: 'Rose quartz! The fibres are of a mineral related to dumortierite.' },
    { id: 'notpink', k: 'rose', name: 'Not pink quartz', ask: 'Pink quartz, which grows as crystals, can fade in sunlight, but this kind, found in lumps, does not.',
      says: 'Rose quartz! Pink quartz gets its colour in a different way.' },
    { id: 'raysrock', k: 'smoky', name: 'Rays from the rock', ask: 'Its colour comes from natural rays given off by the rock around it.',
      says: 'Smoky quartz! It is brown to black, and a little light can pass through it.' },
    { id: 'cairngorm', k: 'smoky', name: 'Cairngorm', ask: 'Cairngorm quartz, a kind of it, is found in the Cairngorm Mountains of Scotland.',
      says: 'Smoky quartz! Cairngorm quartz is used in Scottish jewellery.' },
    { id: 'morion', k: 'smoky', name: 'Morion', ask: 'Morion is a kind of it so dark that no light passes through.',
      says: 'Smoky quartz! If it is heated a lot, its colour fades.' }
  ];
  var RUN = 3.6, HOLD = 2.4;
  var QS = [
    { id: 'violetq', q: 'What gives amethyst its violet colour?',
      opts: ['Iron and radiation', 'Sand and wind', 'Snow and ice'], right: 0,
      why: 'Amethyst gets its violet colour from natural radiation and a little iron mixed into the quartz.' },
    { id: 'heatq', q: 'What colour does amethyst turn when it is heated?',
      opts: ['Yellow-orange', 'Bright green', 'Sky blue'], right: 0,
      why: 'When amethyst is heated, it turns yellow-orange or brown, and can look like citrine.' },
    { id: 'febq', q: 'Amethyst is the birthstone of which month?',
      opts: ['February', 'September', 'March'], right: 0,
      why: 'Amethyst is thought of as the birthstone of February.' },
    { id: 'rareq', q: 'Natural citrine is rare. How is most citrine that is sold made?',
      opts: ['By heating amethyst', 'By cooling diamonds', 'By polishing glass'], right: 0,
      why: 'Most citrine that is sold is made by heating amethyst or smoky quartz.' },
    { id: 'lumpq', q: 'How does rose quartz grow?',
      opts: ['Only in big lumps', 'As long, perfect crystals', 'As thin, flat sheets'], right: 0,
      why: 'Rose quartz never grows as well-shaped crystals, only as big lumps of stone.' },
    { id: 'scotq', q: 'Cairngorm quartz, a kind of smoky quartz, comes from the mountains of which country?',
      opts: ['Scotland', 'Switzerland', 'Norway'], right: 0,
      why: 'Cairngorm quartz is found in the Cairngorm Mountains of Scotland, and is used in Scottish jewellery.' },
    { id: 'morionq', q: 'What is the very dark kind of smoky quartz, which no light passes through, called?',
      opts: ['Morion', 'Marble', 'Mica'], right: 0,
      why: 'Morion is a very dark brown to black kind of smoky quartz, so dark that no light passes through.' },
    { id: 'raysq', q: 'What gives smoky quartz its colour?',
      opts: ['Natural rays from nearby rock', 'Moonlight shining on it', 'Mud seeping into it'], right: 0,
      why: 'Smoky quartz gets its colour from natural rays given off by the rock around it.' }
  ];
  GG.QUARTZKINDS_FACTS = [
    'Amethyst is a violet kind of quartz. It gets its colour from natural radiation and a little iron.',
    'When amethyst is heated, it turns yellow-orange or brown, and can look like citrine.',
    'Amethyst can fade if it is left out in strong light for too long.',
    'Amethyst is thought of as the birthstone of February.',
    'Citrine is a see-through, yellow kind of quartz. Natural citrine is yellow to yellow-orange or yellow-green.',
    'Natural citrine is rare. Most citrine that is sold is made by heating amethyst or smoky quartz.',
    'No one quite agrees on what gives citrine its colour. It is a newer choice for the birthstone of November, in place of yellow topaz.',
    'Rose quartz is light pink. It never grows as well-shaped crystals, only as big lumps of stone.',
    'Rose quartz gets its colour from tiny fibres of a mineral related to dumortierite.',
    'Pink quartz grows as crystals and can fade in sunlight, but rose quartz, found in lumps, does not.',
    'Smoky quartz is brown to black. Its colour comes from natural rays given off by the rock around it.',
    'Cairngorm quartz, from the Cairngorm Mountains of Scotland, and morion, which is nearly black, are both kinds of smoky quartz.'
  ];
  /* ---------- drawing helpers ---------- */
  var TAU = Math.PI * 2, GOLD = '#ffd84a', INK = '#2e3440';
  var WALL = '#ebe6ee', WALLD = '#d4cddc', WOOD = '#b8895a', WOODD = '#94683e', ROCK = '#8a8478', ROCKD = '#6a645a', ROCKL = '#a8a296',
    AME = ['#8a5ac8', '#b48ae6', '#6a3ea8'], CIT = ['#e6c440', '#f6e08a', '#c8a020'], ROSE = ['#eea8bc', '#f8c8d6', '#d88aa2'],
    SMOKY = ['#7a5a40', '#a8866a', '#54402e'], MORION = ['#3a3030', '#5a4e4a', '#241e1e'], CLEAR = ['#dfe8ee', '#f6fafc', '#bccad4'], DUST = '#b8a68a';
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
  function jit(n) { var s = Math.sin(n * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); }
  function poly(c, pts, col) {
    c.fillStyle = col; c.beginPath(); c.moveTo(pts[0], pts[1]);
    for (var i = 2; i < pts.length; i += 2) c.lineTo(pts[i], pts[i + 1]);
    c.closePath(); c.fill();
  }
  /* mix two colours, '#rrggbb', by k (0: a, 1: b) */
  function mix(a, b, k) {
    var p = function (h, i) { return parseInt(h.slice(i, i + 2), 16); }, q = clamp(k, 0, 1);
    return 'rgb(' + [1, 3, 5].map(function (i) { return Math.round(p(a, i) + (p(b, i) - p(a, i)) * q); }).join(',') + ')';
  }
  function room(c, x, y, w, h, top) {
    backdrop(c, x, y, w, h, WALL, WALLD);
    c.fillStyle = WOOD; c.fillRect(x, y + top, w, h - top);
    c.fillStyle = WOODD; c.fillRect(x, y + top, w, 3);
  }
  /* one quartz crystal: a six-sided column with a pointed top, standing
     on (x, y), w wide and h tall, leaning by a, in the colours col
     (middle, light, dark) */
  function crystal(c, x, y, w, h, col, a) {
    c.save(); c.translate(x, y); c.rotate(a || 0);
    var t = w * 0.85, hw = w / 2;
    poly(c, [-hw, 0, -hw, -h, 0, -h - t, 0, 0], col[2]);
    poly(c, [-hw * 0.2, 0, -hw * 0.2, -h - t * 0.8, 0, -h - t, hw, -h, hw, 0], col[0]);
    poly(c, [-hw * 0.2, -2, -hw * 0.2, -h - t * 0.8, hw * 0.15, -h - t * 0.75, hw * 0.15, -2], col[1]);
    c.restore();
  }
  /* three crystals growing together, s big: a tall one in the middle and
     a shorter one leaning a little each side */
  function trio(c, x, y, s, col) {
    crystal(c, x - 5.5 * s, y, 6 * s, 11 * s, col, -0.3);
    crystal(c, x + 5.5 * s, y, 6 * s, 9 * s, col, 0.28);
    crystal(c, x, y, 7.5 * s, 17 * s, col, 0.02);
  }
  /* a rough grey rock along the bottom, from x0 to x1, its top at y */
  function rockBed(c, x0, x1, y, h) {
    c.fillStyle = ROCKD; c.beginPath(); c.moveTo(x0, y + h);
    for (var i = 0; i <= 8; i++) { var xx = x0 + (x1 - x0) * i / 8; c.lineTo(xx, y + (jit(i + x0) - 0.5) * 6); }
    c.lineTo(x1, y + h); c.closePath(); c.fill();
    c.fillStyle = ROCK; c.beginPath(); c.moveTo(x0, y + h);
    for (i = 0; i <= 8; i++) { xx = x0 + (x1 - x0) * i / 8; c.lineTo(xx, y + 3 + (jit(i + x0) - 0.5) * 6); }
    c.lineTo(x1, y + h); c.closePath(); c.fill();
  }
  /* a cluster of n crystals standing along a rock, s big, the k-th of them
     part grown (g, 0 to 1); they lean only a little, never fanning out
     from one point */
  function cluster(c, x, y, s, col, n, k, g) {
    var spots = [[-0.9, 0.55, -0.3], [0.85, 0.6, 0.28], [-0.35, 0.95, -0.1], [0.3, 0.85, 0.14], [0, 1.15, 0.02]];
    for (var i = 0; i < Math.min(n, 5); i++) {
      var S = spots[i], gg = i === k ? g : (i < k ? 1 : 0);
      if (gg <= 0) continue;
      crystal(c, x + S[0] * 16 * s, y, 8 * s, 22 * s * S[1] * gg, col, S[2]);
    }
  }
  /* a rough lump of stone, never round: an uneven many-sided shape with a
     few flat lighter faces */
  function lump(c, x, y, s, col) {
    var pts = [], i;
    for (i = 0; i < 9; i++) { var a = i / 9 * TAU, r = s * (0.82 + jit(i * 3 + 1) * 0.3); pts.push(x + Math.cos(a) * r * 1.25, y + Math.sin(a) * r * 0.85); }
    poly(c, pts, col[2]);
    var pts2 = [];
    for (i = 0; i < 9; i++) pts2.push(x + (pts[i * 2] - x) * 0.9 - s * 0.05, y + (pts[i * 2 + 1] - y) * 0.88 - s * 0.08);
    poly(c, pts2, col[0]);
    poly(c, [x - s * 0.6, y - s * 0.35, x - s * 0.1, y - s * 0.6, x + s * 0.2, y - s * 0.25, x - s * 0.35, y - s * 0.05], col[1]);
    poly(c, [x + s * 0.35, y + s * 0.05, x + s * 0.8, y - s * 0.15, x + s * 0.7, y + s * 0.3], col[1]);
  }
  /* a gold ring lying on its side, with a stone set on top */
  function ring(c, x, y, s, col) {
    nib(c, '#c8a040', 3 * s); c.beginPath(); c.ellipse(x, y, 16 * s, 6 * s, 0, 0, TAU); c.stroke();
    nib(c, '#f0d070', 1.2 * s); c.beginPath(); c.ellipse(x, y - 1 * s, 16 * s, 6 * s, 0, Math.PI * 1.1, Math.PI * 1.9); c.stroke();
    poly(c, [x - 7 * s, y - 6 * s, x + 7 * s, y - 6 * s, x + 4 * s, y - 14 * s, x - 4 * s, y - 14 * s], col[0]);
    poly(c, [x - 4 * s, y - 14 * s, x + 4 * s, y - 14 * s, x + 1 * s, y - 9 * s, x - 2 * s, y - 9 * s], col[1]);
  }
  /* ---------- the pictures on the left, painted once ---------- */
  function paintThing(c, id) {
    c.lineCap = 'round'; c.lineJoin = 'round';
    c.save(); c.beginPath(); c.rect(18, 54, 184, 248); c.clip();
    var i;
    room(c, 18, 54, 184, 248, 150);
    if (id === 'ironinside') {
      rockBed(c, 30, 190, 236, 30);
      cluster(c, 110, 240, 3, AME, 5, 9, 1);
      box(c, 'a little iron', 110, 96, 140);
      tag(c, 'iron inside', 110, 282);
    } else if (id === 'heatedchange') {
      /* violet crystals, and beside them some that have been heated,
         now a yellow-brown */
      c.fillStyle = 'rgba(60,40,20,0.2)'; ell(c, 66, 246, 30, 5); ell(c, 152, 246, 30, 5);
      trio(c, 66, 246, 3, AME);
      trio(c, 152, 246, 3, ['#c8a040', '#e8d08a', '#a07c28']);
      box(c, 'heated', 110, 96, 100);
      tag(c, 'heated, it changes', 110, 282);
    } else if (id === 'february') {
      c.fillStyle = 'rgba(60,40,20,0.2)'; ell(c, 110, 238, 46, 10);
      ring(c, 110, 226, 2.4, AME);
      box(c, 'February', 110, 96, 120);
      tag(c, 'February', 110, 282);
    } else if (id === 'rarenature') {
      /* a heap of grey pebbles, and among them one small yellow crystal */
      for (i = 0; i < 16; i++) { var px = 40 + jit(i) * 140, py = 214 + jit(i + 30) * 36; c.fillStyle = i % 3 ? ROCK : ROCKL; poly(c, [px - 10, py, px - 4, py - 7, px + 7, py - 6, px + 11, py + 2, px + 3, py + 7, px - 7, py + 6], i % 3 ? ROCK : ROCKL); }
      crystal(c, 124, 236, 12, 22, CIT, 0.15);
      box(c, 'rare', 110, 96, 80);
      tag(c, 'rare in nature', 110, 282);
    } else if (id === 'clearstone') {
      /* a clear yellow crystal on the table, the wall showing faintly
         through it */
      c.fillStyle = 'rgba(60,40,20,0.2)'; ell(c, 112, 248, 40, 6);
      c.save(); c.globalAlpha = 0.82; trio(c, 110, 248, 4, CIT); c.restore();
      box(c, 'see-through', 110, 96, 140);
      tag(c, 'a clear stone', 110, 282);
    } else if (id === 'november') {
      /* a pendant on a fine chain: a yellow stone */
      nib(c, '#c8a040', 1.6); c.beginPath(); c.moveTo(60, 130); c.quadraticCurveTo(110, 200, 160, 130); c.stroke();
      poly(c, [110, 170, 124, 186, 110, 214, 96, 186], CIT[2]);
      poly(c, [110, 170, 124, 186, 110, 192, 98, 184], CIT[0]);
      poly(c, [110, 172, 117, 182, 110, 186, 104, 181], CIT[1]);
      box(c, 'November', 110, 96, 130);
      tag(c, 'November', 110, 282);
    } else if (id === 'biglumps') {
      c.fillStyle = 'rgba(60,40,20,0.2)'; ell(c, 112, 250, 62, 9);
      lump(c, 110, 218, 44, ROSE);
      box(c, 'no crystals', 110, 96, 140);
      tag(c, 'big lumps', 110, 282);
    } else if (id === 'tinyfibres') {
      /* a close look at rose quartz: a pink square with very fine, short
         fibres running through it, every way */
      c.fillStyle = '#ffffff'; c.fillRect(42, 128, 136, 128);
      c.fillStyle = ROSE[0]; c.fillRect(48, 134, 124, 116);
      nib(c, 'rgba(255,255,255,0.65)', 1);
      for (i = 0; i < 40; i++) { var fx = 54 + jit(i) * 104, fy = 140 + jit(i + 50) * 104, fa = 0.35 + (jit(i + 90) - 0.5) * 0.5, fl = 6 + jit(i + 7) * 8; sline(c, fx, fy, fx + Math.cos(fa) * fl, fy + Math.sin(fa) * fl); }
      box(c, 'up close', 110, 96, 110);
      tag(c, 'tiny fibres', 110, 282);
    } else if (id === 'notpink') {
      /* pink quartz crystals on the left, faded where the sun reaches, and
         a rose quartz lump on the right, still its colour */
      /* a beam of sunlight slanting down onto the crystals */
      poly(c, [18, 54, 64, 54, 100, 250, 30, 250], 'rgba(255,236,150,0.55)');
      trio(c, 62, 246, 2.6, ['#f0d4de', '#faeaf0', '#d8b4c2']);
      lump(c, 150, 226, 28, ROSE);
      box(c, 'no fading', 110, 96, 130);
      tag(c, 'not pink quartz', 110, 282);
    } else if (id === 'raysrock') {
      /* a smoky crystal in a hollow of rock, little glints of the rock\u2019s
         rays around it */
      rockBed(c, 26, 194, 220, 46);
      trio(c, 110, 236, 3.4, SMOKY);
      c.fillStyle = 'rgba(255,248,200,0.9)'; for (i = 0; i < 12; i++) circ(c, 34 + jit(i + 3) * 152, 228 + jit(i + 17) * 34, 1.6);
      box(c, 'natural rays', 110, 96, 150);
      tag(c, 'rays from the rock', 110, 282);
    } else if (id === 'cairngorm') {
      /* the Cairngorm Mountains behind, and a smoky crystal in front */
      poly(c, [18, 204, 70, 130, 110, 176, 150, 120, 202, 204], '#8a9aa8');
      poly(c, [62, 142, 70, 130, 80, 142, 72, 146], '#ffffff'); poly(c, [140, 132, 150, 120, 160, 132, 150, 136], '#ffffff');
      c.fillStyle = 'rgba(60,40,20,0.2)'; ell(c, 112, 252, 24, 5);
      trio(c, 110, 252, 3, SMOKY);
      box(c, 'Scotland', 110, 96, 120);
      tag(c, 'Cairngorm', 110, 282);
    } else if (id === 'morion') {
      c.fillStyle = 'rgba(60,40,20,0.2)'; ell(c, 112, 250, 40, 6);
      trio(c, 110, 250, 3.6, MORION);
      box(c, 'nearly black', 110, 96, 150);
      tag(c, 'morion', 110, 282);
    }
    c.restore();
  }
  /* ---------- the board on the right: four windows, one for each ---------- */
  var BG = '#4a3e5a';
  var IX = { ame: 238, cit: 284, rose: 330, smoky: 376 }, IY = 86;
  var WX = { ame: 222, cit: 310, rose: 222, smoky: 310 }, WY = { ame: 140, cit: 140, rose: 206, smoky: 206 }, WW = 84, WH = 62;
  function beat(t) { return (((+t || 0) % 4) + 4) % 4 / 4; }
  /* amethyst: how many crystals have grown (0 to 5), and how far the next
     one has grown */
  function growing(f) { var u = clamp(+f || 0, 0, 1); return Math.min(5, Math.floor(5 * clamp((u - 0.05) / 0.75, 0, 1) + 1e-9)); }
  /* citrine: how far the warmed crystal has turned from violet to yellow */
  function warming(f) { var u = clamp(+f || 0, 0, 1); return ease(clamp((u - 0.12) / 0.6, 0, 1)); }
  /* rose quartz: how far the brush has swept the dust off the pink */
  function sweeping(f) { var u = clamp(+f || 0, 0, 1); return clamp((u - 0.08) / 0.62, 0, 1); }
  /* smoky quartz: how dark the clear crystal has grown */
  function darkening(f) { var u = clamp(+f || 0, 0, 1); return clamp((u - 0.08) / 0.72, 0, 1); }
  function windowArt(c, k, x, y, t, lit) {
    c.save(); c.beginPath(); c.rect(x, y, WW, WH); c.clip();
    var f = lit ? beat(t) : 0.99, i;
    c.lineCap = 'round'; c.lineJoin = 'round';
    room(c, x, y, WW, WH, 34);
    var cx = x + WW / 2;
    if (k === 'ame') {
      var n = lit ? growing(f) : 5, g = lit && n < 5 ? clamp(((f - 0.05) / 0.75 * 5) - n, 0, 1) : 1;
      rockBed(c, x + 8, x + 76, y + 50, 14);
      cluster(c, cx, y + 52, 1.1, AME, 5, n, g);
    } else if (k === 'cit') {
      var w = lit ? warming(f) : 1;
      var gl = c.createRadialGradient(cx, y + 34, 2, cx, y + 34, 30); gl.addColorStop(0, 'rgba(255,236,190,' + (0.35 * Math.sin(w * Math.PI)).toFixed(3) + ')'); gl.addColorStop(1, 'rgba(255,236,190,0)');
      c.fillStyle = gl; c.fillRect(x, y, WW, WH);
      c.fillStyle = 'rgba(60,40,20,0.2)'; ell(c, cx, y + 54, 18, 3);
      trio(c, cx, y + 54, 1.6, [mix(AME[0], CIT[0], w), mix(AME[1], CIT[1], w), mix(AME[2], CIT[2], w)]);
    } else if (k === 'rose') {
      var sw = lit ? sweeping(f) : 1;
      /* a grey rock face with a band of pink through it, dusty until the
         brush has passed */
      c.fillStyle = ROCKD; c.fillRect(x + 6, y + 10, 72, 46); c.fillStyle = ROCK; c.fillRect(x + 8, y + 12, 68, 42);
      poly(c, [x + 8, y + 26, x + 76, y + 22, x + 76, y + 40, x + 8, y + 44], ROSE[0]);
      poly(c, [x + 20, y + 28, x + 44, y + 26, x + 38, y + 33, x + 22, y + 34], ROSE[1]);
      c.fillStyle = DUST; c.fillRect(x + 8 + 68 * sw, y + 12, 68 * (1 - sw), 42);
      if (lit && sw > 0 && sw < 1) {
        var bx = x + 8 + 68 * sw;
        c.fillStyle = '#8a5a3a'; c.fillRect(bx - 2, y + 6, 4, 14);
        c.fillStyle = '#d8c090'; c.fillRect(bx - 4, y + 20, 8, 10);
        c.fillStyle = 'rgba(200,180,140,0.6)'; for (i = 0; i < 5; i++) circ(c, bx - 4 - jit(i + Math.floor(sw * 20)) * 10, y + 28 + jit(i * 3) * 18, 1.2);
      }
    } else {
      var dk = lit ? darkening(f) : 1;
      rockBed(c, x + 4, x + 80, y + 46, 18);
      trio(c, cx, y + 50, 1.5, [mix(CLEAR[0], SMOKY[0], dk), mix(CLEAR[1], SMOKY[1], dk), mix(CLEAR[2], SMOKY[2], dk)]);
      /* faint glints rising from the rock, here and there */
      if (lit) { c.fillStyle = 'rgba(255,248,200,0.9)'; for (i = 0; i < 7; i++) { var q = ((f * 2 + jit(i)) % 1), gx = x + 8 + jit(i + 4) * 68; circ(c, gx + (cx - gx) * q * 0.5, y + 58 - 14 * q, 1.2); } }
    }
    c.restore();
  }
  var SAY = { ame: 'violet crystals grow', cit: 'violet turns yellow', rose: 'pink in the rock', smoky: 'it darkens slowly' };
  function board(c, C, e, t) {
    GG.dr.signs(c, SET, 'screen-quartzkinds', BG, 0.6, function (e2) {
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

  /* the key at the side: a crystal of each colour, and a pink lump */
  function sign(c, k, x, y) {
    c.save(); c.beginPath(); c.arc(x, y, 15, 0, TAU); c.clip();
    c.lineCap = 'round'; c.lineJoin = 'round';
    c.fillStyle = WALL; c.fillRect(x - 15, y - 15, 30, 30);
    if (k === 'ame') trio(c, x, y + 12, 1, AME);
    else if (k === 'cit') trio(c, x, y + 12, 1, CIT);
    else if (k === 'rose') lump(c, x, y + 1, 9, ROSE);
    else trio(c, x, y + 12, 1, SMOKY);
    c.restore();
  }
  function icon(c, id, x, y) {
    rect(c, BG, x - 16, y - 16, 32, 32);
    sign(c, id, x, y);
  }
  var effect = GG.dr.keyFx('Which kind of quartz?', KINDS, icon, [430, 156, 456, 528, 110, [140, 48, 44, 15, 'short', 1]]);

  /* ------------------------------------------------------------------ */
  var SET = GG.QuartzKinds = GG.dr.kit('quartzkinds', CARDS, KINDS, QS, RUN, HOLD, PER_DAY), order = SET.order, cardOf = SET.cardOf, kindOf = SET.kindOf;
  SET.beat = beat; SET.growing = growing; SET.warming = warming; SET.sweeping = sweeping; SET.darkening = darkening;
  GG.pickTable(SET, {
    key: 'quartzkinds', pre: 'yl', per: PER_DAY, order: order, qs: QS, facts: GG.QUARTZKINDS_FACTS, next: 'nextCard',
    intro: 'Quartz is one of the commonest minerals on Earth, and it comes in many colours. Four of them have names of their own.',
    q: 'Which kind of quartz is it?',
    run: 'Off to find out\u2026', more: 'And a question about quartz:',
    at: 'the quartz board'
  });
  GG.tableBase(SET, { label: ['QUARTZ', 'quartz board'], prompt: ['Tap to look at the quartz board', 'Tap to look at today\u2019s quartz cards'], spot: [383, 300, -1180, 14, true, 2], key: 'quartzkinds', pre: 'yl', hint: 'Near here there is a quartz board. Is each card about amethyst, citrine, rose quartz or smoky quartz?', wait: WAIT, qs: QS, cw: CW, ch: CH,
    /* a little board on a stand, with a violet crystal on it. Painted once */
    sprite: [50, 54, function (c) {
      GG.dr.stand(c);
      c.fillStyle = BG; c.fillRect(-18, -50, 36, 34);
      c.fillStyle = WALL; c.fillRect(-14, -47, 28, 28);
      crystal(c, -4, -21, 7, 14, AME, -0.12); crystal(c, 5, -21, 7, 11, AME, 0.15);
    }], draw: ['yl-stage', GG.dr.scene(SET, 'screen-quartzkinds', BG, '#f6f4ea', '#faf8f0', '#f6f4ea', paintThing, board, label, SAY), effect, cardOf, order, kindOf, RUN, HOLD, 508, true] });
})(window.GG = window.GG || {});
