/* Guin's Garden - v1.253: Turtle, squamate or crocodilian?

   A reptile board: on the left of the card, a picture of a reptile or a
   part of one, like a turtle's shell with its backbone and ribs, a snake
   tasting the air with its tongue or a crocodile galloping; on the right,
   a dark board with three little signs along the top. Each day three
   cards come up, one at a time, out of twelve, and she says whether it is
   a turtle, a squamate (a lizard or a snake) or a crocodilian. Then a gold
   turtle shows the backbone and ribs in its shell, a gold snake slides
   along flicking its tongue, or a gold crocodile gallops.
   Every fact was checked (December 2026):
   - OpenStax, Biology 2e, 29.4 Reptiles: living reptiles are the
     crocodilians (crocodiles, alligators, caimans and gharials), the
     tuatara, on offshore islands of New Zealand, the squamates (lizards
     and snakes) and the turtles; reptile skin holds keratin and waxy
     lipids, which cut down water loss; all reptiles grow throughout their
     lives and regularly shed their skin; most reptiles get their body heat
     from their surroundings, warming up by basking in the sun; a turtle's
     shell is part of its skeleton: the top shell, the carapace, includes
     the backbone and ribs, the bottom shell is the plastron, and the two
     are joined by a bridge; all turtles lay their eggs on land, and none
     care for their young; turtles range from the padloper tortoise, about
     8 cm, to the leatherback sea turtle, about 200 cm; Squamata is the
     largest group of living reptiles; lizards and snakes use their
     tongues to sample the environment, with Jacobson's organ in the roof
     of the mouth checking the sample; snakes are thought to have come from
     burrowing or water-living lizards over 100 million years ago; boas
     keep tiny pelvic spurs, all that is left of hind legs; lizards range
     from geckos a few centimetres long to the Komodo dragon, about 3 m;
     crocodilians live in the tropics and subtropics, in fresh, salt and
     brackish water, and spend most of their time in water; galloping
     crocodiles have been timed at over 17 km an hour, over short runs;
     the archosaurs include crocodiles and alligators, dinosaurs and birds;
     crocodilians, like birds, care for their young.
   Sparkles: 1 for each day's three, 1 more when all three were right, and
   1 for each of eight questions answered (one a day, after the three).
   Saved: Save.data.reptiles = { days, right (days with all three right),
   best, day, got (that day's answers: card id -> kind id), gotDay, q, qDay,
   qId, hinted }. */
(function (GG) {
  'use strict';
  var label = GG.dr.pillFn('rgba(44,36,20,0.8)');
  var rect = GG.dr.rect, nib = GG.dr.nib, sline = GG.dr.sline, poly = GG.dr.poly;
  var clamp = GG.dr.clamp, ease = GG.dr.ease, circ = GG.dr.circ, ell = GG.dr.ell;
  var WAIT = 5445;
  var CW = 600, CH = 400;
  var PER_DAY = 3;
  var KINDS = [
    { id: 'turtle', name: 'Turtle', short: 'Turtle', secret: 'A shell of bone' },
    { id: 'squam', name: 'Squamate', short: 'Squamate', secret: 'Lizards and snakes' },
    { id: 'croc', name: 'Crocodilian', short: 'Crocodilian', secret: 'Alligators, caimans' }
  ];
  var CARDS = [
    { id: 'shell', k: 'turtle', name: 'A shell of bone', ask: 'Its shell is part of its skeleton: the top half takes in its backbone and ribs.',
      says: 'Turtle! A turtle\u2019s top shell, the carapace, includes its backbone and ribs.' },
    { id: 'plastron', k: 'turtle', name: 'Two shells joined', ask: 'A shell on top called the carapace, and one underneath called the plastron.',
      says: 'Turtle! The top shell is the carapace and the bottom one is the plastron, joined by a bridge.' },
    { id: 'eggs', k: 'turtle', name: 'Eggs on land', ask: 'Every kind lays its eggs on land, even the ones that live in the sea.',
      says: 'Turtle! All turtles lay their eggs on land, even sea turtles.' },
    { id: 'sizes', k: 'turtle', name: 'From 8 cm to 2 m', ask: 'Its group runs from a little tortoise about 8 cm long to a sea giant about 2 m long.',
      says: 'Turtle! They range from the padloper tortoise, about 8 cm, to the leatherback sea turtle, about 2 m.' },
    { id: 'tongue', k: 'squam', name: 'Tasting the air', ask: 'It flicks out its tongue to sample the air, and an organ in the roof of its mouth checks the sample.',
      says: 'Squamate! Lizards and snakes use their tongues to sample what is around them.' },
    { id: 'ancestors', k: 'squam', name: 'Lizards long ago', ask: 'A reptile with no legs, whose ancestors were lizards over 100 million years ago.',
      says: 'Squamate! Snakes are thought to come from lizards that lived over 100 million years ago.' },
    { id: 'spurs', k: 'squam', name: 'Tiny leftover legs', ask: 'A boa constrictor, with two little spurs where back legs used to be.',
      says: 'Squamate! Boas keep tiny spurs, all that is left of their back legs.' },
    { id: 'dragon', k: 'squam', name: 'Gecko to dragon', ask: 'A group that runs from geckos a few centimetres long to the Komodo dragon, about 3 metres.',
      says: 'Squamate! Lizards run from tiny geckos to the Komodo dragon, about 3 metres long.' },
    { id: 'gallop', k: 'croc', name: 'A fast gallop', ask: 'A reptile that has been timed galloping at over 17 km an hour, though only for short runs.',
      says: 'Crocodilian! Galloping crocodiles have been timed at over 17 km an hour.' },
    { id: 'water', k: 'croc', name: 'Mostly in water', ask: 'It spends most of its time in water: fresh, salty or a mix of the two.',
      says: 'Crocodilian! Crocodilians live in fresh, salt and brackish water, and spend most of their time in it.' },
    { id: 'care', k: 'croc', name: 'Caring parents', ask: 'A reptile whose parents look after their young, as birds do.',
      says: 'Crocodilian! Crocodilians care for their young, just as birds do.' },
    { id: 'archo', k: 'croc', name: 'Cousin of dinosaurs', ask: 'A reptile in the archosaurs, the same big group as the dinosaurs and the birds.',
      says: 'Crocodilian! Crocodiles and alligators are archosaurs, like the dinosaurs and the birds.' }
  ];
  var RUN = 3.6, HOLD = 2.4;
  var QS = [
    { id: 'shed', q: 'What do all reptiles do from time to time as they grow?',
      opts: ['Shed their skin', 'Change colour', 'Lose their tails'], right: 0,
      why: 'All reptiles keep growing all their lives, and shed their skin regularly.' },
    { id: 'warm', q: 'How do most reptiles warm up?',
      opts: ['By basking in the sun', 'By shivering', 'By sleeping'], right: 0,
      why: 'Most reptiles get their body heat from around them, so they bask in sunny places.' },
    { id: 'eggs', q: 'Where do turtles lay their eggs?',
      opts: ['On land', 'In the sea', 'In trees'], right: 0,
      why: 'All turtles lay their eggs on land, even sea turtles.' },
    { id: 'carapace', q: 'What is the top shell of a turtle called?',
      opts: ['The carapace', 'The plastron', 'The scute'], right: 0,
      why: 'The top shell is the carapace. The bottom one is the plastron.' },
    { id: 'tongue', q: 'What do lizards and snakes use to sample the air?',
      opts: ['Their tongues', 'Their tails', 'Their ears'], right: 0,
      why: 'They flick their tongues, and an organ in the roof of the mouth checks the sample.' },
    { id: 'largest', q: 'Which is the largest group of reptiles?',
      opts: ['Squamates', 'Turtles', 'Crocodilians'], right: 0,
      why: 'Squamates, the lizards and snakes, are the largest group of reptiles.' },
    { id: 'gallop', q: 'How fast have galloping crocodiles been timed?',
      opts: ['Over 17 km an hour', 'Over 170 km an hour', 'Just 1 km an hour'], right: 0,
      why: 'Over 17 km an hour, though only for short runs.' },
    { id: 'archo', q: 'Which animals are in the same big group as crocodiles?',
      opts: ['Dinosaurs and birds', 'Frogs and fish', 'Snails and slugs'], right: 0,
      why: 'Crocodilians are archosaurs, like the dinosaurs and the birds.' }
  ];
  GG.REPTILE_FACTS = [
    'Most reptiles belong to three groups: turtles, squamates (lizards and snakes) and crocodilians. A fourth group, the tuatara, lives on islands off New Zealand.',
    'Reptiles have scaly skin with keratin and waxy fats in it, which keeps water in. They keep growing all their lives, and shed their skin regularly.',
    'Most reptiles get their body heat from around them, and warm up by basking in the sun.',
    'A turtle\u2019s shell is part of its skeleton. The top shell, the carapace, includes the backbone and ribs; the bottom shell is the plastron.',
    'All turtles lay their eggs on land, even sea turtles.',
    'Turtles range from the padloper tortoise, about 8 cm long, to the leatherback sea turtle, about 2 m.',
    'Squamates, the lizards and snakes, are the largest group of reptiles.',
    'Lizards and snakes use their tongues to sample what is around them, and an organ in the roof of the mouth checks the sample.',
    'Snakes are thought to come from lizards that lived over 100 million years ago. Boas still have tiny spurs where back legs used to be.',
    'Crocodilians, the crocodiles, alligators, caimans and gharials, live in warm parts of the world, in fresh, salt and brackish water.',
    'Galloping crocodiles have been timed at over 17 km an hour, though only for short runs.',
    'Crocodilians are archosaurs, like the dinosaurs and the birds, and they look after their young.'
  ];

  /* ---------- the pictures on the left, painted once ---------- */
  var TAU = Math.PI * 2, GOLD = '#ffd84a', SAND = '#e0c890', GRASS = '#7aa84a', WATER = '#3a7a9a';
  function words(c, t, x, y, px, col) { c.font = '800 ' + px + 'px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = col; c.fillText(t, x, y); }
  /* a turtle side on, facing right: s its shell's half-width */
  function turtle(c, x, y, s, col, shell) {
    c.fillStyle = col;
    ell(c, x + s * 1.05, y - s * 0.18, s * 0.3, s * 0.2);
    poly(c, [x - s * 0.6, y, x - s * 0.45, y + s * 0.38, x - s * 0.25, y + s * 0.38, x - s * 0.3, y]);
    poly(c, [x + s * 0.4, y, x + s * 0.35, y + s * 0.38, x + s * 0.6, y + s * 0.38, x + s * 0.65, y]);
    poly(c, [x - s * 0.95, y - s * 0.05, x - s * 1.2, y + s * 0.1, x - s * 0.9, y + s * 0.12]);
    c.fillStyle = shell || col;
    c.beginPath(); c.moveTo(x - s, y); c.quadraticCurveTo(x - s, y - s * 0.95, x, y - s * 0.95); c.quadraticCurveTo(x + s, y - s * 0.95, x + s, y); c.closePath(); c.fill();
    c.fillStyle = 'rgba(0,0,0,0.18)'; c.fillRect(x - s, y - s * 0.08, s * 2, s * 0.14);
    nib(c, 'rgba(0,0,0,0.25)', Math.max(1, s * 0.05));
    c.beginPath(); c.moveTo(x - s * 0.45, y - s * 0.05); c.lineTo(x - s * 0.3, y - s * 0.62); c.lineTo(x + s * 0.3, y - s * 0.62); c.lineTo(x + s * 0.45, y - s * 0.05); c.moveTo(x - s * 0.3, y - s * 0.62); c.lineTo(x - s * 0.7, y - s * 0.5); c.moveTo(x + s * 0.3, y - s * 0.62); c.lineTo(x + s * 0.7, y - s * 0.5); c.stroke();
    c.fillStyle = '#1a1a1a'; circ(c, x + s * 1.15, y - s * 0.24, Math.max(1, s * 0.05));
  }
  /* a lizard seen from above, bending: L its length, b how far it bends */
  function lizard(c, x, y, L, col, b, spots) {
    var N = 32, P = [], i, u, W = [];
    for (i = 0; i <= N; i++) { u = i / N; P.push([x - L / 2 + u * L, y + Math.sin(u * Math.PI * 2 + 0.6) * b * (0.4 + u * 0.6)]); W.push(L * (u < 0.8 ? 0.004 + u * 0.05 : 0.044 - (u - 0.8) * 0.05)); }
    nib(c, col, Math.max(2, L * 0.035)); c.lineCap = 'round';
    [[0.56, 1], [0.56, -1], [0.8, 1], [0.8, -1]].forEach(function (g) {
      var p = P[Math.round(g[0] * N)];
      c.beginPath(); c.moveTo(p[0], p[1]); c.lineTo(p[0] - L * 0.03, p[1] + g[1] * L * 0.11); c.lineTo(p[0] + L * 0.03, p[1] + g[1] * L * 0.14); c.stroke();
    });
    c.fillStyle = col; c.beginPath();
    for (i = 0; i <= N; i++) { var d = P[Math.min(N, i + 1)], q = P[Math.max(0, i - 1)], dx = d[0] - q[0], dy = d[1] - q[1], m = Math.hypot(dx, dy) || 1; if (i) c.lineTo(P[i][0] - dy / m * W[i], P[i][1] + dx / m * W[i]); else c.moveTo(P[i][0] - dy / m * W[i], P[i][1] + dx / m * W[i]); }
    for (i = N; i >= 0; i--) { d = P[Math.min(N, i + 1)]; q = P[Math.max(0, i - 1)]; dx = d[0] - q[0]; dy = d[1] - q[1]; m = Math.hypot(dx, dy) || 1; c.lineTo(P[i][0] + dy / m * W[i], P[i][1] - dx / m * W[i]); }
    c.closePath(); c.fill();
    poly(c, [P[N][0] - L * 0.03, P[N][1] - L * 0.045, P[N][0] + L * 0.1, P[N][1], P[N][0] - L * 0.03, P[N][1] + L * 0.045]);
    if (spots) { c.fillStyle = spots; for (i = 10; i <= 28; i += 3) circ(c, P[i][0], P[i][1], Math.max(1, L * 0.012)); }
    c.fillStyle = '#1a1a1a'; circ(c, P[N][0] + L * 0.02, P[N][1] - L * 0.025, Math.max(1, L * 0.011)); circ(c, P[N][0] + L * 0.02, P[N][1] + L * 0.025, Math.max(1, L * 0.011));
  }
  /* a snake along a wavy line, head at the right, with its forked tongue out when tongue is set */
  function snake(c, x, y, L, col, amp, ph, tongue) {
    var i, u, R = [];
    for (i = 0; i <= 30; i++) { u = i / 30; R.push([x - L / 2 + u * L, y + Math.sin(u * 6 + (ph || 0)) * amp * (0.3 + 0.7 * Math.sin(u * Math.PI * 0.9 + 0.1))]); }
    c.lineCap = 'round'; c.lineJoin = 'round';
    /* the body as one shape, thin at the tail and thick behind the head */
    var W = [], d, q, dx, dy, m;
    for (i = 0; i <= 30; i++) W.push(Math.max(3 * Math.min(1, 0.3 + i / 12), L * (0.014 + 0.05 * Math.min(1, i / 12))) / 2);
    c.fillStyle = col; c.beginPath();
    for (i = 0; i <= 30; i++) { d = R[Math.min(30, i + 1)]; q = R[Math.max(0, i - 1)]; dx = d[0] - q[0]; dy = d[1] - q[1]; m = Math.hypot(dx, dy) || 1; if (i) c.lineTo(R[i][0] - dy / m * W[i], R[i][1] + dx / m * W[i]); else c.moveTo(R[i][0] - dy / m * W[i], R[i][1] + dx / m * W[i]); }
    for (i = 30; i >= 0; i--) { d = R[Math.min(30, i + 1)]; q = R[Math.max(0, i - 1)]; dx = d[0] - q[0]; dy = d[1] - q[1]; m = Math.hypot(dx, dy) || 1; c.lineTo(R[i][0] + dy / m * W[i], R[i][1] - dx / m * W[i]); }
    c.closePath(); c.fill();
    var h = R[30]; ell(c, h[0] + L * 0.02, h[1], L * 0.045, L * 0.03);
    c.fillStyle = '#1a1a1a'; circ(c, h[0] + L * 0.035, h[1] - L * 0.012, Math.max(1, L * 0.008));
    if (tongue) { nib(c, '#d8303a', Math.max(1.5, L * 0.008)); c.beginPath(); c.moveTo(h[0] + L * 0.06, h[1]); c.lineTo(h[0] + L * 0.12, h[1]); c.lineTo(h[0] + L * 0.15, h[1] - L * 0.02); c.moveTo(h[0] + L * 0.12, h[1]); c.lineTo(h[0] + L * 0.15, h[1] + L * 0.02); c.stroke(); }
  }
  /* a crocodile side on, facing right: L its length; legs reach down by g (0 to 1) */
  function croc(c, x, y, L, col, g) {
    var h = L * 0.09, lg = L * 0.06 * (1 + (g || 0));
    c.fillStyle = col;
    poly(c, [x - L * 0.5, y, x - L * 0.3, y - h * 0.6, x - L * 0.12, y - h, x + L * 0.2, y - h, x + L * 0.3, y - h * 1.1, x + L * 0.36, y - h * 0.55, x + L * 0.5, y - h * 0.3, x + L * 0.5, y + h * 0.1, x + L * 0.32, y + h * 0.3, x + L * 0.12, y + h * 0.75, x - L * 0.2, y + h * 0.65, x - L * 0.5, y + h * 0.12]);
    nib(c, col, L * 0.025); c.lineCap = 'round';
    [[-0.08, 1], [0.12, -1]].forEach(function (p, i) {
      var lx = x + p[0] * L;
      c.beginPath(); c.moveTo(lx, y + h * 0.4); c.lineTo(lx + p[1] * L * 0.03, y + h * 0.4 + lg); c.lineTo(lx + p[1] * L * 0.03 + L * 0.03, y + h * 0.4 + lg); c.stroke();
    });
    c.fillStyle = 'rgba(0,0,0,0.22)'; for (var i = 0; i < 9; i++) { var bx = x - L * 0.32 + i * L * 0.055, top = y - h * (bx < x - L * 0.12 ? 0.6 + (bx - x + L * 0.32) / (L * 0.2) * 0.4 : 1); poly(c, [bx, top + h * 0.1, bx + L * 0.022, top - h * 0.3, bx + L * 0.044, top + h * 0.1]); }
    nib(c, 'rgba(0,0,0,0.35)', Math.max(1, L * 0.008)); sline(c, x + L * 0.33, y - h * 0.02, x + L * 0.5, y - h * 0.08);
    c.fillStyle = '#e8c84a'; circ(c, x + L * 0.3, y - h * 0.82, Math.max(1.5, L * 0.016));
    c.fillStyle = '#1a1a1a'; circ(c, x + L * 0.3, y - h * 0.82, Math.max(0.8, L * 0.007));
  }
  function paintThing(c, id) {
    c.lineCap = 'round'; c.lineJoin = 'round';
    var i;
    if (id === 'shell') {
      rect(c, '#e8e0cc', 18, 54, 184, 248);
      c.fillStyle = '#b8a070'; c.beginPath(); c.moveTo(30, 200); c.quadraticCurveTo(30, 92, 110, 92); c.quadraticCurveTo(190, 92, 190, 200); c.closePath(); c.fill();
      nib(c, '#f8f4e8', 6); sline(c, 44, 150, 176, 150);
      nib(c, '#f8f4e8', 4); for (i = 0; i < 7; i++) { var bx = 56 + i * 18; c.beginPath(); c.moveTo(bx, 150); c.quadraticCurveTo(bx - 4, 176, bx - 10, 196); c.stroke(); }
      words(c, 'backbone', 110, 128, 15, '#3a2a1a'); words(c, 'and ribs', 110, 228, 16, '#3a2a1a');
      words(c, 'in the shell', 110, 252, 16, '#3a2a1a');
    } else if (id === 'plastron') {
      rect(c, '#c8d8b8', 18, 54, 184, 248);
      turtle(c, 100, 160, 58, '#7a8a4a', '#8a6a3a');
      c.fillStyle = '#e8d090'; c.beginPath(); c.moveTo(48, 166); c.quadraticCurveTo(100, 194, 152, 166); c.lineTo(147, 160); c.lineTo(53, 160); c.closePath(); c.fill();
      words(c, 'carapace', 104, 78, 16, '#2a3a1a'); words(c, 'plastron', 104, 222, 16, '#2a3a1a');
      nib(c, '#2a3a1a', 2); sline(c, 100, 86, 100, 104); sline(c, 100, 212, 100, 184);
    } else if (id === 'eggs') {
      rect(c, '#8ac8e8', 18, 54, 184, 90); rect(c, WATER, 18, 104, 184, 40); rect(c, SAND, 18, 144, 184, 158);
      c.fillStyle = '#c8b070'; ell(c, 110, 236, 60, 26);
      c.fillStyle = '#f8f4e8'; for (i = 0; i < 9; i++) circ(c, 82 + (i % 4) * 18 + (Math.floor(i / 4) % 2) * 9, 228 + Math.floor(i / 4) * 12, 7);
      turtle(c, 150, 180, 30, '#5a7a5a', '#4a6a5a');
      words(c, 'eggs on land', 110, 282, 16, '#3a2a1a');
    } else if (id === 'sizes') {
      rect(c, '#a8d0e8', 18, 54, 184, 248);
      turtle(c, 100, 146, 56, '#3a4a5a', '#2a3a4a');
      turtle(c, 60, 236, 8, '#8a6a3a', '#a08040');
      words(c, '8 cm', 60, 264, 16, '#1a2a3a'); words(c, '2 m', 150, 222, 16, '#1a2a3a');
    } else if (id === 'tongue') {
      rect(c, '#c8b890', 18, 54, 184, 248);
      snake(c, 96, 172, 150, '#5a7a3a', 14, 0, true);
      nib(c, 'rgba(255,255,255,0.7)', 2); for (i = 0; i < 3; i++) { c.beginPath(); c.arc(176, 172, 10 + i * 9, -0.7, 0.7); c.stroke(); }
      words(c, 'tasting the air', 110, 260, 16, '#3a2a1a');
    } else if (id === 'ancestors') {
      rect(c, '#d8c8a0', 18, 54, 184, 248);
      lizard(c, 110, 112, 140, '#8a7a4a', 6);
      nib(c, '#3a2a1a', 3); sline(c, 110, 140, 110, 176); c.fillStyle = '#3a2a1a'; poly(c, [110, 186, 102, 172, 118, 172]);
      snake(c, 106, 222, 150, '#6a7a4a', 10, 1);
      words(c, '100 million years', 110, 278, 15, '#3a2a1a');
    } else if (id === 'spurs') {
      rect(c, '#6a8a5a', 18, 54, 184, 248);
      snake(c, 110, 150, 164, '#a08a6a', 22, 2.2);
      c.fillStyle = '#3a2a1a'; poly(c, [64, 144, 60, 156, 68, 148]); poly(c, [72, 144, 70, 157, 77, 148]);
      nib(c, '#ffffff', 2); c.beginPath(); c.arc(69, 149, 15, 0, TAU); c.stroke();
      words(c, 'spurs', 69, 180, 16, '#ffffff');
      words(c, 'boa constrictor', 110, 270, 16, '#ffffff');
    } else if (id === 'dragon') {
      rect(c, '#e0d0a0', 18, 54, 184, 248);
      lizard(c, 108, 140, 170, '#7a6a5a', 10, '#5a4a3a');
      lizard(c, 52, 232, 30, '#5aa04a', 2);
      words(c, 'gecko', 52, 260, 15, '#3a2a1a'); words(c, '3 metres', 150, 240, 16, '#3a2a1a');
    } else if (id === 'gallop') {
      rect(c, '#bfe0f0', 18, 54, 184, 150); rect(c, SAND, 18, 204, 184, 98);
      croc(c, 110, 180, 170, '#4a6a3a', 0.6);
      nib(c, 'rgba(60,40,20,0.5)', 3); for (i = 0; i < 3; i++) sline(c, 28, 168 + i * 12, 46, 168 + i * 12);
      words(c, 'over 17 km an hour', 110, 262, 15, '#3a2a1a');
    } else if (id === 'water') {
      rect(c, '#bfe0f0', 18, 54, 184, 100); rect(c, WATER, 18, 154, 184, 148);
      croc(c, 110, 160, 170, '#4a5a3a', 0);
      c.fillStyle = 'rgba(58,122,154,0.75)'; c.fillRect(18, 160, 184, 142);
      nib(c, 'rgba(255,255,255,0.4)', 2); for (i = 0; i < 5; i++) sline(c, 30 + i * 36, 176 + (i % 2) * 20, 50 + i * 36, 176 + (i % 2) * 20);
      words(c, 'fresh and salty', 110, 252, 16, '#ffffff'); words(c, 'water', 110, 274, 16, '#ffffff');
    } else if (id === 'care') {
      rect(c, '#bfe0c0', 18, 54, 184, 120); rect(c, '#8a7a4a', 18, 174, 184, 128);
      croc(c, 104, 160, 160, '#4a6a3a', 0);
      for (i = 0; i < 3; i++) croc(c, 54 + i * 56, 236 + (i % 2) * 10, 50, '#6a8a4a', 0);
      words(c, 'young ones', 110, 282, 16, '#ffffff');
    } else {
      rect(c, '#e8dcc0', 18, 54, 184, 248);
      croc(c, 110, 128, 150, '#4a6a3a', 0);
      /* a long-necked dinosaur and a bird beside it, as dark shapes */
      c.fillStyle = '#7a6a5a'; ell(c, 76, 228, 30, 16); poly(c, [96, 222, 120, 172, 128, 176, 106, 232]); ell(c, 126, 172, 8, 5);
      nib(c, '#7a6a5a', 5); sline(c, 64, 240, 64, 262); sline(c, 88, 240, 88, 262); sline(c, 48, 228, 26, 240);
      c.fillStyle = '#5a6a8a'; ell(c, 166, 238, 13, 9); circ(c, 176, 228, 6); poly(c, [181, 227, 190, 229, 181, 231]);
      nib(c, '#5a6a8a', 2); sline(c, 164, 246, 162, 258); sline(c, 170, 246, 170, 258);
      words(c, 'archosaurs', 110, 284, 16, '#3a2a1a');
    }
  }

  /* ---------- the board on the right ---------- */
  var CX = 308, CY = 200, BG = '#2a2416';
  var IX = { turtle: 252, squam: 308, croc: 364 }, IY = 86;
  function sign(c, k, x, y, col) {
    col = col || '#e4dcc8';
    if (k === 'turtle') { turtle(c, x - 2, y + 6, 13, col); return; }
    if (k === 'squam') { snake(c, x - 2, y, 30, col, 4, 0); return; }
    croc(c, x, y + 2, 40, col, 0);
  }
  function board(c, C, e, t) {
    GG.dr.signs(c, RQ, 'screen-reptiles', BG, 0.6, function (e2) {
      KINDS.forEach(function (K) { sign(e2, K.id, IX[K.id], IY); });
    });
    if (e <= 0) return;
    var k = C.k, g = ease(clamp((e - 0.1) / 0.4, 0, 1)), d = clamp((e - 0.55) / 0.3, 0, 1), i;
    c.globalAlpha = clamp(e * 3, 0, 1); nib(c, GOLD, 3); c.beginPath(); c.arc(IX[k], IY, 21, 0, TAU); c.stroke();
    c.globalAlpha = g;
    if (k === 'turtle') {
      /* a gold turtle, its shell showing the backbone and ribs inside it */
      turtle(c, CX, CY + 30, 70, 'rgba(255,216,74,0.45)', 'rgba(255,216,74,0.3)');
      var p = 0.5 + 0.5 * Math.sin(t * 3);
      nib(c, GOLD, 5); sline(c, CX - 60, CY - 2, CX + 60, CY - 2);
      nib(c, 'rgba(255,216,74,' + (0.6 + 0.4 * p).toFixed(3) + ')', 3);
      for (i = 0; i < 6; i++) { var bx = CX - 45 + i * 18; c.beginPath(); c.moveTo(bx, CY - 2); c.quadraticCurveTo(bx - 4, CY + 14, bx - 8, CY + 26); c.stroke(); }
    } else if (k === 'squam') {
      /* a gold snake slides along, flicking its tongue */
      snake(c, CX - 4, CY, 160, GOLD, 16, -t * 4, Math.sin(t * 6) > 0);
    } else {
      /* a gold crocodile gallops, its legs reaching out and back */
      var gl = 0.5 + 0.5 * Math.sin(t * 9);
      croc(c, CX, CY + 10 - gl * 8, 170, GOLD, gl);
    }
    c.globalAlpha = d;
    c.font = '800 15px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = GOLD;
    c.fillText(SAY[k], CX, 282);
    c.fillStyle = '#d4dae4'; c.fillText(kindOf(k).name.toLowerCase(), CX, 122);
    c.globalAlpha = 1;
  }
  var SAY = { turtle: 'a shell of bone', squam: 'lizards and snakes', croc: 'crocodiles and kin' };

  /* the key at the side: the three signs */
  function icon(c, id, x, y) {
    rect(c, BG, x - 16, y - 16, 32, 32);
    sign(c, id, x, y);
  }
  var effect = GG.dr.keyFx('Which reptile', KINDS, icon);

  /* ------------------------------------------------------------------ */
  var RQ = GG.Reptiles = GG.dr.kit('reptiles', CARDS, KINDS, QS, RUN, HOLD, PER_DAY), order = RQ.order, cardOf = RQ.cardOf, kindOf = RQ.kindOf;
  GG.pickTable(RQ, {
    key: 'reptiles', pre: 'rq', per: PER_DAY, order: order, qs: QS, facts: GG.REPTILE_FACTS, next: 'nextCard',
    intro: 'Reptiles have dry, scaly skin. Most belong to three groups: turtles, with a shell of bone; squamates, which are the lizards and snakes; and crocodilians, the crocodiles, alligators and their kin.',
    q: 'Is it a turtle, a squamate or a crocodilian?',
    run: 'Watch it move\u2026', more: 'And a question about reptiles:',
    at: 'the reptile board'
  });
  GG.tableBase(RQ, { label: ['REPTILES', 'reptile board'], prompt: ['Tap to find out about turtles, lizards, snakes and crocodiles', 'Tap to look at today\u2019s reptile cards'], spot: [180, -300, -1180, 9, true, 2], key: 'reptiles', pre: 'rq', hint: 'Near here there is a reptile board. Is each one a turtle, a squamate or a crocodilian?', wait: WAIT, qs: QS, cw: CW, ch: CH,
    /* a little gold turtle on a dark board, on a stand. Painted once */
    sprite: [50, 54, function (c) {
      GG.dr.stand(c);
      c.fillStyle = BG; c.fillRect(-18, -46, 36, 30);
      c.fillStyle = GOLD; c.beginPath(); c.moveTo(-10, -26); c.quadraticCurveTo(-10, -38, 0, -38); c.quadraticCurveTo(10, -38, 10, -26); c.closePath(); c.fill();
      c.beginPath(); c.ellipse(12, -29, 3.5, 2.5, 0, 0, Math.PI * 2); c.fill();
      c.fillRect(-7, -26, 3, 4); c.fillRect(4, -26, 3, 4);
    }], draw: ['rq-stage', GG.dr.scene(RQ, 'screen-reptiles', BG, '#e2e6ea', '#f2f4f6', '#e2e6ea', paintThing, board, label, SAY), effect, cardOf, order, kindOf, RUN, HOLD, 508, true] });
})(window.GG = window.GG || {});
