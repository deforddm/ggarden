/* Guin's Garden - v1.247: Gastropod, bivalve or cephalopod?

   A shell board: on the left of the card, a picture of a mollusc, like a
   garden snail, an oyster with its pearl, a bay scallop or an octopus; on
   the right, a dark board with three little signs along the top, a coiled
   shell, a pair of hinged shells and an octopus. Each day three cards
   come up, one at a time, out of twelve, and she says whether it is a
   gastropod, a bivalve or a cephalopod. Then the board shows it moving: a
   gold snail crawls along on its one big foot, a gold clam opens and
   shuts on its hinge, or a gold squid shoots away by jet propulsion.
   Every fact was checked (December 2026):
   - OpenStax, Concepts of Biology, 15.4 Mollusks and Annelids: the name
     mollusca means a soft body; molluscs have a muscular foot, used for
     moving about and for holding on, and a mantle, a flap of tissue over
     the visceral mass, which holds most of the organs; the mantle may or
     may not make a shell; gastropods (stomach foot) include snails,
     slugs, conchs, sea hares and sea butterflies; they usually have a
     coiled shell, some have a reduced shell, their foot is shaped for
     crawling, and most have a head with tentacles that hold up eyes;
     bivalves (two shells) include clams, oysters, mussels, scallops and
     geoducks, and live inside a pair of shells, or valves, hinged at the
     back; cephalopods (head foot) include octopuses, squids, cuttlefish
     and nautilus; their foot is shaped into tentacles and a funnel, used
     for moving; octopuses and squid have suckers on their tentacles;
     squids and octopuses show vivid colours, used for camouflage; all
     cephalopods have complex eyes; the octopus has no shell, and the
     nautilus lives inside a spiral shell with many chambers; cephalopods
     can move quickly by jet propulsion.
   - Natural History Museum, Discover: molluscs: molluscs are
     invertebrates, animals without a backbone, and some grow shells to
     protect their soft bodies; slugs and snails live on land, in the sea
     and in fresh water; conch snails make leaps to escape predators; some
     bivalves bore through solid rock; octopuses have blue blood, three
     hearts and a doughnut-shaped brain; the giant squid and the colossal
     squid are the largest invertebrates.
   - Natural History Museum, How do oysters make pearls?: pearls are made
     by sea oysters and freshwater mussels, as a defence against something
     that gets inside the shell; the mollusc slowly puts layers round it,
     of the same materials as its shell, making nacre, also called
     mother-of-pearl.
   - Florida Fish and Wildlife Conservation Commission, Bay scallop: a
     bivalve with two shells; rows of blue eyespots along the edge of its
     mantle; it can swim by clapping its shells together; it lives in
     seagrass meadows in shallow water.
   Sparkles: 1 for each day's three, 1 more when all three were right, and
   1 for each of eight questions answered (one a day, after the three).
   Saved: Save.data.molluscs = { days, right (days with all three right),
   best, day, got (that day's answers: card id -> kind id), gotDay, q, qDay,
   qId, hinted }. */
(function (GG) {
  'use strict';
  var label = GG.dr.pillFn('rgba(20,30,40,0.8)');
  var rect = GG.dr.rect, nib = GG.dr.nib, sline = GG.dr.sline, poly = GG.dr.poly;
  var clamp = GG.dr.clamp, ease = GG.dr.ease, circ = GG.dr.circ, ell = GG.dr.ell;
  var WAIT = 5265;
  var CW = 600, CH = 400;
  var PER_DAY = 3;
  var KINDS = [
    { id: 'gastro', name: 'Gastropod', short: 'Gastropod', secret: 'Means stomach foot' },
    { id: 'bivalve', name: 'Bivalve', short: 'Bivalve', secret: 'Means two shells' },
    { id: 'cephalo', name: 'Cephalopod', short: 'Cephalopod', secret: 'Means head foot' }
  ];
  var CARDS = [
    { id: 'snail', k: 'gastro', name: 'A garden snail', ask: 'A garden snail, crawling along on one big muscular foot under its coiled shell.',
      says: 'Gastropod! Gastropod means stomach foot, and a snail crawls along on its one big foot.' },
    { id: 'slug', k: 'gastro', name: 'A slug', ask: 'A slug, like a snail but with a much smaller shell.',
      says: 'Gastropod! Slugs are gastropods too. Some gastropods have only a small shell.' },
    { id: 'eyes', k: 'gastro', name: 'Eyes on stalks', ask: 'A snail\u2019s head, with tentacles that hold up its eyes.',
      says: 'Gastropod! Most gastropods have a head with tentacles that hold up their eyes.' },
    { id: 'conch', k: 'gastro', name: 'A leaping conch', ask: 'A big sea snail called a conch, which leaps to get away from danger.',
      says: 'Gastropod! Conch snails are gastropods, and they can make big leaps to escape danger.' },
    { id: 'hinge', k: 'bivalve', name: 'Two hinged shells', ask: 'A clam, shut inside a pair of shells joined by a hinge.',
      says: 'Bivalve! Bivalve means two shells. A clam\u2019s pair of shells is joined by a hinge.' },
    { id: 'pearl', k: 'bivalve', name: 'An oyster\u2019s pearl', ask: 'A sea oyster, which wraps something that gets inside its shell in shiny layers, making a pearl.',
      says: 'Bivalve! Oysters make pearls from layers of nacre, also called mother-of-pearl.' },
    { id: 'scallop', k: 'bivalve', name: 'A bay scallop', ask: 'A bay scallop, with rows of tiny blue eyes, which swims by clapping its two shells together.',
      says: 'Bivalve! A bay scallop has rows of blue eyespots, and swims by clapping its two shells.' },
    { id: 'borer', k: 'bivalve', name: 'Holes in a rock', ask: 'Shelled animals that can bore holes into solid rock.',
      says: 'Bivalve! Some bivalves can bore their way into solid rock.' },
    { id: 'octopus', k: 'cephalo', name: 'An octopus', ask: 'An octopus, a sea animal with three hearts and blue blood.',
      says: 'Cephalopod! An octopus has blue blood, three hearts and a ring-shaped brain.' },
    { id: 'squid', k: 'cephalo', name: 'The giant squid', ask: 'The giant squid, one of the two largest animals without a backbone.',
      says: 'Cephalopod! The giant squid and the colossal squid are the largest animals without a backbone.' },
    { id: 'nautilus', k: 'cephalo', name: 'A nautilus', ask: 'A nautilus, which lives inside a spiral shell divided into many chambers.',
      says: 'Cephalopod! The nautilus is a cephalopod that lives in a spiral shell with many chambers.' },
    { id: 'jet', k: 'cephalo', name: 'Jet propulsion', ask: 'A squid shooting away fast by squirting water out through a funnel.',
      says: 'Cephalopod! Cephalopods can move fast by jet propulsion, squirting water out of a funnel.' }
  ];
  var RUN = 3.6, HOLD = 2.4;
  var QS = [
    { id: 'soft', q: 'What does the name mollusc mean?',
      opts: ['Soft body', 'Hard shell', 'Eight arms'], right: 0,
      why: 'The name mollusc means soft body.' },
    { id: 'backbone', q: 'Do molluscs have a backbone?',
      opts: ['No, none of them do', 'Yes, all of them do', 'Only the octopus does'], right: 0,
      why: 'Molluscs are invertebrates: animals that do not have a backbone.' },
    { id: 'mantle', q: 'What is a mollusc\u2019s mantle?',
      opts: ['A flap of tissue over its insides', 'One of its eyes', 'A kind of pearl'], right: 0,
      why: 'The mantle is a flap of tissue over the body\u2019s insides, and it can make a shell.' },
    { id: 'foot', q: 'What does a mollusc mostly use its muscular foot for?',
      opts: ['Moving about', 'Making pearls', 'Breathing air'], right: 0,
      why: 'A mollusc\u2019s muscular foot is mostly for moving about, and for holding on.' },
    { id: 'nacre', q: 'What are a pearl\u2019s shiny layers called?',
      opts: ['Mother-of-pearl', 'Frozen seawater', 'Sea glass'], right: 0,
      why: 'A pearl is made of layers of nacre, also called mother-of-pearl, made of the same things as the shell.' },
    { id: 'suckers', q: 'Which molluscs have suckers on their tentacles?',
      opts: ['Octopuses and squid', 'Snails and slugs', 'Clams and oysters'], right: 0,
      why: 'Octopuses and squid have suckers on their tentacles.' },
    { id: 'where', q: 'Where do gastropods live?',
      opts: ['On land, in the sea and in fresh water', 'Only in the sea', 'Only on land'], right: 0,
      why: 'Gastropods like slugs and snails live on land, in the sea and in fresh water.' },
    { id: 'which', q: 'Which of these is a cephalopod?',
      opts: ['A cuttlefish', 'A sea butterfly', 'An oyster'], right: 0,
      why: 'Cuttlefish are cephalopods, like octopuses and squid. A sea butterfly is a gastropod, and an oyster is a bivalve.' }
  ];
  GG.MOLLUSC_FACTS = [
    'Molluscs are animals without a backbone. Their name means soft body, and many grow a shell to protect it.',
    'Most molluscs have a muscular foot for moving about and holding on, and a flap of tissue called the mantle, which can make a shell.',
    'Gastropod means stomach foot. Snails, slugs, conchs, sea hares and sea butterflies are gastropods.',
    'Most gastropods have a head with tentacles that hold up their eyes. Gastropods live on land, in the sea and in fresh water.',
    'Bivalve means two shells. A bivalve lives inside a pair of shells joined by a hinge. Clams, oysters, mussels and scallops are bivalves.',
    'A bay scallop has rows of blue eyespots along its edge, and swims by clapping its two shells together.',
    'Pearls are made by sea oysters and freshwater mussels. They wrap something that gets inside the shell in layers of nacre, or mother-of-pearl.',
    'Cephalopod means head foot. Octopuses, squid, cuttlefish and the nautilus are cephalopods.',
    'A cephalopod\u2019s foot is shaped into tentacles and a funnel. Cephalopods can move fast by jet propulsion.',
    'An octopus has blue blood, three hearts and a ring-shaped brain.',
    'The giant squid and the colossal squid are the largest animals without a backbone.'
  ];

  /* ---------- the molluscs, drawn the same in the pictures and on the board ---------- */
  var TAU = Math.PI * 2, GOLD = '#ffd84a';
  /* a coiled shell: a round shell with its spiral drawn in */
  function coil(c, x, y, r, col, line) {
    c.fillStyle = col; circ(c, x, y, r);
    nib(c, line, Math.max(1.5, r / 9)); c.beginPath();
    for (var i = 0; i <= 40; i++) { var a = i / 40 * TAU * 2.4, q = r * (0.92 - i / 40 * 0.8); c.lineTo(x + Math.cos(a) * q, y + Math.sin(a) * q); }
    c.stroke();
  }
  /* a snail, its foot flat along y, facing right; w: how far the foot ripples */
  function snail(c, x, y, s, body, shell, line, w) {
    w = w || 0;
    c.fillStyle = body; ell(c, x, y, 34 * s, 7 * s); ell(c, x + 28 * s, y - 6 * s, 8 * s, 7 * s);
    nib(c, body, 2.4 * s); sline(c, x + 31 * s, y - 10 * s, x + 36 * s + w, y - 26 * s); sline(c, x + 26 * s, y - 10 * s, x + 25 * s, y - 24 * s);
    c.fillStyle = line; circ(c, x + 36 * s + w, y - 26 * s, 2 * s); circ(c, x + 25 * s, y - 24 * s, 2 * s);
    coil(c, x - 4 * s, y - 15 * s, 16 * s, shell, line);
  }
  /* one valve of a bivalve, hinged at hx, hy, turned by a; up: the top one */
  function valve(c, hx, hy, w, h, a, up, col, line) {
    c.save(); c.translate(hx, hy); c.rotate(a);
    c.fillStyle = col; c.beginPath(); c.moveTo(0, 0);
    if (up) c.ellipse(w / 2, 0, w / 2, h, 0, Math.PI, TAU); else c.ellipse(w / 2, 0, w / 2, h, 0, Math.PI, 0, true);
    c.closePath(); c.fill();
    nib(c, line, 1.6);
    for (var i = 1; i < 6; i++) { var b = Math.PI + (up ? 1 : -1) * i * Math.PI / 6; sline(c, 0, 0, w / 2 + Math.cos(b) * w / 2 * 0.92, Math.sin(b) * h * 0.92); }
    c.restore();
  }
  function clam(c, x, y, w, h, open, col, line) {
    valve(c, x, y, w, h, 0.08, false, col, line);
    valve(c, x, y, w, h, -open, true, col, line);
    rect(c, line, x - 4, y - 3, 8, 6);
  }
  /* an octopus: its round head over eight curling arms */
  function octopus(c, x, y, r, col, t) {
    nib(c, col, r * 0.2);
    for (var i = 0; i < 8; i++) {
      var x0 = x + (i - 3.5) * r * 0.2, d = (i - 3.5) / 3.5;
      c.beginPath(); c.moveTo(x0, y + r * 0.5);
      for (var j = 1; j <= 10; j++) { var u = j / 10; c.lineTo(x0 + d * r * 1.1 * u + Math.sin(u * 5 + i + t) * r * 0.16 * u, y + r * 0.5 + u * r * 1.5 - Math.abs(d) * u * u * r * 0.5); }
      c.stroke();
    }
    c.fillStyle = col; ell(c, x, y, r * 0.85, r * 0.75);
    c.fillStyle = '#ffffff'; circ(c, x - r * 0.32, y + r * 0.2, r * 0.17); circ(c, x + r * 0.32, y + r * 0.2, r * 0.17);
    c.fillStyle = '#1a1a1a'; circ(c, x - r * 0.3, y + r * 0.22, r * 0.08); circ(c, x + r * 0.34, y + r * 0.22, r * 0.08);
  }
  /* a squid, head towards a, long by l; its tail goes first when it jets */
  function squid(c, x, y, l, a, col, t) {
    c.save(); c.translate(x, y); c.rotate(a);
    nib(c, col, l * 0.03);
    for (var i = 0; i < 8; i++) { var o = (i - 3.5) * l * 0.02; c.beginPath(); c.moveTo(l * 0.36, o); c.quadraticCurveTo(l * 0.5, o * 2 + Math.sin(t * 3 + i) * l * 0.02, l * 0.6, o * 2.6); c.stroke(); }
    nib(c, col, l * 0.018);
    [-1, 1].forEach(function (s) { c.beginPath(); c.moveTo(l * 0.36, s * l * 0.02); c.quadraticCurveTo(l * 0.62, s * l * 0.08 + Math.sin(t * 2) * l * 0.03, l * 0.86, s * l * 0.05); c.stroke(); });
    c.fillStyle = col; ell(c, 0, 0, l * 0.34, l * 0.09);
    poly(c, [-l * 0.24, 0, -l * 0.42, -l * 0.13, -l * 0.38, 0, -l * 0.42, l * 0.13]);
    ell(c, l * 0.34, 0, l * 0.06, l * 0.06);
    c.fillStyle = '#1a1a1a'; circ(c, l * 0.35, -l * 0.02, l * 0.022);
    c.restore();
  }
  function words(c, t, x, y, px, col) { c.font = '800 ' + px + 'px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = col; c.fillText(t, x, y); }

  /* ---------- the pictures on the left, painted once ---------- */
  function sea(c, deep) {
    var g = c.createLinearGradient(0, 54, 0, 302); g.addColorStop(0, deep ? '#123048' : '#6ab4d8'); g.addColorStop(1, deep ? '#06101c' : '#2a7aa8');
    c.fillStyle = g; c.fillRect(18, 54, 184, 248);
  }
  function paintThing(c, id) {
    c.lineCap = 'round'; c.lineJoin = 'round';
    var i;
    rect(c, '#eaf0f2', 18, 54, 184, 248);
    if (id === 'snail') {
      rect(c, '#cfe8f4', 18, 54, 184, 160); rect(c, '#7ab85a', 18, 214, 184, 88);
      nib(c, '#5a9a40', 3); for (i = 0; i < 12; i++) sline(c, 26 + i * 15, 214, 30 + i * 15, 202);
      snail(c, 104, 236, 2.3, '#c8a890', '#c8783a', '#6a3a1a');
    } else if (id === 'slug') {
      rect(c, '#dcecd4', 18, 54, 184, 248);
      c.fillStyle = '#5aa040'; c.save(); c.translate(110, 196); c.rotate(-0.2); ell(c, 0, 0, 96, 52); c.restore();
      nib(c, '#3a8030', 3); sline(c, 22, 216, 196, 178);
      c.fillStyle = '#b8743a'; ell(c, 104, 196, 72, 15); ell(c, 166, 188, 14, 12);
      c.fillStyle = '#9a5a2a'; ell(c, 86, 186, 30, 13);
      nib(c, '#b8743a', 5); sline(c, 170, 180, 182, 150); sline(c, 162, 180, 162, 154);
      c.fillStyle = '#3a2010'; circ(c, 182, 150, 4.5); circ(c, 162, 154, 4.5);
    } else if (id === 'eyes') {
      rect(c, '#cfe8f4', 18, 54, 184, 248);
      c.fillStyle = '#c8a890'; c.beginPath(); c.moveTo(18, 302); c.quadraticCurveTo(40, 200, 120, 196); c.quadraticCurveTo(178, 196, 190, 250); c.lineTo(190, 302); c.closePath(); c.fill();
      nib(c, '#c8a890', 13); sline(c, 104, 204, 76, 96); sline(c, 148, 204, 168, 100);
      nib(c, '#c8a890', 9); sline(c, 92, 236, 60, 226); sline(c, 168, 238, 192, 232);
      [[76, 92], [168, 96]].forEach(function (p) { c.fillStyle = '#2a1a10'; circ(c, p[0], p[1], 11); c.fillStyle = '#ffffff'; circ(c, p[0] - 3, p[1] - 4, 3.5); });
    } else if (id === 'conch') {
      sea(c); rect(c, '#e8d8a8', 18, 262, 184, 40);
      nib(c, 'rgba(255,255,255,0.75)', 3); c.setLineDash([6, 7]); c.beginPath(); c.moveTo(40, 268); c.quadraticCurveTo(70, 150, 104, 170); c.stroke(); c.setLineDash([]);
      c.save(); c.translate(124, 160); c.rotate(-0.35);
      /* the conch: a big body whorl with knobs on its shoulder, a pointed spire and a pink lip */
      c.fillStyle = '#f0d0b0'; c.beginPath(); c.moveTo(-60, 6); c.quadraticCurveTo(-24, -40, 28, -34); c.quadraticCurveTo(56, -28, 52, 2); c.quadraticCurveTo(40, 30, -10, 28); c.quadraticCurveTo(-38, 24, -60, 6); c.closePath(); c.fill();
      c.fillStyle = '#e8c09a'; poly(c, [30, -34, 86, -20, 50, 2]);
      nib(c, '#c8946a', 2.5); sline(c, 44, -30, 58, -6); sline(c, 60, -26, 68, -12); sline(c, 72, -22, 76, -16);
      c.fillStyle = '#e8c09a'; [[-30, -24], [-10, -33], [10, -36]].forEach(function (p) { poly(c, [p[0] - 6, p[1] + 4, p[0], p[1] - 12, p[0] + 6, p[1] + 4]); });
      c.fillStyle = '#f29a8a'; ell(c, -4, 14, 40, 13); c.fillStyle = '#f8c4b8'; ell(c, -2, 13, 26, 7);
      c.restore();
    } else if (id === 'hinge') {
      rect(c, '#cfe8f4', 18, 54, 184, 170); rect(c, '#e8d8a8', 18, 224, 184, 78);
      clam(c, 50, 200, 124, 50, 0.28, '#e8dcc8', '#9a8a70');
      c.fillStyle = '#f4b8a0'; ell(c, 124, 186, 30, 7);
      words(c, 'hinge', 52, 244, 16, '#5a4a30'); nib(c, '#5a4a30', 2); sline(c, 52, 234, 51, 208);
    } else if (id === 'pearl') {
      sea(c); rect(c, '#c8b888', 18, 262, 184, 40);
      valve(c, 46, 222, 130, 46, 0.05, false, '#8a8a80', '#5a5a50');
      c.fillStyle = '#ece6f2'; ell(c, 112, 222, 56, 30);
      valve(c, 46, 222, 130, 46, -0.9, true, '#9a9a90', '#5a5a50');
      c.fillStyle = '#e4e0ec'; c.save(); c.translate(46, 222); c.rotate(-0.9); ell(c, 66, -6, 52, 30); c.restore();
      c.fillStyle = '#ffffff'; circ(c, 116, 222, 15); c.fillStyle = '#dcd8e8'; circ(c, 120, 226, 9); c.fillStyle = '#ffffff'; circ(c, 111, 216, 5);
    } else if (id === 'scallop') {
      sea(c); rect(c, '#d8c898', 18, 270, 184, 32);
      nib(c, '#3a8a4a', 6); for (i = 0; i < 7; i++) { c.beginPath(); c.moveTo(26 + i * 28, 272); c.quadraticCurveTo(20 + i * 28 + (i % 2 ? 12 : -8), 200, 30 + i * 28, 150 + (i % 3) * 16); c.stroke(); }
      c.fillStyle = '#9a8a8a'; c.beginPath(); c.moveTo(110, 246);
      for (i = 0; i <= 10; i++) { var a = Math.PI * 1.15 + i / 10 * Math.PI * 0.7, q = 76 + (i % 2) * 5; c.lineTo(110 + Math.cos(a) * q, 246 + Math.sin(a) * q); }
      c.closePath(); c.fill();
      rect(c, '#8a7a7a', 86, 238, 48, 14);
      nib(c, '#6a5a5a', 2); for (i = 1; i < 10; i++) { var b = Math.PI * 1.15 + i / 10 * Math.PI * 0.7; sline(c, 110, 246, 110 + Math.cos(b) * 70, 246 + Math.sin(b) * 70); }
      c.fillStyle = '#2a6ad8'; for (i = 0; i <= 14; i++) { var e2 = Math.PI * 1.17 + i / 14 * Math.PI * 0.66; circ(c, 110 + Math.cos(e2) * 82, 246 + Math.sin(e2) * 82, 3.2); }
    } else if (id === 'borer') {
      rect(c, '#9a9488', 18, 54, 184, 248);
      c.fillStyle = '#8a8478'; [[50, 90, 40], [150, 120, 50], [80, 230, 46], [170, 260, 34]].forEach(function (p) { circ(c, p[0], p[1], p[2]); });
      [[70, 120, 16], [140, 104, 13], [118, 172, 20], [58, 216, 12], [160, 230, 15], [96, 266, 11]].forEach(function (p) {
        c.fillStyle = '#3a3630'; circ(c, p[0], p[1], p[2]); c.fillStyle = '#5a554c'; circ(c, p[0] + p[2] * 0.2, p[1] + p[2] * 0.2, p[2] * 0.7);
      });
      c.fillStyle = '#efe6d4'; ell(c, 118, 174, 13, 9); nib(c, '#a8987a', 1.5); sline(c, 106, 174, 130, 174);
    } else if (id === 'octopus') {
      sea(c); rect(c, '#c8b888', 18, 280, 184, 22);
      octopus(c, 110, 140, 56, '#d0603a', 0);
      c.fillStyle = '#f0b090'; [[64, 230], [86, 246], [134, 246], [156, 230], [72, 200], [148, 200]].forEach(function (p) { circ(c, p[0], p[1], 3.5); });
    } else if (id === 'squid') {
      sea(c, true);
      c.fillStyle = 'rgba(255,255,255,0.5)'; [[40, 80], [170, 110], [60, 270], [180, 250], [120, 70]].forEach(function (p) { circ(c, p[0], p[1], 1.6); });
      squid(c, 104, 176, 190, -0.55, '#c04a3a', 0);
    } else if (id === 'nautilus') {
      sea(c);
      nib(c, '#e8c8a8', 5); for (i = 0; i < 7; i++) { c.beginPath(); c.moveTo(70, 190 + i * 3); c.quadraticCurveTo(46, 196 + i * 8, 28 + i * 3, 214 + i * 6); c.stroke(); }
      /* the shell cut in half: its spiral, and the walls between its chambers */
      c.fillStyle = '#f4ece0'; circ(c, 122, 174, 62);
      nib(c, '#c8784a', 6); for (i = 0; i < 5; i++) { c.beginPath(); c.arc(122, 174, 58, -2.4 + i * 0.32, -2.25 + i * 0.32); c.stroke(); }
      var sp = function (a) { var q = 62 * (0.92 - a / (TAU * 2.4) * 0.8); return [122 + Math.cos(a) * q, 174 + Math.sin(a) * q]; };
      nib(c, '#8a5a3a', 3); c.beginPath(); for (i = 0; i <= 48; i++) { var z = sp(i / 48 * TAU * 2.4); c.lineTo(z[0], z[1]); } c.stroke();
      nib(c, '#a8805a', 2); for (var a = 0.3; a < TAU * 1.35; a += 0.5) { var z0 = sp(a), z1 = sp(a + TAU); c.beginPath(); c.moveTo(z0[0], z0[1]); c.quadraticCurveTo((z0[0] + z1[0]) / 2 + 4, (z0[1] + z1[1]) / 2 + 4, z1[0], z1[1]); c.stroke(); }
      c.fillStyle = '#e0c8a8'; ell(c, 70, 190, 14, 22);
    } else {
      sea(c);
      /* it shoots off tail first, the water squirting out near its head */
      c.fillStyle = 'rgba(255,255,255,0.8)'; [[150, 214, 12], [168, 236, 9], [182, 256, 7], [140, 236, 7]].forEach(function (p) { circ(c, p[0], p[1], p[2]); });
      nib(c, 'rgba(255,255,255,0.55)', 3); for (i = 0; i < 3; i++) sline(c, 60 + i * 26, 70 + i * 4, 92 + i * 26, 96 + i * 4);
      squid(c, 84, 140, 150, 0.69, '#e07a5a', 0);
    }
  }

  /* ---------- the board on the right ---------- */
  var BG = '#1a2430';
  var IX = { gastro: 252, bivalve: 308, cephalo: 364 }, IY = 86;
  function sign(c, k, x, y, col) {
    col = col || '#d8dee8';
    if (k === 'gastro') coil(c, x, y, 13, col, BG);
    else if (k === 'bivalve') clam(c, x - 15, y + 4, 30, 12, 0.35, col, BG);
    else octopus(c, x, y - 7, 15, col, 0);
  }
  function board(c, C, e, t) {
    GG.dr.signs(c, ML, 'screen-molluscs', BG, 0.6, function (e2) {
      KINDS.forEach(function (K) { sign(e2, K.id, IX[K.id], IY); });
      rect(e2, '#223040', 222, 140, 172, 122);
    });
    if (e <= 0) return;
    var k = C.k, g = ease(clamp((e - 0.1) / 0.4, 0, 1)), d = clamp((e - 0.55) / 0.3, 0, 1), i;
    c.globalAlpha = clamp(e * 3, 0, 1); nib(c, GOLD, 3); c.beginPath(); c.arc(IX[k], IY, 21, 0, TAU); c.stroke();
    c.save(); c.beginPath(); c.rect(222, 140, 172, 122); c.clip();
    c.globalAlpha = g;
    if (k === 'gastro') {
      /* a gold snail crawls along on its one foot, leaving a silver trail */
      rect(c, '#2e3e2a', 222, 240, 172, 22);
      var sx = 250 + 100 * ease(clamp(e * 1.2, 0, 1));
      nib(c, 'rgba(220,230,240,0.6)', 3); sline(c, 222, 240, sx - 30, 240);
      snail(c, sx, 236, 1.2, GOLD, '#e0a020', BG, Math.sin(t * 4) * 2);
    } else if (k === 'bivalve') {
      /* a gold clam opens and shuts on its hinge */
      rect(c, '#3a3a2a', 222, 240, 172, 22);
      var o = 0.05 + 0.5 * Math.abs(Math.sin(t * 1.6)) * g;
      c.fillStyle = 'rgba(255,255,255,0.9)'; circ(c, 316, 222, 7 * g);
      clam(c, 266, 226, 96, 34, o, GOLD, BG);
    } else {
      /* a gold squid shoots away tail first, squirting water behind it */
      var p = ease(clamp(e * 1.3, 0, 1)), q = p + 0.04 * Math.sin(p * 18), qx = 372 - 86 * q, qy = 236 - 42 * q;
      for (i = 1; i < 5; i++) { c.fillStyle = 'rgba(220,235,250,' + (0.5 - i * 0.1) + ')'; circ(c, qx + 42 + i * 12, qy + 20 + i * 6, 7 - i); }
      squid(c, qx, qy, 110, 0.45, GOLD, t);
    }
    c.restore();
    c.globalAlpha = d;
    c.font = '800 15px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = GOLD;
    c.fillText(SAY[k], 308, 282);
    c.fillStyle = '#d4dae4'; c.fillText(kindOf(k).name.toLowerCase(), 308, 122);
    c.globalAlpha = 1;
  }
  var SAY = { gastro: 'one big crawling foot', bivalve: 'two shells on a hinge', cephalo: 'tentacles and a funnel' };

  /* the key at the side: the three signs */
  function icon(c, id, x, y) {
    rect(c, BG, x - 16, y - 16, 32, 32);
    sign(c, id, x, y);
  }
  var effect = GG.dr.keyFx('Which mollusc', KINDS, icon);

  /* ------------------------------------------------------------------ */
  var ML = GG.Molluscs = GG.dr.kit('molluscs', CARDS, KINDS, QS, RUN, HOLD, PER_DAY), order = ML.order, cardOf = ML.cardOf, kindOf = ML.kindOf;
  GG.pickTable(ML, {
    key: 'molluscs', pre: 'ml', per: PER_DAY, order: order, qs: QS, facts: GG.MOLLUSC_FACTS, next: 'nextCard',
    intro: 'Molluscs are soft-bodied animals without a backbone, and many make a shell. Three big groups are the gastropods, like snails, the bivalves, like clams, and the cephalopods, like octopuses.',
    q: 'Is it a gastropod, a bivalve or a cephalopod?',
    run: 'Watch it move\u2026', more: 'And a question about molluscs:',
    at: 'the shell board'
  });
  GG.tableBase(ML, { label: ['MOLLUSCS', 'shell board'], prompt: ['Tap to find out about snails, clams and octopuses', 'Tap to look at today\u2019s mollusc cards'], spot: [174, -300, -1180, 8, true, 2], key: 'molluscs', pre: 'ml', hint: 'Near here there is a shell board. Is each one a gastropod, a bivalve or a cephalopod?', wait: WAIT, qs: QS, cw: CW, ch: CH,
    /* a dark board with a gold coiled shell, on a stand. Painted once */
    sprite: [50, 54, function (c) {
      GG.dr.stand(c);
      c.fillStyle = BG; c.fillRect(-18, -46, 36, 30);
      coil(c, 0, -31, 10, GOLD, BG);
    }], draw: ['ml-stage', GG.dr.scene(ML, 'screen-molluscs', BG, '#e2e6ea', '#f2f4f6', '#e2e6ea', paintThing, board, label, SAY), effect, cardOf, order, kindOf, RUN, HOLD, 508, true] });
})(window.GG = window.GG || {});
