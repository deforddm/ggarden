/* Guin's Garden - v1.263: Plankton, nekton or benthos?

   A sea board: on the left of the card, a picture of something that lives
   in the sea, like a jellyfish, a school of fish or a sea star; on the
   right, a dark blue board with a slice of sea, its floor along the bottom,
   a current flowing across it and three little signs along the top. Each
   day three cards come up, one at a time, out of twelve, and she says
   whether it is plankton, nekton or benthos. Then gold specks and a little
   gold jellyfish drift along with the current, a gold fish swims against
   it, or a gold sea star on the sea floor glows.
   Every fact was checked (December 2026):
   - NOAA's National Ocean Service, "What are plankton?": plankton are
     marine drifters, organisms carried along by tides and currents; the
     word comes from the Greek for "drifter" or "wanderer"; an organism is
     plankton if it is carried by tides and currents and cannot swim well
     enough to move against them; phytoplankton are plants and zooplankton
     animals; zooplankton include krill, sea snails and pelagic worms, and
     weak swimmers like jellyfish; some are only plankton when they are
     young, like the young of larger invertebrates and fish; krill may be
     the best-known zooplankton; phytoplankton take in carbon dioxide and
     produce oxygen; plankton are usually microscopic, often less than one
     inch long, but include larger ones like some jellyfish.
   - NOAA's National Ocean Service, "What does benthic mean?": the animals
     and plants that live on or in the bottom are known as the benthos.
   - NOAA's National Ocean Service, "Are corals animals or plants?": corals
     are sessile, which means that they permanently attach themselves to
     the ocean floor.
   - Woods Hole Oceanographic Institution, "Benthic life": benthic animals
     live on the sea floor and are typically invertebrates, such as sea
     anemones, sponges, corals, sea stars, sea urchins, worms, mussels and
     crabs.
   - D. A. Segar and others, Introduction to Ocean Sciences (American
     Meteorological Society), "Nekton": nekton are animals that swim
     strongly enough to move independently of ocean currents: fishes,
     reptiles (sea turtles, sea snakes), birds (penguins) and marine
     mammals; some invertebrates, such as squid, are also nekton.
   Sparkles: 1 for each day's three, 1 more when all three were right, and
   1 for each of eight questions answered (one a day, after the three).
   Saved: Save.data.sealife = { days, right (days with all three right),
   best, day, got (that day's answers: card id -> kind id), gotDay, q,
   qDay, qId, hinted }. */
(function (GG) {
  'use strict';
  var label = GG.dr.pillFn('rgba(10,30,52,0.82)');
  var rect = GG.dr.rect, nib = GG.dr.nib, sline = GG.dr.sline, poly = GG.dr.poly;
  var clamp = GG.dr.clamp, ease = GG.dr.ease, circ = GG.dr.circ, ell = GG.dr.ell;
  var WAIT = 5745;
  var CW = 600, CH = 400;
  var PER_DAY = 3;
  var KINDS = [
    { id: 'plank', name: 'Plankton', short: 'Plankton', secret: 'Drifts with the water' },
    { id: 'nek', name: 'Nekton', short: 'Nekton', secret: 'Swims where it wants' },
    { id: 'ben', name: 'Benthos', short: 'Benthos', secret: 'Lives on the sea floor' }
  ];
  var CARDS = [
    { id: 'jelly', k: 'plank', name: 'A jellyfish', ask: 'A jellyfish: a weak swimmer, carried along by the tides and currents.',
      says: 'Plankton! Weak swimmers like jellyfish are carried along by the tides and currents.' },
    { id: 'green', k: 'plank', name: 'Tiny green drifters', ask: 'Tiny plant drifters that take in carbon dioxide and give out oxygen.',
      says: 'Plankton! Plant plankton, called phytoplankton, take in carbon dioxide and give out oxygen.' },
    { id: 'baby', k: 'plank', name: 'A baby crab', ask: 'A baby crab, too young and small to swim against the currents. It will not stay this way when it grows up.',
      says: 'Plankton! Some animals are plankton only while they are young, like baby crabs and baby fish.' },
    { id: 'krill', k: 'plank', name: 'Krill', ask: 'Krill: tiny sea animals that cannot swim well enough to go against the currents.',
      says: 'Plankton! Krill may be the best-known animal plankton.' },
    { id: 'school', k: 'nek', name: 'A school of fish', ask: 'A school of fish, swimming strongly enough to go their own way, whatever the currents do.',
      says: 'Nekton! Fish swim strongly enough to move about on their own, whatever the currents do.' },
    { id: 'squid', k: 'nek', name: 'A squid', ask: 'A squid: it has no backbone, but it swims strongly enough to go its own way.',
      says: 'Nekton! Squid are nekton too, though they have no backbone.' },
    { id: 'turtle', k: 'nek', name: 'A sea turtle', ask: 'A sea turtle, a reptile that swims strongly through the sea.',
      says: 'Nekton! Sea turtles swim strongly enough to go where they want.' },
    { id: 'penguin', k: 'nek', name: 'A penguin', ask: 'A penguin: a bird that cannot fly, but swims strongly under the water.',
      says: 'Nekton! Penguins are birds, but they swim strongly through the water.' },
    { id: 'star', k: 'ben', name: 'A sea star', ask: 'A sea star, among the sea anemones, sponges and sea urchins at the bottom of the sea.',
      says: 'Benthos! Sea stars, sea anemones, sponges and sea urchins all live on the sea floor.' },
    { id: 'coral', k: 'ben', name: 'Corals', ask: 'Corals, which fix themselves to the bottom for good, a little like plants taking root.',
      says: 'Benthos! Corals attach themselves to the sea floor for good.' },
    { id: 'crab', k: 'ben', name: 'A grown-up crab', ask: 'A grown-up crab, walking about at the bottom of the sea.',
      says: 'Benthos! Grown-up crabs live on the sea floor, though baby crabs drift as plankton.' },
    { id: 'worm', k: 'ben', name: 'Worms in the mud', ask: 'Worms living down in the mud at the bottom of the sea.',
      says: 'Benthos! Benthos live on or in the bottom of the sea, like worms in the mud.' }
  ];
  var RUN = 3.6, HOLD = 2.4;
  var QS = [
    { id: 'word', q: 'What does the word plankton come from?',
      opts: ['The Greek for drifter', 'The Latin for fish', 'The English for little'], right: 0,
      why: 'The Greek for drifter or wanderer.' },
    { id: 'young', q: 'When is a crab plankton?',
      opts: ['When it is young', 'When it is old', 'Never'], right: 0,
      why: 'Some animals are plankton only while they are young, like baby crabs and baby fish.' },
    { id: 'oxygen', q: 'What do plant plankton give out?',
      opts: ['Oxygen', 'Thick smoke', 'Sand'], right: 0,
      why: 'They take in carbon dioxide and give out oxygen.' },
    { id: 'squid', q: 'Which animal with no backbone is nekton?',
      opts: ['A squid', 'A sea star', 'A sponge'], right: 0,
      why: 'Squid swim strongly enough to go their own way.' },
    { id: 'bottom', q: 'Where do benthos live?',
      opts: ['On or in the sea floor', 'At the very top of the sea', 'Up in the air'], right: 0,
      why: 'The animals and plants that live on or in the bottom are the benthos.' },
    { id: 'size', q: 'How big are most plankton?',
      opts: ['Less than an inch long', 'About as big as a bus', 'As big as a dog'], right: 0,
      why: 'Most are tiny, often less than an inch long, though some jellyfish are bigger.' },
    { id: 'jelly', q: 'Why is a jellyfish plankton?',
      opts: ['It is a weak swimmer', 'It is the colour of the sea', 'It lives on the sea floor'], right: 0,
      why: 'Weak swimmers like jellyfish are carried along by the tides and currents.' },
    { id: 'coral', q: 'What do corals do on the sea floor?',
      opts: ['Fix themselves there for good', 'Walk about at night', 'Swim away in winter'], right: 0,
      why: 'Corals permanently attach themselves to the ocean floor.' }
  ];
  GG.SEA_LIFE_FACTS = [
    'Sea life can be sorted by how it lives: plankton drift with the water, nekton swim where they want, and benthos live on or in the sea floor.',
    'The word plankton comes from the Greek for drifter or wanderer.',
    'Plankton are carried along by the tides and currents, and cannot swim well enough to move against them.',
    'Plant plankton, called phytoplankton, take in carbon dioxide and give out oxygen.',
    'Most plankton are tiny, often less than an inch long, but jellyfish are plankton too: they are weak swimmers.',
    'Some animals are plankton only while they are young, like the young of crabs and fish.',
    'Nekton swim strongly enough to move about on their own, whatever the currents do: fish, sea turtles, sea snakes, penguins and sea mammals are all nekton.',
    'Squid are nekton too, though they have no backbone.',
    'Benthos are the animals and plants that live on or in the bottom of the sea.',
    'Sea anemones, sponges, corals, sea stars, sea urchins, worms, mussels and crabs are all benthos. Corals attach themselves to the sea floor for good.'
  ];

  /* ---------- the pictures on the left, painted once ---------- */
  var TAU = Math.PI * 2, GOLD = '#ffd84a', WHITE = '#ffffff', INK = '#0e2a3e';
  var SEA = '#3a86b8', SEA2 = '#2a6c9c', SAND = '#d8c08a', SAND2 = '#c2a66e';
  function words(c, t, x, y, px, col) { c.font = '800 ' + px + 'px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = col; c.fillText(t, x, y); }
  function arrow(c, x0, y0, x1, y1, col, w) {
    nib(c, col, w); sline(c, x0, y0, x1, y1);
    var a = Math.atan2(y1 - y0, x1 - x0), h = 4 + w * 2;
    c.fillStyle = col; poly(c, [x1 + Math.cos(a) * h, y1 + Math.sin(a) * h, x1 + Math.cos(a + 2.3) * h, y1 + Math.sin(a + 2.3) * h, x1 + Math.cos(a - 2.3) * h, y1 + Math.sin(a - 2.3) * h]);
  }
  /* the current: pale arrows flowing left to right */
  function current(c, ys) { ys.forEach(function (y, i) { arrow(c, 28 + (i % 2) * 16, y, 76 + (i % 2) * 16, y, 'rgba(255,255,255,0.55)', 2); }); }
  function floor(c) { rect(c, SAND, 18, 252, 184, 50); c.fillStyle = SAND2; for (var i = 0; i < 9; i++) circ(c, 28 + i * 21, 270 + (i % 3) * 8, 2.5); }
  function fish(c, x, y, s, col, left) {
    var d = left ? -1 : 1;
    c.fillStyle = col; ell(c, x, y, 13 * s, 6 * s);
    poly(c, [x - d * 11 * s, y, x - d * 20 * s, y - 7 * s, x - d * 20 * s, y + 7 * s]);
    c.fillStyle = '#10202c'; circ(c, x + d * 7 * s, y - 1.5 * s, 1.6 * s);
  }
  function crab(c, x, y, s, col) {
    nib(c, col, 2.5 * s);
    for (var i = -1; i <= 1; i += 2) for (var j = 0; j < 3; j++) { sline(c, x + i * 8 * s, y + 2 * s, x + i * (16 + j * 3) * s, y + (6 + j * 4) * s); }
    sline(c, x - 9 * s, y - 3 * s, x - 15 * s, y - 11 * s); sline(c, x + 9 * s, y - 3 * s, x + 15 * s, y - 11 * s);
    c.fillStyle = col; circ(c, x - 16 * s, y - 13 * s, 3.5 * s); circ(c, x + 16 * s, y - 13 * s, 3.5 * s);
    ell(c, x, y, 12 * s, 8 * s);
    c.fillStyle = '#10202c'; circ(c, x - 4 * s, y - 6 * s, 1.5 * s); circ(c, x + 4 * s, y - 6 * s, 1.5 * s);
  }
  function star(c, x, y, r, col) {
    var p = [];
    for (var i = 0; i < 10; i++) { var a = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? r * 0.42 : r; p.push(x + Math.cos(a) * rr, y + Math.sin(a) * rr); }
    c.fillStyle = col; poly(c, p);
  }
  function jelly(c, x, y, s, col) {
    nib(c, col, 2 * s);
    for (var i = -2; i <= 2; i++) { c.beginPath(); c.moveTo(x + i * 5 * s, y); c.quadraticCurveTo(x + i * 5 * s + 6 * s, y + 14 * s, x + i * 5 * s, y + 28 * s); c.stroke(); }
    c.fillStyle = col; c.beginPath(); c.arc(x, y, 15 * s, Math.PI, 0); c.closePath(); c.fill();
  }
  function paintThing(c, id) {
    c.lineCap = 'round'; c.lineJoin = 'round';
    rect(c, SEA, 18, 54, 184, 248); rect(c, 'rgba(255,255,255,0.12)', 18, 54, 184, 30);
    if (id === 'jelly') {
      current(c, [96, 150, 214]);
      jelly(c, 134, 118, 2.2, 'rgba(240,190,230,0.95)');
      words(c, 'a weak swimmer', 110, 282, 16, WHITE);
    } else if (id === 'green') {
      /* tiny green drifters, with bubbles rising from them */
      c.fillStyle = '#7ad06a';
      for (var i = 0; i < 14; i++) { var gx = 36 + (i * 47) % 150, gy = 120 + (i * 37) % 110; if (i % 2) circ(c, gx, gy, 6); else c.fillRect(gx - 8, gy - 3, 16, 6); }
      c.strokeStyle = 'rgba(255,255,255,0.8)'; c.lineWidth = 2;
      [[60, 100, 5], [100, 82, 4], [150, 96, 6], [130, 70, 3]].forEach(function (b) { c.beginPath(); c.arc(b[0], b[1], b[2], 0, TAU); c.stroke(); });
      words(c, 'gives out oxygen', 110, 282, 16, WHITE);
    } else if (id === 'baby') {
      current(c, [96, 214]);
      /* a baby crab, far smaller than a grown one, in a ring that shows it big */
      nib(c, WHITE, 2.5); c.beginPath(); c.arc(128, 160, 52, 0, TAU); c.stroke();
      c.fillStyle = 'rgba(255,255,255,0.15)'; circ(c, 128, 160, 50);
      nib(c, '#f0a070', 2.5); sline(c, 128, 150, 128, 116); sline(c, 120, 168, 104, 192); sline(c, 136, 168, 152, 192);
      c.fillStyle = '#f0a070'; ell(c, 128, 160, 14, 12); ell(c, 128, 180, 6, 10);
      c.fillStyle = '#10202c'; circ(c, 122, 156, 3); circ(c, 134, 156, 3);
      c.fillStyle = '#f0a070'; circ(c, 44, 236, 2.5);
      nib(c, WHITE, 1.5); sline(c, 47, 233, 90, 196);
      words(c, 'a baby crab', 110, 282, 16, WHITE);
    } else if (id === 'krill') {
      /* krill: little pink shrimp-like animals */
      for (var k = 0; k < 5; k++) {
        var kx = 52 + (k % 3) * 56, ky = 108 + Math.floor(k / 3) * 70 + (k % 2) * 18;
        nib(c, '#f08a8a', 6); c.beginPath(); c.arc(kx, ky + 14, 18, Math.PI * 1.15, Math.PI * 1.95); c.stroke();
        nib(c, '#f08a8a', 1.5); for (var l = 0; l < 4; l++) sline(c, kx - 8 + l * 6, ky + 2, kx - 9 + l * 6, ky + 12);
        c.fillStyle = '#10202c'; circ(c, kx + 14, ky + 2, 2);
      }
      words(c, 'krill', 110, 282, 16, WHITE);
    } else if (id === 'school') {
      current(c, [92, 250]);
      for (var f = 0; f < 7; f++) fish(c, 70 + (f % 3) * 46 + (f % 2) * 12, 120 + Math.floor(f / 3) * 36, 1.1, '#f0d070', true);
      arrow(c, 180, 230, 60, 230, GOLD, 3);
      words(c, 'against the current', 110, 282, 15, WHITE);
    } else if (id === 'squid') {
      /* a squid: a long body, two fins and its arms trailing behind */
      c.fillStyle = '#e8a0b0'; c.beginPath(); c.moveTo(62, 150); c.quadraticCurveTo(120, 118, 170, 150); c.quadraticCurveTo(120, 182, 62, 150); c.fill();
      poly(c, [64, 150, 46, 132, 52, 150, 46, 168]);
      nib(c, '#e8a0b0', 3); for (var a = 0; a < 5; a++) { c.beginPath(); c.moveTo(168, 146 + a * 2); c.quadraticCurveTo(186, 140 + a * 6, 196, 136 + a * 8); c.stroke(); }
      c.fillStyle = '#10202c'; circ(c, 156, 146, 3);
      words(c, 'no backbone', 110, 282, 16, WHITE);
    } else if (id === 'turtle') {
      c.fillStyle = '#8ab06a'; ell(c, 64, 112, 26, 8); ell(c, 64, 208, 26, 8); ell(c, 156, 116, 18, 6); ell(c, 156, 204, 18, 6);
      c.fillStyle = '#8ab06a'; ell(c, 172, 160, 16, 12);
      c.fillStyle = '#5a7a3a'; ell(c, 110, 160, 52, 40);
      nib(c, '#3e5a28', 2); c.beginPath(); c.arc(110, 160, 22, 0, TAU); c.stroke(); sline(c, 110, 120, 110, 138); sline(c, 110, 182, 110, 200); sline(c, 60, 160, 88, 160); sline(c, 132, 160, 160, 160);
      c.fillStyle = '#10202c'; circ(c, 178, 156, 2.5);
      words(c, 'a sea turtle', 110, 282, 16, WHITE);
    } else if (id === 'penguin') {
      /* a penguin swimming, flippers back, with a trail of bubbles */
      c.fillStyle = '#f0a030'; poly(c, [52, 156, 38, 150, 40, 160]); poly(c, [52, 164, 38, 166, 42, 172]);
      c.fillStyle = '#1e2830'; ell(c, 104, 160, 56, 22);
      c.fillStyle = '#f4f4f4'; ell(c, 108, 168, 44, 12);
      c.fillStyle = '#2c3a44'; poly(c, [112, 160, 66, 176, 70, 182, 112, 168]);
      c.fillStyle = '#f0a030'; poly(c, [158, 154, 176, 158, 158, 162]);
      c.fillStyle = WHITE; circ(c, 146, 152, 3.5); c.fillStyle = '#10202c'; circ(c, 147, 152, 1.8);
      c.strokeStyle = 'rgba(255,255,255,0.8)'; c.lineWidth = 2; [[40, 150, 4], [30, 140, 3], [24, 162, 3]].forEach(function (b) { c.beginPath(); c.arc(b[0], b[1], b[2], 0, TAU); c.stroke(); });
      words(c, 'a bird that swims', 110, 282, 16, WHITE);
    } else if (id === 'star' || id === 'coral' || id === 'crab' || id === 'worm') {
      floor(c);
      if (id === 'star') {
        star(c, 108, 236, 30, '#f07a4a');
        c.fillStyle = '#c070c0'; ell(c, 50, 238, 12, 6); nib(c, '#e090e0', 3); for (var t = 0; t < 5; t++) sline(c, 42 + t * 4, 236, 38 + t * 6, 216);
        c.fillStyle = '#3a2a5a'; circ(c, 172, 240, 12); nib(c, '#3a2a5a', 1.5); for (var u = 0; u < 10; u++) { var ua = u * TAU / 10; sline(c, 172, 240, 172 + Math.cos(ua) * 20, 240 + Math.sin(ua) * 20); }
        words(c, 'a sea star', 110, 130, 16, WHITE);
      } else if (id === 'coral') {
        nib(c, '#f07a8a', 7);
        [[60, 256, 60, 196], [60, 222, 40, 196], [60, 212, 80, 186], [136, 256, 136, 182], [136, 216, 158, 190], [136, 230, 114, 204], [170, 256, 176, 220]].forEach(function (s) { sline(c, s[0], s[1], s[2], s[3]); });
        c.fillStyle = '#e8c070'; circ(c, 100, 240, 14);
        nib(c, '#c09a4a', 1.5); c.beginPath(); c.arc(100, 240, 9, 0, TAU); c.stroke();
        words(c, 'corals', 110, 130, 16, WHITE);
      } else if (id === 'crab') {
        crab(c, 110, 238, 1.6, '#e0603a');
        words(c, 'a grown-up crab', 110, 130, 16, WHITE);
      } else {
        /* worms in their tubes down in the mud */
        rect(c, '#8a6a4a', 18, 232, 184, 70);
        nib(c, '#5a4030', 6); c.beginPath(); c.moveTo(60, 232); c.quadraticCurveTo(60, 290, 90, 290); c.quadraticCurveTo(120, 290, 120, 232); c.stroke();
        nib(c, '#e88a8a', 4); c.beginPath(); c.moveTo(60, 226); c.quadraticCurveTo(58, 212, 66, 206); c.stroke();
        nib(c, '#5a4030', 6); c.beginPath(); c.moveTo(150, 232); c.lineTo(150, 292); c.stroke();
        nib(c, '#e88a8a', 4); c.beginPath(); c.moveTo(150, 228); c.quadraticCurveTo(156, 214, 150, 204); c.stroke();
        words(c, 'in the mud', 110, 130, 16, WHITE);
      }
    }
  }

  /* ---------- the board on the right ---------- */
  var CX = 308, CY = 200, BG = '#0c2a44';
  var IX = { plank: 252, nek: 308, ben: 364 }, IY = 86;
  var BX = 222, BW = 172, BT = 138, BB = 270, FY = 250;
  function sign(c, k, x, y, col) {
    col = col || '#d8e4ec';
    c.fillStyle = col;
    if (k === 'plank') { circ(c, x - 7, y + 4, 3); circ(c, x + 6, y - 5, 3.5); circ(c, x + 5, y + 7, 2.5); circ(c, x - 3, y - 6, 2); return; }
    if (k === 'nek') { fish(c, x + 2, y, 0.8, col, false); return; }
    rect(c, col, x - 12, y + 6, 24, 3); c.beginPath(); c.arc(x, y + 6, 7, Math.PI, 0); c.fill();
  }
  function board(c, C, e, t) {
    GG.dr.signs(c, SLT, 'screen-sealife', BG, 0.6, function (e2) {
      KINDS.forEach(function (K) { sign(e2, K.id, IX[K.id], IY); });
      e2.globalAlpha = 1;
      rect(e2, '#1e5a86', BX, BT, BW, BB - BT); rect(e2, '#b8a070', BX, FY, BW, BB - FY);
      for (var i = 0; i < 3; i++) arrow(e2, BX + 16 + (i % 2) * 40, BT + 26 + i * 36, BX + 56 + (i % 2) * 40, BT + 26 + i * 36, 'rgba(255,255,255,0.35)', 2);
    });
    if (e <= 0) return;
    var k = C.k, g = ease(clamp((e - 0.1) / 0.4, 0, 1)), d = clamp((e - 0.55) / 0.3, 0, 1), i;
    c.globalAlpha = clamp(e * 3, 0, 1); nib(c, GOLD, 3); c.beginPath(); c.arc(IX[k], IY, 21, 0, TAU); c.stroke();
    c.save(); c.beginPath(); c.rect(BX, BT, BW, BB - BT); c.clip();
    c.globalAlpha = g;
    if (k === 'plank') {
      /* gold specks and a little gold jellyfish drift along with the current */
      for (i = 0; i < 6; i++) { var px = BX + ((t * 26 + i * 31) % BW), py = BT + 20 + (i * 23) % 86 + Math.sin(t * 2 + i) * 4; c.fillStyle = GOLD; circ(c, px, py, 2.5); }
      jelly(c, BX + ((t * 22 + 40) % (BW + 40)) - 20, BT + 46 + Math.sin(t * 1.6) * 6, 0.9, GOLD);
    } else if (k === 'nek') {
      /* a gold fish swims against the current */
      fish(c, BX + BW + 20 - ((t * 40) % (BW + 40)), BT + 60 + Math.sin(t * 3) * 3, 1.5, GOLD, true);
    } else {
      /* a gold sea star on the sea floor glows */
      c.globalAlpha = g * (0.75 + 0.25 * Math.sin(t * 4));
      star(c, CX, FY + 6, 16, GOLD);
    }
    c.restore();
    c.globalAlpha = d;
    c.font = '800 15px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = GOLD;
    c.fillText(SAY[k], CX, 282);
    c.fillStyle = '#dce8f0'; c.fillText(kindOf(k).name.toLowerCase(), CX, 122);
    c.globalAlpha = 1;
  }
  var SAY = { plank: 'drifts with the water', nek: 'swims where it wants', ben: 'lives on the sea floor' };

  /* the key at the side: the three signs */
  function icon(c, id, x, y) {
    rect(c, BG, x - 16, y - 16, 32, 32);
    sign(c, id, x, y);
  }
  var effect = GG.dr.keyFx('Which kind', KINDS, icon);

  /* ------------------------------------------------------------------ */
  var SLT = GG.SeaLife = GG.dr.kit('sealife', CARDS, KINDS, QS, RUN, HOLD, PER_DAY), order = SLT.order, cardOf = SLT.cardOf, kindOf = SLT.kindOf;
  GG.pickTable(SLT, {
    key: 'sealife', pre: 'nk', per: PER_DAY, order: order, qs: QS, facts: GG.SEA_LIFE_FACTS, next: 'nextCard',
    intro: 'Sea life can be sorted by how it lives. Plankton drift with the tides and currents, nekton swim strongly enough to go where they want, and benthos live on or in the sea floor.',
    q: 'Is it plankton, nekton or benthos?',
    run: 'Watch the sea\u2026', more: 'And a question about sea life:',
    at: 'the sea board'
  });
  GG.tableBase(SLT, { label: ['SEA', 'sea board'], prompt: ['Tap to find out how sea life lives', 'Tap to look at today\u2019s sea cards'], spot: [190, -1180, 300, 10, true, 2], key: 'sealife', pre: 'nk', hint: 'Near here there is a sea board. Is each card about plankton, nekton or benthos?', wait: WAIT, qs: QS, cw: CW, ch: CH,
    /* a little slice of sea on a dark board, on a stand. Painted once */
    sprite: [50, 54, function (c) {
      GG.dr.stand(c);
      c.fillStyle = BG; c.fillRect(-18, -46, 36, 30);
      c.fillStyle = '#2a76a8'; c.fillRect(-15, -43, 30, 20);
      c.fillStyle = '#c8b07a'; c.fillRect(-15, -27, 30, 4);
      c.fillStyle = '#ffd84a'; c.beginPath(); c.ellipse(-2, -36, 6, 3, 0, 0, Math.PI * 2); c.fill();
      c.beginPath(); c.moveTo(3, -36); c.lineTo(8, -39); c.lineTo(8, -33); c.closePath(); c.fill();
    }], draw: ['nk-stage', GG.dr.scene(SLT, 'screen-sealife', BG, '#e2e6ea', '#f2f4f6', '#e2e6ea', paintThing, board, label, SAY), effect, cardOf, order, kindOf, RUN, HOLD, 508, true] });
})(window.GG = window.GG || {});
