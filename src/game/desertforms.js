/* Guin's Garden - v1.354: Playa, alluvial fan, inselberg or arroyo?

   A drylands board: on the left of the card, a picture about one of four
   shapes of the land in deserts: a playa (the flat, dry floor of a lake
   that comes and goes), an alluvial fan (sand and stones spread out by a
   mountain stream), an inselberg (a lone, steep hill standing up from a
   plain) or an arroyo (a stream bed that is dry most of the time); on the
   right, four little windows, where the card's one lights up in gold and
   comes to life. Each day three cards come up, one at a time, out of
   twelve, and she says which it is. The landscape boards have the kinds
   of desert, dune shapes, mesas, buttes and hoodoos, but not these.
   Checked (December 2026):
   - National Park Service, "Arid and Semi-arid Region Landforms": playas
     are shallow, short-lived lakes that form where water drains into
     basins with no outlet to the sea, and are among the flattest
     landforms in the world; alluvial fans are fan-shaped piles of
     sediment where a rapidly flowing mountain stream enters an open
     valley, and as the stream migrates back and forth the sediment builds
     a fan; bajadas are aprons of rocky debris where alluvial fans join to
     form a ramp, partly burying the range front in its own sediment; an
     inselberg is an isolated, steep-sided knob or hill that rises
     abruptly from a lowland, an erosional remnant of resistant rock that
     remained as the land round it eroded away; arroyos or washes are dry
     stream beds that fill for a while during rain storms.
   - US Geological Survey, "Deserts: Geology and Resources" (desert
     features): more than a hundred playas in North American deserts, most
     relics of large lakes of the last Ice Age about 12,000 years ago;
     space shuttles land on Rogers Lake Playa at Edwards Air Force Base,
     California; normally dry stream channels, called arroyos or wadis,
     can quickly fill after heavy rains.
   - National Park Service, "Mystery Solved": on the Racetrack, a playa in
     California, a shallow pond freezes into thin ice that breaks into
     panels on sunny days, and light winds push the panels, which shove
     the rocks along, a few metres a minute, leaving trails in the soft
     mud; first seen happening in December 2013.
   - NASA's Jet Propulsion Laboratory, "River fans on Earth and Mars": a
     fan in Gale Crater on Mars, near where the Curiosity rover landed,
     built by about 24 old channels that carried sediment down.
   - Merriam-Webster: playa is Spanish, literally beach; inselberg is
     German, from Insel island and Berg mountain; arroyo, borrowed from
     Spanish, is a watercourse in a dry region and a water-carved channel;
     a wadi is the bed of a stream in south-west Asia and North Africa
     that is usually dry except in the rainy season.
   - IUGS Geoheritage, "Uluru inselberg": Uluru is a massive inselberg, or
     island mountain, of bedded sandstone (arkose), some 550 million years
     old (the landmarks board has Uluru in the middle of Australia).
   Sparkles: 1 for each day's three, 1 more when all three were right, and
   1 for each of eight questions answered (one a day, after the three).
   Saved: Save.data.desertforms = { days, right (days with all three
   right), best, day, got (that day's answers: card id -> kind id), gotDay,
   q, qDay, qId, hinted }. */
(function (GG) {
  'use strict';
  var label = GG.dr.pillFn('rgba(42,28,20,0.84)');
  var rect = GG.dr.rect, nib = GG.dr.nib, sline = GG.dr.sline;
  var clamp = GG.dr.clamp, ease = GG.dr.ease, circ = GG.dr.circ;
  var WAIT = 8475;
  var CW = 600, CH = 400;
  var PER_DAY = 3;
  var KINDS = [
    { id: 'pla', name: 'Playa', short: 'Playa', secret: 'A dry lake bed' },
    { id: 'fan', name: 'Alluvial fan', short: 'Alluvial fan', secret: 'Dropped by a stream' },
    { id: 'ins', name: 'Inselberg', short: 'Inselberg', secret: 'A lone steep hill' },
    { id: 'arr', name: 'Arroyo', short: 'Arroyo', secret: 'A dry stream bed' }
  ];
  var CARDS = [
    { id: 'flat', k: 'pla', name: 'Flat as can be', ask: 'It is one of the flattest kinds of land anywhere in the world.',
      says: 'Playa! After rain, it can turn into a shallow lake for a while.' },
    { id: 'stones', k: 'pla', name: 'Sailing stones', ask: 'On one in California, rocks slide slowly across it, pushed along by thin sheets of ice and a light wind.',
      says: 'Playa! The rocks leave long trails in the soft mud behind them.' },
    { id: 'shuttle', k: 'pla', name: 'Home from space', ask: 'Space shuttles coming home from space have landed on a big one in California.',
      says: 'Playa! It is called Rogers Lake, and it is dry most of the time.' },
    { id: 'spread', k: 'fan', name: 'Out of the canyon', ask: 'Where a fast mountain stream comes out onto a flat valley, it drops its sand and stones in a wide, spreading shape.',
      says: 'Alluvial fan! As the stream swings back and forth, the pile slowly grows.' },
    { id: 'ramp', k: 'fan', name: 'Joined in a row', ask: 'When lots of them join up along the foot of the mountains, they make a long ramp called a bajada.',
      says: 'Alluvial fan! The ramp slowly buries the bottom of the mountains.' },
    { id: 'mars', k: 'fan', name: 'On Mars too', ask: 'Scientists found one in a crater on Mars, built long ago by about 24 little channels.',
      says: 'Alluvial fan! It shows that water once flowed there, carrying gravel down.' },
    { id: 'island', k: 'ins', name: 'Island mountain', ask: 'Its name is German for island mountain, because it stands alone, like an island in a sea of flat land.',
      says: 'Inselberg! Its sides rise steeply from the plain around it.' },
    { id: 'left', k: 'ins', name: 'Left standing', ask: 'It is hard rock that was left standing while the land all round it was worn away.',
      says: 'Inselberg! Softer rock wears away faster than hard rock.' },
    { id: 'uluru', k: 'ins', name: 'In Australia', ask: 'Uluru, the huge rock in the middle of Australia, is a famous one.',
      says: 'Inselberg! It is made of a kind of sandstone about 550 million years old.' },
    { id: 'dry', k: 'arr', name: 'Dry most days', ask: 'It is a channel in the desert where a stream sometimes flows, but most of the time it is dry.',
      says: 'Arroyo! The word comes from Spanish.' },
    { id: 'rain', k: 'arr', name: 'After a storm', ask: 'When heavy rain comes, it can quickly fill with rushing water, then dry out again.',
      says: 'Arroyo! The water carves it deeper and wider.' },
    { id: 'names', k: 'arr', name: 'Wash or wadi', ask: 'It is also called a wash, and in North Africa and Arabia it is called a wadi.',
      says: 'Arroyo! People in many dry lands have a word for it.' }
  ];
  var RUN = 3.6, HOLD = 2.4;
  var QS = [
    { id: 'beach', q: 'What does the Spanish word playa mean?',
      opts: ['Beach', 'Mountain', 'Forest'], right: 0,
      why: 'Playa means beach, though a playa is in the desert.' },
    { id: 'stones', q: 'What pushes the sailing stones across the Racetrack playa?',
      opts: ['Thin ice and a light wind', 'Hidden magnets', 'Little earthquakes'], right: 0,
      why: 'Thin sheets of floating ice, pushed by a light wind, shove the rocks along.' },
    { id: 'shuttle', q: 'What has landed on Rogers Lake playa in California?',
      opts: ['Space shuttles', 'Hot-air balloons', 'Sailing boats'], right: 0,
      why: 'Space shuttles coming home from space have landed there.' },
    { id: 'fan', q: 'Where does an alluvial fan build up?',
      opts: ['Where a mountain stream reaches flat land', 'On top of a mountain', 'Under the sea'], right: 0,
      why: 'It builds up where a fast mountain stream comes out onto flat land.' },
    { id: 'bajada', q: 'What is a long ramp of alluvial fans joined together called?',
      opts: ['A bajada', 'A glacier', 'A lagoon'], right: 0,
      why: 'It is called a bajada.' },
    { id: 'mars', q: 'On which planet have scientists found an alluvial fan in a crater?',
      opts: ['Mars', 'Jupiter', 'Saturn'], right: 0,
      why: 'They found one in Gale Crater, on Mars.' },
    { id: 'island', q: 'What does the German word inselberg mean?',
      opts: ['Island mountain', 'Sandy river', 'Windy plain'], right: 0,
      why: 'Insel means island and Berg means mountain.' },
    { id: 'wadi', q: 'What is an arroyo called in North Africa and Arabia?',
      opts: ['A wadi', 'A fjord', 'A geyser'], right: 0,
      why: 'There it is called a wadi.' }
  ];
  GG.DESERTFORMS_FACTS = [
    'A playa is the flat floor of a desert basin that water cannot drain out of. After rain, it can become a shallow lake for a while.',
    'Playas are among the flattest kinds of land in the world. Playa is the Spanish word for beach.',
    'On the Racetrack, a playa in California, thin sheets of floating ice, pushed by a light wind, slide rocks slowly across the mud. Scientists first saw it happen in December 2013.',
    'There are more than a hundred playas in North American deserts, and most are left from big lakes of the last Ice Age. Space shuttles have landed on one, Rogers Lake, in California.',
    'An alluvial fan is a fan-shaped pile of sand, gravel and stones that builds up where a fast mountain stream comes out onto flat land.',
    'When many alluvial fans join along the foot of the mountains, they make a long ramp called a bajada.',
    'Scientists have found an alluvial fan in Gale Crater on Mars, built long ago by about 24 little channels.',
    'An inselberg is a lone, steep-sided hill rising from flat land. It is hard rock left standing while the land round it was worn away. Its name is German for island mountain.',
    'Uluru, in the middle of Australia, is an inselberg made of a kind of sandstone about 550 million years old.',
    'An arroyo, or wash, is a desert stream bed that is dry most of the time but can quickly fill with water after heavy rain. In North Africa and Arabia it is called a wadi.'
  ];

  /* ---------- drawing helpers ---------- */
  var TAU = Math.PI * 2, GOLD = '#ffd84a', INK = '#2a1c14';
  var SKY0 = '#a8d4f0', SKY1 = '#f4e8d0', SAND = '#e4c48a', SAND2 = '#d0a868', CLAY = '#ece0c4', CRACK = '#b8a47e';
  var MOUNT = '#9a7458', MOUNT2 = '#7e5c44', RED = '#c0623a', RED2 = '#9a4a2a', WATER = '#3a88c8', PEB = '#a08a6a';
  function rnd(i, k) { var v = Math.sin(i * 12.9898 + k * 78.233) * 43758.5453; return v - Math.floor(v); }
  function tag(c, txt, x, y) {
    c.font = '800 15px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
    var w = c.measureText(txt).width + 14;
    c.fillStyle = 'rgba(255,255,255,0.92)'; c.fillRect(x - w / 2, y - 12, w, 24);
    c.fillStyle = INK; c.fillText(txt, x, y);
  }
  function txt(c, s, x, y, col, size) {
    c.font = '800 ' + (size || 15) + 'px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
    c.fillStyle = col; c.fillText(s, x, y);
  }
  function backdrop(c, x, y, w, h, col0, col1) {
    var g = c.createLinearGradient(0, y, 0, y + h);
    g.addColorStop(0, col0); g.addColorStop(1, col1);
    c.fillStyle = g; c.fillRect(x, y, w, h);
  }
  function poly(c, P, col) { c.fillStyle = col; c.beginPath(); c.moveTo(P[0], P[1]); for (var i = 2; i < P.length; i += 2) c.lineTo(P[i], P[i + 1]); c.closePath(); c.fill(); }
  function arrow(c, x0, y0, x1, y1, col, w) {
    nib(c, col, w || 4); sline(c, x0, y0, x1, y1);
    var a = Math.atan2(y1 - y0, x1 - x0), h = (w || 4) * 2.6;
    poly(c, [x1 + Math.cos(a) * h * 0.6, y1 + Math.sin(a) * h * 0.6, x1 + Math.cos(a + 2.4) * h, y1 + Math.sin(a + 2.4) * h, x1 + Math.cos(a - 2.4) * h, y1 + Math.sin(a - 2.4) * h], col);
  }
  function sun(c, x, y, r) {
    nib(c, '#ffc83a', Math.max(1.5, r * 0.25));
    for (var i = 0; i < 10; i++) { var a = i / 10 * TAU; sline(c, x + Math.cos(a) * r * 1.3, y + Math.sin(a) * r * 1.3, x + Math.cos(a) * r * 1.7, y + Math.sin(a) * r * 1.7); }
    c.fillStyle = '#ffd84a'; circ(c, x, y, r);
  }
  /* a dry, cracked floor: x, y, w, h its box, s the size of the plates */
  function cracks(c, x, y, w, h, s, col) {
    nib(c, col || CRACK, Math.max(1, s * 0.07));
    var rows = Math.ceil(h / (s * 0.8)) + 1, cols = Math.ceil(w / s) + 1, i, j;
    for (j = 0; j < rows; j++) for (i = 0; i < cols; i++) {
      var cx = x + i * s + (j % 2) * s * 0.5 + (rnd(i + j * 31, 1) - 0.5) * s * 0.3, cy = y + j * s * 0.8 + (rnd(i + j * 31, 2) - 0.5) * s * 0.2;
      c.beginPath();
      for (var k = 0; k < 6; k++) { var a = k / 6 * TAU + 0.5, r = s * (0.42 + rnd(i + j * 31, k + 3) * 0.12); var px = cx + Math.cos(a) * r, py = cy + Math.sin(a) * r * 0.75; if (k) c.lineTo(px, py); else c.moveTo(px, py); }
      c.closePath(); c.stroke();
    }
  }
  /* a range of mountains along the top, from x0 to x1, their foot at y */
  function range(c, x0, x1, y, h, col, seed) {
    c.fillStyle = col; c.beginPath(); c.moveTo(x0, y);
    var n = 5, i;
    for (i = 0; i <= n; i++) { var px = x0 + (x1 - x0) * i / n; c.lineTo(px - (x1 - x0) / n * 0.5, y - h * (0.55 + rnd(seed, i) * 0.45)); c.lineTo(px, y - h * (0.25 + rnd(seed, i + 9) * 0.3)); }
    c.lineTo(x1, y); c.closePath(); c.fill();
  }
  /* an alluvial fan: its tip at x, y, spreading down to a width w over h */
  function fan(c, x, y, w, h, col, lines) {
    c.fillStyle = col; c.beginPath(); c.moveTo(x, y);
    c.quadraticCurveTo(x - w * 0.5, y + h * 0.5, x - w * 0.5, y + h);
    c.quadraticCurveTo(x, y + h * 1.2, x + w * 0.5, y + h);
    c.quadraticCurveTo(x + w * 0.5, y + h * 0.5, x, y); c.fill();
    if (lines) {
      nib(c, 'rgba(120,90,60,0.55)', 1.2);
      for (var i = 0; i < lines; i++) { var f = (i + 0.5) / lines - 0.5; c.beginPath(); c.moveTo(x + f * w * 0.08, y + h * 0.12); c.quadraticCurveTo(x + f * w * 0.4, y + h * 0.5, x + f * w * 0.9, y + h * (1.02 + 0.12 * (1 - Math.abs(f) * 2))); c.stroke(); }
    }
  }
  /* a lone hill, steep at the sides and rounded on top, shaded on its right: its foot from x - w/2 to x + w/2 at y */
  function hillPath(c, x, y, w, h) {
    c.beginPath(); c.moveTo(x - w / 2, y);
    c.bezierCurveTo(x - w * 0.47, y - h * 0.55, x - w * 0.42, y - h * 0.92, x - w * 0.22, y - h);
    c.bezierCurveTo(x - w * 0.05, y - h * 1.04, x + w * 0.12, y - h * 1.03, x + w * 0.26, y - h * 0.97);
    c.bezierCurveTo(x + w * 0.42, y - h * 0.9, x + w * 0.47, y - h * 0.55, x + w / 2, y);
    c.closePath();
  }
  function hill(c, x, y, w, h, col, dark) {
    c.fillStyle = col; hillPath(c, x, y, w, h); c.fill();
    c.save(); hillPath(c, x, y, w, h); c.clip();
    c.fillStyle = 'rgba(70,24,8,0.22)'; c.beginPath(); c.ellipse(x + w * 0.42, y - h * 0.4, w * 0.3, h * 0.9, 0, 0, TAU); c.fill();
    if (dark) {
      nib(c, 'rgba(110,40,16,0.45)', Math.max(1, w * 0.012));
      for (var i = 0; i < 4; i++) { var gx = x - w * 0.3 + i * w * 0.2; c.beginPath(); c.moveTo(gx, y - h * 0.9); c.quadraticCurveTo(gx + w * 0.03, y - h * 0.5, gx - w * 0.01, y - h * 0.15); c.stroke(); }
    }
    c.restore();
  }
  /* a winding dry channel down the picture, from (x0, y0) to (x1, y1), width w */
  function channel(c, x0, y0, x1, y1, w, col, wig) {
    nib(c, col, w); c.beginPath(); c.moveTo(x0, y0);
    var n = 24;
    for (var i = 1; i <= n; i++) { var f = i / n; c.lineTo(x0 + (x1 - x0) * f + Math.sin(f * 7) * (wig || 18), y0 + (y1 - y0) * f); }
    c.stroke();
  }
  function pebbles(c, x, y, w, h, n, seed) {
    for (var i = 0; i < n; i++) { c.fillStyle = i % 3 ? PEB : '#8a7458'; c.beginPath(); c.ellipse(x + rnd(seed, i) * w, y + rnd(seed, i + 50) * h, 2 + rnd(seed, i + 90) * 2.5, 1.6 + rnd(seed, i + 70) * 1.5, 0, 0, TAU); c.fill(); }
  }
  function cloud(c, x, y, s, col) {
    c.fillStyle = col || '#8a94a4';
    circ(c, x - 16 * s, y + 4 * s, 12 * s); circ(c, x, y - 4 * s, 16 * s); circ(c, x + 18 * s, y + 3 * s, 12 * s); c.fillRect(x - 16 * s, y + 2 * s, 34 * s, 14 * s);
  }
  function rainOn(c, x, y, w, h, t, n) {
    nib(c, 'rgba(90,150,220,0.85)', 1.6);
    for (var i = 0; i < n; i++) { var px = x + rnd(i, 4) * w, p = ((t || 0) * 1.6 + rnd(i, 5)) % 1, py = y + p * h; sline(c, px, py, px - 2, py + 8); }
  }
  /* a space shuttle, nose to the left, landing: x, y its middle, s its size */
  function shuttle(c, x, y, s) {
    poly(c, [x - 40 * s, y, x - 30 * s, y - 6 * s, x + 26 * s, y - 7 * s, x + 34 * s, y - 20 * s, x + 40 * s, y - 20 * s, x + 38 * s, y - 4 * s, x + 40 * s, y + 4 * s, x - 34 * s, y + 5 * s], '#f4f6f8');
    poly(c, [x - 6 * s, y + 2 * s, x + 30 * s, y + 2 * s, x + 36 * s, y + 9 * s, x + 4 * s, y + 9 * s], '#d8dce4');
    poly(c, [x - 40 * s, y, x - 33 * s, y - 4 * s, x - 33 * s, y + 4.5 * s], '#2a2c34');
    rect(c, '#2a2c34', x - 26 * s, y - 5 * s, 6 * s, 3 * s);
    nib(c, '#5a5e66', 1.5 * s); sline(c, x - 22 * s, y + 5 * s, x - 22 * s, y + 11 * s); sline(c, x + 16 * s, y + 6 * s, x + 16 * s, y + 12 * s);
    c.fillStyle = '#2a2c34'; circ(c, x - 22 * s, y + 12 * s, 2.2 * s); circ(c, x + 16 * s, y + 13 * s, 2.2 * s);
  }
  /* a rock with its trail: the rock at x, y, the trail curling back by len */
  function sailer(c, x, y, len, s) {
    nib(c, 'rgba(140,116,80,0.9)', 5 * s); c.beginPath(); c.moveTo(x, y);
    for (var i = 1; i <= 16; i++) { var f = i / 16; c.lineTo(x - f * len, y - Math.sin(f * 2.6) * len * 0.22); }
    c.stroke();
    nib(c, 'rgba(255,255,255,0.35)', 1.5 * s); c.beginPath(); c.moveTo(x, y - 2 * s);
    for (i = 1; i <= 16; i++) { var g = i / 16; c.lineTo(x - g * len, y - 2 * s - Math.sin(g * 2.6) * len * 0.22); }
    c.stroke();
    c.fillStyle = '#5a4a3e'; c.beginPath(); c.ellipse(x + 2 * s, y - 2 * s, 8 * s, 6 * s, 0.2, 0, TAU); c.fill();
    c.fillStyle = '#7a6a5a'; c.beginPath(); c.ellipse(x, y - 4 * s, 4 * s, 2.5 * s, 0.2, 0, TAU); c.fill();
  }
  function iceSheet(c, x, y, w, h) {
    c.fillStyle = 'rgba(220,240,255,0.65)'; c.beginPath(); c.moveTo(x, y); c.lineTo(x + w, y + h * 0.15); c.lineTo(x + w * 0.9, y + h); c.lineTo(x + w * 0.05, y + h * 0.85); c.closePath(); c.fill();
    nib(c, 'rgba(255,255,255,0.9)', 1.5); c.stroke();
  }

  /* ---------- the pictures on the left, painted once ---------- */
  function paintThing(c, id) {
    c.lineCap = 'round'; c.lineJoin = 'round';
    c.save(); c.beginPath(); c.rect(18, 54, 184, 248); c.clip();
    var i;
    if (id === 'flat') {
      backdrop(c, 18, 54, 184, 120, SKY0, SKY1);
      range(c, 18, 202, 160, 40, MOUNT, 3);
      rect(c, CLAY, 18, 156, 184, 146);
      cracks(c, 18, 160, 184, 142, 24);
      nib(c, '#4a6a9a', 3); sline(c, 30, 178, 190, 178);
      rect(c, '#4a6a9a', 104, 171, 12, 14); c.fillStyle = '#c8f0a0'; circ(c, 110, 178, 3.5);
      tag(c, 'flat as can be', 110, 270);
    } else if (id === 'stones') {
      backdrop(c, 18, 54, 184, 96, SKY0, SKY1);
      range(c, 18, 202, 140, 34, MOUNT, 5);
      rect(c, CLAY, 18, 136, 184, 166);
      cracks(c, 18, 140, 184, 162, 22);
      sailer(c, 150, 214, 110, 1.3);
      iceSheet(c, 88, 186, 40, 40);
      nib(c, 'rgba(60,90,140,0.8)', 2.5);
      for (i = 0; i < 3; i++) arrow(c, 28, 176 + i * 16, 64, 178 + i * 16, 'rgba(60,90,140,0.85)', 2.5);
      tag(c, 'ice and wind push it', 110, 272);
    } else if (id === 'shuttle') {
      backdrop(c, 18, 54, 184, 150, SKY0, SKY1);
      range(c, 18, 202, 196, 30, MOUNT, 7);
      rect(c, CLAY, 18, 192, 184, 110);
      cracks(c, 18, 196, 184, 106, 20);
      nib(c, 'rgba(255,255,255,0.7)', 3); for (i = 0; i < 5; i++) sline(c, 30 + i * 38, 246, 50 + i * 38, 246);
      shuttle(c, 112, 140, 1.5);
      arrow(c, 176, 112, 150, 128, '#ffffff', 3);
      tag(c, 'home from space', 110, 278);
    } else if (id === 'spread') {
      backdrop(c, 18, 54, 184, 80, SKY0, SKY1);
      range(c, 18, 202, 150, 90, MOUNT, 11);
      poly(c, [96, 150, 104, 104, 116, 104, 124, 150], MOUNT2);
      rect(c, SAND, 18, 148, 184, 154);
      fan(c, 110, 148, 180, 110, SAND2, 9);
      nib(c, WATER, 3); c.beginPath(); c.moveTo(110, 108); c.lineTo(110, 150); c.quadraticCurveTo(104, 190, 80, 236); c.stroke();
      nib(c, 'rgba(58,136,200,0.6)', 2); c.beginPath(); c.moveTo(110, 156); c.quadraticCurveTo(120, 200, 146, 240); c.stroke();
      pebbles(c, 70, 160, 80, 30, 16, 3);
      tag(c, 'out of the canyon', 110, 280);
    } else if (id === 'ramp') {
      backdrop(c, 18, 54, 184, 80, SKY0, SKY1);
      range(c, 18, 202, 160, 96, MOUNT, 13);
      rect(c, SAND, 18, 156, 184, 146);
      for (i = 0; i < 4; i++) poly(c, [36 + i * 48, 136, 52 + i * 48, 136, 46 + i * 48, 160, 42 + i * 48, 160], MOUNT2);
      for (i = 0; i < 4; i++) fan(c, 44 + i * 48, 156, 112, 54, i % 2 ? SAND2 : '#d8b478', 0);
      nib(c, 'rgba(120,90,60,0.45)', 1.5);
      for (i = 0; i < 3; i++) { c.beginPath(); c.moveTo(18, 178 + i * 14); for (var j = 0; j < 4; j++) c.quadraticCurveTo(44 + j * 48, 186 + i * 16, 68 + j * 48, 178 + i * 14); c.stroke(); }
      poly(c, [18, 226, 202, 226, 202, 236, 18, 236], 'rgba(160,120,70,0.35)');
      tag(c, 'a long ramp', 110, 272);
    } else if (id === 'mars') {
      backdrop(c, 18, 54, 184, 248, '#e8b48a', '#c8784a');
      c.fillStyle = '#a85a34'; c.beginPath(); c.ellipse(110, 210, 120, 70, 0, 0, TAU); c.fill();
      c.fillStyle = '#c8784a'; c.beginPath(); c.ellipse(110, 216, 104, 58, 0, 0, TAU); c.fill();
      poly(c, [40, 168, 66, 150, 92, 168], '#9a4e2c');
      fan(c, 66, 168, 120, 74, '#d89468', 0);
      nib(c, 'rgba(120,60,30,0.75)', 1.2);
      for (i = 0; i < 24; i++) { var f = (i + 0.5) / 24 - 0.5; c.beginPath(); c.moveTo(66, 170); c.quadraticCurveTo(66 + f * 50, 200, 66 + f * 108, 240 + 8 * (1 - Math.abs(f) * 2)); c.stroke(); }
      c.fillStyle = '#f4d8c0'; circ(c, 176, 84, 10); c.fillStyle = '#e8b48a'; circ(c, 180, 81, 9);
      tag(c, 'in a crater on Mars', 110, 282);
    } else if (id === 'island') {
      backdrop(c, 18, 54, 184, 248, SKY0, SKY1);
      rect(c, SAND, 18, 190, 184, 112);
      nib(c, 'rgba(176,136,80,0.6)', 2);
      for (i = 0; i < 6; i++) { c.beginPath(); c.moveTo(22, 204 + i * 16); for (var j = 0; j < 8; j++) c.quadraticCurveTo(34 + j * 24, 198 + i * 16, 46 + j * 24, 204 + i * 16); c.stroke(); }
      hill(c, 110, 196, 130, 76, RED, RED2);
      tag(c, 'like an island', 110, 280);
    } else if (id === 'left') {
      backdrop(c, 18, 54, 184, 248, SKY0, SKY1);
      nib(c, 'rgba(120,90,60,0.7)', 2); c.setLineDash && c.setLineDash([6, 6]);
      c.beginPath(); c.moveTo(18, 120); c.lineTo(202, 120); c.stroke();
      c.setLineDash && c.setLineDash([]);
      rect(c, 'rgba(208,168,104,0.35)', 18, 120, 184, 80);
      rect(c, SAND, 18, 200, 184, 102);
      hill(c, 110, 204, 110, 84, RED, RED2);
      for (i = 0; i < 2; i++) { arrow(c, 40 + i * 132, 136, 40 + i * 132, 184, '#7a5a3a', 3); }
      tag(c, 'the rest wore away', 110, 270);
    } else if (id === 'uluru') {
      backdrop(c, 18, 54, 184, 248, '#7ab8e8', '#f8dcb0');
      rect(c, '#d07040', 18, 220, 184, 82);
      c.fillStyle = '#7a9a4a'; for (i = 0; i < 12; i++) { c.beginPath(); c.ellipse(24 + rnd(i, 7) * 176, 236 + rnd(i, 8) * 60, 7, 3.5, 0, 0, TAU); c.fill(); }
      c.fillStyle = RED; c.beginPath(); c.moveTo(30, 224); c.bezierCurveTo(36, 176, 60, 166, 110, 164); c.bezierCurveTo(164, 164, 186, 178, 192, 224); c.closePath(); c.fill();
      c.save(); c.beginPath(); c.moveTo(30, 224); c.bezierCurveTo(36, 176, 60, 166, 110, 164); c.bezierCurveTo(164, 164, 186, 178, 192, 224); c.closePath(); c.clip();
      c.fillStyle = 'rgba(70,24,8,0.2)'; c.beginPath(); c.ellipse(178, 206, 42, 50, 0, 0, TAU); c.fill(); c.restore();
      nib(c, 'rgba(110,40,16,0.4)', 1.5); for (i = 0; i < 5; i++) { var ux = 62 + i * 26; c.beginPath(); c.moveTo(ux, 172); c.quadraticCurveTo(ux + 3, 196, ux - 2, 214); c.stroke(); }
      /* a little map of Australia with a dot in the middle */
      c.fillStyle = 'rgba(255,255,255,0.9)'; c.fillRect(126, 62, 70, 56);
      c.fillStyle = '#e09a5a'; c.beginPath(); c.moveTo(134, 86); c.lineTo(148, 72); c.lineTo(160, 76); c.lineTo(166, 66); c.lineTo(176, 78); c.lineTo(188, 88); c.lineTo(186, 104); c.lineTo(174, 112); c.lineTo(160, 106); c.lineTo(146, 108); c.lineTo(136, 100); c.closePath(); c.fill();
      c.fillStyle = '#c8301a'; circ(c, 162, 92, 3.5);
      tag(c, 'middle of Australia', 110, 282);
    } else if (id === 'dry') {
      backdrop(c, 18, 54, 184, 70, SKY0, SKY1);
      rect(c, SAND, 18, 118, 184, 184);
      channel(c, 70, 118, 140, 302, 34, SAND2, 26);
      channel(c, 70, 118, 140, 302, 22, '#e8d0a0', 26);
      pebbles(c, 64, 140, 90, 150, 26, 9);
      c.fillStyle = '#5a8a4a'; rect(c, '#5a8a4a', 36, 150, 7, 34); rect(c, '#5a8a4a', 28, 160, 7, 4); rect(c, '#5a8a4a', 28, 152, 4, 10); rect(c, '#5a8a4a', 43, 166, 7, 4); rect(c, '#5a8a4a', 46, 158, 4, 10);
      sun(c, 176, 80, 11);
      tag(c, 'sand and pebbles', 110, 282);
    } else if (id === 'rain') {
      backdrop(c, 18, 54, 184, 70, '#8a98aa', '#c8ccd4');
      cloud(c, 70, 78, 1.2, '#6a7484'); cloud(c, 150, 72, 1.1, '#7a8494');
      rect(c, SAND, 18, 124, 184, 178);
      channel(c, 70, 124, 140, 302, 34, SAND2, 26);
      channel(c, 70, 124, 140, 302, 24, '#8a6a4a', 26);
      channel(c, 70, 124, 140, 302, 16, '#b88a5a', 26);
      rainOn(c, 22, 96, 176, 200, 0.2, 40);
      arrow(c, 160, 230, 160, 270, '#ffffff', 3);
      tag(c, 'after heavy rain', 110, 282);
    } else if (id === 'names') {
      backdrop(c, 18, 54, 184, 70, SKY0, SKY1);
      rect(c, SAND, 18, 118, 184, 184);
      channel(c, 120, 118, 120, 302, 30, SAND2, 22);
      channel(c, 120, 118, 120, 302, 18, '#e8d0a0', 22);
      rect(c, '#7a5a3a', 54, 150, 6, 110);
      poly(c, [26, 156, 88, 156, 98, 168, 88, 180, 26, 180], '#f4ecd8');
      poly(c, [36, 192, 98, 192, 98, 216, 36, 216, 26, 204], '#f4ecd8');
      txt(c, 'WASH', 60, 168, '#5a3a24', 15); txt(c, 'WADI', 64, 204, '#5a3a24', 15);
      tag(c, 'two other names', 120, 282);
    }
    c.restore();
  }

  /* ---------- the board on the right: four windows, one for each ---------- */
  var BG = '#2a1c14';
  var IX = { pla: 238, fan: 284, ins: 330, arr: 376 }, IY = 86;
  var WX = { pla: 222, fan: 310, ins: 222, arr: 310 }, WY = { pla: 140, fan: 140, ins: 206, arr: 206 }, WW = 84, WH = 62;
  function windowArt(c, k, x, y, t, lit) {
    c.save(); c.beginPath(); c.rect(x, y, WW, WH); c.clip();
    var tt = lit ? t : 0, p;
    if (k === 'pla') {
      backdrop(c, x, y, WW, 20, SKY0, SKY1);
      range(c, x, x + WW, y + 20, 10, MOUNT, 5);
      rect(c, CLAY, x, y + 18, WW, WH - 18);
      cracks(c, x, y + 20, WW, WH - 20, 11);
      p = lit ? (tt * 0.12) % 1 : 0.5;
      sailer(c, x + 20 + p * 44, y + 46, 10 + p * 26, 0.5);
    } else if (k === 'fan') {
      backdrop(c, x, y, WW, 20, SKY0, SKY1);
      range(c, x, x + WW, y + 26, 22, MOUNT, 11);
      rect(c, SAND, x, y + 24, WW, WH - 24);
      fan(c, x + 42, y + 24, 70, 30, SAND2, 5);
      if (lit) {
        nib(c, WATER, 2); var b = Math.sin(tt * 0.9) * 0.6;
        c.beginPath(); c.moveTo(x + 42, y + 14); c.lineTo(x + 42, y + 25); c.quadraticCurveTo(x + 42 + b * 10, y + 40, x + 42 + b * 28, y + 54); c.stroke();
      }
    } else if (k === 'ins') {
      backdrop(c, x, y, WW, WH, SKY0, SKY1);
      rect(c, SAND, x, y + 44, WW, WH - 44);
      var a = lit ? (tt * 0.25) % 1 : 0.5, sx = x + 8 + a * (WW - 16), sy = y + 18 - Math.sin(a * Math.PI) * 10;
      sun(c, sx, sy, 4);
      c.fillStyle = 'rgba(90,60,40,0.35)'; c.beginPath(); c.ellipse(x + 42 + (0.5 - a) * 30, y + 48, 22, 3, 0, 0, TAU); c.fill();
      hill(c, x + 42, y + 47, 44, 24, RED, RED2);
    } else {
      p = lit ? (tt * 0.2) % 1 : 1;
      backdrop(c, x, y, WW, 18, p < 0.45 ? '#8a98aa' : SKY0, SKY1);
      rect(c, SAND, x, y + 16, WW, WH - 16);
      channel(c, x + 30, y + 16, x + 54, y + WH, 14, SAND2, 8);
      if (p < 0.45) { cloud(c, x + 42, y + 8, 0.45, '#6a7484'); rainOn(c, x + 10, y + 12, WW - 20, 40, tt, 14); }
      var wv = p < 0.2 ? p / 0.2 : p < 0.6 ? 1 : p < 0.9 ? 1 - (p - 0.6) / 0.3 : 0;
      if (wv > 0) channel(c, x + 30, y + 16, x + 54, y + WH, 10 * wv, 'rgba(110,80,50,0.9)', 8);
    }
    c.restore();
  }
  var SAY = { pla: 'a flat, dry lake floor', fan: 'spread by a stream', ins: 'a lone hill on a plain', arr: 'dry until it rains' };
  function board(c, C, e, t) {
    GG.dr.signs(c, SET, 'screen-desertforms', BG, 0.6, function (e2) {
      KINDS.forEach(function (K) { sign(e2, K.id, IX[K.id], IY); });
      e2.globalAlpha = 0.6;
      KINDS.forEach(function (K) { windowArt(e2, K.id, WX[K.id], WY[K.id], 0, false); });
      e2.globalAlpha = 1;
    });
    if (e <= 0) return;
    var k = C.k, g = ease(clamp((e - 0.05) / 0.4, 0, 1)), d = clamp((e - 0.5) / 0.3, 0, 1);
    c.globalAlpha = clamp(e * 3, 0, 1); nib(c, GOLD, 3); c.beginPath(); c.arc(IX[k], IY, 17, 0, TAU); c.stroke();
    c.globalAlpha = g;
    windowArt(c, k, WX[k], WY[k], t, true);
    nib(c, GOLD, 3); c.strokeRect(WX[k] - 1.5, WY[k] - 1.5, WW + 3, WH + 3);
    c.globalAlpha = d;
    c.font = '800 15px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
    c.fillStyle = GOLD; c.fillText(SAY[k], 308, 288);
    c.fillStyle = '#f6f4ea'; c.fillText(kindOf(k).name, 308, 122);
    c.globalAlpha = 1;
  }

  /* the key at the side: a little sign for each */
  function sign(c, k, x, y) {
    c.fillStyle = SKY1; circ(c, x, y, 15);
    c.save(); c.beginPath(); c.arc(x, y, 14, 0, TAU); c.clip();
    if (k === 'pla') { rect(c, CLAY, x - 14, y - 2, 28, 16); cracks(c, x - 14, y, 28, 14, 8); }
    else if (k === 'fan') { range(c, x - 14, x + 14, y - 2, 10, MOUNT, 11); rect(c, SAND, x - 14, y - 3, 28, 17); fan(c, x, y - 3, 24, 12, SAND2, 3); }
    else if (k === 'ins') { rect(c, SAND, x - 14, y + 5, 28, 10); hill(c, x, y + 6, 18, 14, RED, null); }
    else { rect(c, SAND, x - 14, y - 14, 28, 28); channel(c, x - 4, y - 14, x + 4, y + 14, 5, SAND2, 5); }
    c.restore();
  }
  function icon(c, id, x, y) {
    rect(c, BG, x - 16, y - 16, 32, 32);
    sign(c, id, x, y);
  }
  var effect = GG.dr.keyFx('Which shape is it?', KINDS, icon, [430, 156, 456, 528, 110, [140, 48, 44, 15, 'name', 1]]);

  /* ------------------------------------------------------------------ */
  var SET = GG.DesertForms = GG.dr.kit('desertforms', CARDS, KINDS, QS, RUN, HOLD, PER_DAY), order = SET.order, cardOf = SET.cardOf, kindOf = SET.kindOf;
  GG.pickTable(SET, {
    key: 'desertforms', pre: 'zy', per: PER_DAY, order: order, qs: QS, facts: GG.DESERTFORMS_FACTS, next: 'nextCard',
    intro: 'Here are four shapes of the land you can find in deserts.',
    q: 'Which shape is it?',
    run: 'Off to find out\u2026', more: 'And a question about desert shapes:',
    at: 'the drylands board'
  });
  GG.tableBase(SET, { label: ['DRYLANDS', 'drylands board'], prompt: ['Tap to look at four desert shapes', 'Tap to look at today\u2019s drylands cards'], spot: [281, 300, -1180, 14, true, 2], key: 'desertforms', pre: 'zy', hint: 'Near here there is a drylands board. Is each card about a playa, an alluvial fan, an inselberg or an arroyo?', wait: WAIT, qs: QS, cw: CW, ch: CH,
    /* a little board on a stand, with a lone hill on a plain. Painted once */
    sprite: [50, 54, function (c) {
      GG.dr.stand(c);
      c.fillStyle = SKY1; c.fillRect(-18, -46, 36, 30);
      rect(c, SAND, -18, -24, 36, 8);
      hill(c, 0, -23, 22, 16, RED, null);
    }], draw: ['zy-stage', GG.dr.scene(SET, 'screen-desertforms', BG, '#f6f4ea', '#faf8f0', '#f6f4ea', paintThing, board, label, SAY), effect, cardOf, order, kindOf, RUN, HOLD, 508, true] });
})(window.GG = window.GG || {});
