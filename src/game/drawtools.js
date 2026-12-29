/* Guin's Garden - v1.401: Ruler, protractor, compasses or set square?

   A drawing tools board, four tools for measuring and drawing shapes: on
   the left of the card, a picture of something about one of them: a ruler
   (it measures lengths and helps draw straight lines; the usual one is
   about 30 cm long; one found at Mohenjo-daro, in the Indus Valley, is
   marked in steps of 33.5 mm; Anton Ullrich invented the folding ruler in
   1851), a
   protractor (it measures angles, in degrees; many are a half-circle of
   clear plastic marked to 180 degrees, and some are a full circle marked
   to 360; military ones are made to lay on top of detailed maps), a pair
   of compasses (two legs joined by a hinge, one with a spike and the
   other holding a pencil, for drawing circles and arcs; opening the legs
   changes the size of the circle; with a straight edge it is used to
   construct shapes in geometry, as Euclid did in his Elements) or a set
   square (a triangle for drawing lines at a right angle or another set
   angle; one usual kind has corners of 45, 45 and 90 degrees and the other
   30, 60 and 90; the simplest is clear plastic with its middle cut out,
   and long ago polished wood; in American English it is called a
   triangle); on the right, four little windows, where the card's one
   lights up in gold and comes to life: a pencil draws a straight line
   along a ruler, a protractor's pointer sweeps round its scale, a pair of
   compasses draws a circle, and a set square draws a line straight up from
   a straight edge. Each day three cards come up, one at a time, out of
   twelve, and she says which it is. The shapes boards have angles,
   triangles, circles and units of length, but none on the tools that
   measure and draw them.
   Checked (December 2026):
   - Wikipedia, Ruler: an instrument used to make length measurements,
     which also allows one to draw straighter lines; also called a rule,
     scale, line gauge, or metre stick; typically 12 in (30 cm) long; the
     oldest preserved measuring rod is a copper-alloy bar from c. 2650 BC;
     rulers made of ivory were in use in the Indus Valley Civilization
     before 1500 BC, and the Mohenjo-daro ruler is divided into units of
     33.5 mm; Anton Ullrich invented the folding ruler in 1851; long
     measuring rods have been superseded by the tape measure.
   - Wikipedia, Protractor: a measuring instrument, typically made of
     transparent plastic, for measuring angles; some are simple half-discs
     or full circles; most measure angles in degrees; a half circle one is
     marked to 180 degrees and a full one to 360; it is used in mechanics,
     engineering and geometry; most military protractors are designed to be
     laid on top of detailed topographic maps; a bevel protractor has one
     pivoted arm, for measuring or marking off angles.
   - Wikipedia, Compass (drawing tool): also known as a pair of compasses,
     a technical drawing instrument for inscribing circles or arcs; usually
     metal or plastic, with two legs connected by a hinge; typically one
     leg has a spike for anchoring and the other holds a pencil; the radius
     is changed by adjusting the angle between the legs; compasses with two
     spikes are used to measure distances on a map; compass-and-straightedge
     constructions illustrate plane geometry, and Euclid wrote of them in
     Book I of the Elements.
   - Wikipedia, Set square: a set square, or triangle in American English,
     is used in engineering and technical drawing, to give a straightedge
     at a right angle or another particular angle to a baseline; the
     simplest is a triangular piece of transparent plastic (formerly of
     polished wood) with its centre removed; the two usual forms are right
     triangles, one with angles of 90, 45 and 45 degrees and the other 30,
     60 and 90.
   Sparkles: 1 for each day's three, 1 more when all three were right, and
   1 for each of eight questions answered (one a day, after the three).
   Saved: Save.data.drawtools = { days, right (days with all three right),
   best, day, got (that day's answers: card id -> kind id), gotDay, q,
   qDay, qId, hinted }. */
(function (GG) {
  'use strict';
  var label = GG.dr.pillFn('rgba(58,52,92,0.84)');
  var rect = GG.dr.rect, nib = GG.dr.nib, sline = GG.dr.sline;
  var clamp = GG.dr.clamp, ease = GG.dr.ease, circ = GG.dr.circ;
  var WAIT = 9885;
  var CW = 600, CH = 400;
  var PER_DAY = 3;
  var KINDS = [
    { id: 'ru', name: 'Ruler', short: 'Ruler', secret: 'Measures lengths' },
    { id: 'pr', name: 'Protractor', short: 'Protractor', secret: 'Measures angles' },
    { id: 'co', name: 'Compasses', short: 'Compasses', secret: 'Draws circles' },
    { id: 'ss', name: 'Set square', short: 'Set square', secret: 'Lines at set angles' }
  ];
  var CARDS = [
    { id: 'thirty', k: 'ru', name: 'About 30 cm long', ask: 'The usual one is a strip about 30 centimetres long, or 12 inches, with marks along its edge.',
      says: 'Ruler! It measures lengths, and helps you draw straight lines.' },
    { id: 'indus', k: 'ru', name: 'Steps of 33.5 mm', ask: 'One found in the ancient city of Mohenjo-daro, in the Indus Valley, is marked in steps of 33.5 millimetres.',
      says: 'Ruler! In the Indus Valley, people used them before 1500 BC.' },
    { id: 'folding', k: 'ru', name: 'Folds up, 1851', ask: 'Anton Ullrich invented a kind that folds up, in 1851.',
      says: 'Ruler! It is also called a rule.' },
    { id: 'half', k: 'pr', name: 'From 0 to 180', ask: 'Many are a half-circle of clear plastic, marked from 0 to 180 degrees.',
      says: 'Protractor! It measures angles.' },
    { id: 'full', k: 'pr', name: 'Round to 360', ask: 'Some are a whole circle, marked all the way round to 360 degrees.',
      says: 'Protractor! Most measure angles in degrees.' },
    { id: 'maps', k: 'pr', name: 'On top of maps', ask: 'Ones made for armies are made to lie on top of detailed maps.',
      says: 'Protractor! It is used in engineering and geometry too.' },
    { id: 'spike', k: 'co', name: 'A spike and a pencil', ask: 'One of its legs has a spike at the end, and the other holds a pencil.',
      says: 'Compasses! The spike stays still while the pencil draws a circle round it.' },
    { id: 'hinge', k: 'co', name: 'Two legs, one hinge', ask: 'It has two legs joined by a hinge, and opening them wider makes a bigger circle.',
      says: 'Compasses! It is often called a pair of compasses.' },
    { id: 'euclid', k: 'co', name: 'With a straight edge', ask: 'With a straight edge, it is used to construct shapes in geometry, as Euclid did in his book the Elements.',
      says: 'Compasses! It draws circles and arcs.' },
    { id: 'fortyfive', k: 'ss', name: '45, 45 and 90', ask: 'One usual kind is a triangle with corners of 45, 45 and 90 degrees.',
      says: 'Set square! The other usual kind has corners of 30, 60 and 90 degrees.' },
    { id: 'american', k: 'ss', name: 'Its American name', ask: 'In American English, it is simply called a triangle.',
      says: 'Set square! It gives a straight edge at a right angle, or at another set angle.' },
    { id: 'hollow', k: 'ss', name: 'Hollow in the middle', ask: 'The simplest is a triangle of clear plastic with its middle cut out. Long ago, they were made of polished wood.',
      says: 'Set square! It is used in technical drawing.' }
  ];
  var RUN = 3.6, HOLD = 2.4;
  var QS = [
    { id: 'lengthq', q: 'About how long is a usual ruler?',
      opts: ['About 30 cm', 'About 3 cm', 'About 3 metres'], right: 0,
      why: 'A usual ruler is about 30 centimetres long, or 12 inches.' },
    { id: 'foldq', q: 'Who invented the folding ruler, in 1851?',
      opts: ['Anton Ullrich', 'Isaac Newton', 'Euclid'], right: 0,
      why: 'Anton Ullrich invented the folding ruler in 1851.' },
    { id: 'protq', q: 'What does a protractor measure?',
      opts: ['Angles', 'Weights', 'Temperatures'], right: 0,
      why: 'A protractor measures angles, most often in degrees.' },
    { id: 'halfq', q: 'Up to how many degrees is a half-circle protractor marked?',
      opts: ['180', '90', '360'], right: 0,
      why: 'A half-circle protractor is marked from 0 to 180 degrees; a full circle one goes to 360.' },
    { id: 'drawq', q: 'What does a pair of compasses draw?',
      opts: ['Circles and arcs', 'Only squares', 'Straight lines'], right: 0,
      why: 'A pair of compasses draws circles and arcs.' },
    { id: 'hingeq', q: 'What joins the two legs of a pair of compasses?',
      opts: ['A hinge', 'A spring', 'A magnet'], right: 0,
      why: 'The two legs of a pair of compasses are joined by a hinge.' },
    { id: 'cornerq', q: 'Which corners does one usual set square have?',
      opts: ['45, 45 and 90 degrees', '60, 60 and 60 degrees', '10, 20 and 30 degrees'], right: 0,
      why: 'One usual set square has corners of 45, 45 and 90 degrees; the other has 30, 60 and 90.' },
    { id: 'usaq', q: 'What is a set square called in American English?',
      opts: ['A triangle', 'A ruler', 'A wedge'], right: 0,
      why: 'In American English, a set square is called a triangle.' }
  ];
  GG.DRAWTOOLS_FACTS = [
    'A ruler is used to measure lengths, and to draw straighter lines.',
    'A ruler is also called a rule, a scale or a line gauge.',
    'The oldest measuring rod still kept is a bar of copper mixed with other metals, from about 2650 BC.',
    'Long measuring rods have now mostly been replaced by the tape measure.',
    'A protractor is usually made of clear plastic.',
    'Most protractors measure angles in degrees.',
    'A bevel protractor has an arm that turns, for measuring or marking angles.',
    'Compasses are usually made of metal or plastic.',
    'Compasses with two spikes can be used to measure distances on a map.',
    'Changing the angle between the legs of a pair of compasses changes the size of the circle it draws.',
    'A set square is used in engineering and technical drawing.',
    'Both usual kinds of set square are triangles with a right angle.'
  ];

  /* ---------- drawing helpers ---------- */
  var TAU = Math.PI * 2, GOLD = '#ffd84a', INK = '#2e3440', DEG = Math.PI / 180;
  var WOOD = '#f2d488', WOODD = '#c8a050', PLASTIC = 'rgba(160,210,240,0.55)', PLASTICD = '#4a8ab8', METAL = '#b8bcc8', METALD = '#6a7080', PENCIL = '#f4c430', LEAD = '#4a4a52', PAPER = '#fbfaf4';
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
  function rr(c, x, y, w, h, r) { c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r); c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath(); }
  function words(c, txt, x, y, size, col) {
    c.font = '800 ' + (size || 18) + 'px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
    c.fillStyle = col || INK; c.fillText(txt, x, y);
  }
  function box(c, txt, x, y, w) { c.fillStyle = '#ffffff'; c.fillRect(x - w / 2, y - 15, w, 30); words(c, txt, x, y, 18, INK); }
  /* squared paper */
  function paper(c, x, y, w, h, step) {
    c.fillStyle = PAPER; c.fillRect(x, y, w, h);
    nib(c, 'rgba(120,160,210,0.25)', 1);
    for (var gx = x + step; gx < x + w; gx += step) sline(c, gx, y, gx, y + h);
    for (var gy = y + step; gy < y + h; gy += step) sline(c, x, gy, x + w, gy);
  }
  /* a ruler: its top left corner at (x,y), len long and h wide, turned by ang; n marks along its top edge, every fifth longer */
  function ruler(c, x, y, len, h, ang, n, col) {
    c.save(); c.translate(x, y); c.rotate(ang || 0);
    c.fillStyle = WOODD; rr(c, 0, 0, len, h, Math.min(3, h / 4)); c.fill();
    c.fillStyle = col || WOOD; rr(c, 1, 1, len - 2, h - 2, Math.min(3, h / 4)); c.fill();
    nib(c, '#5a4a2a', Math.max(0.8, h / 22));
    n = n || 30;
    for (var i = 0; i <= n; i++) { var mx = 4 + (len - 8) * i / n, mh = i % 5 === 0 ? h * 0.45 : h * 0.25; if (i % 10 === 0) mh = h * 0.6; sline(c, mx, 1, mx, 1 + mh); }
    c.restore();
  }
  /* a protractor: the middle of its straight edge at (x,y), r across; full draws the whole circle; ang turns it */
  function protractor(c, x, y, r, full, ang) {
    c.save(); c.translate(x, y); c.rotate(ang || 0);
    c.fillStyle = PLASTIC; c.beginPath(); if (full) c.arc(0, 0, r, 0, TAU); else { c.moveTo(-r, 0); c.arc(0, 0, r, Math.PI, TAU); c.closePath(); } c.fill();
    nib(c, PLASTICD, Math.max(1, r / 40)); c.beginPath(); if (full) c.arc(0, 0, r, 0, TAU); else { c.moveTo(-r, 0); c.arc(0, 0, r, Math.PI, TAU); c.closePath(); } c.stroke();
    var top = full ? 360 : 180;
    for (var d = 0; d <= top; d += 5) {
      if (full && d === 360) continue;
      var a = -d * DEG, len = d % 30 === 0 ? 0.2 : d % 10 === 0 ? 0.13 : 0.07;
      nib(c, PLASTICD, Math.max(0.6, r / (d % 10 === 0 ? 60 : 90)));
      sline(c, Math.cos(a) * r, Math.sin(a) * r, Math.cos(a) * r * (1 - len), Math.sin(a) * r * (1 - len));
    }
    nib(c, PLASTICD, Math.max(0.6, r / 80)); c.beginPath(); if (full) c.arc(0, 0, r * 0.62, 0, TAU); else c.arc(0, 0, r * 0.62, Math.PI, TAU); c.stroke();
    if (!full) sline(c, -r, 0, r, 0);
    c.fillStyle = PLASTICD; circ(c, 0, 0, Math.max(1.2, r / 30));
    nib(c, PLASTICD, Math.max(0.6, r / 80)); sline(c, 0, 0, 0, -r * 0.22);
    c.restore();
  }
  /* a pair of compasses: its spike at (px,py), its pencil's tip d away at angle a; legs L long */
  function compasses(c, px, py, d, a, L, up) {
    var qx = px + Math.cos(a) * d, qy = py + Math.sin(a) * d, mx = (px + qx) / 2, my = (py + qy) / 2, h = Math.sqrt(Math.max(1, L * L - d * d / 4));
    /* the hinge sits above the middle, on the side away from the paper (up the page) */
    var nx = -Math.sin(a), ny = Math.cos(a); if (ny > 0) { nx = -nx; ny = -ny; }
    if (Math.abs(ny) < 0.3) { nx = 0; ny = -1; }
    var hx = mx + nx * h, hy = my + ny * h, w = Math.max(2, L / 16);
    if (up) { hx = mx; hy = Math.min(py, qy) - Math.sqrt(Math.max(1, L * L - (qx - px) * (qx - px) / 4)); nx = 0; ny = -1; }
    nib(c, METALD, w + 1.5); sline(c, hx, hy, px, py); sline(c, hx, hy, qx + (hx - qx) * 0.22, qy + (hy - qy) * 0.22);
    nib(c, METAL, w); sline(c, hx, hy, px, py); sline(c, hx, hy, qx + (hx - qx) * 0.22, qy + (hy - qy) * 0.22);
    /* the pencil, held in the second leg */
    var ql = Math.hypot(hx - qx, hy - qy) || 1, ux = (hx - qx) / ql, uy = (hy - qy) / ql;
    nib(c, PENCIL, w * 1.4); sline(c, qx + ux * L * 0.08, qy + uy * L * 0.08, qx + ux * L * 0.34, qy + uy * L * 0.34);
    nib(c, '#f2d8b0', w * 1.1); sline(c, qx + ux * L * 0.02, qy + uy * L * 0.02, qx + ux * L * 0.09, qy + uy * L * 0.09);
    c.fillStyle = LEAD; circ(c, qx, qy, Math.max(1, w * 0.45));
    c.fillStyle = METALD; circ(c, hx, hy, w * 1.3); c.fillStyle = METAL; circ(c, hx, hy, w * 0.7);
    nib(c, METALD, w * 1.2); sline(c, hx, hy, hx + nx * L * 0.2, hy + ny * L * 0.2);
    c.fillStyle = METALD; circ(c, px, py, Math.max(1, w * 0.4));
    return { hx: hx, hy: hy, qx: qx, qy: qy };
  }
  /* a set square: its right-angled corner at (x,y), its base s long going right and its upright side going up; k is 45 or 30 (the angle at its top); hollow cuts its middle out */
  function setSquare(c, x, y, s, k, col, edge, hollow, ang) {
    var hgt = k === 45 ? s : s * Math.tan(60 * DEG);
    if (k === 30) hgt = s / Math.tan(30 * DEG);
    c.save(); c.translate(x, y); c.rotate(ang || 0);
    c.fillStyle = col || PLASTIC; c.beginPath(); c.moveTo(0, 0); c.lineTo(s, 0); c.lineTo(0, -hgt); c.closePath();
    if (hollow) { var m = s * 0.17, K = Math.sqrt(1 / (s * s) + 1 / (hgt * hgt)); c.moveTo(m, -m); c.lineTo(m, -hgt * (1 - m / s - m * K)); c.lineTo(s * (1 - m / hgt - m * K), -m); c.closePath(); }
    c.fill('evenodd');
    nib(c, edge || PLASTICD, Math.max(1, s / 60)); c.stroke();
    c.restore();
    return hgt;
  }
  function pencil(c, x, y, len, ang) {
    c.save(); c.translate(x, y); c.rotate(ang);
    nib(c, PENCIL, len / 7); sline(c, len * 0.18, 0, len, 0);
    c.fillStyle = '#f2d8b0'; c.beginPath(); c.moveTo(0, 0); c.lineTo(len * 0.2, -len / 14); c.lineTo(len * 0.2, len / 14); c.closePath(); c.fill();
    c.fillStyle = LEAD; c.beginPath(); c.moveTo(0, 0); c.lineTo(len * 0.07, -len / 40); c.lineTo(len * 0.07, len / 40); c.closePath(); c.fill();
    c.fillStyle = '#e88a9a'; c.fillRect(len, -len / 14, len * 0.1, len / 7);
    c.restore();
  }
  /* ---------- the pictures on the left, painted once ---------- */
  function desk(c) { backdrop(c, 18, 54, 184, 248, '#e8e4f2', '#d8d2e8'); }
  function paintThing(c, id) {
    c.lineCap = 'round'; c.lineJoin = 'round';
    c.save(); c.beginPath(); c.rect(18, 54, 184, 248); c.clip();
    if (id === 'thirty') {
      desk(c);
      paper(c, 26, 120, 168, 130, 14);
      ruler(c, 24, 160, 172, 34, 0, 30);
      nib(c, '#4a4a52', 2); sline(c, 30, 214, 190, 214);
      nib(c, '#4a4a52', 2); sline(c, 30, 208, 30, 220); sline(c, 190, 208, 190, 220);
      box(c, '30 cm', 110, 92, 76);
      tag(c, 'about 30 cm long', 110, 282);
    } else if (id === 'indus') {
      backdrop(c, 18, 54, 184, 248, '#f2e4c8', '#e2cc9e');
      /* an old ruler, worn and cream-coloured, lying on sand, with its marks in equal steps */
      c.fillStyle = '#d8c090'; ell(c, 110, 250, 110, 24);
      c.save(); c.translate(110, 168); c.rotate(-0.12);
      c.fillStyle = '#c8b48a'; rr(c, -82, -16, 164, 32, 6); c.fill();
      c.fillStyle = '#f0e6cc'; rr(c, -80, -14, 160, 28, 6); c.fill();
      nib(c, '#7a6040', 2); for (var i = 0; i < 9; i++) { var mx = -72 + i * 18; sline(c, mx, -14, mx, i % 2 ? -4 : 2); }
      c.fillStyle = '#7a6040'; circ(c, -72 + 18 * 4, 6, 2.4);
      c.restore();
      box(c, '33.5 mm', 110, 92, 96);
      nib(c, '#5a4a2a', 2); sline(c, 92, 118, 92, 130); sline(c, 110, 116, 110, 128); sline(c, 92, 124, 110, 122);
      tag(c, 'steps of 33.5 mm', 110, 282);
    } else if (id === 'folding') {
      desk(c);
      /* a folding ruler, partly open, its sections zig-zagging */
      var pts = [[34, 236], [74, 150], [114, 236], [154, 150], [178, 196]];
      for (var k = 0; k < pts.length - 1; k++) {
        var a0 = pts[k], a1 = pts[k + 1], ang = Math.atan2(a1[1] - a0[1], a1[0] - a0[0]), L = Math.hypot(a1[0] - a0[0], a1[1] - a0[1]);
        c.save(); c.translate(a0[0], a0[1]); c.rotate(ang); ruler(c, -6, -8, L + 12, 16, 0, 10, k % 2 ? '#f4dc98' : WOOD); c.restore();
      }
      for (k = 1; k < pts.length - 1; k++) { c.fillStyle = METALD; circ(c, pts[k][0], pts[k][1], 4); c.fillStyle = METAL; circ(c, pts[k][0], pts[k][1], 2); }
      box(c, '1851', 110, 82, 70);
      tag(c, 'folds up, 1851', 110, 282);
    } else if (id === 'half') {
      desk(c); paper(c, 18, 110, 184, 160, 16);
      protractor(c, 110, 226, 84, false);
      nib(c, '#c84a3a', 2.5); sline(c, 110, 226, 194, 226); sline(c, 110, 226, 110 + Math.cos(-60 * DEG) * 92, 226 + Math.sin(-60 * DEG) * 92);
      nib(c, '#c84a3a', 2); c.beginPath(); c.arc(110, 226, 22, -60 * DEG, 0); c.stroke();
      box(c, '0 to 180', 110, 82, 96);
      tag(c, 'from 0 to 180', 110, 282);
    } else if (id === 'full') {
      desk(c); paper(c, 18, 54, 184, 248, 16);
      protractor(c, 110, 166, 76, true);
      box(c, '360', 110, 70, 60);
      tag(c, 'round to 360', 110, 282);
    } else if (id === 'maps') {
      /* a map with contour lines, and a clear protractor lying on it */
      backdrop(c, 18, 54, 184, 248, '#e4eecc', '#d4e2b8');
      nib(c, '#a8784a', 1.5);
      for (var r = 0; r < 5; r++) { c.beginPath(); c.ellipse(70, 110, 18 + r * 12, 12 + r * 9, 0.4, 0, TAU); c.stroke(); }
      for (r = 0; r < 4; r++) { c.beginPath(); c.ellipse(160, 210, 14 + r * 11, 10 + r * 8, -0.3, 0, TAU); c.stroke(); }
      nib(c, '#5a9ad8', 3); c.beginPath(); c.moveTo(18, 250); c.quadraticCurveTo(90, 220, 120, 260); c.quadraticCurveTo(150, 290, 202, 270); c.stroke();
      nib(c, '#8a6a4a', 2); c.setLineDash([5, 4]); sline(c, 30, 70, 196, 140); c.setLineDash([]);
      c.save(); c.translate(110, 170); c.rotate(0.3);
      c.fillStyle = PLASTIC; c.fillRect(-60, -60, 120, 120); nib(c, PLASTICD, 1.5); c.strokeRect(-60, -60, 120, 120);
      protractor(c, 0, 0, 52, true);
      c.restore();
      tag(c, 'on top of maps', 110, 282);
    } else if (id === 'spike') {
      desk(c); paper(c, 18, 54, 184, 248, 16);
      nib(c, LEAD, 2); c.beginPath(); c.arc(96, 206, 62, -0.2, Math.PI * 1.35); c.stroke();
      compasses(c, 96, 206, 62, -0.2, 100);
      tag(c, 'a spike and a pencil', 110, 282);
    } else if (id === 'hinge') {
      desk(c); paper(c, 18, 54, 184, 248, 16);
      nib(c, LEAD, 2); c.beginPath(); c.arc(60, 222, 18, 0, TAU); c.stroke();
      c.beginPath(); c.arc(150, 222, 44, 0, TAU); c.stroke();
      compasses(c, 60, 222, 18, 0, 70);
      compasses(c, 150, 222, 44, 0, 70);
      tag(c, 'two legs, one hinge', 110, 282);
    } else if (id === 'euclid') {
      desk(c); paper(c, 18, 54, 184, 248, 16);
      /* two circles through each other's middles, and the triangle they make, drawn with a straight edge */
      nib(c, '#8a8ab0', 1.5); c.beginPath(); c.arc(84, 200, 52, 0, TAU); c.stroke(); c.beginPath(); c.arc(136, 200, 52, 0, TAU); c.stroke();
      var tx = 110, ty = 200 - 52 * Math.sin(60 * DEG);
      nib(c, '#c84a3a', 3); c.beginPath(); c.moveTo(84, 200); c.lineTo(136, 200); c.lineTo(tx, ty); c.closePath(); c.stroke();
      c.fillStyle = '#c84a3a'; circ(c, 84, 200, 3); circ(c, 136, 200, 3); circ(c, tx, ty, 3);
      c.fillStyle = '#d8d4e4'; rr(c, 24, 236, 172, 16, 3); c.fill(); nib(c, '#9a96b0', 1.5); rr(c, 24, 236, 172, 16, 3); c.stroke();
      tag(c, 'with a straight edge', 110, 282);
    } else if (id === 'fortyfive') {
      desk(c); paper(c, 18, 54, 184, 248, 16);
      setSquare(c, 50, 236, 130, 45, PLASTIC, PLASTICD, true);
      words(c, '90', 66, 220, 16, INK); words(c, '45', 154, 224, 16, INK); words(c, '45', 60, 132, 16, INK);
      tag(c, '45, 45 and 90', 110, 282);
    } else if (id === 'american') {
      desk(c);
      setSquare(c, 40, 246, 96, 30, PLASTIC, PLASTICD, true);
      /* a speech bubble with its American name */
      c.fillStyle = '#ffffff'; rr(c, 96, 86, 96, 40, 12); c.fill();
      c.beginPath(); c.moveTo(118, 124); c.lineTo(106, 146); c.lineTo(132, 124); c.closePath(); c.fill();
      words(c, 'triangle', 144, 106, 17, INK);
      tag(c, 'its American name', 110, 282);
    } else if (id === 'hollow') {
      desk(c); paper(c, 18, 54, 184, 248, 16);
      setSquare(c, 30, 236, 104, 45, PLASTIC, PLASTICD, true);
      setSquare(c, 142, 236, 54, 30, '#c89a5a', '#8a5a2a', true);
      tag(c, 'hollow in the middle', 110, 282);
    }
    c.restore();
  }

  /* ---------- the board on the right: four windows, one for each ---------- */
  var BG = '#3a345c';
  var IX = { ru: 238, pr: 284, co: 330, ss: 376 }, IY = 86;
  var WX = { ru: 222, pr: 310, co: 222, ss: 310 }, WY = { ru: 140, pr: 140, co: 206, ss: 206 }, WW = 84, WH = 62;
  /* each window's go lasts 3 seconds; how far through it is, from 0 to 1 */
  function beat(t) { return (((+t || 0) % 3) + 3) % 3 / 3; }
  /* how far along it is: 0, up to 1, held, then back to 0 */
  function swell(t) { var s = beat(t); return s < 0.55 ? ease(s / 0.55) : s < 0.85 ? 1 : 1; }
  function windowArt(c, k, x, y, t, lit) {
    c.save(); c.beginPath(); c.rect(x, y, WW, WH); c.clip();
    paper(c, x, y, WW, WH, 8);
    var f = lit ? swell(t) : 0;
    c.lineCap = 'round'; c.lineJoin = 'round';
    if (k === 'ru') {
      /* a pencil draws a straight line along the ruler */
      ruler(c, x + 6, y + 30, 72, 14, 0, 20);
      var ex = x + 10 + 64 * f;
      if (f > 0) { nib(c, LEAD, 1.6); sline(c, x + 10, y + 29, ex, y + 29); }
      pencil(c, ex, y + 29, 26, -2.1);
    } else if (k === 'pr') {
      /* the pointer sweeps round from 0, and the angle it makes is marked */
      var cx = x + WW / 2, cy = y + 52, an = 150 * f;
      protractor(c, cx, cy, 34, false);
      nib(c, '#c84a3a', 2); sline(c, cx, cy, cx + 38, cy);
      sline(c, cx, cy, cx + Math.cos(-an * DEG) * 38, cy + Math.sin(-an * DEG) * 38);
      if (an > 2) { nib(c, GOLD, 2.5); c.beginPath(); c.arc(cx, cy, 12, -an * DEG, 0); c.stroke(); }
    } else if (k === 'co') {
      /* the pencil leg goes round the spike, drawing a circle */
      var px = x + WW / 2, py = y + 45, a0 = -0.6, a1 = a0 + TAU * f;
      if (f > 0) { nib(c, LEAD, 1.6); c.beginPath(); c.arc(px, py, 15, a0, a1); c.stroke(); }
      compasses(c, px, py, 15, a1, 22, true);
    } else {
      /* the set square slides along the straight edge, and a pencil draws a line straight up along it */
      var sx = x + 22 + 0 * f;
      c.fillStyle = '#d8d4e4'; c.fillRect(x + 4, y + 50, WW - 8, 8); nib(c, '#9a96b0', 1); c.strokeRect(x + 4, y + 50, WW - 8, 8);
      setSquare(c, sx, y + 50, 40, 45, PLASTIC, PLASTICD, true);
      var top = y + 50 - 38 * f;
      if (f > 0) { nib(c, LEAD, 1.6); sline(c, sx - 1.5, y + 49, sx - 1.5, top); }
      pencil(c, sx - 1.5, top, 24, -2.4);
    }
    c.restore();
  }
  var SAY = { ru: 'a straight line drawn', pr: 'an angle measured', co: 'a circle drawn round', ss: 'a line at a right angle' };
  function board(c, C, e, t) {
    GG.dr.signs(c, SET, 'screen-drawtools', BG, 0.6, function (e2) {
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

  /* the key at the side: a little drawing of each */
  function sign(c, k, x, y) {
    c.save(); c.beginPath(); c.arc(x, y, 15, 0, TAU); c.clip();
    c.fillStyle = PAPER; c.fillRect(x - 15, y - 15, 30, 30);
    c.lineCap = 'round'; c.lineJoin = 'round';
    if (k === 'ru') ruler(c, x - 15, y + 2, 32, 9, -0.6, 8);
    else if (k === 'pr') protractor(c, x, y + 7, 13, false);
    else if (k === 'co') compasses(c, x - 7, y + 10, 14, 0, 18);
    else setSquare(c, x - 9, y + 9, 19, 45, PLASTIC, PLASTICD, true);
    c.restore();
  }
  function icon(c, id, x, y) {
    rect(c, BG, x - 16, y - 16, 32, 32);
    sign(c, id, x, y);
  }
  var effect = GG.dr.keyFx('Which tool is it?', KINDS, icon, [430, 156, 456, 528, 110, [140, 48, 44, 15, 'name', 1]]);

  /* ------------------------------------------------------------------ */
  var SET = GG.DrawTools = GG.dr.kit('drawtools', CARDS, KINDS, QS, RUN, HOLD, PER_DAY), order = SET.order, cardOf = SET.cardOf, kindOf = SET.kindOf;
  SET.beat = beat; SET.swell = swell;
  GG.pickTable(SET, {
    key: 'drawtools', pre: 'vf', per: PER_DAY, order: order, qs: QS, facts: GG.DRAWTOOLS_FACTS, next: 'nextCard',
    intro: 'A ruler, a protractor, a pair of compasses and a set square are four tools for measuring and drawing shapes.',
    q: 'Which tool is it?',
    run: 'Off to find out\u2026', more: 'And a question about drawing tools:',
    at: 'the drawing tools board'
  });
  GG.tableBase(SET, { label: ['DRAWING TOOLS', 'drawing tools board'], prompt: ['Tap to look at drawing tools', 'Tap to look at today\u2019s drawing tool cards'], spot: [328, -1180, 300, 14, true, 2], key: 'drawtools', pre: 'vf', hint: 'Near here there is a drawing tools board. Is each card about a ruler, a protractor, a pair of compasses or a set square?', wait: WAIT, qs: QS, cw: CW, ch: CH,
    /* a little board on a stand, with a set square and a ruler. Painted once */
    sprite: [50, 54, function (c) {
      GG.dr.stand(c);
      c.fillStyle = BG; c.fillRect(-18, -50, 36, 34);
      c.fillStyle = PAPER; c.fillRect(-15, -47, 30, 28);
      c.lineCap = 'round'; c.lineJoin = 'round';
      setSquare(c, -11, -23, 18, 45, PLASTIC, PLASTICD, true);
      ruler(c, -14, -26, 28, 5, 0, 6);
    }], draw: ['vf-stage', GG.dr.scene(SET, 'screen-drawtools', BG, '#f6f4ea', '#faf8f0', '#f6f4ea', paintThing, board, label, SAY), effect, cardOf, order, kindOf, RUN, HOLD, 508, true] });
})(window.GG = window.GG || {});
