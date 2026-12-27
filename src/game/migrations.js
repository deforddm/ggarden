/* Guin's Garden - v1.320: Arctic tern, monarch, grey whale or caribou?

   A migration board: on the left of the card, a picture about one of four
   great travellers, like a seabird that flies from near the North Pole to
   the seas off Antarctica, butterflies that spend the winter in fir forests
   in Mexico or a calf that walks 10 miles a day when it is two days old;
   on the right, four windows, one for each traveller on its way, where the
   card's one lights up in gold. Each day three cards come up, one at a
   time, out of twelve, and she says which the card is about: an Arctic
   tern, a monarch butterfly, a grey whale or a caribou. The winter plans
   board sorts animals that fly south, sleep or stay, and the whale board
   says humpbacks swim 5,000 miles, but no table tells four great
   travellers apart.
   Every fact was checked (December 2026):
   - Smithsonian Ocean, "Arctic tern": it has the longest migration of all
     birds, from breeding grounds near the North Pole to wintering grounds
     off Antarctica, a journey of about 40,000 km (25,000 miles), often
     made in less than four months.
   - USDA Forest Service, "Monarch butterfly migration": some fly as far as
     3,000 miles to reach their winter home; eastern monarchs winter in fir
     forests high in the mountains of Mexico (2,400 to 3,600 metres up),
     western monarchs along the coast of California; it takes 3 to 4
     generations to get back to the northern United States and Canada.
   - US Fish and Wildlife Service, "The monarch super generation and their
     phenomenal migration": the generation that flies south lives up to
     eight months, eight times longer than its parents and grandparents.
   - NOAA Fisheries, "Gray whale": one of the longest annual migrations of
     any mammal, about 10,000 miles round trip, in some cases more than
     14,000; calves are born from early January to mid-February, in the
     lagoons and bays of Mexico or on the way; they grow to about 49 feet
     long and about 90,000 pounds.
   - National Park Service, "Caribou: did you know?": Western Arctic Herd
     caribou walk an average of 2,000 miles a year, and one female was
     tracked moving 2,700 miles; two days after birth a calf can travel
     over 10 miles a day; caribou are amazing swimmers, thanks to buoyant,
     hollow hair and wide hooves, and adults can swim as fast as six miles
     an hour.
   The game spells it grey whale, the British way (NOAA writes gray).
   Sparkles: 1 for each day's three, 1 more when all three were right, and
   1 for each of eight questions answered (one a day, after the three).
   Saved: Save.data.migrations = { days, right (days with all three
   right), best, day, got (that day's answers: card id -> kind id),
   gotDay, q, qDay, qId, hinted }. */
(function (GG) {
  'use strict';
  var label = GG.dr.pillFn('rgba(14,26,40,0.84)');
  var rect = GG.dr.rect, nib = GG.dr.nib, sline = GG.dr.sline;
  var clamp = GG.dr.clamp, ease = GG.dr.ease, circ = GG.dr.circ, ell = GG.dr.ell;
  var WAIT = 7455;
  var CW = 600, CH = 400;
  var PER_DAY = 3;
  var KINDS = [
    { id: 'tern', name: 'Arctic tern', short: 'Arctic tern', secret: 'A small seabird' },
    { id: 'monarch', name: 'Monarch', short: 'Monarch', secret: 'An orange butterfly' },
    { id: 'whale', name: 'Grey whale', short: 'Grey whale', secret: 'A huge sea mammal' },
    { id: 'caribou', name: 'Caribou', short: 'Caribou', secret: 'A deer of the north' }
  ];
  var CARDS = [
    { id: 'longest', k: 'tern', name: 'Champion of birds', ask: 'It has the longest migration of all the birds in the world.',
      says: 'Arctic tern! The Arctic tern has the longest migration of all birds.' },
    { id: 'poles', k: 'tern', name: 'Near both poles', ask: 'It nests near the North Pole, then spends the northern winter in the seas off Antarctica.',
      says: 'Arctic tern! It flies from near the North Pole to the seas off Antarctica.' },
    { id: 'months', k: 'tern', name: 'Under four months', ask: 'Its journey of about 25,000 miles is often made in less than four months.',
      says: 'Arctic tern! Its 25,000-mile journey often takes less than four months.' },
    { id: 'far', k: 'monarch', name: '3,000 miles away', ask: 'Some fly as far as 3,000 miles to reach their winter home.',
      says: 'Monarch! Some monarchs fly as far as 3,000 miles to their winter home.' },
    { id: 'firs', k: 'monarch', name: 'Fir trees in Mexico', ask: 'In the east, they spend the winter in fir forests high in the mountains of Mexico.',
      says: 'Monarch! Eastern monarchs spend the winter in fir forests in Mexico.' },
    { id: 'eight', k: 'monarch', name: 'Eight times longer', ask: 'The ones that make the trip south live up to eight months, eight times longer than their parents.',
      says: 'Monarch! The monarchs that fly south live up to eight months.' },
    { id: 'round', k: 'whale', name: '10,000 miles', ask: 'It swims about 10,000 miles there and back each year, one of the longest trips of any mammal.',
      says: 'Grey whale! Grey whales swim about 10,000 miles there and back each year.' },
    { id: 'born', k: 'whale', name: 'Born near Mexico', ask: 'Its calves are born from early January to mid-February, in lagoons and bays off Mexico.',
      says: 'Grey whale! Grey whale calves are born in lagoons and bays off Mexico.' },
    { id: 'big', k: 'whale', name: 'About 49 feet long', ask: 'It can grow to about 49 feet long and weigh about 90,000 pounds, and still swim all that way.',
      says: 'Grey whale! A grey whale can grow to about 49 feet long.' },
    { id: 'walk', k: 'caribou', name: '2,000 miles a year', ask: 'In one herd in Alaska, they walk an average of 2,000 miles a year.',
      says: 'Caribou! Caribou in Alaska\u2019s Western Arctic Herd walk about 2,000 miles a year.' },
    { id: 'calf', k: 'caribou', name: 'Two days old', ask: 'Just two days after it is born, a calf can travel over 10 miles a day.',
      says: 'Caribou! A caribou calf two days old can travel over 10 miles a day.' },
    { id: 'swim', k: 'caribou', name: 'Hollow hair', ask: 'It is an amazing swimmer, thanks to hollow hair that helps it float, and wide hooves.',
      says: 'Caribou! Caribou are amazing swimmers, with hollow hair and wide hooves.' }
  ];
  var RUN = 3.6, HOLD = 2.4;
  var QS = [
    { id: 'tern', q: 'Which bird has the longest migration of all?',
      opts: ['The Arctic tern', 'The emperor penguin', 'The robin'], right: 0,
      why: 'The Arctic tern flies about 25,000 miles, the longest migration of any bird.' },
    { id: 'poles', q: 'Where does the Arctic tern spend the northern winter?',
      opts: ['Off Antarctica', 'In a cave', 'In the Sahara'], right: 0,
      why: 'It flies from near the North Pole to the seas off Antarctica.' },
    { id: 'monarch', q: 'How far do some monarch butterflies fly to their winter home?',
      opts: ['3,000 miles', '30 miles', '300,000 miles'], right: 0,
      why: 'Some monarchs fly as far as 3,000 miles to reach their winter home.' },
    { id: 'eight', q: 'How long can the monarchs that fly south live?',
      opts: ['Up to eight months', 'One day', 'Ten years'], right: 0,
      why: 'They live up to eight months, eight times longer than their parents and grandparents.' },
    { id: 'whale', q: 'About how far does a grey whale swim there and back each year?',
      opts: ['10,000 miles', '100 miles', '1 million miles'], right: 0,
      why: 'About 10,000 miles, one of the longest migrations of any mammal.' },
    { id: 'calves', q: 'Where are grey whale calves born?',
      opts: ['Off Mexico', 'Under Arctic ice', 'In a river'], right: 0,
      why: 'They are born in lagoons and bays off Mexico, or on the way there.' },
    { id: 'caribou', q: 'How far do caribou in Alaska\u2019s Western Arctic Herd walk in a year, on average?',
      opts: ['2,000 miles', '20 miles', '200,000 miles'], right: 0,
      why: 'They walk an average of 2,000 miles a year.' },
    { id: 'swim', q: 'What helps caribou swim so well?',
      opts: ['Hollow hair and wide hooves', 'Webbed feet', 'Flippers'], right: 0,
      why: 'Caribou are amazing swimmers, thanks to their buoyant, hollow hair and their wide hooves.' }
  ];
  GG.MIGRATIONS_FACTS = [
    'The Arctic tern has the longest migration of all birds, from near the North Pole to the seas off Antarctica.',
    'An Arctic tern\u2019s journey of about 25,000 miles is often made in less than four months.',
    'Some monarch butterflies fly as far as 3,000 miles to reach their winter home.',
    'Eastern monarchs spend the winter in fir forests high in the mountains of Mexico, and western monarchs along the coast of California.',
    'The monarchs that fly south live up to eight months, eight times longer than their parents and grandparents, and it takes 3 to 4 generations to get back north.',
    'Grey whales make one of the longest yearly migrations of any mammal: about 10,000 miles there and back, and sometimes more than 14,000.',
    'Grey whale calves are born from early January to mid-February, in lagoons and bays off Mexico or on the way there.',
    'Caribou in Alaska\u2019s Western Arctic Herd walk an average of 2,000 miles a year, and one was tracked moving 2,700 miles.',
    'Just two days after it is born, a caribou calf can travel over 10 miles a day.',
    'Caribou are amazing swimmers, thanks to their hollow hair, which helps them float, and their wide hooves. They can swim as fast as six miles an hour.'
  ];

  /* ---------- drawing helpers ---------- */
  var TAU = Math.PI * 2, GOLD = '#ffd84a';
  var SKY = '#a8d8f0', SEA = '#2a6a9a', DEEP = '#1a4a78', ICE = '#eef6fa', TUNDRA = '#9aa868', ORANGE = '#f08a1a';
  function poly(c, P) { c.beginPath(); c.moveTo(P[0], P[1]); for (var i = 2; i < P.length; i += 2) c.lineTo(P[i], P[i + 1]); c.closePath(); c.fill(); }
  function hash(i, k) { var h = Math.sin(i * 12.9898 + k * 78.233) * 43758.5453; return h - Math.floor(h); }
  /* an Arctic tern flying, facing right: white, black cap, red beak, long forked tail, wings up or down */
  function tern(c, x, y, s, up) {
    c.fillStyle = '#ffffff';
    poly(c, [x - 4 * s, y, x + 2 * s, y, x - 6 * s, y + (up ? -14 : 12) * s, x - 10 * s, y + (up ? -12 : 10) * s]);
    ell(c, x, y, 9 * s, 3 * s);
    poly(c, [x - 8 * s, y, x - 17 * s, y - 4 * s, x - 13 * s, y, x - 17 * s, y + 3 * s]);
    c.fillStyle = '#d8e0e8'; poly(c, [x - 2 * s, y, x + 3 * s, y, x - 2 * s, y + (up ? -12 : 10) * s, x - 6 * s, y + (up ? -10 : 8) * s]);
    c.fillStyle = '#1a1a1a'; ell(c, x + 8 * s, y - 1.5 * s, 3 * s, 2 * s);
    c.fillStyle = '#e0302a'; poly(c, [x + 10 * s, y - 1 * s, x + 15 * s, y, x + 10 * s, y + 0.8 * s]);
  }
  /* a monarch butterfly from above, wings open (or nearly shut when f is small) */
  function monarch(c, x, y, s, f) {
    var o = f == null ? 1 : f;
    c.save(); c.translate(x, y); c.scale(o, 1);
    c.fillStyle = '#1a1208'; ell(c, -7 * s, -5 * s, 8 * s, 7 * s); ell(c, 7 * s, -5 * s, 8 * s, 7 * s); ell(c, -6 * s, 5 * s, 6 * s, 5.5 * s); ell(c, 6 * s, 5 * s, 6 * s, 5.5 * s);
    c.fillStyle = ORANGE; ell(c, -7 * s, -5 * s, 6.2 * s, 5.3 * s); ell(c, 7 * s, -5 * s, 6.2 * s, 5.3 * s); ell(c, -6 * s, 5 * s, 4.5 * s, 4 * s); ell(c, 6 * s, 5 * s, 4.5 * s, 4 * s);
    nib(c, '#1a1208', 0.8 * s); sline(c, -2 * s, -3 * s, -11 * s, -8 * s); sline(c, 2 * s, -3 * s, 11 * s, -8 * s); sline(c, -2 * s, 3 * s, -8 * s, 7 * s); sline(c, 2 * s, 3 * s, 8 * s, 7 * s);
    c.fillStyle = '#ffffff'; for (var i = 0; i < 4; i++) { circ(c, -13 * s + i * 1.6 * s, -8 * s + i * 2 * s, 0.6 * s); circ(c, 13 * s - i * 1.6 * s, -8 * s + i * 2 * s, 0.6 * s); }
    c.restore();
    c.fillStyle = '#1a1208'; ell(c, x, y, 1.4 * s, 8 * s);
  }
  /* a grey whale swimming at the surface, facing right, with pale mottled patches */
  function whale(c, x, y, s, spout) {
    c.fillStyle = '#6a7a88'; ell(c, x, y, 34 * s, 9 * s);
    poly(c, [x - 30 * s, y - 2 * s, x - 46 * s, y - 10 * s, x - 42 * s, y, x - 46 * s, y + 8 * s]);
    c.fillStyle = '#a8b4bc'; for (var i = 0; i < 8; i++) ell(c, x - 22 * s + hash(i, 60) * 44 * s, y - 4 * s + hash(i, 61) * 8 * s, 2.4 * s, 1.4 * s);
    c.fillStyle = '#1a1a1a'; circ(c, x + 22 * s, y + 1 * s, 1.2 * s);
    if (spout) { nib(c, 'rgba(255,255,255,0.85)', 2 * s); sline(c, x + 14 * s, y - 8 * s, x + 10 * s, y - 22 * s); sline(c, x + 14 * s, y - 8 * s, x + 18 * s, y - 22 * s); }
  }
  /* a caribou walking, facing right, with antlers */
  function caribou(c, x, y, s, step) {
    var k = step || 0;
    nib(c, '#5a4030', 2.4 * s);
    sline(c, x - 10 * s, y + 4 * s, x - 12 * s + k * 2 * s, y + 18 * s); sline(c, x - 6 * s, y + 4 * s, x - 4 * s - k * 2 * s, y + 18 * s);
    sline(c, x + 8 * s, y + 4 * s, x + 6 * s - k * 2 * s, y + 18 * s); sline(c, x + 12 * s, y + 4 * s, x + 14 * s + k * 2 * s, y + 18 * s);
    c.fillStyle = '#7a5a40'; ell(c, x, y, 16 * s, 7 * s);
    c.fillStyle = '#e8e0d0'; ell(c, x + 12 * s, y - 2 * s, 5 * s, 6 * s);
    c.fillStyle = '#7a5a40'; poly(c, [x + 12 * s, y - 4 * s, x + 18 * s, y - 14 * s, x + 22 * s, y - 12 * s, x + 16 * s, y]);
    c.fillStyle = '#6a4a30'; ell(c, x + 22 * s, y - 13 * s, 5 * s, 3 * s);
    nib(c, '#c8b48a', 1.6 * s);
    sline(c, x + 20 * s, y - 16 * s, x + 16 * s, y - 28 * s); sline(c, x + 16 * s, y - 28 * s, x + 10 * s, y - 32 * s); sline(c, x + 17 * s, y - 24 * s, x + 22 * s, y - 28 * s);
    sline(c, x + 22 * s, y - 16 * s, x + 24 * s, y - 28 * s); sline(c, x + 24 * s, y - 28 * s, x + 30 * s, y - 30 * s);
    c.fillStyle = '#e8e0d0'; ell(c, x - 15 * s, y - 2 * s, 3 * s, 2 * s);
  }
  /* a fir tree */
  function fir(c, x, y, h, col) {
    c.fillStyle = col || '#2a5a3a';
    poly(c, [x - h * 0.24, y, x, y - h * 0.55, x + h * 0.24, y]);
    poly(c, [x - h * 0.19, y - h * 0.3, x, y - h * 0.8, x + h * 0.19, y - h * 0.3]);
    poly(c, [x - h * 0.13, y - h * 0.58, x, y - h, x + h * 0.13, y - h * 0.58]);
    c.fillStyle = '#5a3a22'; c.fillRect(x - 2, y, 4, 6);
  }
  /* a dotted route line with an arrow at the end */
  function route(c, P, col) {
    nib(c, col, 2.5); if (c.setLineDash) c.setLineDash([4, 5]);
    c.beginPath(); c.moveTo(P[0], P[1]); for (var i = 2; i < P.length; i += 2) c.lineTo(P[i], P[i + 1]); c.stroke();
    if (c.setLineDash) c.setLineDash([]);
    var n = P.length, a = Math.atan2(P[n - 1] - P[n - 3], P[n - 2] - P[n - 4]), x1 = P[n - 2], y1 = P[n - 1];
    c.fillStyle = col; poly(c, [x1 + Math.cos(a) * 7, y1 + Math.sin(a) * 7, x1 + Math.cos(a + 2.4) * 7, y1 + Math.sin(a + 2.4) * 7, x1 + Math.cos(a - 2.4) * 7, y1 + Math.sin(a - 2.4) * 7]);
  }

  /* ---------- the pictures on the left, painted once ---------- */
  var LOOK = { longest: SKY, poles: '#1a3a5a', months: SKY, far: SKY, firs: '#c8dcec', eight: '#f0e4c8', round: '#1a3a5a', born: '#7ac0d8', big: SKY, walk: '#c8dcec', calf: '#d8e4c0', swim: SKY };
  function paintThing(c, id) {
    c.lineCap = 'round'; c.lineJoin = 'round';
    c.save(); c.beginPath(); c.rect(18, 54, 184, 248); c.clip();
    c.fillStyle = LOOK[id]; c.fillRect(18, 54, 184, 248);
    var i, x, y;
    c.font = '800 15px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
    if (id === 'longest') {
      /* a tern flying high over the sea, with a gold medal ribbon */
      c.fillStyle = SEA; c.fillRect(18, 240, 184, 62);
      tern(c, 110, 150, 4, true);
      c.fillStyle = '#3a6ad0'; poly(c, [150, 54, 162, 54, 172, 100, 160, 100]); c.fillStyle = '#d04a4a'; poly(c, [184, 54, 172, 54, 162, 100, 174, 100]);
      c.fillStyle = GOLD; circ(c, 167, 108, 12); c.fillStyle = '#c8a030'; circ(c, 167, 108, 7);
    } else if (id === 'poles') {
      /* a globe seen from the side: the north pole at the top, Antarctica at the bottom, and a tern's route down one side */
      c.fillStyle = '#3a7ab0'; circ(c, 110, 178, 100);
      c.fillStyle = ICE; c.beginPath(); c.ellipse(110, 86, 52, 16, 0, 0, TAU); c.fill();
      c.fillStyle = '#f4f8fa'; c.beginPath(); c.ellipse(110, 270, 60, 18, 0, 0, TAU); c.fill();
      c.fillStyle = '#6aa04a'; poly(c, [60, 110, 90, 104, 96, 150, 76, 196, 62, 160]); poly(c, [130, 106, 170, 114, 160, 170, 136, 150]);
      route(c, [104, 98, 52, 150, 50, 210, 88, 256], '#ffd84a');
      tern(c, 104, 96, 1.4, true);
    } else if (id === 'months') {
      /* a calendar with four months, and a tern flying past */
      for (i = 0; i < 4; i++) { x = 30 + (i % 2) * 86; y = 70 + Math.floor(i / 2) * 82; c.fillStyle = '#f4f0e0'; c.fillRect(x, y, 74, 66); c.fillStyle = '#c84a3a'; c.fillRect(x, y, 74, 12); nib(c, '#3a2a1a', 1); for (var j = 0; j < 3; j++) sline(c, x + 8, y + 26 + j * 12, x + 66, y + 26 + j * 12); }
      tern(c, 110, 256, 3, false);
      c.fillStyle = '#1a3a5a'; c.fillText('25,000 miles', 110, 288);
    } else if (id === 'far') {
      /* a monarch flying high, and a long dotted path behind it over hills */
      c.fillStyle = '#8ac060'; poly(c, [18, 260, 60, 236, 110, 252, 160, 230, 202, 248, 202, 302, 18, 302]);
      route(c, [28, 90, 70, 130, 100, 110, 132, 150], '#c84a1a');
      monarch(c, 150, 170, 2.4, 1);
    } else if (id === 'firs') {
      /* tall fir trees on a mountainside, their branches heavy with orange butterflies */
      c.fillStyle = '#9aa8b8'; poly(c, [18, 140, 80, 76, 140, 130, 202, 90, 202, 302, 18, 302]);
      for (i = 0; i < 4; i++) fir(c, 40 + i * 46, 300, 160 + hash(i, 62) * 30);
      c.fillStyle = ORANGE; for (i = 0; i < 70; i++) { x = 26 + hash(i, 63) * 168; y = 160 + hash(i, 64) * 130; ell(c, x, y, 3, 2); }
      monarch(c, 150, 100, 1.4, 1); monarch(c, 70, 120, 1.2, 0.6);
    } else if (id === 'eight') {
      /* eight little butterflies in a row beside one big one, for eight times longer */
      for (i = 0; i < 8; i++) monarch(c, 36 + (i % 4) * 44, 230 + Math.floor(i / 4) * 40, 0.9, 1);
      monarch(c, 110, 130, 3.4, 1);
      c.fillStyle = '#3a2a1a'; c.fillText('up to 8 months', 110, 196);
    } else if (id === 'round') {
      /* a long coast seen from above, with a whale's route down and back up it */
      c.fillStyle = '#7a9a5a'; poly(c, [140, 54, 202, 54, 202, 302, 150, 302, 130, 240, 150, 180, 128, 120]);
      route(c, [112, 72, 100, 130, 106, 200, 118, 262], '#ffd84a');
      route(c, [64, 262, 50, 200, 56, 130, 70, 72], '#ffffff');
      whale(c, 86, 166, 0.7, false);
      c.fillStyle = '#ffffff'; c.fillText('10,000 miles', 80, 288);
    } else if (id === 'born') {
      /* a calm lagoon: a mother whale and her small calf beside her */
      c.fillStyle = '#e0c890'; c.fillRect(18, 54, 184, 40);
      c.fillStyle = '#5aa0c0'; c.fillRect(18, 94, 184, 208);
      whale(c, 110, 180, 1.6, true);
      whale(c, 100, 230, 0.7, false);
    } else if (id === 'big') {
      /* the whale over a measuring line from its nose to its tail */
      c.fillStyle = SEA; c.fillRect(18, 150, 184, 152);
      whale(c, 120, 196, 1.9, true);
      nib(c, '#fff8e0', 3); sline(c, 32, 250, 186, 250); sline(c, 32, 242, 32, 258); sline(c, 186, 242, 186, 258);
      c.fillStyle = '#ffffff'; c.fillText('about 49 feet', 110, 276);
    } else if (id === 'walk') {
      /* a long line of caribou walking across snowy tundra under mountains */
      c.fillStyle = '#e8eef2'; c.fillRect(18, 200, 184, 102);
      c.fillStyle = '#8a98a8'; poly(c, [18, 200, 60, 140, 100, 190, 150, 120, 202, 196]);
      c.fillStyle = '#ffffff'; poly(c, [60, 140, 50, 154, 70, 154]); poly(c, [150, 120, 138, 136, 162, 136]);
      for (i = 0; i < 5; i++) caribou(c, 34 + i * 38, 236 + (i % 2) * 12, 0.8, i % 2 ? 1 : -1);
      c.fillStyle = '#3a4a5a'; c.fillText('2,000 miles a year', 110, 288);
    } else if (id === 'calf') {
      /* a mother caribou and a little calf trotting along beside her */
      c.fillStyle = TUNDRA; c.fillRect(18, 230, 184, 72);
      caribou(c, 90, 210, 2, 1);
      caribou(c, 150, 248, 1, -1);
    } else if (id === 'swim') {
      /* caribou swimming across a river, just their heads and antlers above the water */
      c.fillStyle = TUNDRA; c.fillRect(18, 54, 184, 50); c.fillRect(18, 262, 184, 40);
      c.fillStyle = '#4a8ab0'; c.fillRect(18, 104, 184, 158);
      for (i = 0; i < 3; i++) {
        x = 46 + i * 56; y = 156 + i * 38;
        c.fillStyle = '#7a5a40'; ell(c, x, y, 21, 7);
        c.fillStyle = '#6a4a30'; ell(c, x + 21, y - 9, 9, 6);
        nib(c, '#c8b48a', 3); sline(c, x + 15, y - 14, x + 6, y - 36); sline(c, x + 21, y - 14, x + 27, y - 36); sline(c, x + 6, y - 36, x - 3, y - 39); sline(c, x + 27, y - 36, x + 36, y - 40); sline(c, x + 9, y - 28, x + 2, y - 30);
        nib(c, 'rgba(255,255,255,0.7)', 2); c.beginPath(); c.ellipse(x - 6, y + 3, 30, 6, 0, 0, Math.PI); c.stroke();
      }
    }
    c.restore();
  }

  /* ---------- the board on the right: four windows, each traveller on its way ---------- */
  var BG = '#0e1a28';
  var IX = { tern: 238, monarch: 284, whale: 330, caribou: 376 }, IY = 86;
  var WX = { tern: 222, monarch: 310, whale: 222, caribou: 310 }, WY = { tern: 140, monarch: 140, whale: 206, caribou: 206 }, WW = 84, WH = 62;
  function windowArt(c, k, x, y, t) {
    var f = t == null ? 0 : t, on = t != null;
    c.save(); c.beginPath(); c.rect(x, y, WW, WH); c.clip();
    if (k === 'tern') {
      c.fillStyle = SKY; c.fillRect(x, y, WW, WH);
      c.fillStyle = SEA; c.fillRect(x, y + 46, WW, 16);
      c.fillStyle = ICE; poly(c, [x + 54, y + 46, x + 66, y + 38, x + 84, y + 40, x + 84, y + 46]);
      tern(c, x + 14 + (on ? (f * 14) % 60 : 26), y + 24, 1.4, on ? Math.floor(f * 4) % 2 === 0 : true);
    } else if (k === 'monarch') {
      c.fillStyle = '#c8dcec'; c.fillRect(x, y, WW, WH);
      fir(c, x + 16, y + WH, 54); fir(c, x + 70, y + WH, 48);
      monarch(c, x + 42 + (on ? Math.sin(f * 1.2) * 18 : 0), y + 26 + (on ? Math.sin(f * 2.3) * 6 : 0), 1, on ? 0.3 + 0.7 * Math.abs(Math.cos(f * 6)) : 1);
    } else if (k === 'whale') {
      c.fillStyle = SKY; c.fillRect(x, y, WW, 22);
      c.fillStyle = SEA; c.fillRect(x, y + 22, WW, 40);
      whale(c, x + 46 + (on ? (f * 6) % 16 - 8 : 0), y + 36, 0.75, on && Math.floor(f * 1.5) % 2 === 0);
    } else {
      c.fillStyle = '#c8dcec'; c.fillRect(x, y, WW, WH);
      c.fillStyle = '#e8eef2'; c.fillRect(x, y + 38, WW, 24);
      caribou(c, x + 18 + (on ? (f * 7) % 48 : 22), y + 38, 0.7, on ? (Math.floor(f * 4) % 2 ? 1 : -1) : 0);
    }
    c.restore();
  }
  function board(c, C, e, t) {
    GG.dr.signs(c, SET, 'screen-migrations', BG, 0.6, function (e2) {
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
    c.fillStyle = '#eef2fa'; c.fillText(kindOf(k).name, 308, 122);
    c.globalAlpha = 1;
  }
  var SAY = { tern: 'a small seabird', monarch: 'an orange butterfly', whale: 'a huge sea mammal', caribou: 'a deer of the north' };

  /* the key at the side: a little picture of each */
  function sign(c, k, x, y) {
    c.fillStyle = k === 'caribou' ? '#e8eef2' : SKY; circ(c, x, y, 15);
    c.save(); c.beginPath(); c.arc(x, y, 14, 0, TAU); c.clip();
    if (k === 'tern') tern(c, x + 1, y + 2, 0.75, true);
    else if (k === 'monarch') monarch(c, x, y, 0.8, 1);
    else if (k === 'whale') whale(c, x + 5, y + 2, 0.36, false);
    else caribou(c, x - 3, y + 4, 0.5, 0);
    c.restore();
  }
  function icon(c, id, x, y) {
    rect(c, BG, x - 16, y - 16, 32, 32);
    sign(c, id, x, y);
  }
  var effect = GG.dr.keyFx('Which one?', KINDS, icon, [430, 156, 456, 528, 110, [140, 48, 44, 15, 'short', 1]]);

  /* ------------------------------------------------------------------ */
  var SET = GG.Migrations = GG.dr.kit('migrations', CARDS, KINDS, QS, RUN, HOLD, PER_DAY), order = SET.order, cardOf = SET.cardOf, kindOf = SET.kindOf;
  GG.pickTable(SET, {
    key: 'migrations', pre: 'my', per: PER_DAY, order: order, qs: QS, facts: GG.MIGRATIONS_FACTS, next: 'nextCard',
    intro: 'Some animals make long journeys every year: an Arctic tern flies, a monarch butterfly flutters, a grey whale swims and a caribou walks.',
    q: 'Which traveller is the card about?',
    run: 'Watch them travel\u2026', more: 'And a question about migration:',
    at: 'the migration board'
  });
  GG.tableBase(SET, { label: ['MIGRATION', 'migration board'], prompt: ['Tap to look at animals that travel far', 'Tap to look at today\u2019s migration cards'], spot: [247, 1180, -300, 13, true, 2], key: 'migrations', pre: 'my', hint: 'Near here there is a migration board. Is each card about an Arctic tern, a monarch butterfly, a grey whale or a caribou?', wait: WAIT, qs: QS, cw: CW, ch: CH,
    /* a little board on a stand, with a monarch. Painted once */
    sprite: [50, 54, function (c) {
      GG.dr.stand(c);
      c.fillStyle = SKY; c.fillRect(-18, -46, 36, 30);
      monarch(c, 0, -31, 0.9, 1);
    }], draw: ['my-stage', GG.dr.scene(SET, 'screen-migrations', BG, '#eef2fa', '#f6f8fc', '#eef2fa', paintThing, board, label, SAY), effect, cardOf, order, kindOf, RUN, HOLD, 508, true] });
})(window.GG = window.GG || {});
