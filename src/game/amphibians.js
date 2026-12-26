/* Guin's Garden - v1.252: Frog, salamander or caecilian?

   A pond board: on the left of the card, a picture of an amphibian or a
   part of its life, like a tadpole losing its tail, a salamander walking
   with its body bending from side to side or a caecilian burrowing in the
   soil; on the right, a dark board with three little signs along the top.
   Each day three cards come up, one at a time, out of twelve, and she says
   whether it is a frog, a salamander or a caecilian. Then a gold frog
   leaps, a gold salamander walks with its tail swinging, or a gold
   caecilian wriggles through the soil with no legs at all.
   Every fact was checked (December 2026):
   - OpenStax, Biology 2e, 29.3 Amphibians: all living amphibians are in
     three groups, the salamanders, the frogs and the caecilians;
     "amphibian" loosely translates from the Greek as "dual life", for the
     change from a life in water to one on land; amphibians have moist skin,
     kept so by mucus glands, which is one of the places they breathe
     through, and they take in most of their water through it rather than
     by drinking; frogs live on every continent but Antarctica; a tadpole
     has a long finned tail and no legs, and at metamorphosis its gills and
     tail disappear and four legs grow; adult frogs jump with their hind
     legs; ears are best developed in frogs and toads, which call to
     communicate; frogs run from a New Guinea frog of 7 mm to the goliath
     frog of 32 cm; most adult salamanders have four legs and a tail, and
     walk by bending their bodies from side to side; most salamanders have
     no lungs and breathe through their skin; the Mexican axolotl never
     leaves its larval stage, growing up without metamorphosis;
     salamanders on land lay their eggs in damp nests, guarded by their
     mothers; caecilians have no legs, though they came from an ancestor
     with legs, which makes them look like earthworms; they are adapted
     for burrowing, are nearly blind, with tiny eyes sometimes covered by
     skin, and live in the tropics of South America, Africa and southern
     Asia; most bear live young, and some lay eggs.
   - AmphibiaWeb, By the Numbers: of 9,169 kinds of amphibian, 8,085 are
     frogs and toads (88 in every 100), 848 salamanders and newts and 236
     caecilians, so nearly nine in every ten kinds are frogs.
   Sparkles: 1 for each day's three, 1 more when all three were right, and
   1 for each of eight questions answered (one a day, after the three).
   Saved: Save.data.amphibians = { days, right (days with all three right),
   best, day, got (that day's answers: card id -> kind id), gotDay, q, qDay,
   qId, hinted }. */
(function (GG) {
  'use strict';
  var label = GG.dr.pillFn('rgba(20,44,28,0.8)');
  var rect = GG.dr.rect, nib = GG.dr.nib, sline = GG.dr.sline, poly = GG.dr.poly;
  var clamp = GG.dr.clamp, ease = GG.dr.ease, circ = GG.dr.circ, ell = GG.dr.ell;
  var WAIT = 5415;
  var CW = 600, CH = 400;
  var PER_DAY = 3;
  var KINDS = [
    { id: 'frog', name: 'Frog', short: 'Frog', secret: 'Long legs for jumping' },
    { id: 'sal', name: 'Salamander', short: 'Salamander', secret: 'Four legs and a tail' },
    { id: 'cae', name: 'Caecilian', short: 'Caecilian', secret: 'No legs at all' }
  ];
  var CARDS = [
    { id: 'tadpole', k: 'frog', name: 'From a tadpole', ask: 'A young one with a long finned tail and no legs, which later loses its tail and grows four legs.',
      says: 'Frog! A tadpole loses its gills and tail and grows four legs as it becomes a frog.' },
    { id: 'jump', k: 'frog', name: 'Long back legs', ask: 'An amphibian with no tail once it is grown, and long, strong back legs for jumping.',
      says: 'Frog! Adult frogs have no tail, and jump with their long back legs.' },
    { id: 'call', k: 'frog', name: 'Calling to talk', ask: 'An amphibian with the best ears of them all, which calls out to talk to others of its kind.',
      says: 'Frog! Frogs and toads have the best ears of the amphibians, and call to communicate.' },
    { id: 'tiny', k: 'frog', name: 'From 7 mm to 32 cm', ask: 'A group whose smallest kind is about 7 mm long, and whose biggest, the goliath, is up to 32 cm.',
      says: 'Frog! Frogs range from a New Guinea frog about 7 mm long to the goliath frog, up to 32 cm.' },
    { id: 'tail', k: 'sal', name: 'Legs and a tail', ask: 'A grown-up with four legs and a long tail, that walks by bending its body from side to side.',
      says: 'Salamander! Adult salamanders have four legs and a tail, and bend from side to side as they walk.' },
    { id: 'lungless', k: 'sal', name: 'No lungs at all', ask: 'Most of this group have no lungs at all, and breathe through their moist skin.',
      says: 'Salamander! Most salamanders have no lungs, and breathe through their skin.' },
    { id: 'axolotl', k: 'sal', name: 'Young for ever', ask: 'An amphibian from Mexico that never changes out of its young form, even when it is grown up.',
      says: 'Salamander! The Mexican axolotl is a salamander that never leaves its young form.' },
    { id: 'nest', k: 'sal', name: 'A guarded nest', ask: 'On land, the mother lays her eggs in a damp nest and stays to guard them.',
      says: 'Salamander! Salamanders on land lay their eggs in damp nests, and the mothers guard them.' },
    { id: 'legless', k: 'cae', name: 'No legs at all', ask: 'An amphibian with no legs at all, though its ancestors long ago had legs.',
      says: 'Caecilian! Caecilians have no legs, though they came from ancestors that did.' },
    { id: 'worm', k: 'cae', name: 'Like an earthworm', ask: 'A long amphibian with no legs, which looks very like a big earthworm.',
      says: 'Caecilian! With no legs at all, caecilians look like big earthworms.' },
    { id: 'blind', k: 'cae', name: 'Nearly blind', ask: 'A burrowing amphibian that is nearly blind, its tiny eyes sometimes covered with skin.',
      says: 'Caecilian! Caecilians are nearly blind, and their tiny eyes are sometimes covered by skin.' },
    { id: 'born', k: 'cae', name: 'Born alive', ask: 'Most kinds in this group give birth to live young instead of laying eggs.',
      says: 'Caecilian! Most caecilians give birth to live young, though some lay eggs.' }
  ];
  var RUN = 3.6, HOLD = 2.4;
  var QS = [
    { id: 'meaning', q: 'What does the word amphibian roughly mean?',
      opts: ['Dual life', 'Green skin', 'Fast swimmer'], right: 0,
      why: 'It comes from the Greek for dual life: many amphibians live first in water and later on land.' },
    { id: 'legs', q: 'Which amphibians have no legs at all?',
      opts: ['Caecilians', 'Salamanders', 'Frogs'], right: 0,
      why: 'Caecilians have no legs, so they look like big earthworms.' },
    { id: 'tadpole', q: 'What does a tadpole lose as it becomes a frog?',
      opts: ['Its tail and gills', 'Its eyes', 'Its skin'], right: 0,
      why: 'Its gills and its tail go, and it grows four legs.' },
    { id: 'breathe', q: 'How do most salamanders breathe?',
      opts: ['Through their skin', 'With big lungs', 'Through their tails'], right: 0,
      why: 'Most salamanders have no lungs at all. They breathe through their moist skin.' },
    { id: 'most', q: 'Which group of amphibians has by far the most kinds?',
      opts: ['Frogs', 'Salamanders', 'Caecilians'], right: 0,
      why: 'Nearly nine in every ten kinds of amphibian are frogs.' },
    { id: 'water', q: 'How do amphibians take in most of their water?',
      opts: ['Through their skin', 'By drinking it', 'Through their ears'], right: 0,
      why: 'Amphibians take in most of their water through their moist skin, not by drinking.' },
    { id: 'where', q: 'Where do caecilians live?',
      opts: ['In the tropics', 'Near the North Pole', 'Only in Europe'], right: 0,
      why: 'Caecilians live in the tropics of South America, Africa and southern Asia.' },
    { id: 'axolotl', q: 'What is special about the Mexican axolotl?',
      opts: ['It never leaves its young form', 'It can fly', 'It has no skin'], right: 0,
      why: 'The axolotl, a salamander, grows up without ever changing out of its young form.' }
  ];
  GG.AMPHIBIAN_FACTS = [
    'There are three groups of amphibians alive today: frogs, salamanders and caecilians.',
    'The word amphibian comes from the Greek for dual life: many amphibians live first in water and later on land.',
    'Amphibians have moist skin, kept wet by mucus glands. They breathe through it, and take in most of their water through it instead of drinking.',
    'Nearly nine in every ten kinds of amphibian are frogs. Frogs live on every continent except Antarctica.',
    'A tadpole has a long finned tail and no legs. As it becomes a frog, it loses its gills and tail and grows four legs.',
    'Adult frogs have no tail, and jump with their long back legs.',
    'Frogs and toads have the best ears of all the amphibians, and they call out to communicate.',
    'Frogs range from a tiny New Guinea frog about 7 mm long to the goliath frog, up to 32 cm long.',
    'Most adult salamanders have four legs and a tail, and walk by bending their bodies from side to side.',
    'Most salamanders have no lungs, and breathe through their skin. The Mexican axolotl, a salamander, never leaves its young form, even when grown up.',
    'Caecilians have no legs, so they look like big earthworms. They live in the tropics of South America, Africa and southern Asia.',
    'Caecilians are nearly blind, and most of them give birth to live young.'
  ];

  /* ---------- the pictures on the left, painted once ---------- */
  var TAU = Math.PI * 2, GOLD = '#ffd84a', POND = '#3a7a8a', SOIL = '#6a4a32', LEAF = '#5a8a3a';
  function words(c, t, x, y, px, col) { c.font = '800 ' + px + 'px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = col; c.fillText(t, x, y); }
  /* a frog sitting, side on, facing right: s is its size */
  function frog(c, x, y, s, col, belly) {
    c.fillStyle = col;
    ell(c, x, y, s, s * 0.62);
    ell(c, x - s * 0.55, y + s * 0.3, s * 0.55, s * 0.4);
    poly(c, [x - s * 0.5, y + s * 0.55, x + s * 0.35, y + s * 0.62, x - s * 0.15, y + s * 0.72]);
    poly(c, [x + s * 0.45, y + s * 0.2, x + s * 0.7, y + s * 0.75, x + s * 0.5, y + s * 0.75]);
    c.fillStyle = belly || col; ell(c, x + s * 0.2, y + s * 0.28, s * 0.55, s * 0.28);
    c.fillStyle = col; circ(c, x + s * 0.55, y - s * 0.5, s * 0.26);
    c.fillStyle = '#1a1a1a'; circ(c, x + s * 0.6, y - s * 0.52, s * 0.12);
  }
  /* a frog leaping, legs out behind */
  function leaper(c, x, y, s, col) {
    c.fillStyle = col;
    ell(c, x, y, s, s * 0.45, -0.25);
    nib(c, col, s * 0.22); c.lineCap = 'round';
    c.beginPath(); c.moveTo(x - s * 0.7, y + s * 0.1); c.lineTo(x - s * 1.4, y + s * 0.45); c.lineTo(x - s * 2.0, y + s * 0.3); c.stroke();
    c.beginPath(); c.moveTo(x + s * 0.6, y + s * 0.1); c.lineTo(x + s * 1.1, y + s * 0.5); c.stroke();
    circ(c, x + s * 0.6, y - s * 0.45, s * 0.24);
    c.fillStyle = '#1a1a1a'; circ(c, x + s * 0.65, y - s * 0.48, s * 0.11);
  }
  /* a salamander seen from above, its body bending: L its length, b how far
     it bends. The body is one smooth shape, thin at the tail's tip and
     widest at the shoulders, with the head at the right */
  function salamander(c, x, y, L, col, b, spots) {
    var N = 32, P = [], i, u, w, dx, dy, d, W = [];
    for (i = 0; i <= N; i++) { u = i / N; P.push([x - L / 2 + u * L, y + Math.sin(u * Math.PI * 2 + 0.6) * b * (0.4 + u * 0.6)]); W.push(L * (u < 0.8 ? 0.006 + u * 0.06 : 0.054 - (u - 0.8) * 0.06)); }
    /* legs, at the hips and the shoulders */
    nib(c, col, Math.max(2, L * 0.04)); c.lineCap = 'round';
    [[0.56, 1], [0.56, -1], [0.8, 1], [0.8, -1]].forEach(function (g) {
      var p = P[Math.round(g[0] * N)];
      c.beginPath(); c.moveTo(p[0], p[1]); c.lineTo(p[0] + L * 0.05, p[1] + g[1] * L * 0.12); c.lineTo(p[0] + L * 0.1, p[1] + g[1] * L * 0.13); c.stroke();
    });
    c.fillStyle = col; c.beginPath();
    for (i = 0; i <= N; i++) { d = P[Math.min(N, i + 1)]; var q = P[Math.max(0, i - 1)]; dx = d[0] - q[0]; dy = d[1] - q[1]; var m = Math.hypot(dx, dy) || 1; var nx = -dy / m, ny = dx / m; if (i) c.lineTo(P[i][0] + nx * W[i], P[i][1] + ny * W[i]); else c.moveTo(P[i][0] + nx * W[i], P[i][1] + ny * W[i]); }
    for (i = N; i >= 0; i--) { d = P[Math.min(N, i + 1)]; q = P[Math.max(0, i - 1)]; dx = d[0] - q[0]; dy = d[1] - q[1]; m = Math.hypot(dx, dy) || 1; c.lineTo(P[i][0] + dy / m * W[i], P[i][1] - dx / m * W[i]); }
    c.closePath(); c.fill();
    ell(c, P[N][0] + L * 0.02, P[N][1], L * 0.075, L * 0.058);
    if (spots) { c.fillStyle = spots; for (i = 12; i <= 28; i += 4) circ(c, P[i][0], P[i][1] + (i % 8 ? L * 0.012 : -L * 0.012), Math.max(1.2, L * 0.016)); }
    c.fillStyle = '#1a1a1a'; circ(c, P[N][0] + L * 0.04, P[N][1] - L * 0.033, Math.max(1, L * 0.013)); circ(c, P[N][0] + L * 0.04, P[N][1] + L * 0.033, Math.max(1, L * 0.013));
  }
  /* a caecilian: a long round body with rings, along a wavy line */
  function caecilian(c, x, y, L, col, amp, ph) {
    var i, u, px, py, R = [];
    for (i = 0; i <= 24; i++) { u = i / 24; R.push([x - L / 2 + u * L, y + Math.sin(u * 5 + (ph || 0)) * amp]); }
    c.strokeStyle = col; c.lineWidth = Math.max(5, L * 0.06); c.lineCap = 'round'; c.lineJoin = 'round'; c.beginPath();
    for (i = 0; i <= 24; i++) { if (i) c.lineTo(R[i][0], R[i][1]); else c.moveTo(R[i][0], R[i][1]); }
    c.stroke();
    nib(c, 'rgba(0,0,0,0.25)', 1.5);
    /* v1.253.0: the rings in one path */
    if (L > 60) { c.beginPath(); for (i = 2; i < 24; i++) { px = R[i][0]; py = R[i][1]; c.moveTo(px, py - L * 0.028); c.lineTo(px, py + L * 0.028); } c.stroke(); }
    c.fillStyle = 'rgba(0,0,0,0.5)'; circ(c, R[24][0] - L * 0.01, R[24][1] - L * 0.01, 1.4);
  }
  function grass(c, y) { nib(c, '#4a7a2a', 3); for (var i = 0; i < 12; i++) { var x = 26 + i * 15; sline(c, x, y, x - 3 + (i % 3) * 3, y - 12 - (i % 4) * 3); } }
  function paintThing(c, id) {
    c.lineCap = 'round'; c.lineJoin = 'round';
    var i;
    if (id === 'tadpole') {
      rect(c, POND, 18, 54, 184, 248);
      nib(c, 'rgba(255,255,255,0.3)', 2); for (i = 0; i < 6; i++) sline(c, 30 + (i * 37) % 150, 70 + i * 34, 52 + (i * 37) % 150, 70 + i * 34);
      c.fillStyle = '#3a3428'; ell(c, 62, 120, 14, 10);
      c.fillStyle = 'rgba(58,52,40,0.8)'; poly(c, [50, 118, 22, 106, 22, 134]);
      words(c, 'tadpole', 64, 152, 16, '#ffffff');
      nib(c, '#ffffff', 3); sline(c, 70, 176, 120, 206); c.fillStyle = '#ffffff'; poly(c, [128, 212, 112, 210, 120, 198]);
      frog(c, 138, 236, 30, '#6aa040', '#c8d890');
      words(c, 'frog', 140, 284, 16, '#ffffff');
    } else if (id === 'jump') {
      rect(c, '#bfe0f0', 18, 54, 184, 248); rect(c, '#7ab04a', 18, 250, 184, 52); grass(c, 252);
      nib(c, 'rgba(255,255,255,0.9)', 2); c.setLineDash([5, 6]); c.beginPath(); c.moveTo(40, 248); c.quadraticCurveTo(110, 40, 186, 240); c.stroke(); c.setLineDash([]);
      leaper(c, 112, 138, 26, '#5a9a3a');
      words(c, 'jump!', 110, 280, 16, '#ffffff');
    } else if (id === 'call') {
      rect(c, '#2a3a5a', 18, 54, 184, 248); rect(c, '#3a5a3a', 18, 240, 184, 62);
      c.fillStyle = '#f4f0c8'; circ(c, 168, 88, 16);
      frog(c, 88, 210, 40, '#7a8a3a', '#c8c890');
      c.fillStyle = 'rgba(240,230,190,0.95)'; circ(c, 118, 224, 18);
      nib(c, '#ffffff', 3); for (i = 0; i < 3; i++) { c.beginPath(); c.arc(132, 214, 22 + i * 14, -0.8, 0.4); c.stroke(); }
      words(c, 'calling', 110, 280, 16, '#ffffff');
    } else if (id === 'tiny') {
      rect(c, '#e8e0c8', 18, 54, 184, 248);
      frog(c, 112, 150, 62, '#7a6a3a', '#c8b88a');
      c.fillStyle = '#3a2a1a'; rect(c, '#c8a85a', 30, 238, 160, 14);
      nib(c, '#3a2a1a', 1.5); for (i = 0; i <= 16; i++) sline(c, 30 + i * 10, 238, 30 + i * 10, i % 5 ? 244 : 248);
      frog(c, 46, 228, 5, '#a04a2a');
      words(c, '7 mm', 50, 270, 16, '#3a2a1a'); words(c, '32 cm', 150, 270, 16, '#3a2a1a');
    } else if (id === 'tail') {
      rect(c, '#7a5a3a', 18, 54, 184, 248);
      c.fillStyle = '#5a4028'; for (i = 0; i < 9; i++) ell(c, 30 + (i * 53) % 160, 70 + (i * 31) % 220, 14, 7, i);
      c.fillStyle = '#a8783a'; for (i = 0; i < 6; i++) ell(c, 40 + (i * 61) % 150, 90 + (i * 47) % 190, 12, 6, -i);
      salamander(c, 110, 178, 160, '#e8702a', 16, '#1a1a1a');
    } else if (id === 'lungless') {
      rect(c, '#6a8a5a', 18, 54, 184, 248);
      salamander(c, 110, 150, 150, '#3a3a40', 10, '#e8d040');
      words(c, 'no lungs', 110, 230, 17, '#ffffff'); words(c, 'breathes through', 110, 256, 16, '#ffffff'); words(c, 'its skin', 110, 278, 16, '#ffffff');
    } else if (id === 'axolotl') {
      rect(c, '#4a7a9a', 18, 54, 184, 248); rect(c, '#8a7a5a', 18, 270, 184, 32);
      salamander(c, 104, 180, 150, '#f0a8b0', 8);
      nib(c, '#d85a78', 3); for (i = -1; i <= 1; i++) { sline(c, 164, 172, 154, 150 + i * 6); sline(c, 164, 188, 154, 210 + i * 6); }
      words(c, 'Mexico', 110, 94, 17, '#ffffff');
    } else if (id === 'nest') {
      rect(c, '#5a4028', 18, 54, 184, 248);
      c.fillStyle = '#7a5a38'; rect(c, '#7a5a38', 18, 54, 184, 70);
      c.fillStyle = '#8a6a44'; ell(c, 110, 96, 96, 26);
      c.fillStyle = '#3a2a1a'; ell(c, 110, 200, 78, 52);
      c.fillStyle = 'rgba(240,240,220,0.9)'; for (i = 0; i < 9; i++) circ(c, 78 + (i % 3) * 15 + (Math.floor(i / 3) % 2) * 7, 180 + Math.floor(i / 3) * 13, 6);
      salamander(c, 128, 222, 120, '#9a8a5a', 18, '#3a2a1a');
      words(c, 'damp nest', 110, 280, 16, '#ffffff');
    } else if (id === 'legless') {
      rect(c, '#bfe0c0', 18, 54, 184, 120); rect(c, SOIL, 18, 174, 184, 128);
      caecilian(c, 112, 210, 160, '#4a4a5a', 10);
      words(c, 'no legs', 110, 118, 18, '#2a3a2a');
    } else if (id === 'worm') {
      rect(c, SOIL, 18, 54, 184, 248);
      c.fillStyle = '#5a3a24'; for (i = 0; i < 12; i++) circ(c, 26 + (i * 41) % 170, 66 + (i * 37) % 230, 4);
      caecilian(c, 110, 120, 160, '#3a3a4a', 8, 1);
      caecilian(c, 110, 218, 120, '#c87a6a', 6, 2);
      words(c, 'earthworm', 110, 262, 16, '#ffffff');
    } else if (id === 'blind') {
      rect(c, SOIL, 18, 54, 184, 248);
      nib(c, '#3a2818', 22); c.beginPath(); c.moveTo(18, 120); c.quadraticCurveTo(100, 90, 202, 170); c.stroke();
      c.beginPath(); c.moveTo(60, 302); c.quadraticCurveTo(80, 220, 150, 200); c.stroke();
      c.fillStyle = '#4a4a5a'; ell(c, 104, 176, 64, 34);
      c.fillStyle = '#5a5a6a'; ell(c, 104, 170, 50, 20);
      c.fillStyle = 'rgba(30,30,40,0.55)'; circ(c, 140, 166, 3);
      nib(c, '#ffffff', 2); c.beginPath(); c.arc(140, 166, 12, 0, TAU); c.stroke();
      words(c, 'tiny eye', 150, 216, 15, '#ffffff');
      words(c, 'nearly blind', 110, 270, 17, '#ffffff');
    } else {
      rect(c, SOIL, 18, 54, 184, 248);
      c.fillStyle = '#3a2818'; ell(c, 110, 180, 84, 66);
      caecilian(c, 110, 160, 130, '#4a4a5a', 8, 0.5);
      for (i = 0; i < 3; i++) caecilian(c, 74 + i * 36, 214, 34, '#6a6a7a', 3, i);
      words(c, 'born alive', 110, 274, 17, '#ffffff');
    }
  }

  /* ---------- the board on the right ---------- */
  var CX = 308, CY = 200, BG = '#16301e';
  var IX = { frog: 252, sal: 308, cae: 364 }, IY = 86;
  function sign(c, k, x, y, col) {
    col = col || '#d0e4d0';
    if (k === 'frog') { frog(c, x, y + 2, 12, col); return; }
    if (k === 'sal') { salamander(c, x - 2, y, 34, col, 3); return; }
    caecilian(c, x, y, 26, col, 4);
  }
  function board(c, C, e, t) {
    GG.dr.signs(c, AM, 'screen-amphibians', BG, 0.6, function (e2) {
      KINDS.forEach(function (K) { sign(e2, K.id, IX[K.id], IY); });
    });
    if (e <= 0) return;
    var k = C.k, g = ease(clamp((e - 0.1) / 0.4, 0, 1)), d = clamp((e - 0.55) / 0.3, 0, 1), u;
    c.globalAlpha = clamp(e * 3, 0, 1); nib(c, GOLD, 3); c.beginPath(); c.arc(IX[k], IY, 21, 0, TAU); c.stroke();
    c.globalAlpha = g;
    if (k === 'frog') {
      /* a gold frog leaps along in hops, with no tail */
      u = (t * 0.6) % 1; var hx = CX - 70 + u * 140, hy = CY + 40 - Math.sin(u * Math.PI) * 70;
      nib(c, 'rgba(255,216,74,0.35)', 2); c.setLineDash([4, 6]); c.beginPath(); c.moveTo(CX - 70, CY + 40); c.quadraticCurveTo(CX, CY - 100, CX + 70, CY + 40); c.stroke(); c.setLineDash([]);
      if (u < 0.12 || u > 0.88) frog(c, hx, hy - 6, 20, GOLD); else leaper(c, hx, hy, 18, GOLD);
    } else if (k === 'sal') {
      /* a gold salamander walks, its body and tail swinging from side to side */
      salamander(c, CX + 4, CY, 150, GOLD, 16 * Math.sin(t * 3));
    } else {
      /* a gold caecilian wriggles through the soil, with no legs at all */
      c.fillStyle = 'rgba(120,84,50,0.6)'; c.fillRect(222, CY - 40, 172, 80);
      caecilian(c, CX + 6, CY, 150, GOLD, 10, -t * 4);
    }
    c.globalAlpha = d;
    c.font = '800 15px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = GOLD;
    c.fillText(SAY[k], CX, 282);
    c.fillStyle = '#d4dae4'; c.fillText(kindOf(k).name.toLowerCase(), CX, 122);
    c.globalAlpha = 1;
  }
  var SAY = { frog: 'no tail, long back legs', sal: 'four legs and a tail', cae: 'no legs, like a worm' };

  /* the key at the side: the three signs */
  function icon(c, id, x, y) {
    rect(c, BG, x - 16, y - 16, 32, 32);
    sign(c, id, x, y);
  }
  var effect = GG.dr.keyFx('Which amphibian', KINDS, icon);

  /* ------------------------------------------------------------------ */
  var AM = GG.Amphibians = GG.dr.kit('amphibians', CARDS, KINDS, QS, RUN, HOLD, PER_DAY), order = AM.order, cardOf = AM.cardOf, kindOf = AM.kindOf;
  GG.pickTable(AM, {
    key: 'amphibians', pre: 'fs', per: PER_DAY, order: order, qs: QS, facts: GG.AMPHIBIAN_FACTS, next: 'nextCard',
    intro: 'Amphibians have moist skin, and many start life in water. There are three groups: frogs, which lose their tails as they grow; salamanders, with four legs and a tail; and caecilians, with no legs at all.',
    q: 'Is it a frog, a salamander or a caecilian?',
    run: 'Watch it move\u2026', more: 'And a question about amphibians:',
    at: 'the pond board'
  });
  GG.tableBase(AM, { label: ['AMPHIBIANS', 'pond board'], prompt: ['Tap to find out about frogs, salamanders and caecilians', 'Tap to look at today\u2019s amphibian cards'], spot: [179, 300, -1180, 9, true, 2], key: 'amphibians', pre: 'fs', hint: 'Near here there is a pond board. Is each one a frog, a salamander or a caecilian?', wait: WAIT, qs: QS, cw: CW, ch: CH,
    /* a little gold frog on a dark board, on a stand. Painted once */
    sprite: [50, 54, function (c) {
      GG.dr.stand(c);
      c.fillStyle = BG; c.fillRect(-18, -46, 36, 30);
      c.fillStyle = GOLD; c.beginPath(); c.ellipse(0, -30, 8, 5, 0, 0, Math.PI * 2); c.fill();
      c.beginPath(); c.arc(4, -35, 3, 0, Math.PI * 2); c.fill();
      c.beginPath(); c.ellipse(-5, -27, 5, 3.5, 0, 0, Math.PI * 2); c.fill();
    }], draw: ['fs-stage', GG.dr.scene(AM, 'screen-amphibians', BG, '#e2e6ea', '#f2f4f6', '#e2e6ea', paintThing, board, label, SAY), effect, cardOf, order, kindOf, RUN, HOLD, 508, true] });
})(window.GG = window.GG || {});
