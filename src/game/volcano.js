/* Guin's Garden - v1.154: Inside a volcano

   A little table with a model volcano on it, cut in half to show the
   inside. Each day three cards come up, one at a time, out of fifteen:
   each shows part of a volcano, or something close up, and says what to
   look for. She says which part it is: magma, lava, the vent, the crater
   or the ash cloud. Then the model at the side lights up that part and
   says what it is. The big idea: melted rock is called magma while it is
   underground, and lava once it is out on the surface.

   Every fact was checked (December 2026):
   - Oak National Academy, KS2 geography, "Volcanoes and their features":
     "Magma is molten or semi-molten rock underground"; "Lava is molten
     rock that has broken through Earth's surface. When it is still below
     the surface it is known as magma"; "To erupt is to suddenly burst or
     break open and emit something"; volcanoes are formed at the
     boundaries of tectonic plates, and most occur at plate boundaries; two
     types are shield volcanoes and composite volcanoes; the Ring of Fire
     is home to 75% of Earth's volcanoes; Earth's layers from the outside
     in are crust, mantle, outer core and inner core; not all mountains
     are volcanoes; a misconception is to say volcanoes "explode" rather
     than erupt.
   - US Geological Survey (USGS), "What is the difference between magma
     and lava?": magma is molten rock underground and lava is molten rock
     that breaks through the Earth's surface; magma commonly contains some
     crystals, fragments of surrounding rocks, and dissolved gases; lava is
     red hot when it pours or blasts out of a vent.
   - USGS Volcano Hazards Program, glossary: a vent is any opening at the
     Earth's surface through which magma erupts or volcanic gases are
     emitted; the magma chamber is where magma is stored beneath the vent
     before an eruption; volcanic ash is fine fragments of volcanic rock,
     less than 2 to 4 mm across; an eruption column rises straight up above
     a vent; a shield volcano is broad, built up mostly by runny (low-
     silica) lava; a stratovolcano or composite volcano is steep and
     conical; pahoehoe is lava with a smooth, hummocky or ropy surface; aa
     (a Hawaiian term) is lava with a rough, rubbly surface of broken
     blocks; obsidian is dense volcanic glass, typically black.
   - Geological Society KS2 volcano factsheet (from STEM Learning): magma
     chamber, a pool of magma below the volcano; vent, the main opening in
     the ground surface; crater, created when an eruption blows the top
     off a volcano; lava, erupted magma; ash, steam and gas, material
     erupted from the volcano; composite volcanoes are cone-shaped with
     steep sides; runny basalt lava forms wide, sloping shield volcanoes;
     volcanic ash and lava are rich in minerals and break down into soil
     nutrients.

   Sparkles: 1 for each day's three, 1 more when all three were right, and
   1 for each of eight questions answered (one a day, after the three).
   Saved: Save.data.volcano = { days, right (days with all three right),
   best, day, got (that day's answers: card id -> 'magma', 'lava', 'vent',
   'crater' or 'ash'), gotDay, q, qDay, qId, hinted }. */
(function (GG) {
  'use strict';
  var ell = GG.dr.ell0, clamp = GG.dr.clamp, ease = GG.dr.ease, dot = GG.dr.dot;

  var TAU = Math.PI * 2;
  /* garden frames before it works out where it stands, one slot after the plant sorting table */
  var WAIT = 2475;
  var CW = 600, CH = 400;
  var PER_DAY = 3;

  var PARTS = [
    { id: 'magma', name: 'Magma', secret: 'Melted rock underground' },
    { id: 'lava', name: 'Lava', secret: 'Melted rock on the surface' },
    { id: 'vent', name: 'Vent', secret: 'The opening it comes out of' },
    { id: 'crater', name: 'Crater', secret: 'The hollow at the top' },
    { id: 'ash', name: 'Ash cloud', secret: 'Tiny bits of rock, steam and gas' }
  ];
  var CARDS = [
    { id: 'deep', p: 'magma', name: 'Deep down', ask: 'Melted rock, deep underground, in a great pool below the volcano.',
      says: 'Magma! Melted rock underground is called magma. The pool of it below a volcano is called the magma chamber.' },
    { id: 'rising', p: 'magma', name: 'On its way up', ask: 'Hot, melted rock pushing up inside the volcano, before it has reached the top.',
      says: 'Magma! While melted rock is still underground, it is called magma.' },
    { id: 'bits', p: 'magma', name: 'Close up', ask: 'Melted rock underground, with crystals, bits of other rock and bubbles of gas in it.',
      says: 'Magma! Magma often has crystals, bits of the rock around it and gases mixed in.' },
    { id: 'flow', p: 'lava', name: 'Red-hot river', ask: 'Red-hot melted rock pouring out over the ground and down the side of the mountain.',
      says: 'Lava! Once melted rock has broken through Earth\u2019s surface, it is called lava.' },
    { id: 'ropes', p: 'lava', name: 'Coils of rope', ask: 'Melted rock that has come out and cooled with a smooth surface, in folds that look like coils of rope.',
      says: 'Lava! Smooth, ropy lava has a Hawaiian name: pahoehoe.' },
    { id: 'rubble', p: 'lava', name: 'Rough and jagged', ask: 'A slow flow of melted rock out on the ground, its top broken into rough, jagged blocks.',
      says: 'Lava! Rough, rubbly lava has a Hawaiian name too: aa.' },
    { id: 'opening', p: 'vent', name: 'The way out', ask: 'The opening at the surface where the melted rock comes out of the volcano.',
      says: 'Vent! The vent is the opening that magma comes out of when a volcano erupts.' },
    { id: 'steam', p: 'vent', name: 'Puffs of gas', ask: 'A crack in the ground on the volcano where hot gases come puffing out.',
      says: 'Vent! A vent is any opening where magma comes out, or where volcanic gases come out.' },
    { id: 'pipe', p: 'vent', name: 'Top of the pipe', ask: 'The top end of the pipe inside the volcano, where it opens out at the ground.',
      says: 'Vent! The vent is the main opening at the ground surface.' },
    { id: 'bowl', p: 'crater', name: 'The big bowl', ask: 'A great bowl-shaped hollow at the very top of the volcano.',
      says: 'Crater! A crater can be made when an eruption blows the top off a volcano.' },
    { id: 'rim', p: 'crater', name: 'From the edge', ask: 'Standing at the edge, looking down into a deep hollow at the top of the mountain, with steam rising from the bottom.',
      says: 'Crater! It is the hollow at the top of the volcano.' },
    { id: 'above', p: 'crater', name: 'From the sky', ask: 'Looking down on the volcano from high above: a round hollow right in the middle of its top.',
      says: 'Crater! From above you can see the round hollow at the top.' },
    { id: 'column', p: 'ash', name: 'Up and up', ask: 'A tall, dark grey cloud rising straight up from the top of the volcano as it erupts.',
      says: 'Ash cloud! It is made of tiny bits of volcanic rock, with steam and gas.' },
    { id: 'grit', p: 'ash', name: 'Grey grit', ask: 'Tiny bits of rock, only a few millimetres across or less, drifting down out of a grey cloud.',
      says: 'Ash cloud! Volcanic ash is tiny bits of volcanic rock, a few millimetres across at most.' },
    { id: 'drift', p: 'ash', name: 'Blown away', ask: 'A cloud of ash, steam and gas blowing sideways in the wind from the top of the volcano.',
      says: 'Ash cloud! Ash, steam and gas all come out of a volcano when it erupts.' }
  ];
  var RUN = 3.2, HOLD = 2.4;

  var QS = [
    { id: 'name', q: 'What is magma called once it has broken through Earth\u2019s surface?',
      opts: ['Lava', 'Ash', 'Crater'], right: 0,
      why: 'Melted rock is called magma while it is underground, and lava once it has broken through the surface.' },
    { id: 'word', q: 'Which word do geographers use when a volcano sends out lava, ash and gas?',
      opts: ['It erupts', 'It explodes', 'It melts'], right: 0,
      why: 'A volcano erupts: it suddenly bursts open and sends something out.' },
    { id: 'where', q: 'Where do most volcanoes form?',
      opts: ['At the edges of tectonic plates', 'Wherever there is a high mountain', 'Only in hot countries'], right: 0,
      why: 'Most volcanoes form at the boundaries of tectonic plates, the huge pieces Earth\u2019s crust is broken into.' },
    { id: 'ring', q: 'About how many of Earth\u2019s volcanoes are in the Ring of Fire?',
      opts: ['About three in every four', 'About one in every ten', 'Every one of them'], right: 0,
      why: 'About 75 per cent of Earth\u2019s volcanoes are in the Ring of Fire: three in every four.' },
    { id: 'shield', q: 'What is a shield volcano like?',
      opts: ['Wide, with gentle slopes', 'Tall and very steep', 'Hidden under the sea, always'], right: 0,
      why: 'Runny lava spreads out a long way, building wide shield volcanoes with gentle slopes. Composite volcanoes are steep cones.' },
    { id: 'chamber', q: 'What is a magma chamber?',
      opts: ['Where magma is stored below a volcano', 'A cave left behind by old lava', 'The hollow at the top of a volcano'], right: 0,
      why: 'The magma chamber is the pool of magma under the volcano, where it waits before an eruption.' },
    { id: 'layers', q: 'What is the outside layer of the Earth called?',
      opts: ['The crust', 'The mantle', 'The core'], right: 0,
      why: 'From the outside in, Earth\u2019s layers are the crust, the mantle, the outer core and the inner core.' },
    { id: 'glass', q: 'What is obsidian?',
      opts: ['Volcanic glass, usually black', 'A kind of ash cloud', 'The newest lava in a flow'], right: 0,
      why: 'Obsidian is a dense volcanic glass, and it is usually black.' }
  ];

  GG.VOLCANO_FACTS = [
    'Melted rock is called magma while it is underground. Once it has broken through Earth\u2019s surface, it is called lava.',
    'Below a volcano is the magma chamber, where magma is stored before an eruption.',
    'A vent is any opening at Earth\u2019s surface where magma erupts or volcanic gases come out.',
    'A crater can be made when an eruption blows the top off a volcano.',
    'Volcanic ash is tiny bits of volcanic rock, only a few millimetres across at most.',
    'Most volcanoes form at the edges of tectonic plates. About three in every four of Earth\u2019s volcanoes are in the Ring of Fire.',
    'Runny lava builds wide shield volcanoes with gentle slopes. Composite volcanoes are steep cones.',
    'Lava has Hawaiian names: pahoehoe is smooth and ropy, and aa is rough and broken into blocks.',
    'Volcanic ash and lava are rich in minerals, and in time they break down to help make soil.'
  ];

  function poly(c, P) { c.beginPath(); c.moveTo(P[0], P[1]); for (var i = 2; i < P.length; i += 2) c.lineTo(P[i], P[i + 1]); c.closePath(); c.fill(); }
  function line(c, x0, y0, x1, y1) { c.beginPath(); c.moveTo(x0, y0); c.lineTo(x1, y1); c.stroke(); }
  function hz(a, b) { var x = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return x - Math.floor(x); }
  function cardOf(id) { for (var i = 0; i < CARDS.length; i++) if (CARDS[i].id === id) return CARDS[i]; return null; }
  function partOf(id) { for (var i = 0; i < PARTS.length; i++) if (PARTS[i].id === id) return PARTS[i]; return PARTS[0]; }
  /* today's three: never all the same answer */
  function order() {
    var o = GG.answerOrder ? GG.answerOrder('volcano-order', CARDS.length) : CARDS.map(function (x, i) { return i; }), out = [], i;
    for (i = 0; i < o.length && out.length < PER_DAY; i++) {
      var T = CARDS[o[i]];
      if (out.length === PER_DAY - 1 && out.every(function (U) { return U.p === T.p; })) continue;
      out.push(T);
    }
    return out;
  }

  /* ---------- the pieces ---------- */
  function sky(c, top, bot) { var g = c.createLinearGradient(0, 0, 0, CH); g.addColorStop(0, top); g.addColorStop(1, bot); c.fillStyle = g; c.fillRect(0, 0, CW, CH); }
  function glow(c, t) { return 'rgb(255,' + Math.round(120 + 40 * Math.sin(t * 3)) + ',40)'; }
  /* a volcano cut in half: rock layers, the magma chamber, the pipe up to the vent, and the crater.
     x is the middle, g the ground line, s its size; hi is the part to light up */
  function cutaway(c, x, g, s, t, hi, rise) {
    var top = g - 150 * s, hw = 170 * s, cw = 26 * s, i;
    /* the ground on each side, cut through */
    c.fillStyle = '#8a6a4a'; c.fillRect(0, g, CW, 180 * s + CH);
    c.fillStyle = '#7a5a3e'; for (i = 0; i < 3; i++) c.fillRect(0, g + 30 * s + i * 40 * s, CW, 12 * s);
    /* the mountain, in layers of old lava and ash */
    var cols = ['#6a5a52', '#7e6c60', '#5e504a', '#8a7666', '#6e5e54'];
    for (i = 0; i < 5; i++) {
      var k = 1 - i * 0.16;
      c.fillStyle = cols[i];
      poly(c, [x - hw * k, g, x - cw * 1.6 - (1 - k) * 4 * s, top + (1 - k) * 150 * s * 0.98, x + cw * 1.6 + (1 - k) * 4 * s, top + (1 - k) * 150 * s * 0.98, x + hw * k, g]);
    }
    /* the crater: a dip in the top */
    c.fillStyle = '#4e423c'; poly(c, [x - cw * 1.7, top, x - cw * 0.7, top + 18 * s, x + cw * 0.7, top + 18 * s, x + cw * 1.7, top]);
    /* the magma chamber and the pipe */
    var mc = glow(c, t), cy = g + 90 * s;
    c.fillStyle = hi === 'magma' ? mc : '#e8702a'; ell(c, x, cy, 110 * s, 42 * s);
    c.fillStyle = '#ffb040'; ell(c, x - 20 * s, cy - 8 * s, 50 * s, 14 * s);
    c.fillStyle = hi === 'magma' ? mc : '#e8702a';
    var py = rise === undefined ? top + 18 * s : g - rise * (g - top - 18 * s);
    poly(c, [x - cw * 0.55, cy - 30 * s, x + cw * 0.55, cy - 30 * s, x + cw * 0.5, py, x - cw * 0.5, py]);
    if (rise !== undefined) { c.fillStyle = '#4a3e38'; c.fillRect(x - cw * 0.5, top + 18 * s, cw, py - top - 18 * s); }
    /* bubbles rising */
    c.fillStyle = 'rgba(255,220,120,0.9)'; for (i = 0; i < 6; i++) { var by = cy - 30 * s - ((t * 30 * s + i * 40 * s) % Math.max(10, cy - 30 * s - py)); ell(c, x + Math.sin(i * 2 + t) * cw * 0.25, by, 3 * s, 3 * s); }
  }
  function arrow(c, x0, y0, x1, y1, col) {
    c.strokeStyle = col || '#ffffff'; c.lineWidth = 4; c.lineCap = 'round';
    line(c, x0, y0, x1, y1);
    var a = Math.atan2(y1 - y0, x1 - x0);
    line(c, x1, y1, x1 - Math.cos(a - 0.5) * 14, y1 - Math.sin(a - 0.5) * 14);
    line(c, x1, y1, x1 - Math.cos(a + 0.5) * 14, y1 - Math.sin(a + 0.5) * 14);
    c.lineCap = 'butt';
  }
  function ring(c, x, y, rx, ry, t) {
    c.strokeStyle = 'rgba(255,240,120,' + (0.6 + 0.4 * Math.sin(t * 4)) + ')'; c.lineWidth = 4; c.setLineDash([10, 7]);
    c.beginPath(); c.ellipse(x, y, rx, ry, 0, 0, TAU); c.stroke(); c.setLineDash([]);
  }
  /* a mountain seen from outside */
  function mountain(c, x, g, s, col) {
    c.fillStyle = col || '#6e5e54'; poly(c, [x - 230 * s, g, x - 40 * s, g - 170 * s, x + 40 * s, g - 170 * s, x + 230 * s, g]);
    c.fillStyle = 'rgba(0,0,0,0.12)'; poly(c, [x + 10 * s, g - 170 * s, x + 40 * s, g - 170 * s, x + 230 * s, g, x + 60 * s, g]);
  }
  function puff(c, x, y, r, col) { c.fillStyle = col; ell(c, x, y, r, r * 0.8); ell(c, x - r * 0.7, y + r * 0.2, r * 0.7, r * 0.55); ell(c, x + r * 0.7, y + r * 0.15, r * 0.75, r * 0.55); }
  /* v1.154.1: the parts of a scene that never move are painted once, into a
     layer of their own, and copied in each frame. One layer at a time, let
     go when the card closes */
  var LAYER = null, LAYER_KEY = '', DPR = 1;
  function layer(c, key, fn) {
    var k = key + '@' + DPR;
    if (LAYER_KEY !== k) {
      LAYER = null; LAYER_KEY = '';
      var L = document.createElement('canvas'), x;
      L.width = Math.round(CW * DPR); L.height = Math.round(CH * DPR);
      x = L.getContext && L.getContext('2d');
      if (!x) { fn(c); return; }
      x.setTransform(DPR, 0, 0, DPR, 0, 0); fn(x); LAYER = L; LAYER_KEY = k;
    }
    c.drawImage(LAYER, 0, 0, CW, CH);
  }
  function label(c, text, x, y) {
    c.font = '800 16px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
    var w = c.measureText(text).width + 16;
    c.fillStyle = 'rgba(255,255,255,0.94)'; c.fillRect(x - w / 2, y - 13, w, 26);
    c.fillStyle = '#3a3a28'; c.fillText(text, x, y);
  }

  /* draws a card's scene */
  function scene(c, C, t) {
    var i, a;
    if (C.id === 'deep' || C.id === 'opening' || C.id === 'pipe' || C.id === 'rising') {
      sky(c, '#9ccaee', '#e6f2fa');
      if (C.id === 'rising') { cutaway(c, 220, 230, 1, t, 'magma', 0.25 + 0.2 * (0.5 + 0.5 * Math.sin(t * 0.8))); ring(c, 220, 200, 26, 40, t); }
      else cutaway(c, 220, 230, 1, t, C.id === 'deep' ? 'magma' : '');
      if (C.id === 'deep') ring(c, 220, 320, 120, 50, t);
      if (C.id === 'opening') { ring(c, 220, 96, 34, 16, t); c.fillStyle = 'rgba(200,200,205,0.8)'; for (i = 0; i < 4; i++) puff(c, 220 + Math.sin(t + i) * 6, 70 - i * 14 - (t * 8 % 14), 12 + i * 3, 'rgba(200,200,205,0.75)'); }
      if (C.id === 'pipe') { ring(c, 220, 94, 22, 12, t); arrow(c, 330, 60, 246, 92, '#ffffff'); }
    } else if (C.id === 'bits') {
      sky(c, '#3a2a24', '#5a3a2a');
      c.fillStyle = '#3a2e2a'; ell(c, 230, 200, 176, 176);
      var gm = c.createRadialGradient(230, 200, 10, 230, 200, 160); gm.addColorStop(0, '#ffcc50'); gm.addColorStop(1, '#e05a1a');
      c.fillStyle = gm; ell(c, 230, 200, 160, 160);
      c.fillStyle = '#e8f0f4'; for (i = 0; i < 9; i++) { var ax = 230 + (hz(i, 1) - 0.5) * 220, ay = 200 + (hz(i, 2) - 0.5) * 220; poly(c, [ax, ay - 10, ax + 8, ay, ax, ay + 10, ax - 8, ay]); }
      c.fillStyle = '#6a6460'; for (i = 0; i < 7; i++) { var rx2 = 230 + (hz(i, 3) - 0.5) * 230, ry2 = 200 + (hz(i, 4) - 0.5) * 230; poly(c, [rx2 - 12, ry2 - 4, rx2 - 2, ry2 - 12, rx2 + 12, ry2 - 6, rx2 + 8, ry2 + 10, rx2 - 8, ry2 + 8]); }
      c.strokeStyle = 'rgba(255,245,220,0.9)'; c.lineWidth = 2;
      for (i = 0; i < 12; i++) { var bx = 230 + (hz(i, 5) - 0.5) * 240, byy = 340 - ((t * 40 + hz(i, 6) * 300) % 280); if (Math.hypot(bx - 230, byy - 200) < 150) { c.beginPath(); c.arc(bx, byy, 5 + hz(i, 7) * 5, 0, TAU); c.stroke(); } }
      c.strokeStyle = '#c8b090'; c.lineWidth = 10; c.beginPath(); c.arc(230, 200, 168, 0, TAU); c.stroke();
    } else if (C.id === 'flow') {
      sky(c, '#7a8aa8', '#e8d8c8'); c.fillStyle = '#6a7a4a'; c.fillRect(0, 300, CW, 100);
      mountain(c, 230, 310, 1.1);
      for (i = 0; i < 3; i++) {
        c.strokeStyle = i ? '#ff8a20' : '#d8401a'; c.lineWidth = 22 - i * 7; c.lineCap = 'round';
        c.beginPath(); c.moveTo(230, 128); c.bezierCurveTo(250, 180, 210, 230, 260, 280); c.bezierCurveTo(280, 300, 300, 310, 330, 330); c.stroke();
      }
      c.lineCap = 'butt';
      c.fillStyle = '#ffe070'; for (i = 0; i < 8; i++) { var f2 = ((t * 0.25 + i / 8) % 1); var q = 1 - f2; var px = q * q * q * 230 + 3 * q * q * f2 * 250 + 3 * q * f2 * f2 * 210 + f2 * f2 * f2 * 260, pyy = q * q * q * 128 + 3 * q * q * f2 * 180 + 3 * q * f2 * f2 * 230 + f2 * f2 * f2 * 280; ell(c, px, pyy, 4, 3); }
      puff(c, 236, 100, 26, 'rgba(150,150,155,0.8)');
    } else if (C.id === 'ropes') {
      c.fillStyle = '#2e2c2e'; c.fillRect(0, 0, CW, CH);
      /* the glow in the cracks pulses; the folds on top stay still */
      for (i = 0; i < 8; i++) {
        var cy2 = 60 + i * 44;
        c.strokeStyle = 'rgba(255,110,30,' + (0.3 + 0.2 * Math.sin(t * 2 + i)) + ')'; c.lineWidth = 6;
        c.beginPath(); for (a = 0; a <= 1.001; a += 0.02) { var xx = 20 + a * 420, yy = cy2 + Math.sin(a * 6 + i) * 10 + Math.pow(Math.sin(a * 22), 2) * 8; if (a === 0) c.moveTo(xx, yy); else c.lineTo(xx, yy); } c.stroke();
      }
      layer(c, 'ropes', function (c) {
        c.strokeStyle = '#4a4648'; c.lineWidth = 3; c.beginPath();
        for (var r = 0; r < 8; r++) for (var b = 0; b < 1; b += 0.035) { var x3 = 20 + b * 420, y3 = 60 + r * 44 - 10 + Math.sin(b * 6 + r) * 10; c.moveTo(x3, y3); c.quadraticCurveTo(x3 + 8, y3 + 12, x3, y3 + 22); }
        c.stroke();
      });
    } else if (C.id === 'rubble') {
      sky(c, '#5a5560', '#8a8088');
      c.fillStyle = '#ff7a20'; c.fillRect(0, 230, CW, 30);
      for (i = 0; i < 34; i++) {
        var jx = (hz(i, 1) * 460 + t * 6) % 480 - 20, jy = 150 + hz(i, 2) * 150, s3 = 18 + hz(i, 3) * 26;
        c.fillStyle = i % 3 ? '#3a3436' : '#4a4244';
        poly(c, [jx - s3, jy, jx - s3 * 0.4, jy - s3 * 0.8, jx + s3 * 0.6, jy - s3 * 0.6, jx + s3, jy + s3 * 0.2, jx + s3 * 0.2, jy + s3 * 0.7]);
      }
      c.fillStyle = '#6a5e52'; c.fillRect(0, 330, CW, 70);
    } else if (C.id === 'steam') {
      sky(c, '#a4c4e0', '#e8eef2'); c.fillStyle = '#7a6a5e'; c.fillRect(0, 180, CW, 220);
      c.fillStyle = '#6a5a50'; for (i = 0; i < 18; i++) ell(c, hz(i, 1) * 600, 200 + hz(i, 2) * 190, 30, 8);
      c.strokeStyle = '#2a2220'; c.lineWidth = 7; c.beginPath(); c.moveTo(120, 330); c.lineTo(170, 300); c.lineTo(210, 310); c.lineTo(260, 280); c.lineTo(300, 286); c.stroke();
      c.strokeStyle = 'rgba(255,140,40,0.7)'; c.lineWidth = 2; c.beginPath(); c.moveTo(170, 300); c.lineTo(210, 310); c.lineTo(260, 280); c.stroke();
      for (i = 0; i < 10; i++) { var sf = ((t * 0.3 + i / 10) % 1); puff(c, 170 + (i % 3) * 45 + Math.sin(t + i) * 8, 290 - sf * 220, 12 + sf * 26, 'rgba(240,240,240,' + (0.8 * (1 - sf)) + ')'); }
      c.fillStyle = '#e8d870'; for (i = 0; i < 6; i++) ell(c, 150 + i * 30, 312 - i * 5, 6, 3);
    } else if (C.id === 'bowl') {
      sky(c, '#92c4ec', '#e4f0fa'); c.fillStyle = '#7aa04a'; c.fillRect(0, 310, CW, 90);
      c.fillStyle = '#7a6a5e'; poly(c, [10, 320, 170, 120, 290, 120, 450, 320]);
      c.fillStyle = '#5a4c44'; ell(c, 230, 122, 64, 16);
      c.fillStyle = '#4a3e38'; ell(c, 230, 126, 52, 10);
      ring(c, 230, 122, 76, 24, t);
      for (i = 0; i < 4; i++) puff(c, 222 + i * 6, 104 - ((t * 10 + i * 12) % 40), 8 + i * 2, 'rgba(240,240,240,0.6)');
    } else if (C.id === 'rim') {
      sky(c, '#a8c8e8', '#e8eef4');
      c.fillStyle = '#7a6a5e'; c.fillRect(0, 120, CW, 280);
      c.fillStyle = '#5e5048'; ell(c, 230, 270, 220, 110);
      c.fillStyle = '#4a3e38'; ell(c, 230, 300, 150, 66);
      c.fillStyle = '#3a302c'; ell(c, 230, 320, 80, 28);
      for (i = 0; i < 8; i++) { var sf2 = ((t * 0.22 + i / 8) % 1); puff(c, 200 + (i % 4) * 22 + Math.sin(t + i) * 10, 320 - sf2 * 230, 14 + sf2 * 22, 'rgba(240,240,240,' + (0.7 * (1 - sf2)) + ')'); }
      c.fillStyle = '#8a7a6c'; poly(c, [0, 400, 0, 360, 120, 380, 240, 372, 360, 386, 460, 370, 600, 380, 600, 400]);
    } else if (C.id === 'above') {
      c.fillStyle = '#6a8a4a'; c.fillRect(0, 0, CW, CH);
      for (i = 0; i < 6; i++) { c.fillStyle = ['#7a6a5a', '#82705e', '#7a685a', '#866e5c', '#6e5e52', '#5a4c44'][i]; ell(c, 230, 210, 200 - i * 28, 170 - i * 24); }
      c.fillStyle = '#3e342e'; ell(c, 230, 210, 40, 34);
      ring(c, 230, 210, 56, 48, t);
      c.fillStyle = 'rgba(255,255,255,0.7)'; for (i = 0; i < 3; i++) puff(c, 120 + i * 150 + Math.sin(t * 0.4 + i) * 20, 60 + i * 120, 22, 'rgba(255,255,255,0.65)');
    } else if (C.id === 'column' || C.id === 'drift') {
      sky(c, '#8aa0b8', '#d8d0c8'); c.fillStyle = '#6a7a4a'; c.fillRect(0, 320, CW, 80);
      mountain(c, 230, 330, 1);
      for (i = 0; i < 12; i++) {
        var u = i / 12, cx3 = C.id === 'drift' ? 230 + u * u * 300 + Math.sin(t + i) * 5 : 230 + Math.sin(t * 0.6 + i) * 10 * u, cy3 = C.id === 'drift' ? 150 - u * 90 : 150 - u * 140 - ((t * 6) % 12);
        puff(c, cx3, cy3, 18 + u * 30, i % 2 ? 'rgba(80,76,78,0.9)' : 'rgba(110,104,104,0.9)');
      }
    } else if (C.id === 'grit') {
      sky(c, '#7a7676', '#aaa4a0');
      puff(c, 160, 40, 80, 'rgba(90,86,88,0.9)'); puff(c, 380, 50, 90, 'rgba(100,96,96,0.9)');
      c.fillStyle = '#4a7a3a'; ell(c, 140, 330, 70, 20, -0.2); ell(c, 330, 320, 80, 22, 0.2);
      c.fillStyle = '#9a9490'; c.beginPath(); for (i = 0; i < 40; i++) dot(c, 90 + hz(i, 4) * 300, 318 + hz(i, 5) * 14, 2, 1.5); c.fill();
      c.fillStyle = '#5a5654'; c.beginPath(); for (i = 0; i < 80; i++) { var gx = (hz(i, 1) * 460 + Math.sin(t + i) * 6), gy = (hz(i, 2) * 300 + t * 40) % 300 + 60; dot(c, gx, gy, 1.6 + hz(i, 3) * 1.4, 1.6 + hz(i, 3) * 1.4); } c.fill();
    }
  }
  /* the model at the side: the part lights up, with what it is */
  function effect(c, C, f, t) {
    var k = ease(f / 0.4), e = ease((f - 0.2) / 0.6), cx = 505, p = C.p, i;
    c.save(); c.globalAlpha = k;
    c.fillStyle = 'rgba(255,255,255,0.92)'; c.fillRect(420, 82, 170, 252);
    c.restore();
    if (k <= 0) return;
    c.save(); c.globalAlpha = k;
    c.save(); c.beginPath(); c.rect(424, 86, 162, 210); c.clip();
    c.fillStyle = '#cfe4f4'; c.fillRect(424, 86, 162, 120);
    cutaway(c, cx, 206, 0.42, t, p === 'magma' ? 'magma' : '');
    var top = 206 - 150 * 0.42;
    if (p === 'lava') { c.strokeStyle = '#ff7a20'; c.lineWidth = 5; c.lineCap = 'round'; c.beginPath(); c.moveTo(cx + 6, top + 6); c.quadraticCurveTo(cx + 30, top + 40 * e, cx + 40 + 20 * e, top + 20 + 60 * e); c.stroke(); c.lineCap = 'butt'; }
    if (p === 'ash') for (i = 0; i < 6; i++) puff(c, cx + Math.sin(t + i) * 3, top - 6 - i * 14 * e, 6 + i * 2.4 * e, 'rgba(90,86,88,0.85)');
    var hx = cx, hy = p === 'magma' ? 206 + 90 * 0.42 : p === 'vent' ? top + 8 : p === 'crater' ? top + 3 : p === 'lava' ? top + 40 : top - 40;
    var rx = p === 'magma' ? 52 : p === 'crater' ? 26 : 16, ry = p === 'magma' ? 24 : p === 'crater' ? 10 : 14;
    if (e > 0) { c.globalAlpha = k * e; ring(c, p === 'lava' ? cx + 34 : hx, hy, rx, ry, t); }
    c.restore();
    c.fillStyle = '#3a3a28'; c.font = '800 14px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
    c.fillText(partOf(p).secret, cx, 318, 160);
    c.restore();
  }

  /* ------------------------------------------------------------------ */
  var VO = GG.Volcano = {
    v: null, open_: false, _ticks: 0, _hintT: 0, _entry: { y: 0, volcano: true }, _bound: false, _spot: undefined, _spotProps: null, _spotKey: '', _spotStamp: -1, _spr: null, _raf: 0,
    CARDS: CARDS, PARTS: PARTS, QS: QS, RUN: RUN, HOLD: HOLD, PER_DAY: PER_DAY,
    order: order,
    /* ---------- where it is ---------- */
    spot: function () { return GG.tableSpot(this, 81, 1180, 300, 5, true, 2); },
    labelOf: function () { return ['ERUPT', 'volcano model']; },
    promptOf: function () {
      return this.canStart() ? 'Tap to try the volcano model' : 'Tap to look at today\u2019s volcano model';
    },

    /* ---------- in the world ---------- */
    /* a little table with a model volcano on it, cut in half. Painted once */
    sprite: function () {
      if (this._spr) return this._spr;
      var cv = document.createElement('canvas'), S = 3, OXs = 26, OYs = 40;
      cv.width = 52 * S; cv.height = 44 * S;
      var c = cv.getContext('2d');
      if (c) {
        c.setTransform(S, 0, 0, S, OXs * S, OYs * S);
        c.fillStyle = 'rgba(30,40,20,0.2)'; ell(c, 0, 3, 24, 4.5);
        c.fillStyle = '#8a6a44'; c.fillRect(-20, -10, 2.5, 12); c.fillRect(17.5, -10, 2.5, 12);
        c.fillStyle = '#b08a5a'; c.fillRect(-23, -13, 46, 4); c.fillStyle = '#9a7648'; c.fillRect(-23, -9.5, 46, 1.2);
        /* the model: a grey-brown cone, cut open to show the orange pipe */
        c.fillStyle = '#7a6a5e'; poly(c, [-17, -13, -4, -33, 4, -33, 17, -13]);
        c.fillStyle = '#5e5048'; poly(c, [-4, -33, -1.5, -31, 1.5, -31, 4, -33]);
        c.fillStyle = '#e8702a'; c.fillRect(-1.3, -31, 2.6, 18); ell(c, 0, -14.5, 7, 2);
        c.fillStyle = '#ff9a30'; poly(c, [1, -32, 5, -27, 7, -20, 5, -20, 3, -26]);
        c.fillStyle = 'rgba(110,104,104,0.85)'; ell(c, 0, -37, 3.5, 2.6); ell(c, 3, -40, 4, 3); ell(c, 6, -44, 4.6, 3.4);
      }
      this._spr = cv;
      return cv;
    },
    draw: function () {
      var v = this.v, cv = GG.$('vo-stage');
      if (!v || !cv) return;
      var c = cv.getContext('2d'), dpr = this._dpr || 1, now = Date.now(), i;
      if (!c) return;
      DPR = dpr;
      c.setTransform(dpr, 0, 0, dpr, 0, 0);
      var C = v.run || (v.stage === 'guess' ? this.nextCard() : null), t = -1;
      if (!C && v.last) C = cardOf(v.last);
      if (!C) C = order()[0];
      if (v.stage === 'run' && v.run) {
        var el = (now - v.runT0) / 1000;
        t = Math.min(el, RUN);
        if (el >= RUN) this.tell();
        if (el >= RUN + HOLD) { this.finished(); if (v.stage === 'guess') { this.draw(); return; } }
      } else if (v.last === C.id) t = RUN;
      var f = t < 0 ? 0 : t / RUN, G = this.got(), tt = now / 1000, play = t >= 0;
      c.save();
      scene(c, C, play ? t : tt);
      if (play) effect(c, C, f, t);
      else { c.fillStyle = '#e09a10'; c.font = '800 48px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('?', 546, 96); }
      c.restore();
      if (t >= RUN) {
        var ok = G[C.id] === C.p;
        c.fillStyle = 'rgba(255,255,255,0.94)'; c.fillRect(380, 42, 210, 34);
        c.fillStyle = ok ? '#3e7a2a' : '#b0583a'; c.font = '800 17px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
        c.fillText(partOf(C.p).name + (ok ? '  \u2713' : '  \u2717'), 485, 59, 200);
      }
      if (play && f > 0.3) label(c, C.name, 210, CH - 24);
      /* the three cards along the top, with a tick or a cross once done */
      var O = order(), running = v.stage === 'run';
      c.font = '800 16px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
      for (i = 0; i < O.length; i++) {
        var o2 = O[i], ox = 104 + i * 196, dn = o2.id in G && !(running && o2 === v.run);
        c.fillStyle = o2 === C ? 'rgba(240,176,48,0.9)' : 'rgba(255,255,255,0.88)';
        c.fillRect(ox - 92, 6, 184, 26);
        c.fillStyle = '#3a3a28'; c.fillText(o2.name, dn ? ox - 12 : ox, 19, dn ? 152 : 174);
        if (dn) { var ok2 = G[o2.id] === o2.p; c.fillStyle = ok2 ? '#3a8a2a' : '#b0482a'; c.fillText(ok2 ? '\u2713' : '\u2717', ox + 78, 19); }
      }
    }
  };
  GG.pickTable(VO, {
    key: 'volcano', pre: 'vo', per: PER_DAY, order: order, qs: QS, facts: GG.VOLCANO_FACTS, next: 'nextCard',
    right: function (T) { return T.p; },
    choices: function () { return PARTS.map(function (A) { return { id: A.id, label: A.name, cls: 'half' }; }); },
    ask: function (n, T) {
      return (n === 1 ? 'Melted rock is called magma while it is underground, and lava once it is out on the surface. ' : '') +
        'Card ' + n + ' of 3: ' + T.ask + ' Which part is it?';
    },
    run: 'Watch the model\u2026', more: 'And a question about volcanoes:',
    rest: 'Those were today\u2019s three cards. Come back tomorrow for three more.',
    done: function (n, pay) { return 'That is all three cards for today. You said ' + n + ' of 3 right. \u2726 +' + pay + '.'; },
    note: function (D, qn) { return 'Days at the volcano model: ' + D.days + '. Days with all three right: ' + D.right + '. Best: ' + D.best + ' of 3. Questions answered: ' + qn + ' of ' + QS.length + '.'; }
  });
  GG.tableBase(VO, { key: 'volcano', pre: 'vo', hint: 'Near here there is a model volcano. Which part of a volcano is which?', wait: WAIT, qs: QS, cw: CW, ch: CH });
  /* v1.154.1: let go of the still layer when the card closes */
  var close0 = VO.close;
  VO.close = function () { LAYER = null; LAYER_KEY = ''; return close0.apply(this, arguments); };
})(window.GG = window.GG || {});
