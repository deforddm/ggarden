/* Guin's Garden - v1.277: Chlorophyll, carotenoid or anthocyanin?

   A leaf colour board: on the left of the card, a picture of a leaf, a
   tree or a bush and its colour, like a green maple leaf in summer, a
   quaking aspen gone yellow, or a red maple in autumn; on the right, a
   dark board with three little leaf signs along the top. Each day three
   cards come up, one at a time, out of twelve, and she says which of a
   leaf's three colour makers, or pigments, it is about: green
   chlorophyll, the yellow and orange carotenoids, or the red and purple
   anthocyanins. Then the big leaf on the board shows it: the sun pours
   gold light into a green leaf, the green fades away to show the yellow
   that was hidden under it, or red spreads through the leaf under the
   moon of a cool night.
   It goes with the cell model (v1.212), which names the chlorophyll in a
   plant cell's chloroplasts.
   Every fact was checked (December 2026):
   - USDA Forest Service, "Why leaves change color": chlorophyll absorbs
     sunlight and uses its energy to turn carbon dioxide and water into
     sugars; in autumn the chlorophyll breaks down and the green fades;
     yellow and orange carotenoids are in the leaf too, masked for most of
     the year by the green; red forms from sugars trapped in the leaf;
     shorter days and falling temperatures start the change; the best
     reds come after warm, sunny days and cool nights, and a warm, cloudy,
     rainy autumn has less red; leaves in the sun may turn red while
     shaded leaves on the same tree stay yellow; red maple, scarlet oak,
     sweetgum and sassafras turn red or scarlet, and quaking aspen and
     birch turn yellow; a special layer of cells forms where the leaf
     stalk joins the twig, and a leaf scar is left when the leaf falls;
     pines, spruces, firs, hemlocks and cedars are evergreen, and each
     needle may stay on the tree for 2 to 4 or more years.
   - Clemson Cooperative Extension, "Color changes in autumn leaves" (HGIC
     1029): carotenoids break down more slowly than chlorophyll; over 80
     carotenoid and xanthophyll pigments are found in leaves; witch hazel
     shows bright yellow carotenoids, and red maple a brilliant red from
     anthocyanins; some plants, like red barberry, make anthocyanins in the
     growing season, where they protect the leaf from damage by very bright
     light; drought or early freezing weather breaks the pigments down
     quickly and the leaves drop.
   - USDA, "Why leaves change color" (as published by the Massachusetts
     government): cool, crisp but not freezing nights, after warm, sunny
     days, give the most spectacular colours; most anthocyanins are made
     in the autumn, in response to bright light and extra sugars in the
     leaf.
   Sparkles: 1 for each day's three, 1 more when all three were right, and
   1 for each of eight questions answered (one a day, after the three).
   Saved: Save.data.leafcolours = { days, right (days with all three
   right), best, day, got (that day's answers: card id -> kind id), gotDay,
   q, qDay, qId, hinted }. */
(function (GG) {
  'use strict';
  var label = GG.dr.pillFn('rgba(42,30,20,0.84)');
  var rect = GG.dr.rect, nib = GG.dr.nib, sline = GG.dr.sline;
  /* a filled shape from a list of [x, y] corners */
  var poly = function (c, P) { GG.dr.poly(c, [].concat.apply([], P)); };
  var clamp = GG.dr.clamp, ease = GG.dr.ease, circ = GG.dr.circ, ell = GG.dr.ell;
  var WAIT = 6165;
  var CW = 600, CH = 400;
  var PER_DAY = 3;
  var KINDS = [
    { id: 'green', name: 'Chlorophyll', short: 'Chlorophyll', secret: 'Green, uses sunlight' },
    { id: 'yellow', name: 'Carotenoids', short: 'Carotenoids', secret: 'Yellow, there all year' },
    { id: 'red', name: 'Anthocyanins', short: 'Anthocyanins', secret: 'Red, made in autumn' }
  ];
  var CARDS = [
    { id: 'summer', k: 'green', name: 'A summer maple leaf', ask: 'A maple leaf in the middle of summer, deep green all over.',
      says: 'Chlorophyll! All summer, green chlorophyll fills the leaf and hides its other colours.' },
    { id: 'sun', k: 'green', name: 'Catching sunlight', ask: 'It soaks up sunlight and uses that energy to turn carbon dioxide and water into sugars.',
      says: 'Chlorophyll! It uses the Sun\u2019s energy to turn carbon dioxide and water into sugars.' },
    { id: 'pine', k: 'green', name: 'Needles in winter', ask: 'A pine tree\u2019s needles, still deep green in the middle of a snowy winter.',
      says: 'Chlorophyll! Pines and spruces are evergreen. Each needle can stay green for two to four years or more.' },
    { id: 'fade', k: 'green', name: 'The first to fade', ask: 'As autumn days grow shorter and cooler, it breaks down, and its colour fades from the leaf first.',
      says: 'Chlorophyll! In autumn the green breaks down and fades, and the other colours in the leaf can show.' },
    { id: 'hidden', k: 'yellow', name: 'Hidden all summer', ask: 'A yellow that was in the leaf all summer long, hidden under the green.',
      says: 'Carotenoids! They are in the leaf all year. When the green fades in autumn, their yellow shows.' },
    { id: 'aspen', k: 'yellow', name: 'Quaking aspen', ask: 'A quaking aspen in autumn, its round leaves turning bright yellow.',
      says: 'Carotenoids! Quaking aspens and birches turn yellow, from colours that were hidden all summer.' },
    { id: 'witch', k: 'yellow', name: 'Witch hazel', ask: 'A witch hazel bush in autumn, its leaves glowing a clear, bright yellow.',
      says: 'Carotenoids! Witch hazel\u2019s bright yellow comes from carotenoids, uncovered as the green fades.' },
    { id: 'shade', k: 'yellow', name: 'In the shade', ask: 'Leaves deep in the shade of a tree, staying yellow while the sunny ones turn red.',
      says: 'Carotenoids! Shaded leaves often stay yellow. Red is made where the sun shines brightest.' },
    { id: 'maple', k: 'red', name: 'Red maple', ask: 'A red maple tree in autumn, its leaves a brilliant scarlet.',
      says: 'Anthocyanins! A red maple\u2019s brilliant scarlet comes from anthocyanins, made in its leaves in autumn.' },
    { id: 'nights', k: 'red', name: 'Cool, crisp nights', ask: 'Warm, sunny days and then cool nights that are not freezing make this colour its brightest.',
      says: 'Anthocyanins! Cool nights keep sugars in the leaf, and red is made from them. Sunny days and cool nights give the best reds.' },
    { id: 'scarlet', k: 'red', name: 'Scarlet oak', ask: 'A scarlet oak leaf, with its deep, pointed lobes, turning red before it falls.',
      says: 'Anthocyanins! Scarlet oaks, sweetgums and sassafras turn red or scarlet in autumn.' },
    { id: 'barberry', k: 'red', name: 'Purple all summer', ask: 'A red barberry bush, its leaves a purplish red even in summer.',
      says: 'Anthocyanins! A few plants make them all summer. They help protect the leaves from very bright light.' }
  ];
  var RUN = 3.6, HOLD = 2.4;
  var QS = [
    { id: 'hides', q: 'Which pigment hides the others all summer?',
      opts: ['Green chlorophyll', 'Yellow carotenoids', 'Red anthocyanins'], right: 0,
      why: 'Green chlorophyll fills the leaf all summer and hides the yellow carotenoids under it.' },
    { id: 'best', q: 'What weather gives the brightest red leaves?',
      opts: ['Sunny days and cool nights', 'Cloudy, rainy days', 'Warm, wet nights'], right: 0,
      why: 'Sunny days and cool, crisp nights give the best reds. A warm, cloudy, rainy autumn has fewer.' },
    { id: 'many', q: 'About how many kinds of carotenoid are found in leaves?',
      opts: ['More than 80', 'Just one', 'About three'], right: 0,
      why: 'More than 80 kinds of carotenoid are found in leaves, which is why autumn yellows and oranges vary so much.' },
    { id: 'pine', q: 'Which of these trees keeps its green all winter?',
      opts: ['A spruce', 'A red maple', 'A quaking aspen'], right: 0,
      why: 'Spruces, pines and firs are evergreen. Their needles stay green all year.' },
    { id: 'scar', q: 'In autumn, what grows where the leaf stalk joins the twig?',
      opts: ['A layer of cells that cuts the leaf off', 'A new flower', 'A sharp thorn'], right: 0,
      why: 'A special layer of cells forms there and slowly cuts the leaf off. When it falls, a leaf scar is left.' },
    { id: 'made', q: 'Which colour do most leaves make new in autumn?',
      opts: ['Red', 'Yellow', 'Green'], right: 0,
      why: 'The yellows were there all summer, hidden. Most anthocyanins, the reds, are made in autumn, in bright light.' },
    { id: 'dry', q: 'What happens to the colours in a dry autumn, or after an early frost?',
      opts: ['They fade fast and the leaves drop', 'They last much longer', 'They turn blue'], right: 0,
      why: 'Dry weather or an early freeze breaks the colours down quickly, and the leaves fall sooner.' },
    { id: 'last', q: 'Which breaks down more slowly in autumn?',
      opts: ['Carotenoids', 'Chlorophyll', 'Neither one'], right: 0,
      why: 'Carotenoids break down more slowly than chlorophyll, so the yellows stay after the green has gone.' }
  ];
  GG.LEAF_COLOUR_FACTS = [
    'Leaves are green because of chlorophyll, which soaks up sunlight and uses its energy to turn carbon dioxide and water into sugars.',
    'Yellow and orange carotenoids are in leaves all year, hidden by the green. More than 80 kinds are found in leaves.',
    'In autumn, as the days grow shorter and cooler, chlorophyll breaks down. Carotenoids break down more slowly, so the yellows show.',
    'Most anthocyanins, the reds and purples, are made in autumn, in bright light, from sugars kept in the leaf.',
    'Warm, sunny days and cool nights that are not freezing give the brightest reds. A warm, cloudy, rainy autumn gives fewer.',
    'Leaves in the sun often turn red, while shaded leaves on the same tree stay yellow.',
    'Red maples, scarlet oaks, sweetgums and sassafras turn red. Quaking aspens and birches turn yellow.',
    'In autumn a special layer of cells forms where the leaf stalk joins the twig. The leaf falls, and a leaf scar is left.',
    'Pines, spruces, firs, hemlocks and cedars are evergreen. Each needle can stay green for two to four years or more.',
    'A dry autumn or an early frost breaks the colours down quickly, and the leaves drop sooner.',
    'Red barberry makes anthocyanins all summer. They help protect its leaves from very bright light.'
  ];

  /* ---------- the pictures on the left, painted once ---------- */
  var TAU = Math.PI * 2, GOLD = '#ffd84a';
  var GREEN = '#3c8a34', DGREEN = '#24602a', YELLOW = '#f2c22c', ORANGE = '#ee8a22', RED = '#d23a2a', PURPLE = '#8e2a4e';
  var SKY = '#bfe0f0', NIGHT = '#1a2240', BARK = '#6a4a30';
  /* a maple leaf, pointing up, s across from its middle to a side tip */
  var ML = [[0, -1], [0.12, -0.62], [0.36, -0.74], [0.3, -0.4], [0.7, -0.54], [0.6, -0.22], [0.92, -0.1], [0.52, 0.1], [0.6, 0.36], [0.24, 0.24], [0.06, 0.42]];
  ML = ML.concat(ML.slice().reverse().map(function (p) { return [-p[0], p[1]]; }));
  function maple(c, x, y, s, col, vein) {
    nib(c, vein || 'rgba(0,0,0,0.25)', Math.max(1.2, s / 22)); sline(c, x, y + 0.4 * s, x, y + 0.92 * s);
    c.fillStyle = col; poly(c, ML.map(function (p) { return [x + p[0] * s, y + p[1] * s]; }));
    nib(c, vein || 'rgba(0,0,0,0.25)', Math.max(1, s / 30));
    sline(c, x, y + 0.36 * s, x, y - 0.8 * s); sline(c, x, y + 0.3 * s, x + 0.62 * s, y - 0.42 * s); sline(c, x, y + 0.3 * s, x - 0.62 * s, y - 0.42 * s);
    sline(c, x, y + 0.32 * s, x + 0.72 * s, y - 0.06 * s); sline(c, x, y + 0.32 * s, x - 0.72 * s, y - 0.06 * s);
  }
  /* a scarlet oak leaf: long, with deep pointed lobes */
  var OL = [[0, -1], [0.1, -0.86], [0.3, -0.98], [0.42, -0.94], [0.26, -0.8], [0.12, -0.66], [0.12, -0.56], [0.36, -0.6], [0.66, -0.7], [0.74, -0.62], [0.5, -0.46], [0.14, -0.3], [0.16, -0.18], [0.46, -0.16], [0.72, -0.2], [0.7, -0.08], [0.42, 0.04], [0.14, 0.14], [0.2, 0.26], [0.36, 0.34], [0.06, 0.38]];
  OL = OL.concat(OL.slice().reverse().map(function (p) { return [-p[0], p[1]]; }));
  function oak(c, x, y, s, col) {
    nib(c, 'rgba(0,0,0,0.3)', 2); sline(c, x, y + 0.38 * s, x, y + 0.8 * s);
    c.fillStyle = col; poly(c, OL.map(function (p) { return [x + p[0] * s, y + p[1] * s]; }));
    nib(c, 'rgba(0,0,0,0.3)', 1.6); sline(c, x, y + 0.36 * s, x, y - 0.9 * s);
  }
  /* a small oval leaf, turned by a */
  function oval(c, x, y, w, h, a, col) {
    c.save(); c.translate(x, y); c.rotate(a); c.fillStyle = col; ell(c, 0, 0, w, h);
    nib(c, 'rgba(0,0,0,0.22)', 1); sline(c, 0, -h * 0.85, 0, h * 0.85); c.restore();
  }
  function sun(c, x, y, r) {
    nib(c, GOLD, 3);
    for (var i = 0; i < 8; i++) { var a = i * TAU / 8; sline(c, x + Math.cos(a) * (r + 4), y + Math.sin(a) * (r + 4), x + Math.cos(a) * (r + 12), y + Math.sin(a) * (r + 12)); }
    c.fillStyle = GOLD; circ(c, x, y, r);
  }
  function moon(c, x, y, r, bg) { c.fillStyle = '#f4f0dc'; circ(c, x, y, r); c.fillStyle = bg; circ(c, x + r * 0.45, y - r * 0.2, r * 0.85); }
  function twinkle(c, P) { c.fillStyle = '#ffffff'; for (var i = 0; i < P.length; i++) circ(c, P[i][0], P[i][1], 1.6); }
  /* a round crown of leaves on a trunk; C is a list of colours to dot it with */
  function tree(c, x, base, w, h, trunk, C, seed) {
    rect(c, trunk, x - 6, base - h * 0.45, 12, h * 0.45);
    for (var i = 0; i < 26; i++) {
      var a = (i * 2.39996 + seed) % TAU, q = Math.sqrt(((i * 37 + seed * 11) % 100) / 100);
      var px = x + Math.cos(a) * q * w * 0.5, py = base - h * 0.68 + Math.sin(a) * q * h * 0.32;
      c.fillStyle = C[i % C.length]; circ(c, px, py, w * 0.15);
    }
  }
  function ground(c, col) { rect(c, col, 18, 262, 184, 40); }
  /* a bush: stems fanning up from the ground, with n leaves along them */
  function bush(c, x, base, w, h, n, lw, lh, C) {
    var S = 7, i, tips = [];
    nib(c, BARK, 3);
    for (i = 0; i < S; i++) {
      var a = -Math.PI / 2 + (i - (S - 1) / 2) * 0.34, tx = x + Math.cos(a) * w * 1.1, ty = base - 18 + Math.sin(a) * h * 2.6;
      tips.push([tx, ty]);
      c.beginPath(); c.moveTo(x, base); c.quadraticCurveTo(x + (tx - x) * 0.3, base - (base - ty) * 0.6, tx, ty); c.stroke();
    }
    for (i = 0; i < n; i++) {
      var T = tips[i % S], f = 0.35 + 0.65 * (((i * 37) % 100) / 100), side = i % 2 ? 1 : -1;
      var px = x + (T[0] - x) * f + side * lw * 0.7, py = base - (base - T[1]) * (0.2 + 0.8 * f);
      oval(c, px, py, lw, lh, side * 0.9 + (i % 3) * 0.2, C[i % C.length]);
    }
  }
  var CARDBY = {}; CARDS.forEach(function (C) { CARDBY[C.id] = C; });
  function paintThing(c, id) {
    c.lineCap = 'round'; c.lineJoin = 'round';
    var X = 110, i;
    var night = id === 'nights';
    rect(c, id === 'pine' ? '#d8e4ee' : night ? NIGHT : SKY, 18, 54, 184, 248);
    c.save(); c.beginPath(); c.rect(18, 54, 184, 248); c.clip();
    if (id === 'summer') {
      sun(c, 172, 84, 14);
      maple(c, X, 172, 74, GREEN, DGREEN);
    } else if (id === 'sun') {
      sun(c, 48, 86, 16);
      /* sunlight pouring into the leaf */
      nib(c, GOLD, 3);
      for (i = 0; i < 3; i++) GG.dr.arrowP(c, 66 + i * 8, 102 + i * 10, 98 + i * 14, 148 + i * 8, GOLD, 3);
      maple(c, 130, 196, 58, GREEN, DGREEN);
    } else if (id === 'pine') {
      ground(c, '#ffffff');
      rect(c, BARK, X - 7, 232, 14, 32);
      for (i = 0; i < 4; i++) {
        var w = 76 - i * 15, y0 = 240 - i * 40;
        c.fillStyle = DGREEN; poly(c, [[X - w, y0], [X, y0 - 58], [X + w, y0]]);
        c.fillStyle = '#ffffff'; poly(c, [[X - w * 0.34, y0 - 38], [X, y0 - 58], [X + w * 0.34, y0 - 38], [X, y0 - 44]]);
      }
      c.fillStyle = '#ffffff'; for (i = 0; i < 14; i++) circ(c, 26 + (i * 53) % 170, 66 + (i * 37) % 150, 2);
    } else if (id === 'fade') {
      /* a leaf half way through: yellow, with patches of green left */
      maple(c, X, 168, 74, YELLOW, '#a07a10');
      c.save(); c.beginPath(); c.rect(18, 54, 184, 248); c.clip();
      c.fillStyle = GREEN; c.globalAlpha = 0.85;
      ell(c, X - 8, 150, 26, 20); ell(c, X + 30, 132, 14, 10); ell(c, X - 34, 170, 12, 9); ell(c, X + 4, 196, 12, 10);
      c.globalAlpha = 1; c.restore();
      /* a short day: the sun low on the hills */
      c.fillStyle = '#8aa86a'; ell(c, X, 312, 130, 34);
      c.save(); c.beginPath(); c.rect(18, 54, 184, 230); c.clip(); sun(c, 176, 290, 12); c.restore();
    } else if (id === 'hidden') {
      maple(c, X, 168, 76, GREEN, DGREEN);
      /* a magnifying glass shows the yellow under the green */
      c.save(); c.beginPath(); c.arc(X + 6, 150, 30, 0, TAU); c.clip();
      maple(c, X, 168, 76, YELLOW, '#a07a10');
      c.restore();
      nib(c, '#3a3a44', 5); c.beginPath(); c.arc(X + 6, 150, 30, 0, TAU); c.stroke();
      nib(c, '#3a3a44', 8); sline(c, X + 28, 172, X + 58, 204);
    } else if (id === 'aspen') {
      ground(c, '#a8b86a');
      for (i = 0; i < 3; i++) {
        var ax = 56 + i * 52, top = 120 + (i % 2) * 18;
        rect(c, '#f2f0e8', ax - 5, top + 20, 10, 262 - top - 20);
        nib(c, '#3a3a3a', 2); sline(c, ax - 3, top + 60, ax + 2, top + 60); sline(c, ax - 2, top + 96, ax + 3, top + 96);
        for (var j = 0; j < 18; j++) oval(c, ax + ((j * 17) % 44) - 22, top + ((j * 23) % 64) - 14, 9, 8, j, j % 3 ? YELLOW : '#f8d850');
      }
    } else if (id === 'witch') {
      ground(c, '#a8b86a');
      bush(c, X, 262, 64, 46, 30, 12, 8, [YELLOW, '#f8d850', '#e8b420']);
    } else if (id === 'shade') {
      sun(c, 40, 80, 13);
      ground(c, '#8aa86a');
      /* the sunny side red, the shaded side yellow */
      rect(c, BARK, X - 7, 200, 14, 64);
      for (i = 0; i < 30; i++) {
        var b = i * 2.39996, r = Math.sqrt(((i * 37) % 100) / 100) * 64, px = X + Math.cos(b) * r, py = 150 + Math.sin(b) * r * 0.75;
        c.fillStyle = (px - X) + (py - 150) < -8 ? RED : YELLOW; circ(c, px, py, 12);
      }
    } else if (id === 'maple') {
      ground(c, '#8aa86a');
      tree(c, X, 262, 150, 190, BARK, [RED, '#e0462e', '#b82a22'], 3);
      maple(c, 46, 236, 10, RED); maple(c, 170, 222, 9, '#e0462e'); maple(c, 150, 252, 8, RED);
    } else if (id === 'nights') {
      moon(c, 160, 90, 14, NIGHT);
      twinkle(c, [[40, 76], [70, 100], [120, 72], [186, 130], [34, 140], [96, 118]]);
      maple(c, X, 196, 64, RED, '#7a1a14');
    } else if (id === 'scarlet') {
      oak(c, X, 186, 96, '#c42a26');
    } else {
      /* a red barberry bush in summer, among green grass */
      sun(c, 172, 82, 13);
      ground(c, '#6aa84a');
      bush(c, X, 262, 68, 50, 44, 8, 5.5, [PURPLE, '#a8344e', '#76223e']);
    }
    c.restore();
  }

  /* ---------- the board on the right ---------- */
  var CX = 308, CY = 204, BG = '#2a1e14';
  var IX = { green: 252, yellow: 308, red: 364 }, IY = 86;
  var COL = { green: GREEN, yellow: YELLOW, red: RED };
  function sign(c, k, x, y) {
    c.fillStyle = '#1a120c'; circ(c, x, y, 12);
    maple(c, x, y + 1, 9, COL[k], 'rgba(0,0,0,0.3)');
  }
  function board(c, C, e, t) {
    GG.dr.signs(c, SET, 'screen-leafcolours', BG, 0.6, function (e2) {
      KINDS.forEach(function (K) { sign(e2, K.id, IX[K.id], IY); });
      e2.globalAlpha = 1;
      e2.fillStyle = '#1a120c'; e2.fillRect(222, 136, 172, 136);
    });
    if (e <= 0) return;
    var k = C.k, g = ease(clamp((e - 0.1) / 0.5, 0, 1)), d = clamp((e - 0.55) / 0.3, 0, 1);
    c.globalAlpha = clamp(e * 3, 0, 1); nib(c, GOLD, 3); c.beginPath(); c.arc(IX[k], IY, 16, 0, TAU); c.stroke();
    c.globalAlpha = 1;
    c.save(); c.beginPath(); c.rect(222, 136, 172, 136); c.clip();
    if (k === 'green') {
      /* the sun pours gold light into a green leaf */
      sun(c, 250, 160, 10);
      maple(c, CX + 14, CY + 4, 50, GREEN, DGREEN);
      nib(c, GOLD, 2.6);
      for (var i = 0; i < 3; i++) {
        var f = ((t * 0.8 + i / 3) % 1) * g;
        var x0 = 262 + i * 4, y0 = 172 + i * 6, x1 = x0 + 40 * f, y1 = y0 + 26 * f;
        sline(c, x0, y0, x1, y1);
      }
    } else if (k === 'yellow') {
      /* the green fades and the yellow under it shows */
      maple(c, CX, CY, 52, YELLOW, '#a07a10');
      c.globalAlpha = 1 - g; maple(c, CX, CY, 52, GREEN, DGREEN); c.globalAlpha = 1;
    } else {
      /* a cool night: red spreads out through the leaf */
      moon(c, 368, 156, 9, '#1a120c');
      twinkle(c, [[236, 150], [258, 176], [380, 196], [238, 250]]);
      maple(c, CX, CY, 52, YELLOW, '#a07a10');
      c.save(); c.beginPath(); c.arc(CX, CY - 6, 8 + g * 70, 0, TAU); c.clip();
      maple(c, CX, CY, 52, RED, '#7a1a14'); c.restore();
    }
    c.restore();
    c.globalAlpha = d;
    c.font = '800 15px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
    c.fillStyle = GOLD; c.fillText(SAY[k], CX, 282);
    c.fillStyle = '#f4ece0'; c.fillText(kindOf(k).name.toLowerCase(), CX, 122);
    c.globalAlpha = 1;
  }
  var SAY = { green: 'soaks up sunlight', yellow: 'hidden under the green', red: 'made on cool nights' };

  /* the key at the side: the three signs */
  function icon(c, id, x, y) {
    rect(c, BG, x - 16, y - 16, 32, 32);
    sign(c, id, x, y);
  }
  var effect = GG.dr.keyFx('Which pigment?', KINDS, icon);

  /* ------------------------------------------------------------------ */
  var SET = GG.LeafColours = GG.dr.kit('leafcolours', CARDS, KINDS, QS, RUN, HOLD, PER_DAY), order = SET.order, cardOf = SET.cardOf, kindOf = SET.kindOf;
  GG.pickTable(SET, {
    key: 'leafcolours', pre: 'au', per: PER_DAY, order: order, qs: QS, facts: GG.LEAF_COLOUR_FACTS, next: 'nextCard',
    intro: 'A leaf\u2019s colours come from pigments. Green chlorophyll catches sunlight all summer. Yellow and orange carotenoids hide under it all year, and red anthocyanins are mostly made in autumn.',
    q: 'Is the colour from chlorophyll, carotenoids or anthocyanins?',
    run: 'Watch the leaf\u2026', more: 'And a question about leaf colours:',
    at: 'the leaf colour board'
  });
  GG.tableBase(SET, { label: ['LEAF COLOURS', 'leaf colour board'], prompt: ['Tap to find out why leaves change colour', 'Tap to look at today\u2019s leaf colour cards'], spot: [204, -300, -1180, 11, true, 2], key: 'leafcolours', pre: 'au', hint: 'Near here there is a leaf colour board. Is each card about chlorophyll, carotenoids or anthocyanins?', wait: WAIT, qs: QS, cw: CW, ch: CH,
    /* a little dark board on a stand, with a red maple leaf on it. Painted once */
    sprite: [50, 54, function (c) {
      GG.dr.stand(c);
      c.fillStyle = '#2a1e14'; c.fillRect(-18, -46, 36, 30);
      maple(c, 0, -32, 11, '#e0462e', 'rgba(0,0,0,0.3)');
    }], draw: ['au-stage', GG.dr.scene(SET, 'screen-leafcolours', BG, '#f4ece0', '#fbf6ee', '#f4ece0', paintThing, board, label, SAY), effect, cardOf, order, kindOf, RUN, HOLD, 508, true] });
})(window.GG = window.GG || {});
