/* Guin's Garden - v1.310: Blue whale, humpback, orca or beluga?

   A whale board: on the left of the card, a picture about one of four
   whales, like the biggest animal ever with a diver beside it, a tail
   lifted out of the sea, a family swimming together or a white whale
   under the Arctic ice; on the right, a dark blue sea with the four drawn
   to the same scale, from the blue whale down to the beluga. Each day
   three cards come up, one at a time, out of twelve, and she says which
   whale the card is about: a blue whale, a humpback, an orca or a beluga.
   Then that whale lights up in gold, with how long it can grow. The sea
   life and mammal boards have a whale or two, but no table tells the
   whales apart.
   Every fact was checked (December 2026):
   - NOAA Fisheries, "Blue whale": the largest animals ever to live on our
     planet; up to 110 feet; mottled blue-gray, which looks light blue
     under water, hence the name; among the loudest animals on the planet;
     found in all oceans except the Arctic; lifespan around 80 to 90 years.
   - NOAA Fisheries, "Fun facts about wonderful whales": the loudest sound
     ever recorded from an animal was made by a blue whale; the humpback
     reaches about 60 feet, is the whale most often photographed breaching,
     is called the singing whale, and a male's song changes from year to
     year.
   - NOAA Fisheries, "10 wonderful whale facts": male humpbacks sing complex
     songs in winter breeding areas; killer whales travel in groups centred
     on the mother; belugas' whistles, clicks and chirps earned them the
     name canaries of the sea.
   - NOAA Fisheries, "Humpback whale": up to about 60 feet; its long
     pectoral fins gave it the name Megaptera, big-winged; the fluke
     patterns are unique to each animal and used like fingerprints; one of
     the longest migrations of any mammal, some swimming 5,000 miles.
   - NOAA Fisheries, "Killer whale": the largest member of the dolphin
     family; up to 32 feet; mostly black on top with white undersides and
     white patches near the eyes, and a gray or white saddle patch behind
     the dorsal fin; pods of mother-related whales; calls learned and passed
     on, which serve as family badges; found in every ocean.
   - NOAA Fisheries, "Beluga whale": up to 16 feet; dark gray as calves,
     white when grown; neck vertebrae not fused, so they can nod and turn
     their heads; canaries of the sea for their whistles, squeals, moos,
     chirps and clicks; a tough dorsal ridge instead of a dorsal fin, for
     swimming under ice floes; they live in the Arctic Ocean and nearby
     seas.
   Sparkles: 1 for each day's three, 1 more when all three were right, and
   1 for each of eight questions answered (one a day, after the three).
   Saved: Save.data.whales = { days, right (days with all three right),
   best, day, got (that day's answers: card id -> kind id), gotDay, q,
   qDay, qId, hinted }. */
(function (GG) {
  'use strict';
  var label = GG.dr.pillFn('rgba(12,28,46,0.84)');
  var rect = GG.dr.rect, nib = GG.dr.nib, sline = GG.dr.sline;
  var clamp = GG.dr.clamp, ease = GG.dr.ease, circ = GG.dr.circ, ell = GG.dr.ell;
  var WAIT = 7155;
  var CW = 600, CH = 400;
  var PER_DAY = 3;
  var KINDS = [
    { id: 'blue', name: 'Blue whale', short: 'Blue whale', secret: 'Biggest of all' },
    { id: 'hump', name: 'Humpback', short: 'Humpback', secret: 'Long flippers' },
    { id: 'orca', name: 'Orca', short: 'Orca', secret: 'Black and white' },
    { id: 'beluga', name: 'Beluga', short: 'Beluga', secret: 'White and chatty' }
  ];
  var CARDS = [
    { id: 'biggest', k: 'blue', name: 'Biggest animal ever', ask: 'It is the largest animal ever to live on our planet, and can grow up to 110 feet (about 33 m) long.',
      says: 'Blue whale! Blue whales are the largest animals ever to live on Earth.' },
    { id: 'loud', k: 'blue', name: 'The loudest animal', ask: 'The loudest sound ever recorded from an animal came from one of these.',
      says: 'Blue whale! The loudest sound ever recorded from an animal came from a blue whale.' },
    { id: 'name', k: 'blue', name: 'Named for its colour', ask: 'Its mottled grey skin looks a pale sky colour under the water, which is how it got its name.',
      says: 'Blue whale! Its mottled blue-grey skin looks light blue under water.' },
    { id: 'singer', k: 'hump', name: 'The singing whale', ask: 'The males sing long, complex songs in the warm waters where they breed in winter, and the songs change from year to year.',
      says: 'Humpback! It is called the singing whale, and the males\u2019 songs change from year to year.' },
    { id: 'wings', k: 'hump', name: 'Big wings', ask: 'Its scientific name, Megaptera, means big-winged, for its very long front flippers.',
      says: 'Humpback! Its long flippers gave it the name Megaptera, big-winged.' },
    { id: 'tail', k: 'hump', name: 'Tail fingerprints', ask: 'The pattern under each one\u2019s tail is different, so scientists use it like a fingerprint to tell them apart.',
      says: 'Humpback! The pattern on each humpback\u2019s tail is its own.' },
    { id: 'dolphin', k: 'orca', name: 'Biggest dolphin', ask: 'Although it is often called a whale, it is the largest member of the dolphin family.',
      says: 'Orca! The orca, or killer whale, is the largest member of the dolphin family.' },
    { id: 'badges', k: 'orca', name: 'Family call badges', ask: 'Each family group makes calls of its own, learned from each other, that work like a family badge.',
      says: 'Orca! An orca family\u2019s own calls work like a family badge.' },
    { id: 'patch', k: 'orca', name: 'White eye patches', ask: 'It is mostly black on top and white underneath, with white patches near its eyes.',
      says: 'Orca! Orcas are black on top, white underneath, with white patches near the eyes.' },
    { id: 'canary', k: 'beluga', name: 'Canary of the sea', ask: 'It is called the canary of the sea, for its whistles, squeals, moos, chirps and clicks.',
      says: 'Beluga! Belugas are called canaries of the sea for all the sounds they make.' },
    { id: 'nod', k: 'beluga', name: 'It can nod', ask: 'Unlike other whales and dolphins, the bones in its neck are not joined together, so it can nod and turn its head.',
      says: 'Beluga! A beluga\u2019s neck bones are not joined, so it can nod and turn its head.' },
    { id: 'ice', k: 'beluga', name: 'Under the Arctic ice', ask: 'It has no fin on its back, only a tough ridge, so it swims easily under the Arctic ice.',
      says: 'Beluga! A tough ridge, instead of a fin on its back, helps it swim under ice.' }
  ];
  var RUN = 3.6, HOLD = 2.4;
  var QS = [
    { id: 'big', q: 'Which is the largest animal ever to live on Earth?',
      opts: ['The blue whale', 'The African elephant', 'Tyrannosaurus rex'], right: 0,
      why: 'Blue whales are the largest animals ever to live on our planet, up to 110 feet (about 33 m) long.' },
    { id: 'family', q: 'Which family is the orca the largest member of?',
      opts: ['The dolphin family', 'The shark family', 'The seal family'], right: 0,
      why: 'The orca, or killer whale, is the largest member of the dolphin family.' },
    { id: 'canary', q: 'Why are belugas called the canaries of the sea?',
      opts: ['They make so many different sounds', 'They are bright yellow', 'They live in trees'], right: 0,
      why: 'Belugas make many different sounds: whistles, squeals, moos, chirps and clicks.' },
    { id: 'wings', q: 'What does Megaptera, the humpback\u2019s scientific name, mean?',
      opts: ['Big-winged', 'Deep diver', 'Long-tailed swimmer'], right: 0,
      why: 'Megaptera means big-winged, for the humpback\u2019s long front flippers.' },
    { id: 'tail', q: 'How do scientists tell one humpback from another?',
      opts: ['By the pattern under its tail', 'By its height', 'By the colour of its eyes'], right: 0,
      why: 'The pattern under each humpback\u2019s tail is its own, and scientists use it like a fingerprint.' },
    { id: 'ice', q: 'Why can a beluga swim easily under ice?',
      opts: ['It has a low ridge instead of a fin on its back', 'It has wheels', 'It glows in the dark'], right: 0,
      why: 'A beluga has a tough ridge instead of a fin on its back, so it slips easily under ice floes.' },
    { id: 'arctic', q: 'In which ocean are there no blue whales?',
      opts: ['The Arctic Ocean', 'The Pacific Ocean', 'The Indian Ocean'], right: 0,
      why: 'Blue whales are found in every ocean except the Arctic.' },
    { id: 'badge', q: 'What do an orca family\u2019s own calls work like?',
      opts: ['A family badge', 'A secret map', 'An alarm clock'], right: 0,
      why: 'An orca family\u2019s calls are learned from each other and work like a family badge.' }
  ];
  GG.WHALE_FACTS = [
    'Blue whales are the largest animals ever to live on our planet. They can grow up to 110 feet (about 33 m) long.',
    'A blue whale\u2019s mottled blue-grey skin looks light blue under the water, which is how it got its name. Blue whales live in every ocean except the Arctic, and can live for about 80 to 90 years.',
    'Blue whales are among the loudest animals on the planet, and the loudest sound ever recorded from an animal came from one.',
    'Male humpback whales sing long, complex songs in their winter breeding waters, and the songs change from year to year.',
    'The humpback\u2019s scientific name, Megaptera, means big-winged, for its long front flippers. It is the whale most often seen leaping out of the water, which is called breaching.',
    'Humpbacks have one of the longest migrations of any mammal on the planet: some swim 5,000 miles. The pattern under each one\u2019s tail is its own, like a fingerprint.',
    'The orca, or killer whale, is the largest member of the dolphin family, up to 32 feet (about 10 m) long. It lives in every ocean in the world.',
    'Orcas are mostly black on top and white underneath, with white patches near their eyes and a grey or white saddle patch behind the fin on their back.',
    'Orcas live in family groups centred on the mothers. Each group\u2019s calls are learned from each other and work like a family badge.',
    'Belugas are called the canaries of the sea for their whistles, squeals, moos, chirps and clicks. Their neck bones are not joined together, so they can nod and turn their heads.',
    'Belugas are dark grey as calves and turn white as they grow up. They live in the Arctic Ocean and nearby seas, and have a tough ridge instead of a fin on their back, which helps them swim under ice.'
  ];

  /* ---------- drawing helpers ---------- */
  var TAU = Math.PI * 2, GOLD = '#ffd84a';
  var COL = { blue: '#6a88a8', hump: '#3a4450', orca: '#15181c', beluga: '#eef2f2', dol: '#8a98a6' };
  /* one whale seen from the side, facing right, its tail at x, its middle at y, L long */
  function whale(c, k, x, y, L, gold) {
    var H = L * ({ blue: 0.13, hump: 0.2, orca: 0.22, beluga: 0.28, dol: 0.2 }[k]);
    var melon = k === 'beluga';
    c.save(); c.lineJoin = 'round'; c.lineCap = 'round';
    c.fillStyle = gold ? GOLD : COL[k];
    /* the body */
    c.beginPath();
    c.moveTo(x + L, y + H * 0.08);
    c.bezierCurveTo(x + L, y - H * (melon ? 0.75 : 0.42), x + L * 0.78, y - H * 0.52, x + L * 0.52, y - H * 0.5);
    c.bezierCurveTo(x + L * 0.3, y - H * 0.46, x + L * 0.16, y - H * 0.14, x + L * 0.07, y - H * 0.07);
    c.lineTo(x + L * 0.07, y + H * 0.05);
    c.bezierCurveTo(x + L * 0.16, y + H * 0.14, x + L * 0.3, y + H * 0.48, x + L * 0.52, y + H * 0.48);
    c.bezierCurveTo(x + L * 0.78, y + H * 0.48, x + L, y + H * 0.42, x + L, y + H * 0.08);
    c.closePath(); c.fill();
    /* the tail flukes, seen side on */
    c.beginPath(); c.moveTo(x + L * 0.09, y); c.lineTo(x - L * 0.02, y - H * 0.34); c.lineTo(x + L * 0.02, y); c.lineTo(x - L * 0.02, y + H * 0.2); c.closePath(); c.fill();
    /* a dolphin's short beak */
    if (k === 'dol') { c.beginPath(); c.moveTo(x + L * 0.96, y - H * 0.05); c.lineTo(x + L * 1.1, y + H * 0.06); c.lineTo(x + L * 0.96, y + H * 0.28); c.closePath(); c.fill(); }
    /* the fin on its back */
    if (k === 'orca') { c.beginPath(); c.moveTo(x + L * 0.44, y - H * 0.45); c.lineTo(x + L * 0.5, y - H * 1.25); c.lineTo(x + L * 0.58, y - H * 0.48); c.closePath(); c.fill(); }
    else if (k === 'blue') { c.beginPath(); c.moveTo(x + L * 0.22, y - H * 0.3); c.lineTo(x + L * 0.24, y - H * 0.55); c.lineTo(x + L * 0.28, y - H * 0.36); c.closePath(); c.fill(); }
    else if (k === 'dol') { c.beginPath(); c.moveTo(x + L * 0.42, y - H * 0.47); c.quadraticCurveTo(x + L * 0.44, y - H * 1.0, x + L * 0.36, y - H * 1.05); c.quadraticCurveTo(x + L * 0.46, y - H * 0.75, x + L * 0.56, y - H * 0.5); c.closePath(); c.fill(); }
    else if (k === 'beluga' && !gold) { nib(c, '#c8d0d0', Math.max(1, L * 0.012)); c.beginPath(); for (var r = 0; r < 5; r++) { var rx = x + L * (0.36 + r * 0.05); c.moveTo(rx, y - H * 0.47); c.lineTo(rx + L * 0.02, y - H * 0.52); } c.stroke(); }
    else if (k === 'hump') { c.beginPath(); c.moveTo(x + L * 0.3, y - H * 0.42); c.quadraticCurveTo(x + L * 0.33, y - H * 0.68, x + L * 0.37, y - H * 0.46); c.closePath(); c.fill(); }
    /* the flipper */
    if (k === 'hump') {
      c.fillStyle = gold ? '#fff2b0' : '#dde4ea';
      c.beginPath(); c.moveTo(x + L * 0.7, y + H * 0.22); c.quadraticCurveTo(x + L * 0.55, y + H * 1.3, x + L * 0.38, y + H * 1.05); c.quadraticCurveTo(x + L * 0.55, y + H * 0.9, x + L * 0.62, y + H * 0.3); c.closePath(); c.fill();
    } else {
      c.fillStyle = gold ? '#e8c030' : (k === 'beluga' ? '#d8dede' : (k === 'orca' ? '#0c0e10' : (k === 'dol' ? '#6a7886' : '#5a7898')));
      c.beginPath(); c.moveTo(x + L * 0.72, y + H * 0.28); c.quadraticCurveTo(x + L * 0.66, y + H * 0.75, x + L * 0.58, y + H * 0.72); c.quadraticCurveTo(x + L * 0.64, y + H * 0.5, x + L * 0.66, y + H * 0.3); c.closePath(); c.fill();
    }
    if (!gold) {
      if (k === 'orca') {
        c.fillStyle = '#f4f6f8';
        ell(c, x + L * 0.8, y - H * 0.14, L * 0.06, H * 0.1);
        c.beginPath(); c.moveTo(x + L * 0.98, y + H * 0.2); c.quadraticCurveTo(x + L * 0.75, y + H * 0.5, x + L * 0.45, y + H * 0.3); c.quadraticCurveTo(x + L * 0.72, y + H * 0.15, x + L * 0.98, y + H * 0.2); c.fill();
        c.fillStyle = '#8a9098'; ell(c, x + L * 0.42, y - H * 0.38, L * 0.06, H * 0.07);
      } else if (k === 'blue') {
        c.fillStyle = 'rgba(200,220,240,0.35)';
        for (var i = 0; i < 9; i++) circ(c, x + L * (0.25 + 0.07 * i), y + H * (((i * 37) % 5) / 10 - 0.2), Math.max(1, L * 0.008));
        nib(c, 'rgba(30,40,60,0.5)', Math.max(1, L * 0.004)); sline(c, x + L * 0.98, y + H * 0.12, x + L * 0.82, y + H * 0.1);
      } else if (k === 'dol') {
        c.fillStyle = '#c8d0d8'; c.beginPath(); c.moveTo(x + L * 0.95, y + H * 0.25); c.quadraticCurveTo(x + L * 0.7, y + H * 0.5, x + L * 0.4, y + H * 0.35); c.quadraticCurveTo(x + L * 0.7, y + H * 0.3, x + L * 0.95, y + H * 0.25); c.fill();
      } else if (k === 'hump') {
        c.fillStyle = '#56606c'; for (var j = 0; j < 4; j++) circ(c, x + L * (0.86 + j * 0.03), y - H * (0.28 - j * 0.04), Math.max(1, L * 0.008));
      }
      c.fillStyle = k === 'orca' ? '#15181c' : '#101418'; circ(c, x + L * 0.84, y - H * 0.02, Math.max(1, L * 0.012));
    }
    c.restore();
  }
  function bubbles(c, x, y, n) { nib(c, 'rgba(220,240,255,0.7)', 1.5); for (var i = 0; i < n; i++) { c.beginPath(); c.arc(x + (i % 2 ? 4 : -3), y - i * 12, 2 + (i % 3), 0, TAU); c.stroke(); } }
  function note(c, x, y, s, col) { c.fillStyle = col; ell(c, x, y, 5 * s, 3.6 * s); nib(c, col, 2 * s); sline(c, x + 4.5 * s, y, x + 4.5 * s, y - 16 * s); sline(c, x + 4.5 * s, y - 16 * s, x + 10 * s, y - 12 * s); }
  function rays(c) { c.fillStyle = 'rgba(255,255,255,0.06)'; for (var i = 0; i < 4; i++) { c.beginPath(); c.moveTo(40 + i * 46, 54); c.lineTo(60 + i * 46, 54); c.lineTo(30 + i * 46, 302); c.lineTo(14 + i * 46, 302); c.closePath(); c.fill(); } }

  /* ---------- the pictures on the left, painted once ---------- */
  var LOOK = { biggest: '#1a4a7a', loud: '#123a62', name: '#3a7ab0', singer: '#1e5a8a', wings: '#1a5080', tail: '#8ac4e8',
    dolphin: '#1a4a70', badges: '#14405e', patch: '#1e5070', canary: '#2a5a7a', nod: '#1e4e6a', ice: '#1a3a50' };
  function paintThing(c, id) {
    c.lineCap = 'round'; c.lineJoin = 'round';
    c.save(); c.beginPath(); c.rect(18, 54, 184, 248); c.clip();
    c.fillStyle = LOOK[id]; c.fillRect(18, 54, 184, 248);
    var i, x, y;
    if (id === 'biggest') {
      rays(c);
      whale(c, 'blue', 24, 170, 172, false);
      /* a diver, about as tall as a person is next to 110 feet of whale */
      c.fillStyle = '#ffcc40'; c.fillRect(150, 236, 9, 3); c.fillStyle = '#202830'; circ(c, 161, 237, 2);
      nib(c, '#202830', 1.5); sline(c, 150, 238, 146, 240);
      bubbles(c, 162, 228, 3);
    } else if (id === 'loud') {
      whale(c, 'blue', 20, 200, 120, false);
      nib(c, 'rgba(255,240,180,0.8)', 3);
      for (i = 0; i < 4; i++) { c.beginPath(); c.arc(140, 196, 18 + i * 16, -0.7, 0.7); c.stroke(); }
    } else if (id === 'name') {
      rays(c);
      c.fillStyle = '#7ab4dc'; c.fillRect(18, 54, 184, 18);
      whale(c, 'blue', 22, 180, 176, false);
      c.fillStyle = 'rgba(180,220,250,0.25)'; c.fillRect(18, 150, 184, 60);
    } else if (id === 'singer') {
      whale(c, 'hump', 30, 210, 130, false);
      var NC = ['#ffe07a', '#ffd0f0', '#b0f0ff'];
      for (i = 0; i < 5; i++) note(c, 70 + i * 26, 130 - (i % 2) * 22, 1.3, NC[i % 3]);
    } else if (id === 'wings') {
      rays(c);
      whale(c, 'hump', 26, 150, 160, false);
    } else if (id === 'tail') {
      /* the tail lifted above the sea, its underside towards us */
      c.fillStyle = '#2a6a9a'; c.fillRect(18, 236, 184, 66);
      nib(c, 'rgba(255,255,255,0.5)', 2); for (i = 0; i < 5; i++) sline(c, 24 + i * 40, 250 + (i % 2) * 18, 46 + i * 40, 250 + (i % 2) * 18);
      c.fillStyle = '#2a3038'; c.fillRect(100, 168, 20, 72);
      c.beginPath(); c.moveTo(110, 176); c.bezierCurveTo(80, 160, 40, 110, 24, 92); c.bezierCurveTo(56, 100, 90, 112, 110, 132); c.bezierCurveTo(130, 112, 164, 100, 196, 92); c.bezierCurveTo(180, 110, 140, 160, 110, 176); c.closePath(); c.fill();
      c.fillStyle = '#f2f4f6';
      ell(c, 66, 120, 20, 9); ell(c, 154, 120, 20, 9); ell(c, 92, 140, 10, 6); ell(c, 128, 140, 10, 6);
      c.fillStyle = '#2a3038'; circ(c, 62, 118, 3); circ(c, 72, 122, 2); circ(c, 150, 122, 3); circ(c, 158, 116, 2);
      c.fillStyle = 'rgba(255,255,255,0.75)'; for (i = 0; i < 6; i++) circ(c, 96 + (i * 7) % 28, 234 - (i * 11) % 30, 2);
    } else if (id === 'dolphin') {
      rays(c);
      whale(c, 'orca', 22, 150, 150, false);
      /* a bottlenose dolphin, much smaller, for size */
      whale(c, 'dol', 70, 250, 70, false);
    } else if (id === 'badges') {
      rays(c);
      whale(c, 'orca', 30, 120, 110, false);
      whale(c, 'orca', 60, 190, 96, false);
      whale(c, 'orca', 40, 256, 70, false);
      nib(c, 'rgba(255,240,180,0.75)', 2.5);
      for (i = 0; i < 3; i++) { c.beginPath(); c.arc(150, 120, 10 + i * 9, -0.6, 0.6); c.stroke(); c.beginPath(); c.arc(166, 190, 10 + i * 9, -0.6, 0.6); c.stroke(); }
    } else if (id === 'patch') {
      whale(c, 'orca', 22, 196, 172, false);
    } else if (id === 'canary') {
      c.fillStyle = '#8ac4e8'; c.fillRect(18, 54, 184, 70);
      c.fillStyle = '#2a6a9a'; c.fillRect(18, 120, 184, 6);
      whale(c, 'beluga', 34, 214, 120, false);
      /* a little yellow canary perched in the air above, with sounds between */
      c.fillStyle = '#ffd83a'; ell(c, 150, 84, 13, 9); circ(c, 162, 76, 7);
      c.fillStyle = '#e8a020'; c.beginPath(); c.moveTo(168, 76); c.lineTo(176, 78); c.lineTo(168, 80); c.closePath(); c.fill();
      c.fillStyle = '#ffd83a'; c.beginPath(); c.moveTo(138, 84); c.lineTo(126, 80); c.lineTo(130, 90); c.closePath(); c.fill();
      c.fillStyle = '#101418'; circ(c, 164, 75, 1.5);
      for (i = 0; i < 4; i++) note(c, 60 + i * 30, 168 - (i % 2) * 14, 1.1, '#fff4c0');
    } else if (id === 'nod') {
      rays(c);
      c.save(); c.translate(100, 190); c.rotate(0.25); whale(c, 'beluga', -80, 0, 160, false); c.restore();
      nib(c, '#ffe07a', 3); c.beginPath(); c.arc(170, 200, 28, -1.4, 0.4); c.stroke();
      c.fillStyle = '#ffe07a'; c.beginPath(); c.moveTo(196, 214); c.lineTo(186, 224); c.lineTo(198, 228); c.closePath(); c.fill();
    } else if (id === 'ice') {
      c.fillStyle = '#eef6fa'; c.beginPath(); c.moveTo(18, 54); c.lineTo(202, 54); c.lineTo(202, 108); c.lineTo(170, 116); c.lineTo(130, 104); c.lineTo(90, 118); c.lineTo(50, 106); c.lineTo(18, 114); c.closePath(); c.fill();
      c.fillStyle = '#c4dce8'; for (i = 0; i < 4; i++) c.fillRect(30 + i * 44, 98 + (i % 2) * 6, 26, 4);
      whale(c, 'beluga', 30, 176, 150, false);
    }
    c.restore();
  }

  /* ---------- the board on the right: the four whales to the same scale ---------- */
  var BG = '#0c2238';
  var IX = { blue: 238, hump: 284, orca: 330, beluga: 376 }, IY = 86;
  var FT = { blue: 110, hump: 60, orca: 32, beluga: 16 }, PXFT = 1.5, ROW = { blue: 160, hump: 196, orca: 228, beluga: 254 };
  function wx(k) { return 226; }
  function board(c, C, e, t) {
    GG.dr.signs(c, SET, 'screen-whales', BG, 0.6, function (e2) {
      KINDS.forEach(function (K) { sign(e2, K.id, IX[K.id], IY); });
      e2.globalAlpha = 1;
      rect(e2, '#123050', 218, 136, 180, 136);
      e2.fillStyle = 'rgba(255,255,255,0.05)'; for (var i = 0; i < 4; i++) e2.fillRect(230 + i * 44, 136, 14, 136);
      KINDS.forEach(function (K) { e2.globalAlpha = 0.55; whale(e2, K.id, wx(K.id), ROW[K.id], FT[K.id] * PXFT, false); });
      e2.globalAlpha = 1;
      /* a ruler along the bottom, a mark every 10 feet */
      nib(e2, 'rgba(255,255,255,0.4)', 1); sline(e2, 226, 268, 226 + 110 * PXFT, 268);
      for (var f = 0; f <= 110; f += 10) sline(e2, 226 + f * PXFT, 268, 226 + f * PXFT, f % 50 ? 265 : 262);
    });
    if (e <= 0) return;
    var k = C.k, g = ease(clamp((e - 0.05) / 0.4, 0, 1)), d = clamp((e - 0.5) / 0.3, 0, 1);
    c.globalAlpha = clamp(e * 3, 0, 1); nib(c, GOLD, 3); c.beginPath(); c.arc(IX[k], IY, 17, 0, TAU); c.stroke();
    c.globalAlpha = g;
    var L = FT[k] * PXFT;
    c.fillStyle = 'rgba(255,216,74,0.18)'; c.fillRect(224, ROW[k] - 14, L + 6, 28);
    whale(c, k, wx(k), ROW[k], L, false);
    nib(c, GOLD, 2); sline(c, 226, 268, 226 + L, 268); sline(c, 226 + L, 262, 226 + L, 272);
    c.globalAlpha = d;
    c.font = '800 15px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
    c.fillStyle = GOLD; c.fillText(SAY[k], 308, 288);
    c.fillStyle = '#eef4f8'; c.fillText(kindOf(k).name, 308, 122);
    c.globalAlpha = 1;
  }
  var SAY = { blue: 'up to 110 feet long', hump: 'up to 60 feet long', orca: 'up to 32 feet long', beluga: 'up to 16 feet long' };

  /* the key at the side: a little whale of each kind */
  function sign(c, k, x, y) {
    c.fillStyle = '#3a72a8'; circ(c, x, y, 15);
    c.save(); c.beginPath(); c.arc(x, y, 14, 0, TAU); c.clip();
    whale(c, k, x - 13, y + (k === 'orca' ? 4 : 1), k === 'beluga' ? 22 : 26, false);
    c.restore();
  }
  function icon(c, id, x, y) {
    rect(c, BG, x - 16, y - 16, 32, 32);
    sign(c, id, x, y);
  }
  var effect = GG.dr.keyFx('Which one?', KINDS, icon, [430, 156, 456, 528, 110, [140, 48, 44, 15, 'name', 1]]);

  /* ------------------------------------------------------------------ */
  var SET = GG.Whales = GG.dr.kit('whales', CARDS, KINDS, QS, RUN, HOLD, PER_DAY), order = SET.order, cardOf = SET.cardOf, kindOf = SET.kindOf;
  GG.pickTable(SET, {
    key: 'whales', pre: 'wh', per: PER_DAY, order: order, qs: QS, facts: GG.WHALE_FACTS, next: 'nextCard',
    intro: 'The blue whale, the humpback, the orca and the beluga are four very different whales, from the biggest animal ever to a small white whale of the Arctic.',
    q: 'Which whale is the card about?',
    run: 'Watch the sea\u2026', more: 'And a question about whales:',
    at: 'the whale board'
  });
  GG.tableBase(SET, { label: ['WHALES', 'whale board'], prompt: ['Tap to look at the whales', 'Tap to look at today\u2019s whale cards'], spot: [237, 1180, 300, 13, true, 2], key: 'whales', pre: 'wh', hint: 'Near here there is a whale board. Is each card about a blue whale, a humpback, an orca or a beluga?', wait: WAIT, qs: QS, cw: CW, ch: CH,
    /* a little dark blue board on a stand, with a whale. Painted once */
    sprite: [50, 54, function (c) {
      GG.dr.stand(c);
      c.fillStyle = '#123050'; c.fillRect(-18, -46, 36, 30);
      whale(c, 'orca', -14, -30, 28, false);
    }], draw: ['wh-stage', GG.dr.scene(SET, 'screen-whales', BG, '#eef4f8', '#f4f8fa', '#eef4f8', paintThing, board, label, SAY), effect, cardOf, order, kindOf, RUN, HOLD, 508, true] });
})(window.GG = window.GG || {});
