/* Guin's Garden - v1.161: Inside the Earth

   A little table with a model of the Earth on it, with a slice cut out to
   show the layers inside. Each day three cards come up, one at a time,
   out of twelve clues: the thinnest layer, the one that makes the Earth's
   magnetic field, the solid metal ball at the centre. She says which
   layer it is: the crust, the mantle, the outer core or the inner core.
   Then a drill goes down into the model to that layer, and it lights up.

   Every fact was checked (December 2026), from National Geographic
   Education's encyclopedia entries:
   - "Crust": the crust is the outermost layer of Earth; it is made of
     solid rocks and minerals; it is just 1 percent of Earth's mass;
     oceanic crust extends 5 to 10 km beneath the ocean floor, and
     continental crust can be as thick as 70 km.
   - "Mantle": about 2,900 km thick, making up 84 percent of Earth's total
     volume; mostly solid rock, but soft and able to move in places; the
     rocks mostly silicates; from about 1,000 degrees C near the crust to
     3,700 degrees C near the core; the lava that erupts from volcanic
     fissures is the asthenosphere (the upper mantle) melted into magma.
   - "Core": made almost entirely of metal, iron and nickel; found about
     2,900 km below Earth's surface; the outer core, about 2,200 km thick,
     mostly liquid iron and nickel, between 4,500 and 5,500 degrees C, and
     its churning metal creates and sustains Earth's magnetic field; the
     inner core is not liquid, about 5,200 degrees C, and the pressure of
     the rest of the planet keeps its iron from melting.
   And the order of the layers from the outside in (crust, mantle, outer
   core, inner core) as in Oak National Academy's KS2 lesson "Volcanoes
   and their features" (see volcano.js).

   Sparkles: 1 for each day's three, 1 more when all three were right, and
   1 for each of eight questions answered (one a day, after the three).
   Saved: Save.data.earthlayers = { days, right (days with all three
   right), best, day, got (that day's answers: card id -> 'crust',
   'mantle', 'outer' or 'inner'), gotDay, q, qDay, qId, hinted }. */
(function (GG) {
  'use strict';
  var pen = GG.dr.pen, shut = GG.dr.shut, rect = GG.dr.rect, cfont = GG.dr.cfont, nib = GG.dr.nib, sline = GG.dr.sline;
  var ell = GG.dr.ell0, clamp = GG.dr.clamp, ease = GG.dr.ease;

  var TAU = Math.PI * 2;
  /* garden frames before it works out where it stands, one slot after the energy sources table */
  var WAIT = 2685;
  var CW = 600, CH = 400;
  var PER_DAY = 3;

  var KINDS = [
    { id: 'crust', name: 'The crust', secret: 'Thin, solid rock' },
    { id: 'mantle', name: 'The mantle', secret: 'Thick, hot rock' },
    { id: 'outer', name: 'The outer core', secret: 'Liquid metal' },
    { id: 'inner', name: 'The inner core', secret: 'A solid metal ball' }
  ];
  var CARDS = [
    { id: 'ground', k: 'crust', name: 'Under our feet', ask: 'The solid rock right under our feet, where the soil, the seas and the mountains are.',
      says: 'The crust! It is the outermost layer of the Earth, made of solid rocks and minerals.' },
    { id: 'thin', k: 'crust', name: 'The thinnest', ask: 'The thinnest layer: under the oceans it is only 5 to 10 kilometres deep.',
      says: 'The crust! It is 5 to 10 kilometres thick under the oceans, and up to about 70 kilometres under the land.' },
    { id: 'light', k: 'crust', name: 'A tiny share', ask: 'The layer that holds just 1 percent of the Earth\u2019s mass.',
      says: 'The crust! For all the mountains and seas on it, it is just 1 percent of the Earth\u2019s mass.' },
    { id: 'thick', k: 'mantle', name: 'The thickest', ask: 'The thickest layer: about 2,900 kilometres of hot rock.',
      says: 'The mantle! It is about 2,900 kilometres thick.' },
    { id: 'most', k: 'mantle', name: 'Most of the Earth', ask: 'The layer that takes up most of the Earth: 84 percent of its volume.',
      says: 'The mantle! It makes up 84 percent of the Earth\u2019s volume.' },
    { id: 'soft', k: 'mantle', name: 'Soft, hot rock', ask: 'Hot rock just under the crust, mostly solid, but soft enough in places to move and to melt into magma.',
      says: 'The mantle! Its rock is mostly solid, but in places it is soft enough to move, and some of it melts into the magma that volcanoes erupt.' },
    { id: 'liquid', k: 'outer', name: 'Runny metal', ask: 'A layer of liquid metal, deep under all the rock.',
      says: 'The outer core! It is mostly liquid iron and nickel, between 4,500\u00b0C and 5,500\u00b0C.' },
    { id: 'magnet', k: 'outer', name: 'The compass maker', ask: 'The layer whose churning metal makes the Earth\u2019s magnetic field, which a compass needle lines up with.',
      says: 'The outer core! Its moving liquid metal makes the Earth\u2019s magnetic field.' },
    { id: 'metal', k: 'outer', name: 'Metal begins', ask: 'The first layer you would reach that is metal instead of rock, about 2,900 kilometres down.',
      says: 'The outer core! The core starts about 2,900 kilometres below the surface, and it is made almost entirely of iron and nickel.' },
    { id: 'ball', k: 'inner', name: 'The centre', ask: 'A solid metal ball at the very centre of the Earth.',
      says: 'The inner core! It is a solid ball of iron and nickel, right at the centre.' },
    { id: 'hot', k: 'inner', name: 'Hot but solid', ask: 'A layer about 5,200\u00b0C, and yet solid, not liquid.',
      says: 'The inner core! It is about 5,200\u00b0C, but it stays solid.' },
    { id: 'squeeze', k: 'inner', name: 'Squeezed solid', ask: 'So squeezed by the weight of the whole planet above it that its iron cannot melt.',
      says: 'The inner core! The pressure of the rest of the planet stops its iron from melting.' }
  ];
  var RUN = 3.2, HOLD = 2.4;

  var QS = [
    { id: 'order', q: 'Which list goes from the outside of the Earth to the centre?',
      opts: ['Crust, mantle, outer core, inner core', 'Inner core, outer core, mantle, crust', 'Mantle, crust, inner core, outer core'], right: 0,
      why: 'From the outside in: the crust, the mantle, the outer core and, at the centre, the inner core.' },
    { id: 'metal', q: 'What is the Earth\u2019s core mostly made of?',
      opts: ['Iron and nickel', 'Rock and soil', 'Water and ice'], right: 0,
      why: 'The core is made almost entirely of metal: iron and nickel.' },
    { id: 'thickest', q: 'Which layer is the thickest?',
      opts: ['The mantle', 'The crust', 'The inner core'], right: 0,
      why: 'The mantle is about 2,900 kilometres thick, and it makes up 84 percent of the Earth\u2019s volume.' },
    { id: 'liquid', q: 'Which layer is liquid?',
      opts: ['The outer core', 'The inner core', 'The crust'], right: 0,
      why: 'The outer core is mostly liquid iron and nickel. The inner core is solid.' },
    { id: 'magnet', q: 'What makes the Earth\u2019s magnetic field, the one a compass needle lines up with?',
      opts: ['Liquid metal moving in the outer core', 'Magnets buried in the crust', 'The Moon pulling on the Earth'], right: 0,
      why: 'The churning liquid metal of the outer core makes the Earth\u2019s magnetic field.' },
    { id: 'solid', q: 'Why is the inner core solid, even though it is so hot?',
      opts: ['The weight of the whole planet presses on it', 'It is made of ice', 'It is the coldest layer of all'], right: 0,
      why: 'The pressure of the rest of the planet keeps its iron from melting.' },
    { id: 'crust', q: 'How thick is the crust under the oceans?',
      opts: ['About 5 to 10 kilometres', 'About 2,900 kilometres, like the mantle', 'About 1 metre'], right: 0,
      why: 'Under the oceans the crust is about 5 to 10 kilometres thick. Under the land it can be about 70 kilometres.' },
    { id: 'hot', q: 'About how hot is the inner core?',
      opts: ['About 5,200\u00b0C', 'About 100\u00b0C', 'About 20\u00b0C, like a warm day'], right: 0,
      why: 'The inner core is about 5,200\u00b0C.' }
  ];

  GG.EARTHLAYERS_FACTS = [
    'The Earth has four layers. From the outside in, they are the crust, the mantle, the outer core and the inner core.',
    'The crust is the outermost layer, made of solid rocks and minerals. It is just 1 percent of the Earth\u2019s mass.',
    'The crust is 5 to 10 kilometres thick under the oceans, and up to about 70 kilometres thick under the land.',
    'The mantle is about 2,900 kilometres thick and makes up 84 percent of the Earth\u2019s volume. It is mostly solid rock.',
    'The mantle is about 1,000\u00b0C near the crust and about 3,700\u00b0C near the core.',
    'The core starts about 2,900 kilometres below the surface. It is made almost entirely of metal: iron and nickel.',
    'The outer core is liquid metal, between 4,500\u00b0C and 5,500\u00b0C. Its churning makes the Earth\u2019s magnetic field.',
    'The inner core is a solid ball of iron and nickel, about 5,200\u00b0C. The pressure of the rest of the planet stops it from melting.'
  ];

  function poly(c, P) { pen(c, P[0], P[1]); for (var i = 2; i < P.length; i += 2) c.lineTo(P[i], P[i + 1]); shut(c); }
  function circ(c, x, y, r) { c.beginPath(); c.arc(x, y, Math.max(0.1, r), 0, TAU); c.fill(); }
  function hz(a, b) { var x = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return x - Math.floor(x); }
  function cardOf(id) { for (var i = 0; i < CARDS.length; i++) if (CARDS[i].id === id) return CARDS[i]; return null; }
  function kindOf(id) { for (var i = 0; i < KINDS.length; i++) if (KINDS[i].id === id) return KINDS[i]; return KINDS[0]; }
  /* today's three: never all the same answer */
  function order() {
    var o = GG.answerOrder ? GG.answerOrder('earthlayers-order', CARDS.length) : CARDS.map(function (x, i) { return i; }), out = [], i;
    for (i = 0; i < o.length && out.length < PER_DAY; i++) {
      var T = CARDS[o[i]];
      if (out.length === PER_DAY - 1 && out.every(function (U) { return U.k === T.k; })) continue;
      out.push(T);
    }
    return out;
  }

  /* ---------- the pieces ---------- */
  function label(c, text, x, y) {
    cfont(c, '800 16px Nunito, sans-serif');
    var w = c.measureText(text).width + 16;
    rect(c, 'rgba(255,255,255,0.94)', x - w / 2, y - 13, w, 26);
    c.fillStyle = '#3a3a28'; c.fillText(text, x, y);
  }
  /* the model: the Earth, with a quarter cut out (the top right) to show the
     layers. The crust is drawn far thicker than it really is, or it would
     be thinner than a line */
  var EX = 200, EY = 222, R = 140;
  var LAY = { crust: [131, 140, '#8a6a4a'], mantle: [77, 131, '#d8602a'], outer: [27, 77, '#f0a020'], inner: [0, 27, '#fff0a0'] };
  var ORDER = ['crust', 'mantle', 'outer', 'inner'];
  function sector(c, r0, r1, col) {
    c.fillStyle = col; c.beginPath(); c.arc(EX, EY, r1, -Math.PI / 2, 0);
    if (r0 > 0) c.arc(EX, EY, r0, 0, -Math.PI / 2, true); else c.lineTo(EX, EY);
    c.closePath(); c.fill();
  }
  function earth(c, t, hi, glow) {
    /* the stand */
    rect(c, '#8a6a4a', EX - 50, EY + R + 2, 100, 12); rect(c, '#6a5038', EX - 6, EY + R - 8, 12, 12);
    /* the seas and the land */
    c.fillStyle = '#3a7ac8'; circ(c, EX, EY, R);
    c.save(); c.beginPath(); c.arc(EX, EY, R, 0, TAU); c.clip();
    c.fillStyle = '#5aa04a';
    ell(c, EX - 70, EY - 30, 50, 34, 0.4); ell(c, EX - 40, EY + 60, 40, 56, -0.3); ell(c, EX + 60, EY + 70, 46, 30, 0.2); ell(c, EX - 110, EY + 30, 24, 40, 0);
    c.fillStyle = 'rgba(255,255,255,0.12)'; circ(c, EX - 40, EY - 50, 70);
    c.restore();
    /* the slice cut out, layer by layer */
    for (var i = 0; i < ORDER.length; i++) {
      var L = LAY[ORDER[i]], on = hi === ORDER[i];
      sector(c, L[0], L[1], L[2]);
      if (on && glow > 0) sector(c, L[0], L[1], 'rgba(255,255,255,' + (glow * (0.35 + 0.15 * Math.sin(t * 6))) + ')');
    }
    /* the outer core churns: little swirls */
    c.save(); nib(c, 'rgba(255,240,180,0.6)', 2);
    for (i = 0; i < 4; i++) { var a = -Math.PI / 2 + (i + 0.5) * Math.PI / 8 + Math.sin(t * 1.5 + i) * 0.05; c.beginPath(); c.arc(EX + Math.cos(a) * 52, EY + Math.sin(a) * 52, 6, t * 3 + i, t * 3 + i + 4); c.stroke(); }
    c.restore();
    nib(c, '#3a2a1e', 2); sline(c, EX, EY, EX, EY - R); sline(c, EX, EY, EX + R, EY);
    if (hi) { var H2 = LAY[hi]; nib(c, 'rgba(255,255,255,' + (0.9 * glow) + ')', 3); c.beginPath(); c.arc(EX, EY, H2[1], -Math.PI / 2, 0); if (H2[0] > 0) c.arc(EX, EY, H2[0], 0, -Math.PI / 2, true); else c.lineTo(EX, EY); c.closePath(); c.stroke(); }
  }
  /* a little picture of each clue, in a round badge at the top left */
  function badge(c, C, t) {
    var x = 62, y = 92;
    c.fillStyle = 'rgba(255,255,255,0.92)'; circ(c, x, y, 34);
    nib(c, '#b8a890', 2); c.beginPath(); c.arc(x, y, 34, 0, TAU); c.stroke();
    var id = C.id, i;
    if (id === 'ground') { rect(c, '#8a6a4a', x - 22, y + 4, 44, 14); c.fillStyle = '#5aa04a'; poly(c, [x - 22, y + 4, x - 8, y - 14, x + 4, y + 4]); rect(c, '#7a5a3a', x + 11, y - 10, 4, 14); c.fillStyle = '#3a8a3a'; circ(c, x + 13, y - 14, 8); }
    else if (id === 'thin') { rect(c, '#3a7ac8', x - 22, y - 10, 44, 14); rect(c, '#8a6a4a', x - 22, y + 4, 44, 5); nib(c, '#ffffff', 2); for (i = 0; i < 3; i++) { pen(c, x - 20 + i * 14, y - 6); c.quadraticCurveTo(x - 13 + i * 14, y - 12, x - 6 + i * 14, y - 6); c.stroke(); } }
    else if (id === 'light') { nib(c, '#5a5a62', 2.5); sline(c, x, y - 18, x, y + 16); sline(c, x - 22, y - 10, x + 22, y - 6); rect(c, '#8a6a4a', x - 26, y - 6, 12, 4); c.fillStyle = '#3a7ac8'; circ(c, x + 18, y + 2, 9); }
    else if (id === 'thick') { rect(c, '#d8602a', x - 10, y - 22, 20, 44); nib(c, '#3a3a28', 2); for (i = 0; i < 5; i++) sline(c, x + 10, y - 20 + i * 10, x + 16, y - 20 + i * 10); }
    else if (id === 'most') { c.fillStyle = '#e8dcc8'; circ(c, x, y, 22); c.fillStyle = '#d8602a'; c.beginPath(); c.moveTo(x, y); c.arc(x, y, 22, -Math.PI / 2, -Math.PI / 2 + TAU * 0.84); c.closePath(); c.fill(); }
    else if (id === 'soft') { c.fillStyle = '#d8602a'; ell(c, x, y + 6, 24, 12); c.fillStyle = '#ff9a3a'; ell(c, x - 4, y - 6 - Math.sin(t * 2) * 3, 10, 12); }
    else if (id === 'liquid') { c.fillStyle = '#f0a020'; for (i = 0; i < 3; i++) { var dx = x - 14 + i * 14, dy = y - 6 + ((t + i * 0.3) % 1) * 12; pen(c, dx, dy - 10); c.quadraticCurveTo(dx + 7, dy, dx, dy + 6); c.quadraticCurveTo(dx - 7, dy, dx, dy - 10); c.fill(); } }
    else if (id === 'magnet') { c.fillStyle = '#f4f0e8'; circ(c, x, y, 22); nib(c, '#6a5a48', 2); c.beginPath(); c.arc(x, y, 22, 0, TAU); c.stroke(); var na = Math.sin(t * 2) * 0.15; c.fillStyle = '#d04a3a'; poly(c, [x + Math.sin(na) * 18, y - Math.cos(na) * 18, x - 4, y, x + 4, y]); c.fillStyle = '#5a5a62'; poly(c, [x - Math.sin(na) * 18, y + Math.cos(na) * 18, x - 4, y, x + 4, y]); }
    else if (id === 'metal') { nib(c, '#3a3a28', 3); sline(c, x, y - 22, x, y + 10); c.fillStyle = '#3a3a28'; poly(c, [x - 8, y + 8, x + 8, y + 8, x, y + 20]); }
    else if (id === 'ball') { var g = c.createRadialGradient(x - 6, y - 6, 2, x, y, 20); g.addColorStop(0, '#ffffff'); g.addColorStop(1, '#a8a8b4'); c.fillStyle = g; circ(c, x, y, 18); }
    else if (id === 'hot') { rect(c, '#ffffff', x - 5, y - 22, 10, 34); nib(c, '#6a6a72', 2); c.strokeRect(x - 5, y - 22, 10, 34); c.fillStyle = '#d04a3a'; circ(c, x, y + 16, 8); rect(c, '#d04a3a', x - 2, y - 18, 4, 32); }
    else if (id === 'squeeze') { c.fillStyle = '#a8a8b4'; circ(c, x, y, 9); c.fillStyle = '#3a3a28'; for (i = 0; i < 4; i++) { var aa = i * TAU / 4 + Math.PI / 4, px = x + Math.cos(aa) * 22, py = y + Math.sin(aa) * 22; poly(c, [px - Math.cos(aa) * 8 - Math.sin(aa) * 5, py - Math.sin(aa) * 8 + Math.cos(aa) * 5, px - Math.cos(aa) * 8 + Math.sin(aa) * 5, py - Math.sin(aa) * 8 - Math.cos(aa) * 5, px + Math.cos(aa) * 4, py + Math.sin(aa) * 4]); } }
  }

  /* draws a card's scene; u goes 0 to 1 over the run, then holds */
  function scene(c, C, t, u, play) {
    var g = c.createLinearGradient(0, 0, 0, CH); g.addColorStop(0, '#1e2240'); g.addColorStop(1, '#3a3a5e'); rect(c, g, 0, 0, CW, CH);
    c.fillStyle = 'rgba(255,255,255,0.8)'; for (var i = 0; i < 40; i++) circ(c, hz(i, 1) * CW, hz(i, 2) * CH, 0.8 + hz(i, 3) * 1.2);
    var k = ease(u), L = LAY[C.k], rt = (L[0] + L[1]) / 2, glow = play ? clamp((u - 0.7) / 0.3, 0, 1) : 0;
    earth(c, t, play ? C.k : null, glow);
    badge(c, C, t);
    if (!play) return;
    /* the drill: from the surface in the middle of the cut, down to the layer */
    var a = -Math.PI / 4, ca = Math.cos(a), sa = Math.sin(a), d = R + 24 - (R + 24 - rt) * clamp(k / 0.85, 0, 1);
    var x0 = EX + ca * (R + 30), y0 = EY + sa * (R + 30), x1 = EX + ca * d, y1 = EY + sa * d;
    nib(c, '#e8e8f0', 4); sline(c, x0, y0, x1, y1);
    c.fillStyle = '#5a5a66'; poly(c, [x0 + 12, y0 - 2, x0 + 2, y0 - 12, x0 - 8, y0 - 22, x0 + 22, y0 + 8]);
    c.save(); c.translate(x1, y1); c.rotate(a + Math.PI / 2 + t * 8); c.fillStyle = '#c8c8d4'; poly(c, [-6, -4, 6, -4, 0, 10]); c.restore();
  }

  /* the key at the side: the four layers, the one it is lit up */
  function effect(c, C, f, t) {
    var k = ease(f / 0.4), e = ease((f - 0.3) / 0.5);
    if (k <= 0) return;
    c.save(); c.globalAlpha = k;
    rect(c, 'rgba(255,255,255,0.92)', 420, 82, 170, 252);
    c.fillStyle = '#3a3a28'; cfont(c, '800 15px Nunito, sans-serif'); c.fillText('The layers', 505, 102, 160);
    for (var i = 0; i < ORDER.length; i++) {
      var id = ORDER[i], y = 134 + i * 40, on = id === C.k;
      if (on) rect(c, 'rgba(240,176,48,' + (0.35 + 0.3 * e) + ')', 428, y - 16, 154, 32);
      c.fillStyle = LAY[id][2]; circ(c, 446, y, 9); nib(c, '#6a5a48', 1.5); c.beginPath(); c.arc(446, y, 9, 0, TAU); c.stroke();
      c.fillStyle = on ? '#3a2a10' : '#6a6458'; cfont(c, (on ? '800' : '700') + ' 15px Nunito, sans-serif'); c.textAlign = 'left'; c.fillText(kindOf(id).name, 462, y, 116); c.textAlign = 'center';
    }
    c.fillStyle = '#3a3a28'; cfont(c, '800 15px Nunito, sans-serif');
    c.fillText(kindOf(C.k).secret, 505, 306, 160);
    c.restore();
  }

  /* ------------------------------------------------------------------ */
  var EL = GG.EarthLayers = {
    v: null, open_: false, _ticks: 0, _hintT: 0, _entry: { y: 0, earthlayers: true }, _bound: false, _spot: undefined, _spotProps: null, _spotKey: '', _spotStamp: -1, _spr: null, _raf: 0,
    CARDS: CARDS, KINDS: KINDS, QS: QS, RUN: RUN, HOLD: HOLD, PER_DAY: PER_DAY,
    order: order,
    /* ---------- where it is ---------- */
    spot: function () { return GG.tableSpot(this, 88, -1180, 300, 5, true, 2); },
    labelOf: function () { return ['EARTH', 'Earth layers model']; },
    promptOf: function () {
      return this.canStart() ? 'Tap to look inside the Earth' : 'Tap to look at today\u2019s Earth layers';
    },

    /* ---------- in the world ---------- */
    /* a little table with a model Earth on it, a quarter cut out. Painted once */
    sprite: function () {
      if (this._spr) return this._spr;
      var cv = document.createElement('canvas'), S = 3, OXs = 26, OYs = 40;
      cv.width = 52 * S; cv.height = 44 * S;
      var c = cv.getContext('2d');
      if (c) {
        c.setTransform(S, 0, 0, S, OXs * S, OYs * S);
        GG.dr.stand(c);
        rect(c, '#8a6a4a', -6, -16, 12, 2);
        c.fillStyle = '#3a7ac8'; circ(c, 0, -26, 10);
        c.fillStyle = '#5aa04a'; ell(c, -4, -28, 4, 3, 0.4); ell(c, -2, -21, 3, 4, 0);
        var cols = ['#8a6a4a', '#d8602a', '#f0a020', '#fff0a0'], rs = [10, 9, 5.5, 2];
        for (var i = 0; i < 4; i++) { c.fillStyle = cols[i]; c.beginPath(); c.moveTo(0, -26); c.arc(0, -26, rs[i], -Math.PI / 2, 0); c.closePath(); c.fill(); }
      }
      this._spr = cv;
      return cv;
    },
    draw: function () {
      var v = this.v, cv = GG.$('el-stage');
      if (!v || !cv) return;
      var c = cv.getContext('2d'), dpr = this._dpr || 1, now = Date.now(), i;
      if (!c) return;
      c.setTransform(dpr, 0, 0, dpr, 0, 0);
      var C = v.run || (v.stage === 'guess' ? this.nextCard() : null), t = -1;
      if (!C && v.last) C = cardOf(v.last);
      if (!C) C = order()[0];
      if (v.stage === 'run' && v.run) {
        t = GG.dr.run(this, v, now, RUN, HOLD);
        if (t === null) return;
      } else if (v.last === C.id) t = RUN;
      var f = t < 0 ? 0 : t / RUN, G = this.got(), tt = now / 1000, play = t >= 0;
      c.save();
      scene(c, C, play ? t : tt, play ? clamp(t / 2.6, 0, 1) : 0, play);
      if (play) effect(c, C, f, t);
      else { c.fillStyle = '#e09a10'; cfont(c, '800 48px Nunito, sans-serif'); c.fillText('?', 546, 96); }
      c.restore();
      if (t >= RUN) {
        var ok = G[C.id] === C.k;
        rect(c, 'rgba(255,255,255,0.94)', 380, 42, 210, 34);
        c.fillStyle = ok ? '#3e7a2a' : '#b0583a'; cfont(c, '800 17px Nunito, sans-serif');
        c.fillText(kindOf(C.k).name + (ok ? '  \u2713' : '  \u2717'), 485, 59, 200);
      }
      if (play && f > 0.3) label(c, C.name, 210, CH - 24);
      /* the three cards along the top, with a tick or a cross once done */
      var O = order(), running = v.stage === 'run';
      cfont(c, '800 16px Nunito, sans-serif');
      for (i = 0; i < O.length; i++) {
        var o2 = O[i], ox = 104 + i * 196, dn = o2.id in G && !(running && o2 === v.run);
        c.fillStyle = o2 === C ? 'rgba(240,176,48,0.9)' : 'rgba(255,255,255,0.88)';
        c.fillRect(ox - 92, 6, 184, 26);
        c.fillStyle = '#3a3a28'; c.fillText(o2.name, dn ? ox - 12 : ox, 19, dn ? 152 : 174);
        if (dn) { var ok2 = G[o2.id] === o2.k; c.fillStyle = ok2 ? '#3a8a2a' : '#b0482a'; c.fillText(ok2 ? '\u2713' : '\u2717', ox + 78, 19); }
      }
    }
  };
  GG.pickTable(EL, {
    key: 'earthlayers', pre: 'el', per: PER_DAY, order: order, qs: QS, facts: GG.EARTHLAYERS_FACTS, next: 'nextCard',
    right: function (T) { return T.k; },
    choices: function () { return KINDS.map(function (A) { return { id: A.id, label: A.name, cls: 'half' }; }); },
    ask: function (n, T) {
      return (n === 1 ? 'The Earth has four layers: the crust, the mantle, the outer core and the inner core. ' : '') +
        'Card ' + n + ' of 3: ' + T.ask + ' Which layer is it?';
    },
    run: 'Watch the drill go down\u2026', more: 'And a question about the inside of the Earth:',
    rest: 'Those were today\u2019s three cards. Come back tomorrow for three more.',
    done: function (n, pay) { return 'That is all three cards for today. You said ' + n + ' of 3 right. \u2726 +' + pay + '.'; },
    note: function (D, qn) { return 'Days at the Earth model: ' + D.days + '. Days with all three right: ' + D.right + '. Best: ' + D.best + ' of 3. Questions answered: ' + qn + ' of ' + QS.length + '.'; }
  });
  GG.tableBase(EL, { key: 'earthlayers', pre: 'el', hint: 'Near here there is a model of the Earth, cut open. Which layer is which?', wait: WAIT, qs: QS, cw: CW, ch: CH });
})(window.GG = window.GG || {});
