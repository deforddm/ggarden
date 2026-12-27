/* Guin's Garden - v1.270: Hot spring, geyser or mudpot?

   A hot water board: on the left of the card, a picture of something about
   one of Yellowstone's hot water features, like a deep blue pool, a tall
   fountain of water or a bubbling pot of coloured mud; on the right, a
   board with the ground drawn from the side and three little signs along
   the top. Each day three cards come up, one at a time, out of twelve,
   and she says which it is. Then that one is drawn in gold in the middle
   of the board: the water of a hot spring circling round, a geyser
   bursting up through the narrow place in its pipe, or a mudpot bubbling.
   Every fact was checked (December 2026), all from the National Park
   Service, Yellowstone, "Hydrothermal features": more than 10,000
   hydrothermal features, more than 500 of them geysers, more than
   anywhere else on Earth; hot springs are the most common, heated water
   rising through an open plumbing system, where convection currents keep
   the water circulating so it never gets hot enough to erupt; the
   intense blue of some springs comes from sunlight going deep into
   clear water, where blue light is scattered most; geysers are hot
   springs with constrictions in their plumbing, usually near the surface,
   which trap steam and pressure; Old Faithful erupts 106 to 184 feet (32
   to 56 m), on average near 130 feet (40 m); Steamboat Geyser is the
   largest geyser in the world, 300 to 400 feet; mudpots are hot springs
   acidic enough to dissolve the surrounding rock, and typically have
   little water; hydrogen sulfide gives them their smell of rotten eggs;
   minerals give them a wide range of colours (iron oxides the pinks,
   beiges and greys of Fountain Paint Pot), so they are sometimes called
   paint pots; fumaroles (steam vents) have so little water that it boils
   away before reaching the surface, and they are the hottest, as high as
   280 °F (138 °C); the surface boiling point of water there is 199 °F
   (93 °C); thermophiles, heat-loving microorganisms, live there in their
   trillions and form coloured mats.
   Sparkles: 1 for each day's three, 1 more when all three were right, and
   1 for each of eight questions answered (one a day, after the three).
   Saved: Save.data.hotwater = { days, right (days with all three right),
   best, day, got (that day's answers: card id -> kind id), gotDay, q,
   qDay, qId, hinted }. */
(function (GG) {
  'use strict';
  var label = GG.dr.pillFn('rgba(24,30,26,0.84)');
  var rect = GG.dr.rect, nib = GG.dr.nib, sline = GG.dr.sline;
  /* a filled shape from a list of [x, y] corners */
  var poly = function (c, P) { GG.dr.poly(c, [].concat.apply([], P)); };
  var clamp = GG.dr.clamp, ease = GG.dr.ease, circ = GG.dr.circ, ell = GG.dr.ell;
  var words = GG.dr.words, arrow = GG.dr.arrowP;
  var WAIT = 5955;
  var CW = 600, CH = 400;
  var PER_DAY = 3;
  var KINDS = [
    { id: 'spring', name: 'Hot spring', short: 'Hot spring', secret: 'Calm hot water' },
    { id: 'geyser', name: 'Geyser', short: 'Geyser', secret: 'Bursts up high' },
    { id: 'mud', name: 'Mudpot', short: 'Mudpot', secret: 'Bubbling acid mud' }
  ];
  var CARDS = [
    { id: 'common', k: 'spring', name: 'Most in Yellowstone', ask: 'The most common kind of hot water feature in Yellowstone.',
      says: 'Hot spring! Hot springs are the most common hot water features in Yellowstone.' },
    { id: 'blue', k: 'spring', name: 'Deep blue water', ask: 'A pool of deep, clear water that looks bright blue, as sunlight reaches far down and blue light scatters most.',
      says: 'Hot spring! Some hot springs look bright blue, as sunlight reaches deep into the clear water.' },
    { id: 'circle', k: 'spring', name: 'Water that circles', ask: 'Its water keeps circling, rising and sinking, so it never gets hot enough to erupt.',
      says: 'Hot spring! In a hot spring the water keeps circling, so it never gets hot enough to erupt.' },
    { id: 'open', k: 'spring', name: 'Wide-open pipes', ask: 'Heated water rises to the top through open cracks and pipes in the rock, with nothing to hold it back.',
      says: 'Hot spring! A hot spring\u2019s water rises through open pipes in the rock.' },
    { id: 'narrow', k: 'geyser', name: 'A narrow squeeze', ask: 'Hot water with a narrow place in its pipes, near the top, that traps steam until it all bursts out.',
      says: 'Geyser! A narrow place in a geyser\u2019s pipes traps steam until the water bursts out.' },
    { id: 'most', k: 'geyser', name: 'Over 500', ask: 'Yellowstone has more than 500 of these, more than anywhere else on Earth.',
      says: 'Geyser! Yellowstone has more geysers than anywhere else on Earth.' },
    { id: 'faithful', k: 'geyser', name: 'Old Faithful', ask: 'Old Faithful sends its water up about 130 feet into the air, on average.',
      says: 'Geyser! Old Faithful erupts about 130 feet (40 metres) high, on average.' },
    { id: 'steamboat', k: 'geyser', name: 'Steamboat', ask: 'Steamboat, the biggest of its kind in the world, can throw water 300 to 400 feet into the air.',
      says: 'Geyser! Steamboat Geyser, the biggest in the world, can erupt 300 to 400 feet high.' },
    { id: 'acid', k: 'mud', name: 'Rock that melts away', ask: 'Hot water so acid that it slowly dissolves the rock around it.',
      says: 'Mudpot! A mudpot is so acid that it dissolves the rock around it.' },
    { id: 'little', k: 'mud', name: 'Hardly any water', ask: 'It has only a little water, so the rock it breaks down turns into thick, bubbling goo.',
      says: 'Mudpot! Mudpots have only a little water, so they are thick instead of clear.' },
    { id: 'eggs', k: 'mud', name: 'Rotten eggs', ask: 'A gas called hydrogen sulfide makes it smell like rotten eggs.',
      says: 'Mudpot! Hydrogen sulfide gas gives mudpots their smell of rotten eggs.' },
    { id: 'paint', k: 'mud', name: 'Paint pots', ask: 'Minerals colour it pink, beige and grey, so some are called paint pots.',
      says: 'Mudpot! Minerals colour mudpots, so they are sometimes called paint pots.' }
  ];
  var RUN = 3.6, HOLD = 2.4;
  var QS = [
    { id: 'fumarole', q: 'What is a fumarole, or steam vent?',
      opts: ['A hot spring with so little water it all turns to steam', 'A pond of cold, still water', 'A deep hole full of sand'], right: 0,
      why: 'A fumarole has so little water that it boils away before it reaches the top, so only steam and gases come out.' },
    { id: 'hottest', q: 'Which hot water features are the hottest in Yellowstone, up to 138 \u00b0C?',
      opts: ['Steam vents', 'Hot springs', 'Mudpots'], right: 0,
      why: 'Steam vents are the hottest, as hot as 138 \u00b0C (280 \u00b0F).' },
    { id: 'faithful', q: 'About how high does Old Faithful erupt, on average?',
      opts: ['About 130 feet (40 m)', 'About as high as a pencil is long', 'About 1 mile'], right: 0,
      why: 'Old Faithful erupts 106 to 184 feet high, about 130 feet (40 metres) on average.' },
    { id: 'count', q: 'About how many geysers does Yellowstone have?',
      opts: ['More than 500', 'Exactly 3', 'About 20 in the whole park'], right: 0,
      why: 'Yellowstone has more than 500 geysers, more than anywhere else on Earth.' },
    { id: 'blue', q: 'Why do some hot springs look so blue?',
      opts: ['Sunlight goes deep, and blue light scatters most', 'They are full of blue paint', 'Blue fish live in them'], right: 0,
      why: 'Sunlight goes deep into the clear water, and blue light is scattered the most.' },
    { id: 'mats', q: 'What makes the bright coloured mats around many hot water features?',
      opts: ['Trillions of tiny heat-loving living things', 'Coloured sand blown in by the wind from far away', 'Spilled paint'], right: 0,
      why: 'Tiny heat-loving living things called thermophiles live there in their trillions and form coloured mats.' },
    { id: 'eggs', q: 'Which gas gives mudpots their smell of rotten eggs?',
      opts: ['Hydrogen sulfide', 'The oxygen we breathe in', 'Helium'], right: 0,
      why: 'Hydrogen sulfide gas gives mudpots their smell of rotten eggs.' },
    { id: 'boil', q: 'At Yellowstone, about how hot is water when it boils at the surface?',
      opts: ['93 \u00b0C (199 \u00b0F)', '0 \u00b0C (32 \u00b0F)', '500 \u00b0C (932 \u00b0F)'], right: 0,
      why: 'At the surface water boils there at about 93 \u00b0C (199 \u00b0F). Deep underground, the water can get hotter than that.' }
  ];
  GG.HOT_WATER_FACTS = [
    'Yellowstone has more than 10,000 hot water features. Hot springs are the most common.',
    'In a hot spring the water rises through open pipes in the rock and keeps circling, so it never gets hot enough to erupt.',
    'Some hot springs look bright blue: sunlight reaches deep into the clear water, and blue light is scattered the most.',
    'A geyser is a hot spring with a narrow place in its pipes, usually near the top. Steam and pressure build up until the water bursts out.',
    'There are more geysers in Yellowstone than anywhere else on Earth: more than 500.',
    'Old Faithful erupts 106 to 184 feet (32 to 56 metres) high, about 130 feet on average. Steamboat Geyser, the biggest in the world, can reach 300 to 400 feet.',
    'A mudpot is a hot spring so acid that it dissolves the rock around it. It has only a little water.',
    'Hydrogen sulfide gas gives mudpots their smell of rotten eggs. Minerals colour them pink, beige and grey, so some are called paint pots.',
    'A fumarole, or steam vent, has so little water that it boils away before it reaches the top. Steam vents are the hottest of all, up to 138 \u00b0C (280 \u00b0F).',
    'Trillions of tiny heat-loving living things, called thermophiles, live in Yellowstone\u2019s hot water and make bright coloured mats.'
  ];

  /* ---------- the pictures on the left, painted once ---------- */
  var TAU = Math.PI * 2, GOLD = '#ffd84a', WHITE = '#ffffff';
  var SKY = '#a8d4ee', GROUND = '#b8a888', ROCK = '#7a6a52', ROCK2 = '#5a4c3a', POOL = '#2a8ad0', POOL2 = '#64c8f0', MUD = '#a88a74', MUD2 = '#8a6e5c', STEAM = 'rgba(255,255,255,0.75)';
  function scene(c, sky) { rect(c, sky || SKY, 18, 54, 184, 248); rect(c, GROUND, 18, 200, 184, 102); }
  function puffs(c, x, y, n) { c.fillStyle = STEAM; for (var i = 0; i < n; i++) circ(c, x + (i % 2 ? 9 : -7) + i * 2, y - i * 15, 9 + i * 2); }
  function pool(c, x, y, rx, ry, a, b) { c.fillStyle = '#d8c89a'; ell(c, x, y, rx + 8, ry + 5); c.fillStyle = a; ell(c, x, y, rx, ry); if (b) { c.fillStyle = b; ell(c, x, y, rx * 0.55, ry * 0.55); } }
  function jet(c, x, y0, h, col) {
    c.fillStyle = col || WHITE; poly(c, [[x - 6, y0], [x - 14, y0 - h * 0.6], [x - 4, y0 - h], [x + 4, y0 - h], [x + 14, y0 - h * 0.6], [x + 6, y0]]);
    c.fillStyle = STEAM; circ(c, x - 12, y0 - h - 4, 12); circ(c, x + 10, y0 - h - 8, 14); circ(c, x, y0 - h - 18, 12);
  }
  function bubbles(c, x, y, col) { nib(c, col, 2.5); [[-20, 2, 7], [6, -4, 9], [24, 4, 5], [-4, 8, 4]].forEach(function (b) { c.beginPath(); c.arc(x + b[0], y + b[1], b[2], Math.PI, TAU); c.stroke(); }); }
  function paintThing(c, id) {
    c.lineCap = 'round'; c.lineJoin = 'round';
    var X = 110;
    if (id === 'common') {
      scene(c);
      pool(c, 60, 230, 26, 9, POOL, POOL2); pool(c, 150, 214, 30, 10, POOL, POOL2); pool(c, 120, 256, 22, 8, POOL, POOL2);
      puffs(c, 60, 214, 2); puffs(c, 152, 198, 3);
      words(c, 'found all over', X, 282, 15, '#3a2a10');
    } else if (id === 'blue') {
      scene(c);
      pool(c, X, 228, 70, 24, '#1a6ab8', '#3aa8e8');
      c.fillStyle = '#0c3a7a'; ell(c, X, 228, 18, 7);
      nib(c, 'rgba(255,250,200,0.8)', 3); sline(c, 160, 70, 124, 222); sline(c, 176, 76, 140, 222);
      c.fillStyle = '#ffd040'; circ(c, 178, 74, 12);
      words(c, 'deep and clear', X, 282, 15, '#3a2a10');
    } else if (id === 'circle') {
      rect(c, ROCK, 18, 54, 184, 248);
      c.fillStyle = POOL; poly(c, [[40, 70], [180, 70], [150, 260], [70, 260]]);
      arrow(c, 80, 230, 80, 100, WHITE, 3); arrow(c, 140, 100, 140, 230, WHITE, 3);
      nib(c, WHITE, 3); c.beginPath(); c.arc(110, 100, 30, Math.PI, TAU); c.stroke();
      c.beginPath(); c.arc(110, 230, 30, 0, Math.PI); c.stroke();
      words(c, 'up and down', X, 282, 15, WHITE);
    } else if (id === 'open') {
      rect(c, SKY, 18, 54, 184, 60); rect(c, ROCK, 18, 114, 184, 188);
      c.fillStyle = POOL; ell(c, X, 116, 40, 8); poly(c, [[94, 116], [126, 116], [130, 300], [90, 300]]);
      c.fillStyle = '#e8603a'; rect(c, '#e8603a', 18, 288, 184, 14);
      arrow(c, X, 258, X, 140, WHITE, 3);
      words(c, 'nothing in the way', X, 282, 15, WHITE);
    } else if (id === 'narrow') {
      rect(c, SKY, 18, 54, 184, 60); rect(c, ROCK, 18, 114, 184, 188);
      c.fillStyle = POOL; poly(c, [[106, 114], [114, 114], [116, 150], [140, 190], [136, 300], [84, 300], [80, 190], [104, 150]]);
      nib(c, GOLD, 3); c.beginPath(); c.arc(110, 150, 14, 0.2, Math.PI - 0.2); c.stroke();
      c.fillStyle = STEAM; circ(c, 100, 214, 6); circ(c, 118, 236, 8); circ(c, 106, 262, 5);
      words(c, 'a tight spot', X, 282, 15, WHITE);
    } else if (id === 'most') {
      scene(c);
      [[44, 196, 70], [86, 202, 110], [130, 198, 56], [170, 204, 90]].forEach(function (j) { jet(c, j[0], j[1], j[2]); });
      c.fillStyle = '#d8c89a'; [44, 86, 130, 170].forEach(function (x, i) { ell(c, x, 198 + (i % 2) * 5, 14, 4); });
      words(c, 'more than 500', X, 282, 15, '#3a2a10');
    } else if (id === 'faithful') {
      scene(c);
      c.fillStyle = '#d8c89a'; ell(c, X, 206, 34, 8);
      jet(c, X, 204, 120);
      nib(c, '#3a2a10', 2); sline(c, 190, 204, 190, 84); sline(c, 184, 84, 196, 84); sline(c, 184, 204, 196, 204);
      words(c, '130 feet', 156, 150, 15, '#1c3a5a');
      words(c, 'on average', X, 282, 15, '#3a2a10');
    } else if (id === 'steamboat') {
      scene(c, '#8ab4d8');
      c.fillStyle = '#d8c89a'; ell(c, 96, 206, 30, 7);
      jet(c, 96, 204, 140);
      c.fillStyle = '#3a6a3a'; poly(c, [[170, 202], [160, 202], [165, 176]]); poly(c, [[186, 202], [178, 202], [182, 182]]);
      words(c, 'up to 400 feet', X, 282, 15, '#3a2a10');
    } else if (id === 'acid') {
      rect(c, ROCK, 18, 54, 184, 248);
      c.fillStyle = '#c8c0a0'; poly(c, [[40, 120], [100, 96], [170, 110], [180, 180], [40, 190]]);
      c.fillStyle = MUD; poly(c, [[40, 190], [180, 180], [190, 250], [30, 256]]);
      c.fillStyle = 'rgba(200,190,150,0.8)'; circ(c, 70, 186, 8); circ(c, 120, 182, 10); circ(c, 158, 184, 6);
      words(c, 'rock breaks down', X, 282, 15, WHITE);
    } else if (id === 'little') {
      scene(c);
      c.fillStyle = MUD2; ell(c, X, 236, 64, 22); c.fillStyle = MUD; ell(c, X, 234, 56, 17);
      bubbles(c, X, 232, '#d8c8b8');
      words(c, 'thick and gloopy', X, 282, 15, '#3a2a10');
    } else if (id === 'eggs') {
      scene(c);
      c.fillStyle = MUD2; ell(c, X, 236, 60, 20); c.fillStyle = MUD; ell(c, X, 234, 52, 15);
      nib(c, 'rgba(200,220,120,0.85)', 4);
      [70, 110, 150].forEach(function (x) { c.beginPath(); c.moveTo(x, 216); c.quadraticCurveTo(x - 14, 190, x, 166); c.quadraticCurveTo(x + 14, 142, x, 118); c.stroke(); });
      c.fillStyle = '#f4ecd8'; ell(c, 166, 92, 11, 14); ell(c, 186, 100, 9, 12);
      words(c, 'pooh!', X, 282, 16, '#3a2a10');
    } else {
      scene(c);
      c.fillStyle = '#e8a0a0'; ell(c, 64, 230, 34, 13); c.fillStyle = '#d8c4a4'; ell(c, 150, 224, 36, 13); c.fillStyle = '#b0aaa4'; ell(c, 110, 260, 30, 10);
      bubbles(c, 64, 228, '#f4d0d0'); bubbles(c, 150, 222, '#f0e4d0');
      words(c, 'pink, beige and grey', X, 282, 15, '#3a2a10');
    }
  }

  /* ---------- the board on the right ---------- */
  var CX = 308, CY = 206, BG = '#283a2e';
  var IX = { spring: 252, geyser: 308, mud: 364 }, IY = 86;
  function sign(c, k, x, y) {
    c.fillStyle = '#d8e4d8'; circ(c, x, y, 11);
    if (k === 'spring') { c.fillStyle = POOL; ell(c, x, y + 3, 8, 4); c.fillStyle = 'rgba(80,110,90,0.9)'; circ(c, x - 2, y - 5, 2.5); circ(c, x + 2, y - 8, 2); }
    else if (k === 'geyser') { c.fillStyle = POOL; poly(c, [[x - 2, y + 6], [x - 5, y - 2], [x - 1, y - 9], [x + 1, y - 9], [x + 5, y - 2], [x + 2, y + 6]]); c.fillStyle = '#8a7a5a'; ell(c, x, y + 7, 7, 2.5); }
    else { c.fillStyle = MUD2; ell(c, x, y + 3, 8, 4.5); nib(c, MUD2, 1.6); c.beginPath(); c.arc(x - 2, y - 2, 3, Math.PI, TAU); c.stroke(); c.beginPath(); c.arc(x + 4, y - 4, 2, Math.PI, TAU); c.stroke(); }
  }
  function board(c, C, e, t) {
    GG.dr.signs(c, HWT, 'screen-hotwater', BG, 0.6, function (e2) {
      KINDS.forEach(function (K) { sign(e2, K.id, IX[K.id], IY); });
      e2.globalAlpha = 1;
      e2.save(); e2.beginPath(); e2.rect(222, 136, 172, 136); e2.clip();
      e2.fillStyle = '#9ac4e0'; e2.fillRect(222, 136, 172, 64);
      e2.fillStyle = ROCK; e2.fillRect(222, 200, 172, 72);
      e2.fillStyle = '#c84a2a'; e2.fillRect(222, 262, 172, 10);
      e2.fillStyle = '#6a5a44'; poly(e2, [[222, 200], [394, 200], [394, 206], [222, 206]]);
      e2.restore();
    });
    if (e <= 0) return;
    var k = C.k, g = ease(clamp((e - 0.1) / 0.4, 0, 1)), d = clamp((e - 0.55) / 0.3, 0, 1);
    c.globalAlpha = clamp(e * 3, 0, 1); nib(c, GOLD, 3); c.beginPath(); c.arc(IX[k], IY, 15, 0, TAU); c.stroke();
    /* the chosen one, in gold, in the middle of the board */
    c.globalAlpha = g;
    c.save(); c.beginPath(); c.rect(222, 136, 172, 136); c.clip();
    var s = Math.sin(t * 3);
    if (k === 'spring') {
      c.fillStyle = 'rgba(255,216,74,0.55)'; poly(c, [[CX - 30, 200], [CX + 30, 200], [CX + 18, 262], [CX - 18, 262]]);
      c.fillStyle = GOLD; ell(c, CX, 200, 34, 6);
      var a = t * 1.6; nib(c, '#fff4c0', 2.5);
      c.beginPath(); c.ellipse(CX, 230, 14, 24, 0, a, a + 4.2); c.stroke();
    } else if (k === 'geyser') {
      c.fillStyle = 'rgba(255,216,74,0.55)'; poly(c, [[CX - 4, 200], [CX + 4, 200], [CX + 4, 214], [CX + 16, 236], [CX + 14, 262], [CX - 14, 262], [CX - 16, 236], [CX - 4, 214]]);
      var h = 40 + 14 * Math.abs(s);
      jet(c, CX, 200, h, GOLD);
    } else {
      c.fillStyle = 'rgba(255,216,74,0.55)'; ell(c, CX, 220, 26, 14);
      c.fillStyle = GOLD; ell(c, CX, 201, 34, 7);
      nib(c, '#fff4c0', 2.5);
      for (var i = 0; i < 3; i++) { var p = (t * 0.9 + i / 3) % 1, bx = CX - 18 + i * 18, r = 3 + p * 6; c.globalAlpha = g * (1 - p); c.beginPath(); c.arc(bx, 199, r, Math.PI, TAU); c.stroke(); }
      c.globalAlpha = g;
    }
    c.restore();
    c.globalAlpha = d;
    c.font = '800 15px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = GOLD;
    c.fillText(SAY[k], CX, 282);
    c.fillStyle = '#e4e2f4'; c.fillText(kindOf(k).name.toLowerCase(), CX, 122);
    c.globalAlpha = 1;
  }
  var SAY = { spring: 'calm hot water', geyser: 'bursting up high', mud: 'bubbling acid mud' };

  /* the key at the side: the three signs */
  function icon(c, id, x, y) {
    rect(c, BG, x - 16, y - 16, 32, 32);
    sign(c, id, x, y);
  }
  var effect = GG.dr.keyFx('Which one', KINDS, icon);

  /* ------------------------------------------------------------------ */
  var HWT = GG.HotWater = GG.dr.kit('hotwater', CARDS, KINDS, QS, RUN, HOLD, PER_DAY), order = HWT.order, cardOf = HWT.cardOf, kindOf = HWT.kindOf;
  GG.pickTable(HWT, {
    key: 'hotwater', pre: 'hy', per: PER_DAY, order: order, qs: QS, facts: GG.HOT_WATER_FACTS, next: 'nextCard',
    intro: 'Deep under Yellowstone, hot rock heats water, and it comes up in different ways. A hot spring is a calm pool, a geyser bursts up high, and a mudpot bubbles with acid mud.',
    q: 'Is it a hot spring, a geyser or a mudpot?',
    run: 'Watch the hot water\u2026', more: 'And a question about hot water:',
    at: 'the hot water board'
  });
  GG.tableBase(HWT, { label: ['HOT WATER', 'hot water board'], prompt: ['Tap to find out about hot springs, geysers and mudpots', 'Tap to look at today\u2019s hot water cards'], spot: [197, 300, -1180, 11, true, 2], key: 'hotwater', pre: 'hy', hint: 'Near here there is a hot water board. Is each card about a hot spring, a geyser or a mudpot?', wait: WAIT, qs: QS, cw: CW, ch: CH,
    /* a little geyser and a pool on a board, on a stand. Painted once */
    sprite: [50, 54, function (c) {
      GG.dr.stand(c);
      c.fillStyle = '#9ac4e0'; c.fillRect(-18, -46, 36, 30);
      c.fillStyle = '#7a6a52'; c.fillRect(-18, -24, 36, 8);
      c.fillStyle = '#ffffff'; c.beginPath(); c.moveTo(-6, -24); c.lineTo(-9, -36); c.lineTo(-5, -43); c.lineTo(-3, -43); c.lineTo(1, -36); c.lineTo(-2, -24); c.closePath(); c.fill();
      c.fillStyle = '#2a8ad0'; c.beginPath(); c.ellipse(9, -23, 6, 2, 0, 0, Math.PI * 2); c.fill();
    }], draw: ['hy-stage', GG.dr.scene(HWT, 'screen-hotwater', BG, '#e2e6ea', '#f2f4f6', '#e2e6ea', paintThing, board, label, SAY), effect, cardOf, order, kindOf, RUN, HOLD, 508, true] });
})(window.GG = window.GG || {});
