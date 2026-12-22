/* Guin's Garden - v1.227: Acute, right or obtuse?

   An angle board: on the left, an angle in something she knows, like the
   hands of a clock, a corner of a yield sign or a square tile, or just an
   angle with its size written by it; on the right, its two lines on a
   dark board. Each day three cards come up, one at a time, out of twelve,
   and she says what kind of angle it is: acute (less than a right angle),
   right (exactly 90°) or obtuse (between 90° and 180°). Then a protractor
   fades in over it, an arc sweeps round from the first line to the second
   and its size shows, beside a dashed line at 90° to measure against.
   Every fact was checked (December 2026):
   - OpenStax, Contemporary Mathematics, 10.2 Angles: an acute angle is any
     angle whose measure is less than 90°, a right angle measures 90°, an
     obtuse angle is any angle whose measure is between 90° and 180°, and a
     straight angle measures 180°; 360 is the number of degrees in one
     complete rotation, said to have been chosen by Babylonian astronomers
     partly as it is close to the number of days in a year; a protractor
     measures angles (its centre on the corner, its straight bottom along
     one line, and the measure read where the other line crosses its
     marks); two angles are complementary if they add up to 90° and
     supplementary if they add up to 180°; when two lines cross, the
     opposite (vertical) angles are equal.
   - OpenStax, Contemporary Mathematics, 10.1 Points, Lines, and Planes:
     parallel lines lie in the same plane but never meet; two lines that
     meet at a 90° angle are perpendicular; a right angle is shown with a
     little square.
   - OpenStax, Contemporary Mathematics, 10.4 Polygons, Perimeter, and
     Circumference: the interior angles of a polygon with n sides add up to
     (n - 2) x 180°, and each interior angle of a regular octagon is 135°
     (so each of a regular hexagon's is 4 x 180° / 6 = 120°).
   - The clock: 12 hour marks share the 360° of a whole turn, 30° apart.
   - The yield sign and the set square, as at the triangle board
     (triangles.js): an equilateral triangle's angles are each 60°, and a
     set square with two equal sides has angles of 45°, 45° and 90°.
   Sparkles: 1 for each day's three, 1 more when all three were right, and
   1 for each of eight questions answered (one a day, after the three).
   Saved: Save.data.angles = { days, right (days with all three right),
   best, day, got (that day's answers: card id -> kind id), gotDay, q,
   qDay, qId, hinted }. */
(function (GG) {
  'use strict';
  var label = GG.dr.pillFn('rgba(24,34,48,0.8)');
  var rect = GG.dr.rect, nib = GG.dr.nib, sline = GG.dr.sline;
  var clamp = GG.dr.clamp, ease = GG.dr.ease, circ = GG.dr.circ;
  var WAIT = 4665;
  var CW = 600, CH = 400;
  var PER_DAY = 3;
  var KINDS = [
    { id: 'acute', name: 'Acute', short: 'Acute', secret: 'Less than 90\u00b0' },
    { id: 'right', name: 'Right', short: 'Right', secret: 'Exactly 90\u00b0' },
    { id: 'obtuse', name: 'Obtuse', short: 'Obtuse', secret: '90\u00b0 to 180\u00b0' }
  ];
  /* a: the angle, in degrees */
  var CARDS = [
    { id: 'clock1', k: 'acute', a: 30, name: 'One o\u2019clock', ask: 'The hands of a clock at one o\u2019clock.',
      says: 'Acute! The 12 hour marks share a whole turn of 360\u00b0, so they are 30\u00b0 apart, and the hands make 30\u00b0.' },
    { id: 'yield', k: 'acute', a: 60, name: 'A yield sign corner', ask: 'One corner of a yield sign, a triangle with three equal sides.',
      says: 'Acute! A triangle with three equal sides has three equal angles of 60\u00b0.' },
    { id: 'deg89', k: 'acute', a: 89, name: 'An angle of 89\u00b0', ask: 'An angle that measures 89\u00b0.',
      says: 'Acute! It is just 1\u00b0 short of a right angle, and any angle less than 90\u00b0 is acute.' },
    { id: 'setsq', k: 'acute', a: 45, name: 'A set square\u2019s tip', ask: 'The pointed corner of a set square with two equal sides.',
      says: 'Acute! That set square has two 45\u00b0 corners and one right angle.' },
    { id: 'clock3', k: 'right', a: 90, name: 'Three o\u2019clock', ask: 'The hands of a clock at three o\u2019clock.',
      says: 'Right! Three 30\u00b0 steps round the clock make 90\u00b0, a right angle.' },
    { id: 'plus', k: 'right', a: 90, name: 'A plus sign', ask: 'Where the two lines of a plus sign cross.',
      says: 'Right! Lines that meet at 90\u00b0 are called perpendicular, and they make four right angles.' },
    { id: 'square', k: 'right', a: 90, name: 'A square\u2019s corner', ask: 'A corner of a square tile.',
      says: 'Right! Every corner of a square is a right angle. A little square drawn in a corner shows it.' },
    { id: 'quarter', k: 'right', a: 90, name: 'A quarter turn', ask: 'A dial turned a quarter of the way round, from pointing up to pointing sideways.',
      says: 'Right! A whole turn is 360\u00b0, so a quarter turn is 90\u00b0.' },
    { id: 'clock5', k: 'obtuse', a: 150, name: 'Five o\u2019clock', ask: 'The hands of a clock at five o\u2019clock.',
      says: 'Obtuse! Five 30\u00b0 steps make 150\u00b0, more than 90\u00b0 and less than 180\u00b0.' },
    { id: 'octagon', k: 'obtuse', a: 135, name: 'An octagon\u2019s corner', ask: 'A corner of a regular octagon, a shape with eight equal sides.',
      says: 'Obtuse! Each corner of a regular octagon measures 135\u00b0.' },
    { id: 'deg91', k: 'obtuse', a: 91, name: 'An angle of 91\u00b0', ask: 'An angle that measures 91\u00b0.',
      says: 'Obtuse! It is just 1\u00b0 more than a right angle, and any angle between 90\u00b0 and 180\u00b0 is obtuse.' },
    { id: 'hexagon', k: 'obtuse', a: 120, name: 'A hexagon\u2019s corner', ask: 'A corner of a regular hexagon, a shape with six equal sides.',
      says: 'Obtuse! Its six corners add up to 720\u00b0, so each one is 120\u00b0.' }
  ];
  var RUN = 3.6, HOLD = 2.4;
  var QS = [
    { id: 'ninety', q: 'How many degrees are there in a right angle?',
      opts: ['90\u00b0', '180\u00b0', '45\u00b0'], right: 0,
      why: 'A right angle measures exactly 90\u00b0.' },
    { id: 'straight', q: 'What is an angle of exactly 180\u00b0 called?',
      opts: ['A straight angle', 'A right angle', 'An obtuse angle'], right: 0,
      why: 'An angle of 180\u00b0 is a straight angle: its two lines make one straight line.' },
    { id: 'turn', q: 'How many degrees are there in one whole turn?',
      opts: ['360\u00b0', '100\u00b0', '180\u00b0'], right: 0,
      why: 'One whole turn is 360\u00b0. The number may have been chosen as it is close to the number of days in a year.' },
    { id: 'perp', q: 'What are lines that meet at a right angle called?',
      opts: ['Perpendicular', 'Parallel', 'Diagonal'], right: 0,
      why: 'Two lines that meet at 90\u00b0 are perpendicular.' },
    { id: 'para', q: 'What are lines that never meet called?',
      opts: ['Parallel', 'Perpendicular', 'Crossing'], right: 0,
      why: 'Parallel lines go the same way and never meet.' },
    { id: 'tool', q: 'Which tool measures angles?',
      opts: ['A protractor', 'A thermometer', 'A stopwatch'], right: 0,
      why: 'A protractor measures angles. Put its centre on the corner, and read where the second line crosses its marks.' },
    { id: 'comp', q: 'What are two angles that add up to 90\u00b0 called?',
      opts: ['Complementary', 'Supplementary', 'Straight'], right: 0,
      why: 'Two angles that add up to 90\u00b0 are complementary. Two that add up to 180\u00b0 are supplementary.' },
    { id: 'mark', q: 'What shows that an angle is a right angle?',
      opts: ['A little square in the corner', 'A dot', 'A wavy line'], right: 0,
      why: 'A little square drawn in the corner shows that an angle is a right angle.' }
  ];
  GG.ANGLES_FACTS = [
    'Angles are measured in degrees (\u00b0). One whole turn is 360\u00b0.',
    'An acute angle measures less than 90\u00b0.',
    'A right angle measures exactly 90\u00b0. A little square drawn in its corner shows it.',
    'An obtuse angle measures between 90\u00b0 and 180\u00b0.',
    'A straight angle measures 180\u00b0: its two lines make one straight line.',
    'Lines that meet at 90\u00b0 are perpendicular. Lines that never meet are parallel.',
    'A protractor measures angles: its centre goes on the corner and its straight edge along one line, and the size is read where the other line crosses its marks.',
    'Two angles that add up to 90\u00b0 are complementary. Two that add up to 180\u00b0 are supplementary.',
    'When two lines cross, the angles opposite each other are equal.',
    'It is said that Babylonian astronomers chose 360 for a whole turn, partly because it is close to the number of days in a year.',
    'The 12 hour marks on a clock are 30\u00b0 apart, as 12 times 30\u00b0 is 360\u00b0.',
    'Each corner of a regular octagon, a shape with eight equal sides, measures 135\u00b0.'
  ];

  /* ---------- the things on the left, painted once ---------- */
  var TAU = Math.PI * 2, GOLD = '#ffd84a', R2D = Math.PI / 180;
  function paper(c) { rect(c, '#f6f2e6', 18, 54, 184, 248); c.fillStyle = 'rgba(80,120,160,0.12)'; for (var y = 70; y < 302; y += 16) c.fillRect(18, y, 184, 1); }
  /* a gold arc in a corner at x, y between the directions a0 and a1 */
  function mark(c, x, y, a0, a1, r) { nib(c, GOLD, 4); c.beginPath(); c.arc(x, y, r || 22, a0, a1); c.stroke(); }
  /* a regular shape with n sides round x, y, one corner at angle t */
  function poly(c, x, y, r, n, t) { c.beginPath(); for (var i = 0; i < n; i++) { var a = t + i * TAU / n; c[i ? 'lineTo' : 'moveTo'](x + Math.cos(a) * r, y + Math.sin(a) * r); } c.closePath(); }
  function clock(c, h) {
    var x = 110, y = 178, r = 72, i;
    c.fillStyle = '#e8eef4'; circ(c, x, y, r + 8); c.fillStyle = '#ffffff'; circ(c, x, y, r);
    nib(c, '#2a3440', 3);
    for (i = 0; i < 12; i++) { var a = i * TAU / 12; sline(c, x + Math.cos(a) * (r - 4), y + Math.sin(a) * (r - 4), x + Math.cos(a) * (r - 13), y + Math.sin(a) * (r - 13)); }
    var ha = -Math.PI / 2 + h * TAU / 12;
    mark(c, x, y, -Math.PI / 2, ha, 26);
    nib(c, '#1a222c', 5); sline(c, x, y, x, y - r + 14);
    nib(c, '#1a222c', 7); sline(c, x, y, x + Math.cos(ha) * (r - 30), y + Math.sin(ha) * (r - 30));
    c.fillStyle = '#c0392b'; circ(c, x, y, 5);
  }
  function paintThing(c, C) {
    c.lineCap = 'round'; c.lineJoin = 'round';
    var id = C.id;
    if (id === 'clock1' || id === 'clock3' || id === 'clock5') {
      rect(c, '#dfe8e0', 18, 54, 184, 248); clock(c, +id.slice(5));
    } else if (id === 'yield') {
      rect(c, '#cfe4f0', 18, 54, 184, 248); nib(c, '#8a8a8a', 8); sline(c, 110, 210, 110, 302);
      c.fillStyle = '#c0392b'; poly(c, 110, 140, 84, 3, Math.PI / 2); c.fill();
      c.fillStyle = '#ffffff'; poly(c, 110, 140, 56, 3, Math.PI / 2); c.fill();
      /* the top left corner, marked */
      var cx = 110 + Math.cos(Math.PI / 2 + TAU / 3) * 84, cy = 140 + Math.sin(Math.PI / 2 + TAU / 3) * 84;
      mark(c, cx, cy, 0, Math.PI / 3, 24);
    } else if (id === 'deg89' || id === 'deg91') {
      paper(c);
      var A = C.a * R2D, ox = 70, oy = 250;
      nib(c, '#2a3440', 4); sline(c, ox, oy, ox + 120, oy); sline(c, ox, oy, ox + Math.cos(-A) * 150, oy + Math.sin(-A) * 150);
      mark(c, ox, oy, -A, 0, 28);
      c.fillStyle = '#2a3440'; c.font = '800 26px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
      c.fillText(C.a + '\u00b0', ox + 66, oy - 52);
    } else if (id === 'setsq') {
      rect(c, '#e4e0d4', 18, 54, 184, 248);
      c.fillStyle = 'rgba(120,180,210,0.75)'; c.beginPath(); c.moveTo(40, 270); c.lineTo(180, 270); c.lineTo(40, 130); c.closePath(); c.fill();
      c.fillStyle = '#e4e0d4'; c.beginPath(); c.moveTo(64, 248); c.lineTo(122, 248); c.lineTo(64, 190); c.closePath(); c.fill();
      nib(c, '#3a6a8a', 2); c.beginPath(); c.moveTo(40, 270); c.lineTo(180, 270); c.lineTo(40, 130); c.closePath(); c.stroke();
      nib(c, '#3a6a8a', 1.5); for (var t = 48; t < 176; t += 8) sline(c, t, 270, t, t % 40 === 0 ? 262 : 266);
      mark(c, 180, 270, Math.PI, Math.PI * 1.25, 30);
    } else if (id === 'plus') {
      rect(c, '#2a6a4a', 18, 54, 184, 248);
      c.fillStyle = '#ffffff'; c.fillRect(96, 104, 28, 152); c.fillRect(34, 166, 152, 28);
      nib(c, GOLD, 3); c.strokeRect(124, 194, 18, 18);
    } else if (id === 'square') {
      rect(c, '#d8d2c4', 18, 54, 184, 248);
      c.fillStyle = '#4a8ac0'; c.fillRect(46, 114, 128, 128);
      c.fillStyle = '#6aa4d4'; c.fillRect(58, 126, 104, 104);
      nib(c, GOLD, 4); c.strokeRect(46, 214, 28, 28);
    } else if (id === 'quarter') {
      rect(c, '#e6e2f0', 18, 54, 184, 248);
      c.fillStyle = '#5a5a6a'; circ(c, 110, 180, 66); c.fillStyle = '#7a7a8c'; circ(c, 110, 180, 56);
      c.fillStyle = 'rgba(255,255,255,0.35)'; c.beginPath(); c.moveTo(110, 180); c.lineTo(110, 124); c.lineTo(166, 180); c.closePath(); c.fill();
      nib(c, '#ffffff', 6); sline(c, 110, 180, 160, 180);
      nib(c, 'rgba(255,255,255,0.5)', 4); c.setLineDash([6, 6]); sline(c, 110, 180, 110, 128); c.setLineDash([]);
      mark(c, 110, 180, -Math.PI / 2, 0, 84);
      c.fillStyle = GOLD; c.beginPath(); c.moveTo(196, 180); c.lineTo(186, 168); c.lineTo(182, 186); c.closePath(); c.fill();
    } else {
      /* a tile with 8 or 6 equal sides, one corner marked */
      var n = id === 'octagon' ? 8 : 6, r = 76, t0 = n === 8 ? Math.PI / 8 : 0;
      rect(c, '#e8e4dc', 18, 54, 184, 248);
      c.fillStyle = n === 8 ? '#3a8a80' : '#e0a83a'; poly(c, 110, 180, r, n, t0); c.fill();
      c.fillStyle = n === 8 ? '#4aa096' : '#ecbc54'; poly(c, 110, 180, r - 12, n, t0); c.fill();
      var px = 110 + Math.cos(t0 + Math.PI) * r, py = 180 + Math.sin(t0 + Math.PI) * r, ia = (n - 2) * Math.PI / n, mid = t0;   // the inside of that corner points back at the middle
      /* (a pale wedge and a dark arc, as gold would not show on the tile) */
      c.fillStyle = 'rgba(255,255,255,0.55)'; c.beginPath(); c.moveTo(px, py); c.arc(px, py, 30, mid - ia / 2, mid + ia / 2); c.closePath(); c.fill();
      nib(c, '#1f2a38', 4); c.beginPath(); c.arc(px, py, 30, mid - ia / 2, mid + ia / 2); c.stroke();
    }
  }

  /* ---------- the board on the right: the angle's two lines, then the protractor ---------- */
  var BX0 = 214, BX1 = 402, BY0 = 56, BY1 = 300, OX = 308, OY = 236, PR = 84, BG = '#1f2a38';
  var KCOL = { acute: '#5ab0f0', right: GOLD, obtuse: '#f08a4a' };
  function board(c, C, e) {
    var A = C.a * R2D, i;
    GG.dr.still(c, 'screen-angles', 'board', 'dots', AN._dpr || 1, BX0, BY0, BX1 - BX0, BY1 - BY0, function (e2) {
      rect(e2, BG, BX0, BY0, BX1 - BX0, BY1 - BY0);
      e2.fillStyle = 'rgba(255,255,255,0.06)';
      for (var gx = BX0 + 12; gx < BX1; gx += 16) for (var gy = BY0 + 12; gy < BY1; gy += 16) e2.fillRect(gx - 1, gy - 1, 2, 2);
    });
    c.lineCap = 'round';
    if (e > 0) {
      var a = clamp(e * 3, 0, 1), s = ease(clamp(e * 2 - 0.3, 0, 1));
      c.globalAlpha = a;
      /* the protractor: a see-through half circle with its marks every 10 degrees */
      c.fillStyle = 'rgba(200,230,255,0.16)'; c.beginPath(); c.moveTo(OX + PR, OY); c.arc(OX, OY, PR, 0, -Math.PI, true); c.closePath(); c.fill();
      var ticks = new Path2D();
      for (i = 0; i <= 180; i += 10) { var u = -i * R2D, l = i % 30 === 0 ? 12 : 6; ticks.moveTo(OX + Math.cos(u) * PR, OY + Math.sin(u) * PR); ticks.lineTo(OX + Math.cos(u) * (PR - l), OY + Math.sin(u) * (PR - l)); }
      nib(c, 'rgba(220,240,255,0.7)', 1.5); c.stroke(ticks); c.beginPath(); c.arc(OX, OY, PR, 0, -Math.PI, true); c.stroke();
      /* the right angle to measure against */
      nib(c, 'rgba(255,255,255,0.45)', 2); c.setLineDash([5, 6]); sline(c, OX, OY, OX, OY - PR - 14); c.setLineDash([]);
      /* the arc sweeping round to the second line, in the kind's colour */
      var col = KCOL[C.k];
      c.fillStyle = col; c.globalAlpha = a * 0.3; c.beginPath(); c.moveTo(OX, OY); c.arc(OX, OY, 46, 0, -A * s, true); c.closePath(); c.fill();
      c.globalAlpha = a; nib(c, col, 4); c.beginPath(); c.arc(OX, OY, 46, 0, -A * s, true); c.stroke();
      if (C.k === 'right' && s > 0.95) { nib(c, GOLD, 3); c.strokeRect(OX, OY - 18, 18, 18); }
    }
    /* the angle's two lines, from the corner */
    nib(c, '#ffffff', 4); c.globalAlpha = 1;
    sline(c, OX, OY, OX + PR + 10, OY); sline(c, OX, OY, OX + Math.cos(-A) * (PR + 10), OY + Math.sin(-A) * (PR + 10));
    c.fillStyle = '#ffffff'; circ(c, OX, OY, 4);
    if (e > 0.55) {
      /* its size, once the arc is round */
      c.globalAlpha = clamp((e - 0.55) / 0.2, 0, 1);
      var m = -A / 2, tx = OX + Math.cos(m) * 66, ty = OY + Math.sin(m) * 66;
      if (C.a > 160) { tx = OX; ty = OY - 66; }
      c.font = '800 18px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
      c.fillStyle = 'rgba(0,0,0,0.55)'; c.fillRect(tx - 24, ty - 12, 48, 24);
      c.fillStyle = KCOL[C.k]; c.fillText(C.a + '\u00b0', tx, ty + 1);
      c.globalAlpha = 1;
    }
  }

  /* draws a card's picture; t is the time into the run (0 before) */
  var SAY = { acute: 'less than 90\u00b0', right: 'exactly 90\u00b0', obtuse: 'between 90\u00b0 and 180\u00b0' };
  function scene(c, C, t, play) {
    GG.dr.frame(c, BG, '#e2e8f0', true);
    GG.dr.backdrop(c, '#eef2f6', '#dfe6ee');
    GG.dr.still(c, 'screen-angles', 'thing', C.id, AN._dpr || 1, 18, 54, 184, 248, function (e2) { paintThing(e2, C); });
    board(c, C, play ? clamp((t - 0.4) / 2.2, 0, 1) : 0);
    if (play) GG.dr.lateLabel(c, label, t, SAY[C.k], 110, 318);
    c.restore();
  }

  /* the key at the side: a small acute, right and obtuse angle */
  function icon(c, id, x, y) {
    rect(c, BG, x - 16, y - 16, 32, 32);
    var A = (id === 'acute' ? 45 : id === 'right' ? 90 : 135) * R2D, ox = id === 'obtuse' ? x + 2 : x - 9, oy = y + 9;
    c.lineCap = 'round';
    nib(c, KCOL[id], 2.5); c.beginPath(); c.arc(ox, oy, 8, 0, -A, true); c.stroke();
    nib(c, '#ffffff', 2.5); sline(c, ox, oy, ox + 18 - (id === 'obtuse' ? 6 : 0), oy); sline(c, ox, oy, ox + Math.cos(-A) * 20, oy + Math.sin(-A) * 20);
  }
  var effect = GG.dr.keyFx('Its size', KINDS, icon);

  /* ------------------------------------------------------------------ */
  var AN = GG.Angles = GG.dr.kit('angles', CARDS, KINDS, QS, RUN, HOLD, PER_DAY), order = AN.order, cardOf = AN.cardOf, kindOf = AN.kindOf;
  GG.pickTable(AN, {
    key: 'angles', pre: 'an', per: PER_DAY, order: order, qs: QS, facts: GG.ANGLES_FACTS, next: 'nextCard',
    intro: 'An angle is the turn between two lines that meet. A right angle is exactly 90\u00b0, like the corner of a square. An acute angle is less than that, and an obtuse angle is between 90\u00b0 and 180\u00b0.',
    q: 'Is the angle acute, right or obtuse?',
    run: 'Watch the protractor\u2026', more: 'And a question about angles:',
    at: 'the angle board'
  });
  GG.tableBase(AN, { label: ['ANGLES', 'angle board'], prompt: ['Tap to find out about angles', 'Tap to look at today\u2019s angle cards'], spot: [154, -1180, 300, 7, true, 2], key: 'angles', pre: 'an', hint: 'Near here there is an angle board. Is each angle acute, right or obtuse?', wait: WAIT, qs: QS, cw: CW, ch: CH,
    /* two lines meeting at an angle, with an arc, on a board on a stand. Painted once */
    sprite: [50, 54, function (c) {
      GG.dr.stand(c);
      c.fillStyle = BG; c.fillRect(-18, -46, 36, 30);
      c.lineCap = 'round';
      c.strokeStyle = '#ffd84a'; c.lineWidth = 2; c.beginPath(); c.arc(-10, -22, 9, 0, -Math.PI / 3, true); c.stroke();
      c.strokeStyle = '#ffffff'; c.lineWidth = 2.5; c.beginPath(); c.moveTo(-10, -22); c.lineTo(12, -22); c.moveTo(-10, -22); c.lineTo(2, -42); c.stroke();
    }], draw: ['an-stage', scene, effect, cardOf, order, kindOf, RUN, HOLD, 508, true] });
})(window.GG = window.GG || {});
