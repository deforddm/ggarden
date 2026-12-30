/* Guin's Garden - v1.449: Fresco, oil, watercolour or acrylic?

   A board of four ways of painting, each with its own paint: fresco,
   oil paint, watercolour and acrylic. Each day three cards come up, each
   about one of them, and she says which it is about. On the board on the
   right, the card's one comes to life in its little window: a brush
   paints a little picture onto a patch of wet plaster, which dries into
   the wall; thick strokes of oil paint, each with a shine, go onto a
   canvas on an easel one by one, until they make a little picture; a
   blue wash and a yellow wash spread on paper, and where they cross, the
   paper shows green through both; or a stroke of acrylic dries, and the
   rain runs off it.

   Sources (Wikipedia, Fresco, Sistine Chapel ceiling, Oil painting,
   Watercolor painting, J. M. W. Turner and Acrylic paint):
   - fresco: a way of painting on walls, onto freshly laid ("wet") lime
     plaster; the word comes from the Italian adjective fresco, meaning
     fresh; with the setting of the plaster, the painting becomes part of
     the wall; the deadline of the drying plaster makes it hard, and the
     part painted in one session is called the giornata ("day's work");
     the Sistine Chapel ceiling was painted in fresco by Michelangelo
     between 1508 and 1512, and has over 300 figures;
   - oil painting: painting with colours (pigments) bound with a drying
     oil, such as linseed oil; oil paint dries by oxidation, not
     evaporation, and is usually dry to the touch within two weeks; the
     oldest known oil paintings were made in Afghanistan, in the 7th
     century AD; the early Netherlandish painters, such as Jan van Eyck,
     were the first to make oil the usual way of painting; its most
     popular surface since the 16th century has been canvas;
   - watercolour: paints made of pigments in a water-based solution;
     transparency is its main mark; it is usually painted on paper,
     often special watercolour paper; masking keeps the white of the
     paper while the parts round it are painted; J. M. W. Turner (born in
     London in 1775) made his most important new steps in watercolour,
     starting out as a watercolourist of buildings and later famous for
     oil paintings too;
   - acrylic paint: a fast-drying paint, of pigment in an acrylic polymer
     emulsion; most is water-based, but becomes water-resistant when dry,
     and while it is wet it washes off brushes with water; first used in
     the 1940s; a finished acrylic painting can look like a watercolour,
     a gouache or an oil painting.
   (The painters board has Monet, Vermeer, Seurat and O'Keeffe, and the
   colour mixing board mixes paints; this board keeps to the paints
   themselves.)

   Other files: index.html (#screen-paintkinds), css/style.css (#ye-stage),
   src/data/changelog.js and the notebook's topic list (Materials, with
   paint kinds). */
(function (GG) {
  'use strict';
  var label = GG.dr.pillFn('rgba(62,78,90,0.84)');
  var rect = GG.dr.rect, nib = GG.dr.nib, sline = GG.dr.sline;
  var clamp = GG.dr.clamp, ease = GG.dr.ease, circ = GG.dr.circ;
  var WAIT = 11325;
  var CW = 600, CH = 400;
  var PER_DAY = 3;
  var KINDS = [
    { id: 'fre', name: 'Fresco', short: 'Fresco', secret: 'Painted into a wall' },
    { id: 'oil', name: 'Oil paint', short: 'Oil paint', secret: 'Mixed with an oil' },
    { id: 'wat', name: 'Watercolour', short: 'Watercolour', secret: 'See-through colours' },
    { id: 'acr', name: 'Acrylic', short: 'Acrylic', secret: 'Dries fast' }
  ];
  var CARDS = [
    { id: 'wetplaster', k: 'fre', name: 'Wet lime plaster', ask: 'It is painted onto lime plaster while the plaster is freshly laid and still wet.',
      says: 'Fresco! As the plaster sets, the painting becomes part of the wall.' },
    { id: 'italianfresh', k: 'fre', name: 'Italian for fresh', ask: 'Its name comes from an Italian word that means fresh.',
      says: 'Fresco! It is painted on walls, onto plaster laid fresh that day.' },
    { id: 'sistine', k: 'fre', name: 'A chapel ceiling', ask: 'Michelangelo painted the ceiling of the Sistine Chapel this way, from 1508 to 1512.',
      says: 'Fresco! The ceiling has more than 300 figures painted on it.' },
    { id: 'linseed', k: 'oil', name: 'Linseed oil', ask: 'Its colours are mixed with an oil that dries, such as linseed oil.',
      says: 'Oil paint! The oil binds the colours together as it dries.' },
    { id: 'twoweeks', k: 'oil', name: 'Two weeks to dry', ask: 'It dries by taking in oxygen from the air, and is usually dry to the touch within two weeks.',
      says: 'Oil paint! Some of its colours dry within days.' },
    { id: 'afghan600', k: 'oil', name: 'Afghanistan, 600s', ask: 'The oldest known paintings made with it are in Afghanistan, from the 600s AD.',
      says: 'Oil paint! In the 1400s, painters such as Jan van Eyck made it the usual paint in the Low Countries.' },
    { id: 'seethrough', k: 'wat', name: 'Colours show through', ask: 'Its main mark is that its colours are see-through, so one colour shows through another.',
      says: 'Watercolour! Its colours are held in water.' },
    { id: 'specialpaper', k: 'wat', name: 'Special paper', ask: 'It is usually painted on paper, often a special kind made just for it.',
      says: 'Watercolour! To keep a part white, painters cover it up while they paint round it.' },
    { id: 'turner', k: 'wat', name: 'J. M. W. Turner', ask: 'J. M. W. Turner, born in London in 1775, made his most important new steps in this kind of painting.',
      says: 'Watercolour! He became famous for his oil paintings too.' },
    { id: 'fastdry', k: 'acr', name: 'Quick to dry', ask: 'This is a fast-drying paint, with its colours held in a mix made by people, not found in nature.',
      says: 'Acrylic! Its colours are held in a mix called an acrylic polymer emulsion.' },
    { id: 'waterproof', k: 'acr', name: 'Water-resistant', ask: 'It is mixed with water, but once it is dry, water cannot wash it off.',
      says: 'Acrylic! While it is still wet, it washes off brushes with water.' },
    { id: 'forties', k: 'acr', name: 'First in the 1940s', ask: 'Painters first used this paint in the 1940s.',
      says: 'Acrylic! A finished painting in it can look like a watercolour or an oil painting.' }
  ];
  var RUN = 3.6, HOLD = 2.4;
  var QS = [
    { id: 'plasterq', q: 'What is a fresco painted on?',
      opts: ['Wet plaster', 'Dry sandpaper', 'Glass'], right: 0,
      why: 'A fresco is painted onto freshly laid, wet lime plaster.' },
    { id: 'wordq', q: 'What does the Italian word fresco mean?',
      opts: ['Fresh', 'Wall', 'Picture'], right: 0,
      why: 'The word fresco comes from an Italian word that means fresh.' },
    { id: 'ceilingq', q: 'Which ceiling did Michelangelo paint in fresco, from 1508 to 1512?',
      opts: ['The Sistine Chapel', 'The Eiffel Tower', 'The Statue of Liberty'], right: 0,
      why: 'Michelangelo painted the ceiling of the Sistine Chapel in fresco, from 1508 to 1512.' },
    { id: 'oilq', q: 'Which oil is often mixed with the colours of oil paint?',
      opts: ['Linseed oil', 'Engine oil', 'Baby oil'], right: 0,
      why: 'Oil paint is made by mixing colours with an oil that dries, such as linseed oil.' },
    { id: 'dryq', q: 'Oil paint is usually dry to the touch within how long?',
      opts: ['Two weeks', 'Two seconds', 'Two years'], right: 0,
      why: 'Oil paint dries by taking in oxygen from the air, and is usually dry to the touch within two weeks.' },
    { id: 'oldestq', q: 'Where are the oldest known oil paintings?',
      opts: ['Afghanistan', 'Antarctica', 'New Zealand'], right: 0,
      why: 'The oldest known oil paintings were made in Afghanistan, in the 600s AD.' },
    { id: 'seeq', q: 'What is the main mark of watercolour?',
      opts: ['Its colours are see-through', 'It glows in the dark', 'It never dries'], right: 0,
      why: 'Watercolours are see-through, so one colour shows through another.' },
    { id: 'acrq', q: 'What happens to acrylic paint once it is dry?',
      opts: ['Water cannot wash it off', 'It turns to dust', 'It melts in the sun'], right: 0,
      why: 'Acrylic paint is mixed with water, but once it is dry, water cannot wash it off.' }
  ];
  GG.PAINTKINDS_FACTS = [
    'Fresco, oil paint, watercolour and acrylic are four ways of painting, each with its own kind of paint.',
    'A fresco is painted onto freshly laid, wet lime plaster. As the plaster sets, the painting becomes part of the wall.',
    'The word fresco comes from an Italian word that means fresh.',
    'Michelangelo painted the ceiling of the Sistine Chapel in fresco, from 1508 to 1512. It has more than 300 figures.',
    'A fresco painter must work before the plaster dries. The part painted in one go is called a giornata, which means a day\u2019s work.',
    'Oil paint is made by mixing colours with an oil that dries, such as linseed oil.',
    'Oil paint dries by taking in oxygen from the air, and is usually dry to the touch within two weeks.',
    'The oldest known oil paintings were made in Afghanistan, in the 600s AD. In the 1400s, painters such as Jan van Eyck made oil the usual paint in the Low Countries.',
    'Since the 1500s, canvas has been the most popular thing to paint oil paintings on.',
    'Watercolour paints are colours held in water. Their main mark is that they are see-through.',
    'Watercolour is usually painted on paper. J. M. W. Turner made his most important new steps in watercolour.',
    'Acrylic paint dries fast. It is mixed with water, but once it is dry, water cannot wash it off. Painters first used it in the 1940s.'
  ];
  /* ---------- drawing helpers ---------- */
  var TAU = Math.PI * 2, GOLD = '#ffd84a', INK = '#2e3440';
  var WALL = '#efe4cc', WALLD = '#e0d2b4', WET = '#b8a88a', PAPER = '#fbf8f0', CANVAS = '#f4eedf', WOOD = '#8a6a4a', WOODD = '#6e5238',
    SKYB = '#7fb6e0', HILLG = '#6aa452', BLUEW = '#62b8f2', YELW = '#f8e050', REDW = '#f07a8a', ROOM0 = '#e8dcc6', ROOM1 = '#d6c6aa';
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
  function rr(c, x, y, w, h, r) {
    r = Math.min(r, w / 2, h / 2);
    c.beginPath(); c.moveTo(x + r, y); c.lineTo(x + w - r, y); c.quadraticCurveTo(x + w, y, x + w, y + r);
    c.lineTo(x + w, y + h - r); c.quadraticCurveTo(x + w, y + h, x + w - r, y + h); c.lineTo(x + r, y + h);
    c.quadraticCurveTo(x, y + h, x, y + h - r); c.lineTo(x, y + r); c.quadraticCurveTo(x, y, x + r, y); c.closePath();
  }
  /* a wobbly round shape, rx by ry, its edge nudged gently in and out,
     drawn as a smooth curve */
  function blob(c, x, y, rx, ry, seed, wob) {
    var P = [], n = 12, i;
    for (i = 0; i < n; i++) { var a = i / n * TAU, k = 1 + (jit(seed + i * 1.3) - 0.5) * (wob || 0.16); P.push([x + Math.cos(a) * rx * k, y + Math.sin(a) * ry * k]); }
    c.beginPath(); c.moveTo((P[n - 1][0] + P[0][0]) / 2, (P[n - 1][1] + P[0][1]) / 2);
    for (i = 0; i < n; i++) { var q = P[(i + 1) % n]; c.quadraticCurveTo(P[i][0], P[i][1], (P[i][0] + q[0]) / 2, (P[i][1] + q[1]) / 2); }
    c.closePath();
  }
  /* a paintbrush, its tip at (x, y), its handle going off at angle a, s
     big, the tip wet with col */
  function brush(c, x, y, a, s, col) {
    c.save(); c.translate(x, y); c.rotate(a); c.scale(s, s);
    c.fillStyle = '#c8553a'; rr(c, 14, -2.2, 34, 4.4, 2.2); c.fill();
    c.fillStyle = '#b8bcc4'; c.fillRect(8, -2.6, 7, 5.2);
    c.fillStyle = '#c8a878'; c.beginPath(); c.moveTo(8.5, -2.6); c.quadraticCurveTo(2, -2.4, -1, 0); c.quadraticCurveTo(2, 2.4, 8.5, 2.6); c.closePath(); c.fill();
    c.fillStyle = col; c.beginPath(); c.moveTo(3.4, -2.1); c.quadraticCurveTo(0.6, -1.4, -1, 0); c.quadraticCurveTo(0.6, 1.4, 3.4, 2.1); c.closePath(); c.fill();
    c.restore();
  }
  /* a plaster wall, its faint marks the same each time */
  function wall(c, x, y, w, h) {
    c.fillStyle = WALL; c.fillRect(x, y, w, h);
    c.fillStyle = 'rgba(160,140,110,0.12)';
    for (var i = 0; i < Math.round(w * h / 900); i++) ell(c, x + jit(i * 2.1) * w, y + jit(i * 3.7 + 1) * h, 4 + jit(i) * 8, 1.4 + jit(i + 5) * 2);
  }
  /* the little picture painted into a fresco: a blue sky over a green hill,
     with a tree, in a box at (x, y), w by h; p of it painted, 0 to 1 */
  function frescoPic(c, x, y, w, h, p) {
    p = clamp(+p || 0, 0, 1); if (p <= 0) return;
    c.save(); c.beginPath(); c.rect(x, y, w * clamp(p * 1.25, 0, 1), h); c.clip();
    c.fillStyle = 'rgba(110,170,220,0.9)'; c.fillRect(x, y, w, h * 0.62);
    c.fillStyle = 'rgba(255,255,255,0.7)'; ell(c, x + w * 0.3, y + h * 0.2, w * 0.12, h * 0.06); ell(c, x + w * 0.7, y + h * 0.3, w * 0.1, h * 0.05);
    c.fillStyle = 'rgba(100,160,80,0.95)'; c.beginPath(); c.moveTo(x, y + h * 0.66); c.quadraticCurveTo(x + w * 0.45, y + h * 0.4, x + w, y + h * 0.6); c.lineTo(x + w, y + h); c.lineTo(x, y + h); c.closePath(); c.fill();
    c.fillStyle = 'rgba(120,84,50,0.95)'; c.fillRect(x + w * 0.68, y + h * 0.42, w * 0.035, h * 0.16);
    c.fillStyle = 'rgba(70,130,60,0.95)'; ell(c, x + w * 0.69, y + h * 0.4, w * 0.08, h * 0.1);
    c.restore();
  }
  /* an easel with a canvas on it, its canvas w by h with its top left at
     (x, y) */
  function easel(c, x, y, w, h) {
    nib(c, WOOD, Math.max(2, w * 0.05));
    sline(c, x + w * 0.18, y + h * 1.45, x + w * 0.38, y - h * 0.12); sline(c, x + w * 0.82, y + h * 1.45, x + w * 0.62, y - h * 0.12);
    sline(c, x + w / 2, y - h * 0.16, x + w / 2, y + h * 1.38);
    c.fillStyle = WOODD; c.fillRect(x - w * 0.06, y + h, w * 1.12, Math.max(2, h * 0.08));
    c.fillStyle = '#d8cfba'; c.fillRect(x - 1.5, y - 1.5, w + 3, h + 3);
    c.fillStyle = CANVAS; c.fillRect(x, y, w, h);
  }
  /* the little picture an oil painting is made of, stroke by stroke, on a
     canvas w by h: sky, a cloud, a sun, a hill and a meadow, each a thick stroke
     [x0, y0, x1, y1, width, colour] in parts of the canvas */
  var STROKES = [[0.08, 0.14, 0.92, 0.14, 0.24, '#7ab0e0'], [0.08, 0.36, 0.92, 0.34, 0.24, '#9ac4ea'], [0.3, 0.2, 0.5, 0.18, 0.1, '#eef4fa'],
    [0.72, 0.24, 0.72, 0.24, 0.22, '#f2c64a'], [0.06, 0.56, 0.6, 0.44, 0.22, '#6aa452'], [0.4, 0.46, 0.94, 0.58, 0.22, '#7eb45e'],
    [0.06, 0.76, 0.94, 0.72, 0.24, '#5a9446'], [0.08, 0.92, 0.92, 0.9, 0.2, '#4a843c']];
  /* the first n strokes of that picture, on a canvas at (x, y), w by h:
     each laid on thick, with ridges from the bristles and a shine */
  function strokes(c, x, y, w, h, n) {
    c.save(); c.beginPath(); c.rect(x, y, w, h); c.clip();
    for (var i = 0; i < Math.min(n, STROKES.length); i++) {
      var S = STROKES[i], x0 = x + S[0] * w, y0 = y + S[1] * h, x1 = x + S[2] * w, y1 = y + S[3] * h, lw = S[4] * h;
      if (x1 - x0 < 1) { c.fillStyle = S[5]; circ(c, x0, y0, lw / 2); continue; }
      nib(c, S[5], lw); c.lineCap = 'round'; sline(c, x0, y0, x1, y1);
      nib(c, 'rgba(255,255,255,0.32)', Math.max(0.7, lw * 0.1)); sline(c, x0 + (x1 - x0) * 0.1, y0 - lw * 0.22, x0 + (x1 - x0) * 0.5, y0 + (y1 - y0) * 0.5 - lw * 0.22);
    }
    c.restore();
  }
  /* a wash of watercolour: a soft, see-through blot with a darker rim,
     laid on like a glaze, so the colour under it shows through and the
     two mix where they cross */
  function wash(c, x, y, rx, ry, col, seed) {
    if (rx < 0.5 || ry < 0.5) return;
    var op = c.globalCompositeOperation;
    c.globalCompositeOperation = 'multiply';
    blob(c, x, y, rx, ry, seed, 0.14);
    c.fillStyle = col; c.globalAlpha *= 0.7; c.fill(); c.globalAlpha /= 0.7;
    c.strokeStyle = col; c.lineWidth = Math.max(1, rx * 0.05); c.globalAlpha *= 0.6; c.stroke(); c.globalAlpha /= 0.6;
    c.globalCompositeOperation = op;
  }
  /* a tube of paint lying down, its cap to the left, its body col */
  function tube(c, x, y, s, col) {
    c.save(); c.translate(x, y); c.scale(s, s);
    c.fillStyle = '#e8eaee'; c.beginPath(); c.moveTo(-14, -6); c.lineTo(14, -7.5); c.lineTo(18, -9); c.lineTo(18, 9); c.lineTo(14, 7.5); c.lineTo(-14, 6); c.closePath(); c.fill();
    c.fillStyle = col; c.fillRect(-8, -5.6, 16, 11.4);
    c.fillStyle = '#9aa0aa'; c.fillRect(-18, -3, 4, 6);
    c.fillStyle = '#3a3e48'; rr(c, -27, -4.2, 9, 8.4, 2); c.fill();
    c.fillStyle = 'rgba(255,255,255,0.4)'; c.fillRect(-12, -5, 25, 2);
    c.restore();
  }
  /* a falling raindrop, r big, at (x, y) */
  function drop(c, x, y, r) {
    c.fillStyle = 'rgba(120,180,230,0.85)';
    c.beginPath(); c.moveTo(x, y - r * 2); c.quadraticCurveTo(x + r * 1.1, y - r * 0.2, x, y + r); c.quadraticCurveTo(x - r * 1.1, y - r * 0.2, x, y - r * 2); c.closePath(); c.fill();
    c.fillStyle = 'rgba(255,255,255,0.6)'; ell(c, x - r * 0.3, y - r * 0.2, r * 0.18, r * 0.36);
  }
  /* a flax flower: five pale blue petals round a little middle */
  function flax(c, x, y, r) {
    c.fillStyle = '#8ab4e8';
    for (var i = 0; i < 5; i++) { var a = i / 5 * TAU - Math.PI / 2; ell(c, x + Math.cos(a) * r * 0.55, y + Math.sin(a) * r * 0.55, r * 0.5, r * 0.36, a); }
    c.fillStyle = '#5a7ac8'; circ(c, x, y, r * 0.2);
  }
  /* ---------- the pictures on the left, painted once ---------- */
  function paintThing(c, id) {
    c.lineCap = 'round'; c.lineJoin = 'round';
    c.save(); c.beginPath(); c.rect(18, 54, 184, 248); c.clip();
    var i;
    if (id === 'wetplaster') {
      wall(c, 18, 54, 184, 248);
      c.fillStyle = WET; c.fillRect(60, 120, 120, 110);
      frescoPic(c, 60, 120, 82, 110, 1);
      brush(c, 142, 176, -0.6, 1.8, 'rgba(110,170,220,1)');
      box(c, 'lime plaster', 110, 88, 140);
      tag(c, 'wet lime plaster', 110, 282);
    } else if (id === 'italianfresh') {
      wall(c, 18, 54, 184, 248);
      c.fillStyle = WALLD; c.fillRect(46, 140, 128, 100);
      frescoPic(c, 50, 144, 120, 92, 1);
      box(c, 'fresco', 110, 86, 100); box(c, 'means fresh', 110, 118, 140);
      tag(c, 'Italian for fresh', 110, 282);
    } else if (id === 'sistine') {
      /* inside a long chapel, looking along it: its walls below, and its
         curved ceiling above, painted with sky and clouds in gold frames */
      backdrop(c, 18, 54, 184, 248, '#d8c8a8', '#c4b08c');
      c.fillStyle = '#e2d4b8'; c.beginPath(); c.moveTo(18, 302); c.lineTo(80, 236); c.lineTo(140, 236); c.lineTo(202, 302); c.closePath(); c.fill();
      c.fillStyle = '#cbb894'; c.beginPath(); c.moveTo(18, 140); c.lineTo(80, 196); c.lineTo(80, 236); c.lineTo(18, 302); c.closePath(); c.fill();
      c.beginPath(); c.moveTo(202, 140); c.lineTo(140, 196); c.lineTo(140, 236); c.lineTo(202, 302); c.closePath(); c.fill();
      c.fillStyle = '#efe4cc'; c.fillRect(80, 196, 60, 40);
      /* the vault: from the near arch at the top down to the far arch */
      var g = c.createLinearGradient(0, 120, 0, 196);
      g.addColorStop(0, '#6aa2d4'); g.addColorStop(1, '#a8cce8');
      c.fillStyle = g;
      c.beginPath(); c.moveTo(18, 140); c.quadraticCurveTo(110, 30, 202, 140); c.lineTo(140, 196); c.quadraticCurveTo(110, 170, 80, 196); c.closePath(); c.fill();
      nib(c, '#d8b04a', 4);
      c.beginPath(); c.moveTo(18, 140); c.quadraticCurveTo(110, 30, 202, 140); c.stroke();
      c.beginPath(); c.moveTo(80, 196); c.quadraticCurveTo(110, 170, 140, 196); c.stroke();
      c.beginPath(); c.moveTo(46, 164); c.quadraticCurveTo(110, 96, 174, 164); c.stroke();
      nib(c, '#d8b04a', 3); sline(c, 110, 86, 110, 183); sline(c, 18, 140, 80, 196); sline(c, 202, 140, 140, 196);
      c.fillStyle = 'rgba(255,255,255,0.85)';
      ell(c, 78, 112, 12, 5); ell(c, 142, 106, 12, 5); ell(c, 86, 162, 9, 3.6); ell(c, 136, 160, 9, 3.6);
      box(c, '1508 to 1512', 110, 236, 150);
      tag(c, 'a chapel ceiling', 110, 282);
    } else if (id === 'linseed') {
      backdrop(c, 18, 54, 184, 248, ROOM0, ROOM1);
      c.fillStyle = '#b89a72'; c.fillRect(18, 236, 184, 66);
      /* a little glass jar of golden linseed oil with a brush standing in
         it, and blue flax flowers, which linseed comes from */
      c.fillStyle = 'rgba(200,220,235,0.6)'; rr(c, 56, 170, 56, 66, 8); c.fill();
      c.fillStyle = 'rgba(214,168,70,0.75)'; rr(c, 59, 200, 50, 33, 6); c.fill();
      c.fillStyle = 'rgba(255,255,255,0.45)'; c.fillRect(62, 176, 5, 54);
      nib(c, 'rgba(160,180,195,0.9)', 2); c.beginPath(); c.moveTo(56, 172); c.lineTo(112, 172); c.stroke();
      brush(c, 88, 216, -1.2, 2.4, 'rgba(214,168,70,1)');
      flax(c, 160, 148, 14); flax(c, 182, 174, 11);
      nib(c, '#5a8a3a', 2.4); sline(c, 160, 160, 164, 236); sline(c, 182, 184, 176, 236);
      tube(c, 150, 254, 1.0, '#3a6ad0');
      box(c, 'linseed oil', 110, 88, 130);
      tag(c, 'linseed oil', 110, 282);
    } else if (id === 'twoweeks') {
      backdrop(c, 18, 54, 184, 248, ROOM0, ROOM1);
      c.fillStyle = '#b89a72'; c.fillRect(18, 262, 184, 40);
      easel(c, 50, 132, 120, 86);
      strokes(c, 50, 132, 120, 86, 8);
      box(c, 'two weeks', 110, 88, 120);
      tag(c, 'two weeks to dry', 110, 282);
    } else if (id === 'afghan600') {
      backdrop(c, 18, 54, 184, 248, '#8ec0e6', '#d8ecf8');
      c.fillStyle = '#b89a7a'; c.beginPath(); c.moveTo(18, 220); c.lineTo(60, 150); c.lineTo(96, 196); c.lineTo(136, 128); c.lineTo(202, 210); c.lineTo(202, 302); c.lineTo(18, 302); c.closePath(); c.fill();
      c.fillStyle = '#f6f6f2'; c.beginPath(); c.moveTo(124, 146); c.lineTo(136, 128); c.lineTo(150, 146); c.quadraticCurveTo(137, 140, 124, 146); c.closePath(); c.fill();
      c.fillStyle = '#9a7c5c'; c.fillRect(18, 236, 184, 66);
      box(c, 'Afghanistan', 110, 86, 140); box(c, 'the 600s AD', 110, 118, 140);
      tag(c, 'Afghanistan, 600s', 110, 282);
    } else if (id === 'seethrough') {
      backdrop(c, 18, 54, 184, 248, '#ffffff', PAPER);
      wash(c, 84, 128, 42, 38, BLUEW, 2); wash(c, 136, 128, 42, 38, YELW, 5);
      wash(c, 110, 182, 44, 36, REDW, 9);
      box(c, 'see-through', 110, 252, 140);
      tag(c, 'colours show through', 110, 282);
    } else if (id === 'specialpaper') {
      backdrop(c, 18, 54, 184, 248, ROOM0, ROOM1);
      c.fillStyle = WOOD; c.fillRect(34, 104, 152, 150);
      c.fillStyle = PAPER; c.fillRect(42, 112, 136, 134);
      c.save(); c.beginPath(); c.rect(42, 112, 136, 134); c.clip();
      wash(c, 110, 140, 90, 34, '#7ab4e4', 3);
      wash(c, 110, 226, 96, 34, '#6aaa5a', 6);
      c.restore();
      c.fillStyle = PAPER; circ(c, 146, 138, 12);
      box(c, 'paper', 110, 80, 90);
      tag(c, 'special paper', 110, 282);
    } else if (id === 'turner') {
      backdrop(c, 18, 54, 184, 248, '#ffffff', PAPER);
      /* a sunset over the sea, in soft washes: a warm sky, the sun a glow,
         and the sea below in grey-blue */
      c.save(); c.beginPath(); c.rect(30, 112, 160, 132); c.clip();
      backdrop(c, 30, 112, 160, 84, '#fbeec4', '#f6c886');
      backdrop(c, 30, 196, 160, 48, '#b4c4d2', '#8ea8c0');
      var sun = c.createRadialGradient(124, 176, 2, 124, 176, 64);
      sun.addColorStop(0, 'rgba(255,252,232,1)'); sun.addColorStop(0.3, 'rgba(252,226,150,0.85)'); sun.addColorStop(1, 'rgba(250,210,140,0)');
      c.fillStyle = sun; c.fillRect(30, 112, 160, 132);
      c.fillStyle = 'rgba(240,170,100,0.35)'; blob(c, 70, 140, 60, 9, 11, 0.1); c.fill(); blob(c, 150, 128, 46, 7, 13, 0.1); c.fill();
      c.fillStyle = 'rgba(255,240,200,0.5)'; blob(c, 124, 204, 34, 4, 17, 0.1); c.fill(); blob(c, 118, 218, 22, 3, 19, 0.1); c.fill();
      c.restore();
      box(c, 'J. M. W. Turner', 110, 82, 170);
      tag(c, 'J. M. W. Turner', 110, 282);
    } else if (id === 'fastdry') {
      backdrop(c, 18, 54, 184, 248, ROOM0, ROOM1);
      c.fillStyle = '#d8cfba'; c.fillRect(40, 118, 140, 116);
      c.fillStyle = CANVAS; c.fillRect(42, 120, 136, 112);
      nib(c, '#e04a8a', 14); c.beginPath(); c.moveTo(60, 200); c.quadraticCurveTo(100, 130, 160, 170); c.stroke();
      nib(c, '#3ab0a0', 12); c.beginPath(); c.moveTo(64, 150); c.quadraticCurveTo(110, 220, 162, 214); c.stroke();
      box(c, 'quick to dry', 110, 82, 140);
      tag(c, 'quick to dry', 110, 282);
    } else if (id === 'waterproof') {
      backdrop(c, 18, 54, 184, 248, '#9ab0c4', '#c8d6e2');
      c.fillStyle = '#d8cfba'; c.fillRect(40, 130, 140, 110);
      c.fillStyle = CANVAS; c.fillRect(42, 132, 136, 106);
      nib(c, '#e8a03a', 14); c.beginPath(); c.moveTo(60, 196); c.bezierCurveTo(90, 150, 120, 236, 160, 176); c.stroke();
      [[64, 96], [104, 110], [148, 92], [80, 168], [132, 176], [170, 140], [58, 252], [118, 262], [160, 250]].forEach(function (d, k) { drop(c, d[0], d[1], 4 + jit(k) * 1.5); });
      box(c, 'water-resistant', 110, 82, 170);
      tag(c, 'water-resistant', 110, 282);
    } else if (id === 'forties') {
      backdrop(c, 18, 54, 184, 248, ROOM0, ROOM1);
      c.fillStyle = '#b89a72'; c.fillRect(18, 220, 184, 82);
      tube(c, 112, 150, 1.6, '#e04a8a'); tube(c, 100, 192, 1.6, '#3ab0a0'); tube(c, 118, 234, 1.6, '#f2c64a');
      box(c, 'the 1940s', 110, 88, 120);
      tag(c, 'first in the 1940s', 110, 282);
    }
    c.restore();
  }
  /* ---------- the board on the right: four windows, one for each ---------- */
  var BG = '#3e4e5a';
  var IX = { fre: 238, oil: 284, wat: 330, acr: 376 }, IY = 86;
  var WX = { fre: 222, oil: 310, wat: 222, acr: 310 }, WY = { fre: 140, oil: 140, wat: 206, acr: 206 }, WW = 84, WH = 62;
  /* each window's go lasts 4 seconds; how far through it is, from 0 to 1 */
  function beat(t) { return (((+t || 0) % 4) + 4) % 4 / 4; }
  /* the brush painting onto the wet plaster: how much of the little
     picture is painted, 0 to 1; once it is, the plaster dries */
  function brushing(f) { var u = clamp(+f || 0, 0, 1); return clamp((u - 0.1) / 0.45, 0, 1); }
  /* the strokes of oil paint going onto the canvas: how many of its eight */
  function dabbing(f) { var u = clamp(+f || 0, 0, 1); return Math.min(8, Math.floor(8 * clamp((u - 0.1) / 0.6, 0, 1) + 1e-9)); }
  /* the two washes of watercolour spreading: how far, 0 to 1 */
  function spreading(f) { var u = clamp(+f || 0, 0, 1); return ease(clamp((u - 0.1) / 0.5, 0, 1)); }
  /* the acrylic drying and then the rain: how far the rain has come, 0 to
     1 (it starts once the paint is dry) */
  function shedding(f) { var u = clamp(+f || 0, 0, 1); return clamp((u - 0.35) / 0.55, 0, 1); }
  function windowArt(c, k, x, y, t, lit) {
    c.save(); c.beginPath(); c.rect(x, y, WW, WH); c.clip();
    var f = lit ? beat(t) : 0.99, i;
    c.lineCap = 'round'; c.lineJoin = 'round';
    if (k === 'fre') {
      wall(c, x, y, WW, WH);
      var b = brushing(f), dry = clamp((f - 0.62) / 0.28, 0, 1);
      var ga = c.globalAlpha;
      c.fillStyle = WET; c.globalAlpha = ga * (1 - dry); c.fillRect(x + 14, y + 10, 56, 42); c.globalAlpha = ga;
      frescoPic(c, x + 14, y + 10, 56, 42, b);
      if (b > 0 && b < 1) brush(c, x + 14 + 56 * clamp(b * 1.25, 0, 1), y + 10 + 21 + Math.sin(b * 18) * 12, -0.7, 0.8, b < 0.5 ? 'rgba(110,170,220,1)' : 'rgba(100,160,80,1)');
    } else if (k === 'oil') {
      backdrop(c, x, y, WW, WH, ROOM0, ROOM1);
      easel(c, x + 12, y + 8, 60, 38);
      var n = dabbing(f);
      strokes(c, x + 12, y + 8, 60, 38, n);
    } else if (k === 'wat') {
      backdrop(c, x, y, WW, WH, '#ffffff', PAPER);
      var s = spreading(f);
      if (s > 0) { wash(c, x + 32, y + 31, 22 * s, 20 * s, BLUEW, 2); wash(c, x + 52, y + 31, 22 * s, 20 * s, YELW, 5); }
    } else {
      backdrop(c, x, y, WW, WH, '#9ab0c4', '#c8d6e2');
      c.fillStyle = '#d8cfba'; c.fillRect(x + 14, y + 12, 56, 42);
      c.fillStyle = CANVAS; c.fillRect(x + 15, y + 13, 54, 40);
      var wetness = lit ? 1 - clamp((f - 0.08) / 0.27, 0, 1) : 0;
      nib(c, '#e8a03a', 7); c.beginPath(); c.moveTo(x + 22, y + 36); c.bezierCurveTo(x + 34, y + 18, x + 48, y + 50, x + 62, y + 30); c.stroke();
      if (wetness > 0) { nib(c, 'rgba(255,255,255,' + (0.6 * wetness) + ')', 2); c.beginPath(); c.moveTo(x + 26, y + 30); c.quadraticCurveTo(x + 31, y + 24, x + 36, y + 26); c.moveTo(x + 50, y + 34); c.quadraticCurveTo(x + 55, y + 28, x + 59, y + 28); c.stroke(); }
      var r = shedding(f);
      if (lit && r > 0) for (i = 0; i < 6; i++) { var q = (r * 1.6 + jit(i) * 0.6) % 1; drop(c, x + 10 + i * 13, y - 6 + q * (WH + 12), 2.4); }
    }
    c.restore();
  }
  var SAY = { fre: 'it dries into the wall', oil: 'thick, with a shine', wat: 'it is see-through', acr: 'water runs off it' };
  function board(c, C, e, t) {
    GG.dr.signs(c, SET, 'screen-paintkinds', BG, 0.6, function (e2) {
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
    if (k === 'fre') { wall(c, x - 15, y - 15, 30, 30); frescoPic(c, x - 10, y - 8, 20, 16, 1); }
    else if (k === 'oil') { backdrop(c, x - 15, y - 15, 30, 30, ROOM0, ROOM1); c.fillStyle = CANVAS; c.fillRect(x - 11, y - 9, 22, 16); strokes(c, x - 11, y - 9, 22, 16, 8); }
    else if (k === 'wat') { backdrop(c, x - 15, y - 15, 30, 30, '#ffffff', PAPER); wash(c, x - 4, y, 8, 8, BLUEW, 2); wash(c, x + 4, y, 8, 8, YELW, 5); }
    else { backdrop(c, x - 15, y - 15, 30, 30, '#9ab0c4', '#c8d6e2'); c.fillStyle = CANVAS; c.fillRect(x - 10, y - 6, 20, 15); nib(c, '#e8a03a', 3); c.beginPath(); c.moveTo(x - 7, y + 3); c.bezierCurveTo(x - 3, y - 3, x + 2, y + 7, x + 7, y + 1); c.stroke(); drop(c, x - 5, y - 9, 1.8); drop(c, x + 6, y - 10, 1.8); }
    c.restore();
  }
  function icon(c, id, x, y) {
    rect(c, BG, x - 16, y - 16, 32, 32);
    sign(c, id, x, y);
  }
  var effect = GG.dr.keyFx('Which paint is it?', KINDS, icon, [430, 156, 456, 528, 110, [140, 48, 44, 15, 'short', 1]]);

  /* ------------------------------------------------------------------ */
  var SET = GG.PaintKinds = GG.dr.kit('paintkinds', CARDS, KINDS, QS, RUN, HOLD, PER_DAY), order = SET.order, cardOf = SET.cardOf, kindOf = SET.kindOf;
  SET.beat = beat; SET.brushing = brushing; SET.dabbing = dabbing; SET.spreading = spreading; SET.shedding = shedding;
  GG.pickTable(SET, {
    key: 'paintkinds', pre: 'ye', per: PER_DAY, order: order, qs: QS, facts: GG.PAINTKINDS_FACTS, next: 'nextCard',
    intro: 'Fresco, oil paint, watercolour and acrylic are four ways of painting, each with its own kind of paint.',
    q: 'Which paint is it?',
    run: 'Off to find out\u2026', more: 'And a question about paints:',
    at: 'the paints board'
  });
  GG.tableBase(SET, { label: ['PAINTS', 'paints board'], prompt: ['Tap to look at the paints board', 'Tap to look at today\u2019s paints cards'], spot: [376, -1180, 300, 14, true, 2], key: 'paintkinds', pre: 'ye', hint: 'Near here there is a paints board. Is each card about fresco, oil paint, watercolour or acrylic?', wait: WAIT, qs: QS, cw: CW, ch: CH,
    /* a little board on a stand, with a canvas and dabs of paint on it. Painted once */
    sprite: [50, 54, function (c) {
      GG.dr.stand(c);
      c.fillStyle = BG; c.fillRect(-18, -50, 36, 34);
      c.fillStyle = CANVAS; c.fillRect(-13, -46, 26, 26);
      c.fillStyle = '#e8b84a'; rr(c, -10, -43, 10, 5, 2.5); c.fill();
      c.fillStyle = '#5a9a4a'; rr(c, 0, -36, 10, 5, 2.5); c.fill();
      c.fillStyle = '#3a6ad0'; rr(c, -9, -28, 12, 5, 2.5); c.fill();
    }], draw: ['ye-stage', GG.dr.scene(SET, 'screen-paintkinds', BG, '#f6f4ea', '#faf8f0', '#f6f4ea', paintThing, board, label, SAY), effect, cardOf, order, kindOf, RUN, HOLD, 508, true] });
})(window.GG = window.GG || {});
