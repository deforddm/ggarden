/* Guin's Garden - v1.269: Shelf, slope or abyssal plain?

   A sea floor board: on the left of the card, a picture of something about
   one part of the sea floor, like sunlight reaching the sand near the
   coast, a deep canyon or a floor flatter than anywhere on land; on the
   right, a dark board with the sea floor drawn from the side, from the
   coast out to the deep ocean, and three little signs along the top. Each
   day three cards come up, one at a time, out of twelve, and she says
   which part it is. Then that part of the sea floor glows gold while a
   little gold submarine glides along it.
   Every fact was checked (December 2026):
   - NOAA, "Ocean floor features": the continental shelf is usually less
     than a few hundred feet deep, narrow or nearly nonexistent in some
     places and hundreds of miles wide in others; the waters along it are
     usually productive, from light and nutrients; from the shelf you would
     descend the steep continental slope to the abyssal plain; abyssal
     plains lie at depths of over 10,000 feet and are the largest habitat
     on Earth; sunlight does not reach their floor.
   - NOAA National Marine Sanctuaries, "What are deep-sea canyons,
     seamounts, and continental slopes?": the continental slope forms the
     steep transition between the shallow continental shelf and the abyssal
     plain; canyons cut into the edges of continents; submarine canyons and
     steep slopes harbour deep-sea corals and sponges, which live on rocky
     slopes and canyon walls; deep-sea canyons serve as migration corridors
     for whales.
   - NOAA's Sanctuary Integrated Monitoring Network, "Submarine canyons"
     (Monterey Bay): Monterey Canyon is 470 km long, with as much as 1,700
     metres from rim to floor, similar in size to the Grand Canyon.
   - University of Texas Marine Science Institute, "Abyssal plains":
     the flattest places on Earth, their slopes less than one foot in a
     thousand; topped with sediments up to thousands of feet thick, most
     washed off the continents and carried down by dense currents; most
     common in the Atlantic, as deep trenches round the Pacific trap most
     of the sediment first; no light, and water near freezing.
   - EBSCO Research Starters, "Continental shelf and slope": the shelf is on
     average 65 km wide and was dry land in the ice ages, when the sea was
     much lower; the slope's average angle is 4 degrees; it is cut by
     canyons, some rivalling the Grand Canyon in size.
   Sparkles: 1 for each day's three, 1 more when all three were right, and
   1 for each of eight questions answered (one a day, after the three).
   Saved: Save.data.seafloor = { days, right (days with all three right),
   best, day, got (that day's answers: card id -> kind id), gotDay, q,
   qDay, qId, hinted }. */
(function (GG) {
  'use strict';
  var label = GG.dr.pillFn('rgba(8,22,36,0.84)');
  var rect = GG.dr.rect, nib = GG.dr.nib, sline = GG.dr.sline;
  /* a filled shape from a list of [x, y] corners */
  var poly = function (c, P) { GG.dr.poly(c, [].concat.apply([], P)); };
  var clamp = GG.dr.clamp, ease = GG.dr.ease, circ = GG.dr.circ, ell = GG.dr.ell;
  var words = GG.dr.words, arrow = GG.dr.arrowP;
  var WAIT = 5925;
  var CW = 600, CH = 400;
  var PER_DAY = 3;
  var KINDS = [
    { id: 'shelf', name: 'Shelf', short: 'Shelf', secret: 'Shallow and sunlit' },
    { id: 'slope', name: 'Slope', short: 'Slope', secret: 'The steep drop' },
    { id: 'plain', name: 'Abyssal plain', short: 'Abyssal plain', secret: 'Deep and flat' }
  ];
  var CARDS = [
    { id: 'shallow', k: 'shelf', name: 'A few hundred feet', ask: 'The edge of a continent, under the sea, usually less than a few hundred feet deep.',
      says: 'Shelf! The continental shelf is usually less than a few hundred feet deep.' },
    { id: 'dry', k: 'shelf', name: 'Dry in the ice age', ask: 'In the ice ages, when the sea was much lower, this part of the sea floor was dry land.',
      says: 'Shelf! In the ice ages, much of the continental shelf was dry land.' },
    { id: 'wide', k: 'shelf', name: 'About 65 km wide', ask: 'On average it reaches about 65 km out from the coast before the sea floor drops away.',
      says: 'Shelf! On average the continental shelf is about 65 km wide.' },
    { id: 'lively', k: 'shelf', name: 'Full of life', ask: 'Light reaches all the way down through the water here, so it is full of life.',
      says: 'Shelf! Light reaches down to the shelf, so its waters are full of life.' },
    { id: 'steep', k: 'slope', name: 'Shallow to deep', ask: 'The steep drop from the shallow edge of the land down to the deep, flat sea floor.',
      says: 'Slope! The continental slope drops steeply down to the deep sea floor.' },
    { id: 'canyon', k: 'slope', name: 'Grand Canyon size', ask: 'Cut by underwater canyons, some as big as the Grand Canyon.',
      says: 'Slope! Canyons as big as the Grand Canyon cut into the continental slope.' },
    { id: 'corals', k: 'slope', name: 'Corals on the rocks', ask: 'Cold-water corals and sponges cling to the rocky walls of its deep canyons.',
      says: 'Slope! Deep-sea corals and sponges live on its rocky walls.' },
    { id: 'whales', k: 'slope', name: 'A whale highway', ask: 'Whales travel along the deep canyons that cut into it.',
      says: 'Slope! Whales travel along the canyons cut into the continental slope.' },
    { id: 'flat', k: 'plain', name: 'The flattest place', ask: 'Flatter than anywhere else on Earth: less than one foot of drop in a thousand feet.',
      says: 'Abyssal plain! Abyssal plains are the flattest places on Earth.' },
    { id: 'mud', k: 'plain', name: 'Thick, thick mud', ask: 'Covered in mud that can be thousands of feet thick, most of it washed off the land.',
      says: 'Abyssal plain! Its mud can be thousands of feet thick.' },
    { id: 'biggest', k: 'plain', name: 'The biggest home', ask: 'More than 10,000 feet down, it is the largest habitat on Earth.',
      says: 'Abyssal plain! Abyssal plains are the largest habitat on Earth.' },
    { id: 'atlantic', k: 'plain', name: 'Mostly Atlantic', ask: 'Most common in the Atlantic. In the Pacific, deep trenches catch the mud before it can spread out.',
      says: 'Abyssal plain! Abyssal plains are most common in the Atlantic Ocean.' }
  ];
  var RUN = 3.6, HOLD = 2.4;
  var QS = [
    { id: 'order', q: 'Heading out from the beach into the deep ocean, which comes first?',
      opts: ['The shelf', 'The slope', 'The abyssal plain'], right: 0,
      why: 'The shelf is the shallow edge of the land. Then the slope drops steeply down to the abyssal plain.' },
    { id: 'monterey', q: 'Monterey Canyon, off California, cuts into the sea floor. Which canyon is it about as big as?',
      opts: ['The Grand Canyon', 'A garden ditch', 'A crack in a pavement'], right: 0,
      why: 'Monterey Canyon is 470 km long and up to 1,700 metres deep from rim to floor, about the size of the Grand Canyon.' },
    { id: 'ice', q: 'Why was the shelf dry land in the ice ages?',
      opts: ['The sea was lower, with so much water held in ice', 'The land floated up', 'The sea dried up in a hot summer'], right: 0,
      why: 'In the ice ages the sea was much lower, and much of the shelf was dry land.' },
    { id: 'degrees', q: 'On average, how steep is the continental slope?',
      opts: ['About 4 degrees', 'About 45 degrees', 'Straight down, like a wall'], right: 0,
      why: 'On average the slope is only about 4 degrees, but that is much steeper than the shelf above it.' },
    { id: 'mud', q: 'Where does most of the mud on an abyssal plain come from?',
      opts: ['It washes off the land', 'It falls from the Moon', 'It is made by the deep cold'], right: 0,
      why: 'Most of it washes off the continents and is carried down by heavy currents.' },
    { id: 'atlantic', q: 'Which ocean has the most abyssal plains?',
      opts: ['The Atlantic', 'The Pacific', 'The Arctic'], right: 0,
      why: 'Abyssal plains are most common in the Atlantic. In the Pacific, deep trenches catch most of the mud first.' },
    { id: 'flat', q: 'How flat are the abyssal plains?',
      opts: ['The flattest places on Earth', 'As bumpy as a mountain range', 'They tilt like a ramp'], right: 0,
      why: 'They are the flattest places on Earth, with less than a foot of drop in a thousand feet.' },
    { id: 'width', q: 'About how wide is the continental shelf, on average?',
      opts: ['About 65 km', 'About 6 metres', 'About 6,500 km'], right: 0,
      why: 'On average the shelf is about 65 km wide. In some places it is hardly there, and in others it goes on for hundreds of miles.' }
  ];
  GG.SEA_FLOOR_FACTS = [
    'Out from the coast, the sea floor has three main parts: the shallow continental shelf, the steep continental slope and the deep abyssal plain.',
    'The continental shelf is the edge of a continent, under the sea. It is usually less than a few hundred feet deep.',
    'On average the continental shelf is about 65 km wide. In some places it is hardly there at all, and in others it goes on for hundreds of miles.',
    'Light reaches down through the shallow water over the shelf, so it is full of life.',
    'In the ice ages the sea was much lower, and much of the continental shelf was dry land.',
    'The continental slope is the steep drop from the shelf down to the deep sea floor. Some of the canyons cut into it are as big as the Grand Canyon.',
    'Cold-water corals and sponges live on the rocky walls of deep-sea canyons, and whales travel along the canyons.',
    'Abyssal plains lie more than 10,000 feet down. Together they are the largest habitat on Earth.',
    'Abyssal plains are the flattest places on Earth. Sunlight never reaches them, and the water there is near freezing.',
    'The mud on the abyssal plains can be thousands of feet thick. Most of it washed off the continents.'
  ];

  /* ---------- the pictures on the left, painted once ---------- */
  var TAU = Math.PI * 2, GOLD = '#ffd84a', WHITE = '#ffffff', INK = '#2a2210';
  var SKY = '#9ad0f0', SEA = '#3a8ac8', SEA2 = '#1c5a8e', DEEP = '#0c2438', SAND = '#d8c08a', ROCK = '#6a5236', ROCK2 = '#4a3a26', LAND = '#5a9a4a';
  /* the sea floor from the side: water to the bottom, then the ground along pts, sand on top of rock */
  function ground(c, pts, sea) {
    rect(c, sea, 18, 54, 184, 248);
    var p = pts.concat([[202, 302], [18, 302]]);
    c.fillStyle = ROCK; poly(c, p);
    nib(c, SAND, 6); c.beginPath(); c.moveTo(pts[0][0], pts[0][1]); for (var i = 1; i < pts.length; i++) c.lineTo(pts[i][0], pts[i][1]); c.stroke();
  }
  function rays(c, xs, y0, y1) { nib(c, 'rgba(255,240,170,0.35)', 6); xs.forEach(function (x) { sline(c, x, y0, x - 14, y1); }); }
  function fish(c, x, y, s, col) { c.fillStyle = col; ell(c, x, y, 9 * s, 4.5 * s); poly(c, [[x + 7 * s, y], [x + 14 * s, y - 5 * s], [x + 14 * s, y + 5 * s]]); }
  function sub(c, x, y, col) {
    c.fillStyle = col; ell(c, x, y, 9, 4.5); c.fillRect(x - 2, y - 8, 5, 4);
    c.fillStyle = 'rgba(10,30,50,0.85)'; circ(c, x - 3, y, 1.6); circ(c, x + 2, y, 1.6);
  }
  function paintThing(c, id) {
    c.lineCap = 'round'; c.lineJoin = 'round';
    var X = 110;
    if (id === 'shallow') {
      ground(c, [[18, 112], [52, 150], [202, 170]], SEA);
      rect(c, SKY, 18, 54, 184, 46); rect(c, LAND, 18, 92, 40, 20);
      c.fillStyle = '#ffd040'; circ(c, 176, 74, 12);
      rays(c, [120, 150, 180, 202], 100, 150);
      nib(c, WHITE, 2.5); arrow(c, 150, 104, 150, 158, WHITE, 2.5);
      words(c, 'near the coast', X, 282, 15, WHITE);
    } else if (id === 'dry') {
      rect(c, '#c8dcea', 18, 54, 184, 248);
      c.fillStyle = '#f4f8fc'; poly(c, [[18, 100], [44, 78], [70, 96], [70, 130], [18, 130]]);
      c.fillStyle = '#6a8a5a'; poly(c, [[18, 130], [150, 136], [176, 220], [202, 226], [202, 302], [18, 302]]);
      c.fillStyle = SEA; poly(c, [[150, 150], [202, 150], [202, 226], [176, 220], [154, 150]]);
      c.fillStyle = '#5a4026'; c.fillRect(98, 122, 4, 12);
      c.fillStyle = '#3a6a3a'; poly(c, [[100, 104], [89, 126], [111, 126]]); poly(c, [[124, 112], [116, 130], [132, 130]]); c.fillStyle = '#5a4026'; c.fillRect(122, 129, 4, 6);
      nib(c, WHITE, 2); c.setLineDash([6, 6]); sline(c, 18, 100, 202, 100); c.setLineDash([]);
      words(c, 'the sea today', 116, 90, 15, '#1c3a5a');
      words(c, 'once dry land', X, 282, 15, WHITE);
    } else if (id === 'wide') {
      rect(c, DEEP, 18, 54, 184, 248);
      c.fillStyle = '#4aa0d8'; poly(c, [[18, 54], [150, 54], [138, 120], [154, 190], [140, 262], [18, 262]]);
      c.fillStyle = LAND; poly(c, [[18, 54], [70, 54], [60, 120], [74, 190], [62, 262], [18, 262]]);
      arrow(c, 76, 160, 140, 160, WHITE, 3); arrow(c, 140, 160, 76, 160, WHITE, 3);
      words(c, '65 km', 106, 140, 16, '#0c2438');
      words(c, 'on average', X, 282, 15, WHITE);
    } else if (id === 'lively') {
      ground(c, [[18, 236], [202, 244]], '#3a96d0');
      rays(c, [50, 92, 134, 176], 54, 236);
      nib(c, '#3a8a3a', 5);
      [40, 66, 170].forEach(function (x, i) { c.beginPath(); c.moveTo(x, 238); c.quadraticCurveTo(x - 10, 200 - i * 6, x + 2, 170 - i * 10); c.quadraticCurveTo(x + 12, 140, x + 2, 110 + i * 8); c.stroke(); });
      fish(c, 110, 140, 1.2, '#ffb040'); fish(c, 140, 186, 1, '#ffe070'); fish(c, 96, 200, 0.9, '#ff8a5a');
      c.fillStyle = '#e8604a'; poly(c, [[120, 222], [124, 232], [134, 232], [126, 238], [130, 248], [120, 242], [110, 248], [114, 238], [106, 232], [116, 232]]);
      words(c, 'busy with life', X, 282, 15, WHITE);
    } else if (id === 'steep') {
      ground(c, [[18, 104], [72, 112], [128, 236], [202, 242]], DEEP);
      rect(c, '#2a6aa0', 18, 54, 184, 30);
      arrow(c, 84, 126, 124, 214, GOLD, 4);
      words(c, 'down, down, down', X, 282, 15, WHITE);
    } else if (id === 'canyon') {
      rect(c, DEEP, 18, 54, 184, 248);
      c.fillStyle = ROCK; poly(c, [[18, 90], [86, 90], [110, 240], [134, 90], [202, 90], [202, 302], [18, 302]]);
      c.fillStyle = ROCK2; poly(c, [[86, 90], [110, 240], [98, 90]]); poly(c, [[134, 90], [110, 240], [122, 90]]);
      nib(c, SAND, 5); sline(c, 18, 90, 86, 90); sline(c, 134, 90, 202, 90);
      words(c, 'cut deep', X, 282, 15, WHITE);
    } else if (id === 'corals') {
      rect(c, DEEP, 18, 54, 184, 248);
      c.fillStyle = ROCK; poly(c, [[18, 54], [96, 54], [120, 150], [104, 230], [130, 302], [18, 302]]);
      nib(c, '#f08a6a', 4);
      [[108, 110], [112, 176], [120, 250]].forEach(function (p) { sline(c, p[0], p[1], p[0] + 22, p[1] - 12); sline(c, p[0] + 10, p[1] - 6, p[0] + 16, p[1] - 22); sline(c, p[0] + 18, p[1] - 10, p[0] + 30, p[1] - 6); });
      c.fillStyle = '#f0c040'; c.beginPath(); c.moveTo(100, 214); c.lineTo(122, 214); c.lineTo(118, 190); c.lineTo(104, 190); c.closePath(); c.fill();
      c.fillStyle = ROCK2; ell(c, 111, 191, 7, 2.5);
      words(c, 'cold-water corals', X, 282, 15, WHITE);
    } else if (id === 'whales') {
      rect(c, '#123a5a', 18, 54, 184, 248);
      c.fillStyle = ROCK; poly(c, [[18, 54], [52, 54], [66, 302], [18, 302]]); poly(c, [[202, 54], [168, 54], [154, 302], [202, 302]]);
      c.fillStyle = '#8a9aa8'; ell(c, 110, 168, 34, 13); poly(c, [[80, 168], [62, 154], [66, 168], [62, 182]]);
      c.fillStyle = '#c8d4dc'; ell(c, 116, 176, 22, 5);
      c.fillStyle = '#123a5a'; circ(c, 132, 164, 2);
      words(c, 'whales pass by', X, 282, 15, WHITE);
    } else if (id === 'flat') {
      ground(c, [[18, 210], [202, 210]], DEEP);
      c.fillStyle = '#e8e4d0'; c.fillRect(46, 186, 128, 18); nib(c, '#8a8470', 2); c.strokeRect(46, 186, 128, 18);
      c.fillStyle = '#b8e070'; c.fillRect(96, 189, 28, 12); c.fillStyle = WHITE; ell(c, 110, 195, 6, 4);
      nib(c, '#5a5440', 2); sline(c, 100, 189, 100, 201); sline(c, 120, 189, 120, 201);
      words(c, '1 foot in 1,000', X, 282, 15, WHITE);
    } else if (id === 'mud') {
      rect(c, DEEP, 18, 54, 184, 248);
      var L = ['#8a7a60', '#9a8a6a', '#7a6a52', '#a8966e', '#8a7656', '#9c8a66'];
      for (var i = 0; i < 6; i++) rect(c, L[i], 18, 140 + i * 20, 184, 20);
      c.fillStyle = 'rgba(220,210,180,0.7)'; for (var j = 0; j < 14; j++) circ(c, 30 + (j * 53) % 160, 70 + (j * 29) % 60, 1.8);
      arrow(c, 182, 146, 182, 254, WHITE, 3); arrow(c, 182, 254, 182, 146, WHITE, 3);
      words(c, 'thousands of feet', X, 282, 15, WHITE);
    } else if (id === 'biggest') {
      ground(c, [[18, 236], [60, 234], [120, 237], [202, 235]], '#06121e');
      c.fillStyle = 'rgba(255,240,170,0.18)'; poly(c, [[104, 152], [60, 234], [128, 234]]);
      sub(c, 110, 148, GOLD);
      c.fillStyle = '#c87a6a'; ell(c, 150, 230, 10, 4);
      words(c, 'over 10,000 feet', X, 100, 15, '#a8c8e8');
      words(c, 'a huge home', X, 282, 15, WHITE);
    } else {
      rect(c, SEA2, 18, 54, 184, 248);
      c.fillStyle = LAND; poly(c, [[18, 54], [64, 54], [70, 110], [52, 150], [74, 210], [60, 302], [18, 302]]);
      poly(c, [[202, 54], [150, 54], [140, 100], [164, 140], [150, 200], [176, 260], [202, 302]]);
      c.fillStyle = 'rgba(160,210,240,0.35)'; ell(c, 106, 128, 22, 14); ell(c, 112, 210, 24, 16);
      words(c, 'Atlantic', 108, 170, 15, WHITE);
      words(c, 'most of them', X, 282, 15, WHITE);
    }
  }

  /* ---------- the board on the right ---------- */
  var CX = 308, CY = 206, BG = '#0c2438';
  var IX = { shelf: 252, slope: 308, plain: 364 }, IY = 86;
  var PROF = [[222, 138], [236, 150], [290, 162], [318, 240], [394, 242]];
  var SEG = { shelf: [1, 2], slope: [2, 3], plain: [3, 4] };
  function sign(c, k, x, y) {
    c.save(); c.beginPath(); c.arc(x, y, 11, 0, TAU); c.clip();
    c.fillStyle = k === 'shelf' ? '#5ab0e0' : k === 'slope' ? '#2a76b0' : '#123a5a'; c.fillRect(x - 11, y - 11, 22, 22);
    c.fillStyle = SAND;
    if (k === 'shelf') { poly(c, [[x - 11, y - 4], [x + 11, y + 1], [x + 11, y + 11], [x - 11, y + 11]]); c.fillStyle = '#ffe070'; circ(c, x + 5, y - 6, 2.5); }
    else if (k === 'slope') poly(c, [[x - 11, y - 6], [x - 4, y - 5], [x + 4, y + 6], [x + 11, y + 7], [x + 11, y + 11], [x - 11, y + 11]]);
    else poly(c, [[x - 11, y + 6], [x + 11, y + 6], [x + 11, y + 11], [x - 11, y + 11]]);
    c.restore();
    nib(c, '#d8e4ec', 1.5); c.beginPath(); c.arc(x, y, 11, 0, TAU); c.stroke();
  }
  function board(c, C, e, t) {
    GG.dr.signs(c, SFT, 'screen-seafloor', BG, 0.6, function (e2) {
      KINDS.forEach(function (K) { sign(e2, K.id, IX[K.id], IY); });
      e2.globalAlpha = 1;
      e2.save(); e2.beginPath(); e2.rect(222, 136, 172, 136); e2.clip();
      e2.fillStyle = '#2a5a80'; e2.fillRect(222, 146, 172, 40);
      e2.fillStyle = '#163a58'; e2.fillRect(222, 186, 172, 86);
      e2.fillStyle = '#7ab0d8'; e2.fillRect(222, 136, 172, 10);
      e2.fillStyle = ROCK; poly(e2, PROF.concat([[394, 272], [222, 272]]));
      e2.fillStyle = LAND; poly(e2, [[222, 136], [236, 136], [236, 150], [222, 140]]);
      nib(e2, SAND, 3); e2.beginPath(); e2.moveTo(PROF[1][0], PROF[1][1]); for (var i = 2; i < PROF.length; i++) e2.lineTo(PROF[i][0], PROF[i][1]); e2.stroke();
      e2.restore();
    });
    if (e <= 0) return;
    var k = C.k, g = ease(clamp((e - 0.1) / 0.4, 0, 1)), d = clamp((e - 0.55) / 0.3, 0, 1);
    c.globalAlpha = clamp(e * 3, 0, 1); nib(c, GOLD, 3); c.beginPath(); c.arc(IX[k], IY, 15, 0, TAU); c.stroke();
    /* that part of the floor glows gold, and a little gold submarine glides along it */
    var a = PROF[SEG[k][0]], b = PROF[SEG[k][1]];
    c.globalAlpha = g;
    nib(c, GOLD, 5); sline(c, a[0], a[1], b[0], b[1]);
    var u = 0.5 + 0.4 * Math.sin(t * 0.9);
    sub(c, a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u - 12, GOLD);
    c.globalAlpha = d;
    c.font = '800 15px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = GOLD;
    c.fillText(SAY[k], CX, 282);
    c.fillStyle = '#e4e2f4'; c.fillText(kindOf(k).name.toLowerCase(), CX, 122);
    c.globalAlpha = 1;
  }
  var SAY = { shelf: 'shallow and sunlit', slope: 'the steep drop', plain: 'deep and flat' };

  /* the key at the side: the three signs */
  function icon(c, id, x, y) {
    rect(c, BG, x - 16, y - 16, 32, 32);
    sign(c, id, x, y);
  }
  var effect = GG.dr.keyFx('Which part', KINDS, icon);

  /* ------------------------------------------------------------------ */
  var SFT = GG.SeaFloor = GG.dr.kit('seafloor', CARDS, KINDS, QS, RUN, HOLD, PER_DAY), order = SFT.order, cardOf = SFT.cardOf, kindOf = SFT.kindOf;
  GG.pickTable(SFT, {
    key: 'seafloor', pre: 'sf', per: PER_DAY, order: order, qs: QS, facts: GG.SEA_FLOOR_FACTS, next: 'nextCard',
    intro: 'Out from the coast, the sea floor has three main parts. The shelf is the shallow edge of the land, the slope drops steeply down, and the abyssal plain is the deep, flat floor of the ocean.',
    q: 'Is it the shelf, the slope or the abyssal plain?',
    run: 'Watch the sea floor\u2026', more: 'And a question about the sea floor:',
    at: 'the sea floor board'
  });
  GG.tableBase(SFT, { label: ['SEA FLOOR', 'sea floor board'], prompt: ['Tap to find out about the sea floor', 'Tap to look at today\u2019s sea floor cards'], spot: [196, -1180, 300, 10, true, 2], key: 'seafloor', pre: 'sf', hint: 'Near here there is a sea floor board. Is each card about the shelf, the slope or the abyssal plain?', wait: WAIT, qs: QS, cw: CW, ch: CH,
    /* the sea floor from the side on a dark board, on a stand. Painted once */
    sprite: [50, 54, function (c) {
      GG.dr.stand(c);
      c.fillStyle = '#163a58'; c.fillRect(-18, -46, 36, 30);
      c.fillStyle = '#7ab0d8'; c.fillRect(-18, -46, 36, 4);
      c.fillStyle = '#d8c08a'; c.beginPath(); c.moveTo(-18, -40); c.lineTo(-6, -37); c.lineTo(2, -22); c.lineTo(18, -21); c.lineTo(18, -16); c.lineTo(-18, -16); c.closePath(); c.fill();
    }], draw: ['sf-stage', GG.dr.scene(SFT, 'screen-seafloor', BG, '#e2e6ea', '#f2f4f6', '#e2e6ea', paintThing, board, label, SAY), effect, cardOf, order, kindOf, RUN, HOLD, 508, true] });
})(window.GG = window.GG || {});
