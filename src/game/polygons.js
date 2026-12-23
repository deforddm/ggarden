/* Guin's Garden - v1.233: Pentagon, hexagon or octagon?

   A shapes-by-sides board: on the left, something with straight sides,
   like home plate, one cell of a honeycomb or a stop sign; on the right,
   a dark board with three little outlines along the top: five, six and
   eight sides. Each day three cards come up, one at a time, out of twelve,
   and she says which polygon it is. Then the board draws it and counts its
   sides one by one, lighting each in gold.
   Every fact was checked (December 2026):
   - OpenStax, Contemporary Mathematics, 10.4 Polygons, Perimeter, and
     Circumference: a polygon is a closed, two-dimensional shape classified
     by its number of straight sides; a triangle has 3 sides, a
     quadrilateral 4, a pentagon 5, a hexagon 6, a heptagon 7 and an
     octagon 8; a polygon whose sides are all the same length and whose
     angles are all equal is regular; the angles inside add up to
     (n - 2) x 180 degrees: 540 for a pentagon, 1,080 for an octagon (and so
     720 for a hexagon).
   - trafficsign.us, Sign shapes (from the US Manual on Uniform Traffic
     Control Devices): the octagon is used exclusively for stop signs; the
     pentagon for school advance warning signs and county route markers.
   - OpenStax, Contemporary Mathematics, 10.5 Tessellations (as at the moves
     board): three regular hexagons meet at a point, 120 degrees each.
   - The other things are everyday shapes: home plate (a five-sided slab),
     a drawing of a house, the black patches of a classic football, a
     honeycomb cell, a pencil, a nut, an umbrella with eight ribs, floor
     tiles of octagons and squares, and a bandstand.
   Sparkles: 1 for each day's three, 1 more when all three were right, and
   1 for each of eight questions answered (one a day, after the three).
   Saved: Save.data.polygons = { days, right (days with all three right),
   best, day, got (that day's answers: card id -> kind id), gotDay, q,
   qDay, qId, hinted }. */
(function (GG) {
  'use strict';
  var label = GG.dr.pillFn('rgba(30,26,38,0.8)');
  var rect = GG.dr.rect, nib = GG.dr.nib, sline = GG.dr.sline;
  var clamp = GG.dr.clamp, ease = GG.dr.ease, circ = GG.dr.circ;
  var WAIT = 4845;
  var CW = 600, CH = 400;
  var PER_DAY = 3;
  var KINDS = [
    { id: 'pent', n: 5, name: 'Pentagon', short: 'Pentagon', secret: 'Five sides' },
    { id: 'hex', n: 6, name: 'Hexagon', short: 'Hexagon', secret: 'Six sides' },
    { id: 'oct', n: 8, name: 'Octagon', short: 'Octagon', secret: 'Eight sides' }
  ];
  var CARDS = [
    { id: 'plate', k: 'pent', name: 'Home plate', ask: 'Home plate on a baseball field, where the batter stands.',
      says: 'Pentagon! Home plate has five straight sides.' },
    { id: 'school', k: 'pent', name: 'A school sign', ask: 'A yellow road sign that warns of a school ahead.',
      says: 'Pentagon! In the United States, a sign that warns of a school ahead has five sides.' },
    { id: 'house', k: 'pent', name: 'A house drawing', ask: 'A drawing of a house: a square with a pointed roof on top.',
      says: 'Pentagon! Count round the outline: two walls, the floor and the two sides of the roof make five.' },
    { id: 'ball', k: 'pent', name: 'A football patch', ask: 'One black patch on a classic black and white football.',
      says: 'Pentagon! Each black patch has five sides, and the white patches round it have six.' },
    { id: 'comb', k: 'hex', name: 'A honeycomb', ask: 'One cell of the wax honeycomb that bees build.',
      says: 'Hexagon! Each cell has six sides, and the cells fit together with no gaps.' },
    { id: 'pencil', k: 'hex', name: 'A pencil end', ask: 'The end of a new pencil, before it is sharpened.',
      says: 'Hexagon! Many pencils have six flat sides.' },
    { id: 'nut', k: 'hex', name: 'A nut', ask: 'A metal nut, the kind that screws onto a bolt.',
      says: 'Hexagon! A nut has six flat sides for a spanner to grip.' },
    { id: 'paving', k: 'hex', name: 'Paving stones', ask: 'Paving stones that fit together, three meeting at every corner.',
      says: 'Hexagon! Three corners of 120\u00b0 meet at each point, and that makes 360\u00b0.' },
    { id: 'stop', k: 'oct', name: 'A stop sign', ask: 'A red stop sign at a crossroads.',
      says: 'Octagon! In the United States, the eight-sided shape is kept for the stop sign alone.' },
    { id: 'brolly', k: 'oct', name: 'An umbrella', ask: 'An open umbrella, seen from above.',
      says: 'Octagon! Many umbrellas have eight ribs, so from above their outline has eight sides.' },
    { id: 'tiles', k: 'oct', name: 'Floor tiles', ask: 'Floor tiles, with small squares filling the gaps between the big ones.',
      says: 'Octagon! Eight-sided tiles leave square gaps, and little square tiles fill them.' },
    { id: 'stand', k: 'oct', name: 'A bandstand', ask: 'A bandstand in a park, seen from above.',
      says: 'Octagon! This bandstand has eight sides, with a post at each corner.' }
  ];
  var RUN = 3.6, HOLD = 2.4;
  var QS = [
    { id: 'hex', q: 'How many sides does a hexagon have?',
      opts: ['6', '5', '8'], right: 0,
      why: 'A hexagon has 6 sides. A pentagon has 5, and an octagon has 8.' },
    { id: 'oct', q: 'What is a polygon with 8 sides called?',
      opts: ['An octagon', 'A hexagon', 'A pentagon'], right: 0,
      why: 'An octagon has 8 sides.' },
    { id: 'pent', q: 'What is a polygon with 5 sides called?',
      opts: ['A pentagon', 'A hexagon', 'A heptagon'], right: 0,
      why: 'A pentagon has 5 sides. A heptagon has 7.' },
    { id: 'regular', q: 'When is a polygon regular?',
      opts: ['Its sides and angles are all equal', 'It has more than five sides', 'It is coloured in'], right: 0,
      why: 'A regular polygon has all its sides the same length and all its angles equal.' },
    { id: 'sum', q: 'What do the angles inside a pentagon add up to?',
      opts: ['540\u00b0', '360\u00b0', '180\u00b0'], right: 0,
      why: 'Take 2 from its 5 sides and multiply by 180\u00b0: 3 times 180\u00b0 is 540\u00b0.' },
    { id: 'hept', q: 'How many sides does a heptagon have?',
      opts: ['7', '6', '9'], right: 0,
      why: 'A heptagon has 7 sides.' },
    { id: 'stop', q: 'In the United States, which road sign is an octagon?',
      opts: ['The stop sign', 'The yield sign', 'The school sign'], right: 0,
      why: 'The octagon is kept for the stop sign alone. A yield sign is a triangle, and a school sign a pentagon.' },
    { id: 'what', q: 'What is a polygon?',
      opts: ['A flat shape with straight sides', 'A round ball', 'A curved line'], right: 0,
      why: 'A polygon is a flat, closed shape with straight sides.' }
  ];
  GG.POLYGON_FACTS = [
    'A polygon is a flat, closed shape with straight sides. It is named by how many sides it has.',
    'A triangle has 3 sides and a quadrilateral has 4.',
    'A pentagon has 5 sides, a hexagon 6, a heptagon 7 and an octagon 8.',
    'A polygon is regular when all its sides are the same length and all its angles are equal.',
    'To find what the angles inside a polygon add up to, take 2 from the number of sides and multiply by 180\u00b0.',
    'The angles inside a pentagon add up to 540\u00b0, inside a hexagon to 720\u00b0, and inside an octagon to 1,080\u00b0.',
    'In the United States, the octagon is kept for the stop sign alone.',
    'In the United States, five-sided road signs warn of a school ahead, or mark a county road.'
  ];

  /* ---------- the things on the left, painted once ---------- */
  var TAU = Math.PI * 2, GOLD = '#ffd84a';
  /* the path of a regular polygon: n sides round (x, y), r to each corner, turned by a */
  function ngon(c, x, y, r, n, a) {
    c.beginPath();
    for (var i = 0; i < n; i++) { var b = a + i * TAU / n; if (i) c.lineTo(x + Math.cos(b) * r, y + Math.sin(b) * r); else c.moveTo(x + Math.cos(b) * r, y + Math.sin(b) * r); }
    c.closePath();
  }
  function fillN(c, col, x, y, r, n, a) { c.fillStyle = col; ngon(c, x, y, r, n, a); c.fill(); }
  function lineN(c, col, w, x, y, r, n, a) { nib(c, col, w); ngon(c, x, y, r, n, a); c.stroke(); }
  var UP = -Math.PI / 2;
  /* an octagon sits on a flat side, like a stop sign; the others on a point at the top */
  function rot(n) { return n === 8 ? UP - Math.PI / 8 : UP; }
  function paintThing(c, id) {
    c.lineCap = 'round'; c.lineJoin = 'round';
    var x = 110, y = 178, i, j;
    if (id === 'plate') {
      rect(c, '#b8865a', 18, 54, 184, 248);
      nib(c, '#ffffff', 4); c.strokeRect(30, 110, 40, 120); c.strokeRect(150, 110, 40, 120);
      c.fillStyle = '#f8f6f0'; c.beginPath(); c.moveTo(x - 30, 150); c.lineTo(x + 30, 150); c.lineTo(x + 30, 182); c.lineTo(x, 212); c.lineTo(x - 30, 182); c.closePath(); c.fill();
      nib(c, '#9a9488', 2); c.stroke();
    } else if (id === 'school') {
      rect(c, '#cfe6f6', 18, 54, 184, 248); rect(c, '#8ab86a', 18, 262, 184, 40);
      rect(c, '#8a8e96', x - 4, 200, 8, 80);
      c.fillStyle = '#f2d020'; c.beginPath(); c.moveTo(x, 80); c.lineTo(x + 60, 130); c.lineTo(x + 60, 210); c.lineTo(x - 60, 210); c.lineTo(x - 60, 130); c.closePath(); c.fill();
      nib(c, '#2a2a2a', 3); c.stroke();
      c.fillStyle = '#2a2a2a';
      [[x - 18, 1], [x + 18, 0.85]].forEach(function (p) {
        var s = p[1]; circ(c, p[0], 140 + (1 - s) * 30, 8 * s);
        nib(c, '#2a2a2a', 6 * s); sline(c, p[0], 150 + (1 - s) * 30, p[0], 178); sline(c, p[0], 178, p[0] - 10 * s, 198); sline(c, p[0], 178, p[0] + 10 * s, 198); sline(c, p[0] - 12 * s, 160, p[0] + 12 * s, 164);
      });
    } else if (id === 'house') {
      rect(c, '#fffdf4', 18, 54, 184, 248);
      nib(c, 'rgba(120,140,200,0.25)', 1); for (i = 0; i < 9; i++) sline(c, 18, 80 + i * 26, 202, 80 + i * 26);
      c.fillStyle = 'rgba(240,160,120,0.35)'; c.beginPath(); c.moveTo(48, 250); c.lineTo(48, 160); c.lineTo(x, 100); c.lineTo(172, 160); c.lineTo(172, 250); c.closePath(); c.fill();
      nib(c, '#d0503a', 5); c.stroke();
      rect(c, '#6a8ad0', 98, 200, 26, 50); rect(c, '#a8d0f0', 136, 176, 22, 22); rect(c, '#a8d0f0', 62, 176, 22, 22);
    } else if (id === 'ball') {
      rect(c, '#8ac06a', 18, 54, 184, 248);
      c.fillStyle = 'rgba(0,0,0,0.15)'; c.beginPath(); c.ellipse(x, 264, 70, 10, 0, 0, TAU); c.fill();
      c.fillStyle = '#ffffff'; circ(c, x, y, 82);
      c.save(); c.beginPath(); c.arc(x, y, 82, 0, TAU); c.clip();
      fillN(c, '#2a2a2e', x, y, 30, 5, UP);
      nib(c, '#8a8a90', 2.5);
      for (i = 0; i < 5; i++) { var a = UP + i * TAU / 5; sline(c, x + Math.cos(a) * 30, y + Math.sin(a) * 30, x + Math.cos(a) * 58, y + Math.sin(a) * 58); fillN(c, '#2a2a2e', x + Math.cos(a + Math.PI / 5) * 80, y + Math.sin(a + Math.PI / 5) * 80, 20, 5, a + Math.PI / 5); }
      c.restore();
      nib(c, '#6a6a70', 3); c.beginPath(); c.arc(x, y, 82, 0, TAU); c.stroke();
    } else if (id === 'comb') {
      rect(c, '#f6e2a8', 18, 54, 184, 248);
      for (j = -1; j < 10; j++) for (i = -1; i < 7; i++) {
        var hx = 30 + i * 33 + (j % 2 ? 16.5 : 0), hy = 64 + j * 29;
        fillN(c, '#e8b440', hx, hy, 18, 6, Math.PI / 6); lineN(c, '#c08820', 3, hx, hy, 18, 6, Math.PI / 6);
      }
      lineN(c, '#6a3a10', 5, 30 + 3 * 33, 64 + 4 * 29, 18, 6, Math.PI / 6);
    } else if (id === 'pencil') {
      rect(c, '#e8eef4', 18, 54, 184, 248);
      fillN(c, '#f2c230', x, y, 64, 6, 0); lineN(c, '#c89a10', 3, x, y, 64, 6, 0);
      c.fillStyle = '#e8c89a'; circ(c, x, y, 34);
      c.fillStyle = '#3a3a3a'; circ(c, x, y, 10);
    } else if (id === 'nut') {
      rect(c, '#e4e6ea', 18, 54, 184, 248);
      c.fillStyle = 'rgba(0,0,0,0.12)'; ngon(c, x + 5, y + 7, 70, 6, Math.PI / 6); c.fill();
      fillN(c, '#a8aeb8', x, y, 70, 6, Math.PI / 6); lineN(c, '#6a707a', 3, x, y, 70, 6, Math.PI / 6);
      c.fillStyle = '#e4e6ea'; circ(c, x, y, 30);
      nib(c, '#6a707a', 3); c.beginPath(); c.arc(x, y, 30, 0, TAU); c.stroke(); c.beginPath(); c.arc(x, y, 24, 0, TAU); c.stroke();
    } else if (id === 'paving') {
      rect(c, '#8a8e86', 18, 54, 184, 248);
      for (j = -1; j < 9; j++) for (i = -1; i < 6; i++) {
        var px = 22 + i * 46 + (j % 2 ? 0 : 23), py = 54 + j * 40;
        fillN(c, (i * 7 + j * 3) % 4 ? '#c8c2b4' : '#b8b0a0', px, py, 25, 6, UP); lineN(c, '#6a6e66', 2.5, px, py, 25, 6, UP);
      }
      lineN(c, GOLD, 4, 22 + 2 * 46 + 23, 54 + 4 * 40, 25, 6, UP);
    } else if (id === 'stop') {
      rect(c, '#cfe6f6', 18, 54, 184, 248); rect(c, '#8ab86a', 18, 262, 184, 40);
      rect(c, '#8a8e96', x - 4, 200, 8, 80);
      fillN(c, '#ffffff', x, 150, 72, 8, Math.PI / 8); fillN(c, '#c8202a', x, 150, 66, 8, Math.PI / 8);
      c.font = '800 30px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = '#ffffff'; c.fillText('STOP', x, 152);
    } else if (id === 'brolly') {
      rect(c, '#9ac0d8', 18, 54, 184, 248);
      for (i = 0; i < 8; i++) {
        var a0 = Math.PI / 8 + i * TAU / 8, a1 = a0 + TAU / 8;
        c.fillStyle = i % 2 ? '#e04a5a' : '#f6f0e8'; c.beginPath(); c.moveTo(x, y); c.lineTo(x + Math.cos(a0) * 84, y + Math.sin(a0) * 84); c.lineTo(x + Math.cos(a1) * 84, y + Math.sin(a1) * 84); c.closePath(); c.fill();
      }
      lineN(c, '#7a2a30', 3, x, y, 84, 8, Math.PI / 8);
      c.fillStyle = '#3a3a3a'; circ(c, x, y, 7);
    } else if (id === 'tiles') {
      rect(c, '#4a5a6a', 18, 54, 184, 248);
      var s = 58, r8 = s / 2 / Math.cos(Math.PI / 8);
      for (j = 0; j < 5; j++) for (i = 0; i < 4; i++) {
        var tx = 24 + i * s, ty = 66 + j * s;
        fillN(c, '#e8dcc0', tx, ty, r8 - 1.5, 8, Math.PI / 8);
      }
      lineN(c, GOLD, 4, 24 + 2 * s, 66 + 2 * s, r8 - 1.5, 8, Math.PI / 8);
    } else {
      rect(c, '#7ab85a', 18, 54, 184, 248);
      nib(c, '#c8b088', 14); sline(c, x, y + 70, x, 300);
      fillN(c, '#2e6a4a', x, y, 78, 8, Math.PI / 8);
      nib(c, '#24543a', 2); for (i = 0; i < 8; i++) { var a2 = Math.PI / 8 + i * TAU / 8; sline(c, x, y, x + Math.cos(a2) * 78, y + Math.sin(a2) * 78); }
      c.fillStyle = '#f0e8d8'; for (i = 0; i < 8; i++) { var a3 = Math.PI / 8 + i * TAU / 8; circ(c, x + Math.cos(a3) * 78, y + Math.sin(a3) * 78, 5); }
      c.fillStyle = '#d8b040'; circ(c, x, y, 8);
    }
  }

  /* ---------- the board on the right ---------- */
  var BX0 = 214, BX1 = 402, BY0 = 56, BY1 = 300, MX = 308, MY = 200, BG = '#1e1a26';
  var IX = { pent: 252, hex: 308, oct: 364 }, IY = 86;
  function board(c, C, e) {
    GG.dr.still(c, 'screen-polygons', 'board', 'signs', PG._dpr || 1, BX0, BY0, BX1 - BX0, BY1 - BY0, function (e2) {
      rect(e2, BG, BX0, BY0, BX1 - BX0, BY1 - BY0);
      e2.fillStyle = 'rgba(255,255,255,0.07)'; e2.fillRect(BX0 + 10, IY - 24, BX1 - BX0 - 20, 48);
      e2.globalAlpha = 0.6; KINDS.forEach(function (K) { lineN(e2, '#dcd6e8', 2.5, IX[K.id], IY, 13, K.n, rot(K.n)); });
    });
    if (e <= 0) return;
    var K = kindOf(C.k), n = K.n, r = 62, g = clamp((e - 0.15) / 0.6, 0, 1), d = clamp((e - 0.5) / 0.3, 0, 1);
    c.globalAlpha = clamp(e * 3, 0, 1); nib(c, GOLD, 3); c.beginPath(); c.arc(IX[C.k], IY, 21, 0, TAU); c.stroke();
    c.globalAlpha = clamp(e * 2.5, 0, 1);
    fillN(c, 'rgba(200,180,240,0.16)', MX, MY, r, n, rot(n)); lineN(c, '#8a84a0', 3, MX, MY, r, n, rot(n));
    /* the sides lit one by one, each with its number just inside it */
    var lit = Math.floor(ease(g) * n + 0.0001);
    c.font = '800 15px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
    for (var i = 0; i < lit; i++) {
      var a0 = rot(n) + i * TAU / n, a1 = a0 + TAU / n, am = (a0 + a1) / 2, rm = r * Math.cos(Math.PI / n) - 15;
      nib(c, GOLD, 5); sline(c, MX + Math.cos(a0) * r, MY + Math.sin(a0) * r, MX + Math.cos(a1) * r, MY + Math.sin(a1) * r);
      c.fillStyle = GOLD; c.fillText(String(i + 1), MX + Math.cos(am) * rm, MY + Math.sin(am) * rm);
    }
    c.globalAlpha = d;
    c.font = '800 15px Nunito, sans-serif'; c.fillStyle = GOLD;
    c.fillText(n + ' sides, ' + n + ' corners', MX, 284);
    c.fillStyle = '#d6d0e4'; c.fillText(K.name.toLowerCase(), MX, 122);
    c.globalAlpha = 1;
  }
  var SAY = { pent: 'five sides', hex: 'six sides', oct: 'eight sides' };

  /* the key at the side: the three outlines */
  function icon(c, id, x, y) {
    rect(c, BG, x - 16, y - 16, 32, 32);
    lineN(c, '#dcd6e8', 2.5, x, y, 11, kindOf(id).n, rot(kindOf(id).n));
  }
  var effect = GG.dr.keyFx('How many sides', KINDS, icon);

  /* ------------------------------------------------------------------ */
  var PG = GG.Polygons = GG.dr.kit('polygons', CARDS, KINDS, QS, RUN, HOLD, PER_DAY), order = PG.order, cardOf = PG.cardOf, kindOf = PG.kindOf;
  GG.pickTable(PG, {
    key: 'polygons', pre: 'gn', per: PER_DAY, order: order, qs: QS, facts: GG.POLYGON_FACTS, next: 'nextCard',
    intro: 'A polygon is a flat shape with straight sides, and it is named by how many it has. A pentagon has five sides, a hexagon six and an octagon eight.',
    q: 'Is it a pentagon, a hexagon or an octagon?',
    run: 'Watch its sides counted\u2026', more: 'And a question about polygons:',
    at: 'the polygon board'
  });
  GG.tableBase(PG, { label: ['SIDES', 'polygon board'], prompt: ['Tap to count the sides of shapes', 'Tap to look at today\u2019s polygon cards'], spot: [160, -1180, 300, 7, true, 2], key: 'polygons', pre: 'gn', hint: 'Near here there is a polygon board. Is each one a pentagon, a hexagon or an octagon?', wait: WAIT, qs: QS, cw: CW, ch: CH,
    /* a board with a gold hexagon, on a stand. Painted once */
    sprite: [50, 54, function (c) {
      GG.dr.stand(c);
      c.fillStyle = BG; c.fillRect(-18, -46, 36, 30);
      lineN(c, GOLD, 2, 0, -31, 10, 6, UP);
    }], draw: ['gn-stage', GG.dr.scene(PG, 'screen-polygons', BG, '#e6e2ee', '#f4f2f8', '#e4e0ee', paintThing, board, label, SAY), effect, cardOf, order, kindOf, RUN, HOLD, 508, true] });
})(window.GG = window.GG || {});
