/* Guin's Garden - v1.332: Sargasso, Mediterranean, Red or Black Sea?

   A four seas board: on the left of the card, a picture about one of four
   seas, like seaweed floating far out in the ocean, a narrow way out to
   the Atlantic, a sea with no rivers flowing into it, or an old ship
   lying whole in the deep; on the right, four windows, one for each, where
   the card's one lights up in gold (the seaweed bobs, a boat sails across
   the sea, fish swim past the coral, a light searches the deep). Each day
   three cards come up, one at a time, out of twelve, and she says which
   sea it is about. The garden has boards for the oceans, ocean zones,
   lakes, bays and straits; this one is about four seas, each unlike the
   rest. Every fact was checked (December 2026):
   - NOAA's National Ocean Service, "What is the Sargasso Sea?": entirely
     within the Atlantic Ocean, the only sea without a land boundary,
     bounded by currents (the Gulf Stream to the west, the North Atlantic
     Current to the north, the Canary Current to the east, the North
     Atlantic Equatorial Current to the south); named for Sargassum, a
     brown algae floating on the open ocean; hatchling sea turtles shelter
     in its mats; shrimp, crabs and fish live in it; a spawning site for
     eels and white marlin; humpback whales migrate through it each year.
   - Online Etymology Dictionary, "Mediterranean": from Latin
     mediterraneus, from medius (middle) and terra (land).
   - National Geographic, "The Mediterranean nearly dried up. Then a
     cataclysmic flood revived it" (March 2020): the connection to the
     Atlantic crimped about six million years ago and some researchers
     think the sea nearly dried up; about 5.3 million years ago a flood
     from the Atlantic refilled it, perhaps in two years or less, at its
     peak about 500 times the flow of the Amazon.
   - Florida Museum of Natural History, "A natural history of the Red Sea
     and the uncertain future of its corals" (April 2024): Africa and
     Arabia began splitting about 30 million years ago; a central trench
     nearly 2 miles deep; no rivers flow into it, and more than 6 feet of
     water evaporates from it each year, refilled from the Indian Ocean
     through the narrow, shallow Bab el-Mandeb; as much as 14% of its
     corals, fishes and molluscs are found nowhere else.
   - University of Southampton, "Black Sea expedition discovers world's
     oldest intact shipwreck" (23 October 2018): a Greek trading vessel
     dated to 400 BC, at least 2,400 years old, more than 2 km down; the
     water there has no oxygen, so organic material survives for
     thousands of years; the project found 65 shipwrecks.
   - International Commission for the Protection of the Danube River,
     "Receiving sea: Black Sea": oxygen depleted from some 200 m down; the
     Danube is the river that pours the most water into it; six countries
     on its shores.
   The Strait of Gibraltar and the Bosporus are as on the water shapes
   board, and the Red Sea's opening as on the plate edges board.
   Sparkles: 1 for each day's three, 1 more when all three were right, and
   1 for each of eight questions answered (one a day, after the three).
   Saved: Save.data.fourseas = { days, right (days with all three right),
   best, day, got (that day's answers: card id -> kind id), gotDay, q,
   qDay, qId, hinted }. */
(function (GG) {
  'use strict';
  var label = GG.dr.pillFn('rgba(22,40,58,0.84)');
  var rect = GG.dr.rect, nib = GG.dr.nib, sline = GG.dr.sline;
  var clamp = GG.dr.clamp, ease = GG.dr.ease, circ = GG.dr.circ, ell = GG.dr.ell;
  var WAIT = 7815;
  var CW = 600, CH = 400;
  var PER_DAY = 3;
  var KINDS = [
    { id: 'sargasso', name: 'Sargasso Sea', short: 'Sargasso', secret: 'No coastline at all' },
    { id: 'med', name: 'Mediterranean', short: 'Mediterranean', secret: 'Land nearly all round' },
    { id: 'red', name: 'Red Sea', short: 'Red Sea', secret: 'Opened by a rift' },
    { id: 'black', name: 'Black Sea', short: 'Black Sea', secret: 'Water with no oxygen' }
  ];
  var CARDS = [
    { id: 'currents', k: 'sargasso', name: 'Edged by currents', ask: 'The only sea with no land at its edges: ocean currents, like the Gulf Stream, flow round it instead.',
      says: 'Sargasso Sea! It lies right out in the Atlantic Ocean.' },
    { id: 'weed', k: 'sargasso', name: 'Floating seaweed', ask: 'It is named after a brown seaweed that floats in great mats on the open ocean.',
      says: 'Sargasso Sea! The seaweed is called sargassum.' },
    { id: 'turtles', k: 'sargasso', name: 'A turtle nursery', ask: 'Young sea turtles shelter in its mats of floating seaweed, far from any shore.',
      says: 'Sargasso Sea! Shrimps, crabs and fish live in the seaweed too.' },
    { id: 'strait', k: 'med', name: 'One narrow way out', ask: 'Its only link to the Atlantic Ocean is the narrow Strait of Gibraltar.',
      says: 'Mediterranean! The strait is slowly closing as Africa moves north.' },
    { id: 'dry', k: 'med', name: 'Nearly dried up', ask: 'Scientists think that about six million years ago, when its way to the Atlantic was almost cut off, it nearly dried up.',
      says: 'Mediterranean! A huge flood from the Atlantic filled it again.' },
    { id: 'latin', k: 'med', name: 'A name from Latin', ask: 'Its name comes from two Latin words, medius, the middle, and terra, the land.',
      says: 'Mediterranean! It has land nearly all the way round it.' },
    { id: 'rift', k: 'red', name: 'Arabia splits away', ask: 'It began to open about 30 million years ago, when Arabia started to split away from Africa.',
      says: 'Red Sea! Its deepest trench is nearly two miles deep.' },
    { id: 'norivers', k: 'red', name: 'No rivers flow in', ask: 'No rivers flow into it, and more than six feet of its water goes up into the air each year.',
      says: 'Red Sea! Water from the Indian Ocean flows in to fill it up.' },
    { id: 'unique', k: 'red', name: 'Found nowhere else', ask: 'As many as 14 in every 100 kinds of its corals, fish and molluscs live nowhere else in the world.',
      says: 'Red Sea! A narrow, shallow strait has kept them partly apart from other seas.' },
    { id: 'deep', k: 'black', name: 'No oxygen down deep', ask: 'From about 200 metres down, its water has hardly any oxygen in it at all.',
      says: 'Black Sea! So old wooden ships on its floor do not rot away.' },
    { id: 'wreck', k: 'black', name: 'A ship from 400 BC', ask: 'More than 2 km down, explorers found a Greek trading ship about 2,400 years old, still in one piece.',
      says: 'Black Sea! In 2018 it was the oldest whole shipwreck ever found.' },
    { id: 'danube', k: 'black', name: 'The Danube flows in', ask: 'The Danube, the river that pours the most water into it, ends at its shore.',
      says: 'Black Sea! Six countries line its shores.' }
  ];
  var RUN = 3.6, HOLD = 2.4;
  var QS = [
    { id: 'edges', q: 'Which sea has no land at its edges at all?',
      opts: ['The Sargasso Sea', 'The Black Sea', 'The Red Sea'], right: 0,
      why: 'The Sargasso Sea lies out in the Atlantic, with ocean currents all round it.' },
    { id: 'mats', q: 'What floats in great mats in the Sargasso Sea?',
      opts: ['Brown seaweed', 'Ice', 'Paper boats'], right: 0,
      why: 'Sargassum, a brown seaweed, floats on the open ocean there.' },
    { id: 'link', q: 'What is the Mediterranean\u2019s only link to the Atlantic?',
      opts: ['The Strait of Gibraltar', 'A river', 'A tunnel'], right: 0,
      why: 'The narrow Strait of Gibraltar is its only link to the Atlantic.' },
    { id: 'latin', q: 'What do the Latin words in the name Mediterranean mean?',
      opts: ['Middle and land', 'Blue water and deep', 'Warm and wet'], right: 0,
      why: 'Medius means the middle and terra means the land.' },
    { id: 'open', q: 'When did the Red Sea begin to open?',
      opts: ['About 30 million years ago', 'Last year', 'In 1900'], right: 0,
      why: 'It began to open about 30 million years ago, as Arabia split away from Africa.' },
    { id: 'rivers', q: 'How many rivers flow into the Red Sea?',
      opts: ['None', 'Ten', 'About a hundred'], right: 0,
      why: 'No rivers flow into it, and the Indian Ocean fills it up instead.' },
    { id: 'whole', q: 'Why do old wooden ships stay whole deep in the Black Sea?',
      opts: ['No oxygen deep down', 'It is always frozen solid', 'It is very shallow'], right: 0,
      why: 'Its deep water has hardly any oxygen, so the wood does not rot away.' },
    { id: 'river', q: 'Which river pours the most water into the Black Sea?',
      opts: ['The Danube', 'The Amazon', 'The Mississippi'], right: 0,
      why: 'The Danube pours more water into the Black Sea than any other river.' }
  ];
  GG.FOURSEAS_FACTS = [
    'The Sargasso Sea lies right out in the Atlantic Ocean. It is the only sea with no land at its edges: ocean currents flow all round it instead.',
    'The Sargasso Sea is edged by the Gulf Stream to the west, the North Atlantic Current to the north, the Canary Current to the east and the North Atlantic Equatorial Current to the south.',
    'The Sargasso Sea is named after sargassum, a brown seaweed that floats in great mats on the open ocean.',
    'Young sea turtles shelter in the Sargasso Sea\u2019s floating seaweed, and shrimps, crabs and fish live in it. Humpback whales pass through every year, and eels go there to spawn.',
    'The name Mediterranean comes from two Latin words, medius, the middle, and terra, the land.',
    'The Mediterranean\u2019s only link to the Atlantic Ocean is the narrow Strait of Gibraltar.',
    'Scientists think the Mediterranean nearly dried up about six million years ago, when its way to the Atlantic was almost cut off.',
    'About 5.3 million years ago, a huge flood from the Atlantic poured into the Mediterranean, perhaps filling it again in two years or less.',
    'The Red Sea began to open about 30 million years ago, when Arabia started to split away from Africa. Its deepest trench is nearly two miles deep.',
    'No rivers flow into the Red Sea, and more than six feet of its water goes up into the air each year. Water from the Indian Ocean flows in through a narrow strait to fill it up.',
    'As many as 14 in every 100 kinds of corals, fish and molluscs in the Red Sea live nowhere else in the world.',
    'From about 200 metres down, the Black Sea\u2019s water has hardly any oxygen, so old wooden ships on its floor do not rot away.',
    'In 2018 scientists told the world about a Greek trading ship from about 400 BC, lying whole more than 2 km down in the Black Sea. Their project found 65 shipwrecks.',
    'The Danube pours more water into the Black Sea than any other river, and six countries line the Black Sea\u2019s shores.'
  ];

  /* ---------- drawing helpers ---------- */
  var TAU = Math.PI * 2, GOLD = '#ffd84a', SEA = '#3a7ab8', DEEP = '#0e1c30', SAND = '#e8d0a0', LAND = '#c8b080', WEED = '#c89a3a', WEED2 = '#a87a2a', TURTLE = '#4a9a5a', WOOD = '#8a5a34', CORAL = '#f07a6a';
  function poly(c, P) { c.beginPath(); c.moveTo(P[0], P[1]); for (var i = 2; i < P.length; i += 2) c.lineTo(P[i], P[i + 1]); c.closePath(); c.fill(); }
  function tag(c, txt, x, y) {
    c.font = '800 15px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
    var w = c.measureText(txt).width + 14;
    c.fillStyle = 'rgba(255,255,255,0.92)'; c.fillRect(x - w / 2, y - 12, w, 24);
    c.fillStyle = '#16283a'; c.fillText(txt, x, y);
  }
  function waves(c, x, y, w, n, col) {
    nib(c, col || 'rgba(255,255,255,0.7)', 2);
    for (var i = 0; i < n; i++) { var xx = x + i * w / n; c.beginPath(); c.moveTo(xx, y); c.quadraticCurveTo(xx + w / n / 4, y - 4, xx + w / n / 2, y); c.stroke(); }
  }
  /* a clump of floating seaweed: golden fronds with little leaves */
  function seaweed(c, x, y, s, sway) {
    var a = sway || 0, i, j;
    for (i = 0; i < 7; i++) {
      var ang = i * TAU / 7 + 0.3 + a, L = (16 + (i % 3) * 5) * s, dx = Math.cos(ang), dy = Math.sin(ang) * 0.55;
      nib(c, WEED2, 1.6 * s); sline(c, x, y, x + dx * L, y + dy * L);
      for (j = 1; j <= 3; j++) {
        var px = x + dx * L * j / 3.2, py = y + dy * L * j / 3.2, side = j % 2 ? 1 : -1;
        c.fillStyle = WEED; c.beginPath(); c.ellipse(px - dy * 4 * s * side, py + dx * 2.2 * s * side, 3.6 * s, 1.5 * s, ang + side * 0.8, 0, TAU); c.fill();
      }
      c.fillStyle = '#e0b850'; circ(c, x + dx * L, y + dy * L, 1.6 * s);
    }
  }
  function turtle(c, x, y, s) {
    c.fillStyle = '#7ab07a'; ell(c, x - 9 * s, y - 6 * s, 5 * s, 2.4 * s); ell(c, x + 9 * s, y - 6 * s, 5 * s, 2.4 * s); ell(c, x - 7 * s, y + 7 * s, 4 * s, 2 * s); ell(c, x + 7 * s, y + 7 * s, 4 * s, 2 * s);
    circ(c, x, y - 12 * s, 3.6 * s);
    c.fillStyle = TURTLE; ell(c, x, y, 9 * s, 11 * s);
    nib(c, '#2a6a3a', 1.2 * s); sline(c, x, y - 9 * s, x, y + 9 * s); sline(c, x - 7 * s, y, x + 7 * s, y);
    c.fillStyle = '#111111'; circ(c, x - 1.4 * s, y - 13 * s, 0.8 * s); circ(c, x + 1.4 * s, y - 13 * s, 0.8 * s);
  }
  function ship(c, x, y, s, tilt, broken) {
    c.save(); c.translate(x, y); c.rotate(tilt || 0);
    c.fillStyle = WOOD; poly(c, [-30 * s, -8 * s, 30 * s, -8 * s, 22 * s, 6 * s, -24 * s, 6 * s]);
    nib(c, '#6a4024', 1.2 * s); sline(c, -26 * s, -3 * s, 26 * s, -3 * s);
    nib(c, '#6a4024', 2.4 * s); sline(c, 0, -8 * s, 0, broken ? -22 * s : -40 * s);
    if (!broken) { c.fillStyle = '#f0e8d0'; poly(c, [2 * s, -38 * s, 22 * s, -14 * s, 2 * s, -14 * s]); }
    else { sline(c, 6 * s, -10 * s, 26 * s, -2 * s); }
    c.restore();
  }
  function coral(c, x, y, s, col) {
    nib(c, col || CORAL, 4 * s);
    sline(c, x, y, x, y - 24 * s); sline(c, x, y - 12 * s, x - 10 * s, y - 22 * s); sline(c, x, y - 16 * s, x + 9 * s, y - 28 * s); sline(c, x - 10 * s, y - 22 * s, x - 14 * s, y - 30 * s);
    c.fillStyle = col || CORAL; circ(c, x, y - 24 * s, 2.6 * s); circ(c, x + 9 * s, y - 28 * s, 2.6 * s); circ(c, x - 14 * s, y - 30 * s, 2.6 * s);
  }
  function fish(c, x, y, s, dir, col) {
    c.fillStyle = col || '#ffb030'; ell(c, x, y, 7 * s, 3.6 * s);
    poly(c, [x - dir * 6 * s, y, x - dir * 12 * s, y - 4 * s, x - dir * 12 * s, y + 4 * s]);
    c.fillStyle = '#111111'; circ(c, x + dir * 3.6 * s, y - 0.8 * s, 0.9 * s);
  }
  /* a sea with land nearly all round it, and a narrow way out on the left */
  function enclosed(c, x, y, s) {
    c.fillStyle = LAND; c.fillRect(x - 40 * s, y - 26 * s, 80 * s, 52 * s);
    c.fillStyle = SEA; poly(c, [x - 40 * s, y - 2 * s, x - 30 * s, y - 3 * s, x - 24 * s, y - 12 * s, x - 6 * s, y - 14 * s, x + 10 * s, y - 8 * s, x + 26 * s, y - 16 * s, x + 34 * s, y - 6 * s, x + 30 * s, y + 10 * s, x + 6 * s, y + 14 * s, x - 18 * s, y + 10 * s, x - 30 * s, y + 3 * s, x - 40 * s, y + 2 * s]);
  }

  /* ---------- the pictures on the left, painted once ---------- */
  var LOOK = { currents: SEA, weed: SEA, turtles: SEA, strait: SEA, dry: '#d8b888', latin: '#e8dcc0', rift: SEA, norivers: '#9ad0ec', unique: '#2a8ab8', deep: SEA, wreck: DEEP, danube: SEA };
  function paintThing(c, id) {
    c.lineCap = 'round'; c.lineJoin = 'round';
    c.save(); c.beginPath(); c.rect(18, 54, 184, 248); c.clip();
    c.fillStyle = LOOK[id]; c.fillRect(18, 54, 184, 248);
    var i, x, y;
    if (id === 'currents') {
      /* the currents flowing round, with the seaweed in the middle */
      nib(c, '#ffffff', 3); c.beginPath(); c.ellipse(110, 180, 72, 74, 0, 0.3, TAU - 0.3); c.stroke();
      c.fillStyle = '#ffffff'; poly(c, [178, 196, 190, 176, 170, 178]);
      seaweed(c, 96, 170, 1); seaweed(c, 130, 196, 0.8);
      tag(c, 'Gulf Stream', 110, 84);
    } else if (id === 'weed') {
      waves(c, 18, 130, 184, 6);
      seaweed(c, 104, 196, 3.2);
      tag(c, 'sargassum', 110, 286);
    } else if (id === 'turtles') {
      seaweed(c, 70, 150, 1.4); seaweed(c, 150, 250, 1.4);
      turtle(c, 110, 200, 1.8);
      tag(c, 'a safe place', 110, 84);
    } else if (id === 'strait') {
      c.fillStyle = LAND; poly(c, [18, 54, 202, 54, 202, 150, 120, 168, 96, 160, 18, 150]); poly(c, [18, 302, 202, 302, 202, 206, 120, 190, 96, 196, 18, 206]);
      ship(c, 108, 186, 0.6);
      tag(c, 'Gibraltar', 110, 84);
    } else if (id === 'dry') {
      /* a dry sea floor, with a few pools left */
      nib(c, '#b89868', 1.6); for (i = 0; i < 7; i++) { x = 30 + i * 26; sline(c, x, 150, x + 14, 190); sline(c, x + 14, 190, x - 4, 240); }
      c.fillStyle = SEA; ell(c, 70, 210, 26, 10); ell(c, 150, 250, 20, 8); ell(c, 140, 160, 14, 6);
      c.fillStyle = '#ffd860'; circ(c, 170, 96, 16);
      tag(c, 'long ago', 110, 286);
    } else if (id === 'latin') {
      enclosed(c, 110, 180, 2);
      tag(c, 'medius + terra', 110, 84);
    } else if (id === 'rift') {
      c.fillStyle = LAND; poly(c, [18, 54, 90, 54, 76, 140, 96, 220, 70, 302, 18, 302]); poly(c, [202, 54, 128, 54, 120, 140, 140, 220, 120, 302, 202, 302]);
      nib(c, '#ffffff', 3); sline(c, 60, 180, 36, 180); sline(c, 150, 180, 176, 180);
      c.fillStyle = '#ffffff'; poly(c, [30, 180, 40, 172, 40, 188]); poly(c, [182, 180, 172, 172, 172, 188]);
      tag(c, '30 million years', 110, 286);
    } else if (id === 'norivers') {
      c.fillStyle = SEA; c.fillRect(18, 220, 184, 82);
      c.fillStyle = SAND; poly(c, [18, 220, 50, 220, 30, 240, 18, 240]); poly(c, [202, 220, 170, 220, 190, 240, 202, 240]);
      c.fillStyle = '#ffd040'; circ(c, 110, 110, 26);
      nib(c, 'rgba(255,255,255,0.85)', 2.4); for (i = 0; i < 4; i++) { x = 60 + i * 32; c.beginPath(); c.moveTo(x, 212); c.quadraticCurveTo(x - 6, 196, x, 180); c.quadraticCurveTo(x + 6, 164, x, 150); c.stroke(); }
      tag(c, 'over six feet a year', 110, 286);
    } else if (id === 'unique') {
      c.fillStyle = SAND; c.fillRect(18, 270, 184, 32);
      coral(c, 60, 272, 1.6); coral(c, 150, 272, 1.4, '#c86ad0'); coral(c, 106, 272, 1.1, '#ffb040');
      fish(c, 80, 150, 1.6, 1, '#ffd040'); fish(c, 150, 190, 1.4, -1, '#6ad0f0'); fish(c, 110, 110, 1.2, 1, '#f07a9a');
      tag(c, '14 in every 100', 110, 84);
    } else if (id === 'deep') {
      var g = c.createLinearGradient(0, 54, 0, 302); g.addColorStop(0, '#4a8ac8'); g.addColorStop(0.45, '#1a3a5a'); g.addColorStop(1, '#060c18'); c.fillStyle = g; c.fillRect(18, 54, 184, 248);
      c.save(); c.setLineDash([6, 6]); nib(c, '#ffffff', 2); sline(c, 18, 160, 202, 160); c.restore();
      fish(c, 70, 120, 1.2, 1); fish(c, 150, 110, 1, -1, '#ffffff');
      ship(c, 110, 272, 1, 0.12, true);
      tag(c, '200 metres down', 110, 186);
    } else if (id === 'wreck') {
      c.fillStyle = '#1a2a3a'; ell(c, 110, 290, 120, 30);
      ship(c, 110, 256, 1.8, -0.08, true);
      c.fillStyle = 'rgba(255,240,180,0.18)'; poly(c, [160, 54, 190, 54, 150, 250, 80, 250]);
      tag(c, '400 BC', 110, 84);
    } else if (id === 'danube') {
      c.fillStyle = '#7ab060'; c.fillRect(18, 54, 184, 150);
      c.fillStyle = SEA; poly(c, [40, 54, 62, 54, 80, 110, 120, 150, 150, 204, 110, 204, 92, 160, 56, 120]);
      waves(c, 18, 250, 184, 5);
      tag(c, 'the Danube', 110, 286);
    }
    c.restore();
  }

  /* ---------- the board on the right: four windows, one for each ---------- */
  var BG = '#16283a';
  var IX = { sargasso: 238, med: 284, red: 330, black: 376 }, IY = 86;
  var WX = { sargasso: 222, med: 310, red: 222, black: 310 }, WY = { sargasso: 140, med: 140, red: 206, black: 206 }, WW = 84, WH = 62;
  function windowArt(c, k, x, y, t, lit) {
    c.save(); c.beginPath(); c.rect(x, y, WW, WH); c.clip();
    var f = lit ? t : 0;
    if (k === 'sargasso') {
      c.fillStyle = SEA; c.fillRect(x, y, WW, WH);
      waves(c, x, y + 12, WW, 4);
      seaweed(c, x + 30, y + 38 + Math.sin(f * 2) * 2, 0.8, lit ? Math.sin(f * 1.5) * 0.2 : 0); seaweed(c, x + 62, y + 46 + Math.cos(f * 2) * 2, 0.6, lit ? Math.cos(f * 1.5) * 0.2 : 0);
    } else if (k === 'med') {
      c.fillStyle = LAND; c.fillRect(x, y, WW, WH);
      enclosed(c, x + WW / 2, y + WH / 2, 0.95);
      ship(c, x + 14 + (lit ? (f * 10) % 56 : 28), y + 34, 0.3);
    } else if (k === 'red') {
      c.fillStyle = '#2a8ab8'; c.fillRect(x, y, WW, WH);
      c.fillStyle = SAND; c.fillRect(x, y + WH - 8, WW, 8);
      coral(c, x + 18, y + WH - 6, 0.7); coral(c, x + 66, y + WH - 6, 0.6, '#c86ad0');
      fish(c, x + 10 + (lit ? (f * 14) % 70 : 40), y + 22, 0.8, 1, '#ffd040');
    } else {
      c.fillStyle = DEEP; c.fillRect(x, y, WW, WH);
      ship(c, x + WW / 2, y + 50, 0.6, 0.1, true);
      if (lit) { c.fillStyle = 'rgba(255,240,180,0.3)'; var bx = x + WW / 2 + Math.sin(f * 1.2) * 26; poly(c, [bx - 4, y, bx + 4, y, bx + 16, y + 56, bx - 16, y + 56]); }
    }
    c.restore();
  }
  function board(c, C, e, t) {
    GG.dr.signs(c, SET, 'screen-fourseas', BG, 0.6, function (e2) {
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
    c.fillStyle = '#eef4fa'; c.fillText(kindOf(k).name, 308, 122);
    c.globalAlpha = 1;
  }
  var SAY = { sargasso: 'seaweed far out at sea', med: 'a sea ringed by land', red: 'its own coral reefs', black: 'a wreck in the deep' };

  /* the key at the side: a little sign of each */
  function sign(c, k, x, y) {
    c.fillStyle = k === 'med' ? LAND : k === 'red' ? '#2a8ab8' : k === 'black' ? DEEP : SEA; circ(c, x, y, 15);
    c.save(); c.beginPath(); c.arc(x, y, 14, 0, TAU); c.clip();
    if (k === 'sargasso') seaweed(c, x, y + 2, 0.5);
    else if (k === 'med') enclosed(c, x, y, 0.36);
    else if (k === 'red') coral(c, x, y + 12, 0.7);
    else ship(c, x, y + 6, 0.36, 0.1, true);
    c.restore();
  }
  function icon(c, id, x, y) {
    rect(c, BG, x - 16, y - 16, 32, 32);
    sign(c, id, x, y);
  }
  var effect = GG.dr.keyFx('Which sea?', KINDS, icon, [430, 156, 456, 528, 110, [140, 48, 44, 15, 'name', 1]]);

  /* ------------------------------------------------------------------ */
  var SET = GG.FourSeas = GG.dr.kit('fourseas', CARDS, KINDS, QS, RUN, HOLD, PER_DAY), order = SET.order, cardOf = SET.cardOf, kindOf = SET.kindOf;
  GG.pickTable(SET, {
    key: 'fourseas', pre: 'rm', per: PER_DAY, order: order, qs: QS, facts: GG.FOURSEAS_FACTS, next: 'nextCard',
    intro: 'Here are four seas, each unlike the others: one with no coast, one with land nearly all round, one with no rivers flowing in, and one with no oxygen deep down.',
    q: 'Which sea is it about?',
    run: 'Off to find out\u2026', more: 'And a question about the four seas:',
    at: 'the four seas board'
  });
  GG.tableBase(SET, { label: ['SEAS', 'four seas board'], prompt: ['Tap to sail four seas', 'Tap to look at today\u2019s seas cards'], spot: [259, 1180, -300, 14, true, 2], key: 'fourseas', pre: 'rm', hint: 'Near here there is a four seas board. Is each card about the Sargasso Sea, the Mediterranean, the Red Sea or the Black Sea?', wait: WAIT, qs: QS, cw: CW, ch: CH,
    /* a little board on a stand, with a ship on the waves. Painted once */
    sprite: [50, 54, function (c) {
      GG.dr.stand(c);
      c.fillStyle = SEA; c.fillRect(-18, -46, 36, 30);
      ship(c, 0, -24, 0.4);
    }], draw: ['rm-stage', GG.dr.scene(SET, 'screen-fourseas', BG, '#eef4fa', '#f6f9fc', '#eef4fa', paintThing, board, label, SAY), effect, cardOf, order, kindOf, RUN, HOLD, 508, true] });
})(window.GG = window.GG || {});
