/* Guin's Garden - v1.251: Jawless, cartilaginous or bony fish?

   A fish board: on the left of the card, a picture of a fish or a part of
   one, like a hagfish slipping away in its slime, a ray seen from above or
   a fish's gas-filled swim bladder; on the right, a dark board with three
   little signs along the top. Each day three cards come up, one at a time,
   out of twelve, and she says whether it is a jawless fish, a
   cartilaginous fish or a bony fish. Then a gold jawless fish wriggles
   along with no fins at its sides, a gold shark swims with its bendy
   skeleton of cartilage, or a gold fish shows its skeleton of bone and its
   swim bladder.
   Every fact was checked (December 2026):
   - OpenStax, Biology 2e, 29.2 Fishes: the living jawless fishes lack jaws
     and paired fins; there are at least 70 species of hagfishes, which are
     entirely marine and found in oceans round the world except the polar
     regions, and whose slime glands release a milky mucus that lets them
     escape the grip of predators; there are about 40 species of lampreys,
     which live mainly in coastal and fresh water, and all of which spawn in
     fresh water; their larvae spend three to 15 years in rivers and streams
     before they are grown; the cartilaginous fishes (about 1,000 species:
     sharks, rays, skates and chimaeras) have jaws, paired fins and a
     skeleton made of cartilage, strengthened in parts but not bone; rays
     and skates (more than 500 species) have flattened bodies, with
     enlarged pectoral fins fused to the head; sharks have a keen sense of
     smell, detect the electromagnetic fields made by all living things
     with electroreceptors (perhaps the most sensitive of any animal), and
     have rough skin covered with tooth-like placoid scales; the bony
     fishes (about 30,000 species, the largest class of vertebrates) have a
     skeleton of bone; their gills are covered by a muscular flap, the
     operculum; many have a swim bladder, a gas-filled organ that helps to
     control their buoyancy; the coelacanths, lobe-finned bony fishes, were
     thought to have gone extinct 100 million years ago, until living ones
     were discovered.
   Sparkles: 1 for each day's three, 1 more when all three were right, and
   1 for each of eight questions answered (one a day, after the three).
   Saved: Save.data.fishgroups = { days, right (days with all three right),
   best, day, got (that day's answers: card id -> kind id), gotDay, q, qDay,
   qId, hinted }. */
(function (GG) {
  'use strict';
  var label = GG.dr.pillFn('rgba(16,36,56,0.8)');
  var rect = GG.dr.rect, nib = GG.dr.nib, sline = GG.dr.sline, poly = GG.dr.poly;
  var clamp = GG.dr.clamp, ease = GG.dr.ease, circ = GG.dr.circ, ell = GG.dr.ell;
  var WAIT = 5385;
  var CW = 600, CH = 400;
  var PER_DAY = 3;
  var KINDS = [
    { id: 'jaw', name: 'Jawless', short: 'Jawless', secret: 'No jaws at all' },
    { id: 'cart', name: 'Cartilaginous', short: 'Cartilaginous', secret: 'Bendy cartilage' },
    { id: 'bony', name: 'Bony', short: 'Bony', secret: 'A skeleton of bone' }
  ];
  var CARDS = [
    { id: 'slime', k: 'jaw', name: 'Slime to escape', ask: 'A fish whose slime glands let out a slippery, milky mucus, so it can slip out of a predator\u2019s grip.',
      says: 'Jawless! A hagfish lets out slippery slime, so it can slip out of a predator\u2019s grip.' },
    { id: 'lamprey', k: 'jaw', name: 'Back to fresh water', ask: 'A fish with no jaws that may live in the sea, but always goes to fresh water to spawn.',
      says: 'Jawless! Lampreys live along coasts and in fresh water, and all of them spawn in fresh water.' },
    { id: 'nofins', k: 'jaw', name: 'No paired fins', ask: 'A long fish with no jaws, and no pairs of fins at its sides.',
      says: 'Jawless! Hagfishes and lampreys have no jaws and no paired fins.' },
    { id: 'larva', k: 'jaw', name: 'Years in a river', ask: 'A young fish that lives in rivers and streams for three to 15 years before it is grown.',
      says: 'Jawless! Young lampreys live in rivers and streams for three to 15 years.' },
    { id: 'shark', k: 'cart', name: 'A shark\u2019s skeleton', ask: 'A fish with jaws and paired fins, whose skeleton is made of cartilage instead of bone.',
      says: 'Cartilaginous! A shark\u2019s skeleton is cartilage, strengthened in places, but not bone.' },
    { id: 'ray', k: 'cart', name: 'A flat ray', ask: 'A flat fish whose big side fins are joined right on to its head.',
      says: 'Cartilaginous! Rays and skates have flat bodies, with large fins fused to the head.' },
    { id: 'electric', k: 'cart', name: 'Feeling electricity', ask: 'A fish that can sense the tiny electric fields made by every living thing.',
      says: 'Cartilaginous! Sharks have perhaps the most sensitive electric sense of any animal.' },
    { id: 'skin', k: 'cart', name: 'Tooth-like scales', ask: 'Rough skin covered in tiny scales shaped like teeth.',
      says: 'Cartilaginous! Shark skin is rough, covered in tooth-like scales called placoid scales.' },
    { id: 'bladder', k: 'bony', name: 'A swim bladder', ask: 'A fish with a gas-filled pouch inside it that helps it float at the right depth.',
      says: 'Bony! Many bony fish have a swim bladder, which helps control how well they float.' },
    { id: 'cover', k: 'bony', name: 'A gill cover', ask: 'A fish whose gills are hidden under a flap that opens and shuts.',
      says: 'Bony! Bony fish have a flap called the operculum covering their gills.' },
    { id: 'coela', k: 'bony', name: 'Back from the past', ask: 'A fish people thought had died out 100 million years ago, until living ones were found.',
      says: 'Bony! The coelacanth, a bony fish with fleshy fins, was thought to be extinct until living ones were found.' },
    { id: 'most', k: 'bony', name: 'The biggest group', ask: 'A group of about 30,000 kinds of fish: the biggest group of animals with a backbone.',
      says: 'Bony! There are about 30,000 kinds of bony fish, the biggest class of vertebrates.' }
  ];
  var RUN = 3.6, HOLD = 2.4;
  var QS = [
    { id: 'jaws', q: 'Which fish have no jaws?',
      opts: ['Hagfishes and lampreys', 'Sharks and rays', 'Coelacanths'], right: 0,
      why: 'Hagfishes and lampreys are the jawless fish: no jaws, and no paired fins.' },
    { id: 'skeleton', q: 'What is a shark\u2019s skeleton made of?',
      opts: ['Cartilage', 'Bone', 'Wood'], right: 0,
      why: 'A shark\u2019s skeleton is cartilage. It is strengthened in places, but it is not bone.' },
    { id: 'bladder', q: 'What does a swim bladder help a fish do?',
      opts: ['Float at the right depth', 'See in the dark', 'Grow its scales'], right: 0,
      why: 'A swim bladder is a pouch of gas that helps control how well the fish floats.' },
    { id: 'count', q: 'About how many kinds of bony fish are there?',
      opts: ['About 30,000', 'About 30', 'Exactly 3'], right: 0,
      why: 'There are about 30,000 kinds of bony fish, the biggest class of animals with a backbone.' },
    { id: 'slime', q: 'What does a hagfish let out to slip from a predator\u2019s grip?',
      opts: ['Slime', 'Ink', 'Bubbles'], right: 0,
      why: 'Its slime glands let out a slippery, milky mucus.' },
    { id: 'flat', q: 'Which fish have flat bodies, with big fins joined to the head?',
      opts: ['Rays and skates', 'Hagfishes and lampreys', 'Lungfish'], right: 0,
      why: 'Rays and skates are flat cartilaginous fish, with large fins fused to the head.' },
    { id: 'operculum', q: 'What is the flap that covers a bony fish\u2019s gills called?',
      opts: ['The operculum', 'The swim bladder', 'The lateral line'], right: 0,
      why: 'The operculum is a muscular flap that covers and protects the gills.' },
    { id: 'coela', q: 'Which fish was thought to have died out 100 million years ago?',
      opts: ['The coelacanth', 'The great white shark', 'The lamprey'], right: 0,
      why: 'Coelacanths were thought to be extinct until living ones were found.' }
  ];
  GG.FISHGROUP_FACTS = [
    'There are three main groups of fish: jawless fish, cartilaginous fish and bony fish.',
    'Jawless fish, the hagfishes and lampreys, have no jaws and no paired fins.',
    'Hagfishes live only in the sea. Their slime glands let out a slippery mucus that helps them slip from a predator\u2019s grip.',
    'Lampreys live along coasts and in fresh water, and all of them spawn in fresh water. Young lampreys spend three to 15 years in rivers and streams.',
    'Sharks, rays and skates are cartilaginous fish: they have jaws, paired fins and a skeleton of cartilage, not bone. There are about 1,000 kinds.',
    'Rays and skates have flat bodies, with big fins fused to the head.',
    'Sharks have a keen sense of smell, and can sense the electric fields made by every living thing.',
    'Shark skin is rough, covered in tooth-like scales called placoid scales.',
    'Bony fish have a skeleton of bone. With about 30,000 kinds, they are the biggest class of animals with a backbone.',
    'Many bony fish have a swim bladder, a pouch of gas that helps control how well they float.',
    'A bony fish\u2019s gills are covered by a flap called the operculum.',
    'Coelacanths were thought to have died out 100 million years ago, until living ones were found.'
  ];

  /* ---------- the pictures on the left, painted once ---------- */
  var TAU = Math.PI * 2, GOLD = '#ffd84a', SEA = '#2a6a9a', DEEP = '#1a4a74';
  function words(c, t, x, y, px, col) { c.font = '800 ' + px + 'px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = col; c.fillText(t, x, y); }
  function bubbles(c, n, seed, h) {
    nib(c, 'rgba(255,255,255,0.45)', 1.5);
    for (var i = 0; i < n; i++) { var x = 28 + ((i * 53 + seed * 29) % 164), y = 64 + ((i * 41 + seed * 13) % (h || 220)); c.beginPath(); c.arc(x, y, 2 + (i % 3), 0, TAU); c.stroke(); }
  }
  /* a long eel-like jawless fish along a wavy line, head at x0 */
  function eel(c, x0, y0, L, col, amp) {
    c.strokeStyle = col; c.lineWidth = 12; c.lineCap = 'round'; c.beginPath();
    for (var i = 0; i <= 20; i++) { var u = i / 20, x = x0 + u * L, y = y0 + Math.sin(u * 7) * (amp || 8) * u; if (i) c.lineTo(x, y); else c.moveTo(x, y); }
    c.stroke();
    c.fillStyle = '#2a2a30'; circ(c, x0 + 4, y0 - 2, 2);
    c.fillStyle = '#3a2a2a'; circ(c, x0 - 5, y0, 3.5);
  }
  /* a fish side on, head to the right: body length L at x, y */
  function fish(c, x, y, L, col, fin) {
    c.fillStyle = col; ell(c, x, y, L / 2, L / 5);
    poly(c, [x - L / 2 + 4, y, x - L / 2 - L / 5, y - L / 6, x - L / 2 - L / 5, y + L / 6]);
    c.fillStyle = fin || col; poly(c, [x - L / 8, y - L / 6, x + L / 10, y - L / 6, x - L / 20, y - L / 3]);
    c.fillStyle = '#1a1a20'; circ(c, x + L / 2 - L / 8, y - L / 20, Math.max(1.5, L / 30));
  }
  function shark(c, x, y, L, col) {
    c.fillStyle = col;
    c.beginPath(); c.moveTo(x + L / 2, y); c.quadraticCurveTo(x + L / 4, y - L / 6, x - L / 2, y - L / 30); c.lineTo(x - L / 2, y + L / 30); c.quadraticCurveTo(x + L / 4, y + L / 7, x + L / 2, y); c.fill();
    poly(c, [x - L / 2 + 2, y, x - L / 2 - L / 7, y - L / 5, x - L / 2 - L / 10, y + L / 9]);
    poly(c, [x, y - L / 9, x + L / 10, y - L / 9, x - L / 20, y - L / 3.4]);
    poly(c, [x + L / 10, y + L / 14, x + L / 5, y + L / 14, x + L / 20, y + L / 5]);
    c.fillStyle = '#1a1a20'; circ(c, x + L / 2 - L / 7, y - L / 28, 2.2);
  }
  function paintThing(c, id) {
    c.lineCap = 'round'; c.lineJoin = 'round';
    var i, x, y;
    rect(c, SEA, 18, 54, 184, 248);
    if (id === 'slime') {
      bubbles(c, 8, 1, 130);
      c.fillStyle = 'rgba(240,244,236,0.75)'; for (i = 0; i < 6; i++) ell(c, 54 + i * 22, 200 + (i % 2) * 8, 16, 11);
      eel(c, 60, 168, 120, '#c89a9a', 10);
      words(c, 'slime', 110, 262, 18, '#ffffff');
    } else if (id === 'lamprey') {
      rect(c, '#7ab05a', 18, 54, 184, 70); rect(c, '#5a9ad0', 80, 54, 40, 70);
      rect(c, DEEP, 18, 230, 184, 72);
      eel(c, 96, 150, 70, '#8a7a6a', 6);
      nib(c, '#ffffff', 3); sline(c, 150, 260, 104, 120); c.fillStyle = '#ffffff'; poly(c, [104, 112, 96, 128, 112, 128]);
      words(c, 'fresh water', 110, 76, 15, '#1a2e1a'); words(c, 'sea', 60, 270, 16, '#cfe0f4');
    } else if (id === 'nofins') {
      bubbles(c, 10, 2, 140);
      eel(c, 46, 160, 140, '#9a8a7a', 9);
      words(c, 'no jaws', 110, 232, 17, '#ffffff'); words(c, 'no paired fins', 110, 256, 17, '#ffffff');
    } else if (id === 'larva') {
      rect(c, '#8a7050', 18, 230, 184, 72);
      nib(c, 'rgba(255,255,255,0.4)', 2); for (i = 0; i < 5; i++) sline(c, 30 + i * 36, 90 + (i % 2) * 30, 52 + i * 36, 90 + (i % 2) * 30);
      for (i = 0; i < 4; i++) eel(c, 40 + i * 40, 240 + (i % 2) * 14, 30, '#b8a88a', 4);
      words(c, '3 to 15 years', 110, 190, 18, '#ffffff');
    } else if (id === 'shark') {
      bubbles(c, 8, 3, 150);
      shark(c, 114, 170, 140, '#8aa0b4');
      nib(c, '#f4f8fc', 3); sline(c, 58, 172, 170, 168);
      nib(c, '#f4f8fc', 2); for (i = 0; i < 7; i++) { x = 70 + i * 14; sline(c, x, 162, x, 180); }
      words(c, 'cartilage', 110, 246, 18, '#ffffff');
    } else if (id === 'ray') {
      rect(c, '#c8b88a', 18, 54, 184, 248);
      c.fillStyle = '#7a6a5a'; poly(c, [110, 96, 190, 176, 110, 220, 30, 176]);
      nib(c, '#7a6a5a', 5); sline(c, 110, 216, 116, 292);
      c.fillStyle = '#2a2a30'; circ(c, 98, 150, 3); circ(c, 122, 150, 3);
    } else if (id === 'electric') {
      rect(c, '#c8b88a', 18, 250, 184, 52);
      shark(c, 112, 140, 140, '#8aa0b4');
      fish(c, 120, 262, 30, '#a89a7a');
      nib(c, GOLD, 2.5);
      for (i = 0; i < 3; i++) { c.beginPath(); c.arc(120, 262, 18 + i * 14, Math.PI * 1.15, Math.PI * 1.85); c.stroke(); }
    } else if (id === 'skin') {
      rect(c, '#6a7a8a', 18, 54, 184, 248);
      c.fillStyle = '#c8d0da';
      for (y = 0; y < 7; y++) for (x = 0; x < 6; x++) { var px = 36 + x * 28 + (y % 2) * 14, py = 80 + y * 32; poly(c, [px - 10, py + 10, px, py - 12, px + 10, py + 10]); }
      c.fillStyle = 'rgba(255,255,255,0.5)';
      for (y = 0; y < 7; y++) for (x = 0; x < 6; x++) { var qx = 36 + x * 28 + (y % 2) * 14, qy = 80 + y * 32; poly(c, [qx - 3, qy + 4, qx, qy - 10, qx + 3, qy + 4]); }
    } else if (id === 'bladder') {
      bubbles(c, 6, 4, 150);
      fish(c, 118, 172, 140, '#d8a040', '#c88a30');
      c.fillStyle = 'rgba(230,245,255,0.9)'; ell(c, 112, 168, 28, 11);
      nib(c, '#7aa0c8', 2); c.beginPath(); c.ellipse(112, 168, 28, 11, 0, 0, TAU); c.stroke();
      words(c, 'gas inside', 110, 250, 17, '#ffffff');
    } else if (id === 'cover') {
      c.fillStyle = '#7aa0b4'; ell(c, 90, 178, 110, 62);
      c.fillStyle = '#c8404a'; for (i = 0; i < 4; i++) ell(c, 128, 150 + i * 18, 14, 6);
      c.fillStyle = '#5a8aa0'; poly(c, [118, 120, 160, 132, 168, 182, 156, 228, 118, 236, 130, 182]);
      c.fillStyle = '#1a1a20'; circ(c, 170, 160, 6);
      words(c, 'gill cover', 110, 274, 17, '#ffffff');
    } else if (id === 'coela') {
      rect(c, DEEP, 18, 54, 184, 248);
      fish(c, 110, 160, 130, '#3a5a9a', '#4a6aaa');
      c.fillStyle = '#4a6aaa'; ell(c, 92, 186, 12, 7, 0.5); ell(c, 128, 186, 12, 7, -0.5);
      c.fillStyle = '#e8eef6'; for (i = 0; i < 8; i++) circ(c, 70 + (i * 23) % 90, 150 + (i * 13) % 22, 2.5);
      words(c, '100 million', 110, 236, 17, '#ffffff'); words(c, 'years', 110, 258, 17, '#ffffff');
    } else {
      var COLS = ['#d8a040', '#e86a4a', '#5ab0d8', '#f0d040', '#a0d060', '#c890e0'];
      for (i = 0; i < 9; i++) fish(c, 52 + (i % 3) * 56, 96 + Math.floor(i / 3) * 52, 40 - (i % 2) * 8, COLS[i % COLS.length]);
      words(c, '30,000 kinds', 110, 272, 18, '#ffffff');
    }
  }

  /* ---------- the board on the right ---------- */
  var CX = 308, CY = 200, BG = '#122638';
  var IX = { jaw: 252, cart: 308, bony: 364 }, IY = 86;
  function sign(c, k, x, y, col) {
    col = col || '#cfe0ee';
    if (k === 'jaw') { nib(c, col, 5); c.beginPath(); c.moveTo(x - 13, y); c.quadraticCurveTo(x - 4, y - 8, x + 2, y); c.quadraticCurveTo(x + 8, y + 8, x + 13, y); c.stroke(); return; }
    if (k === 'cart') { shark(c, x, y, 28, col); return; }
    fish(c, x, y, 24, col);
  }
  function board(c, C, e, t) {
    GG.dr.signs(c, FG, 'screen-fishgroups', BG, 0.6, function (e2) {
      KINDS.forEach(function (K) { sign(e2, K.id, IX[K.id], IY); });
    });
    if (e <= 0) return;
    var k = C.k, g = ease(clamp((e - 0.1) / 0.4, 0, 1)), d = clamp((e - 0.55) / 0.3, 0, 1), i, x, y;
    c.globalAlpha = clamp(e * 3, 0, 1); nib(c, GOLD, 3); c.beginPath(); c.arc(IX[k], IY, 21, 0, TAU); c.stroke();
    c.globalAlpha = g;
    if (k === 'jaw') {
      /* a gold jawless fish wriggles along, with no fins at its sides */
      c.strokeStyle = GOLD; c.lineWidth = 12; c.lineCap = 'round'; c.beginPath();
      for (i = 0; i <= 24; i++) { var u = i / 24; x = CX + 70 - u * 140; y = CY + Math.sin(u * 8 - t * 5) * 12 * u; if (i) c.lineTo(x, y); else c.moveTo(x, y); }
      c.stroke(); c.lineCap = 'butt';
      c.fillStyle = BG; circ(c, CX + 74, CY, 4);
    } else if (k === 'cart') {
      /* a gold shark, its skeleton of cartilage bending as it swims */
      var sw = Math.sin(t * 3) * 6, sx = CX + 10;
      shark(c, sx, CY, 136, 'rgba(255,216,74,0.35)');
      nib(c, GOLD, 4); c.beginPath(); c.moveTo(sx - 68, CY + sw); c.quadraticCurveTo(sx - 10, CY - sw * 0.5, sx + 54, CY); c.stroke();
      nib(c, GOLD, 2.5); for (i = 0; i < 6; i++) { x = sx - 54 + i * 18; var by = CY + sw * (1 - i / 6) * 0.6; sline(c, x, by - 9, x, by + 9); }
    } else {
      /* a gold fish showing its skeleton of bone, and its swim bladder */
      var fx = CX + 12;
      fish(c, fx, CY, 130, 'rgba(255,216,74,0.3)');
      nib(c, GOLD, 4); sline(c, fx - 62, CY, fx + 48, CY);
      nib(c, GOLD, 2.5); for (i = 0; i < 8; i++) { x = fx - 46 + i * 12; sline(c, x, CY - 19 + Math.abs(i - 4) * 2, x + 4, CY + 19 - Math.abs(i - 4) * 2); }
      c.fillStyle = 'rgba(230,245,255,' + (0.5 + 0.3 * Math.sin(t * 3)).toFixed(3) + ')'; ell(c, fx - 6, CY - 8, 19, 7);
    }
    c.globalAlpha = d;
    c.font = '800 15px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = GOLD;
    c.fillText(SAY[k], CX, 282);
    c.fillStyle = '#d4dae4'; c.fillText(kindOf(k).name.toLowerCase(), CX, 122);
    c.globalAlpha = 1;
  }
  var SAY = { jaw: 'no jaws, no paired fins', cart: 'a skeleton of cartilage', bony: 'a skeleton of bone' };

  /* the key at the side: the three signs */
  function icon(c, id, x, y) {
    rect(c, BG, x - 16, y - 16, 32, 32);
    sign(c, id, x, y);
  }
  var effect = GG.dr.keyFx('Which fish', KINDS, icon, [428, 160, 450, 528, 118]);

  /* ------------------------------------------------------------------ */
  var FG = GG.FishGroups = GG.dr.kit('fishgroups', CARDS, KINDS, QS, RUN, HOLD, PER_DAY), order = FG.order, cardOf = FG.cardOf, kindOf = FG.kindOf;
  GG.pickTable(FG, {
    key: 'fishgroups', pre: 'fg', per: PER_DAY, order: order, qs: QS, facts: GG.FISHGROUP_FACTS, next: 'nextCard',
    intro: 'There are three main groups of fish. Jawless fish have no jaws. Cartilaginous fish, like sharks and rays, have a skeleton of bendy cartilage. Bony fish, the biggest group, have a skeleton of bone.',
    q: 'Is it a jawless fish, a cartilaginous fish or a bony fish?',
    run: 'Watch the fish\u2026', more: 'And a question about fish:',
    at: 'the fish board'
  });
  GG.tableBase(FG, { label: ['FISH GROUPS', 'fish board'], prompt: ['Tap to find out about the groups of fish', 'Tap to look at today\u2019s fish cards'], spot: [178, -1180, 300, 9, true, 2], key: 'fishgroups', pre: 'fg', hint: 'Near here there is a fish board. Is each one a jawless fish, a cartilaginous fish or a bony fish?', wait: WAIT, qs: QS, cw: CW, ch: CH,
    /* a little gold fish on a dark board, on a stand. Painted once */
    sprite: [50, 54, function (c) {
      GG.dr.stand(c);
      c.fillStyle = BG; c.fillRect(-18, -46, 36, 30);
      c.fillStyle = GOLD; c.beginPath(); c.ellipse(1, -31, 9, 4, 0, 0, Math.PI * 2); c.fill();
      c.beginPath(); c.moveTo(-7, -31); c.lineTo(-13, -36); c.lineTo(-13, -26); c.fill();
    }], draw: ['fg-stage', GG.dr.scene(FG, 'screen-fishgroups', BG, '#e2e6ea', '#f2f4f6', '#e2e6ea', paintThing, board, label, SAY), effect, cardOf, order, kindOf, RUN, HOLD, 508, true] });
})(window.GG = window.GG || {});
