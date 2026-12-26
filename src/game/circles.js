/* Guin's Garden - v1.248: Radius, diameter or circumference?

   A circle board: on the left of the card, a picture of something round
   being measured, like how far a sprinkler's water reaches, the distance
   across a coin or the trim round a rug; on the right, a dark board with
   three little signs along the top and a big circle. Each day three cards
   come up, one at a time, out of twelve, and she says whether it is the
   radius, the diameter or the circumference. Then a gold line sweeps out
   from the centre to the edge like a clock hand, turns right across the
   circle through its centre, or a gold ring runs all the way round.
   Every fact was checked (December 2026):
   - OpenStax, Prealgebra 2e, 5.3 Decimals and Fractions (the circles
     part): the properties of circles have been studied for over 2,000
     years; all circles have exactly the same shape, but their sizes are
     affected by the length of the radius, a line segment from the centre
     to any point on the circle; a line segment that passes through a
     circle's centre connecting two points on the circle is a diameter,
     and the diameter is twice as long as the radius; the distance around
     a circle is its circumference; Archimedes found that for circles of
     all sizes, the circumference divided by the diameter is the same
     number, pi, written with the Greek letter pi; its decimal never ends
     or repeats, and 3.14 is used for it; the circumference is 2 times pi
     times the radius, or pi times the diameter.
   - OpenStax, Prealgebra, 9.5 Solve Geometry Applications: Circles and
     Irregular Figures: the circumference is the perimeter of a circle;
     its worked examples and exercises measure round things: a farm
     sprinkler's watered circle and a round rug by their radius, a round
     table, a trampoline and a round coin 3 cm across by their diameter,
     and the circumference round a paint bucket lid.
   Sparkles: 1 for each day's three, 1 more when all three were right, and
   1 for each of eight questions answered (one a day, after the three).
   Saved: Save.data.circles = { days, right (days with all three right),
   best, day, got (that day's answers: card id -> kind id), gotDay, q, qDay,
   qId, hinted }. */
(function (GG) {
  'use strict';
  var label = GG.dr.pillFn('rgba(24,30,44,0.8)');
  var rect = GG.dr.rect, nib = GG.dr.nib, sline = GG.dr.sline;
  var clamp = GG.dr.clamp, ease = GG.dr.ease, circ = GG.dr.circ, ell = GG.dr.ell;
  var WAIT = 5295;
  var CW = 600, CH = 400;
  var PER_DAY = 3;
  var KINDS = [
    { id: 'rad', name: 'Radius', short: 'Radius', secret: 'Centre to edge' },
    { id: 'dia', name: 'Diameter', short: 'Diameter', secret: 'Twice the radius' },
    { id: 'circ', name: 'Circumference', short: 'Circumference', secret: 'All the way round' }
  ];
  var CARDS = [
    { id: 'sprinkler', k: 'rad', name: 'A sprinkler\u2019s reach', ask: 'How far a sprinkler\u2019s water reaches, out from the sprinkler in the middle of the circle it waters.',
      says: 'Radius! From the sprinkler in the middle out to the edge of the wet circle is the radius.' },
    { id: 'compasses', k: 'rad', name: 'A pair of compasses', ask: 'The gap between the point and the pencil of a pair of compasses as it draws a circle.',
      says: 'Radius! The point stays at the centre, and the pencil stays the radius away from it all the way round.' },
    { id: 'hand', k: 'rad', name: 'A clock\u2019s long hand', ask: 'The length of a clock\u2019s minute hand, from the middle of the clock out to the tip that goes round.',
      says: 'Radius! The tip of the hand goes round in a circle, and the hand reaches from its centre to its edge.' },
    { id: 'half', k: 'rad', name: 'Half the way across', ask: 'Half of the distance straight across a circle through its centre.',
      says: 'Radius! The diameter is twice as long as the radius, so the radius is half of it.' },
    { id: 'coin', k: 'dia', name: 'Across a coin', ask: 'The distance straight across a round coin, through its middle: 3 centimetres.',
      says: 'Diameter! The line straight across a circle through its centre is its diameter.' },
    { id: 'table', k: 'dia', name: 'Across a round table', ask: 'From one edge of a round table straight over its centre to the other edge.',
      says: 'Diameter! A diameter passes through the centre and joins two points on the edge.' },
    { id: 'twice', k: 'dia', name: 'Twice the radius', ask: 'A line through the centre of a circle that is twice as long as the radius.',
      says: 'Diameter! The diameter is twice as long as the radius.' },
    { id: 'tramp', k: 'dia', name: 'Over a trampoline', ask: 'From one side of a round trampoline straight across its middle to the other side.',
      says: 'Diameter! Straight across a circle through its middle is the diameter.' },
    { id: 'rug', k: 'circ', name: 'Edging for a rug', ask: 'The length of trim needed to go all the way round the edge of a round rug.',
      says: 'Circumference! The distance all the way round a circle is its circumference.' },
    { id: 'lid', k: 'circ', name: 'Round a paint lid', ask: 'The distance all the way round the rim of a paint tin\u2019s round lid.',
      says: 'Circumference! The circumference is the perimeter of a circle: the distance round it.' },
    { id: 'pi', k: 'circ', name: 'Just over 3 across', ask: 'A distance a little more than 3 times as long as the distance across the circle.',
      says: 'Circumference! Any circle\u2019s circumference is pi, about 3.14, times its diameter.' },
    { id: 'pool', k: 'circ', name: 'A walk round a pool', ask: 'Walking once all the way round the edge of a round pool.',
      says: 'Circumference! Once all the way round the edge is the circumference.' }
  ];
  var RUN = 3.6, HOLD = 2.4;
  var QS = [
    { id: 'r2d', q: 'A circle\u2019s radius is 5 cm. How long is its diameter?',
      opts: ['10 cm', '5 cm', '2.5 cm'], right: 0,
      why: 'The diameter is twice as long as the radius: 2 times 5 cm is 10 cm.' },
    { id: 'd2r', q: 'A circle\u2019s diameter is 8 cm. How long is its radius?',
      opts: ['4 cm', '16 cm', '8 cm'], right: 0,
      why: 'The radius is half the diameter: half of 8 cm is 4 cm.' },
    { id: 'pi', q: 'About how many times its diameter is a circle\u2019s circumference?',
      opts: ['A bit more than 3', 'Exactly 2', 'Exactly 10'], right: 0,
      why: 'The circumference is pi times the diameter, and pi is about 3.14.' },
    { id: 'centre', q: 'What is the point in the very middle of a circle called?',
      opts: ['The centre', 'The edge', 'The corner'], right: 0,
      why: 'Every point on a circle is the same distance from its centre.' },
    { id: 'through', q: 'Which line goes straight across a circle through its centre?',
      opts: ['The diameter', 'The radius', 'The circumference'], right: 0,
      why: 'The diameter passes through the centre, joining two points on the circle.' },
    { id: 'around', q: 'What is the distance all the way round a circle called?',
      opts: ['The circumference', 'The diameter', 'The radius'], right: 0,
      why: 'The distance round a circle is its circumference, the circle\u2019s perimeter.' },
    { id: 'shape', q: 'Do all circles have the same shape?',
      opts: ['Yes, only their size changes', 'No, every one is different', 'Only the big ones do'], right: 0,
      why: 'All circles have exactly the same shape. Their size depends on the length of the radius.' },
    { id: 'name', q: 'What is the number about 3.14, the circumference divided by the diameter, called?',
      opts: ['Pi', 'Ten', 'Half'], right: 0,
      why: 'It is pi, written with a Greek letter. Its digits never end and never repeat.' }
  ];
  GG.CIRCLE_FACTS = [
    'The radius of a circle goes from its centre to any point on the circle.',
    'The diameter goes straight across a circle through its centre, joining two points on the circle. It is twice as long as the radius.',
    'The circumference is the distance all the way round a circle: the circle\u2019s perimeter.',
    'All circles have exactly the same shape. Only their size changes, with the length of the radius.',
    'Archimedes found that for circles of every size, the circumference divided by the diameter is the same number.',
    'That number is pi, written with a Greek letter. It is a little more than 3.',
    'The digits of pi never end and never repeat, so we often use 3.14 instead.',
    'To find the circumference, multiply the diameter by pi, or the radius by 2 and then by pi.',
    'A round coin 3 centimetres across has a diameter of 3 centimetres, and a circumference of about 9.42 centimetres.',
    'People have studied circles for over 2,000 years.'
  ];

  /* ---------- the pictures on the left, painted once ---------- */
  var TAU = Math.PI * 2, GOLD = '#ffd84a';
  function words(c, t, x, y, px, col) { c.font = '800 ' + px + 'px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = col; c.fillText(t, x, y); }
  function ring(c, x, y, r, col, w) { nib(c, col, w); c.beginPath(); c.arc(x, y, r, 0, TAU); c.stroke(); }
  function dashed(c, x0, y0, x1, y1, col, w) { nib(c, col, w || 3); c.setLineDash([7, 6]); sline(c, x0, y0, x1, y1); c.setLineDash([]); }
  function paintThing(c, id) {
    c.lineCap = 'round'; c.lineJoin = 'round';
    var i, a;
    rect(c, '#eef0f4', 18, 54, 184, 248);
    if (id === 'sprinkler') {
      rect(c, '#7ab85a', 18, 54, 184, 248);
      c.fillStyle = 'rgba(120,190,240,0.45)'; circ(c, 110, 178, 76);
      nib(c, 'rgba(255,255,255,0.7)', 2); for (i = 0; i < 12; i++) { a = i * TAU / 12; sline(c, 110 + Math.cos(a) * 12, 178 + Math.sin(a) * 12, 110 + Math.cos(a) * 64, 178 + Math.sin(a) * 64); }
      rect(c, '#5a6470', 104, 172, 12, 12); c.fillStyle = '#8a96a4'; circ(c, 110, 172, 6);
      dashed(c, 110, 178, 186, 178, '#ffffff', 4);
    } else if (id === 'compasses') {
      rect(c, '#fbfaf4', 18, 54, 184, 248);
      ring(c, 96, 210, 62, '#6a6a72', 2.5);
      nib(c, '#8a929e', 6); sline(c, 118, 92, 96, 210); sline(c, 118, 92, 158, 206);
      c.fillStyle = '#5a626e'; circ(c, 118, 90, 8);
      nib(c, '#e8c040', 7); sline(c, 152, 182, 158, 204); c.fillStyle = '#3a3a3a'; circ(c, 158, 208, 3);
      c.fillStyle = '#3a3a3a'; circ(c, 96, 210, 3.5);
    } else if (id === 'hand') {
      rect(c, '#dfe8f0', 18, 54, 184, 248);
      c.fillStyle = '#ffffff'; circ(c, 110, 178, 82); ring(c, 110, 178, 82, '#4a5a6a', 6);
      nib(c, '#4a5a6a', 3); for (i = 0; i < 12; i++) { a = i * TAU / 12; sline(c, 110 + Math.cos(a) * 66, 178 + Math.sin(a) * 66, 110 + Math.cos(a) * 74, 178 + Math.sin(a) * 74); }
      nib(c, '#2a2a30', 7); sline(c, 110, 178, 136, 152);
      nib(c, '#c8402a', 5); sline(c, 110, 178, 110, 110);
      c.fillStyle = '#2a2a30'; circ(c, 110, 178, 7);
      nib(c, 'rgba(200,64,42,0.5)', 2); c.setLineDash([5, 6]); c.beginPath(); c.arc(110, 178, 68, 0, TAU); c.stroke(); c.setLineDash([]);
    } else if (id === 'half') {
      ring(c, 110, 178, 78, '#3a4a6a', 4);
      nib(c, '#9aa4b4', 4); sline(c, 32, 178, 110, 178);
      dashed(c, 110, 178, 188, 178, '#2a6ad8', 5);
      c.fillStyle = '#3a4a6a'; circ(c, 110, 178, 5);
    } else if (id === 'coin') {
      rect(c, '#c8b48a', 18, 54, 184, 248);
      c.fillStyle = '#b88a2a'; circ(c, 110, 178, 74); c.fillStyle = '#e0b448'; circ(c, 110, 178, 66);
      ring(c, 110, 178, 58, '#c89a32', 2);
      dashed(c, 44, 178, 176, 178, '#3a2a10', 3);
      words(c, '3 cm', 110, 160, 20, '#3a2a10');
    } else if (id === 'table') {
      rect(c, '#d8c8a8', 18, 54, 184, 248);
      c.fillStyle = '#a07040'; [[110, 82], [110, 274], [36, 178], [184, 178]].forEach(function (p) { ell(c, p[0], p[1], 18, 14); });
      c.fillStyle = '#c89058'; circ(c, 110, 178, 74); ring(c, 110, 178, 74, '#8a5a30', 3);
      dashed(c, 36, 178, 184, 178, '#3a2410', 3);
      c.fillStyle = '#3a2410'; circ(c, 110, 178, 4);
    } else if (id === 'twice') {
      ring(c, 110, 178, 78, '#3a4a6a', 4);
      nib(c, '#2a6ad8', 5); sline(c, 32, 178, 108, 178);
      nib(c, '#e08a20', 5); sline(c, 112, 178, 188, 178);
      c.fillStyle = '#3a4a6a'; circ(c, 110, 178, 5);
    } else if (id === 'tramp') {
      rect(c, '#7ab85a', 18, 54, 184, 248);
      c.fillStyle = '#2a8ad8'; circ(c, 110, 178, 80); c.fillStyle = '#20242a'; circ(c, 110, 178, 64);
      nib(c, '#c8ccd4', 1.5); for (i = 0; i < 24; i++) { a = i * TAU / 24; sline(c, 110 + Math.cos(a) * 64, 178 + Math.sin(a) * 64, 110 + Math.cos(a) * 72, 178 + Math.sin(a) * 72); }
      dashed(c, 30, 178, 190, 178, '#ffffff', 3);
    } else if (id === 'rug') {
      rect(c, '#c8b8a0', 18, 54, 184, 248);
      c.fillStyle = '#b8484a'; circ(c, 110, 178, 74);
      c.fillStyle = '#e8c070'; circ(c, 110, 178, 52); c.fillStyle = '#3a6a8a'; circ(c, 110, 178, 30);
      ring(c, 110, 178, 76, '#f4d040', 8);
      nib(c, '#a8902a', 2); c.setLineDash([3, 5]); c.beginPath(); c.arc(110, 178, 76, 0, TAU); c.stroke(); c.setLineDash([]);
    } else if (id === 'lid') {
      rect(c, '#9aa4b0', 18, 54, 184, 248);
      c.fillStyle = '#c8ccd4'; circ(c, 110, 178, 76); c.fillStyle = '#b4b8c2'; circ(c, 110, 178, 62);
      ring(c, 110, 178, 69, '#e8ecf2', 3);
      c.fillStyle = '#3a8ad0'; circ(c, 110, 178, 30);
      nib(c, '#f4d040', 5); c.beginPath(); c.arc(110, 178, 84, -2.6, 0.9); c.stroke();
      /* the arrow's head, pointing on round the rim */
      var ax = 110 + Math.cos(0.9) * 84, ay = 178 + Math.sin(0.9) * 84, tx = -Math.sin(0.9), ty = Math.cos(0.9), nx = Math.cos(0.9), ny = Math.sin(0.9);
      c.fillStyle = '#f4d040'; GG.dr.poly(c, [ax + tx * 14, ay + ty * 14, ax - tx * 4 + nx * 9, ay - ty * 4 + ny * 9, ax - tx * 4 - nx * 9, ay - ty * 4 - ny * 9]);
    } else if (id === 'pi') {
      ring(c, 110, 124, 25, '#e08a20', 5);
      nib(c, '#2a6ad8', 4); sline(c, 85, 124, 135, 124);
      /* the circle's way round, laid out straight: just over three diameters */
      var L = 50 * 3.14, x0 = 110 - L / 2;
      nib(c, '#e08a20', 6); sline(c, x0, 220, x0 + L, 220);
      nib(c, '#2a6ad8', 4); for (i = 0; i < 3; i++) sline(c, x0 + i * 50 + 2, 236, x0 + i * 50 + 48, 236);
      words(c, 'just over 3', 110, 270, 18, '#3a4a6a');
    } else {
      rect(c, '#b8c4a8', 18, 54, 184, 248);
      c.fillStyle = '#d8d4c8'; circ(c, 110, 178, 80); c.fillStyle = '#4aa8d8'; circ(c, 110, 178, 64);
      c.fillStyle = 'rgba(255,255,255,0.4)'; ell(c, 92, 158, 26, 8);
      c.fillStyle = '#6a5a4a'; for (i = 0; i < 10; i++) { a = -1.2 + i * 0.45; circ(c, 110 + Math.cos(a) * 72, 178 + Math.sin(a) * 72, 3.5); }
    }
  }

  /* ---------- the board on the right ---------- */
  var CX = 308, CY = 200, R = 56, BG = '#1c2234';
  var IX = { rad: 252, dia: 308, circ: 364 }, IY = 86;
  function sign(c, k, x, y, col) {
    col = col || '#d8dee8';
    if (k === 'circ') { ring(c, x, y, 13, col, 4); return; }
    ring(c, x, y, 13, col, 2);
    if (k === 'rad') { nib(c, col, 3); sline(c, x, y, x + 13, y); } else { nib(c, col, 3); sline(c, x - 13, y, x + 13, y); }
    c.fillStyle = col; circ(c, x, y, 2.5);
  }
  function board(c, C, e, t) {
    GG.dr.signs(c, CR, 'screen-circles', BG, 0.6, function (e2) {
      KINDS.forEach(function (K) { sign(e2, K.id, IX[K.id], IY); });
    });
    ring(c, CX, CY, R, '#4a5a72', 3);
    c.fillStyle = '#4a5a72'; circ(c, CX, CY, 3);
    if (e <= 0) return;
    var k = C.k, g = ease(clamp((e - 0.1) / 0.4, 0, 1)), d = clamp((e - 0.55) / 0.3, 0, 1), a;
    c.globalAlpha = clamp(e * 3, 0, 1); nib(c, GOLD, 3); c.beginPath(); c.arc(IX[k], IY, 21, 0, TAU); c.stroke();
    c.globalAlpha = g;
    if (k === 'rad') {
      /* from the centre out to the edge, sweeping round like a clock hand */
      a = -Math.PI / 2 + t * 1.1;
      nib(c, GOLD, 5); sline(c, CX, CY, CX + Math.cos(a) * R, CY + Math.sin(a) * R);
      c.fillStyle = GOLD; circ(c, CX + Math.cos(a) * R, CY + Math.sin(a) * R, 5);
    } else if (k === 'dia') {
      /* right across, through the centre, turning slowly */
      a = t * 0.5;
      nib(c, GOLD, 5); sline(c, CX - Math.cos(a) * R, CY - Math.sin(a) * R, CX + Math.cos(a) * R, CY + Math.sin(a) * R);
      c.fillStyle = GOLD; circ(c, CX - Math.cos(a) * R, CY - Math.sin(a) * R, 5); circ(c, CX + Math.cos(a) * R, CY + Math.sin(a) * R, 5);
    } else {
      /* a gold ring drawn all the way round, then a dot running round it */
      nib(c, GOLD, 6); c.beginPath(); c.arc(CX, CY, R, -Math.PI / 2, -Math.PI / 2 + TAU * g); c.stroke();
      if (g >= 1) { a = -Math.PI / 2 + t * 1.4; c.fillStyle = '#ffffff'; circ(c, CX + Math.cos(a) * R, CY + Math.sin(a) * R, 5); }
    }
    c.fillStyle = GOLD; circ(c, CX, CY, 4);
    c.globalAlpha = d;
    c.font = '800 15px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = GOLD;
    c.fillText(SAY[k], CX, 282);
    c.fillStyle = '#d4dae4'; c.fillText(kindOf(k).name.toLowerCase(), CX, 122);
    c.globalAlpha = 1;
  }
  var SAY = { rad: 'centre to the edge', dia: 'right through the centre', circ: 'all the way round' };

  /* the key at the side: the three signs */
  function icon(c, id, x, y) {
    rect(c, BG, x - 16, y - 16, 32, 32);
    sign(c, id, x, y);
  }
  var effect = GG.dr.keyFx('Which length', KINDS, icon, [428, 160, 450, 528, 116]);

  /* ------------------------------------------------------------------ */
  var CR = GG.Circles = GG.dr.kit('circles', CARDS, KINDS, QS, RUN, HOLD, PER_DAY), order = CR.order, cardOf = CR.cardOf, kindOf = CR.kindOf;
  GG.pickTable(CR, {
    key: 'circles', pre: 'ci', per: PER_DAY, order: order, qs: QS, facts: GG.CIRCLE_FACTS, next: 'nextCard',
    intro: 'Every point on a circle is the same distance from its centre. The radius goes from the centre to the edge, the diameter goes right across through the centre, and the circumference goes all the way round.',
    q: 'Is it the radius, the diameter or the circumference?',
    run: 'Watch the circle\u2026', more: 'And a question about circles:',
    at: 'the circle board'
  });
  GG.tableBase(CR, { label: ['CIRCLES', 'circle board'], prompt: ['Tap to find out how to measure a circle', 'Tap to look at today\u2019s circle cards'], spot: [175, 1180, -300, 8, true, 2], key: 'circles', pre: 'ci', hint: 'Near here there is a circle board. Is each one the radius, the diameter or the circumference?', wait: WAIT, qs: QS, cw: CW, ch: CH,
    /* a dark board with a gold circle and its radius, on a stand. Painted once */
    sprite: [50, 54, function (c) {
      GG.dr.stand(c);
      c.fillStyle = BG; c.fillRect(-18, -46, 36, 30);
      c.strokeStyle = GOLD; c.lineWidth = 2; c.beginPath(); c.arc(0, -31, 10, 0, Math.PI * 2); c.stroke();
      c.beginPath(); c.moveTo(0, -31); c.lineTo(10, -31); c.stroke();
    }], draw: ['ci-stage', GG.dr.scene(CR, 'screen-circles', BG, '#e2e6ea', '#f2f4f6', '#e2e6ea', paintThing, board, label, SAY), effect, cardOf, order, kindOf, RUN, HOLD, 508, true] });
})(window.GG = window.GG || {});
