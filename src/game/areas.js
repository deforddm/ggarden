/* Guin's Garden - v1.234: Perimeter, area or volume?

   A measuring-jobs board: on the left, a job to be done, like fencing a
   garden, carpeting a room or filling a sandpit; on the right, a dark board
   with three little signs along the top: an outline, a filled square and a
   cube. Each day three cards come up, one at a time, out of twelve, and she
   says what the job needs to know: the perimeter (the way round), the area
   (the surface covered) or the volume (the space inside). Then the board
   shows it: a gold line tracing round a rectangle, the rectangle filling
   with squares, or a box filling with cubes.
   Every fact was checked (December 2026):
   - OpenStax, Prealgebra, 9.4 Use Properties of Rectangles, Triangles, and
     Trapezoids: the perimeter is a measure of the distance around a
     figure; the area is a measure of the surface covered by a figure; a
     rectangle's perimeter is P = 2L + 2W and its area A = L x W; perimeter
     in metres, area in square metres; the tile to cover a floor or the size
     of a wall to be painted needs the area; strips of baseboard round a
     room need the perimeter.
   - OpenStax, Prealgebra, 9.6 Solve Geometry Applications: Volume and
     Surface Area: the space inside a crate is its volume, a cubic measure;
     the volume of a rectangular solid is V = LWH; cubic inches.
   - Lumen Learning, Prealgebra (from OpenStax), Using Linear, Square, and
     Cubic Measure Appropriately: area in square units, volume in cubic
     units; sand in a sandbox is a volume; carpeting a room is an area.
   - The other jobs are everyday ones: a fence, a picture frame, a ribbon
     border, a lawn, a tablecloth, a paddling pool and a removal van.
   Sparkles: 1 for each day's three, 1 more when all three were right, and
   1 for each of eight questions answered (one a day, after the three).
   Saved: Save.data.areas = { days, right (days with all three right),
   best, day, got (that day's answers: card id -> kind id), gotDay, q,
   qDay, qId, hinted }. */
(function (GG) {
  'use strict';
  var label = GG.dr.pillFn('rgba(28,32,40,0.8)');
  var rect = GG.dr.rect, nib = GG.dr.nib, sline = GG.dr.sline;
  var clamp = GG.dr.clamp, ease = GG.dr.ease, circ = GG.dr.circ, ell = GG.dr.ell;
  var WAIT = 4875;
  var CW = 600, CH = 400;
  var PER_DAY = 3;
  var KINDS = [
    { id: 'per', name: 'Perimeter', short: 'Perimeter', secret: 'The way round' },
    { id: 'area', name: 'Area', short: 'Area', secret: 'The surface covered' },
    { id: 'vol', name: 'Volume', short: 'Volume', secret: 'The space inside' }
  ];
  var CARDS = [
    { id: 'fence', k: 'per', name: 'A garden fence', ask: 'How much fencing goes all the way round a garden.',
      says: 'Perimeter! The fence follows the distance all the way round, measured in metres.' },
    { id: 'skirting', k: 'per', name: 'Skirting board', ask: 'How many strips of skirting board go round the edges of a room.',
      says: 'Perimeter! Skirting board runs round the edges of the room, so you need the distance round it.' },
    { id: 'frame', k: 'per', name: 'A picture frame', ask: 'How long a strip of wood must be to frame a painting.',
      says: 'Perimeter! The frame goes round all four edges of the painting.' },
    { id: 'ribbon', k: 'per', name: 'A ribbon border', ask: 'How much ribbon goes round the edge of a noticeboard.',
      says: 'Perimeter! The ribbon edges the board, so add up its four sides.' },
    { id: 'carpet', k: 'area', name: 'A new carpet', ask: 'How much carpet covers a bedroom floor.',
      says: 'Area! Carpet covers the floor, measured in square metres.' },
    { id: 'paint', k: 'area', name: 'Painting a wall', ask: 'How much of a wall needs painting.',
      says: 'Area! Paint covers a surface, so you need the wall\u2019s area.' },
    { id: 'lawn', k: 'area', name: 'A new lawn', ask: 'How much turf covers the ground for a new lawn.',
      says: 'Area! Turf is laid flat over the ground, so you need the lawn\u2019s area.' },
    { id: 'cloth', k: 'area', name: 'A tablecloth', ask: 'How big a tablecloth must be to cover a table top.',
      says: 'Area! The cloth covers the flat top of the table.' },
    { id: 'sandpit', k: 'vol', name: 'A sandpit', ask: 'How much sand fills a sandpit.',
      says: 'Volume! Sand fills the space inside, so you need the sandpit\u2019s volume.' },
    { id: 'pool', k: 'vol', name: 'A paddling pool', ask: 'How much water fills a paddling pool.',
      says: 'Volume! Water fills the space inside the pool.' },
    { id: 'van', k: 'vol', name: 'A removal van', ask: 'How many boxes will fit in the back of a removal van.',
      says: 'Volume! The space inside the van is its length times its width times its height.' },
    { id: 'crate', k: 'vol', name: 'A wooden crate', ask: 'How much space there is inside a wooden crate.',
      says: 'Volume! The space inside a crate is a cubic measure, like cubic centimetres.' }
  ];
  var RUN = 3.6, HOLD = 2.4;
  var QS = [
    { id: 'per', q: 'What is perimeter?',
      opts: ['The distance round a shape', 'The amount of space inside a box', 'How heavy it is'], right: 0,
      why: 'The perimeter is the distance all the way round a shape.' },
    { id: 'area', q: 'What is area?',
      opts: ['The surface a shape covers', 'The distance round it', 'The space inside a box'], right: 0,
      why: 'The area is the amount of surface a shape covers.' },
    { id: 'rectA', q: 'A rectangle is 5 m long and 3 m wide. What is its area?',
      opts: ['15 square metres', '16 metres', '8 square metres'], right: 0,
      why: 'Its length times its width: 5 times 3 is 15 square metres.' },
    { id: 'rectP', q: 'A rectangle is 5 m long and 3 m wide. What is its perimeter?',
      opts: ['16 metres', '15 square metres', '8 metres'], right: 0,
      why: 'Twice its length and twice its width: 10 and 6 make 16 metres.' },
    { id: 'square', q: 'Area is measured in what kind of units?',
      opts: ['Square units', 'Cubic units', 'Straight-line units'], right: 0,
      why: 'Area is measured in square units, like square metres.' },
    { id: 'cubic', q: 'Volume is measured in what kind of units?',
      opts: ['Cubic units', 'Square units', 'Straight-line units'], right: 0,
      why: 'Volume is measured in cubic units, like cubic centimetres.' },
    { id: 'box', q: 'A box is 2 cm long, 2 cm wide and 2 cm high. What is its volume?',
      opts: ['8 cubic centimetres', '6 cubic centimetres', '4 square centimetres'], right: 0,
      why: 'Length times width times height: 2 times 2 times 2 is 8 cubic centimetres.' },
    { id: 'job', q: 'Which job needs the perimeter?',
      opts: ['Fencing round a field', 'Carpeting a floor', 'Filling a sandpit'], right: 0,
      why: 'A fence goes all the way round, so it needs the perimeter.' }
  ];
  GG.AREA_FACTS = [
    'The perimeter is the distance all the way round a shape.',
    'The area is the amount of surface a shape covers.',
    'Volume is the amount of space inside something, like the sand in a sandpit.',
    'Perimeter is measured in units of length, like metres. Area is measured in square units, like square metres.',
    'Volume is measured in cubic units, like cubic centimetres.',
    'The perimeter of a rectangle is twice its length plus twice its width.',
    'The area of a rectangle is its length times its width.',
    'The volume of a box shape is its length times its width times its height.',
    'To know how much tile covers a floor, or how much of a wall to paint, you need the area.',
    'To know how much skirting board goes round a room, you need the perimeter.'
  ];

  /* ---------- the things on the left, painted once ---------- */
  var TAU = Math.PI * 2, GOLD = '#ffd84a';
  /* a box seen from above and to the side: front w by h at (x, y), depth d */
  function box(c, x, y, w, h, d, front, top, side) {
    rect(c, front, x, y, w, h);
    c.fillStyle = top; c.beginPath(); c.moveTo(x, y); c.lineTo(x + d, y - d * 0.6); c.lineTo(x + w + d, y - d * 0.6); c.lineTo(x + w, y); c.closePath(); c.fill();
    c.fillStyle = side; c.beginPath(); c.moveTo(x + w, y); c.lineTo(x + w + d, y - d * 0.6); c.lineTo(x + w + d, y + h - d * 0.6); c.lineTo(x + w, y + h); c.closePath(); c.fill();
  }
  function paintThing(c, id) {
    c.lineCap = 'round'; c.lineJoin = 'round';
    var x = 110, y = 178, i;
    if (id === 'fence') {
      rect(c, '#7ab85a', 18, 54, 184, 248); rect(c, '#9ac87a', 44, 96, 132, 164);
      nib(c, '#8a6040', 5); c.strokeRect(44, 96, 132, 164);
      c.fillStyle = '#6a4428'; for (i = 0; i <= 6; i++) { circ(c, 44 + i * 22, 96, 4); circ(c, 44 + i * 22, 260, 4); }
      for (i = 1; i < 7; i++) { circ(c, 44, 96 + i * 164 / 7, 4); circ(c, 176, 96 + i * 164 / 7, 4); }
      c.fillStyle = '#e8508a'; circ(c, 90, 160, 9); c.fillStyle = '#f0c040'; circ(c, 130, 200, 9);
    } else if (id === 'skirting') {
      rect(c, '#c89a62', 18, 54, 184, 248);
      nib(c, 'rgba(120,80,40,0.35)', 1.5); for (i = 0; i < 9; i++) sline(c, 18, 70 + i * 28, 202, 70 + i * 28);
      nib(c, '#ffffff', 8); c.beginPath(); c.moveTo(92, 82); c.lineTo(38, 82); c.lineTo(38, 284); c.lineTo(182, 284); c.lineTo(182, 82); c.lineTo(140, 82); c.stroke();
      nib(c, 'rgba(120,80,40,0.6)', 2); c.beginPath(); c.arc(92, 82, 44, 0, Math.PI / 2); c.stroke();
    } else if (id === 'frame') {
      rect(c, '#ece4d6', 18, 54, 184, 248);
      rect(c, '#8a5a2a', 40, 96, 140, 164); rect(c, '#b07a44', 50, 106, 120, 144);
      rect(c, '#bfe0f2', 58, 114, 104, 128); rect(c, '#7ab85a', 58, 196, 104, 46);
      c.fillStyle = '#f4d040'; circ(c, 138, 140, 12);
    } else if (id === 'ribbon') {
      rect(c, '#e6ece6', 18, 54, 184, 248);
      rect(c, '#c89a6a', 34, 92, 152, 172);
      nib(c, '#d0303a', 8); c.strokeRect(38, 96, 144, 164);
      rect(c, '#fff8c8', 56, 120, 44, 40); rect(c, '#c8e8ff', 112, 134, 50, 36); rect(c, '#ffd0e0', 70, 184, 56, 44);
      c.fillStyle = '#3a6ac8'; circ(c, 78, 124, 4); circ(c, 137, 138, 4); circ(c, 98, 188, 4);
    } else if (id === 'carpet') {
      rect(c, '#e8e0d4', 18, 54, 184, 248);
      rect(c, '#8a5aa8', 34, 74, 152, 210);
      nib(c, 'rgba(255,255,255,0.18)', 2); for (i = 0; i < 7; i++) sline(c, 34, 94 + i * 28, 186, 94 + i * 28);
      rect(c, '#6a4a3a', 40, 80, 56, 80); rect(c, '#f0e8f8', 44, 84, 48, 30);
    } else if (id === 'paint') {
      rect(c, '#d8d4cc', 18, 54, 184, 248); rect(c, '#8ac0e8', 18, 54, 100, 210);
      rect(c, '#b8a88a', 18, 264, 184, 38);
      nib(c, '#5a5a5a', 4); sline(c, 118, 150, 150, 150); sline(c, 150, 150, 150, 210);
      rect(c, '#4a8ac8', 106, 120, 24, 60); nib(c, '#3a3a3a', 3); c.strokeRect(106, 120, 24, 60);
      rect(c, '#c8c8d0', 140, 260, 50, 14); c.fillStyle = '#8ac0e8'; c.fillRect(144, 262, 42, 8);
    } else if (id === 'lawn') {
      rect(c, '#8a6a4a', 18, 54, 184, 248);
      for (i = 0; i < 4; i++) { rect(c, '#5aa04a', 30, 70 + i * 40, 160, 34); nib(c, '#3a7a2a', 2); sline(c, 30, 70 + i * 40 + 34, 190, 70 + i * 40 + 34); }
      c.fillStyle = '#5aa04a'; ell(c, 150, 254, 34, 22); c.fillStyle = '#4a8a3a'; ell(c, 150, 254, 18, 12);
    } else if (id === 'cloth') {
      rect(c, '#d8c8b0', 18, 54, 184, 248);
      rect(c, '#9a6a3a', 30, 90, 160, 180);
      rect(c, '#f4f0f4', 40, 100, 140, 160);
      nib(c, '#d0505a', 3); for (i = 0; i < 6; i++) { sline(c, 40 + i * 28, 100, 40 + i * 28, 260); sline(c, 40, 100 + i * 32, 180, 100 + i * 32); }
    } else if (id === 'sandpit') {
      rect(c, '#8ac06a', 18, 54, 184, 248);
      box(c, 34, 170, 130, 60, 30, '#a8784a', '#e8cc88', '#8a5a32');
      c.fillStyle = '#d0402a'; c.beginPath(); c.moveTo(120, 140); c.lineTo(132, 120); c.lineTo(140, 126); c.closePath(); c.fill();
      nib(c, '#3a6ac8', 5); sline(c, 136, 123, 150, 96);
    } else if (id === 'pool') {
      rect(c, '#8ac06a', 18, 54, 184, 248);
      c.fillStyle = '#3a8ad0'; ell(c, x, y + 30, 86, 40); c.fillStyle = '#6ab8f0'; ell(c, x, y + 12, 80, 34);
      nib(c, '#e8f4ff', 2); c.beginPath(); c.ellipse(x - 20, y + 8, 22, 6, 0, 0, TAU); c.stroke();
      c.fillStyle = '#f0c030'; ell(c, x + 30, y + 14, 12, 7);
    } else if (id === 'van') {
      rect(c, '#cfe6f6', 18, 54, 184, 248); rect(c, '#9aa0a8', 18, 250, 184, 52);
      rect(c, '#f4f4f0', 30, 130, 120, 110); rect(c, '#3a6ac8', 150, 170, 44, 70); rect(c, '#bfe0f2', 158, 178, 26, 26);
      rect(c, '#e8e4dc', 36, 136, 108, 98);
      [[40, 196, 34, 34], [76, 196, 34, 34], [112, 196, 30, 34], [40, 162, 34, 32], [76, 168, 30, 26]].forEach(function (b) { rect(c, '#c8945a', b[0], b[1], b[2], b[3]); nib(c, '#a8743a', 2); c.strokeRect(b[0], b[1], b[2], b[3]); });
      c.fillStyle = '#2a2a2e'; circ(c, 60, 244, 14); circ(c, 168, 244, 14);
    } else {
      rect(c, '#e6e2da', 18, 54, 184, 248);
      box(c, 40, 150, 110, 100, 40, '#c8945a', '#e0b07a', '#a8743a');
      nib(c, '#8a5a2a', 3); for (i = 1; i < 4; i++) sline(c, 40, 150 + i * 25, 150, 150 + i * 25);
      c.strokeRect(40, 150, 110, 100);
    }
  }

  /* ---------- the board on the right ---------- */
  var MX = 308, BG = '#20242a';
  var IX = { per: 252, area: 308, vol: 364 }, IY = 86;
  function sign(c, k, x, y, s, col) {
    col = col || '#d8dee8';
    if (k === 'per') { nib(c, col, s * 0.2); c.strokeRect(x - s, y - s * 0.7, s * 2, s * 1.4); }
    else if (k === 'area') { c.fillStyle = col; c.fillRect(x - s, y - s * 0.7, s * 2, s * 1.4); }
    else { c.globalAlpha *= 0.9; box(c, x - s * 0.8, y - s * 0.3, s * 1.2, s * 1.1, s * 0.7, col, '#ffffff', '#9aa4b4'); c.globalAlpha /= 0.9; }
  }
  /* the rectangle the board measures: 5 by 3 squares of 20, at (258, 166) */
  var RX = 258, RY = 166, SQ = 20;
  function board(c, C, e, t) {
    GG.dr.signs(c, AR, 'screen-areas', BG, 0.6, function (e2) { KINDS.forEach(function (K) { sign(e2, K.id, IX[K.id], IY, 13); }); });
    if (e <= 0) return;
    var k = C.k, g = ease(clamp((e - 0.15) / 0.6, 0, 1)), d = clamp((e - 0.5) / 0.3, 0, 1), i, j;
    c.globalAlpha = clamp(e * 3, 0, 1); nib(c, GOLD, 3); c.beginPath(); c.arc(IX[k], IY, 21, 0, TAU); c.stroke();
    c.globalAlpha = clamp(e * 2.5, 0, 1);
    if (k === 'per') {
      /* a gold line tracing all the way round the rectangle */
      nib(c, '#5a6270', 3); c.strokeRect(RX, RY, 5 * SQ, 3 * SQ);
      var L = 16 * SQ * g, P = [[RX, RY], [RX + 5 * SQ, RY], [RX + 5 * SQ, RY + 3 * SQ], [RX, RY + 3 * SQ], [RX, RY]];
      nib(c, GOLD, 5); c.beginPath(); c.moveTo(RX, RY);
      for (i = 1; i < 5 && L > 0; i++) { var sx = P[i][0] - P[i - 1][0], sy = P[i][1] - P[i - 1][1], sl = Math.abs(sx) + Math.abs(sy), f = Math.min(1, L / sl); c.lineTo(P[i - 1][0] + sx * f, P[i - 1][1] + sy * f); L -= sl; }
      c.stroke();
    } else if (k === 'area') {
      /* the rectangle filling with squares, row by row */
      var n = Math.floor(g * 15 + 0.0001);
      for (i = 0; i < 15; i++) { var cx = RX + (i % 5) * SQ, cy = RY + Math.floor(i / 5) * SQ; if (i < n) rect(c, i % 2 ? '#e8c040' : GOLD, cx + 1, cy + 1, SQ - 2, SQ - 2); }
      nib(c, '#5a6270', 2); for (i = 0; i <= 5; i++) sline(c, RX + i * SQ, RY, RX + i * SQ, RY + 3 * SQ); for (j = 0; j <= 3; j++) sline(c, RX, RY + j * SQ, RX + 5 * SQ, RY + j * SQ);
    } else {
      /* a box filling with cubes, layer by layer */
      var m = Math.floor(g * 8 + 0.0001), D = 14;
      /* each layer from the back row forward, so a nearer cube hides the one behind */
      for (i = 0; i < m; i++) {
        var lay = Math.floor(i / 4), q = [2, 3, 0, 1][i % 4], bx = 268 + (q % 2) * 28 + (q > 1 ? D : 0), by = 212 - lay * 28 - (q > 1 ? D * 0.6 : 0);
        box(c, bx, by, 28, 28, D, i % 2 ? '#e8c040' : GOLD, '#fff0a0', '#c89a20');
        nib(c, '#5a4a10', 1); c.strokeRect(bx, by, 28, 28);
      }
      nib(c, '#8a94a4', 2); c.strokeRect(268, 184, 56, 56);
      sline(c, 268, 184, 268 + 2 * D, 184 - 2 * D * 0.6); sline(c, 324, 184, 324 + 2 * D, 184 - 2 * D * 0.6); sline(c, 324, 240, 324 + 2 * D, 240 - 2 * D * 0.6);
      sline(c, 268 + 2 * D, 184 - 2 * D * 0.6, 324 + 2 * D, 184 - 2 * D * 0.6); sline(c, 324 + 2 * D, 184 - 2 * D * 0.6, 324 + 2 * D, 240 - 2 * D * 0.6);
    }
    c.globalAlpha = d;
    c.font = '800 15px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = GOLD;
    c.fillText(SAY2[k], MX, 282);
    c.fillStyle = '#d4dae4'; c.fillText(kindOf(k).name.toLowerCase(), MX, 122);
    c.globalAlpha = 1;
  }
  var SAY = { per: 'the way round', area: 'the surface covered', vol: 'the space inside' };
  var SAY2 = { per: '16 units round', area: '15 square units', vol: '8 cubic units' };

  /* the key at the side: the three signs */
  function icon(c, id, x, y) {
    rect(c, BG, x - 16, y - 16, 32, 32);
    sign(c, id, x, y, 10);
  }
  var effect = GG.dr.keyFx('What the job needs', KINDS, icon);

  /* ------------------------------------------------------------------ */
  var AR = GG.Areas = GG.dr.kit('areas', CARDS, KINDS, QS, RUN, HOLD, PER_DAY), order = AR.order, cardOf = AR.cardOf, kindOf = AR.kindOf;
  GG.pickTable(AR, {
    key: 'areas', pre: 'ar', per: PER_DAY, order: order, qs: QS, facts: GG.AREA_FACTS, next: 'nextCard',
    intro: 'Different jobs need different measures. The perimeter is the distance all the way round. The area is the surface something covers. The volume is the space inside it.',
    q: 'Does the job need the perimeter, the area or the volume?',
    run: 'Watch it measured\u2026', more: 'And a question about measuring shapes:',
    at: 'the measuring jobs board'
  });
  GG.tableBase(AR, { label: ['JOBS', 'measuring jobs board'], prompt: ['Tap to find out about perimeter, area and volume', 'Tap to look at today\u2019s measuring jobs'], spot: [161, 300, -1180, 7, true, 2], key: 'areas', pre: 'ar', hint: 'Near here there is a measuring jobs board. Does each job need the perimeter, the area or the volume?', wait: WAIT, qs: QS, cw: CW, ch: CH,
    /* a board with a gold square, half filled, on a stand. Painted once */
    sprite: [50, 54, function (c) {
      GG.dr.stand(c);
      c.fillStyle = BG; c.fillRect(-18, -46, 36, 30);
      c.fillStyle = GOLD; c.fillRect(-10, -40, 10, 18);
      c.strokeStyle = GOLD; c.lineWidth = 1.5; c.strokeRect(-10, -40, 20, 18);
    }], draw: ['ar-stage', GG.dr.scene(AR, 'screen-areas', BG, '#e2e4ea', '#f2f4f6', '#e2e6ea', paintThing, board, label, SAY), effect, cardOf, order, kindOf, RUN, HOLD, 508, true] });
})(window.GG = window.GG || {});
