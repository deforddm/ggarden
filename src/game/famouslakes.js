/* Guin's Garden - v1.350: Baikal, Superior, Titicaca or Victoria?

   A famous lakes board: on the left of the card, a picture about one of
   four of the world's great lakes: Lake Baikal (the oldest and deepest),
   Lake Superior (the largest and coldest of the Great Lakes), Lake
   Titicaca (the highest large lake) or Lake Victoria (the largest lake in
   Africa); on the right, four windows, one for each, where the card's one
   lights up in gold and comes to life. Each day three cards come up, one
   at a time, out of twelve, and she says which lake it is. The water
   boards have lakes, bays and straits, and where the world's water is,
   but no lakes of their own. Checked (December 2026):
   - UNESCO World Heritage Centre, Lake Baikal: in south-east Siberia, the
     oldest (25 million years) and deepest (1,700 m) lake in the world; it
     contains 20% of the world's total unfrozen freshwater reserve; an
     outstanding variety of endemic flora and fauna; one of its most
     striking species is the Baikal seal.
   - US National Park Service (Pictured Rocks), Lake Superior: the third
     largest lake in the world by volume, enough to cover all of North and
     South America in about a foot (30 cm) of water; the coldest Great
     Lake, 4 C on average; the largest, coldest and most pristine of the
     Great Lakes; the youngest, forming between 10,000 and 7,500 years
     ago; "Gichigami", big water; called superior because it is more
     north, above the other Great Lakes. US EPA, Physical Features of the
     Great Lakes: the largest volume of the five.
   - NASA Earth Observatory, Lake Titicaca: at 3,812 m in the Andean
     Altiplano, the highest large lake in the world; more than 120 miles
     long and 50 miles wide; the centre of the Incan civilisation; it
     straddles the boundary between Peru and Bolivia. Smithsonian Magazine
     (2015): the Uros live on islands made of totora reeds, up to 12 feet
     thick, moored to the bottom with ropes, with new reeds always added
     on top to keep them floating.
   - NASA Earth Observatory, Lake Victoria's Falling Waters: bordered by
     Kenya, Tanzania and Uganda; Africa's largest lake; shallow, despite
     its size; the White Nile is its only outlet; it provides electricity
     (the Nalubaale Dam controls the flow into the Nile).
   Sparkles: 1 for each day's three, 1 more when all three were right, and
   1 for each of eight questions answered (one a day, after the three).
   Saved: Save.data.famouslakes = { days, right (days with all three right),
   best, day, got (that day's answers: card id -> kind id), gotDay, q,
   qDay, qId, hinted }. */
(function (GG) {
  'use strict';
  var label = GG.dr.pillFn('rgba(14,34,56,0.84)');
  var rect = GG.dr.rect, nib = GG.dr.nib, sline = GG.dr.sline;
  var clamp = GG.dr.clamp, ease = GG.dr.ease, circ = GG.dr.circ;
  var WAIT = 8355;
  var CW = 600, CH = 400;
  var PER_DAY = 3;
  var KINDS = [
    { id: 'bai', name: 'Lake Baikal', short: 'Baikal', secret: 'Oldest and deepest' },
    { id: 'sup', name: 'Lake Superior', short: 'Superior', secret: 'Coldest Great Lake' },
    { id: 'tit', name: 'Lake Titicaca', short: 'Titicaca', secret: 'Highest large lake' },
    { id: 'vic', name: 'Lake Victoria', short: 'Victoria', secret: 'Largest in Africa' }
  ];
  var CARDS = [
    { id: 'old', k: 'bai', name: '25 million years', ask: 'It is about 25 million years old, the oldest lake in the world.',
      says: 'Lake Baikal! It is in Siberia, in Russia.' },
    { id: 'fifth', k: 'bai', name: 'A fifth of it all', ask: 'It holds about a fifth of all the unfrozen fresh water in the world.',
      says: 'Lake Baikal! It is the deepest lake in the world, too.' },
    { id: 'seal', k: 'bai', name: 'A seal of its own', ask: 'One of its most striking animals is a seal that lives in its fresh water.',
      says: 'Lake Baikal! Many of its plants and animals live nowhere else.' },
    { id: 'big', k: 'sup', name: 'Big water', ask: 'One old name for it, Gichigami, means big water.',
      says: 'Lake Superior! It is called Superior because it lies further north, above the other Great Lakes.' },
    { id: 'cover', k: 'sup', name: 'Cover two continents', ask: 'It holds enough water to cover all of North and South America about 30 centimetres deep.',
      says: 'Lake Superior! It is the largest of the Great Lakes.' },
    { id: 'cold', k: 'sup', name: 'Coldest of five', ask: 'It is the coldest of the Great Lakes, about 4 \u00b0C on average.',
      says: 'Lake Superior! It is the youngest of them too: it formed between 10,000 and 7,500 years ago.' },
    { id: 'high', k: 'tit', name: 'High in the Andes', ask: 'At 3,812 metres above the sea, it is the highest large lake in the world.',
      says: 'Lake Titicaca! It lies between Peru and Bolivia.' },
    { id: 'reeds', k: 'tit', name: 'Islands of reeds', ask: 'On it, the Uros people live on islands they make from thick mats of totora reeds.',
      says: 'Lake Titicaca! They keep adding new reeds on top, so the islands stay afloat.' },
    { id: 'inca', k: 'tit', name: 'Heart of the Inca', ask: 'Long ago, it was the centre of the Inca civilisation.',
      says: 'Lake Titicaca! It is more than 120 miles long.' },
    { id: 'three', k: 'vic', name: 'Three countries', ask: 'Its shores are in Kenya, Tanzania and Uganda.',
      says: 'Lake Victoria! It is the largest lake in Africa.' },
    { id: 'nile', k: 'vic', name: 'Out flows the Nile', ask: 'The White Nile is the only river that flows out of it.',
      says: 'Lake Victoria! A dam where it flows out makes electricity.' },
    { id: 'shallow', k: 'vic', name: 'Big but shallow', ask: 'It is huge, but for its size it is surprisingly shallow.',
      says: 'Lake Victoria! Millions of people live near its shores.' }
  ];
  var RUN = 3.6, HOLD = 2.4;
  var QS = [
    { id: 'age', q: 'About how old is Lake Baikal?',
      opts: ['25 million years', '250 years', '2,500 years'], right: 0,
      why: 'It is about 25 million years old, the oldest lake in the world.' },
    { id: 'fifth', q: 'About how much of the world\u2019s unfrozen fresh water is in Lake Baikal?',
      opts: ['A fifth', 'A hundredth', 'Half'], right: 0,
      why: 'It holds about a fifth of all the unfrozen fresh water in the world.' },
    { id: 'gichigami', q: 'What does Gichigami, an old name for Lake Superior, mean?',
      opts: ['Big water', 'Cold stone', 'Blue sky'], right: 0,
      why: 'Gichigami means big water.' },
    { id: 'cold', q: 'About how warm is Lake Superior\u2019s water, on average?',
      opts: ['About 4 \u00b0C', 'About 25 \u00b0C', 'About 60 \u00b0C'], right: 0,
      why: 'It is the coldest of the Great Lakes, about 4 \u00b0C on average.' },
    { id: 'reeds', q: 'What do the Uros people make their islands on Lake Titicaca from?',
      opts: ['Reeds', 'Bricks', 'Ice'], right: 0,
      why: 'They make them from thick mats of totora reeds.' },
    { id: 'high', q: 'How high above the sea is Lake Titicaca?',
      opts: ['3,812 metres', '38 metres', '381 metres'], right: 0,
      why: 'At 3,812 metres, it is the highest large lake in the world.' },
    { id: 'nile', q: 'Which river flows out of Lake Victoria?',
      opts: ['The White Nile', 'The Amazon', 'The Thames'], right: 0,
      why: 'The White Nile is the only river that flows out of it.' },
    { id: 'inca', q: 'Long ago, which people\u2019s civilisation was centred on Lake Titicaca?',
      opts: ['The Inca', 'The Romans', 'The Vikings'], right: 0,
      why: 'Lake Titicaca was the centre of the Inca civilisation.' }
  ];
  GG.FAMOUSLAKES_FACTS = [
    'Lake Baikal, in Siberia, Russia, is about 25 million years old. It is the oldest lake in the world, and the deepest.',
    'Lake Baikal holds about a fifth of all the unfrozen fresh water in the world.',
    'Lake Baikal has many plants and animals found nowhere else, like the Baikal seal.',
    'Lake Superior is the largest and coldest of the Great Lakes. On average, its water is about 4 \u00b0C.',
    'Lake Superior holds enough water to cover all of North and South America about 30 centimetres deep.',
    'Lake Superior is called Superior because it lies further north, above the other Great Lakes. One old name for it, Gichigami, means big water.',
    'Lake Titicaca, between Peru and Bolivia, is 3,812 metres above sea level. It is the highest large lake in the world.',
    'On Lake Titicaca, the Uros people live on islands made of thick mats of totora reeds, tied to the lake bed with ropes.',
    'Lake Victoria, in Kenya, Tanzania and Uganda, is the largest lake in Africa. The White Nile is the only river that flows out of it.'
  ];

  /* ---------- drawing helpers ---------- */
  var TAU = Math.PI * 2, GOLD = '#ffd84a', INK = '#0e2238', WATER = '#3a82c8', DEEP = '#1e4a8a', LAND = '#9ac86a';
  function rnd(i, k) { var v = Math.sin(i * 12.9898 + k * 78.233) * 43758.5453; return v - Math.floor(v); }
  function poly(c, P) { c.beginPath(); c.moveTo(P[0], P[1]); for (var i = 2; i < P.length; i += 2) c.lineTo(P[i], P[i + 1]); c.closePath(); c.fill(); }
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
  function txt(c, s, x, y, col, size) {
    c.font = '800 ' + (size || 15) + 'px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
    c.fillStyle = col; c.fillText(s, x, y);
  }
  /* each lake's outline, roughly, for a map: points scaled by s about (x, y) */
  var SHAPES = {
    bai: [-0.55, 0.85, -0.35, 0.55, -0.1, 0.3, 0.15, 0.05, 0.3, -0.25, 0.42, -0.6, 0.55, -0.9, 0.65, -0.85, 0.55, -0.5, 0.42, -0.15, 0.25, 0.15, 0.02, 0.42, -0.25, 0.7, -0.45, 0.95],
    sup: [-0.95, 0.05, -0.6, -0.3, -0.2, -0.5, 0.2, -0.45, 0.55, -0.55, 0.9, -0.3, 0.75, 0.0, 0.4, 0.15, 0.1, 0.3, -0.2, 0.2, -0.45, 0.35, -0.7, 0.25],
    tit: [-0.5, -0.55, -0.1, -0.7, 0.35, -0.45, 0.25, -0.1, 0.5, 0.25, 0.35, 0.55, 0.0, 0.7, -0.2, 0.4, -0.45, 0.2, -0.3, -0.1],
    vic: [0.8, 0.0, 0.77, 0.25, 0.52, 0.38, 0.39, 0.54, 0.21, 0.64, 0.0, 0.56, -0.2, 0.61, -0.45, 0.62, -0.65, 0.47, -0.71, 0.23, -0.56, 0.0, -0.52, -0.17, -0.58, -0.42, -0.41, -0.56, -0.21, -0.66, 0.0, -0.8, 0.22, -0.68, 0.35, -0.48, 0.45, -0.33, 0.58, -0.19]
  };
  function lake(c, k, x, y, s, col) {
    var P = SHAPES[k], Q = [];
    for (var i = 0; i < P.length; i += 2) Q.push(x + P[i] * s, y + P[i + 1] * s);
    c.fillStyle = col || WATER; poly(c, Q);
  }
  function waves(c, x0, x1, y, col, n) {
    nib(c, col || 'rgba(255,255,255,0.7)', 1.6);
    for (var i = 0; i < (n || 3); i++) { var yy = y + i * 10, xx = x0 + (i % 2) * 8; c.beginPath(); for (var x = xx; x < x1; x += 2) c.lineTo(x, yy + Math.sin((x - xx) / 5) * 2); c.stroke(); }
  }
  function mountains(c, x0, x1, base, h, col, cap) {
    var n = Math.round((x1 - x0) / 40);
    for (var i = 0; i < n; i++) {
      var mx = x0 + (i + 0.5) * (x1 - x0) / n, mh = h * (0.7 + rnd(i, 7) * 0.5), mw = (x1 - x0) / n * 0.8;
      c.fillStyle = col; poly(c, [mx - mw, base, mx, base - mh, mx + mw, base]);
      if (cap) { c.fillStyle = '#f4f8fc'; poly(c, [mx - mw * 0.3, base - mh * 0.7, mx, base - mh, mx + mw * 0.3, base - mh * 0.7]); }
    }
  }
  function seal(c, x, y, s) {
    c.fillStyle = '#7a7e88'; c.beginPath(); c.ellipse(x, y, 14 * s, 11 * s, 0, 0, TAU); c.fill();
    c.fillStyle = '#1a1a20'; circ(c, x - 5 * s, y - 2 * s, 2.2 * s); circ(c, x + 5 * s, y - 2 * s, 2.2 * s);
    c.fillStyle = '#2a2a30'; c.beginPath(); c.ellipse(x, y + 4 * s, 2.5 * s, 1.8 * s, 0, 0, TAU); c.fill();
    nib(c, '#e8e8ec', 0.8); for (var i = -1; i <= 1; i += 2) { sline(c, x + i * 4 * s, y + 5 * s, x + i * 11 * s, y + 3 * s); sline(c, x + i * 4 * s, y + 6 * s, x + i * 11 * s, y + 7 * s); }
  }
  function reedIsland(c, x, y, w) {
    c.fillStyle = '#d8b860'; c.beginPath(); c.ellipse(x, y, w, w * 0.28, 0, 0, TAU); c.fill();
    nib(c, '#b8963c', 1); for (var i = -4; i <= 4; i++) sline(c, x + i * w / 5, y - w * 0.2, x + i * w / 5 + 4, y + w * 0.2);
    /* a little reed house */
    c.fillStyle = '#c8a44a'; poly(c, [x - w * 0.35, y - 2, x - w * 0.35, y - w * 0.4, x - w * 0.1, y - w * 0.62, x + w * 0.15, y - w * 0.4, x + w * 0.15, y - 2]);
    nib(c, '#9a7a2a', 1); for (var j = 0; j < 4; j++) sline(c, x - w * 0.32 + j * w * 0.12, y - 3, x - w * 0.32 + j * w * 0.12, y - w * 0.38);
  }
  function thermo(c, x, y, h, f) {
    c.fillStyle = '#f4f4f4'; c.fillRect(x - 5, y - h, 10, h); circ(c, x, y + 4, 9);
    c.fillStyle = '#3a8ae0'; circ(c, x, y + 4, 6); c.fillRect(x - 2.5, y - h * f, 5, h * f + 4);
    nib(c, '#6a7a8a', 1); for (var i = 1; i < 5; i++) sline(c, x + 5, y - i * h / 5, x + 9, y - i * h / 5);
  }

  /* ---------- the pictures on the left, painted once ---------- */
  function paintThing(c, id) {
    c.lineCap = 'round'; c.lineJoin = 'round';
    c.save(); c.beginPath(); c.rect(18, 54, 184, 248); c.clip();
    var i;
    if (id === 'old') {
      backdrop(c, 18, 54, 184, 248, '#a8d0ec', '#7ab0d8');
      c.fillStyle = LAND; c.fillRect(18, 54, 184, 248);
      lake(c, 'bai', 96, 178, 82, DEEP);
      txt(c, '25,000,000', 110, 80, INK, 22);
      tag(c, 'years old', 110, 270);
    } else if (id === 'fifth') {
      backdrop(c, 18, 54, 184, 248, '#eaf2f8', '#d4e4f0');
      /* five buckets: the world's unfrozen fresh water, one of them blue */
      for (i = 0; i < 5; i++) {
        var bx = 42 + (i % 3) * 52 + (i > 2 ? 26 : 0), by = i > 2 ? 200 : 120;
        c.fillStyle = '#9aa4b0'; poly(c, [bx - 18, by - 22, bx + 18, by - 22, bx + 14, by + 18, bx - 14, by + 18]);
        c.fillStyle = i === 0 ? WATER : '#c8d0d8'; poly(c, [bx - 16, by - 14, bx + 16, by - 14, bx + 13, by + 15, bx - 13, by + 15]);
      }
      tag(c, 'one in every five', 110, 268);
    } else if (id === 'seal') {
      backdrop(c, 18, 54, 184, 248, '#bcd8ee', '#4a86c0');
      waves(c, 30, 196, 150, 'rgba(255,255,255,0.6)', 4);
      c.fillStyle = 'rgba(30,74,138,0.55)'; c.beginPath(); c.ellipse(110, 196, 46, 10, 0, 0, TAU); c.fill();
      seal(c, 110, 180, 2.2);
      tag(c, 'a freshwater seal', 110, 270);
    } else if (id === 'big') {
      backdrop(c, 18, 54, 184, 248, '#cfe6f6', '#9ccbec');
      c.fillStyle = '#2a6aa8'; c.fillRect(18, 150, 184, 152);
      waves(c, 24, 200, 168, 'rgba(255,255,255,0.55)', 5);
      c.fillStyle = '#6a9a4a'; c.fillRect(18, 140, 184, 12);
      tag(c, 'big water', 110, 100);
    } else if (id === 'cover') {
      backdrop(c, 18, 54, 184, 248, '#0e2240', '#1a3a64');
      /* the Americas, under a thin blue sheet */
      c.fillStyle = '#7ab860';
      poly(c, [70, 76, 120, 70, 150, 90, 128, 120, 112, 150, 100, 160, 86, 134, 60, 110]);
      poly(c, [108, 170, 140, 176, 150, 200, 132, 240, 118, 272, 110, 250, 104, 214]);
      c.fillStyle = 'rgba(80,160,240,0.45)';
      poly(c, [64, 72, 124, 66, 156, 88, 134, 122, 150, 196, 136, 244, 120, 278, 104, 252, 98, 212, 82, 140, 54, 110]);
      tag(c, 'two continents', 110, 284);
    } else if (id === 'cold') {
      backdrop(c, 18, 54, 184, 248, '#dcecf8', '#a8cce8');
      c.fillStyle = '#2a6aa8'; c.fillRect(18, 190, 184, 112);
      waves(c, 24, 200, 206, 'rgba(255,255,255,0.6)', 4);
      thermo(c, 150, 170, 90, 0.18);
      txt(c, '4 \u00b0C', 76, 130, INK, 28);
      tag(c, 'cold all year', 110, 280);
    } else if (id === 'high') {
      backdrop(c, 18, 54, 184, 248, '#7ab4ec', '#c4e0f6');
      mountains(c, 18, 202, 200, 90, '#8a7a6a', true);
      c.fillStyle = '#c4b088'; c.fillRect(18, 196, 184, 106);
      c.fillStyle = '#2a6aa8'; c.beginPath(); c.ellipse(110, 238, 80, 22, 0, 0, TAU); c.fill();
      tag(c, '3,812 metres up', 110, 84);
    } else if (id === 'reeds') {
      backdrop(c, 18, 54, 184, 248, '#a8d4f4', '#3a7ab8');
      c.fillStyle = '#2a6aa8'; c.fillRect(18, 150, 184, 152);
      reedIsland(c, 110, 196, 70);
      nib(c, '#5a7a3a', 2); for (i = 0; i < 6; i++) sline(c, 30 + i * 5, 260, 28 + i * 6, 228 - rnd(i, 3) * 14);
      tag(c, 'an island of reeds', 110, 90);
    } else if (id === 'inca') {
      backdrop(c, 18, 54, 184, 248, '#e8d8b8', '#c8b088');
      /* stone walls, fitted the way old Andean walls were */
      c.fillStyle = '#9a8e7e';
      for (i = 0; i < 4; i++) for (var j = 0; j < 4; j++) {
        var sx = 34 + j * 40 + (i % 2) * 18, sy = 96 + i * 34;
        if (sx > 180) continue;
        GG.roundRect(c, sx, sy, 36, 30, 7); c.fill();
      }
      c.fillStyle = '#2a6aa8'; c.fillRect(18, 236, 184, 66);
      tag(c, 'long ago', 110, 270);
    } else if (id === 'three') {
      backdrop(c, 18, 54, 184, 248, '#d8e8c8', '#c0d8a8');
      c.fillStyle = '#e8c890'; c.fillRect(18, 54, 92, 120); c.fillStyle = '#c8d890'; c.fillRect(110, 54, 92, 120); c.fillStyle = '#d8b8a0'; c.fillRect(18, 174, 184, 128);
      lake(c, 'vic', 110, 172, 80);
      nib(c, '#7a6a5a', 1.5); c.setLineDash([5, 4]); sline(c, 110, 54, 110, 112); sline(c, 18, 174, 46, 174); sline(c, 172, 174, 202, 174); c.setLineDash([]);
      tag(c, 'three countries', 110, 280);
    } else if (id === 'nile') {
      backdrop(c, 18, 54, 184, 248, '#d8e8c8', '#c0d8a8');
      lake(c, 'vic', 110, 214, 76);
      nib(c, WATER, 7); c.beginPath(); c.moveTo(102, 160); c.bezierCurveTo(96, 130, 124, 112, 112, 60); c.stroke();
      c.fillStyle = '#8a8a90'; c.fillRect(92, 150, 22, 6);
      tag(c, 'one river out', 152, 100);
    } else if (id === 'shallow') {
      backdrop(c, 18, 54, 184, 248, '#cfe6f6', '#a8d0ec');
      /* a cut through the lake: wide, but not deep */
      c.fillStyle = '#b89a6a'; c.fillRect(18, 170, 184, 132);
      c.fillStyle = WATER; c.beginPath(); c.moveTo(18, 170); c.bezierCurveTo(60, 196, 160, 196, 202, 170); c.closePath(); c.fill();
      nib(c, '#ffffff', 2); sline(c, 30, 158, 190, 158); sline(c, 30, 152, 30, 164); sline(c, 190, 152, 190, 164);
      tag(c, 'wide, but not deep', 110, 250);
    }
    c.restore();
  }

  /* ---------- the board on the right: four windows, one for each ---------- */
  var BG = '#0e2238';
  var IX = { bai: 238, sup: 284, tit: 330, vic: 376 }, IY = 86;
  var WX = { bai: 222, sup: 310, tit: 222, vic: 310 }, WY = { bai: 140, sup: 140, tit: 206, vic: 206 }, WW = 84, WH = 62;
  function windowArt(c, k, x, y, t, lit) {
    c.save(); c.beginPath(); c.rect(x, y, WW, WH); c.clip();
    var m = lit ? 0.5 + 0.5 * Math.sin(t * 2) : 0;
    c.fillStyle = LAND; c.fillRect(x, y, WW, WH);
    if (k === 'tit') { mountains(c, x, x + WW, y + 26, 18, '#8a7a6a', true); }
    lake(c, k, x + WW / 2, y + WH / 2 + (k === 'tit' ? 8 : 0), k === 'bai' ? 30 : k === 'vic' ? 26 : 34, k === 'bai' ? DEEP : WATER);
    if (lit) {
      if (k === 'bai') seal(c, x + WW / 2 + 4, y + WH / 2 - 2, 0.5 + m * 0.15);
      else if (k === 'sup') waves(c, x + 20, x + 64, y + 24 + m * 3, 'rgba(255,255,255,0.8)', 2);
      else if (k === 'tit') reedIsland(c, x + WW / 2, y + WH / 2 + 10, 12);
      else { nib(c, WATER, 3); sline(c, x + WW / 2, y + WH / 2 - 18, x + WW / 2 - 2, y + WH / 2 - 18 - 14 * m - 6); }
    }
    c.restore();
  }
  function board(c, C, e, t) {
    GG.dr.signs(c, SET, 'screen-famouslakes', BG, 0.6, function (e2) {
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
  var SAY = { bai: 'the oldest and deepest', sup: 'big and cold', tit: 'high in the Andes', vic: 'where the Nile begins' };

  /* the key at the side: each lake's own outline */
  function sign(c, k, x, y) {
    c.fillStyle = LAND; circ(c, x, y, 15);
    c.save(); c.beginPath(); c.arc(x, y, 14, 0, TAU); c.clip();
    lake(c, k, x, y, k === 'bai' ? 13 : 12, k === 'bai' ? DEEP : WATER);
    c.restore();
  }
  function icon(c, id, x, y) {
    rect(c, BG, x - 16, y - 16, 32, 32);
    sign(c, id, x, y);
  }
  var effect = GG.dr.keyFx('Which lake is it?', KINDS, icon, [430, 156, 456, 528, 110, [140, 48, 44, 15, 'name', 1]]);

  /* ------------------------------------------------------------------ */
  var SET = GG.FamousLakes = GG.dr.kit('famouslakes', CARDS, KINDS, QS, RUN, HOLD, PER_DAY), order = SET.order, cardOf = SET.cardOf, kindOf = SET.kindOf;
  GG.pickTable(SET, {
    key: 'famouslakes', pre: 'xj', per: PER_DAY, order: order, qs: QS, facts: GG.FAMOUSLAKES_FACTS, next: 'nextCard',
    intro: 'Here are four of the world\u2019s great lakes, each famous for something.',
    q: 'Which lake is it?',
    run: 'Off to find out\u2026', more: 'And a question about lakes:',
    at: 'the famous lakes board'
  });
  GG.tableBase(SET, { label: ['LAKES', 'famous lakes board'], prompt: ['Tap to look at the famous lakes', 'Tap to look at today\u2019s lake cards'], spot: [277, 1180, -300, 14, true, 2], key: 'famouslakes', pre: 'xj', hint: 'Near here there is a famous lakes board. Is each card about Lake Baikal, Lake Superior, Lake Titicaca or Lake Victoria?', wait: WAIT, qs: QS, cw: CW, ch: CH,
    /* a little board on a stand, with a lake on a map. Painted once */
    sprite: [50, 54, function (c) {
      GG.dr.stand(c);
      c.fillStyle = LAND; c.fillRect(-18, -46, 36, 30);
      lake(c, 'sup', 0, -31, 14);
    }], draw: ['xj-stage', GG.dr.scene(SET, 'screen-famouslakes', BG, '#f6f4ea', '#faf8f0', '#f6f4ea', paintThing, board, label, SAY), effect, cardOf, order, kindOf, RUN, HOLD, 508, true] });
})(window.GG = window.GG || {});
