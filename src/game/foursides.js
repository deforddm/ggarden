/* Guin's Garden - v1.287: No parallel sides, one pair or two?

   A four-sided shape board: on the left of the card, a picture of
   something with four straight sides, like a kite in the sky, the side of
   a lampshade, half a hexagon, a front door or the shadow of a square
   window leaning across the floor; on the right, a dark board where that
   shape is drawn. Each day three cards come up, one at a time, out of
   twelve, and she says how many pairs of parallel sides it has: none (a
   kite, an arrowhead or a crooked shape), one pair (a trapezium) or two
   pairs (a parallelogram, which takes in rectangles, rhombuses and
   squares). Then the board draws the shape and picks out each pair of
   parallel sides in gold, with arrow marks on them, one arrow for the
   first pair and two for the second, as in a maths book.
   It goes with the polygon board (v1.233), which names shapes by their
   number of sides, the triangle board (v1.223), and the line board
   (v1.229), which shows parallel lines; none names the four-sided shapes.
   Every fact was checked (December 2026):
   - OpenStax, Contemporary Mathematics, 10.4 "Polygons, Perimeter, and
     Circumference": quadrilaterals are shapes with four sides; a
     trapezoid has one pair of parallel sides; a parallelogram has two
     sets of parallel sides; a rhombus is a parallelogram with all sides
     equal; a rectangle is a parallelogram with four right angles; a
     square is a rectangle with four equal sides; the interior angles of
     a polygon with n sides add up to (n - 2) x 180 degrees, which is 360
     degrees for four sides.
   - Wolfram MathWorld, "Parallelogram": a quadrilateral with opposite
     sides parallel, and therefore opposite angles equal; squares and
     rectangles are special parallelograms, and a quadrilateral with equal
     sides is a rhombus. "Trapezoid": a quadrilateral with two sides
     parallel, the same as the British trapezium. "Trapezium": the
     American definition is a quadrilateral with no parallel sides, the
     British one a quadrilateral with two sides parallel. "Kite": a
     quadrilateral with two adjacent sides of one length and the other two
     of another, whose diagonals are perpendicular.
   - The rest is drawing: half a hexagon with equal sides, cut from corner
     to opposite corner, has a long side twice its short side, parallel to
     it; a square window's shadow in sunlight keeps its sides parallel.
   Sparkles: 1 for each day's three, 1 more when all three were right, and
   1 for each of eight questions answered (one a day, after the three).
   Saved: Save.data.foursides = { days, right (days with all three right),
   best, day, got (that day's answers: card id -> kind id), gotDay, q,
   qDay, qId, hinted }. */
(function (GG) {
  'use strict';
  var label = GG.dr.pillFn('rgba(24,30,40,0.84)');
  var rect = GG.dr.rect, nib = GG.dr.nib, sline = GG.dr.sline, words = GG.dr.words;
  var clamp = GG.dr.clamp, ease = GG.dr.ease, circ = GG.dr.circ, ell = GG.dr.ell;
  var WAIT = 6465;
  var CW = 600, CH = 400;
  var PER_DAY = 3;
  var KINDS = [
    { id: 'none', name: 'No parallel sides', short: 'None', secret: 'Sides all ways' },
    { id: 'one', name: 'One pair', short: 'One pair', secret: 'A trapezium' },
    { id: 'two', name: 'Two pairs', short: 'Two pairs', secret: 'A parallelogram' }
  ];
  /* each card's shape on the board: four corners, round from the top left */
  var CARDS = [
    { id: 'kite', k: 'none', name: 'A kite in the sky', ask: 'A flying kite with two short sides at the top and two long sides below.',
      says: 'No parallel sides! A kite has two pairs of equal sides next to each other, and none of its sides are parallel.',
      Q: [[0, -56], [34, -24], [0, 56], [-34, -24]] },
    { id: 'arrow', k: 'none', name: 'An arrowhead', ask: 'An arrowhead shape, with a notch cut into its back.',
      says: 'No parallel sides! An arrowhead is like a kite with one corner pushed in, and none of its sides are parallel.',
      Q: [[0, -56], [44, 42], [0, 14], [-44, 42]] },
    { id: 'bed', k: 'none', name: 'A crooked garden bed', ask: 'A garden bed with four straight edges, and no two of them pointing the same way.',
      says: 'No parallel sides! Parallel sides point the same way, and none of these do.',
      Q: [[-52, -36], [40, -54], [58, 40], [-30, 46]] },
    { id: 'lamp', k: 'one', name: 'A lampshade', ask: 'The side of a lampshade, seen straight on: narrow at the top, wide at the bottom.',
      says: 'One pair! It is a trapezium: its top and bottom are parallel, but its sloping sides are not.',
      Q: [[-30, -40], [30, -40], [56, 40], [-56, 40]] },
    { id: 'pot', k: 'one', name: 'A plant pot', ask: 'A plant pot seen from the side, wider at its rim than at its base.',
      says: 'One pair! Its rim and its base are parallel, and its sloping sides are not, so it is a trapezium.',
      Q: [[-54, -42], [54, -42], [36, 42], [-36, 42]] },
    { id: 'ditch', k: 'one', name: 'A ditch, cut through', ask: 'A ditch seen cut straight through: a flat bottom, a wider top and two sloping banks.',
      says: 'One pair! The flat bottom and the top are parallel, and the banks slope: a trapezium.',
      Q: [[-62, -34], [58, -34], [30, 34], [-16, 34]] },
    { id: 'hex', k: 'one', name: 'Half a hexagon', ask: 'A hexagon with all its sides equal, cut in half from one corner to the opposite corner.',
      says: 'One pair! Half a hexagon is a trapezium, with its long side and its short side parallel.',
      Q: [[-30, -26], [30, -26], [60, 26], [-60, 26]] },
    { id: 'door', k: 'two', name: 'A front door', ask: 'A front door: four right angles, two long sides and two short ones.',
      says: 'Two pairs! A rectangle is a parallelogram with four right angles, so both its pairs of opposite sides are parallel.',
      Q: [[-34, -56], [34, -56], [34, 56], [-34, 56]] },
    { id: 'diamond', k: 'two', name: 'A red diamond', ask: 'The red diamond on a playing card, with all four of its sides the same length.',
      says: 'Two pairs! A shape with four equal sides is a rhombus, a parallelogram whose sides are all the same.',
      Q: [[0, -56], [38, 0], [0, 56], [-38, 0]] },
    { id: 'shadow', k: 'two', name: 'A window\u2019s shadow', ask: 'The sunny patch from a square window, stretched across the floor so that it leans.',
      says: 'Two pairs! The patch is a parallelogram: each side stays parallel to the side opposite it.',
      Q: [[-50, -40], [30, -40], [50, 40], [-30, 40]] },
    { id: 'tile', k: 'two', name: 'A square tile', ask: 'One square tile on a bathroom floor.',
      says: 'Two pairs! A square is a rectangle with four equal sides, so both its pairs of opposite sides are parallel.',
      Q: [[-46, -46], [46, -46], [46, 46], [-46, 46]] },
    { id: 'bay', k: 'two', name: 'A slanted car space', ask: 'A car parking space painted at a slant, its ends along the kerb and its sides leaning.',
      says: 'Two pairs! Its leaning sides are parallel to each other, and so are its two ends: a parallelogram.',
      Q: [[-42, -50], [0, -50], [42, 50], [0, 50]] }
  ];
  var RUN = 3.6, HOLD = 2.4;
  var QS = [
    { id: 'trap', q: 'In Britain, what is a four-sided shape with one pair of parallel sides called?',
      opts: ['A trapezium', 'A kite', 'A rhombus'], right: 0,
      why: 'A four-sided shape with one pair of parallel sides is a trapezium in Britain, and a trapezoid in America.' },
    { id: 'rhombus', q: 'What makes a parallelogram a rhombus?',
      opts: ['All four sides are equal', 'It has a curved side', 'It has five corners'], right: 0,
      why: 'A rhombus is a parallelogram with all four of its sides the same length.' },
    { id: 'angles', q: 'What do the angles inside a four-sided shape add up to?',
      opts: ['360\u00b0', '180\u00b0', '90\u00b0'], right: 0,
      why: 'The angles inside any four-sided shape add up to 360\u00b0, as (4 \u2212 2) \u00d7 180\u00b0 is 360\u00b0.' },
    { id: 'which', q: 'Which of these is a parallelogram?',
      opts: ['A rectangle', 'A kite', 'A trapezium'], right: 0,
      why: 'A rectangle has two pairs of parallel sides, so it is a parallelogram with four right angles.' },
    { id: 'usa', q: 'What do Americans call a trapezium?',
      opts: ['A trapezoid', 'A diamond', 'An oblong'], right: 0,
      why: 'In America a shape with one pair of parallel sides is a trapezoid, and in Britain it is a trapezium.' },
    { id: 'square', q: 'How many pairs of parallel sides does a square have?',
      opts: ['Two', 'One', 'None'], right: 0,
      why: 'A square\u2019s opposite sides are parallel, so it has two pairs of parallel sides.' },
    { id: 'opp', q: 'In a parallelogram, which angles are always equal?',
      opts: ['Opposite angles', 'Angles next to each other', 'No angles at all'], right: 0,
      why: 'A parallelogram\u2019s opposite sides are parallel, and so its opposite angles are equal.' },
    { id: 'both', q: 'Which of these is true of a square?',
      opts: ['It is a rectangle and a rhombus', 'It is a trapezium only', 'It has no parallel sides'], right: 0,
      why: 'A square has four right angles and four equal sides, so it is a rectangle and a rhombus at once.' }
  ];
  GG.FOUR_SIDE_FACTS = [
    'A flat shape with four straight sides is a quadrilateral. The angles inside it always add up to 360\u00b0.',
    'A parallelogram has two pairs of parallel sides, and its opposite angles are equal.',
    'A rhombus is a parallelogram with all four of its sides the same length.',
    'A rectangle is a parallelogram with four right angles, and a square is a rectangle with four equal sides.',
    'A square is a rectangle and a rhombus at the same time.',
    'In Britain, a four-sided shape with one pair of parallel sides is a trapezium. In America it is called a trapezoid.',
    'In America, the word trapezium means a four-sided shape with no parallel sides at all.',
    'A kite has two pairs of equal sides next to each other, and its two diagonals cross at right angles.',
    'In a maths book, little arrow marks on two sides show that they are parallel. A second pair gets two arrows.'
  ];

  var TAU = Math.PI * 2, GOLD = '#ffd84a';
  function quad(c, x, y, s, Q, fill, edge, w) {
    c.beginPath();
    for (var i = 0; i < 4; i++) { var px = x + Q[i][0] * s, py = y + Q[i][1] * s; if (i) c.lineTo(px, py); else c.moveTo(px, py); }
    c.closePath();
    if (fill) { c.fillStyle = fill; c.fill(); }
    if (edge) { nib(c, edge, w || 2); c.stroke(); }
  }
  /* an arrow mark (>) in the middle of a side, pointing along it; n of them */
  function marks(c, a, b, n, col) {
    var dx = b[0] - a[0], dy = b[1] - a[1], L = Math.sqrt(dx * dx + dy * dy) || 1, ux = dx / L, uy = dy / L;
    var mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2;
    nib(c, col, 2.5);
    for (var i = 0; i < n; i++) {
      var o = (i - (n - 1) / 2) * 9, tx = mx + ux * (o + 4), ty = my + uy * (o + 4);
      c.beginPath(); c.moveTo(tx - ux * 7 - uy * 6, ty - uy * 7 + ux * 6); c.lineTo(tx, ty); c.lineTo(tx - ux * 7 + uy * 6, ty - uy * 7 - ux * 6); c.stroke();
    }
  }
  function leafy(c, x, y, r, col) { c.fillStyle = col; for (var i = 0; i < 5; i++) { var a = i / 5 * TAU; ell(c, x + Math.cos(a) * r * 0.6, y + Math.sin(a) * r * 0.6, r * 0.55, r * 0.3, a); } }

  /* ---------- the pictures on the left, painted once ---------- */
  function paintThing(c, id) {
    c.lineCap = 'round'; c.lineJoin = 'round';
    c.save(); c.beginPath(); c.rect(18, 54, 184, 248); c.clip();
    var i, j, x, y, C = cardById[id];
    if (id === 'kite') {
      var g = c.createLinearGradient(0, 54, 0, 302); g.addColorStop(0, '#7cc4ef'); g.addColorStop(1, '#d4ecfa'); c.fillStyle = g; c.fillRect(18, 54, 184, 248);
      c.fillStyle = '#ffffff'; ell(c, 60, 250, 40, 14); ell(c, 150, 274, 46, 14);
      quad(c, 110, 140, 1.15, C.Q, '#e8483a', '#8a2018', 2.5);
      nib(c, '#ffe08a', 2); sline(c, 110, 76, 110, 204); sline(c, 71, 112, 149, 112);
      nib(c, '#5a4a3a', 1.5); c.beginPath(); c.moveTo(110, 204); c.quadraticCurveTo(80, 250, 120, 300); c.stroke();
      c.fillStyle = '#ffd84a'; for (i = 0; i < 3; i++) { x = 100 - i * 6; y = 222 + i * 22; GG.dr.poly(c, [x - 8, y - 5, x + 8, y + 5, x + 8, y - 5, x - 8, y + 5]); }
    } else if (id === 'arrow') {
      rect(c, '#d8c4a0', 18, 54, 184, 248);
      c.fillStyle = 'rgba(120,90,60,0.25)'; for (i = 0; i < 30; i++) circ(c, 22 + (i * 53) % 176, 60 + (i * 37) % 236, 2 + i % 3);
      c.save(); c.translate(110, 186); c.rotate(-0.25);
      c.fillStyle = 'rgba(0,0,0,0.18)'; quad(c, 4, 6, 1.5, C.Q, 'rgba(0,0,0,0.18)');
      quad(c, 0, 0, 1.5, C.Q, '#6a6e78', '#3a3e48', 2.5);
      nib(c, 'rgba(255,255,255,0.35)', 2); for (i = 0; i < 4; i++) { sline(c, -20 + i * 12, -30 + i * 14, -6 + i * 12, -10 + i * 14); }
      c.restore();
    } else if (id === 'bed') {
      rect(c, '#7cc25a', 18, 54, 184, 248);
      nib(c, 'rgba(60,120,40,0.4)', 1.5); for (i = 0; i < 40; i++) { x = 24 + (i * 47) % 172; y = 62 + (i * 29) % 232; sline(c, x, y, x + 2, y - 6); }
      quad(c, 110, 178, 1.35, C.Q, '#8a5e3a', '#5a3a1e', 3);
      for (i = 0; i < 6; i++) leafy(c, 72 + (i % 3) * 32 + (i > 2 ? 10 : 0), 150 + Math.floor(i / 3) * 44, 9, i % 2 ? '#3a8a3a' : '#4aa04a');
      c.fillStyle = '#f49ac0'; circ(c, 104, 150, 3); circ(c, 146, 194, 3);
    } else if (id === 'lamp') {
      rect(c, '#efe4d0', 18, 54, 184, 248);
      c.fillStyle = 'rgba(255,230,150,0.5)'; c.beginPath(); c.moveTo(56, 196); c.lineTo(164, 196); c.lineTo(200, 300); c.lineTo(20, 300); c.closePath(); c.fill();
      quad(c, 110, 150, 1, C.Q, '#f4c86a', '#a8782a', 2.5);
      nib(c, 'rgba(168,120,42,0.35)', 1.5); for (i = 0; i < 4; i++) { x = -24 + i * 16; sline(c, 110 + x, 112, 110 + x * 1.9, 188); }
      rect(c, '#6a5040', 106, 190, 8, 70); rect(c, '#5a4030', 80, 258, 60, 12);
    } else if (id === 'pot') {
      rect(c, '#e6f0f4', 18, 54, 184, 248);
      rect(c, '#b89a72', 18, 270, 184, 32);
      leafy(c, 110, 116, 30, '#3a9a4a'); leafy(c, 84, 134, 18, '#4aaa5a'); leafy(c, 138, 132, 18, '#4aaa5a');
      nib(c, '#3a7a3a', 3); sline(c, 110, 150, 110, 176);
      quad(c, 110, 218, 1, C.Q, '#d0703a', '#8a4420', 2.5);
      rect(c, '#b85a2a', 52, 176, 116, 10);
    } else if (id === 'ditch') {
      rect(c, '#bfe2f4', 18, 54, 184, 248);
      rect(c, '#8a6440', 18, 150, 184, 152);
      rect(c, '#6aa84a', 18, 140, 184, 12);
      c.fillStyle = '#bfe2f4'; quad(c, 110, 184, 1.35, C.Q, '#bfe2f4');
      c.save(); quad(c, 110, 184, 1.35, C.Q); c.clip(); rect(c, '#5aa0d8', 18, 200, 184, 40); c.restore();
      quad(c, 110, 184, 1.35, C.Q, null, '#4a3420', 3);
      c.fillStyle = 'rgba(60,40,20,0.35)'; for (i = 0; i < 14; i++) circ(c, 26 + (i * 41) % 168, 252 + (i * 17) % 44, 3);
    } else if (id === 'hex') {
      rect(c, '#f2eee4', 18, 54, 184, 248);
      x = 110; y = 178;
      var H = [];
      for (i = 0; i < 6; i++) { var a = i / 6 * TAU; H.push([x + Math.cos(a) * 70, y + Math.sin(a) * 70]); }
      c.fillStyle = '#ffb04a'; c.beginPath(); c.moveTo(H[0][0], H[0][1]); for (i = 1; i <= 3; i++) c.lineTo(H[i][0], H[i][1]); c.closePath(); c.fill();
      nib(c, '#8a5a1a', 2.5); c.stroke();
      c.setLineDash([6, 5]); nib(c, '#9a8a70', 2); c.beginPath(); c.moveTo(H[3][0], H[3][1]); for (i = 4; i <= 6; i++) c.lineTo(H[i % 6][0], H[i % 6][1]); c.stroke(); c.setLineDash([]);
      nib(c, '#c0402a', 3); sline(c, H[0][0] + 8, y, H[3][0] - 8, y);
    } else if (id === 'door') {
      rect(c, '#e8d8c0', 18, 54, 184, 248);
      nib(c, 'rgba(150,120,90,0.35)', 1.5); for (j = 0; j < 12; j++) for (i = 0; i < 4; i++) c.strokeRect(18 + i * 50 + (j % 2) * 25, 54 + j * 22, 50, 22);
      rect(c, '#f4f0e8', 64, 92, 92, 210);
      quad(c, 110, 196, 1.15, C.Q, '#3a6aa8', '#1e3a6a', 3);
      rect(c, '#5a8ac8', 82, 146, 56, 40); rect(c, '#5a8ac8', 82, 202, 56, 50);
      c.fillStyle = '#f4c84a'; circ(c, 142, 200, 5);
    } else if (id === 'diamond') {
      rect(c, '#2a6a3a', 18, 54, 184, 248);
      rect(c, '#ffffff', 40, 66, 140, 224);
      nib(c, '#c8c8c8', 2); c.strokeRect(40, 66, 140, 224);
      quad(c, 110, 178, 1, C.Q, '#d8283a');
      quad(c, 56, 90, 0.2, C.Q, '#d8283a'); quad(c, 164, 266, 0.2, C.Q, '#d8283a');
    } else if (id === 'shadow') {
      rect(c, '#c8a070', 18, 54, 184, 248);
      nib(c, 'rgba(120,80,40,0.35)', 1.5); for (i = 0; i < 8; i++) sline(c, 18, 140 + i * 22, 202, 140 + i * 22);
      rect(c, '#e8e0d4', 18, 54, 184, 76);
      rect(c, '#9ad0f0', 40, 64, 52, 52); nib(c, '#ffffff', 4); c.strokeRect(40, 64, 52, 52); sline(c, 66, 64, 66, 116); sline(c, 40, 90, 92, 90);
      quad(c, 120, 216, 1.2, C.Q, 'rgba(255,240,180,0.85)');
      nib(c, 'rgba(200,160,100,0.9)', 4); sline(c, 120 - 10 * 1.2, 216 - 40 * 1.2, 120 + 10 * 1.2, 216 + 40 * 1.2); sline(c, 120 - 40 * 1.2, 216, 120 + 40 * 1.2, 216);
      c.fillStyle = 'rgba(255,240,180,0.25)'; c.beginPath(); c.moveTo(40, 116); c.lineTo(92, 116); c.lineTo(180, 264); c.lineTo(84, 264); c.closePath(); c.fill();
    } else if (id === 'tile') {
      rect(c, '#dce8ee', 18, 54, 184, 248);
      for (j = 0; j < 6; j++) for (i = 0; i < 4; i++) { rect(c, '#f4f8fa', 21 + i * 46, 57 + j * 46, 44, 44); }
      quad(c, 135, 195, 0.478, C.Q, '#5ab0d8', '#2a6a8a', 2.5);
      nib(c, '#ffffff', 2); sline(c, 120, 180, 132, 180);
    } else if (id === 'bay') {
      rect(c, '#5a5e66', 18, 54, 184, 248);
      rect(c, '#b8b4aa', 18, 272, 184, 30); rect(c, '#e8e4da', 18, 268, 184, 6);
      nib(c, '#ffffff', 4);
      for (i = 0; i < 4; i++) { x = 10 + i * 56; sline(c, x, 268, x + 54, 96); }
      sline(c, 18, 96, 202, 96);
      c.save(); c.translate(94, 182); c.rotate(0.32);
      c.fillStyle = '#d84a3a'; c.beginPath(); c.moveTo(-17, -40); c.lineTo(17, -40); c.lineTo(17, 40); c.lineTo(-17, 40); c.closePath(); c.fill();
      rect(c, '#8ac0e0', -13, -26, 26, 14); rect(c, '#8ac0e0', -13, 18, 26, 10);
      c.restore();
    }
    c.restore();
  }
  var cardById = {};
  CARDS.forEach(function (C) { cardById[C.id] = C; });

  /* ---------- the board on the right: the shape, its parallel sides in gold ---------- */
  var BG = '#18202a';
  var IX = { none: 252, one: 308, two: 364 }, IY = 86;
  var SX = 218, SY = 136, SW = 180, SH = 136, MX = 308, MY = 206;
  var PAIRS = { none: [], one: [[0, 2]], two: [[0, 2], [1, 3]] };
  var ICON = { none: [[0, -12], [8, -5], [0, 13], [-8, -5]], one: [[-6, -9], [6, -9], [12, 9], [-12, 9]], two: [[-8, -9], [12, -9], [8, 9], [-12, 9]] };
  function sign(c, k, x, y) {
    c.fillStyle = '#0c1018'; circ(c, x, y, 15);
    quad(c, x, y, 0.9, ICON[k], 'rgba(232,236,248,0.25)', '#e8ecf8', 2);
  }
  function board(c, C, e, t) {
    GG.dr.signs(c, SET, 'screen-foursides', BG, 0.6, function (e2) {
      KINDS.forEach(function (K) { sign(e2, K.id, IX[K.id], IY); });
      e2.globalAlpha = 1;
      e2.fillStyle = '#222c3a'; e2.fillRect(SX, SY, SW, SH);
    });
    if (e <= 0) return;
    var k = C.k, Q = C.Q, g = ease(clamp((e - 0.05) / 0.35, 0, 1)), m = clamp((e - 0.4) / 0.3, 0, 1), d = clamp((e - 0.6) / 0.25, 0, 1), i;
    c.globalAlpha = clamp(e * 3, 0, 1); nib(c, GOLD, 3); c.beginPath(); c.arc(IX[k], IY, 17, 0, TAU); c.stroke();
    c.globalAlpha = g;
    quad(c, MX, MY, 0.95, Q, 'rgba(232,236,248,0.12)', '#e8ecf8', 3);
    var P = PAIRS[k], pts = Q.map(function (p) { return [MX + p[0] * 0.95, MY + p[1] * 0.95]; });
    for (var n = 0; n < P.length; n++) {
      var a = clamp(m * P.length - n, 0, 1);
      if (a <= 0) continue;
      c.globalAlpha = a;
      for (var s = 0; s < 2; s++) {
        var i0 = P[n][s], A = pts[i0], B = pts[(i0 + 1) % 4];
        nib(c, GOLD, 5); sline(c, A[0], A[1], B[0], B[1]);
        marks(c, A, B, n + 1, '#1a1408');
      }
    }
    c.globalAlpha = d;
    c.font = '800 15px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
    c.fillStyle = GOLD; c.fillText(SAY[k], 308, 288);
    c.fillStyle = '#eef0ff'; c.fillText(kindOf(k).name, 308, 122);
    c.globalAlpha = 1;
  }
  var SAY = { none: 'no pairs at all', one: 'a trapezium', two: 'a parallelogram' };

  /* the key at the side: the three little shapes */
  function icon(c, id, x, y) {
    rect(c, BG, x - 16, y - 16, 32, 32);
    sign(c, id, x, y);
  }
  var effect = GG.dr.keyFx('Parallel sides?', KINDS, icon);

  /* ------------------------------------------------------------------ */
  var SET = GG.FourSides = GG.dr.kit('foursides', CARDS, KINDS, QS, RUN, HOLD, PER_DAY), order = SET.order, cardOf = SET.cardOf, kindOf = SET.kindOf;
  GG.pickTable(SET, {
    key: 'foursides', pre: 'qd', per: PER_DAY, order: order, qs: QS, facts: GG.FOUR_SIDE_FACTS, next: 'nextCard',
    intro: 'Parallel sides point the same way and never meet. A kite has no parallel sides, a trapezium has one pair, and a parallelogram, like a rectangle, a square or a rhombus, has two pairs.',
    q: 'How many pairs of parallel sides?',
    run: 'Watch the parallel sides\u2026', more: 'And a question about four-sided shapes:',
    at: 'the four-sided shape board'
  });
  GG.tableBase(SET, { label: ['SHAPES', 'four-sided shape board'], prompt: ['Tap to find the parallel sides', 'Tap to look at today\u2019s shape cards'], spot: [214, -1180, 300, 12, true, 2], key: 'foursides', pre: 'qd', hint: 'Near here there is a four-sided shape board. Does each shape have no parallel sides, one pair or two pairs?', wait: WAIT, qs: QS, cw: CW, ch: CH,
    /* a little dark board on a stand, with a gold parallelogram on it.
       Painted once */
    sprite: [50, 54, function (c) {
      GG.dr.stand(c);
      c.fillStyle = '#18202a'; c.fillRect(-18, -46, 36, 30);
      quad(c, 0, -31, 1, ICON.two, GOLD, '#fff4c0', 1.5);
    }], draw: ['qd-stage', GG.dr.scene(SET, 'screen-foursides', BG, '#eef0ff', '#f6f8ff', '#eef0ff', paintThing, board, label, SAY), effect, cardOf, order, kindOf, RUN, HOLD, 508, true] });
})(window.GG = window.GG || {});
