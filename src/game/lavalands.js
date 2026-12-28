/* Guin's Garden - v1.333: Caldera, lava tube, volcanic neck or columns?

   A lava landscapes board: on the left of the card, a picture about one of
   four shapes that volcanoes leave in the land, like ground that fell into
   an emptied magma chamber, a tunnel where lava drained away, the old pipe
   of a volcano left standing, or rock that cracked into pillars as it
   cooled; on the right, four windows, one for each, where the card's one
   lights up in gold (the summit sinks, lava runs through its tunnel,
   clouds drift past the rock, waves wash over the pillars). Each day three
   cards come up, one at a time, out of twelve, and she says which it is.
   The garden has boards for kinds of volcano and the Earth's layers, and a
   lava tube of its own up on the ridge; this one is about four shapes
   lava and volcanoes leave behind. Every fact was checked (December 2026):
   - US Geological Survey, Yellowstone Volcano Observatory, "Caldera or
     crater - what's the difference?": a caldera results from the partial
     emptying of a volcano's main magma chamber and the collapse of the
     ground above; generally more than 1 km across, a small collapse is a
     crater; Kilauea's summit collapsed by more than 500 m over about 3
     months in 2018, in stages; Yellowstone's caldera, about 70 by 45 km,
     from an eruption 631,000 years ago; Crater Lake fills a caldera formed
     about 7,700 years ago when Mount Mazama's summit collapsed, later
     filled by rainwater.
   - US National Park Service, "Lava caves/tubes": lava cools into a hard
     crust on top while molten lava keeps flowing underneath, and when the
     flow drains away it leaves an empty tunnel; lavacicles hang from the
     ceilings where molten rock dripped; Kazumura Cave in Hawaii, mapped to
     40.7 miles long and 3,614 feet deep, the deepest cave in the US.
   - New Mexico Bureau of Geology and Mineral Resources, "Shiprock": a
     volcanic neck, the central feeder pipe of a larger volcano since
     eroded away; an eruption around 30 million years ago; the neck formed
     far below the surface and erosion of the rock round it exposed it;
     six wall-like dikes radiate from it, harder than the rock around
     them; called Tse Bitai, the winged rock, by Navajo speakers.
   - British Geological Survey, "The Giant's Causeway and Causeway Coast":
     over 40,000 columns of basalt; some 60 million years ago; lava in a
     lake about 90 m deep cooled slowly and evenly, and contraction cracks
     split it into columns; some say a giant called Finn McCool built it;
     Northern Ireland's only UNESCO World Heritage Site.
   Crater Lake's story is as on the water shapes board and the rock
   collection. Sparkles: 1 for each day's three, 1 more when all three were
   right, and 1 for each of eight questions answered (one a day, after the
   three). Saved: Save.data.lavalands = { days, right (days with all three
   right), best, day, got (that day's answers: card id -> kind id),
   gotDay, q, qDay, qId, hinted }. */
(function (GG) {
  'use strict';
  var label = GG.dr.pillFn('rgba(40,26,22,0.84)');
  var rect = GG.dr.rect, nib = GG.dr.nib, sline = GG.dr.sline;
  var clamp = GG.dr.clamp, ease = GG.dr.ease, circ = GG.dr.circ, ell = GG.dr.ell;
  var WAIT = 7845;
  var CW = 600, CH = 400;
  var PER_DAY = 3;
  var KINDS = [
    { id: 'caldera', name: 'Caldera', short: 'Caldera', secret: 'A collapsed hollow' },
    { id: 'tube', name: 'Lava tube', short: 'Lava tube', secret: 'A tunnel of lava' },
    { id: 'neck', name: 'Volcanic neck', short: 'Volcanic neck', secret: 'A volcano\u2019s old pipe' },
    { id: 'columns', name: 'Basalt columns', short: 'Columns', secret: 'Cracked into pillars' }
  ];
  var CARDS = [
    { id: 'chamber', k: 'caldera', name: 'An emptied chamber', ask: 'When the magma chamber under a volcano partly empties, the ground above it falls in, leaving a hollow more than 1 km across.',
      says: 'Caldera! A smaller hollow like it is called a crater.' },
    { id: 'craterlake', k: 'caldera', name: 'A lake of rainwater', ask: 'About 7,700 years ago the top of Mount Mazama fell in, and rainwater filled the hole it left.',
      says: 'Caldera! The lake is Crater Lake in Oregon.' },
    { id: 'kilauea', k: 'caldera', name: 'Down 500 metres', ask: 'Over about three months in 2018, the top of Kilauea in Hawaii sank by more than 500 metres.',
      says: 'Caldera! It sank in steps, not all at once.' },
    { id: 'crust', k: 'tube', name: 'A hard crust on top', ask: 'Lava cooled into a hard crust on top while hot lava kept flowing underneath, and then drained away.',
      says: 'Lava tube! It leaves an empty tunnel behind.' },
    { id: 'drips', k: 'tube', name: 'Lavacicles', ask: 'Little points of rock hang from its ceiling, where hot, runny rock dripped down.',
      says: 'Lava tube! There is one up on Cloudtop Ridge in your garden too.' },
    { id: 'kazumura', k: 'tube', name: '40.7 miles long', ask: 'Kazumura Cave in Hawaii has been mapped for 40.7 miles, and goes 3,614 feet down.',
      says: 'Lava tube! It is the deepest cave in the United States.' },
    { id: 'winged', k: 'neck', name: 'The winged rock', ask: 'A tall, jagged rock in New Mexico that Navajo speakers call Tse Bitai, the winged rock.',
      says: 'Volcanic neck! Its name in English is Shiprock.' },
    { id: 'wornaway', k: 'neck', name: 'A worn-away volcano', ask: 'The pipe that once fed a volcano, left standing after the softer rock round it wore away.',
      says: 'Volcanic neck! Shiprock\u2019s volcano erupted about 30 million years ago.' },
    { id: 'dikes', k: 'neck', name: 'Six walls of rock', ask: 'Six long walls of hardened lava stretch out across the plain from the rock in the middle.',
      says: 'Volcanic neck! The walls are called dikes.' },
    { id: 'causeway', k: 'columns', name: 'More than 40,000', ask: 'More than 40,000 tall posts of rock stand packed together by the sea in Northern Ireland.',
      says: 'Basalt columns! They are called the Giant\u2019s Causeway.' },
    { id: 'shrink', k: 'columns', name: 'A lake of lava', ask: 'Lava in a lake about 90 metres deep cooled slowly and evenly, and cracks split it into tall posts.',
      says: 'Basalt columns! The lava shrank as it cooled.' },
    { id: 'finn', k: 'columns', name: 'Built by a giant?', ask: 'Some say a giant called Finn McCool built them, but lava made them about 60 million years ago.',
      says: 'Basalt columns! They are Northern Ireland\u2019s only World Heritage Site.' }
  ];
  var RUN = 3.6, HOLD = 2.4;
  var QS = [
    { id: 'how', q: 'What happens to make a caldera?',
      opts: ['The ground collapses', 'A river carves it', 'Wind blows sand away'], right: 0,
      why: 'The magma chamber under a volcano partly empties, and the ground above falls in.' },
    { id: 'mazama', q: 'About how long ago did Crater Lake\u2019s caldera form?',
      opts: ['About 7,700 years ago', 'Last summer', '100 years ago'], right: 0,
      why: 'The top of Mount Mazama fell in about 7,700 years ago, and rainwater filled the hole.' },
    { id: 'tube', q: 'How does a lava tube form?',
      opts: ['Lava drains from under a hard crust', 'A river digs it', 'Animals dig it'], right: 0,
      why: 'Lava flows on under a hard crust, then drains away and leaves a tunnel.' },
    { id: 'drips', q: 'What are the little points of rock hanging in a lava tube called?',
      opts: ['Lavacicles', 'Icicles', 'Snowflakes'], right: 0,
      why: 'Lavacicles hang where hot, runny rock dripped from the ceiling.' },
    { id: 'neck', q: 'What is a volcanic neck?',
      opts: ['The pipe that fed a volcano', 'A long thin island', 'A frozen river'], right: 0,
      why: 'It is the old feeder pipe, left standing after the rest of the volcano wore away.' },
    { id: 'name', q: 'What does the Navajo name for Shiprock mean?',
      opts: ['The winged rock', 'The rock that sings songs', 'The cloud mountain'], right: 0,
      why: 'Navajo speakers call it Tse Bitai, the winged rock.' },
    { id: 'count', q: 'About how many basalt columns make up the Giant\u2019s Causeway?',
      opts: ['Over 40,000', 'Just twelve of them', 'About 100'], right: 0,
      why: 'More than 40,000 columns of basalt stand packed together there.' },
    { id: 'age', q: 'How old are the Giant\u2019s Causeway\u2019s columns?',
      opts: ['About 60 million years', 'Built last century by people', 'About 600 years'], right: 0,
      why: 'Lava made them about 60 million years ago.' }
  ];
  GG.LAVALANDS_FACTS = [
    'A caldera forms when the magma chamber under a volcano partly empties and the ground above falls in. A hollow like it smaller than about 1 km across is called a crater.',
    'Crater Lake in Oregon fills a caldera made about 7,700 years ago, when the top of Mount Mazama fell in. Rainwater filled it later.',
    'Yellowstone\u2019s caldera is about 70 km long and 45 km wide. It formed in an eruption 631,000 years ago.',
    'Over about three months in 2018, the top of Kilauea in Hawaii sank by more than 500 metres, in steps rather than all at once.',
    'A lava tube forms when lava cools into a hard crust on top while hot lava keeps flowing underneath. When the lava drains away, it leaves an empty tunnel.',
    'Little points of rock called lavacicles hang from the ceilings of lava tubes, where hot, runny rock dripped down.',
    'Kazumura Cave, a lava tube in Hawaii, has been mapped for 40.7 miles and goes 3,614 feet down. It is the deepest cave in the United States.',
    'There is a lava tube up on Cloudtop Ridge in your garden. Wipe your boots on the brush, and you can go in.',
    'A volcanic neck is the pipe that once fed a volcano, left standing after the softer rock round it wore away.',
    'Shiprock, in New Mexico, is a volcanic neck from an eruption about 30 million years ago. Navajo speakers call it Tse Bitai, the winged rock.',
    'Six long walls of hardened lava, called dikes, stretch out from Shiprock. They are harder than the rock around them, so they were left standing.',
    'The Giant\u2019s Causeway in Northern Ireland is made of more than 40,000 columns of basalt, from about 60 million years ago.',
    'The Giant\u2019s Causeway\u2019s columns formed when lava in a lake about 90 metres deep cooled slowly and evenly, and cracks split it into tall posts.',
    'Some say a giant called Finn McCool built the Giant\u2019s Causeway. It is Northern Ireland\u2019s only World Heritage Site.'
  ];

  /* ---------- drawing helpers ---------- */
  var TAU = Math.PI * 2, GOLD = '#ffd84a', SKY = '#bfe0f4', ROCK = '#5a4a44', DARK = '#2a2220', LAVA = '#ff7a2a', LAVA2 = '#ffc040', BASALT = '#4a4a52', BASALT2 = '#6a6a74', SAND = '#d8b888', SEA = '#3a7ab8', LAKE = '#2a6ab0', GRASS = '#7aa04a';
  function poly(c, P) { c.beginPath(); c.moveTo(P[0], P[1]); for (var i = 2; i < P.length; i += 2) c.lineTo(P[i], P[i + 1]); c.closePath(); c.fill(); }
  function tag(c, txt, x, y) {
    c.font = '800 15px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
    var w = c.measureText(txt).width + 14;
    c.fillStyle = 'rgba(255,255,255,0.92)'; c.fillRect(x - w / 2, y - 12, w, 24);
    c.fillStyle = '#281a16'; c.fillText(txt, x, y);
  }
  function hex(c, x, y, r, col, edge) {
    c.fillStyle = col; c.beginPath();
    for (var i = 0; i < 6; i++) { var a = Math.PI / 6 + i * Math.PI / 3; if (i) c.lineTo(x + Math.cos(a) * r, y + Math.sin(a) * r * 0.62); else c.moveTo(x + Math.cos(a) * r, y + Math.sin(a) * r * 0.62); }
    c.closePath(); c.fill();
    if (edge) { nib(c, edge, 1.2); c.stroke(); }
  }
  /* a crowd of column tops, each a little higher or lower */
  function columns(c, x0, y0, w, h, r) {
    var dx = r * Math.sqrt(3), dy = r * 0.62 * 1.5, row = 0, x, y, k = 0;
    for (y = y0; y < y0 + h; y += dy, row++) {
      for (x = x0 + (row % 2 ? dx / 2 : 0); x < x0 + w + dx; x += dx, k++) {
        var lift = ((k * 37) % 5) * 2;
        c.fillStyle = BASALT; c.fillRect(x - dx / 2 + 0.5, y - lift, dx - 1, 10 + lift);
        hex(c, x, y - lift, r - 1, k % 3 ? BASALT2 : '#7a7a84', '#3a3a42');
      }
    }
  }
  function cloud(c, x, y, s) { c.fillStyle = '#ffffff'; circ(c, x, y, 12 * s); circ(c, x + 14 * s, y + 3 * s, 10 * s); circ(c, x - 14 * s, y + 3 * s, 9 * s); }
  /* Shiprock: a tall, jagged rock with spires */
  function shiprock(c, x, y, s) {
    c.fillStyle = ROCK; poly(c, [x - 40 * s, y, x - 30 * s, y - 30 * s, x - 22 * s, y - 34 * s, x - 14 * s, y - 70 * s, x - 6 * s, y - 56 * s, x, y - 90 * s, x + 6 * s, y - 60 * s, x + 14 * s, y - 74 * s, x + 22 * s, y - 36 * s, x + 32 * s, y - 28 * s, x + 42 * s, y]);
    c.fillStyle = 'rgba(0,0,0,0.18)'; poly(c, [x, y - 90 * s, x + 6 * s, y - 60 * s, x + 14 * s, y - 74 * s, x + 22 * s, y - 36 * s, x + 32 * s, y - 28 * s, x + 42 * s, y, x + 4 * s, y]);
  }
  /* a volcano's slopes, with a hollow where its top fell in */
  function caldera(c, x, y, s, sink) {
    var d = sink || 0;
    c.fillStyle = ROCK; poly(c, [x - 80 * s, y, x - 30 * s, y - 40 * s, x - 18 * s, y - 40 * s + d * s, x + 18 * s, y - 40 * s + d * s, x + 30 * s, y - 40 * s, x + 80 * s, y]);
    c.fillStyle = '#7a6a60'; poly(c, [x - 30 * s, y - 40 * s, x - 18 * s, y - 40 * s + d * s, x - 18 * s, y - 38 * s + d * s, x - 28 * s, y - 36 * s]);
  }

  /* ---------- the pictures on the left, painted once ---------- */
  var LOOK = { chamber: SKY, craterlake: SKY, kilauea: SKY, crust: '#3a2a26', drips: DARK, kazumura: '#8a7a64', winged: '#f0c890', wornaway: '#f0c890', dikes: '#e0b880', causeway: SKY, shrink: DARK, finn: SKY };
  function paintThing(c, id) {
    c.lineCap = 'round'; c.lineJoin = 'round';
    c.save(); c.beginPath(); c.rect(18, 54, 184, 248); c.clip();
    c.fillStyle = LOOK[id]; c.fillRect(18, 54, 184, 248);
    var i, x, y;
    if (id === 'chamber') {
      /* the ground cut open: the hollow above, the half-empty chamber below */
      c.fillStyle = '#8a7060'; c.fillRect(18, 150, 184, 152);
      c.fillStyle = SKY; poly(c, [50, 150, 70, 176, 150, 176, 170, 150]);
      c.fillStyle = DARK; ell(c, 110, 250, 64, 26);
      c.fillStyle = LAVA; c.beginPath(); c.ellipse(110, 250, 64, 26, 0, 0.15 * Math.PI, 0.85 * Math.PI); c.fill();
      nib(c, '#ffffff', 3); sline(c, 60, 182, 60, 204); sline(c, 160, 182, 160, 204);
      c.fillStyle = '#ffffff'; poly(c, [53, 200, 67, 200, 60, 210]); poly(c, [153, 200, 167, 200, 160, 210]);
      tag(c, 'more than 1 km', 110, 84);
    } else if (id === 'craterlake') {
      c.fillStyle = ROCK; poly(c, [18, 302, 18, 160, 60, 130, 90, 150, 130, 136, 170, 150, 202, 140, 202, 302]);
      c.fillStyle = LAKE; ell(c, 110, 200, 78, 34);
      c.fillStyle = 'rgba(255,255,255,0.4)'; ell(c, 92, 192, 24, 5);
      nib(c, '#8ab0e0', 2); for (i = 0; i < 6; i++) sline(c, 40 + i * 28, 80 + (i % 2) * 6, 34 + i * 28, 100 + (i % 2) * 6);
      tag(c, '7,700 years ago', 110, 286);
    } else if (id === 'kilauea') {
      caldera(c, 110, 260, 1.2, 0);
      /* the summit's hollow, stepping down */
      c.fillStyle = SKY; c.fillRect(84, 210, 52, 8); c.fillRect(90, 217, 40, 8); c.fillRect(97, 224, 26, 8);
      nib(c, '#3a2e2a', 1.6); sline(c, 84, 218, 90, 218); sline(c, 130, 218, 136, 218); sline(c, 90, 225, 97, 225); sline(c, 123, 225, 130, 225); sline(c, 97, 232, 123, 232);
      nib(c, '#ffffff', 3); sline(c, 110, 150, 110, 188); c.fillStyle = '#ffffff'; poly(c, [102, 186, 118, 186, 110, 198]);
      tag(c, 'Hawaii, 2018', 110, 84);
    } else if (id === 'crust') {
      c.fillStyle = '#6a5a50'; c.fillRect(18, 120, 184, 50);
      c.fillStyle = '#4a3a34'; c.fillRect(18, 166, 184, 12);
      c.fillStyle = LAVA; c.fillRect(18, 178, 184, 50);
      c.fillStyle = LAVA2; for (i = 0; i < 5; i++) ell(c, 40 + i * 36, 200, 10, 4);
      nib(c, '#ffffff', 3); sline(c, 40, 250, 170, 250); c.fillStyle = '#ffffff'; poly(c, [170, 242, 184, 250, 170, 258]);
      c.fillStyle = '#6a5a50'; c.fillRect(18, 228, 184, 74);
      tag(c, 'a hard crust', 110, 84);
    } else if (id === 'drips') {
      c.fillStyle = '#4a3a34'; c.beginPath(); c.ellipse(110, 190, 90, 96, 0, Math.PI, TAU); c.fill(); c.fillRect(20, 190, 180, 112);
      c.fillStyle = DARK; c.beginPath(); c.ellipse(110, 200, 70, 80, 0, Math.PI, TAU); c.fill(); c.fillRect(40, 200, 140, 102);
      c.fillStyle = '#6a4a3a'; for (i = 0; i < 9; i++) { x = 54 + i * 14; y = 128 + Math.abs(i - 4) * 6; poly(c, [x - 3, y, x + 3, y, x, y + 12 + (i % 3) * 4]); }
      c.fillStyle = '#c87a4a'; ell(c, 110, 290, 60, 8);
      tag(c, 'drips of rock', 110, 84);
    } else if (id === 'kazumura') {
      c.fillStyle = GRASS; c.fillRect(18, 54, 184, 40);
      nib(c, DARK, 12); c.beginPath(); c.moveTo(30, 110); c.quadraticCurveTo(170, 130, 120, 180); c.quadraticCurveTo(60, 230, 180, 270); c.stroke();
      nib(c, '#ff9a4a', 2); c.beginPath(); c.moveTo(30, 110); c.quadraticCurveTo(170, 130, 120, 180); c.quadraticCurveTo(60, 230, 180, 270); c.stroke();
      tag(c, '40.7 miles', 110, 286);
    } else if (id === 'winged') {
      c.fillStyle = SAND; c.fillRect(18, 250, 184, 52);
      shiprock(c, 110, 254, 1.6);
      tag(c, 'Tse Bitai', 110, 84);
    } else if (id === 'wornaway') {
      c.fillStyle = SAND; c.fillRect(18, 250, 184, 52);
      c.save(); c.setLineDash([6, 6]); nib(c, '#8a6a4a', 2); c.beginPath(); c.moveTo(18, 250); c.lineTo(100, 120); c.lineTo(120, 120); c.lineTo(202, 250); c.stroke(); c.restore();
      c.fillStyle = ROCK; poly(c, [94, 252, 98, 160, 104, 134, 110, 126, 116, 136, 122, 162, 126, 252]);
      tag(c, '30 million years', 110, 286);
    } else if (id === 'dikes') {
      /* seen from above: the rock in the middle, and walls stretching out */
      nib(c, ROCK, 6); for (i = 0; i < 6; i++) { var a = i * TAU / 6 + 0.4; sline(c, 110 + Math.cos(a) * 20, 180 + Math.sin(a) * 20, 110 + Math.cos(a) * 110, 180 + Math.sin(a) * 110); }
      c.fillStyle = ROCK; circ(c, 110, 180, 24); c.fillStyle = '#3a2e2a'; circ(c, 110, 180, 12);
      tag(c, 'six walls', 110, 84);
    } else if (id === 'causeway') {
      c.fillStyle = SEA; c.fillRect(18, 54, 184, 110);
      columns(c, 6, 170, 210, 140, 15);
      tag(c, 'Northern Ireland', 110, 84);
    } else if (id === 'shrink') {
      c.fillStyle = '#a84a2a'; c.fillRect(18, 120, 184, 182);
      nib(c, '#2a1a16', 2.4);
      var r = 18, dx = r * Math.sqrt(3), dy = r * 1.5, row = 0;
      for (y = 130; y < 300; y += dy, row++) for (x = 18 + (row % 2 ? dx / 2 : 0); x < 214; x += dx) { c.beginPath(); for (i = 0; i < 6; i++) { var b = Math.PI / 6 + i * Math.PI / 3; if (i) c.lineTo(x + Math.cos(b) * r, y + Math.sin(b) * r); else c.moveTo(x + Math.cos(b) * r, y + Math.sin(b) * r); } c.closePath(); c.stroke(); }
      tag(c, 'cooling slowly', 110, 84);
    } else if (id === 'finn') {
      c.fillStyle = SEA; c.fillRect(18, 54, 184, 130);
      columns(c, 6, 190, 210, 120, 15);
      tag(c, '60 million years', 110, 84);
    }
    c.restore();
  }

  /* ---------- the board on the right: four windows, one for each ---------- */
  var BG = '#281a16';
  var IX = { caldera: 238, tube: 284, neck: 330, columns: 376 }, IY = 86;
  var WX = { caldera: 222, tube: 310, neck: 222, columns: 310 }, WY = { caldera: 140, tube: 140, neck: 206, columns: 206 }, WW = 84, WH = 62;
  function windowArt(c, k, x, y, t, lit) {
    c.save(); c.beginPath(); c.rect(x, y, WW, WH); c.clip();
    var f = lit ? t : 0, i;
    if (k === 'caldera') {
      c.fillStyle = SKY; c.fillRect(x, y, WW, WH);
      caldera(c, x + WW / 2, y + WH, 0.6, lit ? 4 + 8 * (0.5 - 0.5 * Math.cos(f * 1.2)) : 6);
    } else if (k === 'tube') {
      c.fillStyle = '#6a5a50'; c.fillRect(x, y, WW, WH);
      c.fillStyle = DARK; c.fillRect(x, y + 22, WW, 22);
      c.fillStyle = lit ? LAVA : '#7a4a30'; c.fillRect(x, y + 34, WW, 10);
      if (lit) { c.fillStyle = LAVA2; for (i = 0; i < 4; i++) ell(c, x + ((f * 20 + i * 24) % (WW + 20)) - 10, y + 38, 6, 2.4); }
    } else if (k === 'neck') {
      c.fillStyle = '#f0c890'; c.fillRect(x, y, WW, WH);
      c.fillStyle = SAND; c.fillRect(x, y + 50, WW, 12);
      shiprock(c, x + WW / 2, y + 52, 0.48);
      cloud(c, x + 10 + (lit ? (f * 8) % 70 : 56), y + 12, 0.5);
    } else {
      c.fillStyle = SEA; c.fillRect(x, y, WW, WH);
      columns(c, x - 4, y + 30, WW + 8, 40, 8);
      if (lit) { nib(c, '#ffffff', 2); var wy = y + 18 + Math.sin(f * 2) * 3; c.beginPath(); c.moveTo(x, wy); for (i = 0; i <= 6; i++) c.quadraticCurveTo(x + i * 14 + 7, wy - 4, x + (i + 1) * 14, wy); c.stroke(); }
    }
    c.restore();
  }
  function board(c, C, e, t) {
    GG.dr.signs(c, SET, 'screen-lavalands', BG, 0.6, function (e2) {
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
    c.fillStyle = '#f6eee8'; c.fillText(kindOf(k).name, 308, 122);
    c.globalAlpha = 1;
  }
  var SAY = { caldera: 'a volcano fallen in', tube: 'a tunnel left by lava', neck: 'an old volcano pipe', columns: 'pillars by the sea' };

  /* the key at the side: a little sign of each */
  function sign(c, k, x, y) {
    c.fillStyle = k === 'tube' ? '#6a5a50' : k === 'neck' ? '#f0c890' : k === 'columns' ? SEA : SKY; circ(c, x, y, 15);
    c.save(); c.beginPath(); c.arc(x, y, 14, 0, TAU); c.clip();
    if (k === 'caldera') caldera(c, x, y + 12, 0.28, 3);
    else if (k === 'tube') { c.fillStyle = DARK; c.fillRect(x - 15, y - 4, 30, 10); c.fillStyle = LAVA; c.fillRect(x - 15, y + 2, 30, 4); }
    else if (k === 'neck') shiprock(c, x, y + 12, 0.26);
    else columns(c, x - 16, y - 2, 32, 20, 6);
    c.restore();
  }
  function icon(c, id, x, y) {
    rect(c, BG, x - 16, y - 16, 32, 32);
    sign(c, id, x, y);
  }
  var effect = GG.dr.keyFx('Which is it?', KINDS, icon, [430, 156, 456, 528, 110, [140, 48, 44, 15, 'name', 1]]);

  /* ------------------------------------------------------------------ */
  var SET = GG.LavaLands = GG.dr.kit('lavalands', CARDS, KINDS, QS, RUN, HOLD, PER_DAY), order = SET.order, cardOf = SET.cardOf, kindOf = SET.kindOf;
  GG.pickTable(SET, {
    key: 'lavalands', pre: 'vq', per: PER_DAY, order: order, qs: QS, facts: GG.LAVALANDS_FACTS, next: 'nextCard',
    intro: 'Here are four shapes that lava and volcanoes leave in the land, long after the eruptions are over.',
    q: 'Which is it?',
    run: 'Off to find out\u2026', more: 'And a question about lava landscapes:',
    at: 'the lava landscapes board'
  });
  GG.tableBase(SET, { label: ['LAVA', 'lava landscapes board'], prompt: ['Tap to look at four lava landscapes', 'Tap to look at today\u2019s lava cards'], spot: [260, -1180, -300, 14, true, 2], key: 'lavalands', pre: 'vq', hint: 'Near here there is a lava landscapes board. Is each card about a caldera, a lava tube, a volcanic neck or basalt columns?', wait: WAIT, qs: QS, cw: CW, ch: CH,
    /* a little board on a stand, with Shiprock on it. Painted once */
    sprite: [50, 54, function (c) {
      GG.dr.stand(c);
      c.fillStyle = '#f0c890'; c.fillRect(-18, -46, 36, 30);
      shiprock(c, 0, -17, 0.28);
    }], draw: ['vq-stage', GG.dr.scene(SET, 'screen-lavalands', BG, '#f6eee8', '#faf6f2', '#f6eee8', paintThing, board, label, SAY), effect, cardOf, order, kindOf, RUN, HOLD, 508, true] });
})(window.GG = window.GG || {});
