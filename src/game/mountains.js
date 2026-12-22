/* Guin's Garden - v1.191: Fold, block or volcanic mountain?

   A little mountain model on a stand: three grey-green peaks with snowy
   tops and a bent band of rock across them. Each day three cards come up,
   one at a time, out of twelve: the Himalayas, Mount Everest, the Alps,
   the Appalachians, the Teton Range, big earthquakes on the Teton Fault,
   the Great Basin ranges, blocks like books on a shelf, Mauna Kea, Mauna
   Loa, the Hawaiian Islands, and mountains over a sinking plate. She says
   whether each is a fold, a block or a volcanic mountain. Then the
   picture opens up to show the inside: rock bent into folds, a block
   lifted on a fault, or layers of lava over a pipe of magma.
   Every fact was checked (December 2026):
   - National Geographic Education, "Fold Mountain": fold mountains are
     created where two or more of Earth's tectonic plates are pushed
     together, and rocks are warped and folded; they are the most common
     type of mountain in the world; at the Himalayas the Indian plate is
     colliding northward with the Eurasian plate; the Alps roughly mark
     the top of the "boot" of Italy, where the tiny Adriatic microplate is
     colliding with the much larger Eurasian plate; millions of years ago
     the Appalachians were taller than the Himalayas, and today some of
     their highest peaks are less than a third of the height of Everest.
   - US Geological Survey, "This Dynamic Earth: The Himalayas": India and
     Eurasia collided; the Himalayas continue to rise more than 1 cm a
     year.
   - NOAA National Ocean Service, "What is the highest point on Earth as
     measured from Earth's center?": Everest, 8,848 metres, is the highest
     point above mean sea level; Mauna Kea rises more than 10,210 metres
     from base to peak.
   - National Park Service, "Mountain Building" and "Tectonic Landforms
     and Mountain Building": the Appalachians are ancient collisional
     mountains in the eastern United States; folded mountains can form at
     collisional plate boundaries; fault-block mountains form where the
     crust is pulled apart; a volcanic arc forms over a subduction zone
     when rising water melts rock; a hot spot in the mantle makes magma
     that rises to the surface, and the Hawaiian Islands are one example;
     Mauna Kea is the tallest mountain on Earth, although most of it is
     underwater.
   - US Geological Survey, Yellowstone Volcano Observatory, "Young
     mountains, old rocks": each time the Teton Fault moves, the Teton
     Range is lifted up and the valley of Jackson Hole drops; this began
     around 10 million years ago; it is the youngest range in the Rockies;
     its oldest rocks formed more than 2.7 billion years ago.
   - National Park Service, Grand Teton, "Teton Fault": big earthquakes
     have come every two or three thousand years; each movement is about
     1 to 3 feet up for every 4 to 12 feet down.
   - National Park Service, Great Basin, "Mountains": the crust stretched
     east to west and broke into immense blocks; the ranges line up north
     to south; the pieces tilted like a row of odd-sized books sliding out
     of place on a shelf, and blocks that stayed whole form the ranges.
   - US Geological Survey, "How big are Hawaiian volcanoes?": Mauna Loa is
     not quite as high as Mauna Kea but much larger in volume; the
     Hawaiian shield volcanoes are the largest mountains on Earth.
   - National Park Service, "Shield Volcanoes": built almost entirely of
     lava flows; Mauna Loa is one.
   Sparkles: 1 for each day's three, 1 more when all three were right, and
   1 for each of eight questions answered (one a day, after the three).
   Saved: Save.data.mountains = { days, right (days with all three right),
   best, day, got (that day's answers: card id -> kind id), gotDay, q,
   qDay, qId, hinted }. */
(function (GG) {
  'use strict';
  var rect = GG.dr.rect, cfont = GG.dr.cfont, nib = GG.dr.nib, sline = GG.dr.sline;
  var clamp = GG.dr.clamp, ease = GG.dr.ease, poly = GG.dr.poly;
  var TAU = Math.PI * 2;
  var WAIT = 3585;
  var CW = 600, CH = 400;
  var PER_DAY = 3;
  var KINDS = [
    { id: 'fold', name: 'Fold mountain', short: 'Fold', secret: 'Rock pushed into folds' },
    { id: 'block', name: 'Block mountain', short: 'Block', secret: 'Lifted on a fault' },
    { id: 'volcanic', name: 'Volcanic mountain', short: 'Volcanic', secret: 'Built by eruptions' }
  ];
  /* look: the land in the picture. peaks: high, snowy, jagged; round: low
     and rounded; front: a steep range beside a flat valley; basins: ranges
     with flat valleys between; tilted: blocks tipped like books; sea: one
     broad mountain rising from the sea floor; shield: one broad mountain
     with gentle slopes; islands: a chain of islands; cones: a row of
     steep peaks */
  var CARDS = [
    { id: 'himalayas', k: 'fold', name: 'The Himalayas', look: 'peaks', ask: 'Very high mountains in Asia, still rising as India presses into the rest of Asia.',
      says: 'Fold mountain! The Himalayas are fold mountains. As India presses into Asia they rise more than 1 centimetre a year.' },
    { id: 'everest', k: 'fold', name: 'Mount Everest', look: 'peaks', ring: true, ask: 'The highest point above sea level, at 8,848 metres.',
      says: 'Fold mountain! Mount Everest is in the Himalayas, which were pushed up and folded where two plates press together.' },
    { id: 'alps', k: 'fold', name: 'The Alps', look: 'peaks', ask: 'Mountains across the top of Italy, where a tiny plate is pushing into a much bigger one.',
      says: 'Fold mountain! The Alps were squeezed up and folded as a tiny plate pushes into a much bigger one.' },
    { id: 'appalachians', k: 'fold', name: 'The Appalachians', look: 'round', ask: 'Very old mountains in the eastern United States that were once taller than the Himalayas.',
      says: 'Fold mountain! The Appalachians formed long ago where land collided. Today their highest peaks are less than a third as high as Everest.' },
    { id: 'tetons', k: 'block', name: 'The Teton Range', look: 'front', ask: 'Steep peaks that are lifted each time the big crack beside them moves.',
      says: 'Block mountain! Each time the Teton Fault moves, the Teton Range is lifted and the valley beside it drops.' },
    { id: 'quakes', k: 'block', name: 'Big earthquakes', look: 'front', shake: true, ask: 'Big earthquakes, every two or three thousand years, have lifted these young peaks higher.',
      says: 'Block mountain! Each big earthquake on the Teton Fault lifts the Teton Range a little and drops the valley even more.' },
    { id: 'basin', k: 'block', name: 'Great Basin ranges', look: 'basins', ask: 'Rows of mountains with long, flat valleys between, where the land was stretched apart.',
      says: 'Block mountain! In the Great Basin the land stretched and broke into huge blocks. The ones that stayed whole are the ranges.' },
    { id: 'books', k: 'block', name: 'Books on a shelf', look: 'tilted', ask: 'Huge pieces of crust, tipped over like odd-sized books sliding out of place on a shelf.',
      says: 'Block mountain! In the Great Basin, broken blocks of crust tipped over like a row of odd-sized books on a shelf.' },
    { id: 'maunakea', k: 'volcanic', name: 'Mauna Kea', look: 'sea', ask: 'The tallest mountain on Earth from base to top, though most of it is under the sea.',
      says: 'Volcanic mountain! Mauna Kea is a volcano. From the sea floor to its top it rises more than 10,000 metres.' },
    { id: 'maunaloa', k: 'volcanic', name: 'Mauna Loa', look: 'shield', ask: 'Not quite as high as Mauna Kea, but much bigger all round, with gentle slopes.',
      says: 'Volcanic mountain! Mauna Loa is a shield volcano, built almost entirely of lava flows.' },
    { id: 'hawaii', k: 'volcanic', name: 'Hawaiian Islands', look: 'islands', ask: 'A chain of islands in the Pacific Ocean, over a hot spot deep in the mantle.',
      says: 'Volcanic mountain! Magma rising from a hot spot in the mantle built the Hawaiian Islands.' },
    { id: 'arc', k: 'volcanic', name: 'Over a sinking plate', look: 'cones', ask: 'A long row of peaks where one plate slides under another and rock melts.',
      says: 'Volcanic mountain! Where one plate slides under another, melted rock rises and builds a chain of volcanoes.' }
  ];
  var RUN = 3.6, HOLD = 2.4;
  var QS = [
    { id: 'fold', q: 'How do fold mountains form?',
      opts: ['Plates push together and bend the rock', 'Rain washes soil up', 'Wind piles up sand'], right: 0,
      why: 'Fold mountains form where plates push together, and the rock is warped and folded.' },
    { id: 'block', q: 'What do block mountains rise along?',
      opts: ['A fault', 'A river of lava', 'A pile of snow'], right: 0,
      why: 'Block mountains rise along faults, cracks where the crust breaks. One side is lifted and the other drops.' },
    { id: 'volcanic', q: 'What builds a volcanic mountain?',
      opts: ['Eruptions of lava and ash', 'Rock bent into folds', 'Ice'], right: 0,
      why: 'Volcanic mountains are built up by eruptions, one layer on another.' },
    { id: 'highest', q: 'Which is the highest point above sea level?',
      opts: ['Mount Everest', 'Mauna Kea', 'The Appalachians'], right: 0,
      why: 'Mount Everest, at 8,848 metres, is the highest point above sea level.' },
    { id: 'tallest', q: 'Which mountain is the tallest from its base to its top?',
      opts: ['Mauna Kea', 'Mount Everest', 'The Alps'], right: 0,
      why: 'Mauna Kea rises more than 10,210 metres from its base on the sea floor, though most of it is underwater.' },
    { id: 'jackson', q: 'What happens to the valley beside the Teton Range each time the Teton Fault moves?',
      opts: ['It drops down', 'It rises up', 'It turns to lava'], right: 0,
      why: 'Each time the fault moves, the Teton Range is lifted and the valley of Jackson Hole drops.' },
    { id: 'rising', q: 'The Himalayas are still rising. About how much a year?',
      opts: ['More than 1 centimetre', 'About 1 metre', 'About 1 kilometre'], right: 0,
      why: 'As India presses into Asia, the Himalayas rise more than 1 centimetre a year.' },
    { id: 'taller', q: 'Long ago, the Appalachians were taller than which mountains?',
      opts: ['The Himalayas', 'Mauna Loa', 'The Teton Range'], right: 0,
      why: 'Millions of years ago the Appalachians were taller than the Himalayas. Today their highest peaks are less than a third as high as Everest.' }
  ];
  GG.MOUNTAIN_FACTS = [
    'Fold mountains form where plates of the Earth\u2019s crust push together, and the rock is warped and folded. They are the most common kind of mountain in the world.',
    'The Himalayas formed as India pushed into Asia, and they are still rising more than 1 centimetre a year.',
    'Mount Everest, in the Himalayas, is the highest point above sea level, at 8,848 metres.',
    'Long ago the Appalachians were taller than the Himalayas. Today their highest peaks are less than a third as high as Mount Everest.',
    'Block mountains rise along faults, cracks where the crust breaks. Each time the Teton Fault moves, the Teton Range is lifted and the valley of Jackson Hole drops.',
    'The Teton Range began rising about 10 million years ago, the youngest range in the Rocky Mountains. Some of its rocks are more than 2.7 billion years old.',
    'In the Great Basin the crust stretched east to west and broke into huge blocks. Its ranges line up north to south, with long, flat valleys between them.',
    'Volcanic mountains are built by eruptions. A hot spot under the Hawaiian Islands, and places where one plate slides under another, both make volcanoes.',
    'Mauna Kea rises more than 10,210 metres from its base on the sea floor, the tallest mountain on Earth, though most of it is underwater.',
    'The Hawaiian shield volcanoes, like Mauna Loa, are the largest mountains on Earth. They are built almost entirely of lava flows.'
  ];
  var cardOf = GG.dr.finder(CARDS);
  var kindOf = GG.dr.finder(KINDS, true);
  function order() { return GG.dr.dayPick('mountains', CARDS, PER_DAY, 'k'); }

  /* ---------- the land ---------- */
  var TOP = 40, BOT = 336, L = 10, R = 410;
  var SEA = { sea: 175, islands: 232 };
  function curve(f) { var P = []; for (var x = L; x <= R; x += 4) P.push([x, f(x)]); return P; }
  function withPeaks(P, xs, f) {
    for (var i = 0; i < xs.length; i++) P.push([xs[i], f(xs[i])]);
    P.sort(function (a, b) { return a[0] - b[0]; });
    return P;
  }
  var ISL = [[95, 85, 118], [215, 60, 160], [300, 45, 190], [365, 35, 208]];
  var CONES = [[80, 55, 120], [185, 50, 140], [285, 55, 110], [372, 42, 150]];
  function islandY(x) {
    var y = 320;
    for (var i = 0; i < ISL.length; i++) { var u = (x - ISL[i][0]) / ISL[i][1]; if (u > -1 && u < 1) y = Math.min(y, ISL[i][2] + (320 - ISL[i][2]) * u * u); }
    return y;
  }
  function coneY(x) {
    var y = 290;
    for (var i = 0; i < CONES.length; i++) y = Math.min(y, CONES[i][2] + (290 - CONES[i][2]) * Math.abs(x - CONES[i][0]) / CONES[i][1]);
    return y;
  }
  var LAND = {
    peaks: function () { return [[10, 262], [40, 214], [70, 156], [95, 186], [125, 118], [150, 166], [180, 130], [205, 90], [235, 148], [260, 122], [290, 176], [320, 138], [350, 196], [380, 166], [410, 234]]; },
    round: function () { return curve(function (x) { return 250 - 42 * Math.abs(Math.sin((x - 10) / 400 * 3 * Math.PI)) - 8 * Math.sin(x / 23); }); },
    front: function () { return [[10, 190], [40, 150], [70, 120], [100, 92], [125, 116], [150, 82], [175, 106], [200, 96], [222, 132], [240, 200], [252, 272], [410, 272]]; },
    basins: function () { return [[10, 272], [30, 272], [55, 182], [80, 150], [105, 176], [125, 272], [175, 272], [200, 170], [225, 140], [250, 166], [272, 272], [320, 272], [345, 186], [370, 160], [392, 190], [410, 240]]; },
    tilted: function () { return [[10, 250], [90, 162], [100, 272], [110, 262], [190, 152], [200, 272], [210, 262], [300, 146], [312, 272], [322, 262], [410, 172]]; },
    sea: function () { return curve(function (x) { var u = (x - 210) / 200; return 100 + 236 * u * u; }); },
    shield: function () { return curve(function (x) { var u = (x - 210) / 200; return 290 - 120 * (1 - u * u) * (1 - u * u); }); },
    islands: function () { return withPeaks(curve(islandY), ISL.map(function (I) { return I[0]; }), islandY); },
    cones: function () { return withPeaks(curve(coneY), CONES.map(function (I) { return I[0]; }), coneY); }
  };
  var cache = {};
  function land(look) { return cache[look] || (cache[look] = LAND[look]()); }
  function landPath(c, P) {
    c.beginPath(); c.moveTo(L, BOT + 2);
    for (var i = 0; i < P.length; i++) c.lineTo(P[i][0], P[i][1]);
    c.lineTo(R, BOT + 2); c.closePath();
  }
  /* the tops a pipe of magma rises to */
  function tops(look, P) {
    if (look === 'islands') return [[ISL[0][0], ISL[0][2]]];
    if (look === 'cones') return CONES.map(function (K) { return [K[0], K[2]]; });
    var b = P[0];
    for (var i = 1; i < P.length; i++) if (P[i][1] < b[1]) b = P[i];
    return [b];
  }
  /* a band between two wavy lines, filled */
  function band(c, f0, f1, col) {
    c.fillStyle = col; c.beginPath();
    for (var x = L; x <= R; x += 6) c.lineTo(x, f0(x));
    for (x = R; x >= L; x -= 6) c.lineTo(x, f1(x));
    c.closePath(); c.fill();
  }
  function arrow(c, x0, y0, x1, y1) {
    var a = Math.atan2(y1 - y0, x1 - x0), hx = Math.cos(a), hy = Math.sin(a);
    for (var k = 0; k < 2; k++) {
      nib(c, k ? '#ffffff' : 'rgba(40,30,20,0.85)', k ? 4 : 8);
      c.lineCap = 'round'; sline(c, x0, y0, x1 - hx * 6, y1 - hy * 6);
      c.fillStyle = k ? '#ffffff' : 'rgba(40,30,20,0.85)';
      var s = k ? 1 : 1.5;
      poly(c, [x1 + hx * 2 * s, y1 + hy * 2 * s, x1 - hx * 14 * s - hy * 9 * s, y1 - hy * 14 * s + hx * 9 * s, x1 - hx * 14 * s + hy * 9 * s, y1 - hy * 14 * s - hx * 9 * s]);
    }
    c.lineCap = 'butt';
  }
  var FOLD = ['#c49464', '#94704c', '#dcba84', '#a8784e'];
  var LAVA = ['#5e5652', '#48423f'];
  var FAULT = { front: [252, 272, 300], basins: [125, 272, 150], tilted: [100, 272, 122] };
  /* the inside of the land, shown once she has answered */
  function inside(c, C, P, e) {
    c.save(); landPath(c, P); c.clip();
    c.globalAlpha = e;
    var i;
    if (C.k === 'fold') {
      var wave = function (n) { return function (x) { return 40 + n * 18 + 26 * Math.sin((x - 10) / 42); }; };
      for (i = 0; i < 18; i++) band(c, wave(i), wave(i + 1), FOLD[i % 4]);
    } else if (C.k === 'block') {
      var F = FAULT[C.look] || [210, 150, 240], s = (F[2] - F[0]) / (BOT - F[1]);
      var fx = function (y) { return F[0] + (y - F[1]) * s; };
      var flat = function (n, up) { return function () { return 60 + n * 18 - (up ? 54 : 0); }; };
      /* the lifted block, on the left of the fault */
      c.save(); c.beginPath(); c.moveTo(L, TOP); c.lineTo(fx(TOP), TOP); c.lineTo(fx(BOT), BOT); c.lineTo(L, BOT); c.closePath(); c.clip();
      for (i = 0; i < 20; i++) band(c, flat(i, true), flat(i + 1, true), FOLD[i % 4]);
      c.restore();
      c.save(); c.beginPath(); c.moveTo(fx(TOP), TOP); c.lineTo(R, TOP); c.lineTo(R, BOT); c.lineTo(fx(BOT), BOT); c.closePath(); c.clip();
      for (i = 0; i < 20; i++) band(c, flat(i, false), flat(i + 1, false), FOLD[i % 4]);
      c.restore();
      nib(c, '#7a1a10', 4); c.setLineDash([12, 7]); sline(c, fx(TOP), TOP, fx(BOT), BOT); c.setLineDash([]);
    } else {
      for (i = 0; i < 18; i++) {
        band(c, (function (n) { return function (x) { return yAt(P, x) + n * 13; }; })(i), (function (n) { return function (x) { return yAt(P, x) + (n + 1) * 13; }; })(i), LAVA[i % 2]);
      }
      var T = tops(C.look, P);
      for (i = 0; i < T.length; i++) {
        var x = T[i][0], y = T[i][1];
        c.fillStyle = '#e8562a'; poly(c, [x - 4, y + 2, x + 4, y + 2, x + 10, BOT, x - 10, BOT]);
        c.fillStyle = '#ffb040'; poly(c, [x - 1.5, y + 4, x + 1.5, y + 4, x + 3.5, BOT, x - 3.5, BOT]);
      }
      c.fillStyle = '#e8562a'; c.beginPath();
      if (C.look === 'cones') c.rect(L, BOT - 12, R - L, 16); else c.ellipse(T[0][0], BOT, 46, 18, 0, 0, TAU);
      c.fill();
    }
    c.restore();
  }
  /* the inside is drawn once for each card, at twice the size, and then
     only faded in: about 20 times quicker on every frame of the run */
  function insideImg(v, C, P) {
    var K = v && v._mnIn;
    if (K && K.id === C.id) return K.cv;
    var cv = document.createElement('canvas'), x;
    cv.width = (R - L) * 2; cv.height = (BOT - TOP) * 2;
    x = cv.getContext('2d'); x.scale(2, 2); x.translate(-L, -TOP);
    inside(x, C, P, 1);
    if (v) v._mnIn = { id: C.id, cv: cv };
    return cv;
  }
  function yAt(P, x) {
    for (var i = 1; i < P.length; i++) if (P[i][0] >= x) { var a = P[i - 1], b = P[i], f = b[0] === a[0] ? 0 : (x - a[0]) / (b[0] - a[0]); return a[1] + (b[1] - a[1]) * f; }
    return P[P.length - 1][1];
  }
  /* snow on the highest points */
  function snow(c, P) {
    c.fillStyle = '#f8fbff';
    for (var i = 1; i < P.length - 1; i++) {
      var p = P[i], a = P[i - 1], b = P[i + 1];
      if (p[1] < 150 && p[1] < a[1] && p[1] < b[1]) {
        var f = Math.min(0.45, 22 / Math.max(1, b[1] - p[1] + p[1] - a[1]) + 0.12);
        poly(c, [p[0], p[1], p[0] + (a[0] - p[0]) * f, p[1] + (a[1] - p[1]) * f, p[0], p[1] + 10, p[0] + (b[0] - p[0]) * f, p[1] + (b[1] - p[1]) * f]);
      }
    }
  }
  function label(c, s, x, y) {
    cfont(c, '800 16px Nunito, sans-serif');
    var w = Math.min(c.measureText(s).width, 300) + 18;
    c.fillStyle = 'rgba(30,26,20,0.72)';
    c.beginPath(); c.roundRect ? c.roundRect(x - w / 2, y - 12, w, 24, 12) : c.rect(x - w / 2, y - 12, w, 24); c.fill();
    c.fillStyle = '#ffffff'; c.fillText(s, x, y + 1, 300);
  }
  var SAYS = { fold: 'rock pushed together and folded', block: 'a block lifted along a fault', volcanic: 'built up by eruptions' };

  /* draws a card's land; t is the time into the run (0 before) */
  function scene(c, C, t, play, v) {
    c.fillStyle = '#3a4a5c'; c.fillRect(0, 0, CW, CH);
    rect(c, '#c8ccd4', 2, 32, 416, 312);
    c.save(); c.beginPath(); c.rect(L, TOP, R - L, BOT - TOP); c.clip();
    c.textAlign = 'center'; c.textBaseline = 'middle';
    var g = c.createLinearGradient(0, TOP, 0, BOT);
    g.addColorStop(0, '#8ec5e8'); g.addColorStop(1, '#e0f0f8');
    c.fillStyle = g; c.fillRect(L, TOP, R - L, BOT - TOP);
    var P = land(C.look), sea = SEA[C.look], e = play ? clamp((t - 0.3) / 0.9, 0, 1) : 0;
    if (sea) {
      var w = c.createLinearGradient(0, sea, 0, BOT);
      w.addColorStop(0, '#3a86b8'); w.addColorStop(1, '#123a5c');
      c.fillStyle = w; c.fillRect(L, sea, R - L, BOT - sea);
    }
    var lg = c.createLinearGradient(0, 80, 0, BOT);
    lg.addColorStop(0, '#8a9468'); lg.addColorStop(1, '#6a5a44');
    c.fillStyle = lg; landPath(c, P); c.fill();
    nib(c, 'rgba(50,44,30,0.55)', 2); c.beginPath();
    for (var i = 0; i < P.length; i++) c.lineTo(P[i][0], P[i][1]);
    c.stroke();
    if (e > 0) { c.save(); c.globalAlpha = e; c.drawImage(insideImg(v, C, P), L, TOP, R - L, BOT - TOP); c.restore(); }
    if (sea) {
      c.fillStyle = 'rgba(40,110,170,0.42)'; c.fillRect(L, sea, R - L, BOT - sea);
      nib(c, 'rgba(255,255,255,0.8)', 2); sline(c, L, sea, R, sea);
    }
    if (C.look !== 'sea' && C.look !== 'shield' && C.look !== 'islands') snow(c, P);
    if (C.ring) { nib(c, 'rgba(240,176,48,0.95)', 3); c.beginPath(); c.arc(205, 96, 17, 0, TAU); c.stroke(); }
    if (C.shake && play) {
      /* the ground shakes along the fault */
      nib(c, 'rgba(120,30,20,' + (0.4 + 0.4 * Math.abs(Math.sin(t * 9))) + ')', 2.5);
      for (i = 0; i < 3; i++) { var y = 286 + i * 14; c.beginPath(); c.moveTo(262, y); c.lineTo(270, y - 5); c.lineTo(278, y + 5); c.lineTo(286, y); c.stroke(); }
    }
    if (play && e > 0.5) {
      c.save(); c.globalAlpha = ease((e - 0.5) / 0.5);
      if (C.k === 'fold') { arrow(c, 18, 300, 66, 300); arrow(c, 402, 300, 354, 300); }
      else if (C.k === 'block') {
        var F = FAULT[C.look] || [210, 150, 240];
        arrow(c, F[2] - 64, 320, F[2] - 64, 262); arrow(c, F[2] + 46, 262, F[2] + 46, 320);
      }
      c.restore();
    }
    if (play) {
      c.save(); c.globalAlpha = clamp((t - 1.4) / 0.6, 0, 1);
      label(c, SAYS[C.k], 210, 58);
      c.restore();
    }
    c.restore();
  }

  /* the key at the side: a little picture of each kind */
  function icon(c, id, x, y) {
    c.save();
    if (id === 'fold') {
      for (var i = 0; i < 3; i++) {
        nib(c, FOLD[i], 4); c.beginPath();
        for (var k = 0; k <= 12; k++) c.lineTo(x - 14 + k * 28 / 12, y - 6 + i * 6 + 4 * Math.sin(k / 12 * TAU));
        c.stroke();
      }
    } else if (id === 'block') {
      rect(c, FOLD[0], x - 15, y - 9, 14, 18); rect(c, FOLD[1], x + 1, y - 2, 14, 11);
      nib(c, '#7a1a10', 2); sline(c, x, y - 11, x, y + 10);
    } else {
      c.fillStyle = LAVA[0]; poly(c, [x - 15, y + 10, x - 3, y - 10, x + 3, y - 10, x + 15, y + 10]);
      rect(c, '#e8562a', x - 1.5, y - 9, 3, 19);
    }
    c.restore();
  }
  function effect(c, C, f) {
    var k = ease(f / 0.4), e = ease((f - 0.3) / 0.5);
    if (k <= 0) return;
    c.save(); c.globalAlpha = k;
    rect(c, 'rgba(255,255,255,0.92)', 424, 84, 168, 266);
    c.fillStyle = '#2a2a2a'; cfont(c, '800 15px Nunito, sans-serif'); c.fillText('Which kind?', 508, 104, 160);
    for (var i = 0; i < KINDS.length; i++) {
      var K = KINDS[i], y = 150 + i * 62, on = K.id === C.k;
      if (on) rect(c, 'rgba(240,176,48,' + (0.35 + 0.3 * e) + ')', 432, y - 24, 152, 48);
      icon(c, K.id, 456, y);
      c.fillStyle = on ? '#3a2a10' : '#6a6458'; cfont(c, (on ? '800' : '700') + ' 16px Nunito, sans-serif'); c.fillText(K.short, 528, y, 100);
    }
    c.fillStyle = '#2a2a2a'; cfont(c, '800 15px Nunito, sans-serif');
    c.fillText(kindOf(C.k).secret, 508, 336, 160);
    c.restore();
  }

  /* ------------------------------------------------------------------ */
  var MN = GG.Mountains = {
    v: null, open_: false, _ticks: 0, _hintT: 0, _entry: { y: 0, mountains: true }, _bound: false, _spot: undefined, _spotProps: null, _spotKey: '', _spotStamp: -1, _spr: null, _raf: 0,
    CARDS: CARDS, KINDS: KINDS, QS: QS, RUN: RUN, HOLD: HOLD, PER_DAY: PER_DAY,
    order: order,
    /* ---------- where it is ---------- */
    spot: function () { return GG.tableSpot(this, 118, -1180, 300, 5, true, 2); },
    labelOf: function () { return ['MOUNTAINS', 'mountain model']; },
    promptOf: function () {
      return this.canStart() ? 'Tap to find out how each mountain was made' : 'Tap to look at today\u2019s mountain cards';
    },

    /* ---------- in the world ---------- */
    /* three grey-green peaks with snowy tops on a stand, and a bent band
       of rock across them. Painted once */
    sprite: function () {
      return GG.dr.sprite(this, 50, 54, function (c) {
        GG.dr.stand(c);
        c.fillStyle = '#8c7c6c'; poly(c, [-16, -14, -9, -29, -5, -24, 1, -38, 7, -27, 10, -31, 16, -14]);
        nib(c, '#4a4038', 1.2); c.beginPath(); c.moveTo(-16, -14); c.lineTo(-9, -29); c.lineTo(-5, -24); c.lineTo(1, -38); c.lineTo(7, -27); c.lineTo(10, -31); c.lineTo(16, -14); c.stroke();
        c.fillStyle = '#ffffff'; poly(c, [1, -38, -2.6, -32, -0.2, -33.4, 1.6, -31.6, 4.2, -32.6]); poly(c, [-9, -29, -11, -25.6, -8.6, -26.4, -7.2, -25.8]); poly(c, [10, -31, 8.4, -28.2, 10.4, -28.8, 11.6, -27.6]);
        nib(c, '#e0903a', 2.2); c.beginPath(); c.moveTo(-14, -18); c.quadraticCurveTo(-7, -24, 0, -18); c.quadraticCurveTo(7, -12, 14, -18); c.stroke();
      });
    },
    draw: function () {
      var v = this.v, cv = GG.$('mn-stage');
      var c = GG.dr.ctx(this, v, cv), now = Date.now();
      if (!c) return;
      var t = GG.dr.cardAt(this, v, now, RUN, HOLD, cardOf, order), C = v._C;
      if (t === null) return;
      var f = t < 0 ? 0 : t / RUN, G = this.got(), play = t >= 0;
      c.save();
      scene(c, C, play ? t : 0, play, v);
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
  GG.pickTable(MN, {
    key: 'mountains', pre: 'mn', per: PER_DAY, order: order, qs: QS, facts: GG.MOUNTAIN_FACTS, next: 'nextCard',
    ask: function (n, T) {
      return (n === 1 ? 'Mountains are made in different ways: plates push together and fold the rock, a block of crust is lifted along a fault, or eruptions build a volcano. ' : '') +
        'Card ' + n + ' of 3: ' + T.ask + ' Is it a fold, a block or a volcanic mountain?';
    },
    run: 'Look inside the mountain\u2026', more: 'And a question about mountains:',
    note: function (D, qn) { return 'Days at the mountain model: ' + D.days + '. Days with all three right: ' + D.right + '. Best: ' + D.best + ' of 3. Questions answered: ' + qn + ' of ' + QS.length + '.'; }
  });
  GG.tableBase(MN, { key: 'mountains', pre: 'mn', hint: 'Near here there is a little mountain model. Is each card a fold, a block or a volcanic mountain?', wait: WAIT, qs: QS, cw: CW, ch: CH });
})(window.GG = window.GG || {});
