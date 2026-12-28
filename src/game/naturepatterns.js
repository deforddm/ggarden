/* Guin's Garden - v1.361: Spirals, hexagons, branches or stripes?

   A nature patterns board: on the left of the card, a picture of one of
   four patterns found in nature: spirals (a snail's shell, a hurricane's
   rain bands, the Milky Way's arms), hexagons (a snowflake, a bees' comb,
   the shape round Saturn's north pole), branches (lightning, the air tubes
   in your lungs, streams joining) or stripes (a zebra, ripples in the
   sand, the rock layers of a canyon); on the right, four little windows,
   where the card's one lights up in gold and comes to life. Each day
   three cards come up, one at a time, out of twelve, and she says which it
   is. The shape boards have polygons, solid shapes, symmetry and number
   patterns, but none sorts the patterns of nature.
   Checked (December 2026):
   - NOAA SciJinks, "How Do Snowflakes Form?": the crystal structure of
     frozen ice is a six-sided shape, so each flat facet is six-sided too;
     vapour gathers on bumps first, which grow into branches.
   - PBS NOVA, "Honeycombs' Hexagons a Product of Simple Physics": honeycomb
     cells are hexagonal, and six walls use the least wax to divide a
     space.
   - NASA JPL, "Cassini Spacecraft Obtains Best Views of Saturn Hexagon":
     the hexagon round Saturn's north pole is a wavy jet stream about
     30,000 km across, with winds of about 322 km/h; it has been there for
     decades.
   - University of Nottingham, "Scientists uncover mystery of how snail
     shells coil to the right or to the left": the majority of snails have
     right-coiling shells, a good number are left-coiling, and few species
     have both.
   - NOAA NESDIS, "A Guide to Understanding Satellite Images of
     Hurricanes": rotation round a central core goes with the eye wall and
     spiral rain bands; the eye is the storm's calm centre.
   - NASA Science, "Galaxies: Types": the Milky Way is one example of a
     spiral galaxy.
   - National Weather Service, "Lightning: the stepped leader": the stepped
     leader generally branches outward as it seeks the ground.
   - NHLBI, "How the Lungs Work": inside the lungs, the bronchial tubes
     branch into thousands of thinner tubes called bronchioles.
   - Ohio University, The Physical Environment, "Dendritic drainage
     pattern": it looks like the branching roots of a tree.
   - Smithsonian Education, "Zebras": just as each of us has a unique
     pattern of fingerprints, each zebra has a unique pattern of stripes,
     which helps family members identify each other.
   - National Park Service, Sleeping Bear Dunes, "Sand Dune Geology":
     ripples in the sand show the same shape as dunes, the downwind side
     steep and the windward side gentle.
   - National Park Service, Grand Canyon, "Geology": layer upon layer of
     sedimentary rock, the oldest at the bottom and the youngest at the top,
     where the uppermost is the Kaibab Limestone.
   Sparkles: 1 for each day's three, 1 more when all three were right, and
   1 for each of eight questions answered (one a day, after the three).
   Saved: Save.data.naturepatterns = { days, right (days with all three
   right), best, day, got (that day's answers: card id -> kind id), gotDay,
   q, qDay, qId, hinted }. */
(function (GG) {
  'use strict';
  var label = GG.dr.pillFn('rgba(31,42,42,0.84)');
  var rect = GG.dr.rect, nib = GG.dr.nib, sline = GG.dr.sline;
  var clamp = GG.dr.clamp, ease = GG.dr.ease, circ = GG.dr.circ;
  var WAIT = 8685;
  var CW = 600, CH = 400;
  var PER_DAY = 3;
  var KINDS = [
    { id: 'spi', name: 'Spirals', short: 'Spirals', secret: 'Curling round and out' },
    { id: 'hex', name: 'Hexagons', short: 'Hexagons', secret: 'Six straight sides' },
    { id: 'bra', name: 'Branches', short: 'Branches', secret: 'Splitting into more' },
    { id: 'str', name: 'Stripes', short: 'Stripes', secret: 'Bands side by side' }
  ];
  var CARDS = [
    { id: 'shell', k: 'spi', name: 'Coiling shells', ask: 'Most snails have shells that coil round and round to the right.',
      says: 'Spirals! A good number of snails coil to the left instead.' },
    { id: 'storm', k: 'spi', name: 'A storm from above', ask: 'Seen from high above, the rain bands of a hurricane curl in round its calm eye.',
      says: 'Spirals! They are called spiral rain bands.' },
    { id: 'galaxy', k: 'spi', name: 'Arms of stars', ask: 'Our galaxy, the Milky Way, has long arms of stars curling out from its middle.',
      says: 'Spirals! The Milky Way is a spiral galaxy.' },
    { id: 'snow', k: 'hex', name: 'Six-sided snow', ask: 'Every snowflake has six sides, because frozen ice is built in a six-sided shape.',
      says: 'Hexagons! Each flat face of the ice crystal is six-sided too.' },
    { id: 'comb', k: 'hex', name: 'Wax walls', ask: 'Bees build their comb out of wax, in cells with six walls each.',
      says: 'Hexagons! Six walls use the least wax to divide up the space.' },
    { id: 'saturn', k: 'hex', name: 'Saturn\u2019s north pole', ask: 'A wavy jet stream round the top of Saturn makes a shape about 30,000 kilometres across.',
      says: 'Hexagons! It has been there for decades at least.' },
    { id: 'lightning', k: 'bra', name: 'Down to the ground', ask: 'A flash of lightning often splits up as it reaches down towards the ground.',
      says: 'Branches! Lightning branches outwards as it looks for the ground.' },
    { id: 'lungs', k: 'bra', name: 'Inside your lungs', ask: 'Inside your lungs, the air tubes split into thousands of thinner tubes.',
      says: 'Branches! The thinnest tubes are called bronchioles.' },
    { id: 'river', k: 'bra', name: 'Streams from above', ask: 'Seen from above, little streams join bigger ones, like the roots of a tree.',
      says: 'Branches! It is called a dendritic pattern, from an old word for a tree.' },
    { id: 'zebra', k: 'str', name: 'No two alike', ask: 'Each zebra has its own pattern, as different from the next as your fingerprints.',
      says: 'Stripes! They help a zebra\u2019s family know one another.' },
    { id: 'ripples', k: 'str', name: 'Ripples in the sand', ask: 'Wind blowing over sand leaves rows of little ridges, each one steep on its downwind side.',
      says: 'Stripes! Each ripple has the same shape as a dune.' },
    { id: 'canyon', k: 'str', name: 'Canyon walls', ask: 'Layer upon layer of rock lines the walls of the Grand Canyon, the oldest at the bottom.',
      says: 'Stripes! The layer at the very top is the Kaibab Limestone.' }
  ];
  var RUN = 3.6, HOLD = 2.4;
  var QS = [
    { id: 'sides', q: 'How many sides does every snowflake have?',
      opts: ['Six', 'Four', 'Eight'], right: 0,
      why: 'Frozen ice is built in a six-sided shape, so snowflakes have six sides.' },
    { id: 'wax', q: 'Why do bees build six-sided cells?',
      opts: ['Six walls use the least wax', 'To keep out the rain', 'Because bees have six legs'], right: 0,
      why: 'Six walls use the least wax to divide up the space.' },
    { id: 'coil', q: 'Which way do most snail shells coil?',
      opts: ['To the right', 'To the left', 'Straight up and down'], right: 0,
      why: 'Most snails\u2019 shells coil to the right, but a good number coil to the left.' },
    { id: 'pole', q: 'What shape does the jet stream make round Saturn\u2019s north pole?',
      opts: ['A hexagon', 'A circle', 'A long thin line'], right: 0,
      why: 'It makes a hexagon about 30,000 kilometres across.' },
    { id: 'tubes', q: 'What do the air tubes inside your lungs do?',
      opts: ['Split into thousands of thinner tubes', 'Join into one big tube', 'Stay just the same'], right: 0,
      why: 'They branch into thousands of thinner tubes called bronchioles.' },
    { id: 'family', q: 'What does a zebra\u2019s own stripe pattern help with?',
      opts: ['Its family knowing it', 'Keeping it warm', 'Running faster'], right: 0,
      why: 'Each zebra\u2019s stripes are different, which helps its family know it.' },
    { id: 'oldest', q: 'Where are the oldest rock layers in the Grand Canyon?',
      opts: ['At the bottom', 'At the top', 'In the middle'], right: 0,
      why: 'The oldest layers are at the bottom and the youngest at the top.' },
    { id: 'dendritic', q: 'What does a dendritic pattern of streams look like?',
      opts: ['The branching roots of a tree', 'A straight line', 'A circle'], right: 0,
      why: 'Little streams join bigger ones like the roots of a tree.' }
  ];
  GG.NATUREPATTERNS_FACTS = [
    'Snowflakes have six sides, because frozen ice is built in a six-sided shape.',
    'Bees build their comb from wax in six-sided cells. Six walls use the least wax to divide up a space.',
    'Round Saturn\u2019s north pole, a wavy jet stream makes a hexagon about 30,000 kilometres across.',
    'Most snails have shells that coil to the right, but a good number coil to the left.',
    'A hurricane has spiral rain bands round its calm eye.',
    'Our galaxy, the Milky Way, is a spiral galaxy.',
    'As lightning reaches down towards the ground, it often branches outwards.',
    'Inside your lungs, the air tubes branch into thousands of thinner tubes called bronchioles.',
    'Streams that join together like the roots of a tree make a pattern called dendritic.',
    'Each zebra has its own pattern of stripes, just as each of us has our own fingerprints.',
    'In the walls of the Grand Canyon, layer upon layer of rock lies with the oldest at the bottom.'
  ];

  /* ---------- drawing helpers ---------- */
  var TAU = Math.PI * 2, GOLD = '#ffd84a', INK = '#1f2a2a';
  function tag(c, txt, x, y) {
    c.font = '800 15px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
    var w = c.measureText(txt).width + 14;
    c.fillStyle = 'rgba(255,255,255,0.92)'; c.fillRect(x - w / 2, y - 12, w, 24);
    c.fillStyle = INK; c.fillText(txt, x, y);
  }
  function backdrop(c, x, y, w, h, col0, col1) {
    var g = c.createLinearGradient(0, y, 0, y + h);
    g.addColorStop(0, col0); g.addColorStop(1, col1);
    c.fillStyle = g; c.fillRect(x, y, w, h);
  }
  function ell(c, x, y, rx, ry, a) { c.beginPath(); c.ellipse(x, y, Math.max(0.1, rx), Math.max(0.1, ry), a || 0, 0, TAU); c.fill(); }
  function rr(c, x, y, w, h, r) { GG.roundRect(c, x, y, w, h, r); c.fill(); }
  /* a spiral line from the middle out: turns, the biggest radius r, a0 its start */
  function spiral(c, x, y, r, turns, a0, col, wdt) {
    nib(c, col, wdt); c.beginPath();
    for (var i = 0; i <= 120; i++) { var f = i / 120, a = a0 + f * turns * TAU, rr2 = r * f; if (i) c.lineTo(x + Math.cos(a) * rr2, y + Math.sin(a) * rr2); else c.moveTo(x, y); }
    c.stroke();
  }
  function hexPath(c, x, y, r, a) {
    c.beginPath();
    for (var i = 0; i < 6; i++) { var b = (a || 0) + i * TAU / 6; if (i) c.lineTo(x + Math.cos(b) * r, y + Math.sin(b) * r); else c.moveTo(x + Math.cos(b) * r, y + Math.sin(b) * r); }
    c.closePath();
  }
  /* a branching line from (x, y) going at angle a, length l, depth d */
  function branch(c, x, y, a, l, d, wdt, seed) {
    var x2 = x + Math.cos(a) * l, y2 = y + Math.sin(a) * l;
    c.lineWidth = Math.max(0.8, wdt); c.beginPath(); c.moveTo(x, y); c.lineTo(x2, y2); c.stroke();
    if (d <= 0) return;
    var s = ((seed * 9301 + 49297) % 233280) / 233280;
    branch(c, x2, y2, a - 0.38 - s * 0.2, l * 0.72, d - 1, wdt * 0.7, seed + 1);
    branch(c, x2, y2, a + 0.34 + s * 0.2, l * 0.68, d - 1, wdt * 0.7, seed + 7);
  }
  function snowflake(c, x, y, r, col) {
    nib(c, col, Math.max(1.2, r * 0.09));
    for (var i = 0; i < 6; i++) {
      var a = i * TAU / 6 - Math.PI / 2, ex = x + Math.cos(a) * r, ey = y + Math.sin(a) * r;
      sline(c, x, y, ex, ey);
      for (var j = 1; j <= 2; j++) { var f = j / 3, bx = x + Math.cos(a) * r * f, by = y + Math.sin(a) * r * f, bl = r * 0.28 * (1.2 - f * 0.5);
        sline(c, bx, by, bx + Math.cos(a - 0.9) * bl, by + Math.sin(a - 0.9) * bl); sline(c, bx, by, bx + Math.cos(a + 0.9) * bl, by + Math.sin(a + 0.9) * bl); }
    }
    c.fillStyle = col; hexPath(c, x, y, r * 0.16, -Math.PI / 2); c.fill();
  }
  function zebraStripes(c, x, y, w, h, off) {
    c.fillStyle = '#f4f2ec'; c.fillRect(x, y, w, h);
    c.fillStyle = '#22221e';
    for (var i = -2; i < w / 10 + 2; i++) {
      var sx = x + i * 13 + (off || 0);
      c.beginPath(); c.moveTo(sx, y); c.bezierCurveTo(sx + 8, y + h * 0.3, sx - 6, y + h * 0.6, sx + 4, y + h); c.lineTo(sx + 10, y + h); c.bezierCurveTo(sx, y + h * 0.6, sx + 14, y + h * 0.3, sx + 6, y); c.closePath(); c.fill();
    }
  }

  /* ---------- the pictures on the left, painted once ---------- */
  function paintThing(c, id) {
    c.lineCap = 'round'; c.lineJoin = 'round';
    c.save(); c.beginPath(); c.rect(18, 54, 184, 248); c.clip();
    var i, j;
    if (id === 'shell') {
      backdrop(c, 18, 54, 184, 248, '#d8ecc8', '#b8d8a0');
      c.fillStyle = '#6aa84a'; ell(c, 110, 250, 96, 26, -0.08);
      c.fillStyle = '#b8a090'; c.beginPath(); c.moveTo(48, 238); c.quadraticCurveTo(40, 214, 62, 206); c.lineTo(170, 222); c.quadraticCurveTo(178, 240, 160, 244); c.closePath(); c.fill();
      nib(c, '#b8a090', 4); sline(c, 52, 210, 42, 188); sline(c, 58, 208, 56, 186); c.fillStyle = '#4a3a2a'; circ(c, 42, 187, 3); circ(c, 56, 185, 3);
      c.fillStyle = '#d8a050'; circ(c, 116, 164, 54);
      spiral(c, 116, 164, 50, 3, 0.4, '#8a5a24', 5);
      tag(c, 'a garden snail', 110, 76);
    } else if (id === 'storm') {
      backdrop(c, 18, 54, 184, 248, '#1a4a7a', '#2a6a9a');
      for (i = 0; i < 4; i++) { c.save(); c.translate(110, 168); c.rotate(i * TAU / 4); c.globalAlpha = 0.85;
        nib(c, '#f4f8fc', 16 - i * 0); c.beginPath(); for (j = 0; j <= 40; j++) { var f = j / 40, a = f * 2.2, r = 18 + f * 70; if (j) c.lineTo(Math.cos(a) * r, Math.sin(a) * r); else c.moveTo(Math.cos(a) * r, Math.sin(a) * r); } c.stroke(); c.restore(); }
      c.globalAlpha = 1; c.fillStyle = '#e8f0f8'; circ(c, 110, 168, 22); c.fillStyle = '#1a4a7a'; circ(c, 110, 168, 7);
      tag(c, 'round a calm eye', 110, 282);
    } else if (id === 'galaxy') {
      backdrop(c, 18, 54, 184, 248, '#0a0a22', '#141436');
      c.fillStyle = 'rgba(255,255,255,0.6)'; for (i = 0; i < 30; i++) circ(c, 22 + (i * 53) % 178, 60 + (i * 37) % 236, 0.9);
      for (j = 0; j < 2; j++) for (i = 0; i < 70; i++) { var f2 = i / 70, a2 = j * Math.PI + f2 * 4.2, r2 = 8 + f2 * 76; c.fillStyle = f2 < 0.25 ? '#ffe8b0' : 'rgba(190,210,255,' + (0.95 - f2 * 0.5).toFixed(2) + ')'; circ(c, 110 + Math.cos(a2) * r2, 168 + Math.sin(a2) * r2 * 0.75, 3.4 - f2 * 1.8); }
      c.fillStyle = '#fff4d0'; ell(c, 110, 168, 14, 10);
      tag(c, 'arms of stars', 110, 282);
    } else if (id === 'snow') {
      backdrop(c, 18, 54, 184, 248, '#2a4a7a', '#4a6a9a');
      snowflake(c, 110, 162, 70, '#f4faff');
      tag(c, 'a snowflake, close up', 110, 282);
    } else if (id === 'comb') {
      backdrop(c, 18, 54, 184, 248, '#f4e4b8', '#e8d098');
      for (j = 0; j < 7; j++) for (i = 0; i < 6; i++) { var hx = 26 + i * 33 + (j % 2) * 16.5, hy = 70 + j * 28.5; c.fillStyle = (i + j) % 3 ? '#f0c040' : '#e8a828'; hexPath(c, hx, hy, 17, Math.PI / 6); c.fill(); nib(c, '#c88a18', 3); hexPath(c, hx, hy, 17, Math.PI / 6); c.stroke(); }
      /* a bee */
      c.fillStyle = '#f0c030'; ell(c, 140, 150, 16, 11, -0.2); c.fillStyle = '#2a2218'; c.fillRect(132, 140, 4, 21); c.fillRect(141, 139, 4, 22);
      c.fillStyle = 'rgba(255,255,255,0.8)'; ell(c, 136, 134, 9, 6, -0.6); ell(c, 148, 135, 9, 6, 0.4); c.fillStyle = '#2a2218'; circ(c, 124, 154, 6);
      tag(c, 'bees at work', 110, 282);
    } else if (id === 'saturn') {
      backdrop(c, 18, 54, 184, 248, '#0a0a1a', '#14142a');
      c.fillStyle = '#d8c088'; circ(c, 110, 168, 82);
      c.fillStyle = '#c8a868'; circ(c, 110, 168, 66);
      c.fillStyle = '#6a8ab0'; hexPath(c, 110, 168, 46, 0); c.fill();
      nib(c, '#9ab8d8', 4); hexPath(c, 110, 168, 46, 0); c.stroke();
      c.fillStyle = '#4a6a90'; circ(c, 110, 168, 14);
      tag(c, 'the top of Saturn', 110, 282);
    } else if (id === 'lightning') {
      backdrop(c, 18, 54, 184, 248, '#1a1a34', '#3a3a5a');
      c.fillStyle = '#4a4a6a'; ell(c, 70, 66, 60, 20); ell(c, 150, 62, 60, 22);
      nib(c, '#f8f4ff', 3); branch(c, 104, 72, Math.PI / 2 + 0.1, 64, 4, 5, 3);
      c.fillStyle = '#2a3a2a'; c.fillRect(18, 262, 184, 40);
      tag(c, 'reaching down', 110, 282);
    } else if (id === 'lungs') {
      backdrop(c, 18, 54, 184, 248, '#f4e8e8', '#f8f0ec');
      nib(c, '#d87a8a', 10); sline(c, 110, 60, 110, 130);
      nib(c, '#d87a8a', 1); c.strokeStyle = '#d87a8a';
      branch(c, 110, 130, Math.PI / 2 + 0.75, 46, 4, 8, 2); branch(c, 110, 130, Math.PI / 2 - 0.75, 46, 4, 8, 5);
      tag(c, 'thinner and thinner', 110, 282);
    } else if (id === 'river') {
      backdrop(c, 18, 54, 184, 248, '#8ab86a', '#a0c878');
      c.strokeStyle = '#4a8ac8'; branch(c, 110, 300, -Math.PI / 2, 70, 5, 10, 4);
      tag(c, 'seen from above', 110, 76);
    } else if (id === 'zebra') {
      backdrop(c, 18, 54, 184, 248, '#e8d8a8', '#d8c890');
      c.fillStyle = '#c8b878'; c.fillRect(18, 262, 184, 40);
      /* striped legs */
      for (i = 0; i < 4; i++) { var lx = 74 + i * 26 + (i > 1 ? 8 : 0); c.fillStyle = '#f4f2ec'; c.fillRect(lx, 200, 10, 64); c.fillStyle = '#22221e'; for (j = 0; j < 6; j++) c.fillRect(lx, 206 + j * 9, 10, 4); c.fillRect(lx - 1, 262, 12, 6); }
      /* body, neck and head, all striped */
      c.save(); c.beginPath(); c.ellipse(122, 178, 62, 36, 0, 0, TAU); c.moveTo(70, 176); c.lineTo(46, 118); c.lineTo(70, 108); c.lineTo(92, 160); c.closePath();
      c.moveTo(66, 106); c.ellipse(50, 110, 22, 13, -0.5, 0, TAU); c.clip();
      zebraStripes(c, 20, 80, 172, 150, 0); c.restore();
      c.fillStyle = '#22221e'; ell(c, 34, 122, 9, 7, -0.5);
      c.fillStyle = '#22221e'; c.beginPath(); c.moveTo(58, 98); c.lineTo(62, 82); c.lineTo(68, 98); c.closePath(); c.fill();
      c.beginPath(); c.moveTo(66, 106); c.lineTo(84, 160); c.lineTo(90, 156); c.lineTo(72, 102); c.closePath(); c.fill();
      c.fillStyle = '#f4f2ec'; circ(c, 52, 104, 2.6); c.fillStyle = '#22221e'; circ(c, 52, 104, 1.4);
      nib(c, '#22221e', 3); c.beginPath(); c.moveTo(182, 172); c.quadraticCurveTo(194, 196, 188, 220); c.stroke();
      tag(c, 'its very own', 110, 282);
    } else if (id === 'ripples') {
      backdrop(c, 18, 54, 184, 248, '#e8c890', '#d8b070');
      c.fillStyle = '#a8d4ee'; c.fillRect(18, 54, 184, 30);
      c.fillStyle = '#e0b878'; c.beginPath(); c.moveTo(18, 84); c.quadraticCurveTo(80, 70, 140, 80); c.quadraticCurveTo(176, 74, 202, 80); c.lineTo(202, 90); c.lineTo(18, 90); c.closePath(); c.fill();
      for (i = 0; i < 10; i++) { var ry = 92 + i * 20 + i * i * 0.6, sw = 1 + i * 0.12;
        c.fillStyle = '#f0d4a0'; c.beginPath(); c.moveTo(18, ry + 8 * sw); for (j = 0; j <= 10; j++) c.lineTo(18 + j * 18.4, ry + Math.sin(j * 0.8 + i) * 2.5); c.lineTo(202, ry + 8 * sw); c.closePath(); c.fill();
        c.fillStyle = '#a87a40'; c.beginPath(); for (j = 0; j <= 10; j++) c.lineTo(18 + j * 18.4, ry + Math.sin(j * 0.8 + i) * 2.5 + 8 * sw); for (j = 10; j >= 0; j--) c.lineTo(18 + j * 18.4, ry + Math.sin(j * 0.8 + i) * 2.5 + 11 * sw); c.closePath(); c.fill(); }
      tag(c, 'blown by the wind', 110, 282);
    } else if (id === 'canyon') {
      backdrop(c, 18, 54, 184, 248, '#a8d0ec', '#d8e8f0');
      var LC = ['#e8d0a0', '#c87848', '#d89868', '#a85a38', '#e0b080', '#b86a40', '#8a4a30', '#6a5a5a'];
      for (i = 0; i < LC.length; i++) { c.fillStyle = LC[i]; c.beginPath(); c.moveTo(18, 96 + i * 26); c.lineTo(84 - i * 2, 96 + i * 26); c.lineTo(80 - i * 2, 122 + i * 26); c.lineTo(18, 122 + i * 26); c.closePath(); c.fill();
        c.beginPath(); c.moveTo(202, 92 + i * 26); c.lineTo(140 + i * 2, 92 + i * 26); c.lineTo(144 + i * 2, 118 + i * 26); c.lineTo(202, 118 + i * 26); c.closePath(); c.fill(); }
      c.fillStyle = '#4a8ac8'; c.fillRect(96, 290, 30, 12);
      tag(c, 'the oldest at the bottom', 110, 76);
    }
    c.restore();
  }

  /* ---------- the board on the right: four windows, one for each ---------- */
  var BG = '#1f2a2a';
  var IX = { spi: 238, hex: 284, bra: 330, str: 376 }, IY = 86;
  var WX = { spi: 222, hex: 310, bra: 222, str: 310 }, WY = { spi: 140, hex: 140, bra: 206, str: 206 }, WW = 84, WH = 62;
  function windowArt(c, k, x, y, t, lit) {
    c.save(); c.beginPath(); c.rect(x, y, WW, WH); c.clip();
    var tt = lit ? t : 0, i, j;
    if (k === 'spi') {
      backdrop(c, x, y, WW, WH, '#0a0a22', '#141436');
      for (j = 0; j < 2; j++) for (i = 0; i < 26; i++) { var f = i / 26, a = j * Math.PI + f * 4 + tt * 0.6, r = 3 + f * 26; c.fillStyle = 'rgba(200,215,255,' + (1 - f * 0.5).toFixed(2) + ')'; circ(c, x + WW / 2 + Math.cos(a) * r, y + WH / 2 + Math.sin(a) * r * 0.75, 1.7 - f * 0.7); }
      c.fillStyle = '#fff4d0'; ell(c, x + WW / 2, y + WH / 2, 5, 3.5);
    } else if (k === 'hex') {
      backdrop(c, x, y, WW, WH, '#f4e4b8', '#e8d098');
      var n = lit ? Math.min(14, Math.floor((tt % 7) / 0.35)) : 14, m = 0;
      for (j = 0; j < 3; j++) for (i = 0; i < 5; i++) { if (m++ > n) continue; var hx = x + 10 + i * 17 + (j % 2) * 8.5, hy = y + 14 + j * 15; c.fillStyle = '#f0c040'; hexPath(c, hx, hy, 8.6, Math.PI / 6); c.fill(); nib(c, '#c88a18', 1.6); hexPath(c, hx, hy, 8.6, Math.PI / 6); c.stroke(); }
    } else if (k === 'bra') {
      backdrop(c, x, y, WW, WH, '#1a1a34', '#3a3a5a');
      var d = lit ? Math.min(5, Math.floor((tt % 4) / 0.45)) : 4;
      nib(c, '#f8f4ff', 1.6); branch(c, x + WW / 2, y + 2, Math.PI / 2, 14, d, 2.4, 3);
    } else {
      backdrop(c, x, y, WW, WH, '#e8c890', '#d8b070');
      for (i = 0; i < 6; i++) { var ry = y + 4 + i * 11; c.fillStyle = '#b88a50'; c.beginPath(); c.moveTo(x, ry + 6); for (j = 0; j <= 8; j++) c.lineTo(x + j * 10.5, ry + Math.sin(j * 0.9 + i + tt * 1.5) * 1.8); c.lineTo(x + WW, ry + 8); c.lineTo(x, ry + 8); c.closePath(); c.fill(); }
    }
    c.restore();
  }
  var SAY = { spi: 'round and round', hex: 'six sides each', bra: 'one into two, and on', str: 'side by side' };
  function board(c, C, e, t) {
    GG.dr.signs(c, SET, 'screen-naturepatterns', BG, 0.6, function (e2) {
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
    c.fillStyle = '#f6f0e0'; circ(c, x, y, 15);
    c.lineCap = 'round';
    if (k === 'spi') spiral(c, x, y, 10, 2.2, 0, INK, 2);
    else if (k === 'hex') { nib(c, INK, 2.2); hexPath(c, x, y, 9, 0); c.stroke(); }
    else if (k === 'bra') { nib(c, INK, 2); c.strokeStyle = INK; branch(c, x, y + 10, -Math.PI / 2, 8, 2, 2.4, 1); }
    else { nib(c, INK, 2.4); for (var i = -1; i <= 1; i++) sline(c, x - 9, y + i * 6, x + 9, y + i * 6); }
  }
  function icon(c, id, x, y) {
    rect(c, BG, x - 16, y - 16, 32, 32);
    sign(c, id, x, y);
  }
  var effect = GG.dr.keyFx('Which pattern is it?', KINDS, icon, [430, 156, 456, 528, 110, [140, 48, 44, 15, 'name', 1]]);

  /* ------------------------------------------------------------------ */
  var SET = GG.NaturePatterns = GG.dr.kit('naturepatterns', CARDS, KINDS, QS, RUN, HOLD, PER_DAY), order = SET.order, cardOf = SET.cardOf, kindOf = SET.kindOf;
  GG.pickTable(SET, {
    key: 'naturepatterns', pre: 'qg', per: PER_DAY, order: order, qs: QS, facts: GG.NATUREPATTERNS_FACTS, next: 'nextCard',
    intro: 'Here are four patterns that nature makes again and again.',
    q: 'Which pattern is it?',
    run: 'Off to find out\u2026', more: 'And a question about patterns in nature:',
    at: 'the nature patterns board'
  });
  GG.tableBase(SET, { label: ['PATTERNS', 'nature patterns board'], prompt: ['Tap to look at four patterns in nature', 'Tap to look at today\u2019s nature patterns cards'], spot: [288, -300, -1180, 14, true, 2], key: 'naturepatterns', pre: 'qg', hint: 'Near here there is a nature patterns board. Is each card about spirals, hexagons, branches or stripes?', wait: WAIT, qs: QS, cw: CW, ch: CH,
    /* a little board on a stand, with a spiral on it. Painted once */
    sprite: [50, 54, function (c) {
      GG.dr.stand(c);
      c.fillStyle = '#1f2a2a'; c.fillRect(-18, -50, 36, 34);
      c.lineCap = 'round'; spiral(c, 0, -33, 13, 2.2, 0, '#ffd84a', 2.2);
    }], draw: ['qg-stage', GG.dr.scene(SET, 'screen-naturepatterns', BG, '#f6f4ea', '#faf8f0', '#f6f4ea', paintThing, board, label, SAY), effect, cardOf, order, kindOf, RUN, HOLD, 508, true] });
})(window.GG = window.GG || {});
