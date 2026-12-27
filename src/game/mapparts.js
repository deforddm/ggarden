/* Guin's Garden - v1.273: Key, scale or compass rose?

   A map board: on the left of the card, a picture of something about one
   of the three parts that help you read a map, like a list of what the
   colours mean, a bar like a ruler, or a star with N, S, E and W round
   it; on the right, a board with a little map and three little signs
   along the top. Each day three cards come up, one at a time, out of
   twelve, and she says which part it is about. Then that part of the map
   glows gold and shows what it does: the key lights up the river and the
   wood it names, the scale's bar measures along the path, or the compass
   rose's needle swings round to north.
   Every fact was checked (December 2026):
   - National Geographic Education, "Map": maps are scaled-down models of
     places; a legend, sometimes called a key, is a list of the symbols,
     lines and colours that appear on a map and what they mean; a small
     dot might represent a whole city; scale is how the size of the map
     compares to the real world; the most common visual scale is a bar
     scale, which looks like a ruler, and might show that a centimetre on
     the map is a kilometre in the real world; at 1:50,000 one inch on the
     map is 50,000 inches on Earth, just over three-quarters of a mile; on
     a large-scale map things look relatively large, on a small-scale map
     small; orientation means a compass rose or an arrow showing the
     directions, and a single arrow usually points north; a grid is evenly
     spaced lines making squares, each row and column with a letter or a
     number.
   - National Geographic Education, "Cardinal directions and maps": a
     compass rose is a symbol that shows directions on a map, with N, S, E
     and W; north, east, south and west are the cardinal directions; it is
     used to describe position and movement on a map; north is not always
     at the top of a map.
   - US Geological Survey, "Finding your way with map and compass":
     contours are imaginary lines following the ground at one height,
     usually brown; lines close together are steep slopes; woodland is
     green and waterways blue on its topographic maps.
   Sparkles: 1 for each day's three, 1 more when all three were right, and
   1 for each of eight questions answered (one a day, after the three).
   Saved: Save.data.mapparts = { days, right (days with all three right),
   best, day, got (that day's answers: card id -> kind id), gotDay, q,
   qDay, qId, hinted }. */
(function (GG) {
  'use strict';
  var label = GG.dr.pillFn('rgba(22,34,28,0.84)');
  var rect = GG.dr.rect, nib = GG.dr.nib, sline = GG.dr.sline;
  /* a filled shape from a list of [x, y] corners */
  var poly = function (c, P) { GG.dr.poly(c, [].concat.apply([], P)); };
  var clamp = GG.dr.clamp, ease = GG.dr.ease, circ = GG.dr.circ, ell = GG.dr.ell;
  var words = GG.dr.words, arrow = GG.dr.arrowP;
  var WAIT = 6045;
  var CW = 600, CH = 400;
  var PER_DAY = 3;
  var KINDS = [
    { id: 'key', name: 'Key', short: 'Key', secret: 'What things mean' },
    { id: 'scale', name: 'Scale', short: 'Scale', secret: 'How far it is' },
    { id: 'rose', name: 'Compass rose', short: 'Compass', secret: 'Which way to go' }
  ];
  var CARDS = [
    { id: 'list', k: 'key', name: 'A list of symbols', ask: 'A list of the symbols, lines and colours on a map, and what each one means.',
      says: 'Key! A map\u2019s key lists its symbols and colours and what they mean.' },
    { id: 'legend', k: 'key', name: 'Its other name', ask: 'Its other name is the legend, and it tells you what the little pictures on a map stand for.',
      says: 'Key! A map\u2019s key is also called its legend.' },
    { id: 'green', k: 'key', name: 'Green for woods', ask: 'It tells you that, on this map, green means woods and blue means water.',
      says: 'Key! The key tells you what each colour on a map means.' },
    { id: 'dot', k: 'key', name: 'A dot for a city', ask: 'It tells you that a small dot on the map stands for a whole city.',
      says: 'Key! The key tells you a small dot stands for a city.' },
    { id: 'ruler', k: 'scale', name: 'Like a ruler', ask: 'A bar that looks like a ruler, showing how far a distance on the map is in real life.',
      says: 'Scale! A bar scale looks like a ruler.' },
    { id: 'cmkm', k: 'scale', name: '1 cm for 1 km', ask: 'It says that 1 centimetre on the map stands for 1 kilometre on the ground.',
      says: 'Scale! The scale says how far a distance on the map is in real life.' },
    { id: 'fifty', k: 'scale', name: '1:50,000', ask: 'A number like 1:50,000, which means one inch on the map stands for 50,000 inches on Earth.',
      says: 'Scale! At 1:50,000, one inch on the map is 50,000 inches on Earth.' },
    { id: 'smaller', k: 'scale', name: 'How much smaller', ask: 'It tells you how much smaller than real life the map is drawn.',
      says: 'Scale! The scale tells you how the map\u2019s size compares to the real world.' },
    { id: 'nsew', k: 'rose', name: 'N, S, E and W', ask: 'A star with the letters N, S, E and W round it, for the four main directions.',
      says: 'Compass rose! It shows north, south, east and west on a map.' },
    { id: 'arrow', k: 'rose', name: 'Just one arrow', ask: 'Sometimes it is only one arrow, and that arrow usually points north.',
      says: 'Compass rose! When a map has only one arrow, it usually points north.' },
    { id: 'nottop', k: 'rose', name: 'Not always on top', ask: 'It shows you which way north is, because north is not always at the top of a map.',
      says: 'Compass rose! North is not always at the top, so it shows you where north is.' },
    { id: 'move', k: 'rose', name: 'Moving on the map', ask: 'It helps you say which way to move on the map: north, east, south or west.',
      says: 'Compass rose! It helps you describe which way to move on a map.' }
  ];
  var RUN = 3.6, HOLD = 2.4;
  var QS = [
    { id: 'cardinal', q: 'What are north, east, south and west called?',
      opts: ['The cardinal directions', 'The map colours', 'The four oceans'], right: 0,
      why: 'North, east, south and west are the four cardinal directions.' },
    { id: 'contour', q: 'What do the brown contour lines on a topographic map show?',
      opts: ['How high the ground is', 'Where roads go', 'Where it rains'], right: 0,
      why: 'Each contour line follows the ground at one height, so together they show how high it is.' },
    { id: 'close', q: 'What do contour lines close together mean?',
      opts: ['A steep slope', 'Flat ground', 'A river is near'], right: 0,
      why: 'Contour lines close together mean the ground rises steeply.' },
    { id: 'grid', q: 'What are evenly spaced lines across a map, making squares, called?',
      opts: ['A grid', 'A scale', 'A key'], right: 0,
      why: 'A grid makes squares across a map, with a letter or a number for each row and column.' },
    { id: 'large', q: 'On a large-scale map, how do things look?',
      opts: ['Big', 'Small', 'Upside down'], right: 0,
      why: 'Things look big on a large-scale map, and small on a small-scale map.' },
    { id: 'fifty', q: 'On a map at 1:50,000, one inch stands for how far on Earth?',
      opts: ['50,000 inches', '50 inches', '5 miles'], right: 0,
      why: 'One inch on the map is 50,000 inches on Earth, just over three-quarters of a mile.' },
    { id: 'blue', q: 'On a US Geological Survey topographic map, what colour are rivers?',
      opts: ['Blue', 'Brown', 'Purple'], right: 0,
      why: 'Rivers and lakes are blue, woods are green and contour lines are brown.' },
    { id: 'top', q: 'Is north always at the top of a map?',
      opts: ['No, not always', 'Yes, always', 'Only on old maps'], right: 0,
      why: 'North is not always at the top, which is why a map shows a compass rose or an arrow.' }
  ];
  GG.MAP_PART_FACTS = [
    'A map\u2019s key, also called its legend, is a list of the symbols, lines and colours on the map and what they mean.',
    'A map\u2019s scale tells how the size of the map compares to the real world. A bar scale looks like a ruler.',
    'A scale of 1:50,000 means one inch on the map stands for 50,000 inches on Earth, just over three-quarters of a mile.',
    'A compass rose is a symbol that shows directions on a map: N for north, S for south, E for east and W for west.',
    'North, east, south and west are the four cardinal directions.',
    'If a map shows only one arrow, it usually points north. North is not always at the top of a map.',
    'On a large-scale map things look big, and on a small-scale map they look small.',
    'On US Geological Survey topographic maps, contour lines are brown, woods are green, and rivers and lakes are blue.',
    'A contour line joins places at the same height. Contour lines close together mean a steep slope.',
    'A grid is evenly spaced lines across a map, making squares, with a letter or a number for each row and column.'
  ];

  /* ---------- the pictures on the left, painted once ---------- */
  var TAU = Math.PI * 2, GOLD = '#ffd84a', WHITE = '#ffffff', INK = '#2a2418';
  var PAPER = '#f2ead6', LAND = '#cfe0b0', WOOD = '#5e9a48', WATER = '#4a8ad0', ROAD = '#c0392b', CONTOUR = '#9a6a3a', DARK = '#3a4a3a';
  /* a sheet of map paper filling the picture */
  function paper(c) { rect(c, PAPER, 18, 54, 184, 248); nib(c, '#c8b890', 2); c.strokeRect(24, 60, 172, 236); }
  /* a little map: land, a wood, a river, a road and a town dot */
  function miniMap(c, x, y, w, h) {
    rect(c, LAND, x, y, w, h);
    c.fillStyle = WOOD; ell(c, x + w * 0.28, y + h * 0.32, w * 0.16, h * 0.14);
    nib(c, WATER, 4); c.beginPath(); c.moveTo(x + w * 0.62, y); c.bezierCurveTo(x + w * 0.5, y + h * 0.4, x + w * 0.8, y + h * 0.6, x + w * 0.66, y + h); c.stroke();
    nib(c, ROAD, 2.5); sline(c, x, y + h * 0.72, x + w, y + h * 0.62);
    c.fillStyle = INK; circ(c, x + w * 0.3, y + h * 0.7, 4);
  }
  /* the key box: symbols with what they mean */
  function keyBox(c, x, y, rows) {
    rect(c, WHITE, x, y, 132, 22 + rows.length * 26); nib(c, DARK, 2); c.strokeRect(x, y, 132, 22 + rows.length * 26);
    words(c, 'KEY', x + 66, y + 13, 15, INK);
    rows.forEach(function (r, i) {
      var ry = y + 34 + i * 26;
      if (r[0] === 'wood') { c.fillStyle = WOOD; ell(c, x + 18, ry, 10, 7); }
      else if (r[0] === 'water') { nib(c, WATER, 4); sline(c, x + 8, ry, x + 28, ry); }
      else if (r[0] === 'road') { nib(c, ROAD, 3); sline(c, x + 8, ry, x + 28, ry); }
      else { c.fillStyle = INK; circ(c, x + 18, ry, 4); }
      words(c, r[1], x + 84, ry, 15, INK);
    });
  }
  /* a bar scale: black and white blocks, with distances under them */
  function barScale(c, x, y, w, unit) {
    for (var i = 0; i < 4; i++) rect(c, i % 2 ? WHITE : INK, x + i * w / 4, y, w / 4, 10);
    nib(c, INK, 1.5); c.strokeRect(x, y, w, 10);
    words(c, '0', x, y + 24, 15, INK); words(c, '1', x + w / 2, y + 24, 15, INK); words(c, '2 ' + unit, x + w - 4, y + 24, 15, INK);
  }
  /* a compass rose: a four-pointed star with N, S, E and W */
  function rose(c, x, y, r, a, letters) {
    c.save(); c.translate(x, y); c.rotate(a || 0);
    for (var i = 0; i < 4; i++) {
      c.fillStyle = i ? '#5a6a5a' : '#c0392b';
      c.save(); c.rotate(i * Math.PI / 2); poly(c, [[0, -r], [r * 0.22, 0], [-r * 0.22, 0]]); c.restore();
    }
    c.fillStyle = WHITE; circ(c, 0, 0, r * 0.12);
    c.restore();
    if (letters !== false) {
      words(c, 'N', x, y - r - 12, 15, INK); words(c, 'S', x, y + r + 12, 15, INK);
      words(c, 'E', x + r + 12, y, 15, INK); words(c, 'W', x - r - 13, y, 15, INK);
    }
  }
  function paintThing(c, id) {
    c.lineCap = 'round'; c.lineJoin = 'round';
    var X = 110;
    if (id === 'list') {
      paper(c); keyBox(c, 44, 80, [['wood', 'woods'], ['water', 'river'], ['road', 'road'], ['dot', 'town']]);
      words(c, 'what each one means', X, 282, 15, INK);
    } else if (id === 'legend') {
      paper(c); miniMap(c, 34, 70, 152, 100); keyBox(c, 44, 182, [['wood', 'woods'], ['dot', 'town']]);
      words(c, 'also called the legend', X, 282, 15, INK);
    } else if (id === 'green') {
      paper(c); keyBox(c, 44, 96, [['wood', 'woods'], ['water', 'water']]);
      nib(c, GOLD, 3); c.strokeRect(48, 120, 124, 52);
      words(c, 'green and blue', X, 282, 15, INK);
    } else if (id === 'dot') {
      paper(c); miniMap(c, 34, 70, 152, 110);
      nib(c, GOLD, 3); c.beginPath(); c.arc(34 + 152 * 0.3, 70 + 110 * 0.7, 10, 0, TAU); c.stroke();
      keyBox(c, 44, 196, [['dot', 'a city']]);
      words(c, 'a whole city', X, 282, 15, INK);
    } else if (id === 'ruler') {
      paper(c); miniMap(c, 34, 70, 152, 110);
      barScale(c, 40, 200, 140, 'km');
      words(c, 'like a ruler', X, 282, 15, INK);
    } else if (id === 'cmkm') {
      paper(c);
      nib(c, INK, 2); sline(c, 50, 120, 170, 120); sline(c, 50, 112, 50, 128); sline(c, 170, 112, 170, 128);
      words(c, '1 cm', X, 100, 15, INK);
      c.fillStyle = WOOD; poly(c, [[30, 220], [190, 220], [190, 250], [30, 250]]);
      nib(c, INK, 2); sline(c, 40, 200, 180, 200); sline(c, 40, 192, 40, 208); sline(c, 180, 192, 180, 208);
      words(c, '1 km', X, 180, 15, INK);
      words(c, 'on the ground', X, 282, 15, INK);
    } else if (id === 'fifty') {
      paper(c); miniMap(c, 34, 70, 152, 110);
      rect(c, WHITE, 52, 196, 116, 34); nib(c, DARK, 2); c.strokeRect(52, 196, 116, 34);
      words(c, '1:50,000', X, 214, 16, INK);
      words(c, '1 inch for 50,000', X, 282, 15, INK);
    } else if (id === 'smaller') {
      paper(c);
      c.fillStyle = WOOD; ell(c, 70, 150, 40, 56);
      c.fillStyle = WOOD; ell(c, 156, 160, 12, 17);
      nib(c, GOLD, 3); arrow(c, 112, 154, 140, 158, GOLD, 3);
      words(c, 'drawn smaller', X, 282, 15, INK);
    } else if (id === 'nsew') {
      paper(c); rose(c, X, 160, 54);
      words(c, 'four directions', X, 282, 15, INK);
    } else if (id === 'arrow') {
      paper(c); miniMap(c, 34, 70, 152, 120);
      c.fillStyle = INK; poly(c, [[160, 212], [170, 240], [160, 234], [150, 240]]);
      words(c, 'N', 160, 252, 15, INK);
      words(c, 'one arrow', 84, 226, 15, INK);
      words(c, 'pointing north', X, 282, 15, INK);
    } else if (id === 'nottop') {
      paper(c); miniMap(c, 34, 70, 152, 120);
      rose(c, 154, 230, 16, Math.PI * 0.5, false);
      words(c, 'N', 186, 230, 15, INK);
      words(c, 'north this way', X, 282, 15, INK);
    } else {
      paper(c); rose(c, 76, 170, 30);
      nib(c, GOLD, 3); arrow(c, 128, 196, 128, 120, GOLD, 4); arrow(c, 128, 196, 186, 196, GOLD, 4);
      words(c, 'go north, then east', X, 282, 15, INK);
    }
  }

  /* ---------- the board on the right ---------- */
  var CX = 308, CY = 206, BG = '#2a3a2e';
  var IX = { key: 252, scale: 308, rose: 364 }, IY = 86;
  function sign(c, k, x, y) {
    c.fillStyle = '#e6eee2'; circ(c, x, y, 11);
    if (k === 'key') { nib(c, DARK, 1.6); c.strokeRect(x - 7, y - 7, 14, 14); c.fillStyle = WOOD; circ(c, x - 3, y - 3, 2.2); nib(c, WATER, 2); sline(c, x - 5, y + 3, x - 1, y + 3); nib(c, DARK, 1.2); sline(c, x + 1, y - 3, x + 5, y - 3); sline(c, x + 1, y + 3, x + 5, y + 3); }
    else if (k === 'scale') { for (var i = 0; i < 4; i++) rect(c, i % 2 ? '#e6eee2' : INK, x - 8 + i * 4, y - 2, 4, 5); nib(c, INK, 1); c.strokeRect(x - 8, y - 2, 16, 5); }
    else { c.fillStyle = '#c0392b'; poly(c, [[x, y - 9], [x + 2.5, y], [x - 2.5, y]]); c.fillStyle = '#5a6a5a'; poly(c, [[x, y + 9], [x + 2.5, y], [x - 2.5, y]]); poly(c, [[x + 9, y], [x, y + 2.5], [x, y - 2.5]]); poly(c, [[x - 9, y], [x, y + 2.5], [x, y - 2.5]]); }
  }
  /* the little map on the board, and where its three parts sit */
  var KEYAT = [226, 228, 54, 40], SCAT = [306, 258, 56], ROSEAT = [372, 162];
  function board(c, C, e, t) {
    GG.dr.signs(c, MPT, 'screen-mapparts', BG, 0.6, function (e2) {
      KINDS.forEach(function (K) { sign(e2, K.id, IX[K.id], IY); });
      e2.globalAlpha = 1;
      e2.save(); e2.beginPath(); e2.rect(222, 136, 172, 136); e2.clip();
      miniMap(e2, 222, 136, 172, 136);
      rect(e2, WHITE, KEYAT[0], KEYAT[1], KEYAT[2], KEYAT[3]); nib(e2, DARK, 1.5); e2.strokeRect(KEYAT[0], KEYAT[1], KEYAT[2], KEYAT[3]);
      e2.fillStyle = WOOD; ell(e2, KEYAT[0] + 12, KEYAT[1] + 12, 7, 5); nib(e2, WATER, 3); sline(e2, KEYAT[0] + 5, KEYAT[1] + 28, KEYAT[0] + 19, KEYAT[1] + 28);
      nib(e2, DARK, 1.5); sline(e2, KEYAT[0] + 26, KEYAT[1] + 12, KEYAT[0] + 48, KEYAT[1] + 12); sline(e2, KEYAT[0] + 26, KEYAT[1] + 28, KEYAT[0] + 48, KEYAT[1] + 28);
      for (var i = 0; i < 4; i++) rect(e2, i % 2 ? WHITE : INK, SCAT[0] + i * SCAT[2] / 4, SCAT[1], SCAT[2] / 4, 6);
      nib(e2, INK, 1); e2.strokeRect(SCAT[0], SCAT[1], SCAT[2], 6);
      rose(e2, ROSEAT[0], ROSEAT[1], 13, 0, false);
      e2.restore();
    });
    if (e <= 0) return;
    var k = C.k, g = ease(clamp((e - 0.1) / 0.4, 0, 1)), d = clamp((e - 0.55) / 0.3, 0, 1);
    c.globalAlpha = clamp(e * 3, 0, 1); nib(c, GOLD, 3); c.beginPath(); c.arc(IX[k], IY, 15, 0, TAU); c.stroke();
    /* the chosen part in gold, showing what it does */
    c.globalAlpha = g;
    c.save(); c.beginPath(); c.rect(222, 136, 172, 136); c.clip();
    var m = (t * 0.5) % 1;
    nib(c, GOLD, 3);
    if (k === 'key') {
      c.strokeRect(KEYAT[0] - 2, KEYAT[1] - 2, KEYAT[2] + 4, KEYAT[3] + 4);
      var on = m < 0.5;
      c.globalAlpha = g * (0.5 + 0.5 * Math.sin(t * 5));
      if (on) { c.beginPath(); c.ellipse(222 + 172 * 0.28, 136 + 136 * 0.32, 172 * 0.16 + 4, 136 * 0.14 + 4, 0, 0, TAU); c.stroke(); }
      else { nib(c, GOLD, 8); c.globalAlpha = g * 0.5; c.beginPath(); c.moveTo(222 + 172 * 0.62, 136); c.bezierCurveTo(222 + 172 * 0.5, 136 + 136 * 0.4, 222 + 172 * 0.8, 136 + 136 * 0.6, 222 + 172 * 0.66, 272); c.stroke(); }
    } else if (k === 'scale') {
      c.strokeRect(SCAT[0] - 2, SCAT[1] - 2, SCAT[2] + 4, 10);
      var bx = 232 + m * 100;
      nib(c, GOLD, 4); sline(c, bx, 200, bx + SCAT[2] / 2, 200 - 8); c.fillStyle = GOLD; circ(c, bx, 200, 3); circ(c, bx + SCAT[2] / 2, 192, 3);
    } else {
      c.beginPath(); c.arc(ROSEAT[0], ROSEAT[1], 18, 0, TAU); c.stroke();
      var a = Math.sin(t * 2.2) * Math.max(0, 1 - t / 3) * 1.2;
      c.save(); c.translate(ROSEAT[0], ROSEAT[1]); c.rotate(a); c.fillStyle = GOLD; poly(c, [[0, -16], [4, 0], [-4, 0]]); c.restore();
    }
    c.restore();
    c.globalAlpha = d;
    c.font = '800 15px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = GOLD;
    c.fillText(SAY[k], CX, 282);
    c.fillStyle = '#e6eee2'; c.fillText(kindOf(k).name.toLowerCase(), CX, 122);
    c.globalAlpha = 1;
  }
  var SAY = { key: 'what things mean', scale: 'how far it is', rose: 'which way to go' };

  /* the key at the side: the three signs */
  function icon(c, id, x, y) {
    rect(c, BG, x - 16, y - 16, 32, 32);
    sign(c, id, x, y);
  }
  var effect = GG.dr.keyFx('Which part', KINDS, icon);

  /* ------------------------------------------------------------------ */
  var MPT = GG.MapParts = GG.dr.kit('mapparts', CARDS, KINDS, QS, RUN, HOLD, PER_DAY), order = MPT.order, cardOf = MPT.cardOf, kindOf = MPT.kindOf;
  GG.pickTable(MPT, {
    key: 'mapparts', pre: 'mq', per: PER_DAY, order: order, qs: QS, facts: GG.MAP_PART_FACTS, next: 'nextCard',
    intro: 'Three parts of a map help you read it. The key says what each symbol and colour means, the scale says how far a distance on the map is in real life, and the compass rose shows north, south, east and west.',
    q: 'Is it the key, the scale or the compass rose?',
    run: 'Watch the map\u2026', more: 'And a question about maps:',
    at: 'the map board'
  });
  GG.tableBase(MPT, { label: ['MAPS', 'map board'], prompt: ['Tap to find out how to read a map', 'Tap to look at today\u2019s map cards'], spot: [200, -1180, -300, 11, true, 2], key: 'mapparts', pre: 'mq', hint: 'Near here there is a map board. Is each card about a map\u2019s key, its scale or its compass rose?', wait: WAIT, qs: QS, cw: CW, ch: CH,
    /* a little folded map on a board, on a stand. Painted once */
    sprite: [50, 54, function (c) {
      GG.dr.stand(c);
      c.fillStyle = '#cfe0b0'; c.fillRect(-18, -46, 36, 30);
      c.strokeStyle = '#4a8ad0'; c.lineWidth = 3; c.beginPath(); c.moveTo(4, -46); c.quadraticCurveTo(-4, -32, 6, -16); c.stroke();
      c.fillStyle = '#5e9a48'; c.beginPath(); c.ellipse(-9, -36, 6, 4, 0, 0, Math.PI * 2); c.fill();
      c.fillStyle = '#c0392b'; c.beginPath(); c.moveTo(12, -44); c.lineTo(14, -38); c.lineTo(10, -38); c.closePath(); c.fill();
    }], draw: ['mq-stage', GG.dr.scene(MPT, 'screen-mapparts', BG, '#e4ece0', '#f2f6f0', '#e4ece0', paintThing, board, label, SAY), effect, cardOf, order, kindOf, RUN, HOLD, 508, true] });
})(window.GG = window.GG || {});
