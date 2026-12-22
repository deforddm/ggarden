/* Guin's Garden - v1.229: Parallel, perpendicular or slanting?

   A lines board: on the left, a thing she knows, like railway rails, a
   window or a capital X; on the right, a dark board with three little
   pairs of lines along the top. Each day three cards come up, one at a
   time, out of twelve, and she says which kind of pair its lines are:
   parallel (they never meet), perpendicular (they cross at a right angle)
   or slanting (they cross, but not at a right angle). Then the two lines
   are drawn on the board and measured: a gap that stays the same, a
   little square and 90 degrees, or the two angle sizes of the crossing.
   Every fact was checked (December 2026):
   - OpenStax, Contemporary Mathematics, 10.1 Points, Lines, and Planes:
     parallel lines lie in the same plane and go the same direction but
     never intersect, and the distance between them stays the same as they
     go on; two lines that intersect at a 90 degree angle are
     perpendicular, and a right angle is marked with a little square;
     intersecting grid lines are perpendicular.
   - OpenStax, Contemporary Mathematics, 10.2 Angles: when two lines
     intersect, the opposite angles have equal measure; two angles that
     make a straight line add up to 180 degrees; streets can cross at an
     angle of 150 degrees, so the angle beside it is 30 degrees.
   - Track gauge (Wikipedia): the distance between the two rails of a
     railway track.
   - The other things are everyday shapes, drawn here to the angles on
     the board: lined paper, a zebra crossing, a ruler, a window's bars, a
     capital T, the corner of a book, a capital X, open scissors and
     criss-cross laces.
   Sparkles: 1 for each day's three, 1 more when all three were right, and
   1 for each of eight questions answered (one a day, after the three).
   Saved: Save.data.linepairs = { days, right (days with all three right),
   best, day, got (that day's answers: card id -> kind id), gotDay, q,
   qDay, qId, hinted }. */
(function (GG) {
  'use strict';
  var label = GG.dr.pillFn('rgba(20,30,36,0.8)');
  var rect = GG.dr.rect, nib = GG.dr.nib, sline = GG.dr.sline;
  var clamp = GG.dr.clamp, ease = GG.dr.ease, circ = GG.dr.circ, ell = GG.dr.ell;
  var WAIT = 4725;
  var CW = 600, CH = 400;
  var PER_DAY = 3;
  var KINDS = [
    { id: 'par', name: 'Parallel', short: 'Parallel', secret: 'Never meet' },
    { id: 'perp', name: 'Perpendicular', short: 'Perpendicular', secret: 'Cross at 90\u00b0' },
    { id: 'slant', name: 'Slanting', short: 'Slanting', secret: 'Cross, not at 90\u00b0' }
  ];
  /* a: the angle between the two lines on the board, in degrees */
  var CARDS = [
    { id: 'rails', k: 'par', a: 0, name: 'Railway rails', ask: 'The two rails of a railway track, seen from above.',
      says: 'Parallel! The rails stay the same distance apart all the way along, so they never meet.' },
    { id: 'lined', k: 'par', a: 0, name: 'Lined paper', ask: 'The lines on a sheet of lined paper.',
      says: 'Parallel! The lines go the same way across the page and never meet.' },
    { id: 'zebra', k: 'par', a: 0, name: 'A zebra crossing', ask: 'The white stripes of a zebra crossing, seen from above.',
      says: 'Parallel! Each stripe goes the same way as the others, the same distance apart.' },
    { id: 'ruler', k: 'par', a: 0, name: 'A ruler', ask: 'The two long edges of a ruler.',
      says: 'Parallel! However far they went on, the two long edges would never meet.' },
    { id: 'graph', k: 'perp', a: 90, name: 'Graph paper', ask: 'The lines that cross on graph paper.',
      says: 'Perpendicular! The lines on graph paper cross at right angles, making little squares.' },
    { id: 'window', k: 'perp', a: 90, name: 'A window', ask: 'A window with one bar across it and one bar up and down.',
      says: 'Perpendicular! The two bars cross at a right angle, 90\u00b0.' },
    { id: 'tee', k: 'perp', a: 90, name: 'The letter T', ask: 'A capital letter T.',
      says: 'Perpendicular! The line down meets the line across at a right angle.' },
    { id: 'book', k: 'perp', a: 90, name: 'A book\u2019s corner', ask: 'The corner of a book, where its top edge meets its side.',
      says: 'Perpendicular! The edges meet at a right angle. In a drawing, a little square marks it.' },
    { id: 'ex', k: 'slant', a: 60, name: 'The letter X', ask: 'A capital letter X.',
      says: 'Slanting! Its two lines cross, but not at a right angle. The angles opposite each other are the same size.' },
    { id: 'scissors', k: 'slant', a: 25, name: 'Open scissors', ask: 'A pair of scissors, opened a little.',
      says: 'Slanting! The blades cross where the screw holds them, at a narrow angle.' },
    { id: 'streets', k: 'slant', a: 30, name: 'Two streets', ask: 'Two streets that cross with angles of 150\u00b0 and 30\u00b0.',
      says: 'Slanting! Streets do not always cross at right angles. Angles of 150\u00b0 and 30\u00b0 side by side make 180\u00b0.' },
    { id: 'laces', k: 'slant', a: 50, name: 'Criss-cross laces', ask: 'Shoelaces laced in a criss-cross.',
      says: 'Slanting! Each lace crosses the other at a slant, not at a right angle.' }
  ];
  var RUN = 3.6, HOLD = 2.4;
  var QS = [
    { id: 'never', q: 'What do parallel lines never do?',
      opts: ['Meet', 'Stay straight', 'Go the same way'], right: 0,
      why: 'Parallel lines go the same way and never meet, however far they go on.' },
    { id: 'right', q: 'What angle do perpendicular lines make?',
      opts: ['A right angle', 'A sharp angle', 'No angle'], right: 0,
      why: 'Perpendicular lines cross at a right angle, which is 90\u00b0.' },
    { id: 'apart', q: 'How far apart do parallel lines stay?',
      opts: ['The same distance', 'Closer and closer', 'Further and further'], right: 0,
      why: 'The distance between parallel lines stays the same all the way along.' },
    { id: 'square', q: 'What marks a right angle in a drawing?',
      opts: ['A little square', 'A little circle', 'A little star'], right: 0,
      why: 'A little square in the corner marks a right angle.' },
    { id: 'opposite', q: 'Two lines cross. What are the angles opposite each other like?',
      opts: ['The same size', 'Always 90\u00b0', 'Always tiny'], right: 0,
      why: 'When two lines cross, the angles opposite each other are always the same size.' },
    { id: 'grid', q: 'Two grid lines cross on graph paper. What are they?',
      opts: ['Perpendicular', 'Parallel', 'Slanting'], right: 0,
      why: 'Grid lines that cross are perpendicular. That is why they make little squares.' },
    { id: 'rails', q: 'The two rails of a railway are an example of what?',
      opts: ['Parallel lines', 'Perpendicular lines', 'Slanting lines'], right: 0,
      why: 'The rails are parallel: they stay the same distance apart. That distance is called the track gauge.' },
    { id: 'beside', q: 'Two streets cross with an angle of 150\u00b0. What is the angle beside it?',
      opts: ['30\u00b0', '150\u00b0', '90\u00b0'], right: 0,
      why: 'Two angles side by side on a straight line add up to 180\u00b0, and 180\u00b0 take away 150\u00b0 is 30\u00b0.' }
  ];
  GG.LINEPAIRS_FACTS = [
    'Parallel lines lie on the same flat surface, go the same way and never meet.',
    'Parallel lines stay the same distance apart all the way along.',
    'The two rails of a railway are parallel. The distance between them is called the track gauge.',
    'Perpendicular lines cross at a right angle, which is 90\u00b0.',
    'In a drawing, a little square in a corner marks a right angle.',
    'The lines that cross on graph paper are perpendicular.',
    'When two lines cross, the angles opposite each other are the same size.',
    'Two angles side by side on a straight line add up to 180\u00b0.',
    'Streets do not always cross at right angles. Two streets can cross with angles of 150\u00b0 and 30\u00b0.'
  ];

  /* ---------- the things on the left, painted once ---------- */
  var TAU = Math.PI * 2, GOLD = '#ffd84a', RAD = Math.PI / 180;
  /* a thick bar from x0, y0 to x1, y1 */
  function bar(c, col, w, x0, y0, x1, y1) { nib(c, col, w); c.lineCap = 'butt'; sline(c, x0, y0, x1, y1); }
  function paintThing(c, id) {
    c.lineCap = 'round'; c.lineJoin = 'round';
    var x = 110, y = 178, i;
    if (id === 'rails') {
      rect(c, '#a89a84', 18, 54, 184, 248);
      c.fillStyle = 'rgba(0,0,0,0.12)'; for (i = 0; i < 40; i++) circ(c, 20 + (i * 47) % 180, 56 + (i * 83) % 244, 2 + i % 3);
      for (i = 0; i < 8; i++) rect(c, '#7a5232', 40, 62 + i * 31, 140, 14);
      rect(c, '#9aa2aa', 70, 54, 10, 248); rect(c, '#9aa2aa', 140, 54, 10, 248);
      rect(c, '#d8dee4', 72, 54, 4, 248); rect(c, '#d8dee4', 142, 54, 4, 248);
    } else if (id === 'lined') {
      rect(c, '#c8d8c0', 18, 54, 184, 248);
      c.save(); c.translate(x, y); c.rotate(-0.08);
      rect(c, '#fcfcf6', -74, -104, 148, 208);
      for (i = 0; i < 11; i++) rect(c, '#8ab4e0', -74, -76 + i * 17, 148, 2);
      c.restore();
    } else if (id === 'zebra') {
      rect(c, '#8ab86a', 18, 54, 184, 248);
      rect(c, '#5a5e64', 18, 110, 184, 136);
      rect(c, '#d8d8d8', 18, 112, 184, 3); rect(c, '#d8d8d8', 18, 241, 184, 3);
      for (i = 0; i < 6; i++) rect(c, '#f4f4f0', 34 + i * 28, 122, 14, 112);
    } else if (id === 'ruler') {
      rect(c, '#e6e0f0', 18, 54, 184, 248);
      c.save(); c.translate(x, y); c.rotate(-0.35);
      rect(c, '#e8c070', -96, -22, 192, 44);
      nib(c, '#6a4a1a', 1.6);
      for (i = 0; i <= 30; i++) { var tl = i % 10 === 0 ? 14 : i % 5 === 0 ? 10 : 6; sline(c, -88 + i * 5.8, -22, -88 + i * 5.8, -22 + tl); }
      nib(c, '#8a6a2a', 2); c.strokeRect(-96, -22, 192, 44);
      c.restore();
    } else if (id === 'graph') {
      rect(c, '#f6fbff', 18, 54, 184, 248);
      nib(c, '#a8d0f0', 1);
      for (i = 0; i <= 18; i++) { sline(c, 22 + i * 10, 56, 22 + i * 10, 300); }
      for (i = 0; i <= 24; i++) { sline(c, 20, 58 + i * 10, 200, 58 + i * 10); }
      nib(c, '#5a9ad8', 2); sline(c, 72, 56, 72, 300); sline(c, 20, 168, 200, 168);
    } else if (id === 'window') {
      rect(c, '#d8c8b0', 18, 54, 184, 248);
      var g = c.createLinearGradient(0, 80, 0, 280); g.addColorStop(0, '#8ec8f0'); g.addColorStop(1, '#d8eefa'); c.fillStyle = g; c.fillRect(40, 76, 140, 204);
      c.fillStyle = 'rgba(255,255,255,0.8)'; ell(c, 80, 120, 22, 9); ell(c, 140, 200, 18, 7);
      bar(c, '#f8f4ec', 10, x, 76, x, 280); bar(c, '#f8f4ec', 10, 40, 178, 180, 178);
      nib(c, '#f8f4ec', 12); c.strokeRect(40, 76, 140, 204);
    } else if (id === 'tee') {
      rect(c, '#fbe8d8', 18, 54, 184, 248);
      rect(c, '#d0503a', 40, 84, 140, 34); rect(c, '#d0503a', 93, 118, 34, 152);
    } else if (id === 'book') {
      rect(c, '#e0e8d8', 18, 54, 184, 248);
      rect(c, '#2a5a8a', 48, 70, 124, 200); rect(c, '#1e4670', 48, 70, 12, 200);
      rect(c, '#f4f0e4', 168, 74, 6, 194);
      rect(c, '#ffd84a', 76, 120, 74, 24); rect(c, '#ffd84a', 86, 152, 54, 6);
      nib(c, GOLD, 3); c.strokeRect(160, 70, 12, 12);
    } else if (id === 'ex') {
      rect(c, '#e8e4fa', 18, 54, 184, 248);
      var h = 100, w = h * Math.tan(30 * RAD);
      bar(c, '#5a3aa8', 26, x - w, y - h, x + w, y + h); bar(c, '#5a3aa8', 26, x + w, y - h, x - w, y + h);
    } else if (id === 'scissors') {
      rect(c, '#f2ece0', 18, 54, 184, 248);
      c.save(); c.translate(x, y + 10);
      var half = 12.5 * RAD;
      [-1, 1].forEach(function (s) {
        c.save(); c.rotate(-Math.PI / 2 + s * half);
        c.fillStyle = '#b8c0c8'; c.beginPath(); c.moveTo(-4, s * 2); c.lineTo(112, 0); c.lineTo(-4, -s * 7); c.closePath(); c.fill();
        nib(c, s < 0 ? '#e04a5a' : '#3a8ad8', 9); c.beginPath(); c.ellipse(-46, 0, 26, 16, 0, 0, TAU); c.stroke();
        bar(c, s < 0 ? '#e04a5a' : '#3a8ad8', 9, -2, 0, -20, 0);
        c.restore();
      });
      c.fillStyle = '#6a6e74'; circ(c, 0, 0, 5);
      c.restore();
    } else if (id === 'streets') {
      rect(c, '#9ac87a', 18, 54, 184, 248);
      c.save(); c.beginPath(); c.rect(18, 54, 184, 248); c.clip();
      c.fillStyle = '#c8b498'; [[40, 70], [150, 230], [50, 240]].forEach(function (p) { c.fillRect(p[0], p[1], 26, 20); });
      bar(c, '#6a6e74', 34, 0, y, 220, y);
      var dx = Math.cos(30 * RAD) * 200, dy = Math.sin(30 * RAD) * 200;
      bar(c, '#6a6e74', 34, x - dx, y + dy, x + dx, y - dy);
      nib(c, '#f4f0d0', 2); c.setLineDash([8, 8]); sline(c, 0, y, 220, y); sline(c, x - dx, y + dy, x + dx, y - dy); c.setLineDash([]);
      c.restore();
    } else {
      rect(c, '#d8e4ee', 18, 54, 184, 248);
      c.fillStyle = '#e8503a'; c.beginPath(); c.moveTo(60, 60); c.lineTo(160, 60); c.lineTo(170, 300); c.lineTo(50, 300); c.closePath(); c.fill();
      rect(c, '#f0e8dc', 82, 60, 56, 240);
      /* each lace 25 degrees off upright, so two cross at 50 degrees */
      var ys = [80, 140, 200, 260], dx2 = 14;
      nib(c, '#ffffff', 7);
      for (i = 0; i < ys.length - 1; i++) { sline(c, x - dx2, ys[i], x + dx2, ys[i + 1]); sline(c, x + dx2, ys[i], x - dx2, ys[i + 1]); }
      nib(c, '#c8c8c8', 1.5);
      for (i = 0; i < ys.length - 1; i++) { sline(c, x - dx2, ys[i], x + dx2, ys[i + 1]); }
      c.fillStyle = '#3a3a3a'; ys.forEach(function (yy) { circ(c, x - dx2, yy, 4); circ(c, x + dx2, yy, 4); });
    }
  }

  /* ---------- the board on the right ---------- */
  var BX0 = 214, BX1 = 402, BY0 = 56, BY1 = 300, MX = 308, MY = 204, BG = '#16242c';
  var IX = { par: 252, perp: 308, slant: 364 }, IY = 86;
  var KCOL = { a: '#5ab0f0', b: '#f08a4a' };
  /* a little pair of lines for the key and the top of the board */
  function pair(c, k, x, y, s, col) {
    nib(c, col || '#cfe0ea', 2.5); c.lineCap = 'round';
    if (k === 'par') { sline(c, x - s, y - s * 0.45, x + s, y - s * 0.45); sline(c, x - s, y + s * 0.45, x + s, y + s * 0.45); }
    else if (k === 'perp') { sline(c, x - s, y + s * 0.3, x + s, y + s * 0.3); sline(c, x, y - s, x, y + s); }
    else { sline(c, x - s, y + s * 0.3, x + s, y + s * 0.3); sline(c, x - s * 0.8, y + s, x + s * 0.8, y - s * 0.7); }
  }
  /* a line through x, y at angle a (degrees, turning up from the right), r each way, drawn as far as g */
  function ray(c, x, y, a, r, g) { var dx = Math.cos(a * RAD) * r * g, dy = -Math.sin(a * RAD) * r * g; sline(c, x - dx, y - dy, x + dx, y + dy); }
  function arrowHead(c, x, y, dir) { c.beginPath(); c.moveTo(x, y); c.lineTo(x - dir * 9, y - 5); c.lineTo(x - dir * 9, y + 5); c.closePath(); c.fill(); }
  function board(c, C, e, t) {
    GG.dr.still(c, 'screen-linepairs', 'board', 'signs', LP._dpr || 1, BX0, BY0, BX1 - BX0, BY1 - BY0, function (e2) {
      rect(e2, BG, BX0, BY0, BX1 - BX0, BY1 - BY0);
      e2.fillStyle = 'rgba(255,255,255,0.07)'; e2.fillRect(BX0 + 10, IY - 24, BX1 - BX0 - 20, 48);
      e2.globalAlpha = 0.6; KINDS.forEach(function (K) { pair(e2, K.id, IX[K.id], IY, 13); });
    });
    if (e <= 0) return;
    var k = C.k, g = ease(clamp(e * 2.2, 0, 1)), d = clamp((e - 0.45) / 0.3, 0, 1);
    c.globalAlpha = clamp(e * 3, 0, 1); nib(c, GOLD, 3); c.beginPath(); c.arc(IX[k], IY, 21, 0, TAU); c.stroke();
    c.globalAlpha = 1; c.lineCap = 'round';
    c.font = '800 15px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
    if (k === 'par') {
      /* two lines, and a gap that slides along them and stays the same */
      var y1 = MY - 34, y2 = MY + 34;
      nib(c, '#e8f2f8', 3); sline(c, MX - 84 * g, y1, MX + 84 * g, y1); sline(c, MX - 84 * g, y2, MX + 84 * g, y2);
      if (d > 0) {
        c.globalAlpha = d; c.fillStyle = '#e8f2f8';
        [y1, y2].forEach(function (yy) { arrowHead(c, MX + 90, yy, 1); arrowHead(c, MX - 90, yy, -1); });
        var gx = MX + Math.sin(t * 1.6) * 60;
        nib(c, GOLD, 2.5); sline(c, gx, y1 + 6, gx, y2 - 6);
        c.fillStyle = GOLD; arrowHead(c, gx, y1 + 4, 0); c.beginPath(); c.moveTo(gx, y1 + 4); c.lineTo(gx - 5, y1 + 13); c.lineTo(gx + 5, y1 + 13); c.closePath(); c.fill();
        c.beginPath(); c.moveTo(gx, y2 - 4); c.lineTo(gx - 5, y2 - 13); c.lineTo(gx + 5, y2 - 13); c.closePath(); c.fill();
        c.fillText('same gap', MX, y2 + 26); c.fillStyle = '#cfe0ea'; c.fillText('never meet', MX, y1 - 26);
      }
    } else {
      /* two lines that cross at the card's angle, then its angles marked */
      var a = C.a, cx = MX, cy = MY + 8;
      nib(c, '#e8f2f8', 3); ray(c, cx, cy, 0, 86, g); ray(c, cx, cy, a, k === 'perp' ? 76 : 80, g);
      if (d > 0) {
        c.globalAlpha = d;
        if (k === 'perp') {
          nib(c, GOLD, 2.5); c.strokeRect(cx, cy - 16, 16, 16);
          c.fillStyle = GOLD; c.fillText('90\u00b0', cx + 34, cy - 30);
        } else {
          /* the narrow pair blue, the wide pair orange: opposite angles the same */
          var r = 30;
          nib(c, KCOL.a, 4); c.beginPath(); c.arc(cx, cy, r, -a * RAD, 0); c.stroke(); c.beginPath(); c.arc(cx, cy, r, Math.PI - a * RAD, Math.PI); c.stroke();
          nib(c, KCOL.b, 4); c.beginPath(); c.arc(cx, cy, r - 7, Math.PI, TAU - a * RAD); c.stroke(); c.beginPath(); c.arc(cx, cy, r - 7, 0, Math.PI - a * RAD); c.stroke();
          /* and their sizes, in the same colours, above */
          c.fillStyle = KCOL.a; c.fillText(a + '\u00b0', MX - 44, 124);
          c.fillStyle = '#cfe0ea'; c.fillText('and', MX, 124);
          c.fillStyle = KCOL.b; c.fillText((180 - a) + '\u00b0', MX + 46, 124);
        }
      }
    }
    c.globalAlpha = 1;
  }

  /* draws a card's picture; t is the time into the run (0 before) */
  var SAY = { par: 'they never meet', perp: 'they cross at 90\u00b0', slant: 'they cross at a slant' };
  function scene(c, C, t, play) {
    GG.dr.frame(c, BG, '#e0eaee', true);
    GG.dr.backdrop(c, '#f0f6f8', '#dfe9ee');
    GG.dr.still(c, 'screen-linepairs', 'thing', C.id, LP._dpr || 1, 18, 54, 184, 248, function (e2) { paintThing(e2, C.id); });
    board(c, C, play ? clamp((t - 0.4) / 2.2, 0, 1) : 0, t);
    if (play) GG.dr.lateLabel(c, label, t, SAY[C.k], 110, 318);
    c.restore();
  }

  /* the key at the side: the three pairs */
  function icon(c, id, x, y) {
    rect(c, BG, x - 16, y - 16, 32, 32);
    pair(c, id, x, y, 10);
  }
  var effect = GG.dr.keyFx('Its lines', KINDS, icon);

  /* ------------------------------------------------------------------ */
  var LP = GG.LinePairs = GG.dr.kit('linepairs', CARDS, KINDS, QS, RUN, HOLD, PER_DAY), order = LP.order, cardOf = LP.cardOf, kindOf = LP.kindOf;
  GG.pickTable(LP, {
    key: 'linepairs', pre: 'ln', per: PER_DAY, order: order, qs: QS, facts: GG.LINEPAIRS_FACTS, next: 'nextCard',
    intro: 'Two straight lines can go together in three ways. Parallel lines never meet. Perpendicular lines cross at a right angle, 90\u00b0. Slanting lines cross too, but not at a right angle.',
    q: 'Are its lines parallel, perpendicular or slanting?',
    run: 'Watch its lines\u2026', more: 'And a question about lines:',
    at: 'the lines board'
  });
  GG.tableBase(LP, { label: ['LINES', 'lines board'], prompt: ['Tap to find out how pairs of lines go together', 'Tap to look at today\u2019s line cards'], spot: [156, -300, -1180, 7, true, 2], key: 'linepairs', pre: 'ln', hint: 'Near here there is a lines board. Are the lines parallel, perpendicular or slanting?', wait: WAIT, qs: QS, cw: CW, ch: CH,
    /* a board with two parallel lines and a cross, on a stand. Painted once */
    sprite: [50, 54, function (c) {
      GG.dr.stand(c);
      c.fillStyle = BG; c.fillRect(-18, -46, 36, 30);
      c.strokeStyle = '#e8f2f8'; c.lineWidth = 2;
      c.beginPath(); c.moveTo(-14, -40); c.lineTo(-2, -40); c.moveTo(-14, -33); c.lineTo(-2, -33);
      c.moveTo(2, -26); c.lineTo(14, -26); c.moveTo(8, -42); c.lineTo(8, -20); c.stroke();
    }], draw: ['ln-stage', scene, effect, cardOf, order, kindOf, RUN, HOLD, 508, true] });
})(window.GG = window.GG || {});
