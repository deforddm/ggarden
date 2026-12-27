/* Guin's Garden - v1.308: Nile, Amazon, Yangtze or Mississippi?

   A great rivers board: on the left of the card, a picture of something
   about one of four of the world's great rivers, like two rivers of
   different colours meeting, a pink river dolphin or birds flying along a
   river on their way south; on the right, a dark board with a map of the
   world, where the four rivers are drawn in blue. Each day three cards
   come up, one at a time, out of twelve, and she says which river the
   card is about: the Nile, the Amazon, the Yangtze or the Mississippi.
   Then that river lights up in gold on the map. The river table follows
   one river from its source to its mouth, and the continents table names
   the Nile and the Amazon, but no table tells the world's great rivers
   apart.
   Every fact was checked (December 2026):
   - NASA Earth Observatory, "Two Niles Meet": the White Nile and the Blue
     Nile meet in Khartoum, Sudan; they get their colours from the
     sediments they carry, the White Nile's light grey and the Blue Nile's
     black; the White Nile comes from the Equatorial Lakes region and the
     Blue Nile from the highlands of Ethiopia and Eritrea; the Nile is the
     world's longest river.
   - NASA Earth Observatory (astronaut photography), "Nile River Delta at
     Night": the Nile and its delta at night look like a brilliant,
     long-stemmed flower, Cairo its bright base, as the people are almost
     all along the Nile valley.
   - NASA Earth Observatory, "Meeting of the Waters": east of Manaus,
     Brazil, the black-tea-coloured Rio Negro and the coffee-coloured,
     sediment-rich Rio Solimoes flow side by side in the same channel for
     several kilometres before they mix, carrying at least a dozen times
     the water falling over the Niagara, Iguassu and Victoria Falls
     together.
   - WWF, "Amazon river dolphin": the pink river dolphin, or boto, up to
     9.2 feet (2.8 m) long.
   - USGS, "EarthView: Three Gorges Dam": the largest hydroelectric power
     plant in the world after its completion in 2012, on the Yangtze;
     NASA Scientific Visualization Studio, "Rise of the Three Gorges Dam":
     the Yangtze stretches more than 3,900 miles across China to its mouth
     near Shanghai.
   - WWF, "Yangtze finless porpoise": known for its mischievous smile, with
     a level of intelligence comparable to a gorilla's.
   - National Park Service, Mississippi National River and Recreation Area,
     "Mississippi River facts": it starts at Lake Itasca, where it is 20 to
     30 feet wide; its watershed covers all or parts of 31 states and two
     Canadian provinces; water takes about three months to get from Lake
     Itasca to the Gulf; sixty percent of all North American birds use the
     Mississippi River basin as a migratory flyway.
   Sparkles: 1 for each day's three, 1 more when all three were right, and
   1 for each of eight questions answered (one a day, after the three).
   Saved: Save.data.bigrivers = { days, right (days with all three right),
   best, day, got (that day's answers: card id -> kind id), gotDay, q,
   qDay, qId, hinted }. */
(function (GG) {
  'use strict';
  var label = GG.dr.pillFn('rgba(16,30,44,0.84)');
  var rect = GG.dr.rect, nib = GG.dr.nib, sline = GG.dr.sline;
  var clamp = GG.dr.clamp, ease = GG.dr.ease, circ = GG.dr.circ, ell = GG.dr.ell;
  var WAIT = 7095;
  var CW = 600, CH = 400;
  var PER_DAY = 3;
  var KINDS = [
    { id: 'nile', name: 'Nile', short: 'Nile', secret: 'Africa\u2019s great river' },
    { id: 'amazon', name: 'Amazon', short: 'Amazon', secret: 'South America\u2019s giant' },
    { id: 'yangtze', name: 'Yangtze', short: 'Yangtze', secret: 'Right across China' },
    { id: 'miss', name: 'Mississippi', short: 'Mississippi', secret: 'Through the USA' }
  ];
  var CARDS = [
    { id: 'meet', k: 'nile', name: 'White meets Blue', ask: 'In Khartoum, its light grey White branch and its dark Blue branch meet and become one river.',
      says: 'Nile! The White Nile and the Blue Nile meet in Khartoum, in Sudan, each coloured by the mud it carries.' },
    { id: 'flower', k: 'nile', name: 'A flower of lights', ask: 'Seen from space at night, its city lights glow like a long-stemmed flower, as nearly everyone nearby lives along its valley.',
      says: 'Nile! At night the Nile and its delta glow like a flower, with Cairo at its base.' },
    { id: 'longest', k: 'nile', name: 'The longest river', ask: 'It is the longest river in the world.',
      says: 'Nile! The Nile, in Africa, is the world\u2019s longest river.' },
    { id: 'teacoffee', k: 'amazon', name: 'Tea meets coffee', ask: 'Near Manaus, in Brazil, black-tea-coloured water and coffee-coloured water flow side by side for kilometres before they mix.',
      says: 'Amazon! At the Meeting of the Waters, the dark Rio Negro and the muddy Solimoes run side by side.' },
    { id: 'niagara', k: 'amazon', name: 'A dozen Niagaras', ask: 'Where its two great branches meet, a dozen times more water flows than over Niagara, Iguassu and Victoria Falls together.',
      says: 'Amazon! Where the Rio Negro and the Solimoes meet, at least twelve times as much water flows as over Niagara, Iguassu and Victoria Falls together.' },
    { id: 'dolphin', k: 'amazon', name: 'A pink dolphin', ask: 'Pink river dolphins, called boto, up to 2.8 m long, swim in this river of South America.',
      says: 'Amazon! The boto, the pink river dolphin, lives in the Amazon.' },
    { id: 'dam', k: 'yangtze', name: 'Three Gorges Dam', ask: 'The Three Gorges Dam holds back this river: one of the largest power stations in the world.',
      says: 'Yangtze! The Three Gorges Dam, on the Yangtze in China, was the largest hydroelectric power plant in the world when it was finished in 2012.' },
    { id: 'shanghai', k: 'yangtze', name: 'Out near Shanghai', ask: 'It runs more than 6,000 km across China and reaches the sea near Shanghai.',
      says: 'Yangtze! The Yangtze stretches more than 3,900 miles across China to its mouth near Shanghai.' },
    { id: 'porpoise', k: 'yangtze', name: 'A smiling porpoise', ask: 'A finless porpoise, known for its mischievous smile and as clever as a gorilla, lives in this Chinese river.',
      says: 'Yangtze! The Yangtze finless porpoise is known for its mischievous smile.' },
    { id: 'narrow', k: 'miss', name: 'Narrow at the start', ask: 'Where it begins, at Lake Itasca, this mighty river is only 6 to 9 m wide.',
      says: 'Mississippi! At Lake Itasca, where it starts, the Mississippi is only 20 to 30 feet wide.' },
    { id: 'states', k: 'miss', name: 'From 31 states', ask: 'Rain that falls on all or part of 31 US states, and two Canadian provinces, drains into it.',
      says: 'Mississippi! Its watershed covers all or parts of 31 states and two Canadian provinces.' },
    { id: 'birds', k: 'miss', name: 'A path for birds', ask: 'Six in ten of all North American birds follow its basin when they fly north or south each year.',
      says: 'Mississippi! Sixty percent of all North American birds use the Mississippi River basin as a flyway.' }
  ];
  var RUN = 3.6, HOLD = 2.4;
  var QS = [
    { id: 'longest', q: 'Which is the longest river in the world?',
      opts: ['The Nile', 'The Thames', 'The Mississippi'], right: 0,
      why: 'The Nile, in Africa, is the world\u2019s longest river.' },
    { id: 'colours', q: 'What gives the White Nile and the Blue Nile their colours?',
      opts: ['The mud they carry', 'Paint from boats', 'The colour of the sky above them'], right: 0,
      why: 'The two Niles get their colours from the sediment, the mud and sand, they carry.' },
    { id: 'boto', q: 'What colour is the boto, the Amazon river dolphin?',
      opts: ['Pink', 'Bright green', 'Striped yellow and black'], right: 0,
      why: 'The boto is the pink river dolphin.' },
    { id: 'mix', q: 'Near Manaus, why do two rivers flow side by side before they mix?',
      opts: ['One is cooler and faster than the other', 'A wall keeps them apart', 'Fish push them back'], right: 0,
      why: 'The cooler, faster Solimoes and the warmer, slower Rio Negro make a line between them for several kilometres.' },
    { id: 'dam', q: 'What is the Three Gorges Dam, on the Yangtze, famous for?',
      opts: ['Making a huge amount of electricity', 'Being made of ice', 'Floating'], right: 0,
      why: 'It was the largest hydroelectric power plant in the world when it was finished in 2012.' },
    { id: 'sea', q: 'Near which city does the Yangtze reach the sea?',
      opts: ['Shanghai', 'Cairo', 'Manaus'], right: 0,
      why: 'The Yangtze reaches its mouth near Shanghai, in China.' },
    { id: 'months', q: 'About how long does water take to flow from Lake Itasca to the end of the Mississippi?',
      opts: ['About three months', 'About ten minutes', 'About a hundred years'], right: 0,
      why: 'It takes about three months for water leaving Lake Itasca to reach the Gulf.' },
    { id: 'flyway', q: 'What do six in ten North American birds use the Mississippi River basin for?',
      opts: ['A path when they migrate', 'Nesting under the water', 'Learning to swim'], right: 0,
      why: 'Sixty percent of all North American birds use the Mississippi River basin as a migratory flyway.' }
  ];
  GG.BIGRIVER_FACTS = [
    'The Nile, in Africa, is the world\u2019s longest river.',
    'The Nile has two great branches: the White Nile, from the lakes near the equator, and the Blue Nile, from the highlands of Ethiopia and Eritrea. They meet in Khartoum, in Sudan, each coloured by the mud it carries.',
    'From space at night, the Nile and its delta glow like a long-stemmed flower of lights, with Cairo at its base, as nearly all the people there live along the Nile valley.',
    'Near Manaus, in Brazil, the dark Rio Negro and the muddy Rio Solimoes flow side by side for several kilometres before they mix into the Amazon.',
    'The boto, or pink river dolphin, lives in the Amazon and grows up to 2.8 m long.',
    'The Three Gorges Dam, on the Yangtze in China, was the largest hydroelectric power plant in the world when it was finished in 2012.',
    'The Yangtze stretches more than 3,900 miles (about 6,300 km) across China to its mouth near Shanghai.',
    'The Yangtze finless porpoise is known for its mischievous smile, and is about as clever as a gorilla.',
    'The Mississippi starts at Lake Itasca, where it is only 20 to 30 feet (6 to 9 m) wide. Water takes about three months to get from there to the Gulf.',
    'Rain from all or parts of 31 US states and two Canadian provinces drains into the Mississippi, and sixty percent of all North American birds follow its basin when they migrate.'
  ];

  /* ---------- drawing helpers ---------- */
  var TAU = Math.PI * 2, GOLD = '#ffd84a', BLUE = '#5aa8e8', LAND = '#5a8048', SAND = '#e0c88c', DARK = '#0e1c2a';
  function poly(c, col, P) { c.fillStyle = col; c.beginPath(); c.moveTo(P[0], P[1]); for (var i = 2; i < P.length; i += 2) c.lineTo(P[i], P[i + 1]); c.closePath(); c.fill(); }
  function path(c, col, w, P) { nib(c, col, w); c.beginPath(); c.moveTo(P[0], P[1]); for (var i = 2; i < P.length; i += 2) c.lineTo(P[i], P[i + 1]); c.stroke(); }
  function wiggle(c, col, w, x0, y0, x1, y1, amp, n) {
    nib(c, col, w); c.beginPath(); c.moveTo(x0, y0);
    for (var i = 1; i <= n; i++) { var t = i / n, x = x0 + (x1 - x0) * t, y = y0 + (y1 - y0) * t, s = (i % 2 ? 1 : -1) * amp; c.quadraticCurveTo(x - (y1 - y0) / n * 0 + s, y - s * 0.2, x, y); }
    c.stroke();
  }
  function bird(c, x, y, s, col) { nib(c, col, 2 * s); c.beginPath(); c.moveTo(x - 7 * s, y - 3 * s); c.quadraticCurveTo(x - 3 * s, y - 5 * s, x, y); c.quadraticCurveTo(x + 3 * s, y - 5 * s, x + 7 * s, y - 3 * s); c.stroke(); }
  function cetacean(c, x, y, s, col, beak, fin) {
    c.fillStyle = col;
    c.beginPath(); c.moveTo(x - 30 * s, y); c.quadraticCurveTo(x - 10 * s, y - 13 * s, x + 18 * s, y - 8 * s); c.quadraticCurveTo(x + 28 * s, y - 5 * s, x + 30 * s, y); c.quadraticCurveTo(x + 20 * s, y + 9 * s, x - 6 * s, y + 8 * s); c.quadraticCurveTo(x - 22 * s, y + 6 * s, x - 30 * s, y); c.fill();
    if (beak) { c.beginPath(); c.moveTo(x + 26 * s, y - 3 * s); c.lineTo(x + 44 * s, y + 1 * s); c.lineTo(x + 26 * s, y + 4 * s); c.closePath(); c.fill(); }
    if (fin) { c.beginPath(); c.moveTo(x - 4 * s, y - 9 * s); c.lineTo(x - 10 * s, y - 15 * s); c.lineTo(x - 14 * s, y - 8 * s); c.closePath(); c.fill(); }
    c.beginPath(); c.moveTo(x - 28 * s, y); c.lineTo(x - 40 * s, y - 8 * s); c.lineTo(x - 38 * s, y + 8 * s); c.closePath(); c.fill();
    c.beginPath(); c.moveTo(x + 4 * s, y + 6 * s); c.lineTo(x - 2 * s, y + 14 * s); c.lineTo(x + 10 * s, y + 7 * s); c.closePath(); c.fill();
    c.fillStyle = '#101418'; circ(c, x + 20 * s, y - 3 * s, 1.6 * s);
  }

  /* ---------- the pictures on the left, painted once ---------- */
  var LOOK = { meet: '#d8c49a', flower: '#0a1020', longest: '#2a5a8a', teacoffee: '#2e5a30', niagara: '#a8cce8', dolphin: '#3a6a5a',
    dam: '#9cc4e4', shanghai: '#a8cce8', porpoise: '#5a7a6a', narrow: '#3e6e3a', states: '#e8e0c8', birds: '#c4dcf0' };
  function paintThing(c, id) {
    c.lineCap = 'round'; c.lineJoin = 'round';
    c.save(); c.beginPath(); c.rect(18, 54, 184, 248); c.clip();
    c.fillStyle = LOOK[id]; c.fillRect(18, 54, 184, 248);
    var i, x, y;
    if (id === 'meet') {
      /* green fields along the banks, in the desert */
      nib(c, 'rgba(90,140,70,0.85)', 16); c.beginPath(); c.moveTo(90, 54); c.quadraticCurveTo(98, 120, 96, 176); c.stroke(); c.beginPath(); c.moveTo(126, 54); c.quadraticCurveTo(130, 120, 128, 172); c.stroke();
      c.beginPath(); c.moveTo(18, 270); c.quadraticCurveTo(64, 220, 96, 170); c.stroke(); c.beginPath(); c.moveTo(202, 262); c.quadraticCurveTo(156, 216, 124, 170); c.stroke();
      /* from above: a pale grey river and a dark river meet, and flow on as one */
      c.fillStyle = '#9a9a92'; c.beginPath(); c.moveTo(18, 280); c.quadraticCurveTo(70, 220, 100, 170); c.lineTo(126, 176); c.quadraticCurveTo(96, 230, 40, 302); c.lineTo(18, 302); c.closePath(); c.fill();
      c.fillStyle = '#2a2a30'; c.beginPath(); c.moveTo(202, 270); c.quadraticCurveTo(150, 220, 118, 172); c.lineTo(100, 182); c.quadraticCurveTo(140, 236, 202, 300); c.closePath(); c.fill();
      c.fillStyle = '#6a6a66'; c.beginPath(); c.moveTo(98, 176); c.quadraticCurveTo(100, 120, 90, 54); c.lineTo(122, 54); c.quadraticCurveTo(126, 120, 124, 176); c.closePath(); c.fill();
      c.fillStyle = '#9a9a92'; c.beginPath(); c.moveTo(98, 176); c.quadraticCurveTo(100, 120, 90, 54); c.lineTo(104, 54); c.quadraticCurveTo(110, 120, 110, 176); c.closePath(); c.fill();
      nib(c, 'rgba(255,255,255,0.45)', 1.5);
      for (i = 0; i < 5; i++) { y = 70 + i * 22; c.beginPath(); c.moveTo(100, y); c.quadraticCurveTo(106, y - 4, 112, y); c.stroke(); }
      for (i = 0; i < 4; i++) { c.beginPath(); c.moveTo(44 + i * 16, 270 - i * 24); c.quadraticCurveTo(50 + i * 16, 264 - i * 24, 56 + i * 16, 268 - i * 24); c.stroke(); c.beginPath(); c.moveTo(176 - i * 16, 272 - i * 24); c.quadraticCurveTo(170 - i * 16, 266 - i * 24, 164 - i * 16, 270 - i * 24); c.stroke(); }

    } else if (id === 'flower') {
      /* from space at night: a long stem of lights opening into a fan, a dark sea at the top */
      c.fillStyle = '#060a14'; c.fillRect(18, 54, 184, 70);
      c.fillStyle = 'rgba(255,214,120,0.25)'; c.beginPath(); c.moveTo(110, 170); c.quadraticCurveTo(40, 130, 54, 124); c.lineTo(166, 124); c.quadraticCurveTo(180, 130, 110, 170); c.closePath(); c.fill();
      c.fillStyle = '#ffd27a'; for (i = 0; i < 40; i++) { var a = -Math.PI / 2 + (i % 10 - 4.5) * 0.22, r = 8 + Math.floor(i / 10) * 10; circ(c, 110 + Math.cos(a) * r * 1.4, 170 + Math.sin(a) * r, 2); }
      c.fillStyle = '#fff0b0'; circ(c, 110, 172, 6);
      for (i = 0; i < 22; i++) { c.fillStyle = i % 3 ? '#ffd27a' : '#ffb050'; circ(c, 110 + Math.sin(i * 0.7) * 5, 180 + i * 5.6, 2.2); }
      c.fillStyle = 'rgba(255,255,255,0.7)'; circ(c, 40, 80, 1.2); circ(c, 170, 70, 1.2); circ(c, 150, 100, 1);
    } else if (id === 'longest') {
      /* a map of Africa with the river traced from the lakes to the sea */
      c.fillStyle = '#c8b478';
      c.beginPath(); c.moveTo(40, 96); c.lineTo(84, 80); c.lineTo(150, 84); c.lineTo(160, 112); c.lineTo(188, 150); c.lineTo(170, 176); c.lineTo(160, 230); c.lineTo(130, 290); c.lineTo(108, 292); c.lineTo(96, 236); c.lineTo(92, 190); c.lineTo(70, 178); c.lineTo(40, 170); c.lineTo(28, 130); c.closePath(); c.fill();
      c.fillStyle = '#6a9a50'; c.beginPath(); c.moveTo(92, 186); c.lineTo(160, 180); c.lineTo(158, 220); c.lineTo(110, 230); c.closePath(); c.fill();
      c.fillStyle = BLUE; ell(c, 140, 214, 7, 6);
      path(c, '#1e60b0', 3.5, [140, 208, 138, 190, 134, 160, 140, 140, 136, 118, 140, 96, 138, 82]);
      c.fillStyle = '#1e60b0'; c.beginPath(); c.moveTo(138, 86); c.lineTo(128, 78); c.lineTo(148, 78); c.closePath(); c.fill();
    } else if (id === 'teacoffee') {
      /* from above: one wide river, dark on one side and muddy on the other, between green forest */
      c.fillStyle = '#3a2418'; c.beginPath(); c.moveTo(18, 120); c.quadraticCurveTo(110, 110, 202, 130); c.lineTo(202, 180); c.quadraticCurveTo(110, 168, 18, 176); c.closePath(); c.fill();
      c.fillStyle = '#b88a52'; c.beginPath(); c.moveTo(18, 176); c.quadraticCurveTo(110, 168, 202, 180); c.lineTo(202, 236); c.quadraticCurveTo(110, 226, 18, 232); c.closePath(); c.fill();
      nib(c, 'rgba(255,255,255,0.35)', 1.5); for (i = 0; i < 6; i++) { x = 30 + i * 30; c.beginPath(); c.moveTo(x, 174 + (i % 2) * 3); c.quadraticCurveTo(x + 8, 170, x + 16, 176); c.stroke(); }
      c.fillStyle = '#4a8a40'; for (i = 0; i < 9; i++) { circ(c, 24 + i * 22, 100 + (i % 2) * 6, 13); circ(c, 28 + i * 22, 256 + (i % 2) * 6, 13); }
    } else if (id === 'niagara') {
      /* three little waterfalls at the top, and a huge river below that carries a dozen times more */
      for (i = 0; i < 3; i++) {
        x = 44 + i * 64;
        c.fillStyle = '#6a7a6a'; c.fillRect(x - 18, 70, 36, 14);
        c.fillStyle = '#e8f4ff'; c.fillRect(x - 12, 84, 24, 30);
        c.fillStyle = '#ffffff'; ell(c, x, 116, 16, 5);
      }
      c.fillStyle = '#2f6a9a'; c.beginPath(); c.moveTo(18, 160); c.quadraticCurveTo(110, 146, 202, 162); c.lineTo(202, 302); c.lineTo(18, 302); c.closePath(); c.fill();
      nib(c, 'rgba(255,255,255,0.55)', 2); for (i = 0; i < 12; i++) { x = 30 + (i % 4) * 44; y = 190 + Math.floor(i / 4) * 34; c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + 8, y - 5, x + 16, y); c.quadraticCurveTo(x + 24, y + 5, x + 32, y); c.stroke(); }
      c.fillStyle = '#4a8a40'; for (i = 0; i < 5; i++) circ(c, 26 + i * 42, 150 + (i % 2) * 4, 10);
    } else if (id === 'dolphin') {
      /* under the brown river water, a pink dolphin, with tree roots and trunks of a flooded forest */
      c.fillStyle = '#6a8a5a'; c.fillRect(18, 54, 184, 70);
      c.fillStyle = '#7a5a3a'; for (i = 0; i < 4; i++) c.fillRect(30 + i * 48, 54, 8, 248);
      c.fillStyle = 'rgba(150,110,60,0.75)'; c.fillRect(18, 124, 184, 178);
      nib(c, 'rgba(255,255,255,0.5)', 2); sline(c, 18, 124, 202, 124);
      cetacean(c, 104, 208, 1.5, '#f0a0b0', true, false);
      nib(c, '#d07890', 1.5); c.beginPath(); c.moveTo(116, 200); c.quadraticCurveTo(122, 196, 128, 200); c.stroke();
    } else if (id === 'dam') {
      /* a great dam across a gorge between steep mountains, the reservoir behind it */
      poly(c, '#6a7a64', [18, 120, 60, 90, 80, 302, 18, 302]);
      poly(c, '#5a6a54', [202, 110, 160, 86, 140, 302, 202, 302]);
      c.fillStyle = '#3a78b0'; c.fillRect(60, 150, 100, 40);
      c.fillStyle = '#c8c8c0'; c.fillRect(56, 188, 108, 30);
      c.fillStyle = '#9a9a92'; for (i = 0; i < 8; i++) c.fillRect(62 + i * 13, 196, 7, 18);
      c.fillStyle = '#e8f4ff'; for (i = 0; i < 3; i++) c.fillRect(84 + i * 22, 218, 10, 28);
      c.fillStyle = '#4a88c0'; c.fillRect(70, 246, 80, 56);
      c.fillStyle = 'rgba(255,255,255,0.8)'; ell(c, 110, 248, 34, 5);
    } else if (id === 'shanghai') {
      /* the river widening into the sea, with a city of tall towers on its shore */
      c.fillStyle = '#5a8a50'; c.fillRect(18, 220, 184, 82);
      c.fillStyle = '#2f6a9a'; c.beginPath(); c.moveTo(18, 236); c.lineTo(90, 236); c.quadraticCurveTo(150, 240, 202, 210); c.lineTo(202, 302); c.lineTo(150, 302); c.quadraticCurveTo(120, 260, 18, 262); c.closePath(); c.fill();
      c.fillStyle = '#1e5a8a'; c.fillRect(18, 170, 184, 40);
      var TW = [[40, 60], [58, 90], [76, 70], [96, 120], [116, 80], [134, 100], [152, 64], [170, 84]];
      for (i = 0; i < TW.length; i++) { x = TW[i][0]; c.fillStyle = i % 2 ? '#6a7890' : '#8a98b0'; c.fillRect(x, 220 - TW[i][1], 14, TW[i][1]); c.fillStyle = '#ffe680'; for (y = 230 - TW[i][1]; y < 214; y += 10) c.fillRect(x + 4, y, 6, 3); }
      c.fillStyle = '#c8c0a8'; c.fillRect(18, 214, 184, 8);
    } else if (id === 'porpoise') {
      /* a grey porpoise with no fin on its back and a smile, in green river water */
      c.fillStyle = 'rgba(255,255,255,0.15)'; for (i = 0; i < 5; i++) c.fillRect(18 + i * 40, 54, 14, 248);
      cetacean(c, 104, 184, 1.7, '#9aa4a8', false, false);
      nib(c, '#5a6468', 2); c.beginPath(); c.moveTo(144, 186); c.quadraticCurveTo(150, 192, 156, 186); c.stroke();
      c.fillStyle = 'rgba(255,255,255,0.6)'; circ(c, 160, 140, 4); circ(c, 168, 120, 3); circ(c, 162, 100, 2);
    } else if (id === 'narrow') {
      /* a lake in the forest, and the river leaving it as a little stream, crossed by stepping stones */
      c.fillStyle = '#3a78b0'; ell(c, 110, 110, 86, 44);
      c.fillStyle = '#3a78b0'; c.beginPath(); c.moveTo(100, 140); c.quadraticCurveTo(90, 220, 112, 302); c.lineTo(128, 302); c.quadraticCurveTo(106, 220, 120, 140); c.closePath(); c.fill();
      c.fillStyle = '#9a9488'; for (i = 0; i < 4; i++) ell(c, 98 + i * 9, 214, 5, 4);
      for (i = 0; i < 10; i++) { c.fillStyle = '#2a5a2e'; var tx = i < 5 ? 34 + i * 12 : 150 + (i - 5) * 12, ty = 200 + (i % 3) * 30; c.beginPath(); c.moveTo(tx - 8, ty); c.lineTo(tx, ty - 22); c.lineTo(tx + 8, ty); c.closePath(); c.fill(); }
    } else if (id === 'states') {
      /* a wide basin of land, and streams of every length curving in from both sides to one great river */
      c.fillStyle = '#d8cca8'; c.beginPath(); c.moveTo(20, 66); c.lineTo(200, 74); c.lineTo(194, 200); c.quadraticCurveTo(150, 250, 118, 302); c.lineTo(100, 302); c.quadraticCurveTo(70, 240, 26, 210); c.closePath(); c.fill();
      var T = [
        [26, 84, 60, 120, 104, 168, 2.6], [40, 70, 50, 96, 74, 118], [24, 130, 60, 150, 104, 170], [70, 76, 84, 110, 106, 132],
        [196, 150, 160, 176, 112, 214, 2.6], [192, 92, 160, 108, 118, 120], [186, 196, 150, 224, 114, 242], [150, 78, 132, 96, 116, 96],
        [40, 196, 72, 214, 106, 236], [176, 120, 168, 150, 186, 168]
      ];
      for (i = 0; i < T.length; i++) { var Q = T[i]; nib(c, '#4a8ac8', Q[6] || 1.8); c.beginPath(); c.moveTo(Q[0], Q[1]); c.quadraticCurveTo(Q[2], Q[3], Q[4], Q[5]); c.stroke(); }
      nib(c, '#1e60b0', 5); c.beginPath(); c.moveTo(110, 66); c.quadraticCurveTo(100, 120, 112, 170); c.quadraticCurveTo(122, 230, 108, 302); c.stroke();
    } else if (id === 'birds') {
      /* a river winding south, seen from above, and a V of birds flying along it */
      c.fillStyle = '#7aa860'; c.fillRect(18, 54, 184, 248);
      nib(c, '#2f6a9a', 14); c.beginPath(); c.moveTo(120, 54); c.quadraticCurveTo(70, 110, 120, 160); c.quadraticCurveTo(170, 210, 100, 302); c.stroke();
      for (i = 0; i < 7; i++) { var bx = 110 + (i - 3) * 14, by = 160 + Math.abs(i - 3) * 14 - 40; bird(c, bx, by, 1.3, '#202830'); }
      for (i = 0; i < 4; i++) bird(c, 60 + i * 10, 250 + Math.abs(i - 1.5) * 8, 1, '#202830');
    }
    c.restore();
  }

  /* ---------- the board on the right: a map of the world with the four rivers ---------- */
  var BG = '#0e1c2a';
  var IX = { nile: 238, amazon: 284, yangtze: 330, miss: 376 }, IY = 86;
  /* longitude and latitude to the board: 128 degrees west to 128 east, 52 north to 36 south */
  function px(lo) { return 218 + (lo + 128) * 0.703; }
  function py(la) { return 158 + (52 - la) * 1.0; }
  function geo(L) { var o = []; for (var i = 0; i < L.length; i += 2) { o.push(px(L[i]), py(L[i + 1])); } return o; }
  var CONT = [
    geo([-128, 52, -124, 40, -117, 32, -110, 23, -105, 20, -97, 16, -92, 15, -87, 13, -83, 9, -78, 8, -80, 10, -83, 15, -87, 21, -90, 21, -97, 26, -97, 28, -90, 29, -84, 30, -81, 25, -80, 32, -76, 35, -74, 40, -70, 42, -66, 45, -60, 47, -56, 52]),
    geo([-78, 8, -72, 12, -62, 10, -50, 0, -35, -7, -39, -15, -48, -26, -54, -34, -57, -36, -72, -36, -73, -30, -71, -18, -77, -12, -81, -5, -80, 1]),
    geo([-10, 52, -9, 43, -9, 37, -5, 36, 3, 43, 8, 44, 12, 42, 16, 38, 18, 40, 13, 45, 20, 40, 24, 37, 28, 41, 40, 41, 40, 52]),
    geo([-17, 21, -17, 14, -10, 5, -5, 5, 8, 4, 10, -2, 12, -17, 18, -34, 26, -34, 33, -25, 40, -15, 40, -3, 51, 11, 43, 12, 37, 18, 33, 28, 32, 31, 20, 32, 10, 37, -6, 36, -10, 30]),
    geo([28, 41, 35, 36, 35, 28, 43, 13, 52, 15, 58, 22, 56, 26, 50, 30, 60, 25, 67, 24, 73, 20, 77, 8, 80, 15, 88, 22, 92, 22, 98, 16, 100, 13, 104, 10, 106, 10, 109, 15, 108, 21, 117, 23, 122, 30, 121, 37, 125, 40, 128, 40, 128, 52, 40, 52, 40, 41]),
    geo([113, -22, 115, -34, 128, -32, 128, -15, 122, -17]),
    geo([44, -13, 50, -15, 47, -25, 44, -22])
  ];
  var RIV = {
    nile: geo([33, 0, 32, 4, 31, 10, 32.5, 15.6, 33, 19, 31, 22, 32, 25, 31, 30, 31, 31.5]),
    amazon: geo([-74, -4, -70, -3.5, -65, -3, -60, -3, -55, -2, -50, -1]),
    yangtze: geo([91, 33, 98, 32, 101, 27, 104, 29, 106, 30, 111, 30.5, 114, 30.5, 118, 31, 121.5, 31.5]),
    miss: geo([-95, 47.2, -93, 44.9, -91, 43, -90, 38.6, -89, 37, -90, 35, -91, 32, -91, 30.5, -89.5, 29])
  };
  function mid(P) { var n = P.length / 2, i = Math.floor(n / 2) * 2; return [P[i], P[i + 1]]; }
  function board(c, C, e, t) {
    GG.dr.signs(c, SET, 'screen-bigrivers', BG, 0.6, function (e2) {
      KINDS.forEach(function (K) { sign(e2, K.id, IX[K.id], IY); });
      e2.globalAlpha = 1;
      rect(e2, '#1a3a5a', 218, 136, 180, 136);
      CONT.forEach(function (P) { poly(e2, '#4a6a44', P); });
      KINDS.forEach(function (K) { path(e2, BLUE, 2, RIV[K.id]); });
      nib(e2, 'rgba(255,255,255,0.18)', 1); e2.setLineDash([2, 4]); sline(e2, 218, py(0), 398, py(0)); e2.setLineDash([]);
    });
    if (e <= 0) return;
    var k = C.k, g = ease(clamp((e - 0.05) / 0.4, 0, 1)), d = clamp((e - 0.5) / 0.3, 0, 1), m = mid(RIV[k]);
    c.globalAlpha = clamp(e * 3, 0, 1); nib(c, GOLD, 3); c.beginPath(); c.arc(IX[k], IY, 17, 0, TAU); c.stroke();
    c.globalAlpha = g;
    c.fillStyle = 'rgba(255,216,74,0.2)'; circ(c, m[0], m[1], 16 + 2 * Math.sin(t * 3));
    path(c, GOLD, 4, RIV[k]);
    var P = RIV[k], n = P.length;
    c.fillStyle = '#fff6c0'; circ(c, P[n - 2], P[n - 1], 3);
    c.globalAlpha = d;
    c.font = '800 15px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
    c.fillStyle = GOLD; c.fillText(SAY[k], 308, 288);
    c.fillStyle = '#f4efe6'; c.fillText(kindOf(k).name, 308, 122);
    c.globalAlpha = 1;
  }
  var SAY = { nile: 'in Africa', amazon: 'in South America', yangtze: 'in China', miss: 'in the USA' };

  /* the key at the side: a little picture of each river */
  function sign(c, k, x, y, gold) {
    var bg = { nile: '#c8b478', amazon: '#3e7a38', yangtze: '#7a7a72', miss: '#8ab070' }[k];
    c.fillStyle = bg; circ(c, x, y, 15);
    c.save(); c.beginPath(); c.arc(x, y, 14, 0, TAU); c.clip();
    var w = gold ? GOLD : '#2a6ab8';
    if (k === 'nile') { path(c, w, 3, [x, y + 14, x + 2, y + 4, x - 1, y - 4]); c.fillStyle = w; c.beginPath(); c.moveTo(x - 1, y - 4); c.lineTo(x - 8, y - 12); c.lineTo(x + 6, y - 12); c.closePath(); c.fill(); }
    else if (k === 'amazon') { nib(c, w, 5); c.beginPath(); c.moveTo(x - 15, y + 2); c.quadraticCurveTo(x - 4, y - 6, x + 4, y + 2); c.quadraticCurveTo(x + 10, y + 6, x + 15, y); c.stroke(); c.fillStyle = '#2a5a28'; circ(c, x - 6, y - 9, 4); circ(c, x + 6, y + 10, 4); }
    else if (k === 'yangtze') { c.fillStyle = '#5a5a54'; c.beginPath(); c.moveTo(x - 15, y + 4); c.lineTo(x - 7, y - 10); c.lineTo(x - 1, y + 4); c.closePath(); c.fill(); c.beginPath(); c.moveTo(x + 1, y + 4); c.lineTo(x + 8, y - 8); c.lineTo(x + 15, y + 4); c.closePath(); c.fill(); nib(c, w, 4); sline(c, x - 15, y + 8, x + 15, y + 8); c.fillStyle = '#e8e8e0'; c.fillRect(x - 2, y - 2, 4, 12); }
    else { nib(c, w, 3); c.beginPath(); c.moveTo(x, y - 14); c.quadraticCurveTo(x - 5, y - 4, x, y + 4); c.stroke(); sline(c, x, y + 4, x - 6, y + 12); sline(c, x, y + 4, x, y + 13); sline(c, x, y + 4, x + 6, y + 12); }
    c.restore();
  }
  function icon(c, id, x, y) {
    rect(c, BG, x - 16, y - 16, 32, 32);
    sign(c, id, x, y);
  }
  var effect = GG.dr.keyFx('Which one?', KINDS, icon, [430, 156, 456, 528, 110, [140, 48, 44, 15, 'name', 1]]);

  /* ------------------------------------------------------------------ */
  var SET = GG.BigRivers = GG.dr.kit('bigrivers', CARDS, KINDS, QS, RUN, HOLD, PER_DAY), order = SET.order, cardOf = SET.cardOf, kindOf = SET.kindOf;
  GG.pickTable(SET, {
    key: 'bigrivers', pre: 'wr', per: PER_DAY, order: order, qs: QS, facts: GG.BIGRIVER_FACTS, next: 'nextCard',
    intro: 'The Nile, the Amazon, the Yangtze and the Mississippi are four of the world\u2019s great rivers, on four different continents.',
    q: 'Which river is the card about?',
    run: 'Watch the map\u2026', more: 'And a question about the great rivers:',
    at: 'the great rivers board'
  });
  GG.tableBase(SET, { label: ['GREAT RIVERS', 'great rivers board'], prompt: ['Tap to look at the great rivers', 'Tap to look at today\u2019s river cards'], spot: [235, 1180, -300, 13, true, 2], key: 'bigrivers', pre: 'wr', hint: 'Near here there is a great rivers board. Is each card about the Nile, the Amazon, the Yangtze or the Mississippi?', wait: WAIT, qs: QS, cw: CW, ch: CH,
    /* a little dark board on a stand, with a blue river on a map. Painted once */
    sprite: [50, 54, function (c) {
      GG.dr.stand(c);
      c.fillStyle = '#1a3a5a'; c.fillRect(-18, -46, 36, 30);
      c.fillStyle = '#4a6a44'; c.fillRect(-14, -42, 18, 22);
      nib(c, BLUE, 2.5); c.beginPath(); c.moveTo(-8, -20); c.quadraticCurveTo(-2, -30, -6, -42); c.stroke();
    }], draw: ['wr-stage', GG.dr.scene(SET, 'screen-bigrivers', BG, '#f4efe6', '#f8f4ec', '#f4efe6', paintThing, board, label, SAY), effect, cardOf, order, kindOf, RUN, HOLD, 508, true] });
})(window.GG = window.GG || {});
