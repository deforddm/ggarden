/* Guin's Garden - v1.290: Cap, gills, stem or mycelium?

   A mushroom board: on the left of the card, something about a mushroom
   or the fungus it grows from, like a red cap with white spots, the thin
   flaps under a cap, a cup at the bottom of a stem or a ring of mushrooms
   on a lawn; on the right, a dark board with a mushroom drawn from the
   side, cut through the ground, so its threads in the soil show too. Each
   day three cards come up, one at a time, out of twelve, and she says
   which part it is about: the cap, the gills, the stem or the mycelium,
   the web of threads that is the fungus's main body. Then that part of
   the drawing lights up in gold. It goes with the spore print table
   (v1.80), whose prints are drawn by the gills, and the microbe board
   (v1.246); neither names the parts of a fungus.
   Every fact was checked (December 2026):
   - Royal Botanic Gardens, Kew, "The hidden world of fungi": webs of very
     thin threads ("mycelium") spread through soil and through wood or
     leaves, and are the bodies of fungi; fungi produce spore-bearing
     bodies such as mushrooms when conditions are right; spores are
     transported by wind, water or animals; fungi form relationships with
     most trees and plants, their threads wrapping round plant roots, and
     help plants get water.
   - Wytham Woods (University of Oxford), "How to make a spore print"
     (as on the spore print table): spores are formed on the gills, and a
     cap laid on card leaves a print of them.
   - Woodland Trust, "Fly agaric": cap "scarlet or orange colour,
     sometimes with white wart-like spots"; gills "white to cream located
     under the cap. Closely packed"; stem white, with "a large skirt"; the
     base "a bulbous volva (cup-like base from which the stem emerges)";
     it "can grow to 20cm across and 30cm tall".
   - Royal Horticultural Society, "Fairy rings": the mycelium spreads
     gradually outwards, dying out in the centre; toadstools appear along
     its advancing front, so they come up in rings; colonies expand by
     about 30 cm a year and may exist for hundreds of years.
   Sparkles: 1 for each day's three, 1 more when all three were right, and
   1 for each of eight questions answered (one a day, after the three).
   Saved: Save.data.mushrooms = { days, right (days with all three right),
   best, day, got (that day's answers: card id -> kind id), gotDay, q,
   qDay, qId, hinted }. */
(function (GG) {
  'use strict';
  var label = GG.dr.pillFn('rgba(24,30,20,0.84)');
  var rect = GG.dr.rect, nib = GG.dr.nib, sline = GG.dr.sline, words = GG.dr.words;
  var clamp = GG.dr.clamp, ease = GG.dr.ease, circ = GG.dr.circ, ell = GG.dr.ell;
  var WAIT = 6555;
  var CW = 600, CH = 400;
  var PER_DAY = 3;
  var KINDS = [
    { id: 'cap', name: 'Cap', short: 'Cap', secret: 'The top' },
    { id: 'gills', name: 'Gills', short: 'Gills', secret: 'Under the cap' },
    { id: 'stem', name: 'Stem', short: 'Stem', secret: 'Holds it up' },
    { id: 'myc', name: 'Mycelium', short: 'Mycelium', secret: 'Threads underground' }
  ];
  var CARDS = [
    { id: 'spots', k: 'cap', name: 'Red with white spots', ask: 'On a fly agaric it is scarlet or orange, sometimes with white spots like warts.',
      says: 'Cap! A fly agaric\u2019s cap is scarlet or orange, and often has white spots.' },
    { id: 'umbrella', k: 'cap', name: 'Like an umbrella', ask: 'The round top of a mushroom, often shaped like a little umbrella.',
      says: 'Cap! The cap is the top of the mushroom, with the gills underneath it.' },
    { id: 'wide', k: 'cap', name: 'Up to 20 cm across', ask: 'On a big fly agaric it can be 20 centimetres across.',
      says: 'Cap! A fly agaric\u2019s cap can grow to 20 centimetres across, as wide as a big plate.' },
    { id: 'where', k: 'gills', name: 'Where spores form', ask: 'This is where a mushroom\u2019s tiny spores are made.',
      says: 'Gills! The spores form on the gills, under the cap, and drop out when they are ready.' },
    { id: 'flaps', k: 'gills', name: 'Thin flaps', ask: 'Thin flaps packed close together under the cap, like the pages of a book.',
      says: 'Gills! A fly agaric\u2019s gills are white to cream, packed close together under the cap.' },
    { id: 'print', k: 'gills', name: 'A print on card', ask: 'Lay a cap on card overnight and they leave a print of their pattern.',
      says: 'Gills! The spores that drop from the gills draw their pattern on the card.' },
    { id: 'skirt', k: 'stem', name: 'A skirt round it', ask: 'On a fly agaric it is white, with a floppy skirt near the top.',
      says: 'Stem! A fly agaric\u2019s white stem has a large skirt hanging round it.' },
    { id: 'volva', k: 'stem', name: 'A cup at the bottom', ask: 'On a fly agaric it comes up out of a cup at its base, called a volva.',
      says: 'Stem! The stem of a fly agaric comes up out of a cup-like base called a volva.' },
    { id: 'lift', k: 'stem', name: 'Lifts it up', ask: 'It holds the cap up above the fallen leaves.',
      says: 'Stem! The stem holds the cap up, and a fly agaric can stand 30 centimetres tall.' },
    { id: 'threads', k: 'myc', name: 'Threads in the soil', ask: 'A web of very thin threads spreading through the soil, rotting wood and dead leaves.',
      says: 'Mycelium! The web of threads is the main body of the fungus, and the mushroom grows up from it.' },
    { id: 'ring', k: 'myc', name: 'A fairy ring', ask: 'Under a lawn it spreads outwards, and mushrooms come up in a ring along its edge.',
      says: 'Mycelium! In a fairy ring it spreads about 30 centimetres a year, and some rings last hundreds of years.' },
    { id: 'roots', k: 'myc', name: 'Round tree roots', ask: 'Its threads wrap round the roots of trees and help them get water.',
      says: 'Mycelium! Fungus threads wrap round the roots of most trees and plants and help them get water.' }
  ];
  var RUN = 3.6, HOLD = 2.4;
  var QS = [
    { id: 'web', q: 'What is the hidden web of fungus threads called?',
      opts: ['Mycelium', 'A spore', 'A gill'], right: 0,
      why: 'The mycelium is a web of very thin threads in soil or wood. It is the main body of the fungus.' },
    { id: 'spores', q: 'Where do a mushroom\u2019s spores form?',
      opts: ['On the gills', 'Inside the stem', 'In the soil'], right: 0,
      why: 'The spores form on the gills, the thin flaps under the cap.' },
    { id: 'ring', q: 'About how far does a fairy ring\u2019s fungus spread each year?',
      opts: ['About 30 centimetres', 'About 3 metres', 'About 1 millimetre'], right: 0,
      why: 'A fairy ring\u2019s fungus spreads outwards about 30 centimetres a year, and mushrooms come up along its edge.' },
    { id: 'colour', q: 'What colour is a fly agaric\u2019s cap?',
      opts: ['Red or orange', 'Pale blue', 'Bright purple'], right: 0,
      why: 'A fly agaric\u2019s cap is scarlet or orange, sometimes with white spots.' },
    { id: 'volva', q: 'What is the cup at the bottom of a fly agaric\u2019s stem called?',
      opts: ['A volva', 'A cap', 'A spore print'], right: 0,
      why: 'The cup at the bottom is called a volva. The stem comes up out of it.' },
    { id: 'roots', q: 'How do fungus threads help many trees?',
      opts: ['They help them get water', 'They hold the leaves on tight', 'They make the bark'], right: 0,
      why: 'Fungus threads wrap round tree roots and help the trees get water.' },
    { id: 'what', q: 'What are mushrooms for?',
      opts: ['Spreading spores', 'Storing water', 'Catching sunlight'], right: 0,
      why: 'Mushrooms carry spores, which travel to new places to start new fungi.' },
    { id: 'travel', q: 'How are spores carried to new places?',
      opts: ['By wind, water or animals', 'Only by rain, never by wind', 'Only by moles'], right: 0,
      why: 'Spores are carried to new places by the wind, by water or by animals.' }
  ];
  GG.MUSHROOM_FACTS = [
    'A mushroom has a cap on top, gills underneath it and a stem that holds it up.',
    'The spores form on the gills. Laid on card, a cap leaves a print of its gills in spores.',
    'The main body of a fungus is its mycelium, a web of very thin threads in soil, wood or leaves.',
    'Mushrooms come up from the mycelium when the conditions are right, to spread spores.',
    'Spores travel to new places on the wind, in water or on animals.',
    'A fly agaric has a scarlet or orange cap, sometimes with white spots, and can grow 20 centimetres across.',
    'A fly agaric\u2019s white stem has a skirt near the top and comes up out of a cup-like base called a volva.',
    'In a fairy ring the mycelium spreads outwards about 30 centimetres a year, and some rings last hundreds of years.',
    'Fungus threads wrap round the roots of most trees and plants and help them get water.'
  ];

  var TAU = Math.PI * 2, GOLD = '#ffd84a';
  /* a mushroom standing at (x, y), the foot of its stem, s across its cap;
     o: { red (a fly agaric), skirt, volva, tall (stem height in caps) } */
  function shroom(c, x, y, s, o) {
    o = o || {};
    var h = s * (o.tall || 0.9), cw = s / 2, top = y - h;
    if (o.volva) { c.fillStyle = '#efe6d0'; ell(c, x, y - s * 0.04, s * 0.17, s * 0.1); }
    c.fillStyle = '#f4f0e4'; c.beginPath(); c.moveTo(x - s * 0.09, y); c.lineTo(x - s * 0.07, top); c.lineTo(x + s * 0.07, top); c.lineTo(x + s * 0.09, y); c.closePath(); c.fill();
    nib(c, 'rgba(120,100,70,0.35)', 1.5); c.stroke();
    if (o.skirt) { c.fillStyle = '#fbf8ee'; c.beginPath(); c.moveTo(x - s * 0.08, top + h * 0.18); c.quadraticCurveTo(x - s * 0.16, top + h * 0.34, x - s * 0.12, top + h * 0.36); c.lineTo(x + s * 0.12, top + h * 0.36); c.quadraticCurveTo(x + s * 0.16, top + h * 0.34, x + s * 0.08, top + h * 0.18); c.closePath(); c.fill(); nib(c, 'rgba(120,100,70,0.35)', 1.2); c.stroke(); }
    c.fillStyle = o.red ? '#e8dcc0' : '#d8c8a8'; ell(c, x, top, cw * 0.95, s * 0.06);
    c.fillStyle = o.red ? '#d42a1e' : '#9a6a3a'; c.beginPath(); c.moveTo(x - cw, top); c.quadraticCurveTo(x - cw, top - s * 0.42, x, top - s * 0.42); c.quadraticCurveTo(x + cw, top - s * 0.42, x + cw, top); c.closePath(); c.fill();
    if (o.red) { c.fillStyle = '#ffffff'; var S = [[-0.3, -0.12], [-0.1, -0.3], [0.14, -0.22], [0.32, -0.1], [-0.04, -0.12], [0.22, -0.34], [-0.26, -0.26]]; for (var i = 0; i < S.length; i++) ell(c, x + S[i][0] * s, top + S[i][1] * s, s * 0.035, s * 0.025); }
    else { c.fillStyle = 'rgba(255,255,255,0.18)'; ell(c, x - cw * 0.35, top - s * 0.26, cw * 0.3, s * 0.06, -0.3); }
  }
  /* threads in the ground, from (x, y), spreading w wide and d deep */
  function threads(c, x, y, w, d, col, n) {
    nib(c, col, 1.6);
    for (var i = 0; i < (n || 14); i++) {
      var a = (i / ((n || 14) - 1)) * Math.PI, ex = x + Math.cos(a) * w * (0.6 + (i % 3) * 0.2), ey = y + Math.sin(a) * d * (0.5 + (i % 2) * 0.5);
      c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo((x + ex) / 2 + ((i % 2) ? 8 : -8), (y + ey) / 2 + 6, ex, ey); c.stroke();
    }
  }
  function leaves(c, y0, y1, n) {
    var L = ['#c8782a', '#a85a1e', '#d8a03a', '#8a5a2a'];
    for (var i = 0; i < n; i++) { c.fillStyle = L[i % 4]; ell(c, 22 + (i * 47) % 178, y0 + (i * 29) % (y1 - y0), 9, 4, (i * 0.7) % 3); }
  }

  /* ---------- the pictures on the left, painted once ---------- */
  function paintThing(c, id) {
    c.lineCap = 'round'; c.lineJoin = 'round';
    c.save(); c.beginPath(); c.rect(18, 54, 184, 248); c.clip();
    var i, x, y, a;
    var wood = function () {
      rect(c, '#cfe0c4', 18, 54, 184, 248);
      rect(c, '#e8e8e0', 40, 54, 14, 190); rect(c, '#e8e8e0', 160, 54, 12, 190);
      c.fillStyle = '#3a3a3a'; for (i = 0; i < 6; i++) { c.fillRect(40, 70 + i * 30, 8, 3); c.fillRect(164, 84 + i * 28, 6, 3); }
      rect(c, '#6a8a4a', 18, 236, 184, 66); leaves(c, 240, 296, 16);
    };
    if (id === 'spots') { wood(); shroom(c, 110, 262, 120, { red: true, skirt: true, volva: true }); }
    else if (id === 'umbrella') {
      rect(c, '#c8d8e0', 18, 54, 184, 248);
      nib(c, 'rgba(90,110,140,0.45)', 2); for (i = 0; i < 18; i++) { x = 24 + (i * 41) % 176; y = 60 + (i * 23) % 120; sline(c, x, y, x - 3, y + 10); }
      rect(c, '#5a8a3a', 18, 240, 184, 62);
      shroom(c, 110, 262, 130, { tall: 0.75 }); shroom(c, 46, 262, 50, { tall: 0.8 }); shroom(c, 172, 266, 40, { tall: 0.8 });
    } else if (id === 'wide') {
      wood(); shroom(c, 110, 270, 150, { red: true, tall: 0.55 });
      rect(c, '#f4e08a', 35, 104, 150, 16); nib(c, '#6a5a2a', 1.5); c.strokeRect(35, 104, 150, 16);
      for (i = 0; i <= 20; i++) sline(c, 35 + i * 7.5, 104, 35 + i * 7.5, 104 + (i % 5 === 0 ? 10 : 5));
    } else if (id === 'where' || id === 'flaps') {
      rect(c, id === 'where' ? '#2a3a24' : '#3a2a1e', 18, 54, 184, 248);
      x = 110; y = id === 'where' ? 140 : 178;
      c.fillStyle = id === 'where' ? '#d42a1e' : '#9a6a3a'; ell(c, x, y, 92, id === 'where' ? 34 : 92);
      c.fillStyle = '#f2ead6'; ell(c, x, y + (id === 'where' ? 6 : 0), 84, id === 'where' ? 26 : 84);
      nib(c, '#c8b894', 1.4);
      for (i = 0; i < 72; i++) { a = i * TAU / 72; var ry = id === 'where' ? 26 / 84 : 1; sline(c, x + Math.cos(a) * 16, y + (id === 'where' ? 6 : 0) + Math.sin(a) * 16 * ry, x + Math.cos(a) * 82, y + (id === 'where' ? 6 : 0) + Math.sin(a) * 82 * ry); }
      c.fillStyle = '#f4f0e4'; ell(c, x, y + (id === 'where' ? 6 : 0), 14, id === 'where' ? 6 : 14);
      if (id === 'where') { c.fillStyle = 'rgba(255,248,220,0.85)'; for (i = 0; i < 40; i++) circ(c, 40 + (i * 37) % 140, 180 + (i * 53) % 116, 1.4 + (i % 3) * 0.5); }
    } else if (id === 'print') {
      rect(c, '#8a6a4a', 18, 54, 184, 248);
      rect(c, '#fbfaf4', 34, 120, 152, 150);
      c.fillStyle = 'rgba(90,60,40,0.75)';
      for (i = 0; i < 64; i++) { a = i * TAU / 64; c.beginPath(); c.moveTo(110 + Math.cos(a) * 10, 195 + Math.sin(a) * 10); c.lineTo(110 + Math.cos(a + 0.03) * 62, 195 + Math.sin(a + 0.03) * 62); c.lineTo(110 + Math.cos(a - 0.03) * 62, 195 + Math.sin(a - 0.03) * 62); c.closePath(); c.fill(); }
      c.fillStyle = '#fbfaf4'; circ(c, 110, 195, 9);
      c.fillStyle = '#9a6a3a'; ell(c, 150, 92, 40, 16); c.fillStyle = '#d8c8a8'; ell(c, 150, 98, 36, 8);
    } else if (id === 'skirt') {
      wood(); shroom(c, 110, 268, 110, { red: true, skirt: true, tall: 1.3 });
    } else if (id === 'volva') {
      rect(c, '#cfe0c4', 18, 54, 184, 248); rect(c, '#7a5a3a', 18, 232, 184, 70); rect(c, '#6a8a4a', 18, 220, 184, 16);
      shroom(c, 110, 236, 120, { red: true, skirt: true, volva: true, tall: 1.05 });
      c.fillStyle = '#efe6d0'; c.beginPath(); c.moveTo(86, 236); c.quadraticCurveTo(86, 262, 110, 264); c.quadraticCurveTo(134, 262, 134, 236); c.closePath(); c.fill();
      nib(c, '#b8a888', 1.5); c.stroke();
    } else if (id === 'lift') {
      rect(c, '#d8e4cc', 18, 54, 184, 248); rect(c, '#6a5038', 18, 250, 184, 52);
      leaves(c, 236, 298, 30);
      shroom(c, 110, 262, 96, { tall: 1.6 });
    } else if (id === 'threads') {
      rect(c, '#cfe0c4', 18, 54, 184, 70); rect(c, '#6a8a4a', 18, 116, 184, 14); rect(c, '#6a4a30', 18, 128, 184, 174);
      shroom(c, 110, 130, 56, { tall: 0.8 });
      threads(c, 110, 132, 96, 160, 'rgba(250,246,232,0.9)', 22);
      c.fillStyle = '#8a6a4a'; for (i = 0; i < 9; i++) ell(c, 30 + (i * 53) % 160, 160 + (i * 37) % 130, 7, 4, i);
    } else if (id === 'ring') {
      rect(c, '#7ab85a', 18, 54, 184, 248);
      nib(c, 'rgba(60,110,40,0.4)', 2); for (i = 0; i < 40; i++) { x = 22 + (i * 31) % 176; y = 60 + (i * 47) % 236; sline(c, x, y, x + 2, y - 7); }
      c.fillStyle = 'rgba(40,90,30,0.35)'; ell(c, 110, 178, 76, 64);
      for (i = 0; i < 16; i++) { a = i * TAU / 16; x = 110 + Math.cos(a) * 70; y = 180 + Math.sin(a) * 58; shroom(c, x, y + 8, 22, { tall: 0.7 }); }
    } else if (id === 'roots') {
      rect(c, '#cfe0c4', 18, 54, 184, 60); rect(c, '#6a8a4a', 18, 106, 184, 10); rect(c, '#6a4a30', 18, 114, 184, 188);
      rect(c, '#7a5a3a', 96, 54, 28, 64);
      var RT = [[110, 118, 80, 160, 40, 200, 9], [110, 118, 140, 170, 184, 210, 9], [110, 118, 110, 190, 108, 252, 9], [76, 166, 62, 220, 74, 270, 5], [146, 174, 168, 230, 150, 282, 5]];
      /* fine white threads spreading out into the soil from the roots */
      nib(c, 'rgba(250,246,232,0.8)', 1.2);
      for (i = 0; i < 40; i++) { x = 28 + (i * 37) % 164; y = 150 + (i * 53) % 140; c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + ((i % 2) ? 10 : -10), y + 6, x + ((i % 3) - 1) * 14, y + 16); c.stroke(); }
      for (i = 0; i < RT.length; i++) { nib(c, '#a8805a', RT[i][6]); c.beginPath(); c.moveTo(RT[i][0], RT[i][1]); c.quadraticCurveTo(RT[i][2], RT[i][3], RT[i][4], RT[i][5]); c.stroke(); }
      /* and wound round the roots themselves */
      nib(c, 'rgba(255,252,240,0.9)', 1.2);
      for (i = 0; i < RT.length; i++) {
        c.beginPath();
        for (var j = 0; j <= 90; j++) {
          var f = j / 90, q = 1 - f, px = q * q * RT[i][0] + 2 * q * f * RT[i][2] + f * f * RT[i][4], py = q * q * RT[i][1] + 2 * q * f * RT[i][3] + f * f * RT[i][5];
          var w = Math.sin(j * 0.75) * RT[i][6] * 0.55;
          if (j) c.lineTo(px + w, py - w * 0.3); else c.moveTo(px + w, py - w * 0.3);
        }
        c.stroke();
      }
    }
    c.restore();
  }

  /* ---------- the board on the right: a mushroom cut through the ground ---------- */
  var BG = '#18201a';
  var IX = { cap: 238, gills: 284, stem: 330, myc: 376 }, IY = 86;
  var SX = 218, SY = 136, SW = 180, SH = 136, GROUND = 236, MX = 308;
  function part(c, k, x, y, s, col, w) {
    /* the board's mushroom, or a little one on a sign (s: its scale) */
    var gy = y + 66 * s;
    if (k === 'myc') {
      nib(c, col, w);
      for (var i = 0; i < 9; i++) { var a = (i / 8) * Math.PI, ex = x + Math.cos(a) * 80 * s, ey = gy + 4 * s + Math.sin(a) * 30 * s; c.beginPath(); c.moveTo(x, gy + 2 * s); c.quadraticCurveTo((x + ex) / 2 + ((i % 2) ? 6 : -6) * s, (gy + ey) / 2 + 6 * s, ex, ey); c.stroke(); }
      return;
    }
    c.fillStyle = col;
    if (k === 'cap') { c.beginPath(); c.moveTo(x - 56 * s, y); c.quadraticCurveTo(x - 56 * s, y - 40 * s, x, y - 40 * s); c.quadraticCurveTo(x + 56 * s, y - 40 * s, x + 56 * s, y); c.closePath(); c.fill(); }
    else if (k === 'gills') { c.beginPath(); c.ellipse(x, y + 1 * s, 52 * s, 7 * s, 0, 0, TAU); c.fill(); }
    else { c.beginPath(); c.moveTo(x - 8 * s, y + 6 * s); c.lineTo(x - 10 * s, gy); c.lineTo(x + 10 * s, gy); c.lineTo(x + 8 * s, y + 6 * s); c.closePath(); c.fill(); }
  }
  function whole(c, x, y, s, lit, colOn, colOff, w) {
    ['myc', 'stem', 'gills', 'cap'].forEach(function (k) { part(c, k, x, y, s, k === lit ? colOn : colOff[k], k === 'myc' ? w : 0); });
    if (lit !== 'gills' && s > 0.5) { nib(c, 'rgba(120,100,70,0.6)', 1.2); for (var i = -4; i <= 4; i++) sline(c, x + i * 10, y + 1, x + i * 11.5, y + 6); }
  }
  var DIM = { cap: '#5a4a3e', gills: '#7a7062', stem: '#6a665a', myc: 'rgba(200,196,176,0.5)' };
  var SIGN = { cap: '#4a4038', gills: '#5a5448', stem: '#55524a', myc: 'rgba(160,156,140,0.6)' };
  function sign(c, k, x, y) {
    c.fillStyle = '#0c120e'; circ(c, x, y, 15);
    c.save(); c.beginPath(); c.arc(x, y, 14, 0, TAU); c.clip();
    whole(c, x, y - 6, 0.17, k, '#f0eadc', SIGN, 1.6);
    nib(c, '#7a6a50', 1); sline(c, x - 14, y - 6 + 66 * 0.17, x + 14, y - 6 + 66 * 0.17);
    c.restore();
  }
  function board(c, C, e, t) {
    GG.dr.signs(c, SET, 'screen-mushrooms', BG, 0.6, function (e2) {
      KINDS.forEach(function (K) { sign(e2, K.id, IX[K.id], IY); });
      e2.globalAlpha = 1;
      e2.fillStyle = '#26301f'; e2.fillRect(SX, SY, SW, GROUND - SY);
      e2.fillStyle = '#3a2c20'; e2.fillRect(SX, GROUND, SW, SY + SH - GROUND);
      nib(e2, '#5a7a3a', 3); sline(e2, SX, GROUND, SX + SW, GROUND);
      whole(e2, MX, 170, 1, null, '', DIM, 2);
    });
    if (e <= 0) return;
    var k = C.k, g = ease(clamp((e - 0.1) / 0.4, 0, 1)), d = clamp((e - 0.6) / 0.25, 0, 1);
    c.globalAlpha = clamp(e * 3, 0, 1); nib(c, GOLD, 3); c.beginPath(); c.arc(IX[k], IY, 17, 0, TAU); c.stroke();
    c.globalAlpha = g; part(c, k, MX, 170, 1, GOLD, 2.6);
    if (k === 'gills') { nib(c, '#8a6a10', 1.2); for (var i = -4; i <= 4; i++) sline(c, MX + i * 10, 171, MX + i * 11.5, 176); }
    c.globalAlpha = d;
    c.font = '800 15px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
    c.fillStyle = GOLD; c.fillText(SAY[k], 308, 288);
    c.fillStyle = '#eef0ff'; c.fillText(kindOf(k).name, 308, 122);
    c.globalAlpha = 1;
  }
  var SAY = { cap: 'the top of the mushroom', gills: 'where the spores form', stem: 'holds the cap up', myc: 'the hidden threads' };

  function icon(c, id, x, y) {
    rect(c, BG, x - 16, y - 16, 32, 32);
    sign(c, id, x, y);
  }
  var effect = GG.dr.keyFx('Which part?', KINDS, icon, [430, 156, 456, 528, 110, [140, 48, 44, 15, 'name', 1]]);

  /* ------------------------------------------------------------------ */
  var SET = GG.Mushrooms = GG.dr.kit('mushrooms', CARDS, KINDS, QS, RUN, HOLD, PER_DAY), order = SET.order, cardOf = SET.cardOf, kindOf = SET.kindOf;
  GG.pickTable(SET, {
    key: 'mushrooms', pre: 'mu', per: PER_DAY, order: order, qs: QS, facts: GG.MUSHROOM_FACTS, next: 'nextCard',
    intro: 'A mushroom has a cap on top, gills under the cap and a stem. Under the ground is the mycelium, a web of fine threads that is the main body of the fungus.',
    q: 'Which part is it about?',
    run: 'Watch the mushroom board\u2026', more: 'And a question about mushrooms:',
    at: 'the mushroom board'
  });
  GG.tableBase(SET, { label: ['FUNGI', 'mushroom board'], prompt: ['Tap to name the part', 'Tap to look at today\u2019s mushroom cards'], spot: [217, 1180, -300, 13, true, 2], key: 'mushrooms', pre: 'mu', hint: 'Near here there is a mushroom board. Is each card about the cap, the gills, the stem or the mycelium?', wait: WAIT, qs: QS, cw: CW, ch: CH,
    /* a little dark board on a stand, with a red mushroom on it.
       Painted once */
    sprite: [50, 54, function (c) {
      GG.dr.stand(c);
      c.fillStyle = '#18201a'; c.fillRect(-18, -46, 36, 30);
      c.fillStyle = '#f4f0e4'; c.fillRect(-3, -32, 6, 12);
      c.fillStyle = '#d42a1e'; c.beginPath(); c.moveTo(-12, -31); c.quadraticCurveTo(-12, -42, 0, -42); c.quadraticCurveTo(12, -42, 12, -31); c.closePath(); c.fill();
      c.fillStyle = '#ffffff'; circ(c, -5, -37, 1.6); circ(c, 4, -38, 1.6); circ(c, 0, -34, 1.3);
    }], draw: ['mu-stage', GG.dr.scene(SET, 'screen-mushrooms', BG, '#eef0ff', '#f6f8ff', '#eef0ff', paintThing, board, label, SAY), effect, cardOf, order, kindOf, RUN, HOLD, 508, true] });
})(window.GG = window.GG || {});
