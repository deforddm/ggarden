/* Guin's Garden - v1.370: Delta, estuary, fjord or lagoon?

   A coast waters board: on the left of the card, a picture about one of
   four places where rivers, ice and the sea shape the coast: a delta (new
   land a river builds from the mud it drops, named after a Greek letter,
   shaped like a bird's foot where the Mississippi meets the sea), an
   estuary (where a river meets the sea and the water is brackish, a calm,
   safe place for small fish, shellfish and birds, with big cities round
   many of them), a fjord (a deep valley carved by a glacier and flooded by
   the sea, its name from Norwegian, usually deepest far inland) or a
   lagoon (water kept apart from the sea by a reef or a sandbar, the
   middle of an atoll, its name from the Italian laguna); on the right,
   four little windows, where the card's one lights up in gold and comes
   to life. Each day three cards come up, one at a time, out of twelve,
   and she says which it is. The water boards have lakes, bays and
   straits, wetlands and the great rivers, but none on these.
   Checked (December 2026):
   - National Geographic Education, "Delta": a river slows near its mouth
     and drops its sediment, which builds new land; a mature delta has
     smaller, shallower channels called distributaries; the word comes from
     a triangle-shaped Greek letter; the Nile makes an arcuate (fan-shaped)
     delta and the Mississippi a bird-foot delta; the biggest is the
     Ganges-Brahmaputra delta, and Bangladesh lies almost entirely on it;
     deltas are usually fertile farmland.
   - National Geographic Education, "Estuary": where a freshwater river
     or stream meets the ocean; brackish water is somewhat salty, but not
     as salty as the ocean; tides bring the largest flow of salt water; the
     calm waters are a safe area for small fish, shellfish and migrating
     birds; oysters help keep the water clean; Ur grew up near the
     Euphrates estuary, and Jakarta, New York City and Tokyo around
     estuaries.
   - National Geographic Education, "Fjord": long, deep and narrow, carved
     by glaciers, often in a U-shaped valley with steep rock walls, usually
     deepest farther inland; found mainly in Norway, Chile, New Zealand,
     Canada and Greenland; Sognefjorden in Norway is more than 160
     kilometres long.
   - Wikipedia, "Fjord": the word comes from Norwegian, from the Old Norse
     for a body of water used for passage and ferrying; the sea floods the
     valley once the ice melts; most have a rocky ridge, a sill, at the
     mouth.
   - NOAA's National Ocean Service, "What is a lagoon?": water separated
     from larger waters by a natural barrier such as a sandbar or a reef;
     the word comes from the Italian laguna, a pond or lake; an atoll's
     lagoon lies inside a ring of coral that grew up around an island as
     it sank; coastal lagoons are usually joined to the sea by an inlet.
   Sparkles: 1 for each day's three, 1 more when all three were right, and
   1 for each of eight questions answered (one a day, after the three).
   Saved: Save.data.coastwaters = { days, right (days with all three
   right), best, day, got (that day's answers: card id -> kind id), gotDay,
   q, qDay, qId, hinted }. */
(function (GG) {
  'use strict';
  var label = GG.dr.pillFn('rgba(28,48,60,0.84)');
  var rect = GG.dr.rect, nib = GG.dr.nib, sline = GG.dr.sline;
  var clamp = GG.dr.clamp, ease = GG.dr.ease, circ = GG.dr.circ;
  var WAIT = 8955;
  var CW = 600, CH = 400;
  var PER_DAY = 3;
  var KINDS = [
    { id: 'del', name: 'Delta', short: 'Delta', secret: 'A river fans out' },
    { id: 'est', name: 'Estuary', short: 'Estuary', secret: 'Fresh meets salt' },
    { id: 'fjo', name: 'Fjord', short: 'Fjord', secret: 'Carved by ice' },
    { id: 'lag', name: 'Lagoon', short: 'Lagoon', secret: 'Cut off by a barrier' }
  ];
  var CARDS = [
    { id: 'greek', k: 'del', name: 'A Greek letter', ask: 'It is named after a triangle-shaped letter of the Greek alphabet.',
      says: 'Delta! Many of them are fan-shaped, like the letter.' },
    { id: 'slows', k: 'del', name: 'The river slows', ask: 'It forms where a river slows down near the sea and drops its sand and mud, which build up into new land.',
      says: 'Delta! Its rich mud makes the land good for growing crops.' },
    { id: 'birdfoot', k: 'del', name: 'Like a bird\u2019s foot', ask: 'The Mississippi makes one with a few long channels spread apart, so it looks like a bird\u2019s foot.',
      says: 'Delta! The Nile makes a fan-shaped one.' },
    { id: 'brackish', k: 'est', name: 'Brackish water', ask: 'Fresh river water mixes with salty sea water here, so the water is a little salty, but not as salty as the sea.',
      says: 'Estuary! Water like this is called brackish.' },
    { id: 'safe', k: 'est', name: 'A safe place', ask: 'Where a river meets the sea, its calm, sheltered waters are a safe place for small fish, shellfish and migrating birds.',
      says: 'Estuary! Oysters help keep the water there clean.' },
    { id: 'cities', k: 'est', name: 'Cities by the sea', ask: 'Big cities such as New York, Tokyo and Jakarta grew up around one, where a river meets the sea.',
      says: 'Estuary! Ur, one of the very first cities, was near one too.' },
    { id: 'glacier', k: 'fjo', name: 'A glacier\u2019s valley', ask: 'A glacier carved out a deep, steep-sided valley, and then the sea flooded in.',
      says: 'Fjord! Its valley is often shaped like a U.' },
    { id: 'norse', k: 'fjo', name: 'An old Norse word', ask: 'Its name comes from Norwegian, from an old word for water that people crossed by boat.',
      says: 'Fjord! Norway has many famous ones.' },
    { id: 'deep', k: 'fjo', name: 'Deepest inland', ask: 'It is long, narrow and deep, with steep rock walls, and it is usually deepest far inland.',
      says: 'Fjord! One in Norway is more than 160 kilometres long.' },
    { id: 'barrier', k: 'lag', name: 'Kept apart by a reef', ask: 'A coral reef or a sandbar keeps its water apart from the open sea.',
      says: 'Lagoon! It is usually joined to the sea by a narrow gap called an inlet.' },
    { id: 'coral', k: 'lag', name: 'Inside a coral ring', ask: 'On an atoll, it is the water in the middle of a ring of coral.',
      says: 'Lagoon! The coral ring grew up around an island that slowly sank.' },
    { id: 'pond', k: 'lag', name: 'Italian for pond', ask: 'Its name comes from the Italian word laguna, which means a pond or a lake.',
      says: 'Lagoon! A natural barrier keeps its water apart from the sea.' }
  ];
  var RUN = 3.6, HOLD = 2.4;
  var QS = [
    { id: 'brack', q: 'What is brackish water?',
      opts: ['Somewhat salty water', 'Very cold water', 'Water with lots of ice'], right: 0,
      why: 'Brackish water is a little salty, but not as salty as the sea.' },
    { id: 'carved', q: 'What carved the valleys that became fjords?',
      opts: ['Glaciers', 'Strong winds', 'Ocean waves'], right: 0,
      why: 'Glaciers carved them, and then the sea flooded in.' },
    { id: 'distrib', q: 'What are the smaller channels that a river splits into on a delta called?',
      opts: ['Distributaries', 'Tributaries', 'Meanders'], right: 0,
      why: 'They are called distributaries.' },
    { id: 'italian', q: 'Which language does the word lagoon come from?',
      opts: ['Italian', 'Greek', 'Norwegian'], right: 0,
      why: 'It comes from the Italian laguna, which means a pond or a lake.' },
    { id: 'bangla', q: 'Which country lies almost entirely on the world\u2019s biggest delta?',
      opts: ['Bangladesh', 'Switzerland', 'Mongolia'], right: 0,
      why: 'Bangladesh lies almost entirely on the delta of the Ganges and Brahmaputra rivers.' },
    { id: 'calm', q: 'Why are estuaries a safe place for small fish and shellfish?',
      opts: ['Their waters are calm', 'They are very deep', 'They are frozen solid'], right: 0,
      why: 'Their calm, sheltered waters make a safe place for small fish, shellfish and migrating birds.' },
    { id: 'atoll', q: 'What surrounds the lagoon of an atoll?',
      opts: ['A ring of coral', 'A range of mountains', 'A tall wall of ice'], right: 0,
      why: 'A ring of coral surrounds it.' },
    { id: 'deepest', q: 'Where is a fjord usually deepest?',
      opts: ['Far inland', 'At its mouth', 'Near a beach'], right: 0,
      why: 'A fjord is usually deepest far inland, and a rocky ridge called a sill often lies across its mouth.' }
  ];
  GG.COASTWATERS_FACTS = [
    'A delta forms where a river slows down near its mouth and drops the sand and silt it carries, building new land.',
    'The word delta comes from a triangle-shaped Greek letter, and many deltas are fan-shaped.',
    'On a delta, a river splits into smaller, shallower channels called distributaries.',
    'The Mississippi makes a delta shaped like a bird\u2019s foot. The Nile makes a fan-shaped one.',
    'The biggest delta in the world is made by the Ganges and Brahmaputra rivers, and almost all of Bangladesh lies on it.',
    'An estuary is where a river meets the sea. Its brackish water is a little salty, but not as salty as the sea.',
    'The calm waters of an estuary are a safe place for small fish, shellfish and migrating birds.',
    'Big cities such as New York, Tokyo and Jakarta grew up around estuaries.',
    'A fjord is a long, narrow, deep inlet of the sea between steep rock walls, carved by a glacier.',
    'Fjords are found mainly in Norway, Chile, New Zealand, Canada and Greenland.',
    'Sognefjorden in Norway is more than 160 kilometres long.',
    'A lagoon is water kept apart from the sea by a natural barrier, such as a sandbar or a coral reef.',
    'The word lagoon comes from the Italian laguna, which means a pond or a lake.',
    'An atoll\u2019s lagoon lies inside a ring of coral, which grew up around an island as it slowly sank.'
  ];

  /* ---------- drawing helpers ---------- */
  var TAU = Math.PI * 2, GOLD = '#ffd84a', INK = '#1c303c';
  var SEA = '#2f6a9a', DEEP = '#1f4a72', RIVER = '#7cc0e4', SHALLOW = '#6ad0d0', SAND = '#e0c890', LAND = '#8ab060', ROCK = '#7a7a84', ICE = '#eef6fa';
  function tag(c, txt, x, y) {
    c.font = '800 15px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
    var w = c.measureText(txt).width + 14;
    c.fillStyle = 'rgba(255,255,255,0.92)'; c.fillRect(x - w / 2, y - 12, w, 24);
    c.fillStyle = INK; c.fillText(txt, x, y);
  }
  function word(c, txt, x, y, col, size) {
    c.font = '800 ' + (size || 16) + 'px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
    c.fillStyle = col || INK; c.fillText(txt, x, y);
  }
  function backdrop(c, x, y, w, h, col0, col1) {
    var g = c.createLinearGradient(0, y, 0, y + h);
    g.addColorStop(0, col0); g.addColorStop(1, col1);
    c.fillStyle = g; c.fillRect(x, y, w, h);
  }
  function ell(c, x, y, rx, ry, a) { c.beginPath(); c.ellipse(x, y, Math.max(0.1, rx), Math.max(0.1, ry), a || 0, 0, TAU); c.fill(); }
  function poly(c, col, pts) { c.fillStyle = col; c.beginPath(); c.moveTo(pts[0], pts[1]); for (var i = 2; i < pts.length; i += 2) c.lineTo(pts[i], pts[i + 1]); c.closePath(); c.fill(); }
  function fish(c, x, y, s, col) {
    c.fillStyle = col; ell(c, x, y, 7 * s, 3.6 * s);
    c.beginPath(); c.moveTo(x - 6 * s, y); c.lineTo(x - 11 * s, y - 4 * s); c.lineTo(x - 11 * s, y + 4 * s); c.closePath(); c.fill();
  }
  function bird(c, x, y, s) {
    nib(c, INK, 2); c.beginPath(); c.moveTo(x - 8 * s, y - 2 * s); c.quadraticCurveTo(x - 4 * s, y - 6 * s, x, y); c.quadraticCurveTo(x + 4 * s, y - 6 * s, x + 8 * s, y - 2 * s); c.stroke();
  }
  function boat(c, x, y, s) {
    c.fillStyle = '#c85a30'; c.beginPath(); c.moveTo(x - 9 * s, y - 3 * s); c.lineTo(x + 9 * s, y - 3 * s); c.lineTo(x + 6 * s, y + 2 * s); c.lineTo(x - 6 * s, y + 2 * s); c.closePath(); c.fill();
    nib(c, '#5a4a3a', Math.max(1, 1.4 * s)); sline(c, x, y - 3 * s, x, y - 15 * s);
    c.fillStyle = '#fbf8f0'; c.beginPath(); c.moveTo(x + 1 * s, y - 15 * s); c.lineTo(x + 8 * s, y - 5 * s); c.lineTo(x + 1 * s, y - 5 * s); c.closePath(); c.fill();
  }
  /* a delta seen from above: land fanning out into the sea, a river
     splitting into channels across it; x,y the river's top, w its width */
  function fan(c, x, y, w, h, n) {
    c.fillStyle = SEA; c.fillRect(x - w / 2 - 2, y + h * 0.55, w + 4, h * 0.6);
    c.fillStyle = SAND; c.beginPath(); c.moveTo(x - w * 0.12, y); c.lineTo(x + w * 0.12, y);
    c.quadraticCurveTo(x + w * 0.5, y + h * 0.5, x + w * 0.46, y + h * 0.78);
    c.quadraticCurveTo(x, y + h * 1.02, x - w * 0.46, y + h * 0.78);
    c.quadraticCurveTo(x - w * 0.5, y + h * 0.5, x - w * 0.12, y); c.fill();
    c.fillStyle = LAND; c.beginPath(); c.moveTo(x - w * 0.08, y); c.lineTo(x + w * 0.08, y);
    c.quadraticCurveTo(x + w * 0.38, y + h * 0.48, x + w * 0.36, y + h * 0.7);
    c.quadraticCurveTo(x, y + h * 0.9, x - w * 0.36, y + h * 0.7);
    c.quadraticCurveTo(x - w * 0.38, y + h * 0.48, x - w * 0.08, y); c.fill();
    nib(c, RIVER, Math.max(2, w * 0.035));
    sline(c, x, y - 2, x, y + h * 0.3);
    for (var i = 0; i < n; i++) {
      var f = n === 1 ? 0 : i / (n - 1) * 2 - 1;
      c.beginPath(); c.moveTo(x, y + h * 0.3); c.quadraticCurveTo(x + f * w * 0.1, y + h * 0.55, x + f * w * 0.42, y + h * 0.86); c.stroke();
    }
  }

  /* ---------- the pictures on the left, painted once ---------- */
  function paintThing(c, id) {
    c.lineCap = 'round'; c.lineJoin = 'round';
    c.save(); c.beginPath(); c.rect(18, 54, 184, 248); c.clip();
    var i;
    backdrop(c, 18, 54, 184, 248, '#eef4f0', '#d8e6e4');
    if (id === 'greek') {
      /* a big triangle, the land inside it fanning out like a letter */
      fan(c, 110, 108, 150, 130, 4);
      nib(c, '#d8a020', 5); c.beginPath(); c.moveTo(110, 84); c.lineTo(178, 226); c.lineTo(42, 226); c.closePath(); c.stroke();
      tag(c, 'a Greek letter', 110, 282);
    } else if (id === 'slows') {
      /* a river coming down to the sea, its mud settling into new land */
      backdrop(c, 18, 54, 184, 248, '#a8d088', '#90c070');
      c.fillStyle = SEA; c.fillRect(18, 214, 184, 90);
      nib(c, RIVER, 18); c.beginPath(); c.moveTo(110, 50); c.quadraticCurveTo(84, 120, 110, 200); c.stroke();
      c.fillStyle = SAND; ell(c, 110, 222, 44, 16);
      c.fillStyle = '#a07848'; for (i = 0; i < 14; i++) circ(c, 86 + (i * 37) % 48, 120 + (i * 53) % 90, 2.4);
      tag(c, 'mud makes new land', 110, 282);
    } else if (id === 'birdfoot') {
      /* long fingers of land reaching out into the sea */
      c.fillStyle = SEA; c.fillRect(18, 54, 184, 248);
      c.fillStyle = LAND; c.fillRect(18, 54, 184, 50);
      var toes = [[-1, 66], [0, 70], [1, 66]];
      for (i = 0; i < 3; i++) {
        var a = toes[i][0] * 0.6, L = toes[i][1] + 40, ex = 110 + Math.sin(a) * L * 1.3, ey = 100 + Math.cos(a) * L;
        nib(c, LAND, 20); sline(c, 110, 96, ex, ey);
        nib(c, RIVER, 4); sline(c, 110, 96, ex, ey);
      }
      nib(c, LAND, 26); sline(c, 110, 90, 110, 120);
      nib(c, RIVER, 5); sline(c, 110, 54, 110, 120);
      tag(c, 'a bird\u2019s foot', 110, 282);
    } else if (id === 'brackish') {
      /* a river's fresh water mixing into the sea */
      var g = c.createLinearGradient(18, 0, 202, 0);
      g.addColorStop(0, RIVER); g.addColorStop(0.5, '#5aa0b8'); g.addColorStop(1, DEEP);
      c.fillStyle = LAND; c.fillRect(18, 54, 184, 248);
      c.fillStyle = g; c.beginPath(); c.moveTo(18, 150); c.quadraticCurveTo(110, 140, 202, 90); c.lineTo(202, 250); c.quadraticCurveTo(110, 200, 18, 190); c.closePath(); c.fill();
      nib(c, '#ffffff', 2); sline(c, 40, 172, 70, 172); sline(c, 120, 166, 156, 160); sline(c, 150, 196, 184, 192);
      tag(c, 'river and sea mix', 110, 282);
    } else if (id === 'safe') {
      /* calm water with little fish, a shell and birds overhead */
      backdrop(c, 18, 54, 184, 248, '#cfe6f0', '#b8dce8');
      c.fillStyle = '#6aaccc'; c.fillRect(18, 140, 184, 170);
      nib(c, '#a8d4e4', 2); for (i = 0; i < 3; i++) sline(c, 40 + i * 52, 150, 66 + i * 52, 150);
      fish(c, 70, 190, 1.4, '#f0a040'); fish(c, 140, 214, 1.2, '#f0c040'); fish(c, 96, 236, 1, '#e88040');
      c.fillStyle = '#f4e0c8'; ell(c, 150, 262, 12, 8); nib(c, '#c8a888', 1.4); for (i = -2; i <= 2; i++) sline(c, 150, 268, 150 + i * 4, 255);
      bird(c, 70, 92, 1.4); bird(c, 112, 80, 1.1); bird(c, 150, 100, 1.2);
      tag(c, 'calm water', 110, 282);
    } else if (id === 'cities') {
      /* tall buildings on both banks where a river opens into the sea */
      backdrop(c, 18, 54, 184, 248, '#d8e8f4', '#c4d8e8');
      c.fillStyle = SEA; c.fillRect(18, 200, 184, 110);
      c.fillStyle = '#a8b890'; c.fillRect(18, 140, 184, 64);
      c.fillStyle = RIVER; c.beginPath(); c.moveTo(105, 140); c.lineTo(115, 140); c.quadraticCurveTo(124, 170, 148, 204); c.lineTo(72, 204); c.quadraticCurveTo(96, 170, 105, 140); c.closePath(); c.fill();
      var bx = [[22, 70], [38, 100], [54, 56], [152, 90], [168, 64], [184, 110]];
      for (i = 0; i < bx.length; i++) {
        var x0 = bx[i][0], hh = bx[i][1], top = 200 - hh;
        rect(c, i % 2 ? '#5a6a7a' : '#7a8a9a', x0, top, 14, hh);
        c.fillStyle = '#f0e08a'; for (var r = top + 6; r < 196; r += 10) { c.fillRect(x0 + 3, r, 3, 4); c.fillRect(x0 + 8, r, 3, 4); }
      }
      tag(c, 'big cities', 110, 282);
    } else if (id === 'glacier') {
      /* a U-shaped valley between steep rock walls, the sea filling it,
         the old ice far back up the valley */
      backdrop(c, 18, 54, 184, 248, '#d8e8f4', '#e4eef4');
      poly(c, ROCK, [18, 70, 62, 84, 70, 230, 150, 230, 158, 80, 202, 66, 202, 304, 18, 304]);
      c.fillStyle = ICE; c.beginPath(); c.moveTo(66, 92); c.lineTo(154, 92); c.lineTo(152, 140); c.quadraticCurveTo(110, 148, 68, 140); c.closePath(); c.fill();
      c.fillStyle = SEA; c.beginPath(); c.moveTo(68, 160); c.lineTo(152, 160); c.lineTo(150, 214); c.quadraticCurveTo(110, 238, 70, 214); c.closePath(); c.fill();
      nib(c, '#a8d0ec', 2); sline(c, 76, 172, 144, 172);
      tag(c, 'a steep valley', 110, 282);
    } else if (id === 'norse') {
      /* a little boat crossing the water between tall cliffs */
      backdrop(c, 18, 54, 184, 248, '#d8e8f4', '#e8f0f4');
      c.fillStyle = SEA; c.fillRect(18, 196, 184, 120);
      poly(c, ROCK, [18, 80, 70, 120, 78, 200, 18, 200]);
      poly(c, '#6a6a74', [202, 74, 148, 116, 140, 200, 202, 200]);
      boat(c, 110, 222, 1.6);
      nib(c, '#a8d0ec', 2); sline(c, 30, 246, 80, 246); sline(c, 136, 252, 190, 252);
      tag(c, 'crossed by boat', 110, 282);
    } else if (id === 'deep') {
      /* the fjord from the side: deepest far inland, a shallow ridge at
         its mouth where it meets the open sea */
      backdrop(c, 18, 54, 184, 248, '#d8e8f4', '#e8f0f4');
      c.fillStyle = SEA; c.fillRect(18, 120, 184, 190);
      poly(c, '#8a7a6a', [18, 304, 18, 112, 40, 112, 52, 250, 100, 262, 140, 200, 160, 172, 202, 180, 202, 304]);
      word(c, 'inland', 54, 100, INK, 15); word(c, 'the sea', 172, 100, INK, 15);
      nib(c, '#a8d0ec', 2); sline(c, 60, 130, 194, 130);
      tag(c, 'deepest inland', 110, 282);
    } else if (id === 'barrier') {
      /* a calm lagoon, a reef across it and the open sea beyond */
      c.fillStyle = SAND; c.fillRect(18, 54, 184, 40);
      c.fillStyle = SHALLOW; c.fillRect(18, 94, 184, 100);
      c.fillStyle = '#f09a8a'; c.fillRect(18, 194, 184, 16);
      c.fillStyle = '#e07a6a'; for (i = 0; i < 12; i++) circ(c, 26 + i * 16, 202, 5);
      c.fillStyle = DEEP; c.fillRect(18, 210, 184, 100);
      nib(c, '#ffffff', 2.4); for (i = 0; i < 5; i++) { c.beginPath(); c.arc(36 + i * 36, 232, 10, Math.PI * 1.1, Math.PI * 1.9); c.stroke(); }
      tag(c, 'a reef between', 110, 282);
    } else if (id === 'coral') {
      /* an atoll from above: a ring of coral and its lagoon */
      c.fillStyle = DEEP; c.fillRect(18, 54, 184, 248);
      c.fillStyle = '#f2e0b0'; ell(c, 110, 166, 74, 66);
      c.fillStyle = SHALLOW; ell(c, 110, 166, 58, 50);
      c.fillStyle = '#5ab048'; for (i = 0; i < 9; i++) { var an = i / 9 * TAU; circ(c, 110 + Math.cos(an) * 66, 166 + Math.sin(an) * 58, 5); }
      tag(c, 'in the middle', 110, 282);
    } else if (id === 'pond') {
      word(c, 'laguna', 110, 110, '#1f4a72', 30);
      c.fillStyle = LAND; ell(c, 110, 200, 78, 44);
      c.fillStyle = SHALLOW; ell(c, 110, 200, 62, 32);
      nib(c, '#e6f6f6', 2); sline(c, 86, 196, 120, 196); sline(c, 100, 210, 138, 210);
      tag(c, 'from Italian', 110, 282);
    }
    c.restore();
  }

  /* ---------- the board on the right: four windows, one for each ---------- */
  var BG = '#1c303c';
  var IX = { del: 238, est: 284, fjo: 330, lag: 376 }, IY = 86;
  var WX = { del: 222, est: 310, fjo: 222, lag: 310 }, WY = { del: 140, est: 140, fjo: 206, lag: 206 }, WW = 84, WH = 62;
  /* each window's go lasts 3 seconds; how far through it is, from 0 to 1 */
  function phase(t) { return (((t % 3) + 3) % 3) / 3; }
  /* the estuary's tide: how far up the river the salt water reaches,
     from 0 to 1 */
  function tide(t) { return 0.5 + 0.35 * Math.sin(phase(t) * TAU); }
  function windowArt(c, k, x, y, t, lit) {
    c.save(); c.beginPath(); c.rect(x, y, WW, WH); c.clip();
    var p = lit ? phase(t) : 0, i, f;
    if (k === 'del') {
      /* the river splits across its fan of land, water running along
         each channel out into the sea */
      c.fillStyle = '#a8d088'; c.fillRect(x, y, WW, WH);
      fan(c, x + 42, y + 2, 80, 64, 3);
      c.fillStyle = '#ffffff';
      for (i = 0; i < 3; i++) {
        var fb = i - 1;
        for (var j = 0; j < 2; j++) {
          f = (p + j / 2) % 1;
          var s = 1 - f, bx = s * s * (x + 42) + 2 * s * f * (x + 42 + fb * 8) + f * f * (x + 42 + fb * 33.6);
          var by = s * s * (y + 21) + 2 * s * f * (y + 37) + f * f * (y + 57);
          circ(c, bx, by, 1.6);
        }
      }
    } else if (k === 'est') {
      /* the river opens into the sea; the salt water comes and goes
         with the tide */
      var td = lit ? tide(t) : 0.5;
      c.fillStyle = LAND; c.fillRect(x, y, WW, WH);
      var g = c.createLinearGradient(x, 0, x + WW, 0);
      g.addColorStop(0, RIVER); g.addColorStop(clamp(1 - td * 0.8, 0.05, 0.95), '#5aa0b8'); g.addColorStop(1, DEEP);
      c.fillStyle = g; c.beginPath(); c.moveTo(x, y + 24); c.quadraticCurveTo(x + 50, y + 22, x + WW, y + 4); c.lineTo(x + WW, y + 58); c.quadraticCurveTo(x + 50, y + 40, x, y + 38); c.closePath(); c.fill();
      nib(c, '#ffffff', 1.6); var wx = x + WW - 8 - td * 30;
      sline(c, wx, y + 28, wx, y + 36);
    } else if (k === 'fjo') {
      /* a little boat sails up the fjord between its steep walls */
      backdrop(c, x, y, WW, WH, '#d8e8f4', '#c8dcec');
      c.fillStyle = SEA; c.beginPath(); c.moveTo(x + 36, y + 14); c.lineTo(x + 48, y + 14); c.lineTo(x + 78, y + WH); c.lineTo(x + 6, y + WH); c.closePath(); c.fill();
      poly(c, ROCK, [x, y, x + 36, y + 14, x + 6, y + WH, x, y + WH]);
      poly(c, '#6a6a74', [x + WW, y, x + 48, y + 14, x + 78, y + WH, x + WW, y + WH]);
      var bs = 1 - p * 0.7;
      boat(c, x + 42, y + 56 - p * 36, bs);
    } else {
      /* waves break on the reef, while the lagoon behind it stays calm */
      c.fillStyle = SHALLOW; c.fillRect(x, y, WW, 34);
      c.fillStyle = '#f09a8a'; c.fillRect(x, y + 34, WW, 8);
      c.fillStyle = DEEP; c.fillRect(x, y + 42, WW, 20);
      nib(c, '#ffffff', 2);
      for (i = 0; i < 3; i++) {
        var wy = y + 60 - ((p + i / 3) % 1) * 18;
        c.beginPath(); c.moveTo(x + 4, wy); c.quadraticCurveTo(x + 42, wy - 4, x + WW - 4, wy); c.stroke();
      }
      fish(c, x + 30 + Math.sin(p * TAU) * 8, y + 18, 0.9, '#f0a040');
    }
    c.restore();
  }
  var SAY = { del: 'branching channels', est: 'in with the tide', fjo: 'a valley the ice dug', lag: 'shut off from the sea' };
  function board(c, C, e, t) {
    GG.dr.signs(c, SET, 'screen-coastwaters', BG, 0.6, function (e2) {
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

  /* the key at the side: a little picture of each from above */
  function sign(c, k, x, y) {
    c.fillStyle = '#f0f4f0'; circ(c, x, y, 15);
    c.lineCap = 'round';
    if (k === 'del') {
      nib(c, INK, 2.4); sline(c, x, y - 10, x, y - 2);
      sline(c, x, y - 2, x - 8, y + 9); sline(c, x, y - 2, x, y + 10); sline(c, x, y - 2, x + 8, y + 9);
    } else if (k === 'est') {
      nib(c, INK, 2.4); sline(c, x - 11, y - 2, x - 3, y - 2);
      c.beginPath(); c.moveTo(x - 3, y - 2); c.quadraticCurveTo(x + 4, y - 2, x + 10, y - 9); c.stroke();
      c.beginPath(); c.moveTo(x - 3, y + 3); c.quadraticCurveTo(x + 4, y + 3, x + 10, y + 10); c.stroke();
    } else if (k === 'fjo') {
      c.fillStyle = INK; c.beginPath(); c.moveTo(x - 12, y + 9); c.lineTo(x - 9, y - 10); c.lineTo(x - 3, y + 9); c.closePath(); c.fill();
      c.beginPath(); c.moveTo(x + 3, y + 9); c.lineTo(x + 9, y - 10); c.lineTo(x + 12, y + 9); c.closePath(); c.fill();
      nib(c, INK, 2); sline(c, x - 2, y + 6, x + 2, y + 6);
    } else {
      nib(c, INK, 2.6); c.beginPath(); c.moveTo(x - 11, y + 4); c.quadraticCurveTo(x, y - 6, x + 11, y + 4); c.stroke();
      nib(c, INK, 1.6); sline(c, x - 9, y + 9, x - 3, y + 9); sline(c, x + 3, y + 9, x + 9, y + 9);
    }
  }
  function icon(c, id, x, y) {
    rect(c, BG, x - 16, y - 16, 32, 32);
    sign(c, id, x, y);
  }
  var effect = GG.dr.keyFx('Which water is it?', KINDS, icon, [430, 156, 456, 528, 110, [140, 48, 44, 15, 'name', 1]]);

  /* ------------------------------------------------------------------ */
  var SET = GG.CoastWaters = GG.dr.kit('coastwaters', CARDS, KINDS, QS, RUN, HOLD, PER_DAY), order = SET.order, cardOf = SET.cardOf, kindOf = SET.kindOf;
  SET.tide = tide; SET.phase = phase;
  GG.pickTable(SET, {
    key: 'coastwaters', pre: 'qs', per: PER_DAY, order: order, qs: QS, facts: GG.COASTWATERS_FACTS, next: 'nextCard',
    intro: 'Here are four places where rivers, ice and the sea shape the coast.',
    q: 'Which water is it?',
    run: 'Off to find out\u2026', more: 'And a question about the coast waters:',
    at: 'the coast waters board'
  });
  GG.tableBase(SET, { label: ['COAST WATERS', 'coast waters board'], prompt: ['Tap to look at four kinds of coast water', 'Tap to look at today\u2019s coast waters cards'], spot: [297, 1180, 300, 14, true, 2], key: 'coastwaters', pre: 'qs', hint: 'Near here there is a coast waters board. Is each card about a delta, an estuary, a fjord or a lagoon?', wait: WAIT, qs: QS, cw: CW, ch: CH,
    /* a little board on a stand, with a gold wave on it. Painted once */
    sprite: [50, 54, function (c) {
      GG.dr.stand(c);
      c.fillStyle = '#1c303c'; c.fillRect(-18, -50, 36, 34);
      c.strokeStyle = '#ffd84a'; c.lineWidth = 3.4; c.lineCap = 'round';
      c.beginPath(); c.moveTo(-12, -30); c.quadraticCurveTo(-6, -40, 0, -30); c.quadraticCurveTo(6, -20, 12, -30); c.stroke();
    }], draw: ['qs-stage', GG.dr.scene(SET, 'screen-coastwaters', BG, '#f6f4ea', '#faf8f0', '#f6f4ea', paintThing, board, label, SAY), effect, cardOf, order, kindOf, RUN, HOLD, 508, true] });
})(window.GG = window.GG || {});
