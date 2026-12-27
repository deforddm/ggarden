/* Guin's Garden - v1.307: Beach, spit, barrier island or tombolo?

   A sandy coast board: on the left of the card, a picture of a place where
   waves and currents have piled up sand, like Sandy Hook's lighthouse left
   far behind its tip, wild horses on Assateague or golden shell sand in
   Shetland; on the right, a dark board with a map of a sandy coast seen
   from above, with a beach, a spit, a barrier island and a tombolo. Each
   day three cards come up, one at a time, out of twelve, and she says
   which of the four the card is about. Then that shape lights up in gold.
   The erosion table has sea caves, arches and stacks, which waves wear
   away, but no table has the shapes that waves and currents build.
   Every fact was checked (December 2026):
   - National Park Service, "Sandy coast landforms": a beach is the
     location along a shoreline where the sediment is in motion, moved by
     waves, tides and currents, and coastlines can change daily; barrier
     spits are made of sediments suspended by waves and carried by
     currents, and if a spit grows long enough it can cut a bay off from
     the ocean, forming a lagoon; Cape Cod (Massachusetts) ends at
     Provincetown spit; barrier islands are one of the most common features
     of the Atlantic coast, and protect the mainland; a tombolo is made
     when sediment connects an offshore landform, such as an island or a sea
     stack, with the mainland, as the island bends the waves and the water
     behind it slows and drops its sand.
   - National Park Service, Apostle Islands, "Sandscapes of the Apostles":
     sand deposits joining an island to the mainland or two islands to each
     other are tombolos; Presque Isle is joined to Stockton Island by a
     tombolo; beaches along bays or coves are the most common of its
     sandscapes.
   - USGS, "California's seasonally rotating pocket beaches": pocket
     beaches are short stretches of sand nestled between rocky headlands;
     winter swells push their sand towards one end, and summer swells
     push it back.
   - NASA Earth Observatory, "Sandy Hook": the barrier spit stretches about
     10 km; sands march north along it; in 1764 its lighthouse stood about
     150 m from the tip, and by 1864 it was 0.75 miles (1.2 km) inland.
   - National Park Service, Padre Island National Seashore: the longest
     stretch of undeveloped barrier island in the world, with 70 miles of
     protected coastline.
   - National Park Service, Assateague Island National Seashore: its bands
     of wild horses descend from domesticated animals; powerful storms can
     reshape the island in hours, as waves wash over it from ocean to bay.
   - Scottish Geology Trust, "St Ninian's Tombolo, Shetland": 500 m of
     golden shell sand joins the island to the Shetland mainland, the
     largest active shell sand tombolo in the UK, rarely covered by the sea.
   Sparkles: 1 for each day's three, 1 more when all three were right, and
   1 for each of eight questions answered (one a day, after the three).
   Saved: Save.data.sandcoast = { days, right (days with all three right),
   best, day, got (that day's answers: card id -> kind id), gotDay, q,
   qDay, qId, hinted }. */
(function (GG) {
  'use strict';
  var label = GG.dr.pillFn('rgba(20,36,52,0.84)');
  var rect = GG.dr.rect, nib = GG.dr.nib, sline = GG.dr.sline;
  var clamp = GG.dr.clamp, ease = GG.dr.ease, circ = GG.dr.circ, ell = GG.dr.ell;
  var WAIT = 7065;
  var CW = 600, CH = 400;
  var PER_DAY = 3;
  var KINDS = [
    { id: 'beach', name: 'Beach', short: 'Beach', secret: 'Sand along the shore' },
    { id: 'spit', name: 'Spit', short: 'Spit', secret: 'A finger out to sea' },
    { id: 'barrier', name: 'Barrier island', short: 'Barrier island', secret: 'An island by the coast' },
    { id: 'tomb', name: 'Tombolo', short: 'Tombolo', secret: 'Joins an island on' }
  ];
  var CARDS = [
    { id: 'moving', k: 'beach', name: 'Sand on the move', ask: 'Where the shore meets the sea, waves, tides and currents keep its sand moving, so it can change every day.',
      says: 'Beach! A beach is the part of the shore where sand is on the move, carried by waves, tides and currents.' },
    { id: 'pocket', k: 'beach', name: 'Between headlands', ask: 'A short stretch of sand tucked between two rocky headlands.',
      says: 'Beach! A short beach between rocky headlands is called a pocket beach.' },
    { id: 'swing', k: 'beach', name: 'Sand that swings', ask: 'In California, winter waves push the sand of some little bays to one end, and summer waves push it back.',
      says: 'Beach! On some of California\u2019s pocket beaches, the sand swings from end to end with the seasons.' },
    { id: 'light', k: 'spit', name: 'A light left behind', ask: 'In 1764 Sandy Hook\u2019s lighthouse stood 150 m from the tip of the sand. By 1864 the tip was 1.2 km away.',
      says: 'Spit! Sandy Hook, in New Jersey, is a spit that grows north as sand drifts along it.' },
    { id: 'capecod', k: 'spit', name: 'Cape Cod\u2019s tip', ask: 'Cape Cod, in Massachusetts, ends in a long curl of sand at Provincetown.',
      says: 'Spit! Cape Cod ends in a spit at Provincetown.' },
    { id: 'lagoon', k: 'spit', name: 'Closing off a bay', ask: 'A ridge of sand grows out from the land until it cuts a bay off from the sea, leaving a lagoon behind.',
      says: 'Spit! If a spit grows long enough, it can cut a bay off from the ocean and make a lagoon.' },
    { id: 'padre', k: 'barrier', name: 'Seventy wild miles', ask: 'In Texas, one runs along the coast for 70 wild miles: the longest undeveloped stretch of its kind in the world.',
      says: 'Barrier island! Padre Island, in Texas, is the longest stretch of undeveloped barrier island in the world.' },
    { id: 'horses', k: 'barrier', name: 'Wild horses', ask: 'Wild horses, whose ancestors were tame, live on Assateague, a long strip of sand just off the coast.',
      says: 'Barrier island! Assateague is a barrier island, home to bands of wild horses.' },
    { id: 'storm', k: 'barrier', name: 'Storms wash over', ask: 'In a big storm, waves wash right over this long, low strip of sand, from the ocean to the bay behind it.',
      says: 'Barrier island! Storms can reshape a barrier island in hours, as waves wash over it from ocean to bay.' },
    { id: 'joined', k: 'tomb', name: 'An island joined on', ask: 'Waves bend round a small island and drop sand behind it, until a bar of sand joins the island to the land.',
      says: 'Tombolo! A tombolo is a bar of sand that joins an island to the mainland.' },
    { id: 'superior', k: 'tomb', name: 'In Lake Superior', ask: 'In Lake Superior, a bar of sand joins Presque Isle to the rest of Stockton Island.',
      says: 'Tombolo! Presque Isle is joined to Stockton Island by a tombolo, in the Apostle Islands.' },
    { id: 'shells', k: 'tomb', name: 'Golden shell sand', ask: 'In Shetland, 500 m of golden shell sand joins St Ninian\u2019s Isle to the mainland.',
      says: 'Tombolo! St Ninian\u2019s tombolo is the largest active shell sand tombolo in the UK.' }
  ];
  var RUN = 3.6, HOLD = 2.4;
  var QS = [
    { id: 'what', q: 'What is a tombolo?',
      opts: ['A bar of sand joining an island to the land', 'A deep hole far down in the floor of the ocean', 'A kind of seashell'], right: 0,
      why: 'A tombolo is a bar of sand that joins an island to the mainland, or two islands to each other.' },
    { id: 'lagoon', q: 'What can a spit leave behind it if it grows right across a bay?',
      opts: ['A lagoon', 'A volcano', 'A glacier'], right: 0,
      why: 'A spit that grows long enough can cut a bay off from the ocean, making a lagoon.' },
    { id: 'moves', q: 'What keeps the sand on a beach moving?',
      opts: ['Waves, tides and currents', 'Earthquakes under the sea floor', 'The Moon\u2019s light'], right: 0,
      why: 'Waves, tides and currents keep a beach\u2019s sand on the move, so it can change every day.' },
    { id: 'padre', q: 'Where is the longest stretch of undeveloped barrier island in the world?',
      opts: ['Padre Island, in Texas', 'Cape Cod', 'Sandy Hook'], right: 0,
      why: 'Padre Island National Seashore, in Texas, has 70 miles of wild, protected coast.' },
    { id: 'shells', q: 'What is St Ninian\u2019s tombolo, in Shetland, made of?',
      opts: ['Golden shell sand', 'Ice', 'Black lava rock'], right: 0,
      why: 'It is 500 m of golden shell sand, the largest active shell sand tombolo in the UK.' },
    { id: 'shelter', q: 'What do barrier islands do for the mainland behind them?',
      opts: ['Shelter it from the waves', 'Make it warmer', 'Pull it out to sea'], right: 0,
      why: 'Barrier islands protect the mainland behind them from the waves.' },
    { id: 'light', q: 'Why did Sandy Hook\u2019s lighthouse end up far from the tip?',
      opts: ['The spit grew longer', 'The lighthouse was carried inland', 'The sea froze over'], right: 0,
      why: 'Sand drifting north made the spit longer, so its tip moved far from the lighthouse.' },
    { id: 'bend', q: 'What makes sand pile up behind an island, to start a tombolo?',
      opts: ['Waves bending round the island', 'Snow melting on it', 'Birds dropping shells'], right: 0,
      why: 'The island bends the waves round it, and the slower water behind it drops its sand.' }
  ];
  GG.SANDCOAST_FACTS = [
    'A beach is the part of the shore where sand is on the move, carried by waves, tides and currents, so a beach can change every day.',
    'Short beaches tucked between rocky headlands are called pocket beaches. On some in California, winter waves push the sand to one end, and summer waves push it back.',
    'A spit is a ridge of sand that grows out from the land, made of sand stirred up by waves and carried along by currents. If it grows long enough, it can cut a bay off from the sea and make a lagoon.',
    'Cape Cod, in Massachusetts, ends in a spit at Provincetown.',
    'Sandy Hook, in New Jersey, is a spit about 10 km long, and its sand drifts north. In 1764 its lighthouse stood about 150 m from the tip; by 1864 the tip was 1.2 km away.',
    'Barrier islands are long islands of sand along a coast, which protect the mainland behind them. They are one of the most common sights on the Atlantic coast of the USA.',
    'Padre Island National Seashore, in Texas, is the longest stretch of undeveloped barrier island in the world, with 70 miles (about 113 km) of protected coast.',
    'On Assateague, a barrier island, powerful storms can reshape the island in hours, as waves wash over it from the ocean to the bay. Bands of wild horses live there.',
    'A tombolo is a bar of sand that joins an island to the mainland, or two islands to each other. The island bends the waves round it, and the slower water behind it drops its sand.',
    'In Shetland, 500 m of golden shell sand joins St Ninian\u2019s Isle to the mainland: the largest active shell sand tombolo in the UK, which the sea rarely covers.'
  ];

  /* ---------- drawing helpers ---------- */
  var TAU = Math.PI * 2, GOLD = '#ffd84a', SAND = '#e6cf94', SEA = '#2f6a9a', SEA2 = '#4f8ab8', LAND = '#5a8048', ROCK = '#7a7268';
  var LOOK = {
    moving: '#a8d4f0', pocket: SEA, swing: SEA, light: SEA, capecod: SEA, lagoon: SEA,
    padre: SEA, horses: '#a8d0ec', storm: '#56687a', joined: SEA, superior: '#3a7aa8', shells: '#3f86b8'
  };
  function poly(c, col, P) { c.fillStyle = col; c.beginPath(); c.moveTo(P[0], P[1]); for (var i = 2; i < P.length; i += 2) c.lineTo(P[i], P[i + 1]); c.closePath(); c.fill(); }
  function waveLines(c, x0, y0, x1, n, col) {
    nib(c, col || 'rgba(255,255,255,0.55)', 2);
    for (var i = 0; i < n; i++) {
      var y = y0 + i * 16, x = x0 + (i % 2) * 14;
      c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + 8, y - 5, x + 16, y); c.quadraticCurveTo(x + 24, y + 5, x + 32, y); c.stroke();
      if (x + 70 < x1) { c.beginPath(); c.moveTo(x + 46, y + 8); c.quadraticCurveTo(x + 54, y + 3, x + 62, y + 8); c.stroke(); }
    }
  }
  function tree(c, x, y, s) { c.fillStyle = '#2e5a32'; c.beginPath(); c.moveTo(x - 5 * s, y); c.lineTo(x, y - 12 * s); c.lineTo(x + 5 * s, y); c.closePath(); c.fill(); }
  function arrow(c, x1, y1, x2, y2, col, w) {
    nib(c, col, w || 3); sline(c, x1, y1, x2, y2);
    var a = Math.atan2(y2 - y1, x2 - x1), L = 8;
    c.fillStyle = col; c.beginPath(); c.moveTo(x2 + Math.cos(a) * 2, y2 + Math.sin(a) * 2); c.lineTo(x2 - Math.cos(a - 0.5) * L, y2 - Math.sin(a - 0.5) * L); c.lineTo(x2 - Math.cos(a + 0.5) * L, y2 - Math.sin(a + 0.5) * L); c.closePath(); c.fill();
  }
  function horse(c, x, y, s, col) {
    nib(c, col, 2.6 * s);
    sline(c, x - 10 * s, y - 10 * s, x - 11 * s, y); sline(c, x - 6 * s, y - 10 * s, x - 5 * s, y); sline(c, x + 7 * s, y - 10 * s, x + 6 * s, y); sline(c, x + 11 * s, y - 10 * s, x + 12 * s, y);
    c.fillStyle = col; ell(c, x, y - 13 * s, 14 * s, 6 * s);
    c.beginPath(); c.moveTo(x + 8 * s, y - 17 * s); c.lineTo(x + 15 * s, y - 27 * s); c.lineTo(x + 21 * s, y - 25 * s); c.lineTo(x + 15 * s, y - 12 * s); c.closePath(); c.fill();
    c.beginPath(); c.moveTo(x + 14 * s, y - 29 * s); c.lineTo(x + 19 * s, y - 29 * s); c.lineTo(x + 29 * s, y - 20 * s); c.lineTo(x + 26 * s, y - 16 * s); c.lineTo(x + 17 * s, y - 22 * s); c.closePath(); c.fill();
    c.beginPath(); c.moveTo(x + 15 * s, y - 30 * s); c.lineTo(x + 14 * s, y - 34 * s); c.lineTo(x + 18 * s, y - 30 * s); c.closePath(); c.fill();
    nib(c, col, 2 * s); c.beginPath(); c.moveTo(x - 14 * s, y - 15 * s); c.quadraticCurveTo(x - 20 * s, y - 10 * s, x - 18 * s, y - 2 * s); c.stroke();
    nib(c, '#3a2414', 2.2 * s); c.beginPath(); c.moveTo(x + 15 * s, y - 29 * s); c.lineTo(x + 11 * s, y - 22 * s); c.lineTo(x + 8 * s, y - 16 * s); c.stroke();
  }
  function lighthouse(c, x, y, s) {
    poly(c, '#f4f0e6', [x - 5 * s, y, x - 3 * s, y - 22 * s, x + 3 * s, y - 22 * s, x + 5 * s, y]);
    rect(c, '#c84a3a', x - 4.2 * s, y - 14 * s, 8.4 * s, 4 * s);
    rect(c, '#30343a', x - 4 * s, y - 27 * s, 8 * s, 5 * s);
    c.fillStyle = '#ffe680'; circ(c, x, y - 24.5 * s, 2.2 * s);
  }
  function shell(c, x, y, r, col) {
    c.fillStyle = col; c.beginPath(); c.arc(x, y, r, Math.PI, 0); c.lineTo(x, y + r * 0.5); c.closePath(); c.fill();
    nib(c, 'rgba(0,0,0,0.25)', 1); for (var j = -2; j <= 2; j++) sline(c, x, y + r * 0.4, x + j * r * 0.4, y - r * 0.8);
  }

  /* ---------- the pictures on the left, painted once ---------- */
  function paintThing(c, id) {
    c.lineCap = 'round'; c.lineJoin = 'round';
    c.save(); c.beginPath(); c.rect(18, 54, 184, 248); c.clip();
    c.fillStyle = LOOK[id]; c.fillRect(18, 54, 184, 248);
    var i, x, y;
    if (id === 'moving') {
      /* a beach from the side: sky, sea, waves running up the sand, and sand swept along */
      c.fillStyle = SEA; c.fillRect(18, 150, 184, 60);
      c.fillStyle = SAND; c.beginPath(); c.moveTo(18, 214); c.quadraticCurveTo(110, 196, 202, 206); c.lineTo(202, 302); c.lineTo(18, 302); c.closePath(); c.fill();
      c.fillStyle = 'rgba(255,255,255,0.85)'; c.beginPath(); c.moveTo(18, 214); c.quadraticCurveTo(110, 196, 202, 206); c.lineTo(202, 214); c.quadraticCurveTo(110, 206, 18, 222); c.closePath(); c.fill();
      waveLines(c, 30, 166, 190, 3);
      c.fillStyle = '#c8ad6e'; for (i = 0; i < 14; i++) circ(c, 40 + i * 11, 244 + (i % 3) * 7, 2);
      arrow(c, 50, 272, 150, 272, '#8a6a3a', 3);
      c.fillStyle = '#f8f0a8'; circ(c, 170, 90, 16);
    } else if (id === 'pocket' || id === 'swing') {
      /* from above: two rocky headlands, and a little crescent of sand between them */
      c.fillStyle = LAND; c.fillRect(18, 54, 184, 92);
      poly(c, ROCK, [18, 140, 70, 146, 66, 182, 46, 214, 18, 222]);
      poly(c, ROCK, [202, 140, 150, 146, 154, 182, 174, 214, 202, 222]);
      c.fillStyle = 'rgba(0,0,0,0.18)'; for (i = 0; i < 3; i++) { circ(c, 32 + (i % 2) * 12, 162 + i * 20, 5); circ(c, 188 - (i % 2) * 12, 162 + i * 20, 5); }
      if (id === 'pocket') {
        c.fillStyle = SAND; c.beginPath(); c.moveTo(66, 146); c.quadraticCurveTo(110, 200, 154, 146); c.closePath(); c.fill();
      } else {
        /* winter waves have pushed the sand to one end */
        c.fillStyle = SAND; c.beginPath(); c.moveTo(66, 146); c.quadraticCurveTo(92, 216, 132, 160); c.quadraticCurveTo(144, 150, 154, 146); c.closePath(); c.fill();
        c.fillStyle = 'rgba(230,207,148,0.35)'; c.beginPath(); c.moveTo(66, 146); c.quadraticCurveTo(128, 214, 154, 146); c.closePath(); c.fill();
        nib(c, '#fff', 3); c.beginPath(); c.arc(110, 196, 46, Math.PI * 0.2, Math.PI * 0.8); c.stroke();
        c.fillStyle = '#fff'; c.beginPath(); c.moveTo(72, 226); c.lineTo(84, 222); c.lineTo(80, 234); c.closePath(); c.fill();
        c.beginPath(); c.moveTo(148, 226); c.lineTo(136, 222); c.lineTo(140, 234); c.closePath(); c.fill();
      }
      waveLines(c, 84, 246, 140, 3);
    } else if (id === 'light') {
      /* from above: a long spit pointing north, the old tip and the lighthouse far behind */
      c.fillStyle = LAND; c.fillRect(18, 272, 184, 30);
      c.fillStyle = SAND; c.beginPath(); c.moveTo(96, 302); c.lineTo(92, 120); c.quadraticCurveTo(96, 76, 122, 70); c.quadraticCurveTo(110, 90, 112, 120); c.lineTo(120, 302); c.closePath(); c.fill();
      nib(c, '#fff', 2); c.setLineDash([5, 5]); sline(c, 70, 230, 140, 230); c.setLineDash([]);
      lighthouse(c, 106, 250, 1.1);
      arrow(c, 150, 260, 150, 110, '#fff', 3);
      waveLines(c, 140, 130, 200, 3);
    } else if (id === 'capecod') {
      /* from above: the arm of Cape Cod, ending in a curl of sand */
      c.fillStyle = LAND;
      c.beginPath(); c.moveTo(18, 250); c.lineTo(110, 250); c.quadraticCurveTo(150, 248, 156, 200); c.lineTo(156, 130); c.quadraticCurveTo(154, 100, 136, 92); c.lineTo(132, 104); c.quadraticCurveTo(142, 112, 140, 130); c.lineTo(140, 196); c.quadraticCurveTo(136, 232, 100, 232); c.lineTo(18, 232); c.closePath(); c.fill();
      c.fillStyle = SAND; c.beginPath(); c.moveTo(136, 92); c.quadraticCurveTo(110, 78, 94, 96); c.quadraticCurveTo(108, 92, 132, 104); c.closePath(); c.fill();
      nib(c, SAND, 3); c.beginPath(); c.moveTo(156, 130); c.lineTo(156, 200); c.quadraticCurveTo(150, 248, 110, 250); c.stroke();
      waveLines(c, 160, 140, 200, 4);
      c.fillStyle = LAND; c.fillRect(18, 250, 184, 52);
    } else if (id === 'lagoon') {
      /* from above: a spit grown nearly right across a bay, with calm water behind */
      c.fillStyle = LAND; c.beginPath(); c.moveTo(18, 54); c.lineTo(80, 54); c.quadraticCurveTo(40, 150, 80, 302); c.lineTo(18, 302); c.closePath(); c.fill();
      c.fillStyle = SEA2; c.beginPath(); c.moveTo(80, 70); c.quadraticCurveTo(46, 170, 80, 290); c.lineTo(110, 290); c.lineTo(116, 70); c.closePath(); c.fill();
      c.fillStyle = SAND; c.beginPath(); c.moveTo(70, 64); c.quadraticCurveTo(118, 70, 118, 120); c.lineTo(116, 262); c.lineTo(108, 262); c.lineTo(108, 120); c.quadraticCurveTo(106, 80, 70, 76); c.closePath(); c.fill();
      c.fillStyle = LAND; poly(c, LAND, [70, 280, 110, 284, 112, 302, 70, 302]);
      waveLines(c, 128, 110, 200, 7);
    } else if (id === 'padre') {
      /* from above: a long, thin island running the whole length of the picture, a lagoon behind it */
      c.fillStyle = LAND; c.fillRect(18, 54, 40, 248);
      c.fillStyle = SEA2; c.fillRect(58, 54, 52, 248);
      c.fillStyle = SAND; c.beginPath(); c.moveTo(110, 54); c.quadraticCurveTo(102, 180, 112, 302); c.lineTo(134, 302); c.quadraticCurveTo(124, 180, 132, 54); c.closePath(); c.fill();
      c.fillStyle = '#9ab070'; for (i = 0; i < 10; i++) ell(c, 116 + (i % 2) * 3, 66 + i * 24, 4, 8);
      waveLines(c, 140, 70, 200, 14);
    } else if (id === 'horses') {
      /* wild horses on the dunes of a long, sandy island, the sea behind */
      c.fillStyle = SEA; c.fillRect(18, 180, 184, 30);
      c.fillStyle = SAND; c.beginPath(); c.moveTo(18, 214); c.quadraticCurveTo(70, 196, 110, 212); c.quadraticCurveTo(150, 196, 202, 210); c.lineTo(202, 302); c.lineTo(18, 302); c.closePath(); c.fill();
      nib(c, '#7a9a50', 2); for (i = 0; i < 9; i++) { x = 26 + i * 20; sline(c, x, 222, x - 3, 210); sline(c, x, 222, x + 4, 211); }
      horse(c, 80, 270, 1.6, '#7a4a2a');
      horse(c, 150, 262, 1.1, '#5a3a22');
    } else if (id === 'storm') {
      /* side view: a stormy ocean on the left, a low island of sand, the calm bay behind it; a wave washes right over */
      c.fillStyle = '#2a3a4a'; for (i = 0; i < 5; i++) ell(c, 40 + i * 40, 80 + (i % 2) * 10, 34, 16);
      c.fillStyle = '#24507a'; c.fillRect(18, 236, 90, 66);
      c.fillStyle = SEA2; c.fillRect(110, 240, 92, 62);
      c.fillStyle = '#c8b078'; c.fillRect(18, 286, 184, 16);
      c.fillStyle = SAND; c.beginPath(); c.moveTo(58, 302); c.lineTo(66, 250); c.quadraticCurveTo(110, 214, 154, 250); c.lineTo(162, 302); c.closePath(); c.fill();
      nib(c, '#7a9a50', 2); for (i = 0; i < 5; i++) { x = 92 + i * 9; sline(c, x, 230 + Math.abs(i - 2) * 3, x - 2, 220 + Math.abs(i - 2) * 3); }
      c.fillStyle = 'rgba(255,255,255,0.88)'; c.beginPath(); c.moveTo(18, 238); c.quadraticCurveTo(40, 196, 80, 200); c.quadraticCurveTo(100, 202, 106, 214); c.quadraticCurveTo(88, 206, 76, 214); c.quadraticCurveTo(56, 226, 48, 240); c.closePath(); c.fill();
      arrow(c, 70, 208, 176, 232, '#fff', 3); arrow(c, 60, 226, 168, 252, 'rgba(255,255,255,0.75)', 2.4);
    } else if (id === 'joined' || id === 'superior' || id === 'shells') {
      /* from above: the mainland down the left, a rocky island out to the right, and a bar of sand between them */
      var sup = id === 'superior', gr = sup ? '#3e6e3a' : LAND, cy = 178, isx = 150;
      c.fillStyle = gr; c.beginPath(); c.moveTo(18, 54); c.lineTo(56, 54); c.quadraticCurveTo(70, 120, 60, 178); c.quadraticCurveTo(52, 240, 64, 302); c.lineTo(18, 302); c.closePath(); c.fill();
      nib(c, 'rgba(255,255,255,0.55)', 2);
      if (id === 'joined') {
        for (i = 0; i < 3; i++) { c.beginPath(); c.arc(isx, cy, 46 + i * 12, -Math.PI * 0.42, Math.PI * 0.42); c.stroke(); }
        for (i = 0; i < 3; i++) { c.beginPath(); c.arc(isx - 40, cy - 66, 24 + i * 12, Math.PI * 0.25, Math.PI * 0.75); c.stroke(); c.beginPath(); c.arc(isx - 40, cy + 66, 24 + i * 12, -Math.PI * 0.75, -Math.PI * 0.25); c.stroke(); }
      } else { waveLines(c, 150, 90, 200, 2); waveLines(c, 150, 250, 200, 2); }
      var wE = id === 'shells' ? 30 : 26, wI = id === 'shells' ? 24 : 20, wM = id === 'shells' ? 13 : 10;
      c.fillStyle = id === 'shells' ? '#f0d070' : SAND; c.beginPath(); c.moveTo(56, cy - wE); c.quadraticCurveTo(96, cy - wM * 2 + wE * 0.2, isx - 20, cy - wI); c.lineTo(isx - 20, cy + wI); c.quadraticCurveTo(96, cy + wM * 2 - wE * 0.2, 56, cy + wE); c.closePath(); c.fill();
      if (id === 'shells') { var SH = ['#fff4d8', '#f4c8a0', '#e8a888']; for (i = 0; i < 8; i++) shell(c, 72 + (i % 4) * 14, cy - 6 + Math.floor(i / 4) * 14, 5, SH[i % 3]); }
      c.fillStyle = ROCK; c.beginPath(); c.moveTo(isx - 28, cy - 30); c.lineTo(isx + 4, cy - 44); c.lineTo(isx + 30, cy - 26); c.lineTo(isx + 34, cy + 8); c.lineTo(isx + 20, cy + 38); c.lineTo(isx - 10, cy + 42); c.lineTo(isx - 30, cy + 20); c.closePath(); c.fill();
      c.fillStyle = gr; c.beginPath(); c.moveTo(isx - 22, cy - 26); c.lineTo(isx + 2, cy - 38); c.lineTo(isx + 24, cy - 22); c.lineTo(isx + 28, cy + 6); c.lineTo(isx + 16, cy + 32); c.lineTo(isx - 8, cy + 36); c.lineTo(isx - 24, cy + 16); c.closePath(); c.fill();
      if (sup) { for (i = 0; i < 6; i++) tree(c, isx - 12 + (i % 3) * 14, cy - 10 + Math.floor(i / 3) * 22, 1.2); for (i = 0; i < 7; i++) tree(c, 30 + (i % 2) * 12, 80 + i * 32, 1.2); }
      else { c.fillStyle = '#4a6a3a'; ell(c, isx - 4, cy - 8, 12, 10); }
    }
    c.restore();
  }

  /* ---------- the board on the right: a sandy coast from above ---------- */
  var BG = '#0f2232';
  var IX = { beach: 238, spit: 284, barrier: 330, tomb: 376 }, IY = 86;
  /* the shapes on the board, drawn as paths, so one can be lit gold */
  function shapePath(c, k) {
    c.beginPath();
    if (k === 'spit') { c.moveTo(262, 142); c.lineTo(322, 144); c.quadraticCurveTo(342, 148, 340, 166); c.quadraticCurveTo(334, 156, 320, 152); c.lineTo(262, 152); c.closePath(); }
    else if (k === 'barrier') { c.moveTo(292, 172); c.quadraticCurveTo(300, 200, 298, 226); c.lineTo(306, 226); c.quadraticCurveTo(310, 200, 300, 172); c.closePath(); }
    else if (k === 'beach') { c.moveTo(250, 228); c.quadraticCurveTo(270, 234, 270, 254); c.lineTo(260, 254); c.quadraticCurveTo(258, 242, 246, 238); c.closePath(); }
    else { c.moveTo(286, 258); c.quadraticCurveTo(318, 248, 340, 248); c.lineTo(340, 256); c.quadraticCurveTo(318, 256, 286, 266); c.closePath(); }
  }
  var MID = { spit: [306, 150], barrier: [302, 200], beach: [258, 240], tomb: [318, 254] };
  function board(c, C, e, t) {
    GG.dr.signs(c, SET, 'screen-sandcoast', BG, 0.6, function (e2) {
      KINDS.forEach(function (K) { sign(e2, K.id, IX[K.id], IY); });
      e2.globalAlpha = 1;
      rect(e2, SEA, 218, 136, 180, 136);
      /* the lagoon behind the barrier island */
      e2.fillStyle = SEA2; e2.beginPath(); e2.moveTo(250, 168); e2.lineTo(296, 168); e2.quadraticCurveTo(304, 200, 302, 230); e2.lineTo(250, 230); e2.closePath(); e2.fill();
      /* the mainland down the left, with a headland at the top and another at the bottom */
      e2.fillStyle = LAND; e2.beginPath(); e2.moveTo(218, 136); e2.lineTo(266, 136); e2.lineTo(266, 158); e2.quadraticCurveTo(250, 162, 250, 176); e2.lineTo(250, 226); e2.quadraticCurveTo(262, 232, 266, 252); e2.lineTo(290, 256); e2.lineTo(290, 272); e2.lineTo(218, 272); e2.closePath(); e2.fill();
      /* the island joined on */
      e2.fillStyle = LAND; circ(e2, 352, 250, 13);
      KINDS.forEach(function (K) { e2.fillStyle = SAND; shapePath(e2, K.id); e2.fill(); });
      nib(e2, 'rgba(255,255,255,0.4)', 1.5);
      for (var i = 0; i < 4; i++) { var y = 178 + i * 14; e2.beginPath(); e2.moveTo(330 + (i % 2) * 10, y); e2.quadraticCurveTo(338 + (i % 2) * 10, y - 4, 346 + (i % 2) * 10, y); e2.stroke(); }
    });
    if (e <= 0) return;
    var k = C.k, g = ease(clamp((e - 0.05) / 0.4, 0, 1)), d = clamp((e - 0.5) / 0.3, 0, 1), m = MID[k];
    c.globalAlpha = clamp(e * 3, 0, 1); nib(c, GOLD, 3); c.beginPath(); c.arc(IX[k], IY, 17, 0, TAU); c.stroke();
    c.globalAlpha = g;
    c.fillStyle = 'rgba(255,216,74,0.18)'; circ(c, m[0], m[1], 22 + 2 * Math.sin(t * 3));
    c.fillStyle = GOLD; shapePath(c, k); c.fill();
    nib(c, '#fff6c0', 1.5); shapePath(c, k); c.stroke();
    c.globalAlpha = d;
    c.font = '800 15px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
    c.fillStyle = GOLD; c.fillText(SAY[k], 308, 288);
    c.fillStyle = '#f4efe6'; c.fillText(kindOf(k).name, 308, 122);
    c.globalAlpha = 1;
  }
  var SAY = { beach: 'sand on the move', spit: 'growing out to sea', barrier: 'shelters the coast', tomb: 'ties an island on' };

  /* the key at the side: a little map of each */
  function sign(c, k, x, y, gold) {
    c.fillStyle = SEA; circ(c, x, y, 15);
    c.save(); c.beginPath(); c.arc(x, y, 14, 0, TAU); c.clip();
    var s = gold ? GOLD : SAND;
    if (k === 'beach') { c.fillStyle = LAND; c.fillRect(x - 16, y + 4, 32, 14); c.fillStyle = s; c.beginPath(); c.moveTo(x - 14, y + 5); c.quadraticCurveTo(x, y - 6, x + 14, y + 5); c.closePath(); c.fill(); }
    else if (k === 'spit') { c.fillStyle = LAND; c.fillRect(x - 16, y - 16, 10, 32); nib(c, s, 4); c.beginPath(); c.moveTo(x - 7, y - 4); c.lineTo(x + 6, y - 4); c.quadraticCurveTo(x + 11, y - 2, x + 10, y + 6); c.stroke(); }
    else if (k === 'barrier') { c.fillStyle = LAND; c.fillRect(x - 16, y - 16, 9, 32); c.fillStyle = SEA2; c.fillRect(x - 7, y - 16, 8, 32); nib(c, s, 4); sline(c, x + 3, y - 12, x + 4, y + 12); }
    else { c.fillStyle = LAND; c.fillRect(x - 16, y + 7, 32, 10); circ(c, x, y - 5, 5); nib(c, s, 4); sline(c, x, y, x, y + 8); }
    c.restore();
  }
  function icon(c, id, x, y) {
    rect(c, BG, x - 16, y - 16, 32, 32);
    sign(c, id, x, y);
  }
  var effect = GG.dr.keyFx('Which one?', KINDS, icon, [430, 156, 456, 528, 110, [140, 48, 44, 15, 'name', 1]]);

  /* ------------------------------------------------------------------ */
  var SET = GG.SandCoast = GG.dr.kit('sandcoast', CARDS, KINDS, QS, RUN, HOLD, PER_DAY), order = SET.order, cardOf = SET.cardOf, kindOf = SET.kindOf;
  GG.pickTable(SET, {
    key: 'sandcoast', pre: 'zc', per: PER_DAY, order: order, qs: QS, facts: GG.SANDCOAST_FACTS, next: 'nextCard',
    intro: 'Waves, tides and currents carry sand along the coast and pile it up in shapes: beaches, spits, barrier islands and tombolos.',
    q: 'Which sandy shape is the card about?',
    run: 'Watch the board\u2026', more: 'And a question about sandy coasts:',
    at: 'the sandy coast board'
  });
  GG.tableBase(SET, { label: ['SANDY COASTS', 'sandy coast board'], prompt: ['Tap to look at the coast', 'Tap to look at today\u2019s coast cards'], spot: [234, -300, -1180, 13, true, 2], key: 'sandcoast', pre: 'zc', hint: 'Near here there is a sandy coast board. Is each card about a beach, a spit, a barrier island or a tombolo?', wait: WAIT, qs: QS, cw: CW, ch: CH,
    /* a little dark board on a stand, with a curl of sand on it. Painted once */
    sprite: [50, 54, function (c) {
      GG.dr.stand(c);
      c.fillStyle = SEA; c.fillRect(-18, -46, 36, 30);
      c.fillStyle = LAND; c.fillRect(-18, -46, 10, 30);
      nib(c, SAND, 4); c.beginPath(); c.moveTo(-8, -36); c.lineTo(6, -36); c.quadraticCurveTo(12, -34, 11, -24); c.stroke();
    }], draw: ['zc-stage', GG.dr.scene(SET, 'screen-sandcoast', BG, '#f4efe6', '#f8f4ec', '#f4efe6', paintThing, board, label, SAY), effect, cardOf, order, kindOf, RUN, HOLD, 508, true] });
})(window.GG = window.GG || {});
