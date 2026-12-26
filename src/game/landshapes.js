/* Guin's Garden - v1.250: Island, peninsula or isthmus?

   A map board: on the left of the card, a picture of a piece of land and
   the water round it, like Greenland, the land of Spain and Portugal, or
   the strip of land that joins North and South America; on the right, a
   dark board with three little signs along the top and a small map. Each
   day three cards come up, one at a time, out of twelve, and she says
   whether it is an island, a peninsula or an isthmus. Then a gold wave
   runs all the way round an island, gold water rises round a peninsula
   on every side but one, or a gold strip of land joins two lands while
   the water lies on either side of it.
   Every fact was checked (December 2026):
   - National Geographic Education, Island: an island is a body of land
     surrounded by water; continents are surrounded by water too, but are
     so big that they are not considered islands; Australia, the smallest
     continent, is more than three times the size of Greenland, the
     largest island, which covers about 2,166,000 square kilometres; many
     islands are quite small; islands in rivers are sometimes called aits
     or eyots; continental islands, like Greenland and Madagascar, were
     once connected to a continent; oceanic (volcanic) islands are formed
     by volcanoes erupting on the ocean floor: a single hot spot formed the
     islands of Hawaii over millions of years, and in 1963 the island of
     Surtsey was born from an eruption in the Atlantic Ocean near Iceland;
     coral islands, like the Bahamas, are formed by corals; closely spaced
     groups of islands, like the Cyclades in the Aegean Sea, are called
     archipelagos.
   - National Geographic Education, Peninsula: a peninsula is a piece of
     land almost entirely surrounded by water but connected to the
     mainland on one side; peninsulas can be very small, sometimes only
     large enough for a single lighthouse; most of Florida is a peninsula
     between the Gulf of Mexico and the Atlantic Ocean; Portugal and Spain
     make up the Iberian Peninsula; North Korea and South Korea make up the
     Korean Peninsula; the Antarctic Peninsula seems to point to the tip of
     South America, several hundred kilometres away.
   - National Geographic Education, Isthmus: an isthmus is a narrow strip
     of land that connects two larger landmasses and separates two bodies
     of water; the Isthmus of Panama links North and South America, and
     the Panama Canal stretches 77 kilometres across it; about 14,000 ships
     make the crossing between the Atlantic and Pacific Oceans every year;
     the Isthmus of Suez in eastern Egypt connects Africa and Asia, and the
     Suez Canal is 192 kilometres long; a tombolo forms as tides and waves
     build a thin strip of land between a coastal island and the mainland.
   Sparkles: 1 for each day's three, 1 more when all three were right, and
   1 for each of eight questions answered (one a day, after the three).
   Saved: Save.data.landshapes = { days, right (days with all three right),
   best, day, got (that day's answers: card id -> kind id), gotDay, q, qDay,
   qId, hinted }. */
(function (GG) {
  'use strict';
  var label = GG.dr.pillFn('rgba(18,40,60,0.8)');
  var rect = GG.dr.rect, nib = GG.dr.nib, sline = GG.dr.sline, poly = GG.dr.poly;
  var clamp = GG.dr.clamp, ease = GG.dr.ease, circ = GG.dr.circ, ell = GG.dr.ell;
  var WAIT = 5355;
  var CW = 600, CH = 400;
  var PER_DAY = 3;
  var KINDS = [
    { id: 'isl', name: 'Island', short: 'Island', secret: 'Water all round' },
    { id: 'pen', name: 'Peninsula', short: 'Peninsula', secret: 'Joined on one side' },
    { id: 'isth', name: 'Isthmus', short: 'Isthmus', secret: 'A strip joining two' }
  ];
  var CARDS = [
    { id: 'greenland', k: 'isl', name: 'The biggest island', ask: 'Greenland: about 2,166,000 square kilometres of land, with the sea all the way round it.',
      says: 'Island! Greenland is the largest island on Earth: land with water all the way round it.' },
    { id: 'surtsey', k: 'isl', name: 'Born in 1963', ask: 'Surtsey: land that rose out of the Atlantic Ocean near Iceland in 1963, when a volcano erupted under the sea.',
      says: 'Island! Surtsey was made by a volcano on the ocean floor, and the sea surrounds it on every side.' },
    { id: 'madagascar', k: 'isl', name: 'Once joined on', ask: 'Madagascar: land with the sea all round it, though long ago it was joined to a continent.',
      says: 'Island! Madagascar is a continental island: once joined to a continent, now with water all round it.' },
    { id: 'ait', k: 'isl', name: 'An ait in a river', ask: 'A little piece of land in the middle of a river, with the water flowing all round it.',
      says: 'Island! An island in a river is sometimes called an ait or an eyot.' },
    { id: 'florida', k: 'pen', name: 'Most of Florida', ask: 'Most of Florida: land between the Gulf of Mexico and the Atlantic Ocean, joined to the rest of the country at its top.',
      says: 'Peninsula! Most of Florida is a peninsula: water almost all round it, joined to the mainland on one side.' },
    { id: 'iberia', k: 'pen', name: 'Spain and Portugal', ask: 'The land of Spain and Portugal, almost surrounded by sea but joined to the rest of Europe.',
      says: 'Peninsula! Portugal and Spain make up the Iberian Peninsula.' },
    { id: 'korea', k: 'pen', name: 'The two Koreas', ask: 'The land of North Korea and South Korea in eastern Asia, with sea almost all round it.',
      says: 'Peninsula! North Korea and South Korea make up the Korean Peninsula.' },
    { id: 'lighthouse', k: 'pen', name: 'Just one lighthouse', ask: 'A tiny point of land joined to the shore, with water nearly all round and room for just a lighthouse.',
      says: 'Peninsula! Peninsulas can be very small, sometimes only big enough for a single lighthouse.' },
    { id: 'panama', k: 'isth', name: 'Two Americas joined', ask: 'A narrow strip of land that links North America to South America.',
      says: 'Isthmus! The Isthmus of Panama links the continents of North and South America.' },
    { id: 'suez', k: 'isth', name: 'Africa to Asia', ask: 'A narrow strip of land in eastern Egypt that joins Africa to Asia.',
      says: 'Isthmus! The Isthmus of Suez connects Africa and Asia, and the Suez Canal cuts across it.' },
    { id: 'canal', k: 'isth', name: '14,000 ships a year', ask: 'A narrow neck of land that about 14,000 ships a year cross by canal, between the Atlantic and the Pacific.',
      says: 'Isthmus! The Panama Canal, 77 kilometres long, cuts across the Isthmus of Panama.' },
    { id: 'tombolo', k: 'isth', name: 'A sandy tombolo', ask: 'A thin strip of sand, built up by tides and waves, that joins an island to the mainland.',
      says: 'Isthmus! A tombolo is a strip of land that waves and tides build between an island and the mainland.' }
  ];
  var RUN = 3.6, HOLD = 2.4;
  var QS = [
    { id: 'island', q: 'What is an island?',
      opts: ['Land with water all round it', 'Water with land all round it', 'A very tall hill'], right: 0,
      why: 'An island is a piece of land with water all the way round it.' },
    { id: 'biggest', q: 'Which is the largest island on Earth?',
      opts: ['Greenland', 'Iceland', 'Hawaii'], right: 0,
      why: 'Greenland is the largest island, about 2,166,000 square kilometres.' },
    { id: 'continent', q: 'Why is Australia not called an island?',
      opts: ['It is a continent', 'It has no sea round it', 'It is a peninsula'], right: 0,
      why: 'Continents have water round them too, but they are so big that they are not called islands. Australia is more than three times the size of Greenland.' },
    { id: 'join', q: 'What does an isthmus join together?',
      opts: ['Two larger pieces of land', 'Two rivers', 'Two clouds'], right: 0,
      why: 'An isthmus is a narrow strip of land that joins two larger pieces of land, with water on either side.' },
    { id: 'canal', q: 'What cuts across the Isthmus of Panama?',
      opts: ['The Panama Canal', 'A glacier', 'A desert'], right: 0,
      why: 'The Panama Canal, 77 kilometres long, crosses the isthmus. About 14,000 ships a year go through it.' },
    { id: 'iberia', q: 'Which two countries make up the Iberian Peninsula?',
      opts: ['Spain and Portugal', 'Norway and Finland', 'France and Germany'], right: 0,
      why: 'Portugal and Spain make up the Iberian Peninsula, joined to the rest of Europe on one side.' },
    { id: 'ait', q: 'What can an island in a river be called?',
      opts: ['An ait', 'A cape', 'A bay'], right: 0,
      why: 'Islands in rivers are sometimes called aits or eyots.' },
    { id: 'surtsey', q: 'How was the island of Surtsey made, in 1963?',
      opts: ['By an undersea volcano', 'By people with spades', 'By a river'], right: 0,
      why: 'In 1963 a volcano erupted on the floor of the Atlantic Ocean near Iceland, and Surtsey was born.' }
  ];
  GG.LANDSHAPE_FACTS = [
    'An island is a piece of land with water all the way round it.',
    'Continents have water round them too, but they are so big that they are not called islands. Australia, the smallest continent, is more than three times the size of Greenland.',
    'Greenland is the largest island, about 2,166,000 square kilometres.',
    'Some islands were once joined to a continent, like Madagascar. Others were made by volcanoes, like Hawaii and Surtsey, or by corals, like the Bahamas.',
    'A group of islands close together is called an archipelago, like the Cyclades in the Aegean Sea.',
    'A peninsula is land almost entirely surrounded by water, but joined to the mainland on one side.',
    'Peninsulas can be huge, like the Iberian Peninsula of Spain and Portugal, or tiny, with room for just a lighthouse.',
    'The Antarctic Peninsula seems to point at the tip of South America, several hundred kilometres away.',
    'An isthmus is a narrow strip of land that joins two larger pieces of land, with water on either side.',
    'The Isthmus of Panama links North and South America. The Panama Canal, 77 kilometres long, cuts across it, and about 14,000 ships a year go through.',
    'The Isthmus of Suez, in Egypt, joins Africa and Asia. The Suez Canal, 192 kilometres long, cuts across it.'
  ];

  /* ---------- the pictures on the left, painted once ---------- */
  var TAU = Math.PI * 2, GOLD = '#ffd84a', SEA = '#3a7ab8', LAND = '#7ab05a', SAND = '#e8d49a';
  function words(c, t, x, y, px, col) { c.font = '800 ' + px + 'px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = col; c.fillText(t, x, y); }
  /* little white wave marks on the sea */
  function waves(c, n, seed) {
    nib(c, 'rgba(255,255,255,0.5)', 2); c.beginPath();
    for (var i = 0; i < n; i++) {
      var x = 28 + ((i * 59 + seed * 23) % 160), y = 64 + ((i * 37 + seed * 41) % 230);
      c.moveTo(x, y); c.quadraticCurveTo(x + 5, y - 4, x + 10, y);
    }
    c.stroke();
  }
  /* a blob of land: a closed smooth shape through the points */
  function blob(c, P, col) {
    c.fillStyle = col; c.beginPath();
    var n = P.length / 2, i;
    c.moveTo((P[0] + P[2]) / 2, (P[1] + P[3]) / 2);
    for (i = 1; i <= n; i++) {
      var a = i % n, b = (i + 1) % n;
      c.quadraticCurveTo(P[a * 2], P[a * 2 + 1], (P[a * 2] + P[b * 2]) / 2, (P[a * 2 + 1] + P[b * 2 + 1]) / 2);
    }
    c.closePath(); c.fill();
  }
  function tree(c, x, y) { rect(c, '#6a4a2a', x - 2, y - 2, 4, 8); c.fillStyle = '#3a7a3a'; circ(c, x, y - 6, 7); }
  function ship(c, x, y, s) {
    c.fillStyle = '#c84a3a'; poly(c, [x - 16 * s, y, x + 16 * s, y, x + 11 * s, y + 7 * s, x - 11 * s, y + 7 * s]);
    rect(c, '#f4f4f0', x - 8 * s, y - 8 * s, 14 * s, 8 * s); rect(c, '#2a2a30', x + 1 * s, y - 14 * s, 4 * s, 6 * s);
  }
  function paintThing(c, id) {
    c.lineCap = 'round'; c.lineJoin = 'round';
    var i;
    rect(c, SEA, 18, 54, 184, 248);
    if (id === 'greenland') {
      waves(c, 12, 1);
      blob(c, [64, 76, 120, 70, 170, 96, 176, 160, 150, 230, 118, 284, 92, 250, 60, 190, 40, 120], LAND);
      blob(c, [74, 96, 118, 90, 152, 112, 154, 160, 132, 214, 112, 248, 96, 226, 72, 180, 58, 128], '#f4f8fc');
      words(c, 'Greenland', 112, 140, 17, '#2a4a6a');
    } else if (id === 'surtsey') {
      rect(c, '#bcd8f0', 18, 54, 184, 110);
      rect(c, SEA, 18, 164, 184, 138); waves(c, 6, 2);
      c.fillStyle = '#4a4440'; poly(c, [50, 200, 90, 150, 130, 150, 170, 200]);
      c.fillStyle = 'rgba(90,90,96,0.7)'; ell(c, 110, 118, 24, 18); ell(c, 124, 92, 30, 20); ell(c, 100, 70, 22, 14);
      c.fillStyle = '#ff7a2a'; poly(c, [100, 150, 110, 132, 120, 150]);
      words(c, '1963', 110, 252, 20, '#ffffff');
    } else if (id === 'madagascar') {
      waves(c, 10, 3);
      blob(c, [10, 40, 70, 60, 84, 140, 70, 230, 60, 320, 10, 330], LAND);
      blob(c, [150, 80, 176, 96, 182, 154, 166, 224, 146, 256, 132, 220, 134, 144, 140, 96], LAND);
      words(c, 'Africa', 50, 170, 16, '#2a4a2a'); words(c, 'Madagascar', 136, 286, 16, '#ffffff');
    } else if (id === 'ait') {
      rect(c, LAND, 18, 54, 184, 248);
      c.fillStyle = SEA; poly(c, [70, 54, 150, 54, 160, 302, 60, 302]);
      blob(c, [96, 130, 120, 124, 134, 170, 128, 222, 108, 232, 92, 196, 88, 158], SAND);
      blob(c, [100, 140, 118, 136, 126, 170, 122, 210, 108, 218, 98, 190, 96, 160], LAND);
      tree(c, 108, 168); tree(c, 114, 196);
      nib(c, 'rgba(255,255,255,0.6)', 2); for (i = 0; i < 4; i++) { sline(c, 76 + i * 3, 90 + i * 50, 76 + i * 3, 106 + i * 50); sline(c, 144 - i * 2, 80 + i * 52, 144 - i * 2, 96 + i * 52); }
    } else if (id === 'florida') {
      waves(c, 10, 4);
      rect(c, LAND, 18, 54, 184, 50);
      blob(c, [120, 80, 170, 80, 176, 130, 168, 200, 150, 270, 132, 268, 128, 200, 112, 140, 100, 96], LAND);
      rect(c, LAND, 100, 54, 80, 40);
      words(c, 'Gulf', 58, 190, 16, '#ffffff'); words(c, 'Atlantic', 162, 290, 15, '#ffffff');
    } else if (id === 'iberia') {
      waves(c, 10, 5);
      rect(c, LAND, 172, 54, 30, 248);
      blob(c, [40, 120, 110, 100, 182, 110, 190, 190, 150, 240, 80, 250, 40, 220, 30, 170], LAND);
      nib(c, 'rgba(60,80,40,0.6)', 2); sline(c, 100, 108, 94, 246);
      words(c, 'Spain', 142, 170, 17, '#2a4a2a'); words(c, 'Portugal', 64, 178, 15, '#2a4a2a');
    } else if (id === 'korea') {
      waves(c, 10, 6);
      rect(c, LAND, 18, 54, 184, 56);
      blob(c, [80, 90, 140, 92, 150, 160, 140, 240, 110, 270, 84, 250, 78, 180, 70, 120], LAND);
      nib(c, 'rgba(60,80,40,0.6)', 2); c.setLineDash([5, 5]); sline(c, 86, 166, 144, 160); c.setLineDash([]);
    } else if (id === 'lighthouse') {
      rect(c, '#bcd8f0', 18, 54, 184, 130);
      rect(c, SEA, 18, 184, 184, 118); waves(c, 5, 7);
      c.fillStyle = '#8a8270'; poly(c, [18, 184, 18, 302, 60, 302, 70, 220, 150, 206, 160, 196, 140, 186]);
      rect(c, '#f4f4f0', 132, 120, 16, 70); rect(c, '#d83a2a', 132, 140, 16, 10); rect(c, '#d83a2a', 132, 166, 16, 10);
      c.fillStyle = '#3a3a40'; poly(c, [128, 120, 140, 104, 152, 120]);
      c.fillStyle = 'rgba(255,230,120,0.6)'; poly(c, [140, 112, 200, 96, 200, 128]);
    } else if (id === 'panama') {
      waves(c, 8, 8);
      blob(c, [18, 54, 120, 54, 110, 120, 70, 150, 30, 150, 18, 110], LAND);
      c.fillStyle = LAND; c.beginPath(); c.moveTo(70, 140); c.quadraticCurveTo(110, 170, 120, 210); c.lineTo(132, 206); c.quadraticCurveTo(120, 160, 84, 134); c.closePath(); c.fill();
      blob(c, [110, 200, 190, 210, 202, 302, 140, 302, 110, 250], LAND);
      words(c, 'North', 64, 96, 15, '#2a4a2a'); words(c, 'South', 160, 262, 15, '#2a4a2a');
    } else if (id === 'suez') {
      waves(c, 8, 9);
      blob(c, [18, 130, 96, 140, 112, 200, 96, 302, 18, 302], LAND);
      blob(c, [126, 54, 202, 54, 202, 220, 150, 210, 124, 120], LAND);
      c.fillStyle = LAND; poly(c, [84, 150, 136, 136, 140, 166, 90, 178]);
      nib(c, '#6aaae0', 3); sline(c, 112, 140, 114, 174);
      words(c, 'Africa', 54, 240, 16, '#2a4a2a'); words(c, 'Asia', 170, 120, 16, '#2a4a2a');
    } else if (id === 'canal') {
      rect(c, LAND, 18, 120, 184, 112);
      rect(c, '#5a9ad0', 98, 112, 24, 128);
      ship(c, 110, 172, 0.9);
      words(c, 'Atlantic', 110, 76, 16, '#ffffff'); words(c, '14,000 a year', 110, 98, 15, '#ffffff');
      words(c, 'Pacific', 110, 272, 16, '#ffffff');
    } else {
      waves(c, 10, 10);
      rect(c, LAND, 18, 248, 184, 54); rect(c, SAND, 18, 240, 184, 10);
      blob(c, [80, 80, 140, 76, 160, 120, 140, 150, 90, 150, 70, 120], LAND);
      c.fillStyle = SAND; poly(c, [96, 146, 124, 146, 132, 244, 88, 244]);
      nib(c, 'rgba(255,255,255,0.7)', 2); for (i = 0; i < 3; i++) { sline(c, 70 - i * 10, 180 + i * 18, 84 - i * 10, 186 + i * 18); sline(c, 140 + i * 10, 180 + i * 18, 154 + i * 10, 186 + i * 18); }
    }
  }

  /* ---------- the board on the right ---------- */
  var CX = 308, CY = 200, BG = '#142a3e';
  var IX = { isl: 252, pen: 308, isth: 364 }, IY = 86;
  function sign(c, k, x, y) {
    rect(c, '#3a6a9a', x - 15, y - 15, 30, 30);
    c.fillStyle = '#8ac06a';
    if (k === 'isl') circ(c, x, y, 8);
    else if (k === 'pen') { c.fillRect(x - 15, y + 6, 30, 9); ell(c, x, y + 2, 6, 10); }
    else { c.fillRect(x - 15, y - 15, 10, 30); c.fillRect(x + 5, y - 15, 10, 30); c.fillRect(x - 6, y - 2, 12, 5); }
  }
  /* each kind's land on the little map */
  function land(c, k) {
    c.fillStyle = '#7ab05a';
    if (k === 'isl') { ell(c, CX, CY, 44, 30); return; }
    if (k === 'pen') { c.fillRect(224, 236, 168, 30); ell(c, CX, CY + 4, 30, 44); c.fillRect(CX - 24, 220, 48, 24); return; }
    c.fillRect(224, 140, 60, 120); c.fillRect(332, 140, 60, 120);
  }
  function board(c, C, e, t) {
    GG.dr.signs(c, LS, 'screen-landshapes', BG, 0.6, function (e2) {
      KINDS.forEach(function (K) { sign(e2, K.id, IX[K.id], IY); });
    });
    if (e <= 0) return;
    var k = C.k, g = ease(clamp((e - 0.1) / 0.4, 0, 1)), d = clamp((e - 0.55) / 0.3, 0, 1), a, i;
    c.globalAlpha = clamp(e * 3, 0, 1); nib(c, GOLD, 3); c.beginPath(); c.arc(IX[k], IY, 21, 0, TAU); c.stroke();
    c.globalAlpha = g;
    rect(c, '#3a6a9a', 224, 140, 168, 126);
    land(c, k);
    if (k === 'isl') {
      /* a gold wave runs all the way round the island */
      nib(c, GOLD, 4); c.beginPath(); c.ellipse(CX, CY, 52, 38, 0, -Math.PI / 2, -Math.PI / 2 + TAU * g); c.stroke();
      if (g >= 1) { a = -Math.PI / 2 + t * 1.6; c.fillStyle = '#ffffff'; circ(c, CX + Math.cos(a) * 52, CY + Math.sin(a) * 38, 4); }
    } else if (k === 'pen') {
      /* gold water on three sides, the land joined on at the bottom */
      nib(c, GOLD, 4); c.beginPath(); c.moveTo(CX - 38, 236); c.lineTo(CX - 38, CY + 4); c.quadraticCurveTo(CX - 38, CY - 50, CX, CY - 50); c.quadraticCurveTo(CX + 38, CY - 50, CX + 38, CY + 4); c.lineTo(CX + 38, 236);
      c.setLineDash([180 * g, 400]); c.stroke(); c.setLineDash([]);
      c.globalAlpha = g * (0.6 + 0.4 * Math.sin(t * 3)); c.fillStyle = GOLD; c.fillRect(CX - 24, 236, 48, 6);
    } else {
      /* a gold strip of land joins the two lands, with water on either side */
      c.fillStyle = GOLD; c.fillRect(284, 192, 48 * g, 14);
      c.globalAlpha = g * 0.8; nib(c, '#ffffff', 2);
      for (i = 0; i < 2; i++) { var yy = i ? 236 : 160, ph = (t * 20) % 16; c.beginPath(); for (var x = 288; x < 330; x += 8) { c.moveTo(x + ph * 0.3, yy); c.quadraticCurveTo(x + 2 + ph * 0.3, yy - 3, x + 4 + ph * 0.3, yy); } c.stroke(); }
    }
    c.globalAlpha = d;
    c.font = '800 15px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = GOLD;
    c.fillText(SAY[k], CX, 282);
    c.fillStyle = '#d4dae4'; c.fillText(kindOf(k).name.toLowerCase(), CX, 122);
    c.globalAlpha = 1;
  }
  var SAY = { isl: 'water all the way round', pen: 'joined on at one side', isth: 'a strip joins two lands' };

  /* the key at the side: the three signs */
  function icon(c, id, x, y) { sign(c, id, x, y); }
  var effect = GG.dr.keyFx('Which landform', KINDS, icon);

  /* ------------------------------------------------------------------ */
  var LS = GG.LandShapes = GG.dr.kit('landshapes', CARDS, KINDS, QS, RUN, HOLD, PER_DAY), order = LS.order, cardOf = LS.cardOf, kindOf = LS.kindOf;
  GG.pickTable(LS, {
    key: 'landshapes', pre: 'lm', per: PER_DAY, order: order, qs: QS, facts: GG.LANDSHAPE_FACTS, next: 'nextCard',
    intro: 'An island has water all the way round it. A peninsula has water almost all round, but is joined to the mainland on one side. An isthmus is a narrow strip of land joining two bigger lands, with water on either side.',
    q: 'Is it an island, a peninsula or an isthmus?',
    run: 'Watch the map\u2026', more: 'And a question about islands and land:',
    at: 'the map board'
  });
  GG.tableBase(LS, { label: ['LAND SHAPES', 'map board'], prompt: ['Tap to find out about islands and land', 'Tap to look at today\u2019s map cards'], spot: [177, 1180, 300, 8, true, 2], key: 'landshapes', pre: 'lm', hint: 'Near here there is a map board. Is each one an island, a peninsula or an isthmus?', wait: WAIT, qs: QS, cw: CW, ch: CH,
    /* a little map of an island on a stand. Painted once */
    sprite: [50, 54, function (c) {
      GG.dr.stand(c);
      c.fillStyle = '#3a7ab8'; c.fillRect(-18, -46, 36, 30);
      c.fillStyle = '#7ab05a'; c.beginPath(); c.ellipse(-4, -31, 9, 7, 0, 0, Math.PI * 2); c.fill();
      c.fillRect(8, -24, 10, 8);
    }], draw: ['lm-stage', GG.dr.scene(LS, 'screen-landshapes', BG, '#e2e6ea', '#f2f4f6', '#e2e6ea', paintThing, board, label, SAY), effect, cardOf, order, kindOf, RUN, HOLD, 508, true] });
})(window.GG = window.GG || {});
