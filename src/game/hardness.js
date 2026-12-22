/* Guin's Garden - v1.185: Soft, medium or hard?

   A little wooden scratch kit on a stand: a glass plate, a knife and a
   row of mineral pieces. Each day three cards come up, one at a time, out
   of twelve: talc, soapstone, gypsum, calcite, fluorite, apatite, a
   mystery piece a fingernail cannot scratch but a knife can, feldspar,
   quartz, topaz, ruby and sapphire, and diamond. She says whether it is
   soft (a fingernail scratches it), medium (a knife blade scratches it)
   or hard (it scratches glass). Then the scratch test is done, and a
   marker slides along Mohs scale to its number.
   Every fact was checked (December 2026), in the National Park Service's
   "Mohs Hardness Scale", the US Geological Survey's "Natural Gemstones",
   the Minerals Education Coalition's "Soft as a Baby's Skin" and the Open
   University's "Minerals and the crystalline state" (section 3.6,
   Hardness): a mineral's hardness is a measure of its relative resistance
   to scratching; Friedrich Mohs developed his scale in 1822; its minerals
   are talc 1, gypsum 2, calcite 3, fluorite 4, apatite 5, feldspar
   (orthoclase) 6, quartz 7, topaz 8, corundum 9 and diamond 10; talc or
   soapstone, 1, is even softer than your skin; a fingernail can scratch
   gypsum, 2, but not calcite, 3, so it is about 2.5; window glass or an
   ordinary knife blade is about 5.5; topaz, 8, scratches quartz, 7, but
   not the other way round; ruby and sapphire are corundum, 9; emerald is
   beryl, 7.5 to 8; the scale is highly non-linear: diamond is about four
   times harder than corundum; hardness should not be confused with
   toughness: many minerals are hard but not tough.
   Sparkles: 1 for each day's three, 1 more when all three were right, and
   1 for each of eight questions answered (one a day, after the three).
   Saved: Save.data.hardness = { days, right (days with all three right),
   best, day, got (that day's answers: card id -> 'soft', 'medium' or
   'hard'), gotDay, q, qDay, qId, hinted }. */
(function (GG) {
  'use strict';
  var rect = GG.dr.rect, cfont = GG.dr.cfont, nib = GG.dr.nib, sline = GG.dr.sline;
  var clamp = GG.dr.clamp, ease = GG.dr.ease, circ = GG.dr.circ, oval = GG.dr.ell0, poly = GG.dr.poly;
  var TAU = Math.PI * 2;
  var WAIT = 3405;
  var CW = 600, CH = 400;
  var PER_DAY = 3;
  var KINDS = [
    { id: 'soft', name: 'Soft', secret: 'Fingernail scratches it', col: '#7ac05a' },
    { id: 'medium', name: 'Medium', secret: 'A knife scratches it', col: '#e8b840' },
    { id: 'hard', name: 'Hard', secret: 'It scratches glass', col: '#d0644a' }
  ];
  /* each card's mineral: its number on the scale (h), its colours and shape */
  var CARDS = [
    { id: 'talc', k: 'soft', name: 'Talc', h: 1, col: '#dfe8d4', shape: 'lump', ask: 'Talc is number 1 on Mohs scale of hardness, the softest of all.',
      says: 'Soft! Talc is 1 on Mohs scale, so even a fingernail scratches it.' },
    { id: 'soapstone', k: 'soft', name: 'Soapstone', h: 1, col: '#9aa890', shape: 'block', ask: 'Soapstone is made of talc, and it is even softer than your skin.',
      says: 'Soft! Talc and soapstone have a hardness of 1, even softer than your skin.' },
    { id: 'gypsum', k: 'soft', name: 'Gypsum', h: 2, col: '#f2efe6', shape: 'blade', ask: 'Gypsum is number 2 on the scale.',
      says: 'Soft! A fingernail, about 2.5, can scratch gypsum, which is 2.' },
    { id: 'calcite', k: 'medium', name: 'Calcite', h: 3, col: '#f0d28a', shape: 'rhomb', ask: 'Calcite is number 3. A fingernail cannot scratch it.',
      says: 'Medium! Calcite is 3: too hard for a fingernail, about 2.5, but a knife blade, about 5.5, scratches it.' },
    { id: 'fluorite', k: 'medium', name: 'Fluorite', h: 4, col: '#9a6ad0', shape: 'cube', ask: 'Fluorite is number 4 on the scale.',
      says: 'Medium! Fluorite is 4, so a knife blade, about 5.5, can scratch it.' },
    { id: 'apatite', k: 'medium', name: 'Apatite', h: 5, col: '#5aa880', shape: 'prism', ask: 'Apatite is number 5 on the scale.',
      says: 'Medium! Apatite is 5, just softer than a knife blade or window glass, which are about 5.5.' },
    { id: 'between', k: 'medium', name: 'A mystery piece', h: 4.2, col: '#a09888', shape: 'lump', ask: 'A fingernail cannot scratch this piece, but a knife blade can.',
      says: 'Medium! Anything harder than a fingernail, about 2.5, but softer than a knife blade, about 5.5, is in the middle.' },
    { id: 'feldspar', k: 'hard', name: 'Feldspar', h: 6, col: '#e8a898', shape: 'block', ask: 'Feldspar is number 6 on the scale.',
      says: 'Hard! Feldspar is 6, harder than window glass, about 5.5, so it scratches glass.' },
    { id: 'quartz', k: 'hard', name: 'Quartz', h: 7, col: '#eef4f8', shape: 'prism', ask: 'Quartz is number 7 on the scale, and topaz can scratch it.',
      says: 'Hard! Quartz is 7. Topaz, which is 8, scratches quartz, but not the other way round.' },
    { id: 'topaz', k: 'hard', name: 'Topaz', h: 8, col: '#f0b850', shape: 'prism', ask: 'Topaz is number 8 on the scale.',
      says: 'Hard! Topaz is 8, so it scratches quartz, which is 7.' },
    { id: 'corundum', k: 'hard', name: 'Ruby and sapphire', h: 9, col: '#3a5ac8', col2: '#c83a4a', shape: 'pair', ask: 'Rubies and sapphires are both a mineral called corundum, number 9 on the scale.',
      says: 'Hard! Corundum, the mineral that rubies and sapphires are, is 9.' },
    { id: 'diamond', k: 'hard', name: 'Diamond', h: 10, col: '#eaf6ff', shape: 'octa', ask: 'Diamond is number 10, the hardest on the scale.',
      says: 'Hard! Diamond is 10, and about four times harder than corundum, which is 9.' }
  ];
  var RUN = 3.4, HOLD = 2.4;
  var QS = [
    { id: 'what', q: 'What does a mineral\u2019s hardness tell you?',
      opts: ['How well it stands up to scratching', 'How heavy it is', 'How shiny it is'], right: 0,
      why: 'A mineral\u2019s hardness is how well it stands up to being scratched.' },
    { id: 'top', q: 'Which is the hardest mineral on Mohs scale?',
      opts: ['Diamond', 'Quartz', 'Feldspar'], right: 0,
      why: 'Diamond is 10, the hardest on Mohs scale.' },
    { id: 'bottom', q: 'Which is the softest mineral on the scale?',
      opts: ['Talc', 'Quartz', 'Topaz'], right: 0,
      why: 'Talc is 1, the softest on Mohs scale, even softer than your skin.' },
    { id: 'nail', q: 'About how hard is your fingernail?',
      opts: ['About 2.5', 'About 7.5', 'About 10'], right: 0,
      why: 'A fingernail is about 2.5: it scratches gypsum, 2, but not calcite, 3.' },
    { id: 'which', q: 'Topaz is 8 and quartz is 7. Which scratches which?',
      opts: ['Topaz scratches quartz', 'Quartz scratches topaz', 'Neither can scratch the other'], right: 0,
      why: 'A harder mineral scratches a softer one, so topaz scratches quartz, but not the other way round.' },
    { id: 'glass', q: 'Which of these is about 5.5 on the scale?',
      opts: ['Window glass', 'A fingernail', 'Talc'], right: 0,
      why: 'Window glass and an ordinary knife blade are about 5.5.' },
    { id: 'gems', q: 'Rubies and sapphires are which mineral?',
      opts: ['Corundum', 'Calcite', 'Fluorite'], right: 0,
      why: 'Rubies and sapphires are both corundum, 9 on the scale.' },
    { id: 'gap', q: 'Is diamond just a little harder than corundum?',
      opts: ['No, about four times harder', 'Yes, just a little', 'They are the same'], right: 0,
      why: 'Mohs scale is not evenly spaced: diamond, 10, is about four times harder than corundum, 9.' }
  ];
  GG.HARDNESS_FACTS = [
    'A mineral\u2019s hardness is how well it stands up to being scratched.',
    'Friedrich Mohs made his scale of hardness in 1822. It runs from 1, the softest, to 10, the hardest.',
    'The ten minerals on Mohs scale are talc, gypsum, calcite, fluorite, apatite, feldspar, quartz, topaz, corundum and diamond.',
    'A harder mineral scratches a softer one: topaz, 8, scratches quartz, 7, but not the other way round.',
    'A fingernail is about 2.5 on the scale, so it can scratch gypsum, 2, but not calcite, 3.',
    'Window glass and an ordinary knife blade are about 5.5 on the scale.',
    'Talc, at 1, is even softer than your skin.',
    'Mohs scale is not evenly spaced: diamond, 10, is about four times harder than corundum, 9.',
    'Hard is not the same as tough. Many minerals are hard, but they can still break.'
  ];
  var cardOf = GG.dr.finder(CARDS);
  var kindOf = GG.dr.finder(KINDS, true);
  function order() { return GG.dr.dayPick('hardness', CARDS, PER_DAY, 'k'); }

  /* ---------- the pieces ---------- */
  function shade(col, f) {
    var p = parseInt(col.slice(1), 16), r = (p >> 16) & 255, g = (p >> 8) & 255, b = p & 255;
    var m = function (v) { return Math.round(clamp(f < 0 ? v * (1 + f) : v + (255 - v) * f, 0, 255)); };
    return 'rgb(' + m(r) + ',' + m(g) + ',' + m(b) + ')';
  }
  /* a mineral piece, its base at (x, y), about s across */
  function piece(c, C, x, y, s) {
    var col = C.col, hi = shade(col, 0.35), lo = shade(col, -0.25), dk = shade(col, -0.45);
    c.fillStyle = 'rgba(0,0,0,0.18)'; oval(c, x, y + 2, s * 0.55, s * 0.1);
    nib(c, dk, 2);
    switch (C.shape) {
      case 'lump':
        c.fillStyle = lo; poly(c, [x - s * 0.5, y, x - s * 0.42, y - s * 0.38, x - s * 0.1, y - s * 0.55, x + s * 0.32, y - s * 0.46, x + s * 0.5, y - s * 0.12, x + s * 0.4, y]);
        c.fillStyle = col; poly(c, [x - s * 0.42, y - s * 0.38, x - s * 0.1, y - s * 0.55, x + s * 0.32, y - s * 0.46, x + s * 0.1, y - s * 0.22, x - s * 0.3, y - s * 0.2]);
        c.fillStyle = hi; poly(c, [x - s * 0.1, y - s * 0.5, x + s * 0.2, y - s * 0.44, x, y - s * 0.32]);
        break;
      case 'block':
        c.fillStyle = lo; poly(c, [x - s * 0.5, y, x - s * 0.5, y - s * 0.4, x + s * 0.3, y - s * 0.4, x + s * 0.3, y]);
        c.fillStyle = dk; poly(c, [x + s * 0.3, y, x + s * 0.3, y - s * 0.4, x + s * 0.5, y - s * 0.55, x + s * 0.5, y - s * 0.15]);
        c.fillStyle = col; poly(c, [x - s * 0.5, y - s * 0.4, x - s * 0.3, y - s * 0.55, x + s * 0.5, y - s * 0.55, x + s * 0.3, y - s * 0.4]);
        break;
      case 'blade':
        for (var i = -1; i <= 1; i++) {
          var bx = x + i * s * 0.22;
          c.fillStyle = i ? lo : col; poly(c, [bx - s * 0.1, y, bx - s * 0.12 + i * s * 0.08, y - s * 0.7, bx + i * s * 0.08, y - s * 0.82, bx + s * 0.12 + i * s * 0.08, y - s * 0.7, bx + s * 0.1, y]);
          c.fillStyle = hi; poly(c, [bx - s * 0.04 + i * s * 0.06, y - s * 0.12, bx + i * s * 0.08, y - s * 0.74, bx + s * 0.02 + i * s * 0.08, y - s * 0.12]);
        }
        break;
      case 'rhomb':
        c.fillStyle = lo; poly(c, [x - s * 0.55, y, x - s * 0.3, y - s * 0.5, x + s * 0.3, y - s * 0.5, x + s * 0.05, y]);
        c.fillStyle = dk; poly(c, [x + s * 0.05, y, x + s * 0.3, y - s * 0.5, x + s * 0.55, y - s * 0.3, x + s * 0.32, y + s * 0.0]);
        c.fillStyle = hi; poly(c, [x - s * 0.3, y - s * 0.5, x + s * 0.3, y - s * 0.5, x + s * 0.55, y - s * 0.3, x - s * 0.02, y - s * 0.3]);
        break;
      case 'cube':
        c.fillStyle = lo; poly(c, [x - s * 0.45, y, x - s * 0.45, y - s * 0.5, x + s * 0.15, y - s * 0.5, x + s * 0.15, y]);
        c.fillStyle = dk; poly(c, [x + s * 0.15, y, x + s * 0.15, y - s * 0.5, x + s * 0.45, y - s * 0.65, x + s * 0.45, y - s * 0.15]);
        c.fillStyle = col; poly(c, [x - s * 0.45, y - s * 0.5, x - s * 0.15, y - s * 0.65, x + s * 0.45, y - s * 0.65, x + s * 0.15, y - s * 0.5]);
        break;
      case 'prism':
        c.fillStyle = lo; poly(c, [x - s * 0.3, y, x - s * 0.3, y - s * 0.62, x, y - s * 0.86, x, y]);
        c.fillStyle = col; poly(c, [x, y, x, y - s * 0.86, x + s * 0.3, y - s * 0.62, x + s * 0.3, y]);
        c.fillStyle = hi; poly(c, [x + s * 0.06, y - s * 0.1, x + s * 0.06, y - s * 0.7, x + s * 0.14, y - s * 0.66, x + s * 0.14, y - s * 0.1]);
        break;
      case 'pair':
        piece(c, { col: C.col, shape: 'prism' }, x - s * 0.24, y, s * 0.8);
        piece(c, { col: C.col2, shape: 'prism' }, x + s * 0.24, y, s * 0.7);
        break;
      case 'octa':
        c.fillStyle = col; poly(c, [x, y, x - s * 0.36, y - s * 0.38, x, y - s * 0.76, x + s * 0.36, y - s * 0.38]);
        c.fillStyle = '#c8dcec'; poly(c, [x, y, x + s * 0.36, y - s * 0.38, x, y - s * 0.38]);
        c.fillStyle = '#ffffff'; poly(c, [x, y - s * 0.76, x - s * 0.36, y - s * 0.38, x, y - s * 0.38]);
        c.fillStyle = 'rgba(255,255,255,0.9)'; circ(c, x + s * 0.34, y - s * 0.7, 3); circ(c, x - s * 0.4, y - s * 0.2, 2);
        break;
    }
  }
  /* Mohs scale along the bottom: 1 to 10, the three bands coloured */
  var SX0 = 46, SX1 = 374, SY = 300;
  function sx(h) { return SX0 + (h - 1) * (SX1 - SX0) / 9; }
  function scale(c, mark, a) {
    rect(c, 'rgba(255,255,255,0.88)', 20, 246, 380, 82);
    var bands = [[1, 2.5, KINDS[0].col], [2.5, 5.5, KINDS[1].col], [5.5, 10, KINDS[2].col]];
    bands.forEach(function (b) { rect(c, b[2], sx(b[0]), SY - 8, sx(b[1]) - sx(b[0]), 12); });
    c.fillStyle = '#3a3a28'; cfont(c, '800 15px Nunito, sans-serif');
    for (var h = 1; h <= 10; h++) { rect(c, '#3a3a28', sx(h) - 1, SY + 4, 2, 5); c.fillText(String(h), sx(h), SY + 18); }
    cfont(c, '800 15px Nunito, sans-serif'); c.fillStyle = '#3a3a28'; c.fillText('Mohs scale', 210, 262, 200);
    if (mark !== null && a > 0) {
      var mx = sx(mark);
      c.globalAlpha *= a;
      c.fillStyle = '#2a2a2a'; poly(c, [mx, SY - 9, mx - 8, SY - 21, mx + 8, SY - 21]);
    }
  }
  function finger(c, x, y) {
    c.fillStyle = '#f0c0a0'; GG.roundRect(c, x - 13, y - 70, 26, 74, 12); c.fill();
    c.fillStyle = '#fbe6dc'; GG.roundRect(c, x - 9, y - 18, 18, 20, 7); c.fill();
    nib(c, 'rgba(120,70,50,0.5)', 1.5); c.beginPath(); c.arc(x, y - 30, 9, 0.2, Math.PI - 0.2); c.stroke();
  }
  function knife(c, x, y) {
    c.fillStyle = '#6a4a2a'; GG.roundRect(c, x + 6, y - 74, 14, 44, 5); c.fill();
    c.fillStyle = '#c8d0d8'; poly(c, [x + 6, y - 32, x + 20, y - 32, x + 12, y, x + 6, y - 4]);
    nib(c, '#8a929a', 1.5); sline(c, x + 6, y - 32, x + 6, y - 4);
  }
  function glass(c, x, y, w, h) {
    c.fillStyle = 'rgba(190,225,240,0.55)'; c.fillRect(x, y, w, h);
    nib(c, 'rgba(120,170,200,0.9)', 2); c.strokeRect(x, y, w, h);
    nib(c, 'rgba(255,255,255,0.8)', 2); sline(c, x + 10, y + 8, x + 40, y + 8);
  }

  /* draws a card's scene; t is the time into the run */
  function scene(c, C, t, play) {
    c.fillStyle = '#4a3a2a'; c.fillRect(0, 0, CW, CH);
    rect(c, '#b8a888', 2, 32, 416, 312);
    c.save(); c.beginPath(); c.rect(10, 40, 400, 296); c.clip();
    c.lineCap = 'round'; c.lineJoin = 'round';
    /* a wooden table top under a lamp */
    rect(c, '#e8dcc0', 10, 40, 400, 296);
    rect(c, '#c49a68', 10, 200, 400, 136); rect(c, '#a87c50', 10, 200, 400, 4);
    var K = C.k, e = play ? clamp((t - 0.3) / 0.6, 0, 1) : 0;
    var u = play ? ease(clamp((t - 0.9) / 1.1, 0, 1)) : 0;
    var px = K === 'hard' && play ? 150 + 120 * u : 210, py = 226;
    if (K === 'hard' && play) {
      glass(c, 110, 150, 200, 72);
      /* the line it leaves on the glass */
      if (u > 0) { nib(c, 'rgba(255,255,255,0.95)', 3); sline(c, 150, 196, 150 + 120 * u, 196); nib(c, 'rgba(80,110,130,0.6)', 1); sline(c, 150, 199, 150 + 120 * u, 199); }
      piece(c, C, px, 206, 64);
    } else piece(c, C, 210, py, 110);
    if (play && K !== 'hard') {
      var sxx = 170 + 80 * u, top = py - 60;
      /* the line the tool leaves on the piece */
      if (u > 0) { nib(c, 'rgba(255,255,255,0.95)', 3); sline(c, 170, top + 14, sxx, top + 14 + 4 * u); }
      if (K === 'soft') finger(c, sxx, top + 16);
      else knife(c, sxx - 12, top + 16);
    }
    if (play) {
      c.save(); c.globalAlpha = e;
      var words = K === 'soft' ? 'A fingernail scratches it' : K === 'medium' ? 'A knife scratches it' : 'It scratches the glass';
      c.fillStyle = '#3a2a10'; cfont(c, '800 19px Nunito, sans-serif'); c.fillText(words, 210, 70, 360);
      c.restore();
    }
    scale(c, play ? 1 + (C.h - 1) * ease(clamp((t - 0.6) / 1.6, 0, 1)) : null, e);
    c.restore();
  }

  /* the key at the side: the three tests, the right one lit up */
  function effect(c, C, f) {
    var k = ease(f / 0.4), e = ease((f - 0.3) / 0.5);
    if (k <= 0) return;
    c.save(); c.globalAlpha = k;
    rect(c, 'rgba(255,255,255,0.92)', 424, 84, 168, 266);
    c.fillStyle = '#2a2a2a'; cfont(c, '800 15px Nunito, sans-serif'); c.fillText('Which one?', 508, 104, 160);
    var rng = ['up to 2.5', '2.5 to 5.5', 'over 5.5'];
    for (var i = 0; i < KINDS.length; i++) {
      var Kd = KINDS[i], y = 150 + i * 62, on = Kd.id === C.k;
      if (on) rect(c, 'rgba(240,176,48,' + (0.35 + 0.3 * e) + ')', 430, y - 26, 156, 52);
      rect(c, Kd.col, 440, y - 11, 22, 22);
      c.fillStyle = on ? '#3a2a10' : '#6a6458'; cfont(c, (on ? '800' : '700') + ' 16px Nunito, sans-serif'); c.fillText(Kd.name, 524, y - 9, 110);
      cfont(c, '700 15px Nunito, sans-serif'); c.fillText(rng[i], 524, y + 11, 110);
    }
    c.fillStyle = '#2a2a2a'; cfont(c, '800 15px Nunito, sans-serif');
    c.fillText(kindOf(C.k).secret, 508, 336, 160);
    c.restore();
  }

  /* ------------------------------------------------------------------ */
  var MH = GG.Hardness = {
    v: null, open_: false, _ticks: 0, _hintT: 0, _entry: { y: 0, hardness: true }, _bound: false, _spot: undefined, _spotProps: null, _spotKey: '', _spotStamp: -1, _spr: null, _raf: 0,
    CARDS: CARDS, KINDS: KINDS, QS: QS, RUN: RUN, HOLD: HOLD, PER_DAY: PER_DAY,
    order: order,
    /* ---------- where it is ---------- */
    spot: function () { return GG.tableSpot(this, 112, -1180, 300, 5, true, 2); },
    labelOf: function () { return ['HARDNESS', 'mineral scratch kit']; },
    promptOf: function () {
      return this.canStart() ? 'Tap to find out how hard each mineral is' : 'Tap to look at today\u2019s mineral cards';
    },

    /* ---------- in the world ---------- */
    /* a little stand with a glass plate leaning at the back and three
       coloured mineral pieces in front. Painted once */
    sprite: function () {
      return GG.dr.sprite(this, 50, 54, function (c) {
        GG.dr.stand(c);
        c.fillStyle = 'rgba(190,225,240,0.8)'; c.fillRect(-16, -34, 30, 20);
        GG.dr.nib(c, 'rgba(100,150,180,0.9)', 1); c.strokeRect(-16, -34, 30, 20);
        c.fillStyle = '#9a6ad0'; c.fillRect(-15, -20, 7, 6);
        c.fillStyle = '#f0b850'; GG.dr.poly(c, [-3, -14, -3, -22, 0, -25, 3, -22, 3, -14]);
        c.fillStyle = '#e8a898'; c.fillRect(7, -19, 8, 5);
      });
    },
    draw: function () {
      var v = this.v, cv = GG.$('mh-stage');
      var c = GG.dr.ctx(this, v, cv), now = Date.now();
      if (!c) return;
      var t = GG.dr.cardAt(this, v, now, RUN, HOLD, cardOf, order), C = v._C;
      if (t === null) return;
      var f = t < 0 ? 0 : t / RUN, G = this.got(), play = t >= 0;
      c.save();
      scene(c, C, play ? t : 0, play);
      c.textAlign = 'center'; c.textBaseline = 'middle';
      if (play) effect(c, C, f);
      else { c.fillStyle = '#f0b030'; cfont(c, '800 48px Nunito, sans-serif'); c.fillText('?', 508, 180); }
      c.restore();
      if (t >= RUN) GG.dr.resultBar(c, G[C.id] === C.k, kindOf(C.k).name);
      GG.dr.cardLabel(c, C.name, 210, CH - 24);
      /* the three cards along the top, with a tick or a cross once done */
      GG.dr.topCards(c, order(), C, G, v, 'k', 12, 152);
    }
  };
  GG.pickTable(MH, {
    key: 'hardness', pre: 'mh', per: PER_DAY, order: order, qs: QS, facts: GG.HARDNESS_FACTS, next: 'nextCard',
    right: function (T) { return T.k; },
    choices: function () { return KINDS.map(function (A) { return { id: A.id, label: A.name }; }); },
    ask: function (n, T) {
      return (n === 1 ? 'A harder mineral scratches a softer one. A fingernail scratches soft ones, a knife blade scratches medium ones, and hard ones scratch glass. ' : '') +
        'Card ' + n + ' of 3: ' + T.ask + ' Is it soft, medium or hard?';
    },
    run: 'Watch the scratch test\u2026', more: 'And a question about how hard minerals are:',
    rest: 'Those were today\u2019s three cards. Come back tomorrow for three more.',
    done: function (n, pay) { return 'That is all three cards for today. You said ' + n + ' of 3 right. \u2726 +' + pay + '.'; },
    note: function (D, qn) { return 'Days at the mineral scratch kit: ' + D.days + '. Days with all three right: ' + D.right + '. Best: ' + D.best + ' of 3. Questions answered: ' + qn + ' of ' + QS.length + '.'; }
  });
  GG.tableBase(MH, { key: 'hardness', pre: 'mh', hint: 'Near here there is a little kit for scratch-testing minerals, with a glass plate. Is each mineral soft, medium or hard?', wait: WAIT, qs: QS, cw: CW, ch: CH });
})(window.GG = window.GG || {});
