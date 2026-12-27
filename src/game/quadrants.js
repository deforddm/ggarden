/* Guin's Garden - v1.297: Quadrant I, II, III or IV?

   A coordinate board: on the left of the card, a picture of a place on a
   grid, like a kite in the sky, a little boat on a sea chart, a cave on a
   treasure map or a crab on the beach, with the grid's two axes crossing
   in the middle; on the right, a dark board with a coordinate grid from
   -7 to 7 each way, its four quadrants numbered I to IV. Each day three
   cards come up, one at a time, out of twelve, each giving a point as an
   ordered pair like (2, 5), or as steps from the middle, and she says which
   quadrant it is in: quadrant I (top right, both numbers above zero), II
   (top left), III (bottom left, both numbers below zero) or IV (bottom
   right). Then the point is plotted in gold on the board: from the origin
   along the x-axis, then up or down, and its quadrant lights up.
   It goes with the positive and negative number board (v1.238), whose
   number line runs one way only, the map board (v1.260), and the place
   value and pattern boards; none of them puts two number lines together.
   Every fact was checked (December 2026):
   - OpenStax, Prealgebra 2e, 11.1 "Use the Rectangular Coordinate System":
     the horizontal number line is the x-axis and the vertical one the
     y-axis; together they make the rectangular coordinate system; the
     point where they cross is the origin, (0, 0); a point is given by an
     ordered pair (x, y), the first number its x-coordinate and the second
     its y-coordinate, and the order matters; to plot a point, start at the
     origin, move along the x-axis by x, then up or down by y; the axes
     divide the plane into four quadrants, identified by Roman numerals,
     beginning at the upper right and going counterclockwise (anticlockwise,
     as it is said in Britain); their signs are I (+, +), II (-, +),
     III (-, -) and IV (+, -); points with a y-coordinate of 0 are on the
     x-axis, and points with an x-coordinate of 0 are on the y-axis.
   Sparkles: 1 for each day's three, 1 more when all three were right, and
   1 for each of eight questions answered (one a day, after the three).
   Saved: Save.data.quadrants = { days, right (days with all three right),
   best, day, got (that day's answers: card id -> kind id), gotDay, q,
   qDay, qId, hinted }. */
(function (GG) {
  'use strict';
  var label = GG.dr.pillFn('rgba(20,24,40,0.84)');
  var rect = GG.dr.rect, nib = GG.dr.nib, sline = GG.dr.sline;
  var clamp = GG.dr.clamp, ease = GG.dr.ease, circ = GG.dr.circ, ell = GG.dr.ell;
  var WAIT = 6765;
  var CW = 600, CH = 400;
  var PER_DAY = 3;
  var KINDS = [
    { id: 'q1', name: 'Quadrant I', short: 'Quadrant I', secret: 'Right and up' },
    { id: 'q2', name: 'Quadrant II', short: 'Quadrant II', secret: 'Left and up' },
    { id: 'q3', name: 'Quadrant III', short: 'Quadrant III', secret: 'Left and down' },
    { id: 'q4', name: 'Quadrant IV', short: 'Quadrant IV', secret: 'Right and down' }
  ];
  /* p: the point, [x, y] */
  var CARDS = [
    { id: 'kite', k: 'q1', p: [2, 5], name: 'A kite at (2, 5)', ask: 'A kite flies at (2, 5): 2 squares to the right of the middle, and 5 up.',
      says: 'Quadrant I! Both numbers are above zero, so (2, 5) is right and up, at the top right.' },
    { id: 'seven', k: 'q1', p: [7, 1], name: 'Right 7, up 1', ask: 'From the middle of the grid, go 7 squares to the right, then 1 square up.',
      says: 'Quadrant I! The point is (7, 1): right and up, both numbers above zero.' },
    { id: 'nest', k: 'q1', p: [3, 3], name: 'A nest at (3, 3)', ask: 'A bird\u2019s nest is at (3, 3) on the garden plan.',
      says: 'Quadrant I! In quadrant I both numbers are positive, like (3, 3).' },
    { id: 'left', k: 'q2', p: [-4, 2], name: 'Left 4, up 2', ask: 'From the middle of the grid, go 4 squares to the left, then 2 up: (\u22124, 2).',
      says: 'Quadrant II! Left and up: the first number is below zero, the second above.' },
    { id: 'boat', k: 'q2', p: [-1, 6], name: 'A boat at (\u22121, 6)', ask: 'A little boat sits at (\u22121, 6) on the sea chart.',
      says: 'Quadrant II! (\u22121, 6) is a little to the left and well up, at the top left.' },
    { id: 'first', k: 'q2', p: [-5, 3], name: 'First number below 0', ask: 'Its first number is below zero and its second is above: (\u22125, 3).',
      says: 'Quadrant II! In quadrant II the signs are (\u2212, +).' },
    { id: 'both', k: 'q3', p: [-2, -4], name: 'Both numbers below 0', ask: 'Both of its numbers are below zero: (\u22122, \u22124).',
      says: 'Quadrant III! In quadrant III both numbers are negative, (\u2212, \u2212).' },
    { id: 'cave', k: 'q3', p: [-6, -1], name: 'A cave at (\u22126, \u22121)', ask: 'On the treasure map, the cave is at (\u22126, \u22121).',
      says: 'Quadrant III! (\u22126, \u22121) is left and a little down, at the bottom left.' },
    { id: 'down', k: 'q3', p: [-3, -5], name: 'Left 3, down 5', ask: 'From the middle of the grid, go 3 squares to the left, then 5 down.',
      says: 'Quadrant III! The point is (\u22123, \u22125): left and down.' },
    { id: 'order', k: 'q4', p: [2, -6], name: 'Mind the order', ask: 'Careful with the order: the point is (2, \u22126), not (\u22126, 2).',
      says: 'Quadrant IV! x comes first: 2 to the right, then 6 down. (\u22126, 2) would be in quadrant II.' },
    { id: 'right', k: 'q4', p: [6, -3], name: 'Right 6, down 3', ask: 'From the middle of the grid, go 6 squares to the right, then 3 down: (6, \u22123).',
      says: 'Quadrant IV! Right and down: the signs are (+, \u2212).' },
    { id: 'crab', k: 'q4', p: [4, -2], name: 'A crab at (4, \u22122)', ask: 'A crab scuttles across the beach map to (4, \u22122).',
      says: 'Quadrant IV! (4, \u22122) is right and down, at the bottom right.' }
  ];
  var RUN = 3.6, HOLD = 2.4;
  var QS = [
    { id: 'first', q: 'In the point (3, 5), which number tells you how far across to go?',
      opts: ['The first, 3', 'The second, 5', 'Both of them'], right: 0,
      why: 'In an ordered pair (x, y), the first number is how far across, and the second how far up or down.' },
    { id: 'origin', q: 'What is the point (0, 0) called?',
      opts: ['The origin', 'The corner', 'The quadrant'], right: 0,
      why: 'The point (0, 0), where the x-axis and the y-axis cross, is called the origin.' },
    { id: 'xaxis', q: 'Which way does the x-axis go?',
      opts: ['Across', 'Up and down', 'Round in a circle'], right: 0,
      why: 'The x-axis goes across, and the y-axis goes up and down.' },
    { id: 'four', q: 'Into how many quadrants do the two axes split the grid?',
      opts: ['Four', 'Two', 'Eight'], right: 0,
      why: 'The x-axis and the y-axis split the grid into four quadrants.' },
    { id: 'one', q: 'Where is quadrant I?',
      opts: ['Top right', 'Top left', 'Bottom left'], right: 0,
      why: 'Quadrant I is at the top right. Then II, III and IV go round anticlockwise.' },
    { id: 'three', q: 'In quadrant III, what are both numbers like?',
      opts: ['Below zero', 'Above zero', 'Exactly zero'], right: 0,
      why: 'In quadrant III both numbers are negative, (\u2212, \u2212).' },
    { id: 'coord', q: 'What are the two numbers that give a point\u2019s place, like (2, 5), called?',
      opts: ['Its coordinates', 'Its fractions', 'Its factors'], right: 0,
      why: 'The numbers in (x, y) are a point\u2019s coordinates: x across, then y up or down.' },
    { id: 'axis', q: 'Where is a point whose first number is 0, like (0, 4)?',
      opts: ['On the y-axis', 'On the x-axis', 'In quadrant I'], right: 0,
      why: 'Points with an x-coordinate of 0 are on the y-axis, not in any one quadrant.' }
  ];
  GG.QUADRANT_FACTS = [
    'A coordinate grid has two number lines: the x-axis goes across, and the y-axis goes up and down.',
    'The two axes cross at (0, 0), a point called the origin.',
    'A point\u2019s place is an ordered pair (x, y): first how far across, then how far up or down.',
    'The order matters: (2, 5) and (5, 2) are two different points.',
    'To plot (\u22123, 4), start at the origin, go 3 left along the x-axis, then 4 up.',
    'The axes split the grid into four quadrants, numbered I, II, III and IV, starting at the top right and going round anticlockwise.',
    'In quadrant I both numbers are positive, (+, +). In II they are (\u2212, +), in III (\u2212, \u2212) and in IV (+, \u2212).',
    'Points with a y-coordinate of 0 are on the x-axis, and points with an x-coordinate of 0 are on the y-axis.'
  ];

  /* ---------- the grid, the pictures' and the board's ---------- */
  var TAU = Math.PI * 2, GOLD = '#ffd84a';
  /* grid lines every u px round the origin (ox, oy), n squares each way
     across and m up and down, then the two axes with arrows */
  function grid(c, ox, oy, u, n, m, line, axis) {
    var i;
    nib(c, line, 1);
    for (i = -n; i <= n; i++) sline(c, ox + i * u, oy - m * u, ox + i * u, oy + m * u);
    for (i = -m; i <= m; i++) sline(c, ox - n * u, oy + i * u, ox + n * u, oy + i * u);
    nib(c, axis, 2.5);
    sline(c, ox - n * u - 4, oy, ox + n * u + 4, oy); sline(c, ox, oy + m * u + 4, ox, oy - m * u - 4);
    c.fillStyle = axis;
    c.beginPath(); c.moveTo(ox + n * u + 10, oy); c.lineTo(ox + n * u + 2, oy - 4.5); c.lineTo(ox + n * u + 2, oy + 4.5); c.closePath(); c.fill();
    c.beginPath(); c.moveTo(ox, oy - m * u - 10); c.lineTo(ox - 4.5, oy - m * u - 2); c.lineTo(ox + 4.5, oy - m * u - 2); c.closePath(); c.fill();
    circ(c, ox, oy, 3);
  }
  /* steps along a path: across first, then up or down, as dashes with an
     arrow at the end */
  function steps(c, ox, oy, u, p, col, w) {
    var x = ox + p[0] * u, y = oy - p[1] * u;
    nib(c, col, w); c.setLineDash([5, 4]);
    c.beginPath(); c.moveTo(ox, oy); c.lineTo(x, oy); c.lineTo(x, y); c.stroke(); c.setLineDash([]);
    var dy = p[1] > 0 ? 1 : -1;
    c.fillStyle = col; c.beginPath(); c.moveTo(x, y); c.lineTo(x - 5, y + dy * 8); c.lineTo(x + 5, y + dy * 8); c.closePath(); c.fill();
  }
  function kite(c, x, y, s) {
    c.fillStyle = '#e8402a'; c.beginPath(); c.moveTo(x, y - 14 * s); c.lineTo(x + 9 * s, y); c.lineTo(x, y + 16 * s); c.lineTo(x - 9 * s, y); c.closePath(); c.fill();
    c.fillStyle = '#f8c838'; c.beginPath(); c.moveTo(x, y - 14 * s); c.lineTo(x + 9 * s, y); c.lineTo(x, y); c.closePath(); c.fill();
    c.beginPath(); c.moveTo(x, y); c.lineTo(x - 9 * s, y); c.lineTo(x, y + 16 * s); c.closePath(); c.fill();
    nib(c, '#5a3a2a', 1.5); c.beginPath(); c.moveTo(x, y + 16 * s); c.quadraticCurveTo(x - 8 * s, y + 26 * s, x + 2 * s, y + 34 * s); c.stroke();
  }
  function boat(c, x, y, s) {
    c.fillStyle = '#8a4a2a'; c.beginPath(); c.moveTo(x - 12 * s, y); c.lineTo(x + 12 * s, y); c.lineTo(x + 8 * s, y + 6 * s); c.lineTo(x - 8 * s, y + 6 * s); c.closePath(); c.fill();
    nib(c, '#4a3020', 1.6); sline(c, x, y, x, y - 16 * s);
    c.fillStyle = '#f8f4e8'; c.beginPath(); c.moveTo(x + 1, y - 16 * s); c.lineTo(x + 10 * s, y - 3 * s); c.lineTo(x + 1, y - 3 * s); c.closePath(); c.fill();
  }
  function crab(c, x, y, s) {
    c.fillStyle = '#d8502a'; ell(c, x, y, 9 * s, 6 * s);
    nib(c, '#d8502a', 1.8 * s);
    for (var sd = -1; sd <= 1; sd += 2) { for (var i = 0; i < 3; i++) sline(c, x + sd * 6 * s, y + (i - 1) * 2.5 * s, x + sd * 13 * s, y + (i - 0.5) * 4 * s); sline(c, x + sd * 5 * s, y - 4 * s, x + sd * 9 * s, y - 10 * s); c.fillStyle = '#d8502a'; circ(c, x + sd * 10 * s, y - 12 * s, 3 * s); }
    c.fillStyle = '#222'; circ(c, x - 2.5 * s, y - 5 * s, 1.4 * s); circ(c, x + 2.5 * s, y - 5 * s, 1.4 * s);
  }
  function nest(c, x, y, s) {
    c.fillStyle = '#7a5432'; c.beginPath(); c.ellipse(x, y, 12 * s, 6 * s, 0, 0, Math.PI); c.fill();
    c.fillStyle = '#a8c8e8'; ell(c, x - 4 * s, y - 1 * s, 3.2 * s, 4 * s); ell(c, x + 3 * s, y - 1.5 * s, 3.2 * s, 4 * s);
    nib(c, '#5a3a20', 1.2); for (var i = 0; i < 4; i++) sline(c, x - 11 * s + i * 7 * s, y + 1 * s, x - 6 * s + i * 7 * s, y + 4 * s);
  }
  function cave(c, x, y, s) {
    c.fillStyle = '#6a5a4a'; c.beginPath(); c.arc(x, y + 6 * s, 14 * s, Math.PI, 0); c.closePath(); c.fill();
    c.fillStyle = '#1a1410'; c.beginPath(); c.arc(x, y + 6 * s, 7 * s, Math.PI, 0); c.closePath(); c.fill();
  }
  /* each picture's look: its background, grid colours, and where on it
     the grid's middle sits */
  var LOOK = {
    kite: ['#8ac8ee', '#d8eef8', 'rgba(255,255,255,0.55)', '#2a4a6a'],
    seven: ['#9ac86a', '#b8d888', 'rgba(60,90,40,0.35)', '#2a4a1a'],
    nest: ['#a8d08a', '#c8e0a8', 'rgba(60,90,40,0.35)', '#3a4a1a'],
    left: ['#e8eef4', '#f8fafc', 'rgba(90,110,140,0.35)', '#2a3a5a'],
    boat: ['#3a7ab0', '#5a9ac8', 'rgba(255,255,255,0.35)', '#f0f4f8'],
    first: ['#2a3a2e', '#344838', 'rgba(255,255,255,0.22)', '#f0f0e8'],
    both: ['#1a2040', '#2a3060', 'rgba(255,255,255,0.2)', '#f8f0c8'],
    cave: ['#e8d4a0', '#f2e2b8', 'rgba(120,80,30,0.35)', '#6a3a1a'],
    down: ['#6aa858', '#88c070', 'rgba(40,70,30,0.35)', '#1a3a1a'],
    order: ['#f4ecd8', '#fbf6ea', 'rgba(120,100,60,0.35)', '#4a3a20'],
    right: ['#9ad078', '#b8e098', 'rgba(50,90,30,0.35)', '#2a4a1a'],
    crab: ['#f0dca8', '#f8ecc8', 'rgba(140,110,60,0.35)', '#6a4a20']
  };

  /* ---------- the pictures on the left, painted once ---------- */
  var PX = 110, PY = 178, PU = 11;
  function paintThing(c, id) {
    c.lineCap = 'round'; c.lineJoin = 'round';
    c.save(); c.beginPath(); c.rect(18, 54, 184, 248); c.clip();
    var L = LOOK[id], C = cardOf(id), p = C.p, x = PX + p[0] * PU, y = PY - p[1] * PU, i;
    var g = c.createLinearGradient(0, 54, 0, 302); g.addColorStop(0, L[0]); g.addColorStop(1, L[1]);
    c.fillStyle = g; c.fillRect(18, 54, 184, 248);
    if (id === 'cave') { c.fillStyle = 'rgba(160,110,50,0.18)'; for (i = 0; i < 9; i++) ell(c, 30 + (i * 53) % 170, 70 + (i * 37) % 220, 18, 10); }
    if (id === 'boat') { nib(c, 'rgba(255,255,255,0.4)', 2); for (i = 0; i < 8; i++) { c.beginPath(); c.arc(30 + (i * 47) % 170, 80 + (i * 29) % 210, 6, Math.PI * 1.1, Math.PI * 1.9); c.stroke(); } }
    if (id === 'both') { c.fillStyle = '#fff8d8'; for (i = 0; i < 22; i++) circ(c, 24 + (i * i * 37 + i * 13) % 176, 60 + (i * i * 23 + i * 7) % 236, 1 + i % 2); }
    grid(c, PX, PY, PU, 7, 9, L[2], L[3]);
    if (id === 'kite') kite(c, x, y, 1.1);
    else if (id === 'nest') nest(c, x, y, 1.2);
    else if (id === 'boat') boat(c, x, y, 1.2);
    else if (id === 'cave') cave(c, x, y, 1.1);
    else if (id === 'crab') crab(c, x, y, 1.1);
    else if (id === 'seven' || id === 'left' || id === 'down' || id === 'right') { steps(c, PX, PY, PU, p, '#e8402a', 3); c.fillStyle = '#e8402a'; circ(c, x, y, 4.5); }
    else if (id === 'order') {
      nib(c, '#a8a090', 2.5); c.beginPath(); c.arc(PX - 6 * PU, PY - 2 * PU, 7, 0, TAU); c.stroke();
      sline(c, PX - 6 * PU - 6, PY - 2 * PU - 6, PX - 6 * PU + 6, PY - 2 * PU + 6); sline(c, PX - 6 * PU + 6, PY - 2 * PU - 6, PX - 6 * PU - 6, PY - 2 * PU + 6);
      c.fillStyle = '#2a6ad8'; circ(c, x, y, 6);
    } else {
      /* a dot, with a ring round it */
      c.fillStyle = id === 'both' ? '#ffd84a' : '#e8402a'; circ(c, x, y, 5.5);
      nib(c, id === 'both' ? '#ffd84a' : '#e8402a', 2); c.beginPath(); c.arc(x, y, 11, 0, TAU); c.stroke();
    }
    c.restore();
  }

  /* ---------- the board on the right: a coordinate grid ---------- */
  var BG = '#141828';
  var IX = { q1: 238, q2: 284, q3: 330, q4: 376 }, IY = 86;
  var SX = 218, SY = 136, SW = 180, SH = 136, OX = 308, OY = 204, U = 9;
  var SIGN = { q1: [1, -1], q2: [-1, -1], q3: [-1, 1], q4: [1, 1] };
  var NUM = { q1: 'I', q2: 'II', q3: 'III', q4: 'IV' };
  function sign(c, k, x, y) {
    c.fillStyle = '#0a0c18'; circ(c, x, y, 15);
    var S = SIGN[k];
    c.fillStyle = '#5a8ad8'; c.fillRect(x + (S[0] > 0 ? 0 : -10), y + (S[1] > 0 ? 0 : -10), 10, 10);
    nib(c, '#c8d0e8', 1.6); sline(c, x - 11, y, x + 11, y); sline(c, x, y - 11, x, y + 11);
  }
  function board(c, C, e, t) {
    GG.dr.signs(c, SET, 'screen-quadrants', BG, 0.6, function (e2) {
      KINDS.forEach(function (K) { sign(e2, K.id, IX[K.id], IY); });
      e2.globalAlpha = 1;
      e2.fillStyle = '#1c2236'; e2.fillRect(SX, SY, SW, SH);
      grid(e2, OX, OY, U, 7, 7, 'rgba(200,210,240,0.16)', '#a8b4d8');
      e2.font = '800 15px Nunito, sans-serif'; e2.textAlign = 'center'; e2.textBaseline = 'middle'; e2.fillStyle = 'rgba(220,228,255,0.7)';
      KINDS.forEach(function (K) { var S = SIGN[K.id]; e2.fillText(NUM[K.id], OX + S[0] * 32, OY + S[1] * 32); });
    });
    if (e <= 0) return;
    var k = C.k, p = C.p, S = SIGN[k], g = ease(clamp((e - 0.05) / 0.4, 0, 1)), d = clamp((e - 0.5) / 0.3, 0, 1);
    c.globalAlpha = clamp(e * 3, 0, 1); nib(c, GOLD, 3); c.beginPath(); c.arc(IX[k], IY, 17, 0, TAU); c.stroke();
    c.save(); c.beginPath(); c.rect(SX, SY, SW, SH); c.clip();
    c.globalAlpha = 0.2 * d; c.fillStyle = GOLD; c.fillRect(OX + (S[0] > 0 ? 0 : -65), OY + (S[1] > 0 ? 0 : -65), 65, 65);
    /* the point, plotted: along the x-axis, then up or down */
    c.globalAlpha = 1;
    var tx = clamp(g * 2, 0, 1), ty = clamp(g * 2 - 1, 0, 1), x = OX + p[0] * U * tx, y = OY - p[1] * U * ty;
    nib(c, GOLD, 2.4); c.setLineDash([4, 3]); c.beginPath(); c.moveTo(OX, OY); c.lineTo(x, OY); if (ty > 0) c.lineTo(x, y); c.stroke(); c.setLineDash([]);
    if (ty >= 1) { c.fillStyle = GOLD; circ(c, x, y, 5); }
    c.restore();
    c.globalAlpha = d;
    c.font = '800 15px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
    c.fillStyle = GOLD; c.fillText(SAY[k], 308, 288);
    c.fillStyle = '#eef0ff'; c.fillText(kindOf(k).name, 308, 122);
    c.globalAlpha = 1;
  }
  var SAY = { q1: 'right and up: (+, +)', q2: 'left and up: (\u2212, +)', q3: 'left and down: (\u2212, \u2212)', q4: 'right and down: (+, \u2212)' };

  /* the key at the side: the four signs */
  function icon(c, id, x, y) {
    rect(c, BG, x - 16, y - 16, 32, 32);
    sign(c, id, x, y);
  }
  var effect = GG.dr.keyFx('Which one?', KINDS, icon, [430, 156, 456, 528, 110, [140, 48, 44, 15, 'name', 1]]);

  /* ------------------------------------------------------------------ */
  var SET = GG.Quadrants = GG.dr.kit('quadrants', CARDS, KINDS, QS, RUN, HOLD, PER_DAY), order = SET.order, cardOf = SET.cardOf, kindOf = SET.kindOf;
  GG.pickTable(SET, {
    key: 'quadrants', pre: 'qu', per: PER_DAY, order: order, qs: QS, facts: GG.QUADRANT_FACTS, next: 'nextCard',
    intro: 'A coordinate grid has an x-axis going across and a y-axis going up and down. They cross at (0, 0), the origin, and split the grid into four quadrants: I at the top right, then II, III and IV going round anticlockwise. In (x, y), x says how far across and y how far up or down.',
    q: 'Which quadrant is the point in?',
    run: 'Watch the point\u2026', more: 'And a question about coordinates:',
    at: 'the coordinate board'
  });
  GG.tableBase(SET, { label: ['QUADRANTS', 'coordinate board'], prompt: ['Tap to find points on a grid', 'Tap to look at today\u2019s coordinate cards'], spot: [224, -1180, -300, 13, true, 2], key: 'quadrants', pre: 'qu', hint: 'Near here there is a coordinate board. Is each card\u2019s point in quadrant I, II, III or IV?', wait: WAIT, qs: QS, cw: CW, ch: CH,
    /* a little dark board on a stand, with a grid's two axes on it. Painted once */
    sprite: [50, 54, function (c) {
      GG.dr.stand(c);
      c.fillStyle = '#141828'; c.fillRect(-18, -46, 36, 30);
      c.fillStyle = '#5a8ad8'; c.fillRect(0, -42, 12, 11);
      nib(c, '#c8d0e8', 1.6); sline(c, -14, -31, 14, -31); sline(c, 0, -44, 0, -18);
    }], draw: ['qu-stage', GG.dr.scene(SET, 'screen-quadrants', BG, '#eef0ff', '#f6f8ff', '#eef0ff', paintThing, board, label, SAY), effect, cardOf, order, kindOf, RUN, HOLD, 508, true] });
})(window.GG = window.GG || {});
