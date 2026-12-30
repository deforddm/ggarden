/* Guin's Garden - v1.452: Ganges, Nile, Mississippi or Okavango?

   A board of four great river deltas, the new land rivers build from the
   sand and mud they drop: the Ganges Delta in Bangladesh and India, the
   Nile Delta in Egypt, the Mississippi Delta in Louisiana and the
   Okavango Delta in Botswana. Each day three cards come up, each about
   one of them, and she says which it is about. On the board on the right,
   the card's one comes to life in its little window: mangrove trees grow
   along the Ganges Delta's channels, the Nile Delta spreads out green
   into a fan towards the sea, birds come in to land on the Mississippi
   Delta's wetlands, or the Okavango's flood spreads out over the sand.

   The coast waters board already says that a delta is named after a Greek
   letter, that it forms where a river slows down, and that the
   Mississippi's is shaped like a bird's foot, so this board says none of
   those.

   Sources (Wikipedia, River delta, Ganges Delta, Nile Delta, Mississippi
   River Delta and Okavango Delta):
   - the Ganges Delta: the world's largest river delta, more than 105,000
     square kilometres, mostly in Bangladesh and India; it drains the
     waters of mainly the Brahmaputra and the Ganges; also known as the
     Bengal Delta; one of the most fertile regions in the world, so
     nicknamed the Green Delta; its soil has large amounts of minerals and
     nutrients; the Sundarbans mangroves form the world's largest mangrove
     ecoregion, 20,400 square kilometres;
   - the Nile Delta: about 160 km long from north to south, beginning at
     Cairo; it covers 240 km of the Mediterranean coastline, from
     Alexandria in the west to Port Said in the east; it resembles a
     triangle or a flower when seen from above; the Nile splits into the
     Damietta and Rosetta branches, which flow into the Mediterranean at
     port cities of the same names; the Rosetta Stone was found in it in
     1799 in the port city of Rosetta; one of the world's largest deltas;
   - the Mississippi River Delta: where the Mississippi meets the Gulf of
     Mexico in Louisiana; about 12,000 square kilometres; the seventh-
     largest river delta on Earth; it drains about 41 per cent of the
     contiguous United States; the river has changed its course about
     every 1,000 to 1,500 years; a vital stopping point along the
     Mississippi Flyway; New Orleans became the birthplace of jazz between
     1910 and 1920;
   - the Okavango Delta: a vast inland delta in Botswana, in the Kalahari,
     one of the few that do not flow into a sea or ocean; nearly all the
     water reaching it evaporates or is given off by plants; 6,000 to
     15,000 square kilometres, with the season; its water comes from
     summer rain (January and February) in the highlands of Angola, and
     its flood peaks between June and August, in Botswana's dry winter; on
     22 June 2014 it became the 1000th site on the World Heritage List; it
     was named one of the Seven Natural Wonders of Africa.

   Other files: index.html (#screen-deltas), css/style.css (#yh-stage),
   src/data/changelog.js and the notebook's topic list (Rivers and oceans,
   with the deltas). */
(function (GG) {
  'use strict';
  var label = GG.dr.pillFn('rgba(58,90,72,0.84)');
  var rect = GG.dr.rect, nib = GG.dr.nib, sline = GG.dr.sline;
  var clamp = GG.dr.clamp, ease = GG.dr.ease, circ = GG.dr.circ;
  var WAIT = 11415;
  var CW = 600, CH = 400;
  var PER_DAY = 3;
  var KINDS = [
    { id: 'gan', name: 'Ganges Delta', short: 'Ganges', secret: 'In Bangladesh' },
    { id: 'nil', name: 'Nile Delta', short: 'Nile', secret: 'In Egypt' },
    { id: 'mis', name: 'Mississippi Delta', short: 'Mississippi', secret: 'In Louisiana' },
    { id: 'oka', name: 'Okavango Delta', short: 'Okavango', secret: 'In Botswana' }
  ];
  var CARDS = [
    { id: 'largestdelta', k: 'gan', name: 'Largest river delta', ask: 'It is the largest river delta in the world, more than 105,000 square kilometres.',
      says: 'Ganges Delta! It lies mostly in Bangladesh and India.' },
    { id: 'mangroves', k: 'gan', name: 'Mangrove forests', ask: 'The largest mangrove forests in the world, the Sundarbans, grow on it.',
      says: 'Ganges Delta! Its water comes mainly from two great rivers, the Ganges and the Brahmaputra.' },
    { id: 'greendelta', k: 'gan', name: 'The Green Delta', ask: 'Its soil is so good for growing plants that it has the nickname the Green Delta.',
      says: 'Ganges Delta! It is also called the Bengal Delta.' },
    { id: 'flowerabove', k: 'nil', name: 'A flower from above', ask: 'Seen from above, it looks like a triangle or a flower, spread along 240 kilometres of the Mediterranean coast.',
      says: 'Nile Delta! It reaches from Alexandria in the west to Port Said in the east.' },
    { id: 'rosetta', k: 'nil', name: 'The Rosetta Stone', ask: 'The Rosetta Stone was found on it in 1799, in the port city of Rosetta.',
      says: 'Nile Delta! It is one of the largest deltas in the world.' },
    { id: 'twobranches', k: 'nil', name: 'Two main branches', ask: 'Its river splits into two main branches, named after the port cities at their mouths, Damietta and Rosetta.',
      says: 'Nile Delta! It is about 160 kilometres long, from Cairo north to the sea.' },
    { id: 'seventh', k: 'mis', name: 'Seventh-largest', ask: 'It is the seventh-largest river delta on Earth, about 12,000 square kilometres, in Louisiana.',
      says: 'Mississippi Delta! Its river carries the water from about 41 per cent of the United States, not counting Alaska and Hawaii.' },
    { id: 'jazz', k: 'mis', name: 'Birthplace of jazz', ask: 'New Orleans, on it, became the birthplace of jazz between 1910 and 1920.',
      says: 'Mississippi Delta! It is where its river meets the Gulf of Mexico.' },
    { id: 'birdstop', k: 'mis', name: 'A stop for birds', ask: 'It is an important stopping place for birds on their long flights between north and south.',
      says: 'Mississippi Delta! Its river has changed its course about every 1,000 to 1,500 years, building new land each time.' },
    { id: 'neversea', k: 'oka', name: 'Never meets the sea', ask: 'Its river never reaches the sea: nearly all its water goes up into the air, in the Kalahari.',
      says: 'Okavango Delta! It is in Botswana, in southern Africa.' },
    { id: 'site1000', k: 'oka', name: 'The 1000th site', ask: 'In 2014 it became the 1000th place on the World Heritage List.',
      says: 'Okavango Delta! It was also named one of the Seven Natural Wonders of Africa.' },
    { id: 'winterflood', k: 'oka', name: 'A winter flood', ask: 'Its flood comes in the dry winter months, June to August, long after rain has fallen far away in Angola.',
      says: 'Okavango Delta! With the seasons it covers between 6,000 and 15,000 square kilometres.' }
  ];
  var RUN = 3.6, HOLD = 2.4;
  var QS = [
    { id: 'largestq', q: 'Which is the largest river delta in the world?',
      opts: ['The Ganges Delta', 'The Nile Delta', 'The Okavango Delta'], right: 0,
      why: 'The Ganges Delta, in Bangladesh and India, is the largest river delta in the world.' },
    { id: 'greenq', q: 'What is the nickname of the Ganges Delta?',
      opts: ['The Green Delta', 'The Blue Delta', 'The Red Delta'], right: 0,
      why: 'The Ganges Delta is so good for growing plants that it is nicknamed the Green Delta.' },
    { id: 'stoneq', q: 'Which famous stone was found in the Nile Delta in 1799?',
      opts: ['The Rosetta Stone', 'The Blarney Stone', 'The Stone of Scone'], right: 0,
      why: 'The Rosetta Stone was found in the Nile Delta in 1799, in the port city of Rosetta.' },
    { id: 'branchq', q: 'Into how many main branches does the Nile split in its delta?',
      opts: ['Two', 'Seven', 'Twenty'], right: 0,
      why: 'The Nile splits into two main branches in its delta, named after the port cities of Damietta and Rosetta.' },
    { id: 'jazzq', q: 'Which kind of music was born in New Orleans, on the Mississippi Delta?',
      opts: ['Jazz', 'Opera', 'Reggae'], right: 0,
      why: 'New Orleans, on the Mississippi Delta, became the birthplace of jazz between 1910 and 1920.' },
    { id: 'seventhq', q: 'How big is the Mississippi Delta, next to the other river deltas of the world?',
      opts: ['Seventh-largest', 'The largest', 'The smallest'], right: 0,
      why: 'The Mississippi Delta is the seventh-largest river delta on Earth.' },
    { id: 'seaq', q: 'Where does the water of the Okavango River end up?',
      opts: ['It goes up into the air in the Kalahari', 'It flows into the sea', 'It freezes into a glacier'], right: 0,
      why: 'The Okavango never reaches the sea: nearly all its water goes up into the air, in the Kalahari.' },
    { id: 'heritq', q: 'In 2014, the Okavango Delta became which place on the World Heritage List?',
      opts: ['The 1000th', 'The first', 'The 50th'], right: 0,
      why: 'On 22 June 2014, the Okavango Delta became the 1000th place on the World Heritage List.' }
  ];
  GG.DELTAS_FACTS = [
    'The Ganges Delta, in Bangladesh and India, is the largest river delta in the world, more than 105,000 square kilometres.',
    'The largest mangrove forests in the world, the Sundarbans, grow on the Ganges Delta.',
    'The Ganges Delta is so good for growing plants that it is nicknamed the Green Delta. It is also called the Bengal Delta.',
    'Seen from above, the Nile Delta looks like a triangle or a flower. It spreads along 240 kilometres of the Mediterranean coast.',
    'The Rosetta Stone was found in the Nile Delta in 1799, in the port city of Rosetta.',
    'In its delta the Nile splits into two main branches, named after the port cities at their mouths, Damietta and Rosetta.',
    'The Mississippi Delta, in Louisiana, is the seventh-largest river delta on Earth.',
    'New Orleans, on the Mississippi Delta, became the birthplace of jazz between 1910 and 1920.',
    'The Mississippi Delta is an important stopping place for birds on their long flights between north and south.',
    'The Okavango Delta, in Botswana, never reaches the sea: nearly all its water goes up into the air, in the Kalahari.',
    'The Okavango\u2019s flood comes in the dry winter months, June to August, long after rain has fallen far away in Angola.',
    'In 2014 the Okavango Delta became the 1000th place on the World Heritage List.'
  ];
  /* ---------- drawing helpers ---------- */
  var TAU = Math.PI * 2, GOLD = '#ffd84a', INK = '#2e3440';
  var SEA = '#4a8ac8', SEAL = '#7ab4e4', SAND = '#e8d29a', SANDD = '#d4b87a', GREEN = '#6aa84a', GREEND = '#4e8a3a', GREENL = '#8cc46a',
    WATER = '#5a9ad8', WET = '#7aa86a', SKY0 = '#8ac0ea', SKY1 = '#d8ecf8', STONE = '#4a4e58', STONEL = '#6a6e78';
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
  function words(c, txt, x, y, size, col) {
    c.font = '800 ' + (size || 18) + 'px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
    c.fillStyle = col || INK; c.fillText(txt, x, y);
  }
  function box(c, txt, x, y, w) { c.fillStyle = '#ffffff'; c.fillRect(x - w / 2, y - 15, w, 30); words(c, txt, x, y, 18, INK); }
  /* a little steady wobble, the same each time, from a number */
  function jit(n) { var s = Math.sin(n * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); }
  function rr(c, x, y, w, h, r) {
    r = Math.min(r, w / 2, h / 2);
    c.beginPath(); c.moveTo(x + r, y); c.lineTo(x + w - r, y); c.quadraticCurveTo(x + w, y, x + w, y + r);
    c.lineTo(x + w, y + h - r); c.quadraticCurveTo(x + w, y + h, x + w - r, y + h); c.lineTo(x + r, y + h);
    c.quadraticCurveTo(x, y + h, x, y + h - r); c.lineTo(x, y + r); c.quadraticCurveTo(x, y, x + r, y); c.closePath();
  }
  /* a river seen from above, coming in at (x0, y0) and splitting, again
     and again, into channels that end along the line from (x1, y1) to
     (x2, y1): n of them, the river w wide, each branch a little narrower,
     with a gentle wobble, like the branches of a tree */
  function channels(c, x0, y0, x1, x2, y1, n, w, col) {
    var ends = [], i;
    for (i = 0; i < n; i++) ends.push(x1 + (x2 - x1) * (n > 1 ? i / (n - 1) : 0.5));
    function grow(px, py, es, ww, d) {
      var ax = 0; es.forEach(function (e) { ax += e; }); ax /= es.length;
      nib(c, col || WATER, Math.max(1.2, ww));
      if (es.length === 1) {
        c.beginPath(); c.moveTo(px, py); c.quadraticCurveTo((px + ax) / 2 + (jit(ax + d) - 0.5) * 8, (py + y1) / 2, ax, y1); c.stroke();
        return;
      }
      var qx = px + (ax - px) * 0.4, qy = py + (y1 - py) * 0.4;
      c.beginPath(); c.moveTo(px, py); c.quadraticCurveTo((px + qx) / 2 + (jit(px + d) - 0.5) * 6, (py + qy) / 2, qx, qy); c.stroke();
      var h = Math.ceil(es.length / 2);
      grow(qx, qy, es.slice(0, h), ww * 0.72, d + 1);
      grow(qx, qy, es.slice(h), ww * 0.72, d + 2);
    }
    grow(x0, y0, ends, w, 0);
  }
  /* a mangrove tree standing in water, its foot at (x, y), s big, its
     roots arching down into the water */
  function mangrove(c, x, y, s) {
    c.save(); c.translate(x, y); c.scale(s, s);
    nib(c, '#7a5a3a', 2);
    c.beginPath(); c.moveTo(-8, 0); c.quadraticCurveTo(-6, -7, 0, -8); c.quadraticCurveTo(6, -7, 8, 0); c.stroke();
    nib(c, '#7a5a3a', 2.6); sline(c, 0, -8, 0, -18);
    c.fillStyle = GREEND; ell(c, 0, -22, 10, 7);
    c.fillStyle = GREEN; ell(c, -3, -24, 7, 5); ell(c, 4, -23, 6, 4.5);
    c.restore();
  }
  /* a white wading bird flying, s big, at (x, y), its wings at flap (-1 to 1) */
  function bird(c, x, y, s, flap) {
    c.save(); c.translate(x, y); c.scale(s, s);
    var f = flap || 0;
    c.fillStyle = '#ffffff'; ell(c, 0, 0, 7, 2.4);
    c.beginPath(); c.moveTo(-3, -0.5); c.quadraticCurveTo(-1, -8 * f - 2, 4, -9 * f - 1); c.quadraticCurveTo(2, -2, 2, 0); c.closePath(); c.fill();
    c.fillStyle = '#ffffff'; circ(c, 7.5, -1.2, 1.8);
    c.fillStyle = '#f2b84a'; c.beginPath(); c.moveTo(9, -1.6); c.lineTo(13, -1); c.lineTo(9, -0.4); c.closePath(); c.fill();
    nib(c, '#2e3440', 0.8); sline(c, -6.5, 0.6, -11, 1.4);
    c.restore();
  }
  /* a white wading bird standing in shallow water, s big, its feet at (x, y) */
  function wader(c, x, y, s) {
    c.save(); c.translate(x, y); c.scale(s, s);
    nib(c, '#2e3440', 0.9); sline(c, -1, 0, -1, -8); sline(c, 1, 0, 1.5, -8);
    c.fillStyle = '#ffffff'; ell(c, 0, -11, 6, 3.6, -0.2);
    nib(c, '#ffffff', 2); c.beginPath(); c.moveTo(4, -12); c.quadraticCurveTo(7, -16, 5, -20); c.stroke();
    c.fillStyle = '#ffffff'; circ(c, 5.5, -20.5, 2);
    c.fillStyle = '#f2b84a'; c.beginPath(); c.moveTo(7, -21); c.lineTo(11, -20); c.lineTo(7, -19.6); c.closePath(); c.fill();
    c.restore();
  }
  /* ---------- the pictures on the left, painted once ---------- */
  function paintThing(c, id) {
    c.lineCap = 'round'; c.lineJoin = 'round';
    c.save(); c.beginPath(); c.rect(18, 54, 184, 248); c.clip();
    var i;
    if (id === 'largestdelta') {
      /* a map, seen from above: the wide green delta, its many channels
         reaching down to the sea */
      c.fillStyle = GREEN; c.fillRect(18, 54, 184, 248);
      c.fillStyle = SEA; c.beginPath(); c.moveTo(18, 230); for (i = 0; i <= 8; i++) c.lineTo(18 + i * 23, 222 + jit(i) * 14); c.lineTo(202, 302); c.lineTo(18, 302); c.closePath(); c.fill();
      channels(c, 90, 54, 30, 190, 226, 7, 4);
      channels(c, 150, 54, 120, 196, 228, 3, 3);
      box(c, 'the largest', 110, 92, 130);
      tag(c, 'largest river delta', 110, 282);
    } else if (id === 'mangroves') {
      backdrop(c, 18, 54, 184, 130, SKY0, SKY1);
      backdrop(c, 18, 184, 184, 118, '#6aa0c8', '#4a80b0');
      [[44, 200, 1.6], [92, 196, 2.0], [142, 202, 1.7], [186, 198, 1.4]].forEach(function (m) { mangrove(c, m[0], m[1], m[2]); c.fillStyle = 'rgba(78,138,58,0.25)'; ell(c, m[0], m[1] + 14, 12 * m[2], 3); });
      c.fillStyle = 'rgba(255,255,255,0.35)'; c.fillRect(30, 240, 60, 2); c.fillRect(120, 262, 50, 2);
      tag(c, 'mangrove forests', 110, 282);
    } else if (id === 'greendelta') {
      backdrop(c, 18, 54, 184, 90, SKY0, SKY1);
      /* green fields running to the sky, with a channel winding through */
      backdrop(c, 18, 144, 184, 158, GREENL, GREEN);
      c.fillStyle = 'rgba(78,138,58,0.5)';
      for (i = 0; i < 5; i++) c.fillRect(18, 160 + i * 28, 184, 10);
      nib(c, WATER, 8); c.beginPath(); c.moveTo(100, 144); c.quadraticCurveTo(70, 200, 120, 240); c.quadraticCurveTo(160, 270, 130, 302); c.stroke();
      box(c, 'the Green Delta', 110, 96, 170);
      tag(c, 'the Green Delta', 110, 282);
    } else if (id === 'flowerabove') {
      /* the Nile Delta from above: the sea at the top, the desert, and the
         green fan of the delta opening out towards the sea */
      c.fillStyle = SAND; c.fillRect(18, 54, 184, 248);
      c.fillStyle = SEA; c.fillRect(18, 54, 184, 56);
      c.fillStyle = GREEN; c.beginPath(); c.moveTo(110, 250); c.quadraticCurveTo(40, 150, 30, 112); c.quadraticCurveTo(110, 96, 190, 112); c.quadraticCurveTo(180, 150, 110, 250); c.closePath(); c.fill();
      nib(c, WATER, 4); sline(c, 110, 302, 110, 250);
      nib(c, WATER, 3); c.beginPath(); c.moveTo(110, 250); c.quadraticCurveTo(80, 180, 66, 108); c.moveTo(110, 250); c.quadraticCurveTo(140, 180, 158, 106); c.stroke();
      tag(c, 'a flower from above', 110, 282);
    } else if (id === 'rosetta') {
      /* a dark stone slab with three bands of old writing on it */
      /* the stone on a wooden stand in a museum, wider than it is tall
         here, with its three bands of writing: little picture signs at
         the top, flowing writing in the middle and straight lines of
         letters below */
      backdrop(c, 18, 54, 184, 248, '#efe6d0', '#dcd0b4');
      c.fillStyle = '#9a7a52'; c.fillRect(30, 232, 160, 14); c.fillStyle = '#7a5e3e'; c.fillRect(40, 246, 10, 24); c.fillRect(170, 246, 10, 24);
      c.fillStyle = '#5e6270'; c.beginPath(); c.moveTo(34, 232); c.lineTo(36, 150); c.lineTo(60, 134); c.lineTo(150, 130); c.lineTo(186, 146); c.lineTo(186, 232); c.closePath(); c.fill();
      c.fillStyle = 'rgba(255,255,255,0.55)';
      for (i = 0; i < 9; i++) { var hx = 64 + i * 11, hy = 150 + (i % 2) * 2; if (i % 3 === 0) circ(c, hx, hy, 2.4); else if (i % 3 === 1) c.fillRect(hx - 2, hy - 2.5, 4, 5); else { c.beginPath(); c.moveTo(hx - 3, hy + 2.5); c.lineTo(hx, hy - 3); c.lineTo(hx + 3, hy + 2.5); c.closePath(); c.fill(); } }
      nib(c, 'rgba(255,255,255,0.45)', 1.2);
      for (i = 0; i < 4; i++) { var wy = 170 + i * 7; c.beginPath(); c.moveTo(44, wy); for (var wx = 44; wx < 178; wx += 6) c.quadraticCurveTo(wx + 1.5, wy - 2.5, wx + 3, wy); c.stroke(); }
      for (i = 0; i < 5; i++) { var ly = 202 + i * 6; sline(c, 44, ly, 178 - jit(i) * 14, ly); }
      box(c, '1799', 110, 92, 80);
      tag(c, 'the Rosetta Stone', 110, 282);
    } else if (id === 'twobranches') {
      c.fillStyle = SAND; c.fillRect(18, 54, 184, 248);
      c.fillStyle = SEA; c.fillRect(18, 54, 184, 50);
      c.fillStyle = GREENL; c.beginPath(); c.moveTo(110, 256); c.quadraticCurveTo(40, 150, 34, 104); c.lineTo(186, 104); c.quadraticCurveTo(180, 150, 110, 256); c.closePath(); c.fill();
      nib(c, WATER, 5); sline(c, 110, 302, 110, 256);
      nib(c, WATER, 4); c.beginPath(); c.moveTo(110, 256); c.quadraticCurveTo(70, 170, 60, 104); c.moveTo(110, 256); c.quadraticCurveTo(150, 170, 160, 104); c.stroke();
      words(c, 'Rosetta', 60, 124, 15, INK); words(c, 'Damietta', 160, 124, 15, INK);
      tag(c, 'two main branches', 110, 282);
    } else if (id === 'seventh') {
      c.fillStyle = WET; c.fillRect(18, 54, 184, 248);
      c.fillStyle = SEA; c.beginPath(); c.moveTo(18, 220); c.quadraticCurveTo(110, 200, 202, 226); c.lineTo(202, 302); c.lineTo(18, 302); c.closePath(); c.fill();
      channels(c, 110, 54, 60, 160, 214, 4, 4);
      box(c, '7th largest', 110, 92, 120);
      tag(c, 'seventh-largest', 110, 282);
    } else if (id === 'jazz') {
      backdrop(c, 18, 54, 184, 248, '#3e3a5a', '#5a4a6a');
      /* a shining trumpet */
      c.save(); c.translate(110, 170); c.rotate(-0.2);
      c.fillStyle = '#e8b83a'; c.fillRect(-60, -4, 90, 8);
      c.beginPath(); c.moveTo(30, -4); c.quadraticCurveTo(48, -6, 62, -22); c.lineTo(62, 22); c.quadraticCurveTo(48, 6, 30, 4); c.closePath(); c.fill();
      c.fillStyle = '#c8962a'; c.fillRect(-20, -18, 6, 14); c.fillRect(-8, -18, 6, 14); c.fillRect(4, -18, 6, 14);
      nib(c, '#e8b83a', 5); c.beginPath(); c.moveTo(-40, 4); c.quadraticCurveTo(-30, 26, 10, 18); c.stroke();
      c.fillStyle = '#c8962a'; c.fillRect(-66, -3, 8, 6);
      c.restore();
      box(c, '1910 to 1920', 110, 92, 140);
      tag(c, 'birthplace of jazz', 110, 282);
    } else if (id === 'birdstop') {
      backdrop(c, 18, 54, 184, 140, SKY0, SKY1);
      c.fillStyle = WET; c.fillRect(18, 194, 184, 108);
      c.fillStyle = '#6aa0c8'; ell(c, 80, 236, 50, 14); ell(c, 160, 262, 40, 10);
      [[50, 100, 1.4, 0.8], [96, 84, 1.2, -0.4], [150, 110, 1.3, 0.3], [120, 140, 1.1, -0.8]].forEach(function (b) { bird(c, b[0], b[1], b[2], b[3]); });
      [[64, 238, 1.5], [104, 240, 1.4], [150, 264, 1.3]].forEach(function (w) { wader(c, w[0], w[1], w[2]); });
      tag(c, 'a stop for birds', 110, 282);
    } else if (id === 'neversea') {
      backdrop(c, 18, 54, 184, 80, '#9ac8ec', '#f0e4c4');
      c.fillStyle = 'rgba(255,236,170,0.95)'; circ(c, 168, 86, 14);
      c.fillStyle = SAND; c.fillRect(18, 134, 184, 168);
      c.fillStyle = 'rgba(122,168,106,0.6)'; ell(c, 110, 210, 80, 48);
      channels(c, 110, 134, 40, 180, 262, 6, 4, 'rgba(90,154,216,0.9)');
      c.fillStyle = 'rgba(232,210,154,0.85)'; c.fillRect(18, 252, 184, 50);
      box(c, 'no sea', 110, 98, 90);
      tag(c, 'never meets the sea', 110, 282);
    } else if (id === 'site1000') {
      c.fillStyle = SAND; c.fillRect(18, 54, 184, 248);
      c.fillStyle = WET; ell(c, 110, 190, 84, 70);
      channels(c, 110, 100, 40, 180, 270, 6, 4);
      box(c, '1000th', 110, 186, 100);
      tag(c, 'the 1000th site', 110, 282);
    } else if (id === 'winterflood') {
      backdrop(c, 18, 54, 184, 100, SKY0, SKY1);
      c.fillStyle = '#c8b870'; c.fillRect(18, 154, 184, 148);
      c.fillStyle = 'rgba(90,154,216,0.85)'; c.beginPath(); c.moveTo(18, 170); c.quadraticCurveTo(110, 150, 202, 176); c.lineTo(202, 240); c.quadraticCurveTo(110, 262, 18, 236); c.closePath(); c.fill();
      c.fillStyle = 'rgba(255,255,255,0.35)'; c.fillRect(40, 196, 50, 2); c.fillRect(120, 214, 60, 2);
      box(c, 'June to August', 110, 100, 160);
      tag(c, 'a winter flood', 110, 282);
    }
    c.restore();
  }
  /* ---------- the board on the right: four windows, one for each ---------- */
  var BG = '#3a5a48';
  var IX = { gan: 238, nil: 284, mis: 330, oka: 376 }, IY = 86;
  var WX = { gan: 222, nil: 310, mis: 222, oka: 310 }, WY = { gan: 140, nil: 140, mis: 206, oka: 206 }, WW = 84, WH = 62;
  /* each window's go lasts 4 seconds; how far through it is, from 0 to 1 */
  function beat(t) { return (((+t || 0) % 4) + 4) % 4 / 4; }
  /* mangrove trees growing along the Ganges Delta's channels: how many,
     0 to 4 */
  function growing(f) { var u = clamp(+f || 0, 0, 1); return Math.min(4, Math.floor(4 * clamp((u - 0.1) / 0.6, 0, 1) + 1e-9)); }
  /* the Nile Delta spreading out green towards the sea: how far, 0 to 1 */
  function spreading(f) { var u = clamp(+f || 0, 0, 1); return ease(clamp((u - 0.1) / 0.6, 0, 1)); }
  /* birds coming in to land on the Mississippi Delta: how far, 0 to 1 */
  function landing(f) { var u = clamp(+f || 0, 0, 1); return ease(clamp((u - 0.1) / 0.65, 0, 1)); }
  /* the Okavango's flood spreading out over the sand: how far, 0 to 1 */
  function flooding(f) { var u = clamp(+f || 0, 0, 1); return ease(clamp((u - 0.15) / 0.6, 0, 1)); }
  function windowArt(c, k, x, y, t, lit) {
    c.save(); c.beginPath(); c.rect(x, y, WW, WH); c.clip();
    var f = lit ? beat(t) : 0.99, i;
    c.lineCap = 'round'; c.lineJoin = 'round';
    if (k === 'gan') {
      c.fillStyle = GREEN; c.fillRect(x, y, WW, WH);
      c.fillStyle = SEA; c.fillRect(x, y + 50, WW, 12);
      channels(c, x + 42, y, x + 8, x + 76, y + 52, 4, 2.4);
      var n = lit ? growing(f) : 4;
      [[x + 16, y + 34], [x + 66, y + 30], [x + 34, y + 46], [x + 56, y + 48]].slice(0, n).forEach(function (p) { mangrove(c, p[0], p[1], 0.55); });
    } else if (k === 'nil') {
      c.fillStyle = SAND; c.fillRect(x, y, WW, WH);
      c.fillStyle = SEA; c.fillRect(x, y, WW, 12);
      var s = lit ? spreading(f) : 1, top = y + 54 - s * 42, half = 4 + s * 34;
      c.fillStyle = GREEN; c.beginPath(); c.moveTo(x + 42, y + 54); c.quadraticCurveTo(x + 42 - half, top + 10, x + 42 - half * 0.9, top); c.quadraticCurveTo(x + 42, top - 4, x + 42 + half * 0.9, top); c.quadraticCurveTo(x + 42 + half, top + 10, x + 42, y + 54); c.closePath(); c.fill();
      nib(c, WATER, 2.4); sline(c, x + 42, y + WH, x + 42, y + 54);
    } else if (k === 'mis') {
      backdrop(c, x, y, WW, 30, SKY0, SKY1);
      c.fillStyle = WET; c.fillRect(x, y + 30, WW, WH - 30);
      c.fillStyle = '#6aa0c8'; ell(c, x + 42, y + 48, 32, 7);
      var g = lit ? landing(f) : 1;
      [[20, 50, 0], [44, 53, 1.3], [64, 48, 2.6]].forEach(function (p) {
        if (g >= 0.98) { wader(c, x + p[0], y + p[1], 0.5); return; }
        var bx = x + p[0] - (1 - g) * 60, by = y + p[1] - 8 - (1 - g) * 26;
        bird(c, bx, by, 0.6, lit ? Math.sin(t * 8 + p[2]) * 0.8 : 0.4);
      });
    } else {
      c.fillStyle = SAND; c.fillRect(x, y, WW, WH);
      var w = lit ? flooding(f) : 1;
      c.save(); c.beginPath(); c.rect(x, y, WW, 6 + w * (WH - 6)); c.clip();
      c.fillStyle = 'rgba(122,168,106,0.7)'; ell(c, x + 42, y + 30, 38, 26);
      channels(c, x + 42, y, x + 10, x + 74, y + 58, 5, 2.4, 'rgba(90,154,216,0.95)');
      c.restore();
    }
    c.restore();
  }
  var SAY = { gan: 'mangroves grow', nil: 'it spreads out green', mis: 'birds stop over', oka: 'the flood spreads' };
  function board(c, C, e, t) {
    GG.dr.signs(c, SET, 'screen-deltas', BG, 0.6, function (e2) {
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

  /* the key at the side: a little map of each */
  function sign(c, k, x, y) {
    c.save(); c.beginPath(); c.arc(x, y, 15, 0, TAU); c.clip();
    c.lineCap = 'round'; c.lineJoin = 'round';
    if (k === 'gan') { c.fillStyle = GREEN; c.fillRect(x - 15, y - 15, 30, 30); c.fillStyle = SEA; c.fillRect(x - 15, y + 7, 30, 8); channels(c, x, y - 15, x - 11, x + 11, y + 8, 4, 1.6); }
    else if (k === 'nil') { c.fillStyle = SAND; c.fillRect(x - 15, y - 15, 30, 30); c.fillStyle = SEA; c.fillRect(x - 15, y - 15, 30, 7); c.fillStyle = GREEN; c.beginPath(); c.moveTo(x, y + 12); c.quadraticCurveTo(x - 12, y - 2, x - 11, y - 8); c.lineTo(x + 11, y - 8); c.quadraticCurveTo(x + 12, y - 2, x, y + 12); c.closePath(); c.fill(); }
    else if (k === 'mis') { backdrop(c, x - 15, y - 15, 30, 16, SKY0, SKY1); c.fillStyle = WET; c.fillRect(x - 15, y + 1, 30, 14); bird(c, x - 1, y - 5, 0.7, 0.6); }
    else { c.fillStyle = SAND; c.fillRect(x - 15, y - 15, 30, 30); c.fillStyle = 'rgba(122,168,106,0.7)'; ell(c, x, y, 11, 9); channels(c, x, y - 15, x - 10, x + 10, y + 10, 4, 1.6); }
    c.restore();
  }
  function icon(c, id, x, y) {
    rect(c, BG, x - 16, y - 16, 32, 32);
    sign(c, id, x, y);
  }
  var effect = GG.dr.keyFx('Which delta is it?', KINDS, icon, [430, 156, 456, 528, 110, [140, 48, 44, 15, 'short', 1]]);

  /* ------------------------------------------------------------------ */
  var SET = GG.Deltas = GG.dr.kit('deltas', CARDS, KINDS, QS, RUN, HOLD, PER_DAY), order = SET.order, cardOf = SET.cardOf, kindOf = SET.kindOf;
  SET.beat = beat; SET.growing = growing; SET.spreading = spreading; SET.landing = landing; SET.flooding = flooding;
  GG.pickTable(SET, {
    key: 'deltas', pre: 'yh', per: PER_DAY, order: order, qs: QS, facts: GG.DELTAS_FACTS, next: 'nextCard',
    intro: 'The Ganges, Nile, Mississippi and Okavango deltas are four great river deltas: new land that a river builds from the sand and mud it carries.',
    q: 'Which delta is it?',
    run: 'Off to find out\u2026', more: 'And a question about deltas:',
    at: 'the deltas board'
  });
  GG.tableBase(SET, { label: ['DELTAS', 'deltas board'], prompt: ['Tap to look at the deltas board', 'Tap to look at today\u2019s deltas cards'], spot: [379, 1180, -300, 14, true, 2], key: 'deltas', pre: 'yh', hint: 'Near here there is a deltas board. Is each card about the Ganges, the Nile, the Mississippi or the Okavango Delta?', wait: WAIT, qs: QS, cw: CW, ch: CH,
    /* a little board on a stand, with a green delta fanning out to a blue sea on it. Painted once */
    sprite: [50, 54, function (c) {
      GG.dr.stand(c);
      c.fillStyle = BG; c.fillRect(-18, -50, 36, 34);
      c.fillStyle = SAND; c.fillRect(-14, -47, 28, 28);
      c.fillStyle = SEA; c.fillRect(-14, -47, 28, 7);
      c.fillStyle = GREEN; c.beginPath(); c.moveTo(0, -21); c.lineTo(-11, -40); c.lineTo(11, -40); c.closePath(); c.fill();
    }], draw: ['yh-stage', GG.dr.scene(SET, 'screen-deltas', BG, '#f6f4ea', '#faf8f0', '#f6f4ea', paintThing, board, label, SAY), effect, cardOf, order, kindOf, RUN, HOLD, 508, true] });
})(window.GG = window.GG || {});
