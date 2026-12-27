/* Guin's Garden - v1.276: Rock, water, air or life?

   An Earth spheres board: on the left of the card, a picture of one part of
   the Earth, like a towering mountain, an iceberg, the gases round the
   planet, or a whale; on the right, a dark board with four little signs
   along the top. Each day three cards come up, one at a time, out of
   twelve, and she says which of Earth's four systems, or spheres, it
   belongs to: the geosphere (rock), the hydrosphere (water), the
   atmosphere (air) or the biosphere (life). Then the little Earth on the
   board shows it: its rock, its water, the air round it, or its living
   things light up gold.
   Every fact was checked (December 2026):
   - National Geographic Education, "Earth's systems": the geosphere is the
     interior and surface of Earth, made up of rocks, from the partially
     melted rock under the crust to ancient, towering mountains to grains
     of sand on a beach; all of the liquid water on Earth, fresh and salt,
     makes up the hydrosphere, and water vapour in the air is part of it
     too; 96.5 percent of the water on Earth is saline; ice, being frozen
     water, is part of the hydrosphere, but it is given its own name, the
     cryosphere; the atmosphere is an envelope of gas that keeps the planet
     warm and provides oxygen for breathing and carbon dioxide for
     photosynthesis, mostly nitrogen and oxygen, with water vapour, ozone,
     carbon dioxide and argon; ozone is a form of oxygen that absorbs
     ultraviolet radiation; the biosphere is the part of the planet that
     can support living things, with fungi, plants and animals living
     together as a community, like the Great Bear Rainforest in British
     Columbia, Canada; rain and snow drive erosion and weathering, which
     turn rock into sediments; living things need water, air and light.
   - US Geological Survey, "How much water is there on Earth?": about 71
     percent of Earth's surface is covered by water; the oceans hold about
     96.5 percent of all Earth's water; over 68 percent of fresh water is in
     ice and glaciers, and another 30 percent is in the ground.
   - UCAR Center for Science Education, "What's in the air?": air is about
     78 percent nitrogen and about 21 percent oxygen.
   Sparkles: 1 for each day's three, 1 more when all three were right, and
   1 for each of eight questions answered (one a day, after the three).
   Saved: Save.data.earthspheres = { days, right (days with all three
   right), best, day, got (that day's answers: card id -> kind id), gotDay,
   q, qDay, qId, hinted }. */
(function (GG) {
  'use strict';
  var label = GG.dr.pillFn('rgba(20,34,44,0.84)');
  var rect = GG.dr.rect, nib = GG.dr.nib, sline = GG.dr.sline;
  /* a filled shape from a list of [x, y] corners */
  var poly = function (c, P) { GG.dr.poly(c, [].concat.apply([], P)); };
  var clamp = GG.dr.clamp, ease = GG.dr.ease, circ = GG.dr.circ, ell = GG.dr.ell;
  var words = GG.dr.words;
  var WAIT = 6135;
  var CW = 600, CH = 400;
  var PER_DAY = 3;
  var KINDS = [
    { id: 'geo', name: 'Geosphere', short: 'Geosphere', secret: 'Rock and land' },
    { id: 'hydro', name: 'Hydrosphere', short: 'Hydrosphere', secret: 'All the water' },
    { id: 'atmo', name: 'Atmosphere', short: 'Atmosphere', secret: 'The gases round us' },
    { id: 'bio', name: 'Biosphere', short: 'Biosphere', secret: 'Every living thing' }
  ];
  var CARDS = [
    { id: 'peaks', k: 'geo', name: 'Towering mountains', ask: 'Ancient, towering mountains, with snow on their tops.',
      says: 'Geosphere! Mountains are made of rock, part of the geosphere.' },
    { id: 'sand', k: 'geo', name: 'Grains on a beach', ask: 'The grains of sand on a beach, worn down from bigger rocks.',
      says: 'Geosphere! Sand is rock in tiny grains, part of the geosphere.' },
    { id: 'melt', k: 'geo', name: 'Deep and hot', ask: 'The partly melted rock deep under Earth\u2019s crust.',
      says: 'Geosphere! The geosphere goes from Earth\u2019s surface deep into its hot inside.' },
    { id: 'ocean', k: 'hydro', name: 'Salty seas', ask: 'The oceans, which hold about 96.5 percent of all the water on Earth.',
      says: 'Hydrosphere! The oceans are the biggest part of the hydrosphere.' },
    { id: 'ground', k: 'hydro', name: 'Deep in the ground', ask: 'Water deep in the ground, about 30 percent of all the fresh water.',
      says: 'Hydrosphere! Water in the ground is part of the hydrosphere too.' },
    { id: 'berg', k: 'hydro', name: 'An iceberg', ask: 'An iceberg, frozen and floating in the sea. Ice also has a name of its own: the cryosphere.',
      says: 'Hydrosphere! Ice is frozen water, so it is part of the hydrosphere.' },
    { id: 'breathe', k: 'atmo', name: 'What we breathe', ask: 'Oxygen to breathe, about 21 percent of the gases round Earth.',
      says: 'Atmosphere! The atmosphere gives us oxygen to breathe.' },
    { id: 'nitro', k: 'atmo', name: 'Mostly nitrogen', ask: 'Nitrogen, about 78 percent of the envelope of gases round the planet.',
      says: 'Atmosphere! The atmosphere is mostly nitrogen and oxygen.' },
    { id: 'shield', k: 'atmo', name: 'A shield of ozone', ask: 'Ozone, a kind of oxygen high above us, soaking up the Sun\u2019s ultraviolet light.',
      says: 'Atmosphere! The ozone in the atmosphere soaks up ultraviolet light.' },
    { id: 'forest', k: 'bio', name: 'A great rainforest', ask: 'The Great Bear Rainforest in Canada: trees, fungi and animals together.',
      says: 'Biosphere! Plants, fungi and animals are all part of the biosphere.' },
    { id: 'mush', k: 'bio', name: 'On a log', ask: 'A mushroom growing on an old log. It is one of the fungi.',
      says: 'Biosphere! Fungi are alive, so they are part of the biosphere.' },
    { id: 'whale', k: 'bio', name: 'Far out at sea', ask: 'A blue whale swimming in the ocean, far from any land.',
      says: 'Biosphere! A whale lives in the sea, but it is alive, so it is part of the biosphere.' }
  ];
  var RUN = 3.6, HOLD = 2.4;
  var QS = [
    { id: 'cover', q: 'About how much of Earth\u2019s surface is covered by water?',
      opts: ['About 71 percent', 'About 10 percent', 'All of it'], right: 0,
      why: 'About 71 percent of Earth\u2019s surface is covered by water.' },
    { id: 'most', q: 'Which gas makes up most of the air?',
      opts: ['Nitrogen', 'Oxygen', 'Carbon dioxide'], right: 0,
      why: 'Air is about 78 percent nitrogen and 21 percent oxygen.' },
    { id: 'cryo', q: 'Ice is part of the hydrosphere, but it has its own name too. What is it?',
      opts: ['The cryosphere', 'The stratosphere', 'The lithosphere'], right: 0,
      why: 'Ice, being frozen water, is part of the hydrosphere, and it is also called the cryosphere.' },
    { id: 'salty', q: 'Is most of Earth\u2019s water salty or fresh?',
      opts: ['Salty', 'Fresh', 'Half and half'], right: 0,
      why: 'About 96.5 percent of the water on Earth is salty, most of it in the oceans.' },
    { id: 'fresh', q: 'Where is most of Earth\u2019s fresh water?',
      opts: ['In ice and glaciers', 'In rivers and lakes', 'In the clouds'], right: 0,
      why: 'Over 68 percent of fresh water is locked up in ice and glaciers, and another 30 percent is in the ground.' },
    { id: 'ozone', q: 'What does the ozone in the atmosphere soak up?',
      opts: ['Ultraviolet light', 'Rain', 'Sound'], right: 0,
      why: 'Ozone, a kind of oxygen, soaks up ultraviolet light from the Sun.' },
    { id: 'rain', q: 'Rain wears rock down into sand. Which two spheres are working together?',
      opts: ['Water and rock', 'Air and life', 'Life and rock'], right: 0,
      why: 'Rain and snow from the hydrosphere wear down the rock of the geosphere into sand.' },
    { id: 'plants', q: 'Which gas do plants take from the atmosphere to grow?',
      opts: ['Carbon dioxide', 'Argon', 'Helium'], right: 0,
      why: 'The atmosphere gives plants carbon dioxide for photosynthesis, and gives us oxygen to breathe.' }
  ];
  GG.EARTH_SPHERE_FACTS = [
    'Earth has four big systems, or spheres: the geosphere, the hydrosphere, the atmosphere and the biosphere.',
    'The geosphere is the rock of Earth\u2019s inside and surface, from partly melted rock under the crust to mountains and grains of sand.',
    'The hydrosphere is all of Earth\u2019s water, fresh and salty. About 71 percent of Earth\u2019s surface is covered by water.',
    'The oceans hold about 96.5 percent of all Earth\u2019s water. Over 68 percent of the fresh water is in ice and glaciers, and about 30 percent is in the ground.',
    'Ice is part of the hydrosphere, but it has a name of its own too: the cryosphere.',
    'The atmosphere is the envelope of gases round Earth. Air is about 78 percent nitrogen and about 21 percent oxygen.',
    'The atmosphere keeps Earth warm, gives us oxygen to breathe and gives plants carbon dioxide. Its ozone soaks up ultraviolet light.',
    'The biosphere is every part of Earth where living things can live, with fungi, plants and animals living together.',
    'The spheres work together: rain and snow wear rock down into sand, and living things need water, air and light.'
  ];

  /* ---------- the pictures on the left, painted once ---------- */
  var TAU = Math.PI * 2, GOLD = '#ffd84a', WHITE = '#ffffff', INK = '#1e2a30';
  var SKY = '#bcd8ec', SEA = '#3a7ab8', DEEP = '#2a5a8a', ROCK = '#8a7a66', GRASS = '#5a8a46';
  function tree(c, x, y, s) { rect(c, '#6a4a2a', x - 2 * s, y - 10 * s, 4 * s, 10 * s); c.fillStyle = '#2f6a3a'; poly(c, [[x, y - 34 * s], [x - 12 * s, y - 8 * s], [x + 12 * s, y - 8 * s]]); }
  function paintThing(c, id) {
    c.lineCap = 'round'; c.lineJoin = 'round';
    var X = 110, i;
    c.save(); c.beginPath(); c.rect(18, 54, 184, 248); c.clip();
    if (id === 'peaks') {
      rect(c, SKY, 18, 54, 184, 248); rect(c, GRASS, 18, 262, 184, 40);
      c.fillStyle = '#7a6e62'; poly(c, [[18, 266], [70, 120], [104, 190], [140, 96], [202, 266]]);
      c.fillStyle = WHITE; poly(c, [[70, 120], [58, 154], [74, 148], [84, 160]]); poly(c, [[140, 96], [124, 136], [140, 128], [156, 140]]);
    } else if (id === 'sand') {
      rect(c, SKY, 18, 54, 184, 120); rect(c, SEA, 18, 150, 184, 40); rect(c, '#e8d4a0', 18, 186, 184, 116);
      /* a magnifying glass on the sand: the grains are little rocks */
      c.fillStyle = '#f4e6c0'; circ(c, X, 238, 40);
      var G = [[-22, -12, '#c8a878'], [-6, -20, '#b89a6a'], [12, -14, '#d8bc88'], [24, 2, '#a8906a'], [-18, 10, '#d0b080'], [0, 4, '#b8a070'], [16, 20, '#c8a070'], [-4, 24, '#a89878']];
      for (i = 0; i < G.length; i++) { c.fillStyle = G[i][2]; ell(c, X + G[i][0], 238 + G[i][1], 8, 6); }
      nib(c, '#4a4a4a', 5); c.beginPath(); c.arc(X, 238, 40, 0, TAU); c.stroke(); sline(c, X + 30, 268, X + 56, 294);
    } else if (id === 'melt') {
      rect(c, SKY, 18, 54, 184, 50); rect(c, GRASS, 18, 100, 184, 12); rect(c, ROCK, 18, 112, 184, 70); rect(c, '#6a5a4a', 18, 182, 184, 50);
      rect(c, '#d8602a', 18, 232, 184, 70);
      c.fillStyle = '#f0a03a'; for (i = 0; i < 6; i++) ell(c, 34 + i * 30, 262 + (i % 2) * 14, 12, 6);
    } else if (id === 'ocean') {
      rect(c, SKY, 18, 54, 184, 90); rect(c, SEA, 18, 140, 184, 162); rect(c, DEEP, 18, 220, 184, 82);
      nib(c, 'rgba(255,255,255,0.7)', 2); for (i = 0; i < 5; i++) { c.beginPath(); c.arc(40 + i * 36, 150, 10, Math.PI * 1.1, Math.PI * 1.9); c.stroke(); }
      words(c, '96.5 percent', X, 260, 16, WHITE);
    } else if (id === 'ground') {
      rect(c, SKY, 18, 54, 184, 60); rect(c, GRASS, 18, 110, 184, 14); rect(c, '#9a7a56', 18, 124, 184, 70);
      rect(c, '#7a6a5a', 18, 194, 184, 108);
      /* water filling the spaces between the stones */
      c.fillStyle = 'rgba(80,150,220,0.85)'; for (i = 0; i < 14; i++) ell(c, 30 + (i * 37) % 172, 220 + Math.floor(i / 5) * 24, 10, 5);
      words(c, 'water underground', X, 160, 15, WHITE);
    } else if (id === 'berg') {
      rect(c, SKY, 18, 54, 184, 120); rect(c, SEA, 18, 170, 184, 132);
      c.fillStyle = '#f4fbff'; poly(c, [[60, 172], [84, 110], [108, 128], [132, 96], [160, 172]]);
      c.fillStyle = 'rgba(220,240,255,0.55)'; poly(c, [[50, 172], [170, 172], [150, 260], [70, 270]]);
    } else if (id === 'breathe') {
      rect(c, SKY, 18, 54, 184, 248);
      /* a child's face in profile, breathing in; little bubbles of oxygen */
      c.fillStyle = '#e8b890'; circ(c, 80, 190, 34); poly(c, [[110, 186], [122, 196], [110, 202]]);
      c.fillStyle = '#4a3020'; ell(c, 72, 164, 30, 14);
      c.fillStyle = WHITE; for (i = 0; i < 5; i++) { circ(c, 140 + i * 10, 194 - (i % 2) * 10, 6); }
      words(c, 'oxygen', 150, 236, 16, INK);
    } else if (id === 'nitro') {
      rect(c, SKY, 18, 54, 184, 248);
      /* a pie of the air: 78 parts nitrogen, 21 oxygen, 1 the rest */
      var a0 = -Math.PI / 2, P = [[0.78, '#5a7ab8'], [0.21, '#e8f4ff'], [0.01, '#2a3a4a']];
      for (i = 0; i < P.length; i++) { c.fillStyle = P[i][1]; c.beginPath(); c.moveTo(X, 170); c.arc(X, 170, 64, a0, a0 + P[i][0] * TAU); c.closePath(); c.fill(); a0 += P[i][0] * TAU; }
      nib(c, INK, 2); c.beginPath(); c.arc(X, 170, 64, 0, TAU); c.stroke();
      words(c, '78 percent', X, 262, 16, INK);
    } else if (id === 'shield') {
      rect(c, '#1a2a4a', 18, 54, 184, 100); rect(c, SKY, 18, 154, 184, 148);
      c.fillStyle = '#ffe070'; circ(c, 46, 80, 16);
      c.fillStyle = 'rgba(180,120,230,0.6)'; rect(c, 'rgba(180,120,230,0.6)', 18, 136, 184, 18);
      nib(c, '#c890ff', 3); for (i = 0; i < 3; i++) { sline(c, 60 + i * 20, 92 + i * 4, 100 + i * 24, 134); sline(c, 100 + i * 24, 134, 124 + i * 24, 104); }
      rect(c, GRASS, 18, 270, 184, 32);
    } else if (id === 'forest') {
      rect(c, SKY, 18, 54, 184, 248); rect(c, '#3a6a3a', 18, 240, 184, 62);
      for (i = 0; i < 7; i++) tree(c, 30 + i * 28, 250 - (i % 2) * 10, 1.4);
      c.fillStyle = '#4a3420'; ell(c, 156, 270, 14, 9); circ(c, 168, 262, 6);
    } else if (id === 'mush') {
      rect(c, '#3a5a3a', 18, 54, 184, 248);
      c.fillStyle = '#7a5a3a'; rect(c, '#7a5a3a', 30, 220, 160, 30); c.fillStyle = '#9a7a52'; ell(c, 190, 235, 10, 15);
      c.fillStyle = '#f0e8d8'; rect(c, '#f0e8d8', 96, 180, 14, 40); c.fillStyle = '#c0482a'; ell(c, 103, 182, 34, 18);
      c.fillStyle = WHITE; circ(c, 90, 176, 4); circ(c, 112, 172, 3.5); circ(c, 122, 184, 3);
    } else {
      rect(c, SKY, 18, 54, 184, 60); rect(c, SEA, 18, 110, 184, 192);
      c.fillStyle = '#5a6a8a'; ell(c, X, 200, 70, 26); poly(c, [[X + 60, 196], [X + 86, 176], [X + 84, 222]]);
      c.fillStyle = '#c8d4e4'; ell(c, X - 10, 214, 50, 10); c.fillStyle = INK; circ(c, X - 48, 196, 3);
    }
    c.restore();
  }

  /* ---------- the board on the right: a little Earth ---------- */
  var CX = 308, CY = 206, BG = '#14222c';
  var IX = { geo: 238, hydro: 284, atmo: 330, bio: 376 }, IY = 86;
  function sign(c, k, x, y) {
    c.fillStyle = '#0c1820'; circ(c, x, y, 12);
    if (k === 'geo') { c.fillStyle = '#b89a76'; poly(c, [[x - 8, y + 6], [x - 2, y - 7], [x + 3, y], [x + 6, y - 4], [x + 9, y + 6]]); }
    else if (k === 'hydro') { c.fillStyle = '#5aa8e8'; c.beginPath(); c.moveTo(x, y - 8); c.quadraticCurveTo(x + 8, y + 2, x, y + 7); c.quadraticCurveTo(x - 8, y + 2, x, y - 8); c.fill(); }
    else if (k === 'atmo') { nib(c, '#cfe6ff', 2.4); for (var i = 0; i < 2; i++) { c.beginPath(); c.moveTo(x - 8, y - 3 + i * 6); c.quadraticCurveTo(x, y - 7 + i * 6, x + 8, y - 3 + i * 6); c.stroke(); } }
    else { tree(c, x, y + 8, 0.45); }
  }
  /* the little Earth: rock land, blue sea, a ring of air, tiny trees */
  var LAND = [[[-40, -20], [-14, -38], [6, -24], [-6, -2], [-30, 6]], [[10, 10], [34, -6], [44, 18], [24, 36], [6, 30]]];
  var TREES = [[-26, -14], [-12, -22], [24, 12], [30, 24]];
  function earth(c, hi, g) {
    var R = 50;
    /* the air round it */
    c.fillStyle = 'rgba(150,200,255,0.25)'; circ(c, CX, CY, R + 14);
    c.fillStyle = SEA; circ(c, CX, CY, R);
    for (var i = 0; i < LAND.length; i++) { c.fillStyle = '#9a8264'; poly(c, LAND[i].map(function (p) { return [CX + p[0], CY + p[1]]; })); }
    for (i = 0; i < TREES.length; i++) tree(c, CX + TREES[i][0], CY + TREES[i][1] + 6, 0.32);
    if (!hi || g <= 0) return;
    c.globalAlpha = g;
    nib(c, GOLD, 3);
    if (hi === 'geo') { for (i = 0; i < LAND.length; i++) { c.beginPath(); LAND[i].forEach(function (p, j) { if (j) c.lineTo(CX + p[0], CY + p[1]); else c.moveTo(CX + p[0], CY + p[1]); }); c.closePath(); c.stroke(); } }
    else if (hi === 'hydro') { c.beginPath(); c.arc(CX, CY, R, 0, TAU); c.stroke(); }
    else if (hi === 'atmo') { c.beginPath(); c.arc(CX, CY, R + 14, 0, TAU); c.stroke(); }
    else { c.fillStyle = GOLD; for (i = 0; i < TREES.length; i++) circ(c, CX + TREES[i][0], CY + TREES[i][1] - 4, 5); }
    c.globalAlpha = 1;
  }
  function board(c, C, e, t) {
    GG.dr.signs(c, ES, 'screen-earthspheres', BG, 0.6, function (e2) {
      KINDS.forEach(function (K) { sign(e2, K.id, IX[K.id], IY); });
      e2.globalAlpha = 1;
      e2.fillStyle = '#0c1820'; e2.fillRect(222, 136, 172, 136);
    });
    var k = C ? C.k : null;
    if (e <= 0) { earth(c, null, 0); return; }
    var g = ease(clamp((e - 0.1) / 0.4, 0, 1)) * (0.75 + 0.25 * Math.sin(t * 4)), d = clamp((e - 0.55) / 0.3, 0, 1);
    c.globalAlpha = clamp(e * 3, 0, 1); nib(c, GOLD, 3); c.beginPath(); c.arc(IX[k], IY, 15, 0, TAU); c.stroke(); c.globalAlpha = 1;
    earth(c, k, g);
    c.globalAlpha = d;
    c.font = '800 15px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
    c.fillStyle = GOLD; c.fillText(SAY[k], CX, 282);
    c.fillStyle = '#e8f0f4'; c.fillText(kindOf(k).name.toLowerCase(), CX, 122);
    c.globalAlpha = 1;
  }
  var SAY = { geo: 'rock and land', hydro: 'all the water', atmo: 'the gases round us', bio: 'every living thing' };

  /* the key at the side: the four signs */
  function icon(c, id, x, y) {
    rect(c, BG, x - 16, y - 16, 32, 32);
    sign(c, id, x, y);
  }
  var effect = GG.dr.keyFx('Which sphere?', KINDS, icon, [430, 156, 456, 528, 110, [140, 48, 44, 15, 'short', 1]]);

  /* ------------------------------------------------------------------ */
  var ES = GG.EarthSpheres = GG.dr.kit('earthspheres', CARDS, KINDS, QS, RUN, HOLD, PER_DAY), order = ES.order, cardOf = ES.cardOf, kindOf = ES.kindOf;
  GG.pickTable(ES, {
    key: 'earthspheres', pre: 'eh', per: PER_DAY, order: order, qs: QS, facts: GG.EARTH_SPHERE_FACTS, next: 'nextCard',
    intro: 'Earth has four big systems, or spheres, that work together: the geosphere of rock and land, the hydrosphere of water, the atmosphere of air, and the biosphere of every living thing.',
    q: 'Which sphere is it part of?',
    run: 'Watch the little Earth\u2026', more: 'And a question about Earth\u2019s spheres:',
    at: 'the Earth spheres board'
  });
  GG.tableBase(ES, { label: ['EARTH SPHERES', 'Earth spheres board'], prompt: ['Tap to find out about Earth\u2019s four spheres', 'Tap to look at today\u2019s Earth spheres cards'], spot: [203, 300, -1180, 11, true, 2], key: 'earthspheres', pre: 'eh', hint: 'Near here there is an Earth spheres board. Is each card part of the geosphere, the hydrosphere, the atmosphere or the biosphere?', wait: WAIT, qs: QS, cw: CW, ch: CH,
    /* a little globe on a stand. Painted once */
    sprite: [50, 54, function (c) {
      GG.dr.stand(c);
      c.fillStyle = 'rgba(150,200,255,0.5)'; circ(c, 0, -32, 17);
      c.fillStyle = '#3a7ab8'; circ(c, 0, -32, 13);
      c.fillStyle = '#9a8264'; poly(c, [[-9, -38], [-2, -43], [3, -36], [-4, -30]]); poly(c, [[2, -28], [9, -32], [10, -24], [4, -21]]);
    }], draw: ['eh-stage', GG.dr.scene(ES, 'screen-earthspheres', BG, '#e8f0f4', '#f4f8fa', '#e8f0f4', paintThing, board, label, SAY), effect, cardOf, order, kindOf, RUN, HOLD, 508, true] });
})(window.GG = window.GG || {});
