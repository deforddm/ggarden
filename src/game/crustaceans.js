/* Guin's Garden - v1.315: Crab, lobster, krill or barnacle?

   A crustacean board: on the left of the card, a picture about one of
   four kinds of crustacean, like legs that reach 13 feet from tip to tip,
   a swarm big enough to see from space or a cement among the strongest
   natural glues; on the right, four windows into the sea, one for each,
   where the card's animal lights up in gold. Each day three cards come
   up, one at a time, out of twelve, and she says which animal the card is
   about: a crab, a lobster, krill or a barnacle. The bug key says a pill
   bug is a crustacean, but no table tells these four apart.
   Every fact was checked (December 2026):
   - Smithsonian Magazine, "When did crabs evolve their iconic sideways
     scuttle?" (2026): sideways walking was traced to a common ancestor
     of about 200 million years ago; about 7,500 of the roughly 8,000
     kinds of true crab belong to the group descended from it; of 50
     species studied, 35 walked sideways and 15 forwards.
   - Smithsonian Ocean, "Japanese spider crab": a leg span of 13 feet
     (4 metres), the largest crab.
   - Christmas Island National Park, "Red crab migration": millions of
     red crabs leave the forest with the first rain of the wet season,
     usually in October or November, and march to the sea, where the
     females let their eggs go before dawn; roads close and crab bridges
     carry them over the roads.
   - NOAA Fisheries, "American lobster": most live ones are olive-green or
     greenish-brown, some with orange, reddish or dark speckles; they can
     weigh up to 44 pounds, and some may live to be 100; females carry
     5,000 to more than 100,000 eggs under their tails for 9 to 11 months;
     they live on the sea floor of the northwest Atlantic, in burrows or
     crevices.
   - Australian Antarctic Division, "World krill day" (2023): one krill is
     about five centimetres long and weighs one gram; swarms can be large
     enough to be seen from space; about 500 million tonnes of Antarctic
     krill in the Southern Ocean, roughly the weight of all the people on
     Earth. "What have we learnt about krill?" (2018): krill shrink in the
     four months of winter darkness, and live more like 5 to 6 years.
   - NOAA National Ocean Service, "What is a barnacle?": crustaceans
     related to crabs, lobsters and shrimps; a fast-curing cement among
     the most powerful natural glues known; more than 1,400 kinds; six
     plates make a cone round the animal and four more a door that opens
     and closes with the tide. Woods Hole Oceanographic Institution,
     "Barnacles": adults spend most of their lives glued head-first to a
     surface, such as rocks, docks and ships.
   Sparkles: 1 for each day's three, 1 more when all three were right, and
   1 for each of eight questions answered (one a day, after the three).
   Saved: Save.data.crustaceans = { days, right (days with all three
   right), best, day, got (that day's answers: card id -> kind id),
   gotDay, q, qDay, qId, hinted }. */
(function (GG) {
  'use strict';
  var label = GG.dr.pillFn('rgba(14,24,46,0.84)');
  var rect = GG.dr.rect, nib = GG.dr.nib, sline = GG.dr.sline;
  var clamp = GG.dr.clamp, ease = GG.dr.ease, circ = GG.dr.circ, ell = GG.dr.ell;
  var WAIT = 7305;
  var CW = 600, CH = 400;
  var PER_DAY = 3;
  var KINDS = [
    { id: 'crab', name: 'Crab', short: 'Crab', secret: 'Wide, flat body' },
    { id: 'lobster', name: 'Lobster', short: 'Lobster', secret: 'Big claws, long body' },
    { id: 'krill', name: 'Krill', short: 'Krill', secret: 'Tiny, in swarms' },
    { id: 'barnacle', name: 'Barnacle', short: 'Barnacle', secret: 'Stuck in one place' }
  ];
  var CARDS = [
    { id: 'sideways', k: 'crab', name: 'Walks sideways', ask: 'Most kinds walk sideways, a way of moving that began about 200 million years ago.',
      says: 'Crab! Most crabs walk sideways.' },
    { id: 'span', k: 'crab', name: 'Legs 13 feet across', ask: 'One kind from Japan has legs that reach 13 feet (4 m) from tip to tip, the biggest of its group.',
      says: 'Crab! The Japanese spider crab is the largest crab.' },
    { id: 'march', k: 'crab', name: 'A march to the sea', ask: 'On Christmas Island, millions of red ones march to the sea after the first rain of the wet season.',
      says: 'Crab! Millions of red crabs march to the sea on Christmas Island.' },
    { id: 'green', k: 'lobster', name: 'Green, not red', ask: 'Most live American ones are olive-green or greenish-brown, not red.',
      says: 'Lobster! Most live American lobsters are olive-green or greenish-brown.' },
    { id: 'heavy', k: 'lobster', name: 'Up to 44 pounds', ask: 'The American kind can weigh up to 44 pounds (20 kg), and some may live to be 100.',
      says: 'Lobster! American lobsters can weigh up to 44 pounds.' },
    { id: 'eggs', k: 'lobster', name: 'Eggs for 11 months', ask: 'A mother carries 5,000 to more than 100,000 eggs under her tail for 9 to 11 months.',
      says: 'Lobster! A mother lobster carries her eggs for 9 to 11 months.' },
    { id: 'space', k: 'krill', name: 'Seen from space', ask: 'Swarms of these little swimmers, each about 5 cm long, can be big enough to see from space.',
      says: 'Krill! Krill swarms can be seen from space.' },
    { id: 'shrink', k: 'krill', name: 'Smaller in winter', ask: 'In the dark winter months of the Southern Ocean, these little swimmers can shrink.',
      says: 'Krill! Antarctic krill can shrink in the dark of winter.' },
    { id: 'tonnes', k: 'krill', name: '500 million tonnes', ask: 'The Southern Ocean holds about 500 million tonnes of them, about as heavy as all the people on Earth.',
      says: 'Krill! There are about 500 million tonnes of Antarctic krill.' },
    { id: 'headfirst', k: 'barnacle', name: 'Glued head first', ask: 'As an adult it spends its life glued head first to a rock, a pier or a ship.',
      says: 'Barnacle! A barnacle glues itself on head first.' },
    { id: 'glue', k: 'barnacle', name: 'A super glue', ask: 'The cement it makes is one of the most powerful natural glues known.',
      says: 'Barnacle! Barnacle cement is one of the strongest natural glues.' },
    { id: 'plates', k: 'barnacle', name: 'Plates and a door', ask: 'Six hard plates make a cone around it, and four more make a door that opens and shuts with the tide.',
      says: 'Barnacle! A barnacle has six plates and a door of four.' }
  ];
  var RUN = 3.6, HOLD = 2.4;
  var QS = [
    { id: 'group', q: 'Which group of animals do crabs, lobsters, krill and barnacles all belong to?',
      opts: ['Crustaceans', 'Molluscs', 'Insects'], right: 0,
      why: 'They are all crustaceans, and so are shrimps and woodlice.' },
    { id: 'colour', q: 'What colour are most live American lobsters?',
      opts: ['Bright red with spots', 'Olive-green or brown', 'Pale blue and white'], right: 1,
      why: 'Most live American lobsters are olive-green or greenish-brown, some with speckles.' },
    { id: 'glue', q: 'How does a barnacle hold on to a rock?',
      opts: ['With rows of tiny suckers', 'With glue, head first', 'With hooks on its feet'], right: 1,
      why: 'A barnacle glues itself on head first, with one of the most powerful natural glues known.' },
    { id: 'space', q: 'How big can a swarm of Antarctic krill be?',
      opts: ['About the size of a school bus', 'Big enough to see from space', 'As big as a football'], right: 1,
      why: 'Krill swarms can be big enough to be seen from space.' },
    { id: 'span', q: 'About how far do a Japanese spider crab\u2019s legs reach from tip to tip?',
      opts: ['13 feet (4 metres)', '13 inches', '1 foot'], right: 0,
      why: 'The Japanese spider crab has a leg span of about 13 feet (4 metres), the largest of any crab.' },
    { id: 'eggs', q: 'How long does a mother American lobster carry her eggs?',
      opts: ['9 to 11 months', 'A few hours', 'About 2 days'], right: 0,
      why: 'She carries thousands of eggs under her tail for 9 to 11 months.' },
    { id: 'shrink', q: 'What can Antarctic krill do in the dark winter months?',
      opts: ['Shrink', 'Hibernate on land', 'Turn bright white'], right: 0,
      why: 'Antarctic krill can shrink during the dark months of winter.' },
    { id: 'march', q: 'Where do the red crabs of Christmas Island march after the first rain of the wet season?',
      opts: ['To the sea', 'Up a volcano', 'Into caves'], right: 0,
      why: 'Millions of red crabs march to the sea, where the mothers let their eggs go into the water.' }
  ];
  GG.CRUSTACEAN_FACTS = [
    'Crabs, lobsters, krill and barnacles are all crustaceans, and so are shrimps and woodlice.',
    'Most crabs walk sideways. Scientists traced this way of walking back to a crab that lived about 200 million years ago.',
    'The Japanese spider crab has a leg span of about 13 feet (4 metres), the largest of any crab.',
    'On Christmas Island, millions of red crabs march to the sea after the first rain of the wet season. Roads close, and crab bridges carry them over.',
    'Live American lobsters are not red: most are olive-green or greenish-brown, some with orange, red or dark speckles.',
    'An American lobster can weigh up to 44 pounds (20 kg), and some may live to be 100 years old.',
    'A mother American lobster carries 5,000 to more than 100,000 eggs under her tail for 9 to 11 months.',
    'One Antarctic krill is about 5 centimetres long and weighs about 1 gram, but their swarms can be big enough to see from space.',
    'The Southern Ocean holds about 500 million tonnes of Antarctic krill, about as heavy as all the people on Earth. In the dark winter months, krill can shrink.',
    'A barnacle spends its adult life glued head first to a rock, a pier or a ship, with one of the most powerful natural glues known.',
    'There are more than 1,400 kinds of barnacle. Six hard plates make a cone around each one, and four more make a door that opens and shuts with the tide.'
  ];

  /* ---------- drawing helpers ---------- */
  var TAU = Math.PI * 2, GOLD = '#ffd84a';
  var SEA = '#2a6a9a', DEEP = '#123c62', SAND = '#e8cf98', CRAB = '#d8482a', LOB = '#5a6a2a', KRILL = '#f08a7a', SHELL = '#e8e2d2';
  function poly(c, P) { c.beginPath(); c.moveTo(P[0], P[1]); for (var i = 2; i < P.length; i += 2) c.lineTo(P[i], P[i + 1]); c.closePath(); c.fill(); }
  /* a crab seen from above, s its size, w how far its legs reach (1 is ordinary) */
  function crab(c, x, y, s, col, w) {
    var L = w || 1, i, dy, sd;
    nib(c, col, Math.max(1.5, 2.6 * s));
    for (sd = -1; sd <= 1; sd += 2) {
      for (i = 0; i < 4; i++) {
        dy = (i - 1.2) * 5 * s;
        c.beginPath(); c.moveTo(x + sd * 12 * s, y + dy * 0.6);
        c.lineTo(x + sd * (12 + 12 * L) * s, y + dy - 7 * s * L);
        c.lineTo(x + sd * (14 + 18 * L) * s, y + dy + 6 * s * L);
        c.stroke();
      }
      /* the arm and claw */
      sline(c, x + sd * 9 * s, y - 6 * s, x + sd * 18 * s, y - 16 * s);
      c.fillStyle = col; ell(c, x + sd * 20 * s, y - 20 * s, 5 * s, 6.5 * s);
      c.fillStyle = 'rgba(0,0,0,0.25)'; poly(c, [x + sd * 20 * s, y - 27 * s, x + sd * 21 * s, y - 20 * s, x + sd * 18 * s, y - 25 * s]);
    }
    c.fillStyle = col; ell(c, x, y, 15 * s, 10.5 * s);
    c.fillStyle = 'rgba(255,255,255,0.18)'; ell(c, x - 4 * s, y - 3 * s, 7 * s, 4 * s);
    nib(c, col, Math.max(1.2, 1.6 * s)); sline(c, x - 5 * s, y - 9 * s, x - 6 * s, y - 14 * s); sline(c, x + 5 * s, y - 9 * s, x + 6 * s, y - 14 * s);
    c.fillStyle = '#ffffff'; circ(c, x - 6 * s, y - 15 * s, 2.4 * s); circ(c, x + 6 * s, y - 15 * s, 2.4 * s);
    c.fillStyle = '#1a1a1a'; circ(c, x - 6 * s, y - 15 * s, 1.2 * s); circ(c, x + 6 * s, y - 15 * s, 1.2 * s);
  }
  /* a lobster from the side, facing left: big claws in front, a long tail behind */
  function lobster(c, x, y, s, col, wave) {
    var i, a = wave || 0;
    c.fillStyle = col;
    /* the tail: segments getting smaller, then a fan */
    for (i = 0; i < 5; i++) ell(c, x + (16 + i * 9) * s, y + i * 0.8 * s, (7 - i * 0.6) * s, (6.5 - i * 0.7) * s);
    poly(c, [x + 58 * s, y + 4 * s, x + 70 * s, y - 5 * s, x + 72 * s, y + 4 * s, x + 70 * s, y + 13 * s]);
    /* the body */
    ell(c, x, y, 15 * s, 8 * s);
    /* legs */
    nib(c, col, Math.max(1.2, 1.6 * s));
    for (i = 0; i < 4; i++) { c.beginPath(); c.moveTo(x - 6 * s + i * 5 * s, y + 6 * s); c.lineTo(x - 9 * s + i * 5 * s, y + 13 * s); c.lineTo(x - 6 * s + i * 5 * s, y + 16 * s); c.stroke(); }
    /* the arms and the two big claws */
    nib(c, col, Math.max(1.5, 3 * s));
    sline(c, x - 12 * s, y - 2 * s, x - 22 * s, y - 10 * s); sline(c, x - 12 * s, y + 2 * s, x - 22 * s, y + 6 * s);
    c.fillStyle = col; ell(c, x - 32 * s, y - 13 * s, 11 * s, 5.5 * s); ell(c, x - 30 * s, y + 8 * s, 9 * s, 4.5 * s);
    c.fillStyle = 'rgba(0,0,0,0.25)'; poly(c, [x - 43 * s, y - 13 * s, x - 34 * s, y - 13.5 * s, x - 43 * s, y - 10 * s]); poly(c, [x - 39 * s, y + 8 * s, x - 31 * s, y + 7.5 * s, x - 39 * s, y + 11 * s]);
    /* feelers and an eye */
    nib(c, col, Math.max(1, 1.2 * s));
    c.beginPath(); c.moveTo(x - 13 * s, y - 5 * s); c.quadraticCurveTo(x - 30 * s, y - (26 + a * 4) * s, x - 46 * s, y - (22 - a * 4) * s); c.stroke();
    c.beginPath(); c.moveTo(x - 13 * s, y - 4 * s); c.quadraticCurveTo(x - 24 * s, y - (32 - a * 3) * s, x - 34 * s, y - (34 + a * 3) * s); c.stroke();
    c.fillStyle = '#1a1a1a'; circ(c, x - 10 * s, y - 5 * s, 1.6 * s);
  }
  /* a krill from the side, facing left */
  function krill(c, x, y, s, col) {
    c.fillStyle = col;
    c.beginPath(); c.moveTo(x - 8 * s, y); c.quadraticCurveTo(x, y - 5 * s, x + 9 * s, y - 1 * s); c.lineTo(x + 13 * s, y - 3 * s); c.lineTo(x + 12 * s, y + 2 * s); c.quadraticCurveTo(x, y + 4 * s, x - 8 * s, y); c.fill();
    nib(c, col, Math.max(0.8, 0.8 * s));
    for (var i = 0; i < 4; i++) sline(c, x - 3 * s + i * 3 * s, y + 2 * s, x - 4 * s + i * 3 * s, y + 5 * s);
    sline(c, x - 8 * s, y - 1 * s, x - 14 * s, y - 5 * s);
    c.fillStyle = '#1a1a1a'; circ(c, x - 5 * s, y - 1 * s, Math.max(0.8, 1.1 * s));
  }
  /* a barnacle: a cone of plates, with a door on top (open 0 to 1) */
  function barnacle(c, x, y, s, open) {
    c.fillStyle = SHELL; poly(c, [x - 11 * s, y, x - 5 * s, y - 11 * s, x + 5 * s, y - 11 * s, x + 11 * s, y]);
    nib(c, 'rgba(90,80,60,0.55)', Math.max(0.8, 1 * s));
    sline(c, x - 4 * s, y, x - 2.5 * s, y - 11 * s); sline(c, x + 4 * s, y, x + 2.5 * s, y - 11 * s);
    c.fillStyle = '#3a3428'; ell(c, x, y - 11 * s, 4.6 * s, 1.8 * s);
    c.fillStyle = '#c8c0ac'; var o = (open || 0) * 2 * s;
    ell(c, x - 2.2 * s - o, y - 11.2 * s, 2.2 * s, 1.3 * s); ell(c, x + 2.2 * s + o, y - 11.2 * s, 2.2 * s, 1.3 * s);
  }
  function person(c, x, y, h, col) {
    c.fillStyle = col || '#3a6ad0'; c.fillRect(x - h * 0.12, y - h * 0.78, h * 0.24, h * 0.42);
    c.fillStyle = '#4a3a2a'; c.fillRect(x - h * 0.11, y - h * 0.36, h * 0.09, h * 0.36); c.fillRect(x + h * 0.02, y - h * 0.36, h * 0.09, h * 0.36);
    c.fillStyle = '#f0c8a0'; circ(c, x, y - h * 0.88, h * 0.11);
  }
  function hash(i, k) { var h = Math.sin(i * 12.9898 + k * 78.233) * 43758.5453; return h - Math.floor(h); }

  /* ---------- the pictures on the left, painted once ---------- */
  var LOOK = { sideways: SAND, span: DEEP, march: '#4a8a3a', green: DEEP, heavy: '#f4ecdc', eggs: DEEP, space: '#0a0e24', shrink: '#0c1830', tonnes: '#f4ecdc', headfirst: SEA, glue: SEA, plates: '#5a5a5a' };
  function paintThing(c, id) {
    c.lineCap = 'round'; c.lineJoin = 'round';
    c.save(); c.beginPath(); c.rect(18, 54, 184, 248); c.clip();
    c.fillStyle = LOOK[id]; c.fillRect(18, 54, 184, 248);
    var i, x, y;
    c.font = '800 15px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
    if (id === 'sideways') {
      /* a crab on the sand, with arrows to either side */
      c.fillStyle = 'rgba(160,120,60,0.25)'; for (i = 0; i < 18; i++) circ(c, 26 + hash(i, 1) * 170, 60 + hash(i, 2) * 236, 2);
      crab(c, 110, 190, 2.2, CRAB);
      nib(c, '#3a6aa0', 4); sline(c, 40, 260, 80, 260); sline(c, 140, 260, 180, 260);
      c.fillStyle = '#3a6aa0'; poly(c, [32, 260, 46, 251, 46, 269]); poly(c, [188, 260, 174, 251, 174, 269]);
    } else if (id === 'span') {
      /* a crab with very long legs on the sea floor, measured tip to tip */
      c.fillStyle = '#2a4a5a'; c.fillRect(18, 250, 184, 52);
      crab(c, 110, 214, 1.2, '#e07040', 3.2);
      nib(c, GOLD, 3); sline(c, 24, 276, 196, 276); sline(c, 24, 268, 24, 284); sline(c, 196, 268, 196, 284);
      c.fillStyle = GOLD; c.fillText('13 ft', 110, 292);
    } else if (id === 'march') {
      /* red crabs crossing a road to the sea, with rain */
      c.fillStyle = '#3a7a30'; c.fillRect(18, 54, 184, 248);
      c.fillStyle = '#6a6a6a'; c.fillRect(18, 170, 184, 52);
      c.fillStyle = '#f4f0e0'; for (i = 0; i < 5; i++) c.fillRect(24 + i * 40, 194, 20, 4);
      c.fillStyle = '#3a8ac8'; c.fillRect(18, 262, 184, 40);
      nib(c, 'rgba(255,255,255,0.7)', 2); for (i = 0; i < 4; i++) { c.beginPath(); c.moveTo(26 + i * 46, 276); c.quadraticCurveTo(38 + i * 46, 270, 50 + i * 46, 276); c.stroke(); }
      for (i = 0; i < 16; i++) crab(c, 30 + hash(i, 3) * 160, 70 + hash(i, 4) * 186, 0.55, CRAB);
      nib(c, 'rgba(200,230,255,0.8)', 1.5); for (i = 0; i < 14; i++) { x = 24 + hash(i, 5) * 172; y = 58 + hash(i, 6) * 100; sline(c, x, y, x - 3, y + 9); }
    } else if (id === 'green') {
      /* a live lobster on the sea floor, olive-green with speckles */
      c.fillStyle = '#3a4a40'; c.fillRect(18, 250, 184, 52);
      c.fillStyle = '#5a5a50'; ell(c, 170, 252, 30, 18); ell(c, 40, 256, 26, 14);
      lobster(c, 106, 200, 1.6, LOB);
      c.fillStyle = 'rgba(30,30,10,0.45)'; for (i = 0; i < 16; i++) circ(c, 96 + hash(i, 7) * 90, 196 + hash(i, 8) * 12, 1.4);
    } else if (id === 'heavy') {
      /* a lobster on a big set of scales */
      c.fillStyle = '#c8b8a0'; c.fillRect(18, 270, 184, 32);
      c.fillStyle = '#8a8a90'; c.fillRect(40, 228, 140, 12); c.fillRect(96, 240, 28, 30); c.fillRect(70, 266, 80, 6);
      c.fillStyle = '#ffffff'; c.fillRect(84, 246, 52, 20);
      c.fillStyle = '#3a3a3a'; c.fillText('44 lb', 110, 257);
      lobster(c, 98, 206, 1.4, LOB);
    } else if (id === 'eggs') {
      /* a mother lobster from the side, with a mass of dark eggs under her, and a calendar */
      c.fillStyle = '#2a4050'; c.fillRect(18, 262, 184, 40);
      lobster(c, 96, 200, 1.6, '#5a6a3a');
      c.fillStyle = '#1a2a10'; for (i = 0; i < 40; i++) circ(c, 118 + hash(i, 9) * 72, 211 + hash(i, 10) * 12, 2.4);
      c.fillStyle = '#f4f0e0'; c.fillRect(138, 66, 54, 50); c.fillStyle = '#c83a2a'; c.fillRect(138, 66, 54, 12);
      nib(c, '#7a7a7a', 1); for (i = 0; i < 4; i++) sline(c, 142, 86 + i * 8, 188, 86 + i * 8);
    } else if (id === 'space') {
      /* the Southern Ocean from space, with a pink swarm in the blue, and a satellite */
      c.fillStyle = '#ffffff'; for (i = 0; i < 22; i++) circ(c, 22 + hash(i, 11) * 176, 58 + hash(i, 12) * 240, 1.1);
      c.fillStyle = '#2a6aaa'; circ(c, 110, 236, 112);
      c.fillStyle = '#f4f8fc'; ell(c, 110, 330, 70, 40);
      c.fillStyle = 'rgba(240,120,110,0.75)'; c.beginPath(); c.moveTo(80, 210); c.bezierCurveTo(100, 192, 140, 200, 150, 216); c.bezierCurveTo(156, 230, 120, 238, 100, 232); c.bezierCurveTo(84, 228, 70, 222, 80, 210); c.fill();
      c.fillStyle = '#c8c8d0'; c.fillRect(60, 84, 16, 10); c.fillStyle = '#4a6ab0'; c.fillRect(40, 86, 18, 6); c.fillRect(78, 86, 18, 6);
    } else if (id === 'shrink') {
      /* a big krill and the same krill smaller, under a dark winter sea, with snow */
      c.fillStyle = '#e8eef4'; c.fillRect(18, 54, 184, 22);
      krill(c, 74, 170, 3.4, KRILL);
      krill(c, 160, 176, 2.2, KRILL);
      nib(c, GOLD, 3); sline(c, 112, 220, 140, 220); c.fillStyle = GOLD; poly(c, [148, 220, 138, 213, 138, 227]);
      nib(c, '#cfe4ff', 2); for (var f = 0; f < 3; f++) { x = 40 + f * 70; y = 262; for (i = 0; i < 6; i++) { var a = i * Math.PI / 3; sline(c, x, y, x + Math.cos(a) * 9, y + Math.sin(a) * 9); } }
    } else if (id === 'tonnes') {
      /* a balance: a heap of krill on one pan, a crowd of people on the other, level */
      c.fillStyle = '#8a8a90'; c.fillRect(106, 120, 8, 160); c.fillRect(70, 278, 80, 8);
      nib(c, '#8a8a90', 4); sline(c, 34, 128, 186, 128);
      nib(c, '#8a8a90', 2); sline(c, 40, 128, 30, 190); sline(c, 40, 128, 70, 190); sline(c, 180, 128, 150, 190); sline(c, 180, 128, 190, 190);
      c.fillStyle = '#8a8a90'; c.fillRect(24, 190, 52, 6); c.fillRect(144, 190, 52, 6);
      for (i = 0; i < 9; i++) krill(c, 34 + (i % 3) * 16, 182 - Math.floor(i / 3) * 10, 1.25, KRILL);
      var cols = ['#3a6ad0', '#c84a3a', '#3a9a5a', '#d0a030', '#8a4ab0'];
      for (i = 0; i < 5; i++) person(c, 152 + i * 10, 190, 36, cols[i]);
    } else if (id === 'headfirst') {
      /* a barnacle cut in half on a rock: the little animal inside lies on its back, head down on the rock */
      c.fillStyle = '#6a5a4a'; c.fillRect(18, 250, 184, 52);
      c.fillStyle = SHELL; poly(c, [40, 250, 80, 120, 140, 120, 180, 250]);
      c.fillStyle = '#d8ccb0'; poly(c, [58, 250, 90, 136, 130, 136, 162, 250]);
      c.fillStyle = '#e88a6a'; ell(c, 110, 214, 34, 22);
      c.fillStyle = '#1a1a1a'; circ(c, 96, 232, 3);
      nib(c, '#e88a6a', 2.5); for (i = 0; i < 5; i++) { c.beginPath(); c.moveTo(102 + i * 5, 196); c.quadraticCurveTo(96 + i * 8, 160, 104 + i * 6, 140); c.stroke(); }
      /* where its head is: down against the rock */
      nib(c, GOLD, 3); sline(c, 150, 274, 104, 240); c.fillStyle = GOLD; poly(c, [100, 236, 112, 238, 104, 246]);
      c.fillText('head', 168, 282);
    } else if (id === 'glue') {
      /* a ship's hull under the sea, crusted with barnacles, and a tube of glue */
      c.fillStyle = '#3a3a48'; poly(c, [18, 54, 202, 54, 202, 150, 18, 200]);
      for (i = 0; i < 16; i++) barnacle(c, 26 + i * 11 + (i % 2) * 4, 196 - i * 3.1, 0.8, 0);
      c.fillStyle = '#f4f4f0'; c.fillRect(70, 230, 70, 22); c.fillStyle = '#e8a030'; c.fillRect(140, 234, 12, 14); c.fillStyle = '#d0d0d0'; c.fillRect(152, 238, 10, 6);
      c.fillStyle = '#c83a2a'; c.fillRect(70, 230, 18, 22);
    } else if (id === 'plates') {
      /* a barnacle from above: six plates round the edge, and four making a door in the middle */
      c.fillStyle = SHELL; circ(c, 110, 178, 84);
      nib(c, '#8a8070', 3);
      for (i = 0; i < 6; i++) { var b = i * TAU / 6 + 0.3; sline(c, 110 + Math.cos(b) * 34, 178 + Math.sin(b) * 26, 110 + Math.cos(b) * 84, 178 + Math.sin(b) * 84); }
      c.fillStyle = '#3a3428'; ell(c, 110, 178, 36, 28);
      c.fillStyle = '#c8bca4'; ell(c, 98, 170, 11, 12); ell(c, 122, 170, 11, 12); ell(c, 98, 188, 11, 10); ell(c, 122, 188, 11, 10);
      nib(c, '#3a3428', 2); sline(c, 110, 154, 110, 202); sline(c, 88, 179, 132, 179);
    }
    c.restore();
  }

  /* ---------- the board on the right: four windows into the sea ---------- */
  var BG = '#0e1c34';
  var IX = { crab: 238, lobster: 284, krill: 330, barnacle: 376 }, IY = 86;
  var WX = { crab: 222, lobster: 310, krill: 222, barnacle: 310 }, WY = { crab: 140, lobster: 140, krill: 206, barnacle: 206 }, WW = 84, WH = 62;
  function windowArt(c, k, x, y, t) {
    var f = t == null ? 0 : t, i;
    c.save(); c.beginPath(); c.rect(x, y, WW, WH); c.clip();
    c.fillStyle = SEA; c.fillRect(x, y, WW, WH);
    c.fillStyle = 'rgba(255,255,255,0.08)'; c.fillRect(x, y, WW, 12);
    if (k === 'crab') {
      c.fillStyle = SAND; c.fillRect(x, y + WH - 12, WW, 12);
      crab(c, x + 42 + Math.sin(f * 2.4) * 12, y + 36, 0.9, CRAB);
    } else if (k === 'lobster') {
      c.fillStyle = '#4a5a60'; c.fillRect(x, y + WH - 10, WW, 10);
      lobster(c, x + 36, y + 36, 0.72, LOB, Math.sin(f * 3));
    } else if (k === 'krill') {
      for (i = 0; i < 18; i++) {
        var a = f * 0.9 + i * 0.7;
        krill(c, x + 10 + hash(i, 13) * 64 + Math.cos(a) * 4, y + 10 + hash(i, 14) * 44 + Math.sin(a) * 3, 0.7, KRILL);
      }
    } else {
      c.fillStyle = '#6a5a4a'; poly(c, [x, y + WH, x, y + 40, x + 30, y + 30, x + 60, y + 36, x + WW, y + 28, x + WW, y + WH]);
      var op = t == null ? 0 : 0.5 + 0.5 * Math.sin(f * 2.2);
      barnacle(c, x + 18, y + 42, 1.1, op); barnacle(c, x + 42, y + 36, 1.4, op); barnacle(c, x + 66, y + 34, 1.1, op); barnacle(c, x + 32, y + WH - 4, 1, op); barnacle(c, x + 58, y + WH - 2, 1.2, op);
    }
    c.restore();
  }
  function board(c, C, e, t) {
    GG.dr.signs(c, SET, 'screen-crustaceans', BG, 0.6, function (e2) {
      KINDS.forEach(function (K) { sign(e2, K.id, IX[K.id], IY); });
      e2.globalAlpha = 0.6;
      KINDS.forEach(function (K) { windowArt(e2, K.id, WX[K.id], WY[K.id], null); });
      e2.globalAlpha = 1;
    });
    if (e <= 0) return;
    var k = C.k, g = ease(clamp((e - 0.05) / 0.4, 0, 1)), d = clamp((e - 0.5) / 0.3, 0, 1);
    c.globalAlpha = clamp(e * 3, 0, 1); nib(c, GOLD, 3); c.beginPath(); c.arc(IX[k], IY, 17, 0, TAU); c.stroke();
    c.globalAlpha = g;
    windowArt(c, k, WX[k], WY[k], t);
    nib(c, GOLD, 3); c.strokeRect(WX[k] - 1.5, WY[k] - 1.5, WW + 3, WH + 3);
    c.globalAlpha = d;
    c.font = '800 15px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
    c.fillStyle = GOLD; c.fillText(SAY[k], 308, 288);
    c.fillStyle = '#eef4fa'; c.fillText(kindOf(k).name, 308, 122);
    c.globalAlpha = 1;
  }
  var SAY = { crab: 'wide, flat body', lobster: 'big claws, long body', krill: 'tiny, in swarms', barnacle: 'stuck in one place' };

  /* the key at the side: a little picture of each */
  function sign(c, k, x, y) {
    c.fillStyle = SEA; circ(c, x, y, 15);
    c.save(); c.beginPath(); c.arc(x, y, 14, 0, TAU); c.clip();
    if (k === 'crab') crab(c, x, y + 3, 0.42, CRAB);
    else if (k === 'lobster') lobster(c, x + 4, y + 2, 0.3, '#8a9a3a');
    else if (k === 'krill') { krill(c, x - 3, y - 4, 0.7, KRILL); krill(c, x + 5, y + 2, 0.7, KRILL); krill(c, x - 4, y + 7, 0.7, KRILL); }
    else { c.fillStyle = '#6a5a4a'; c.fillRect(x - 15, y + 6, 30, 10); barnacle(c, x - 5, y + 7, 0.75, 0); barnacle(c, x + 6, y + 7, 0.6, 0); }
    c.restore();
  }
  function icon(c, id, x, y) {
    rect(c, BG, x - 16, y - 16, 32, 32);
    sign(c, id, x, y);
  }
  var effect = GG.dr.keyFx('Which one?', KINDS, icon, [430, 156, 456, 528, 110, [140, 48, 44, 15, 'name', 1]]);

  /* ------------------------------------------------------------------ */
  var SET = GG.Crustaceans = GG.dr.kit('crustaceans', CARDS, KINDS, QS, RUN, HOLD, PER_DAY), order = SET.order, cardOf = SET.cardOf, kindOf = SET.kindOf;
  GG.pickTable(SET, {
    key: 'crustaceans', pre: 'cu', per: PER_DAY, order: order, qs: QS, facts: GG.CRUSTACEAN_FACTS, next: 'nextCard',
    intro: 'Crabs, lobsters, krill and barnacles are all crustaceans, cousins with hard shells, but each lives its own way.',
    q: 'Which animal is the card about?',
    run: 'Watch the sea\u2026', more: 'And a question about crustaceans:',
    at: 'the crustacean board'
  });
  GG.tableBase(SET, { label: ['CRUSTACEANS', 'crustacean board'], prompt: ['Tap to look at crustaceans', 'Tap to look at today\u2019s crustacean cards'], spot: [242, -1180, -300, 13, true, 2], key: 'crustaceans', pre: 'cu', hint: 'Near here there is a crustacean board. Is each card about a crab, a lobster, krill or a barnacle?', wait: WAIT, qs: QS, cw: CW, ch: CH,
    /* a little crustacean board on a stand, with a crab. Painted once */
    sprite: [50, 54, function (c) {
      GG.dr.stand(c);
      c.fillStyle = SEA; c.fillRect(-18, -46, 36, 30);
      c.fillStyle = SAND; c.fillRect(-18, -20, 36, 4);
      crab(c, 0, -28, 0.5, CRAB);
    }], draw: ['cu-stage', GG.dr.scene(SET, 'screen-crustaceans', BG, '#eef4fa', '#f6f9fc', '#eef4fa', paintThing, board, label, SAY), effect, cardOf, order, kindOf, RUN, HOLD, 508, true] });
})(window.GG = window.GG || {});
