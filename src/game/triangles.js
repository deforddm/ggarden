/* Guin's Garden - v1.223: Equilateral, isosceles or scalene?

   A triangle board: on the left, one triangle, either drawn on squared
   paper with its sides or angles measured, or a thing shaped like one (a
   yield sign, a set square, a roof, a sail); on the right, a dark board
   with the same triangle drawn big. Each day three cards come up, one at
   a time, out of twelve, and she says which kind of triangle it is:
   equilateral (all three sides equal), isosceles (two sides equal) or
   scalene (no sides equal). Then the board marks it: equal sides get the
   same colour and the same number of little ticks, equal angles the same
   arcs, and each angle shows its size.
   Every fact was checked (December 2026):
   - OpenStax, Contemporary Mathematics, 10.3 "Triangles": an equilateral
     triangle has all three sides equal and all three angles equal; an
     isosceles triangle has two equal sides and two equal angles; in a
     scalene triangle all three sides are unequal; the sum of the interior
     angles equals 180 degrees; one angle of a right triangle measures 90
     degrees, and the side opposite the right angle is its longest side;
     the two angles at the base of an isosceles triangle are equal, a fact
     credited to Thales of Miletus.
   - CK-12, Geometry (LibreTexts K12), 4.4 "Isosceles Triangles": an
     isosceles triangle has at least two congruent sides, called the legs,
     and the other side is the base; its base angles are always congruent;
     if two angles in a triangle are congruent, the sides opposite them are
     congruent too.
   - US Federal Highway Administration, Manual on Uniform Traffic Control
     Devices (2009, revisions 1 and 2), section 2B.08: the YIELD sign shall
     be a downward-pointing equilateral triangle with a wide red border.
   Sparkles: 1 for each day's three, 1 more when all three were right, and
   1 for each of eight questions answered (one a day, after the three).
   Saved: Save.data.triangles = { days, right (days with all three right),
   best, day, got (that day's answers: card id -> kind id), gotDay, q,
   qDay, qId, hinted }. */
(function (GG) {
  'use strict';
  var label = GG.dr.pillFn('rgba(34,32,56,0.8)');
  var rect = GG.dr.rect, nib = GG.dr.nib, sline = GG.dr.sline;
  var clamp = GG.dr.clamp, ease = GG.dr.ease;
  var WAIT = 4545;
  var CW = 600, CH = 400;
  var PER_DAY = 3;
  var KINDS = [
    { id: 'equi', name: 'Equilateral', short: 'Equilateral', secret: 'All sides equal' },
    { id: 'iso', name: 'Isosceles', short: 'Isosceles', secret: 'Two sides equal' },
    { id: 'scal', name: 'Scalene', short: 'Scalene', secret: 'No sides equal' }
  ];
  /* each card's triangle as its three sides a, b and c (c along the bottom),
     its side labels and its angle labels, and whether it points down */
  var D = '\u00b0', S40 = Math.sin(Math.PI * 2 / 9), S60 = Math.sin(Math.PI / 3), S70 = Math.sin(Math.PI * 7 / 18), S80 = Math.sin(Math.PI * 4 / 9);
  var CARDS = [
    { id: 'sides4', k: 'equi', name: 'Three 4 cm sides', ask: 'A triangle whose three sides are each 4 cm long.',
      says: 'Equilateral! All three sides are the same length, 4 cm each.', s: [4, 4, 4], sl: ['4 cm', '4 cm', '4 cm'] },
    { id: 'angles60', k: 'equi', name: 'Three 60' + D + ' angles', ask: 'A triangle whose three angles are each 60' + D + '.',
      says: 'Equilateral! All three angles are equal, so all three sides are equal too.', s: [1, 1, 1], al: ['60' + D, '60' + D, '60' + D] },
    { id: 'yield', k: 'equi', name: 'A yield sign', ask: 'A US road sign that tells drivers to give way, with one corner pointing down.',
      says: 'Equilateral! In the United States, a yield sign must be a downward-pointing equilateral triangle.', s: [1, 1, 1], down: true },
    { id: 'straws', k: 'equi', name: 'Three equal straws', ask: 'Three straws, all the same length, joined at their ends.',
      says: 'Equilateral! Three equal sides always make an equilateral triangle.', s: [1, 1, 1] },
    { id: 'sides556', k: 'iso', name: 'Sides 5, 5 and 6 cm', ask: 'A triangle with sides of 5 cm, 5 cm and 6 cm.',
      says: 'Isosceles! Exactly two sides are the same length.', s: [5, 5, 6], sl: ['5 cm', '5 cm', '6 cm'] },
    { id: 'angles70', k: 'iso', name: 'Angles 70, 70, 40', ask: 'A triangle with angles of 70' + D + ', 70' + D + ' and 40' + D + '.',
      says: 'Isosceles! Two equal angles mean the two sides opposite them are equal too.', s: [S70, S70, S40], al: ['70' + D, '70' + D, '40' + D] },
    { id: 'set45', k: 'iso', name: 'A 45' + D + ' set square', ask: 'A set square for drawing, with corners of 45' + D + ', 45' + D + ' and 90' + D + '.',
      says: 'Isosceles! Its two 45' + D + ' angles are equal, so its two short sides are equal.', s: [Math.SQRT2, 1, 1] },
    { id: 'roof', k: 'iso', name: 'A pointed roof', ask: 'The front of a house\u2019s roof, whose two sloping sides are the same length.',
      says: 'Isosceles! The two sloping sides are its equal legs, and the bottom is its base.', s: [17, 17, 16] },
    { id: 'sides345', k: 'scal', name: 'Sides 3, 4 and 5 cm', ask: 'A triangle with sides of 3 cm, 4 cm and 5 cm.',
      says: 'Scalene! No two sides are the same length.', s: [5, 3, 4], sl: ['5 cm', '3 cm', '4 cm'] },
    { id: 'set30', k: 'scal', name: 'A 30' + D + ' set square', ask: 'A set square for drawing, with corners of 30' + D + ', 60' + D + ' and 90' + D + '.',
      says: 'Scalene! All three angles are different, so all three sides are different too.', s: [2, 1, Math.sqrt(3)] },
    { id: 'sail', k: 'scal', name: 'A boat\u2019s sail', ask: 'A boat\u2019s sail whose three edges are all different lengths.',
      says: 'Scalene! A triangle with three different sides is scalene.', s: [5, 5.6, 3] },
    { id: 'angles40', k: 'scal', name: 'Angles 40, 60, 80', ask: 'A triangle with angles of 40' + D + ', 60' + D + ' and 80' + D + '.',
      says: 'Scalene! No two angles are equal, so no two sides are equal.', s: [S40, S60, S80], al: ['40' + D, '60' + D, '80' + D] }
  ];
  var RUN = 3.6, HOLD = 2.4;
  var QS = [
    { id: 'sum', q: 'What do the three angles of a triangle add up to?',
      opts: ['180' + D, '90' + D, '360' + D], right: 0,
      why: 'The three angles inside any triangle always add up to 180' + D + '.' },
    { id: 'sixty', q: 'How big is each angle of an equilateral triangle?',
      opts: ['60' + D, '90' + D, '45' + D], right: 0,
      why: 'Its three angles are equal and add up to 180' + D + ', so each is 60' + D + '.' },
    { id: 'none', q: 'How many equal sides does a scalene triangle have?',
      opts: ['None', 'Two', 'Three'], right: 0,
      why: 'In a scalene triangle all three sides are different lengths.' },
    { id: 'two', q: 'Which kind of triangle has exactly two equal sides?',
      opts: ['Isosceles', 'Scalene', 'Equilateral'], right: 0,
      why: 'An isosceles triangle has two equal sides and two equal angles.' },
    { id: 'legs', q: 'What are the two equal sides of an isosceles triangle called?',
      opts: ['Its legs', 'Its arms', 'Its feet'], right: 0,
      why: 'The two equal sides are its legs, and the third side is its base.' },
    { id: 'yield', q: 'What shape is a yield sign in the United States?',
      opts: ['An equilateral triangle', 'A circle', 'A square'], right: 0,
      why: 'A US yield sign must be a downward-pointing equilateral triangle.' },
    { id: 'thales', q: 'Who is said to have known that an isosceles triangle\u2019s base angles are equal?',
      opts: ['Thales of Miletus', 'Isaac Newton', 'Charles Darwin'], right: 0,
      why: 'That the base angles of an isosceles triangle are equal is credited to Thales of Miletus, in ancient Greece.' },
    { id: 'long', q: 'Which side of a right triangle is the longest?',
      opts: ['The one opposite the right angle', 'The bottom side', 'Any of them'], right: 0,
      why: 'The side opposite the right angle is always the longest side of a right triangle.' }
  ];
  GG.TRIANGLE_FACTS = [
    'A triangle has three sides and three angles, and its three angles always add up to 180' + D + '.',
    'An equilateral triangle has all three sides equal and all three angles equal, so each angle is 60' + D + '.',
    'An isosceles triangle has two equal sides and two equal angles.',
    'In a scalene triangle, all three sides are different lengths.',
    'The two equal sides of an isosceles triangle are called its legs, and the third side is its base.',
    'The two angles at the base of an isosceles triangle are equal. This is credited to Thales of Miletus, a thinker in ancient Greece.',
    'If two angles of a triangle are equal, the sides opposite them are equal too.',
    'Some books count an equilateral triangle as a special isosceles triangle, because it has at least two equal sides.',
    'A right triangle has one angle of 90' + D + '. Its longest side is the one opposite the right angle.',
    'In the United States, a yield sign must be a downward-pointing equilateral triangle with a wide red border.'
  ];

  /* ---------- the pieces ---------- */
  /* the corners A, B (along the bottom) and C from the sides a, b and c */
  function tri(s) {
    var a = s[0], b = s[1], c = s[2], x = (b * b + c * c - a * a) / (2 * c);
    return [[0, 0], [c, 0], [x, -Math.sqrt(Math.max(0, b * b - x * x))]];
  }
  /* the corners fitted into a w by h box centred at cx, cy */
  function fit(P, cx, cy, w, h, down) {
    var x0 = Math.min(P[0][0], P[1][0], P[2][0]), x1 = Math.max(P[0][0], P[1][0], P[2][0]), y0 = P[2][1], s = Math.min(w / (x1 - x0), h / -y0);
    return P.map(function (p) { return [cx + (p[0] - (x0 + x1) / 2) * s, cy + (down ? -1 : 1) * (p[1] - y0 / 2) * s]; });
  }
  function path(c, Q) { c.beginPath(); c.moveTo(Q[0][0], Q[0][1]); c.lineTo(Q[1][0], Q[1][1]); c.lineTo(Q[2][0], Q[2][1]); c.closePath(); }
  /* a point d px from corner i, towards the middle (or away from it, d < 0, for a side's midpoint) */
  function inward(Q, i, d) {
    var mx = (Q[0][0] + Q[1][0] + Q[2][0]) / 3, my = (Q[0][1] + Q[1][1] + Q[2][1]) / 3, p = Q[i], dx = mx - p[0], dy = my - p[1], n = Math.sqrt(dx * dx + dy * dy) || 1;
    return [p[0] + dx / n * d, p[1] + dy / n * d];
  }
  /* the middle of side i, moved d px out (more for a steep side, as a word is wider than it is tall) */
  function sideMid(Q, i, d) {
    var p = Q[(i + 1) % 3], q = Q[(i + 2) % 3], mx = (Q[0][0] + Q[1][0] + Q[2][0]) / 3, my = (Q[0][1] + Q[1][1] + Q[2][1]) / 3, x = (p[0] + q[0]) / 2, y = (p[1] + q[1]) / 2, dx = x - mx, dy = y - my, n = Math.sqrt(dx * dx + dy * dy) || 1;
    d += 12 * Math.abs(q[1] - p[1]) / (Math.sqrt((q[0] - p[0]) * (q[0] - p[0]) + (q[1] - p[1]) * (q[1] - p[1])) || 1);
    return [x + dx / n * d, y + dy / n * d];
  }
  function word(c, t, x, y, col) { GG.dr.cfont(c, '800 15px Nunito, sans-serif'); c.fillStyle = col || '#2a3a5a'; c.fillText(t, x, y); }
  function paper(c) {
    rect(c, '#f6f8fb', 20, 56, 180, 244); nib(c, '#dfe7f0', 1);
    for (var x = 30; x < 200; x += 14) sline(c, x, 56, x, 300);
    for (var y = 66; y < 300; y += 14) sline(c, 20, y, 200, y);
  }
  /* a measured triangle on squared paper */
  function drawn(c, C) {
    paper(c);
    var Q = fit(tri(C.s), 110, 176, C.sl ? 88 : 140, 150, false), i;
    c.fillStyle = 'rgba(90,120,200,0.12)'; path(c, Q); c.fill();
    nib(c, '#3a4a6a', 3); c.lineJoin = 'round'; path(c, Q); c.stroke();
    for (i = 0; i < 3; i++) {
      if (C.sl) { var m = sideMid(Q, i, 12); word(c, C.sl[i], m[0], m[1]); }
      if (C.al) { var p = inward(Q, i, 32); word(c, C.al[i], p[0], p[1]); }
    }
  }
  function setSquare(c, C, col) {
    paper(c);
    var Q = fit(tri(C.s), 110, 176, 140, 170, false);
    c.fillStyle = col; path(c, Q); c.fill(); nib(c, 'rgba(40,50,70,0.6)', 2); path(c, Q); c.stroke();
    var I = [inward(Q, 0, 44), inward(Q, 1, 34), inward(Q, 2, 34)];
    c.fillStyle = '#f6f8fb'; c.beginPath(); c.moveTo(I[0][0], I[0][1]); c.lineTo(I[1][0], I[1][1]); c.lineTo(I[2][0], I[2][1]); c.closePath(); c.fill();
    nib(c, 'rgba(40,50,70,0.5)', 1.5); for (var k = 0; k < 9; k++) { var t = 0.1 + k * 0.1, x = Q[0][0] + (Q[1][0] - Q[0][0]) * t, y = Q[0][1] + (Q[1][1] - Q[0][1]) * t; sline(c, x, y, x, y - (k % 2 ? 5 : 9)); }
  }
  var THINGS = {
    yield: function (c) {
      rect(c, '#cfe6f6', 20, 56, 180, 244); rect(c, '#8ac06a', 20, 262, 180, 38);
      rect(c, '#8a8a90', 106, 170, 8, 110);
      var Q = fit(tri([1, 1, 1]), 110, 128, 130, 113, true);
      c.fillStyle = '#d0283a'; path(c, Q); c.fill();
      var R = fit(tri([1, 1, 1]), 110, 120, 76, 66, true);
      c.fillStyle = '#ffffff'; path(c, R); c.fill();
      GG.dr.cfont(c, '900 16px Nunito, sans-serif'); c.fillStyle = '#d0283a'; c.fillText('YIELD', 110, 104);
    },
    straws: function (c) {
      rect(c, '#fbf4e8', 20, 56, 180, 244);
      var Q = fit(tri([1, 1, 1]), 110, 182, 140, 122, false), cols = ['#e05a5a', '#4a9ad0', '#5ab05a'];
      c.lineCap = 'round';
      for (var i = 0; i < 3; i++) { var p = Q[(i + 1) % 3], q = Q[(i + 2) % 3]; nib(c, cols[i], 9); sline(c, p[0], p[1], q[0], q[1]); nib(c, 'rgba(255,255,255,0.6)', 2); sline(c, p[0], p[1] - 2, q[0], q[1] - 2); }
    },
    set45: function (c, C) { setSquare(c, C, 'rgba(90,190,140,0.7)'); },
    set30: function (c, C) { setSquare(c, C, 'rgba(240,150,70,0.7)'); },
    roof: function (c) {
      rect(c, '#cfe6f6', 20, 56, 180, 244); rect(c, '#8ac06a', 20, 270, 180, 30);
      rect(c, '#e8d4b0', 46, 196, 128, 76);
      var Q = fit(tri([17, 17, 16]), 110, 150, 160, 112, false);
      c.fillStyle = '#b04a3a'; path(c, Q); c.fill();
      rect(c, '#7a5232', 96, 228, 28, 44); rect(c, '#bfe0f4', 60, 212, 26, 22); rect(c, '#bfe0f4', 134, 212, 26, 22);
    },
    sail: function (c) {
      rect(c, '#cfe6f6', 20, 56, 180, 244); rect(c, '#4a8ac0', 20, 250, 180, 50);
      c.fillStyle = '#8a5a3a'; c.beginPath(); c.moveTo(48, 236); c.lineTo(172, 236); c.lineTo(156, 258); c.lineTo(64, 258); c.closePath(); c.fill();
      rect(c, '#6a4a2a', 90, 76, 5, 162);
      c.fillStyle = '#ffffff'; c.beginPath(); c.moveTo(96, 80); c.lineTo(96, 228); c.lineTo(170, 228); c.closePath(); c.fill();
      nib(c, 'rgba(60,80,110,0.4)', 1.5); c.stroke();
    }
  };
  function paintThing(c, C) {
    rect(c, '#fbf8f2', 20, 56, 180, 244);
    c.save(); c.beginPath(); c.rect(20, 56, 180, 244); c.clip();
    if (THINGS[C.id]) THINGS[C.id](c, C); else drawn(c, C);
    c.restore();
    nib(c, 'rgba(60,70,80,0.2)', 1.5); c.strokeRect(20, 56, 180, 244);
  }

  /* the board: the triangle drawn big, then marked */
  var BX0 = 214, BX1 = 402, BY0 = 56, BY1 = 300;
  var MARK = ['#ffd84a', '#5ad0e0', '#ff8ab0'];
  /* which sides (and which angles, opposite them) are equal: a group
     number for each, 0 for the first */
  function groups(s) {
    var g = [0, 1, 2], n = [0, 0, 0], i, same = function (i, j) { return Math.abs(s[i] - s[j]) < 0.01 * Math.max(s[i], s[j]); };
    if (same(0, 1)) g[1] = 0;
    if (same(0, 2)) g[2] = 0; else if (same(1, 2)) g[2] = g[1];
    for (i = 0; i < 3; i++) n[g[i]]++;
    /* the biggest group of equal sides first, so it has one tick */
    var ids = [0, 1, 2].filter(function (k) { return n[k]; }).sort(function (a, b) { return n[b] - n[a] || a - b; });
    return g.map(function (k) { return ids.indexOf(k); });
  }
  function ticks(c, p, q, n, col) {
    var mx = (p[0] + q[0]) / 2, my = (p[1] + q[1]) / 2, dx = q[0] - p[0], dy = q[1] - p[1], L = Math.sqrt(dx * dx + dy * dy) || 1, ux = dx / L, uy = dy / L;
    nib(c, col, 3); c.lineCap = 'round';
    for (var j = 0; j < n; j++) { var o = (j - (n - 1) / 2) * 7, x = mx + ux * o, y = my + uy * o; sline(c, x - uy * 9, y + ux * 9, x + uy * 9, y - ux * 9); }
  }
  /* each corner's angle in degrees, to the nearest one, or to a tenth
     where whole ones would not add up to 180 */
  function degrees(s) {
    var A = [0, 1, 2].map(function (i) { var a = s[i], b = s[(i + 1) % 3], c = s[(i + 2) % 3]; return Math.acos(clamp((b * b + c * c - a * a) / (2 * b * c), -1, 1)) * 180 / Math.PI; });
    var R = A.map(Math.round);
    if (R[0] + R[1] + R[2] === 180) return R;
    return A.map(function (a) { return Math.round(a * 10) / 10; });
  }
  function angleAt(Q, i) {
    var p = Q[i], a = Q[(i + 1) % 3], b = Q[(i + 2) % 3];
    return [Math.atan2(a[1] - p[1], a[0] - p[0]), Math.atan2(b[1] - p[1], b[0] - p[0])];
  }
  function board(c, C, e) {
    /* the board and its dots, painted once */
    GG.dr.still(c, 'screen-triangles', 'board', 'dots', TT._dpr || 1, BX0, BY0, BX1 - BX0, BY1 - BY0, function (e2) {
      rect(e2, '#2a2838', BX0, BY0, BX1 - BX0, BY1 - BY0);
      e2.fillStyle = 'rgba(255,255,255,0.08)'; e2.beginPath();
      for (var gx = BX0 + 12; gx < BX1; gx += 16) for (var gy = BY0 + 12; gy < BY1; gy += 16) { e2.moveTo(gx + 1.2, gy); e2.arc(gx, gy, 1.2, 0, Math.PI * 2); }
      e2.fill();
    });
    var Q = fit(tri(C.s), 308, 180, 112, 160, C.down), G = groups(C.s), i;
    nib(c, '#e8ecf4', 3); c.lineJoin = 'round'; path(c, Q); c.stroke();
    if (e <= 0) return;
    var DEG = degrees(C.s);
    for (i = 0; i < 3; i++) {
      var f = clamp(e * 3 - i * 0.5, 0, 1); if (f <= 0) continue;
      var p = Q[(i + 1) % 3], q = Q[(i + 2) % 3], col = MARK[G[i]];
      c.save(); c.globalAlpha = f; nib(c, col, 5); sline(c, p[0], p[1], q[0], q[1]);
      ticks(c, p, q, G[i] + 1, '#ffffff');
      /* the angle opposite this side, with its arcs and its size */
      var A = angleAt(Q, i), r = 22, a0 = A[0], a1 = A[1];
      if (Math.abs(a1 - a0) > Math.PI) { if (a1 > a0) a0 += Math.PI * 2; else a1 += Math.PI * 2; }
      nib(c, col, 2.5);
      for (var j = 0; j <= G[i]; j++) { c.beginPath(); c.arc(Q[i][0], Q[i][1], r + j * 6, Math.min(a0, a1), Math.max(a0, a1)); c.stroke(); }
      /* its size just outside the corner, clear of the arcs */
      var w = inward(Q, i, -20);
      word(c, DEG[i] + D, w[0], w[1], '#ffffff');
      c.restore();
    }
  }

  /* draws a card's picture; t is the time into the run (0 before) */
  var SAY = { equi: 'all three sides equal', iso: 'two sides equal', scal: 'no sides equal' };
  function scene(c, C, t, play) {
    GG.dr.frame(c, '#2a2838', '#e4e6f0', true);
    GG.dr.backdrop(c, '#eeeef6', '#e2e2ee');
    GG.dr.still(c, 'screen-triangles', 'thing', C.id, TT._dpr || 1, 18, 54, 184, 248, function (e2) { paintThing(e2, C); });
    board(c, C, play ? ease(clamp((t - 0.4) / 1.8, 0, 1)) : 0);
    if (play) GG.dr.lateLabel(c, label, t, SAY[C.k], 110, 318);
    c.restore();
  }

  /* the key at the side: a little triangle of each kind with its equal sides marked */
  var ICON = { equi: [1, 1, 1], iso: [1.15, 1.15, 0.7], scal: [0.9, 1.2, 1] };
  function icon(c, id, x, y) {
    c.save();
    rect(c, '#2a2838', x - 16, y - 16, 32, 32);
    var Q = fit(tri(ICON[id]), x, y + 1, 24, 22, false), G = groups(ICON[id]);
    nib(c, '#e8ecf4', 2); c.lineJoin = 'round'; path(c, Q); c.stroke();
    for (var i = 0; i < 3; i++) { var p = Q[(i + 1) % 3], q = Q[(i + 2) % 3]; nib(c, MARK[G[i]], 2.5); sline(c, p[0], p[1], q[0], q[1]); }
    c.restore();
  }
  var effect = GG.dr.keyFx('Which triangle?', KINDS, icon);

  /* ------------------------------------------------------------------ */
  var TT = GG.Triangles = GG.dr.kit('triangles', CARDS, KINDS, QS, RUN, HOLD, PER_DAY), order = TT.order, cardOf = TT.cardOf, kindOf = TT.kindOf;
  GG.pickTable(TT, {
    key: 'triangles', pre: 'tt', per: PER_DAY, order: order, qs: QS, facts: GG.TRIANGLE_FACTS, next: 'nextCard',
    intro: 'Every triangle has three sides. If all three are equal it is equilateral, if two are equal it is isosceles, and if none are equal it is scalene.',
    q: 'Is it an equilateral, an isosceles or a scalene triangle?',
    run: 'Watch it measured\u2026', more: 'And a question about triangles:',
    at: 'the triangle board'
  });
  GG.tableBase(TT, { label: ['TRIANGLES', 'triangle board'], prompt: ['Tap to find out about kinds of triangle', 'Tap to look at today\u2019s triangle cards'], spot: [150, -300, -1180, 7, true, 2], key: 'triangles', pre: 'tt', hint: 'Near here there is a triangle board. Is each one an equilateral, an isosceles or a scalene triangle?', wait: WAIT, qs: QS, cw: CW, ch: CH,
    /* three little triangles on a board on a stand. Painted once */
    sprite: [50, 54, function (c) {
      GG.dr.stand(c);
      c.fillStyle = '#2a2838'; c.fillRect(-18, -46, 36, 30);
      c.strokeStyle = '#ffd84a'; c.lineWidth = 2; c.lineJoin = 'round';
      c.beginPath(); c.moveTo(-15, -21); c.lineTo(-5, -21); c.lineTo(-10, -30); c.closePath(); c.stroke();
      c.strokeStyle = '#5ad0e0'; c.beginPath(); c.moveTo(-2, -21); c.lineTo(6, -21); c.lineTo(2, -42); c.closePath(); c.stroke();
      c.strokeStyle = '#ff8ab0'; c.beginPath(); c.moveTo(8, -21); c.lineTo(16, -21); c.lineTo(9, -33); c.closePath(); c.stroke();
    }], draw: ['tt-stage', scene, effect, cardOf, order, kindOf, RUN, HOLD, 508, true] });
})(window.GG = window.GG || {});
