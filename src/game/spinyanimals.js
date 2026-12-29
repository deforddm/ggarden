/* Guin's Garden - v1.395: Hedgehog, porcupine, echidna or sea urchin?

   A spiny animals board, four animals of four different kinds that are
   all covered in spines: on the left of the card, a picture of something
   about one of them: a hedgehog (its spines are hollow hairs made stiff,
   and do not easily come out; its babies, hoglets, are born with their
   spines covered by a soft skin that dries and shrinks in a few hours;
   its name came into use around 1450, as it is often found in
   hedgerows), a porcupine (its name comes from old words for pig and
   spine, a thorn pig; the largest kind is the world's third-largest
   rodent, after the capybara and the beaver; many think it throws its
   quills, but it cannot), an echidna (a mother lays a single leathery egg
   straight into her pouch; the baby, which hatches after about 10 days,
   is called a puggle; one in a zoo lived to 50) or a sea urchin (it walks
   along on many flexible tube feet; its name comes from an old word for a
   hedgehog; some red sea urchins in Canada have been found to be about
   200 years old); on the right, four little windows, where the card's one
   lights up in gold and comes to life: a hedgehog rolls into a ball, a
   porcupine raises its quills, an echidna digs itself in, a sea urchin
   walks along. Each day three cards come up, one at a time, out of twelve,
   and she says which it is. The animal boards have where animals live,
   their colours, tails and headgear, but none on spines, which these four,
   of four different kinds, all grew.
   Checked (December 2026):
   - Wikipedia, Hedgehog: easily recognised by their spines, hollow hairs
     made stiff with keratin, not barbed and, unlike a porcupine's quills,
     not easily detached; they roll into a tight spiny ball, tucking in the
     furry face, feet and belly; mostly active at night; fairly vocal, with
     grunts, snuffles and squeals; found in parts of Europe, Asia and
     Africa, with none native to Australia and no living species native to
     the Americas; distant relatives of shrews; newborn hoglets have their
     quills covered by a membrane that dries and shrinks over several
     hours; the name came into use around 1450, from Middle English for
     hedge, because it frequents hedgerows.
   - Wikipedia, Porcupine: large rodents with coats of sharp spines, or
     quills, which are modified hairs coated with thick plates of keratin;
     the largest species is the third-largest living rodent, after the
     capybara and the beaver; they cannot launch their quills at range;
     quills come out on contact or drop out when it shakes; the hollow
     quills at the back help it rattle; the New World kinds can climb
     trees, where some spend their entire lives; they live in forests,
     deserts and rocky hillsides, up to 3,700 metres; a baby is a
     porcupette, whose quills are soft at birth and harden within a few
     days; the name comes from the Latin for pig and spine, thorn-pig.
   - Wikipedia, Echidna: echidnas and platypuses are the only egg-laying
     mammals; the spines are modified hairs made of keratin; the female
     lays a single soft-shelled, leathery egg directly into her pouch;
     hatching takes place after 10 days; the young is called a puggle;
     they live in Australia and New Guinea; their snout works as both
     mouth and nose; powerful diggers, they partly bury themselves and
     curl into a ball; the longest recorded life for one in captivity is
     50 years; possibly named after Echidna, a half-woman, half-snake
     creature of Greek stories.
   - Wikipedia, Sea urchin: echinoderms, with a rounded, spiny shell (the
     test) and moveable spines; they walk using many flexible tube feet;
     adults have fivefold symmetry; usually 3 to 10 centimetres across,
     the largest up to 36; Canadian red urchins have been found to be
     around 200 years old; urchin is an old word for hedgehog; in all
     oceans, from the shore to the deep sea; about 950 species.
   Sparkles: 1 for each day's three, 1 more when all three were right, and
   1 for each of eight questions answered (one a day, after the three).
   Saved: Save.data.spinyanimals = { days, right (days with all three
   right), best, day, got (that day's answers: card id -> kind id), gotDay,
   q, qDay, qId, hinted }. */
(function (GG) {
  'use strict';
  var label = GG.dr.pillFn('rgba(62,74,54,0.84)');
  var rect = GG.dr.rect, nib = GG.dr.nib, sline = GG.dr.sline;
  var clamp = GG.dr.clamp, ease = GG.dr.ease, circ = GG.dr.circ;
  var WAIT = 9705;
  var CW = 600, CH = 400;
  var PER_DAY = 3;
  var KINDS = [
    { id: 'hh', name: 'Hedgehog', short: 'Hedgehog', secret: 'Named after hedges' },
    { id: 'pc', name: 'Porcupine', short: 'Porcupine', secret: 'A big spiny rodent' },
    { id: 'ec', name: 'Echidna', short: 'Echidna', secret: 'Lays eggs' },
    { id: 'su', name: 'Sea urchin', short: 'Sea urchin', secret: 'Lives in the sea' }
  ];
  var CARDS = [
    { id: 'hoglets', k: 'hh', name: 'Hoglets', ask: 'Its babies are born with their spines covered by a soft skin, which dries and shrinks in a few hours.',
      says: 'Hedgehog! Its babies are called hoglets.' },
    { id: 'staying', k: 'hh', name: 'Spines that stay', ask: 'Its spines are hollow hairs made stiff, and they do not easily come out.',
      says: 'Hedgehog! A porcupine\u2019s quills come out much more easily.' },
    { id: 'since1450', k: 'hh', name: 'Since about 1450', ask: 'Its name came into use around 1450, because it is so often found in hedgerows.',
      says: 'Hedgehog! It grunts, snuffles and squeals as it goes about, mostly at night.' },
    { id: 'thornpig', k: 'pc', name: 'A thorn pig', ask: 'Its name comes from old words meaning pig and spine: a thorn pig.',
      says: 'Porcupine! In Latin, porcus means pig and spina means spine.' },
    { id: 'thirdrodent', k: 'pc', name: 'Third-largest rodent', ask: 'The biggest kind is the world\u2019s third-largest rodent, after the capybara and the beaver.',
      says: 'Porcupine! It is a rodent, like a mouse or a squirrel.' },
    { id: 'neverthrown', k: 'pc', name: 'Never thrown', ask: 'Many people think it can throw its quills, but it cannot.',
      says: 'Porcupine! Its quills can drop out when it gives itself a shake, though.' },
    { id: 'leatheryegg', k: 'ec', name: 'A leathery egg', ask: 'A mother lays one small, leathery egg, straight into a pouch on her tummy.',
      says: 'Echidna! Echidnas and platypuses are the only mammals that lay eggs.' },
    { id: 'puggle', k: 'ec', name: 'Called a puggle', ask: 'Its baby, which hatches out of its egg after about 10 days, is called a puggle.',
      says: 'Echidna! It lives in Australia and New Guinea.' },
    { id: 'fifty', k: 'ec', name: 'Lived to 50', ask: 'One that lived in a zoo reached the age of 50, the oldest ever recorded.',
      says: 'Echidna! It is a powerful digger, with short, strong legs and big claws.' },
    { id: 'tubefeet', k: 'su', name: 'On tube feet', ask: 'It walks slowly along the sea floor on lots of soft, bendy tube feet.',
      says: 'Sea urchin! It can move its spines too.' },
    { id: 'oldname', k: 'su', name: 'An old name', ask: 'Its name uses an old word for another of the spiny animals on this board.',
      says: 'Sea urchin! Urchin is an old word for a hedgehog.' },
    { id: 'twohundred', k: 'su', name: 'About 200 years', ask: 'Some red ones in Canada have been found to be about 200 years old.',
      says: 'Sea urchin! It lives in every ocean, from the shore down to the deep sea.' }
  ];
  var RUN = 3.6, HOLD = 2.4;
  var QS = [
    { id: 'rodentq', q: 'Which of these animals is a rodent, like a beaver?',
      opts: ['The porcupine', 'The hedgehog', 'The sea urchin'], right: 0,
      why: 'The porcupine is a rodent. The biggest kind is the third-largest rodent, after the capybara and the beaver.' },
    { id: 'eggq', q: 'Which two kinds of animal are the only mammals that lay eggs?',
      opts: ['Echidnas and platypuses', 'Hedgehogs and moles', 'Bats and whales'], right: 0,
      why: 'Echidnas and platypuses are the only mammals that lay eggs.' },
    { id: 'oceanq', q: 'Where do sea urchins live?',
      opts: ['In every ocean', 'Only in rivers', 'In deserts'], right: 0,
      why: 'Sea urchins live in every ocean, from the shore down to the deep sea.' },
    { id: 'ballq', q: 'What does a hedgehog do, tucking in its face, feet and belly?',
      opts: ['Rolls into a ball', 'Climbs up a tall tree', 'Swims away'], right: 0,
      why: 'A hedgehog rolls into a tight spiny ball, with its furry face, feet and belly tucked in.' },
    { id: 'throwq', q: 'Can a porcupine throw its quills?',
      opts: ['No, it cannot', 'Yes, very far', 'Only at night'], right: 0,
      why: 'A porcupine cannot throw its quills, though they can drop out when it shakes.' },
    { id: 'puggleq', q: 'What is a baby echidna called?',
      opts: ['A puggle', 'A kitten', 'A cub'], right: 0,
      why: 'A baby echidna is called a puggle.' },
    { id: 'moveq', q: 'How does a sea urchin move along?',
      opts: ['On tube feet', 'By flapping fins', 'On wheels'], right: 0,
      why: 'A sea urchin walks along on lots of soft, bendy tube feet.' },
    { id: 'urchinq', q: 'What did the old word urchin mean?',
      opts: ['Hedgehog', 'Starfish', 'Pebble'], right: 0,
      why: 'Urchin is an old word for a hedgehog, which a sea urchin looks a little like.' }
  ];
  GG.SPINYANIMALS_FACTS = [
    'A hedgehog\u2019s spines are hollow hairs, made stiff with keratin.',
    'No hedgehogs live wild in Australia, and no living kind lives wild in the Americas.',
    'Hedgehogs are distant cousins of shrews.',
    'Hedgehogs are mostly out and about at night.',
    'A porcupine\u2019s quills are hairs coated with thick plates of keratin.',
    'Porcupines live in forests, deserts and on rocky hillsides, some as high as 3,700 metres.',
    'A baby porcupine is called a porcupette. Its quills are soft when it is born, and harden within a few days.',
    'Some porcupines in the Americas climb trees, and spend their whole lives up in them.',
    'An echidna\u2019s spines are hairs too, made of keratin.',
    'An echidna\u2019s long, thin snout works as both its mouth and its nose.',
    'There are about 950 kinds of sea urchin.',
    'Most sea urchins are 3 to 10 centimetres across, but the biggest kind can reach 36 centimetres.'
  ];

  /* ---------- drawing helpers ---------- */
  var TAU = Math.PI * 2, GOLD = '#ffd84a', INK = '#2e3440';
  function tag(c, txt, x, y) {
    c.font = '800 15px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
    var w = c.measureText(txt).width + 14;
    c.fillStyle = 'rgba(255,255,255,0.92)'; c.fillRect(x - w / 2, y - 12, w, 24);
    c.fillStyle = INK; c.fillText(txt, x, y);
  }
  function backdrop(c, x, y, w, h, col0, col1) {
    var g = c.createLinearGradient(0, y, 0, y + h);
    g.addColorStop(0, col0); g.addColorStop(1, col1);
    c.fillStyle = g; c.fillRect(x, y, w, h);
  }
  function ell(c, x, y, rx, ry, a) { c.beginPath(); c.ellipse(x, y, Math.max(0.1, rx), Math.max(0.1, ry), a || 0, 0, TAU); c.fill(); }
  function poly(c, pts, col) { c.fillStyle = col; c.beginPath(); c.moveTo(pts[0], pts[1]); for (var i = 2; i < pts.length; i += 2) c.lineTo(pts[i], pts[i + 1]); c.closePath(); c.fill(); }
  function words(c, txt, x, y, size, col) {
    c.font = '800 ' + (size || 18) + 'px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
    c.fillStyle = col || INK; c.fillText(txt, x, y);
  }
  function box(c, txt, x, y, w) { c.fillStyle = '#ffffff'; c.fillRect(x - w / 2, y - 15, w, 30); words(c, txt, x, y, 18, INK); }
  /* spines along the top of an ellipse (centre x,y, radii rx,ry), from angle a0 to a1, n of them, len long, leaning back by tilt;
     two colours: dark at the root and pale at the tip */
  function spines(c, x, y, rx, ry, a0, a1, n, len, tilt, w, col, tip) {
    for (var i = 0; i < n; i++) {
      var a = a0 + (a1 - a0) * (n > 1 ? i / (n - 1) : 0.5), bx = x + Math.cos(a) * rx, by = y + Math.sin(a) * ry, b = a + (tilt || 0);
      var ex = bx + Math.cos(b) * len, ey = by + Math.sin(b) * len, mx = bx + Math.cos(b) * len * 0.6, my = by + Math.sin(b) * len * 0.6;
      nib(c, col, w); sline(c, bx, by, mx, my);
      nib(c, tip || col, w * 0.8); sline(c, mx, my, ex, ey);
    }
  }
  /* a hedgehog walking right, feet at y, s long; ball (0 to 1) rolls it up */
  function hedgehog(c, x, y, s, ball) {
    var b = ball || 0;
    if (b < 1) {
      c.save(); c.globalAlpha *= 1 - b;
      c.fillStyle = '#4a3a2a'; ell(c, x - s * 0.22, y - s * 0.04, s * 0.06, s * 0.05); ell(c, x + s * 0.2, y - s * 0.04, s * 0.06, s * 0.05);
      c.fillStyle = '#e6cfa4'; ell(c, x + s * 0.34, y - s * 0.16, s * 0.2, s * 0.13, 0.15);
      poly(c, [x + s * 0.44, y - s * 0.22, x + s * 0.64, y - s * 0.13, x + s * 0.44, y - s * 0.08], '#e6cfa4');
      c.fillStyle = '#1e1a18'; circ(c, x + s * 0.64, y - s * 0.13, s * 0.035); circ(c, x + s * 0.4, y - s * 0.19, s * 0.03);
      c.fillStyle = '#8a6a4a'; ell(c, x - s * 0.06, y - s * 0.2, s * 0.4, s * 0.2);
      spines(c, x - s * 0.06, y - s * 0.2, s * 0.38, s * 0.2, -Math.PI * 0.98, -Math.PI * 0.12, 22, s * 0.16, -0.5, Math.max(1.4, s * 0.025), '#4e3a28', '#ece0c8');
      c.fillStyle = '#d8b888'; circ(c, x + s * 0.3, y - s * 0.27, s * 0.04);
      c.restore();
    }
    if (b > 0) {
      c.save(); c.globalAlpha *= b;
      var r = s * 0.24, cy = y - r;
      c.fillStyle = '#8a6a4a'; circ(c, x, cy, r);
      spines(c, x, cy, r, r, 0, TAU * 0.97, 30, s * 0.14, -0.4, Math.max(1.4, s * 0.025), '#4e3a28', '#ece0c8');
      c.fillStyle = '#e6cfa4'; ell(c, x + r * 0.15, cy + r * 0.4, r * 0.35, r * 0.25);
      c.fillStyle = '#1e1a18'; circ(c, x + r * 0.4, cy + r * 0.45, s * 0.03);
      c.restore();
    }
  }
  /* a porcupine walking right, feet at y, s long; raise (0 to 1) lifts its quills */
  function porcupine(c, x, y, s, raise) {
    var r = raise || 0;
    c.fillStyle = '#2e2622'; ell(c, x - s * 0.22, y - s * 0.04, s * 0.06, s * 0.05); ell(c, x + s * 0.2, y - s * 0.04, s * 0.06, s * 0.05);
    c.fillStyle = '#4a3c32'; ell(c, x - s * 0.04, y - s * 0.2, s * 0.42, s * 0.2);
    var tilt = -1.0 + 0.85 * r, len = s * (0.32 + 0.12 * r);
    spines(c, x - s * 0.06, y - s * 0.22, s * 0.36, s * 0.18, -Math.PI * 0.94, -Math.PI * 0.25, 16, len, tilt, Math.max(1.6, s * 0.022), '#2e2620', '#f2ece0');
    c.fillStyle = '#4a3c32'; circ(c, x + s * 0.38, y - s * 0.2, s * 0.13);
    c.fillStyle = '#5e4e42'; ell(c, x + s * 0.48, y - s * 0.17, s * 0.07, s * 0.05);
    c.fillStyle = '#1e1a18'; circ(c, x + s * 0.54, y - s * 0.17, s * 0.025); circ(c, x + s * 0.42, y - s * 0.24, s * 0.025);
    c.fillStyle = '#3a2e26'; circ(c, x + s * 0.34, y - s * 0.31, s * 0.035);
  }
  /* an echidna walking right, feet at y, s long; sink (0 to 1) digs it into the ground, at y */
  function echidna(c, x, y, s, sink) {
    var k = sink || 0, dy = k * s * 0.26;
    c.save(); c.beginPath(); c.rect(x - s, y - s, 2 * s, s); c.clip();
    c.translate(0, dy);
    nib(c, '#2a2420', Math.max(1.6, s * 0.03)); sline(c, x + s * 0.3, y - s * 0.12, x + s * 0.62, y - s * 0.06);
    c.fillStyle = '#2a2420'; ell(c, x - s * 0.2, y - s * 0.04, s * 0.06, s * 0.05); ell(c, x + s * 0.18, y - s * 0.04, s * 0.06, s * 0.05);
    nib(c, '#e8dcc8', Math.max(1, s * 0.012)); for (var i = 0; i < 3; i++) { sline(c, x + s * (0.2 + i * 0.03), y, x + s * (0.23 + i * 0.03), y + s * 0.02); }
    c.fillStyle = '#3a3028'; ell(c, x - s * 0.04, y - s * 0.17, s * 0.38, s * 0.17);
    c.fillStyle = '#3a3028'; ell(c, x + s * 0.3, y - s * 0.13, s * 0.12, s * 0.09);
    c.fillStyle = '#1a1614'; circ(c, x + s * 0.34, y - s * 0.16, s * 0.022);
    spines(c, x - s * 0.06, y - s * 0.18, s * 0.34, s * 0.15, -Math.PI * 0.98, -Math.PI * 0.18, 18, s * 0.1, -0.2, Math.max(2.2, s * 0.04), '#f0e2b4', '#3a2e22');
    spines(c, x - s * 0.07, y - s * 0.15, s * 0.24, s * 0.09, -Math.PI * 0.95, -Math.PI * 0.25, 12, s * 0.08, -0.2, Math.max(2, s * 0.036), '#f0e2b4', '#3a2e22');
    c.restore();
    if (k > 0) { c.fillStyle = '#8a6a48'; ell(c, x - s * 0.42, y, s * 0.14 * k, s * 0.07 * k); ell(c, x + s * 0.4, y, s * 0.14 * k, s * 0.07 * k); }
  }
  /* a sea urchin sitting on the sea floor at y, its round body r across; sway moves its spines */
  function urchin(c, x, y, r, col, sway, feet) {
    var cy = y - r * (feet ? 1.55 : 0.9), sw = sway || 0;
    for (var k = 0; k < 26; k++) {
      var a = k * TAU / 26 + Math.sin(sw * TAU + k) * 0.06, L = r * (1.0 + 0.15 * ((k * 7) % 3));
      nib(c, col === 'red' ? '#8a2a2a' : '#3a1a4a', Math.max(1.2, r * 0.07)); sline(c, x + Math.cos(a) * r * 0.8, cy + Math.sin(a) * r * 0.8, x + Math.cos(a) * (r + L * 0.7), cy + Math.sin(a) * (r + L * 0.7));
    }
    c.fillStyle = col === 'red' ? '#c84a3a' : '#7a4a9a'; circ(c, x, cy, r);
    c.fillStyle = col === 'red' ? '#e07060' : '#9a6aba'; circ(c, x - r * 0.3, cy - r * 0.3, r * 0.35);
    nib(c, col === 'red' ? '#a83a2e' : '#5a3a7a', Math.max(1, r * 0.05)); for (var j = 0; j < 5; j++) { var b = -Math.PI / 2 + j * TAU / 5; sline(c, x, cy, x + Math.cos(b) * r * 0.9, cy + Math.sin(b) * r * 0.9); }
    /* its tube feet, soft and pale, reaching down to the sea floor, each with a little sucker */
    if (feet) for (var i = 0; i < 7; i++) {
      var fx = x - r * 0.72 + i * r * 0.24, gx = fx + Math.sin(i * 1.7 + sw * TAU) * r * 0.12;
      nib(c, '#f4b8cc', Math.max(1.2, r * 0.08)); c.beginPath(); c.moveTo(fx, cy + r * 0.55); c.quadraticCurveTo(fx + (gx - fx) * 0.3, cy + r * 1.1, gx, y - r * 0.05); c.stroke();
      c.fillStyle = '#fbe0ea'; circ(c, gx, y - r * 0.05, Math.max(1, r * 0.08));
    }
  }
  function hedge(c, x0, x1, y, h) {
    c.fillStyle = '#3e7a3a'; c.fillRect(x0, y - h, x1 - x0, h);
    c.fillStyle = '#4e9a46'; for (var i = 0; x0 + i * 14 < x1; i++) circ(c, x0 + 7 + i * 14, y - h, 10);
    c.fillStyle = '#2e6a32'; for (var j = 0; x0 + j * 18 < x1; j++) circ(c, x0 + 12 + j * 18, y - h * 0.5, 4);
  }

  /* ---------- the pictures on the left, painted once ---------- */
  function ground(c) { backdrop(c, 18, 54, 184, 248, '#bfe0f4', '#eef4ec'); c.fillStyle = '#8ab86a'; c.fillRect(18, 236, 184, 66); }
  function seabed(c) { backdrop(c, 18, 54, 184, 248, '#5aa8d8', '#2a6a9a'); c.fillStyle = '#d8c890'; c.fillRect(18, 236, 184, 66); c.fillStyle = '#c8b880'; ell(c, 60, 238, 30, 4); ell(c, 160, 240, 24, 3); }
  function paintThing(c, id) {
    c.lineCap = 'round'; c.lineJoin = 'round';
    c.save(); c.beginPath(); c.rect(18, 54, 184, 248); c.clip();
    if (id === 'hoglets') {
      ground(c);
      hedgehog(c, 92, 234, 100, 0);
      c.save(); c.globalAlpha = 1; hoglet(c, 160, 252, 44); hoglet(c, 128, 262, 38); c.restore();
      tag(c, 'hoglets', 110, 282);
    } else if (id === 'staying') {
      ground(c);
      hedgehog(c, 110, 236, 124, 0);
      c.fillStyle = '#c89a5a'; ell(c, 40, 240, 9, 4, 0.4); ell(c, 176, 244, 8, 4, -0.5);
      tag(c, 'spines that stay', 110, 282);
    } else if (id === 'since1450') {
      ground(c);
      hedge(c, 18, 202, 196, 70);
      hedgehog(c, 96, 244, 110, 0);
      box(c, '1450', 110, 84, 74);
      tag(c, 'since about 1450', 110, 282);
    } else if (id === 'thornpig') {
      ground(c);
      porcupine(c, 118, 236, 116, 0.5);
      c.fillStyle = '#ffffff'; c.fillRect(30, 66, 60, 44);
      c.fillStyle = '#f0a0b0'; circ(c, 60, 90, 14); ell(c, 60, 94, 7, 5); c.fillStyle = '#c86a7a'; circ(c, 57, 94, 1.6); circ(c, 63, 94, 1.6);
      poly(c, [48, 80, 50, 70, 56, 78], '#f0a0b0'); poly(c, [72, 80, 70, 70, 64, 78], '#f0a0b0');
      c.fillStyle = '#1e1a18'; circ(c, 54, 85, 1.6); circ(c, 66, 85, 1.6);
      tag(c, 'a thorn pig', 110, 282);
    } else if (id === 'thirdrodent') {
      ground(c);
      porcupine(c, 116, 236, 120, 0.3);
      box(c, '3rd', 160, 84, 60);
      tag(c, 'third-largest rodent', 110, 282);
    } else if (id === 'neverthrown') {
      ground(c);
      porcupine(c, 116, 236, 118, 1);
      nib(c, '#2e2620', 2); sline(c, 160, 246, 184, 238); sline(c, 140, 252, 166, 250);
      nib(c, '#f2ece0', 1.6); sline(c, 172, 242, 184, 238); sline(c, 153, 251, 166, 250);
      tag(c, 'never thrown', 110, 282);
    } else if (id === 'leatheryegg') {
      backdrop(c, 18, 54, 184, 248, '#f4e4c8', '#ecd8b0'); c.fillStyle = '#c8a070'; c.fillRect(18, 236, 184, 66);
      echidna(c, 86, 236, 124, 0);
      c.fillStyle = '#f6f0e0'; ell(c, 180, 224, 11, 14); nib(c, '#d8ccb0', 1.5); c.beginPath(); c.ellipse(180, 224, 11, 14, 0, 0, TAU); c.stroke();
      tag(c, 'a leathery egg', 110, 282);
    } else if (id === 'puggle') {
      backdrop(c, 18, 54, 184, 248, '#f4e4c8', '#ecd8b0'); c.fillStyle = '#c8a070'; c.fillRect(18, 236, 184, 66);
      c.fillStyle = '#f0c8b8'; ell(c, 104, 214, 46, 30);
      c.fillStyle = '#e8b8a8'; ell(c, 146, 220, 22, 15); nib(c, '#e0a898', 5); sline(c, 160, 222, 186, 230);
      c.fillStyle = '#5a3a3a'; circ(c, 150, 214, 2.4);
      c.fillStyle = '#e0a898'; ell(c, 80, 240, 10, 6); ell(c, 128, 240, 10, 6);
      tag(c, 'called a puggle', 110, 282);
    } else if (id === 'fifty') {
      backdrop(c, 18, 54, 184, 248, '#f4e4c8', '#ecd8b0'); c.fillStyle = '#c8a070'; c.fillRect(18, 236, 184, 66);
      echidna(c, 100, 238, 130, 0);
      box(c, '50', 154, 84, 54);
      tag(c, 'lived to 50', 110, 282);
    } else if (id === 'tubefeet') {
      seabed(c);
      urchin(c, 110, 238, 34, 'purple', 0.2, true);
      tag(c, 'on tube feet', 110, 282);
    } else if (id === 'oldname') {
      seabed(c);
      urchin(c, 74, 238, 28, 'purple', 0.6, false);
      c.fillStyle = '#f4ead0'; c.fillRect(116, 100, 70, 84); c.fillStyle = '#e4d6b0'; c.fillRect(116, 100, 70, 10); c.fillRect(116, 174, 70, 10);
      nib(c, '#8a7a5a', 2); for (var i = 0; i < 5; i++) sline(c, 126, 122 + i * 11, 176 - (i % 2) * 14, 122 + i * 11);
      tag(c, 'an old name', 110, 282);
    } else if (id === 'twohundred') {
      seabed(c);
      urchin(c, 92, 238, 34, 'red', 0.4, false);
      box(c, '200', 160, 84, 64);
      tag(c, 'about 200 years', 110, 282);
    }
    c.restore();
  }
  /* a hoglet: a tiny pale hedgehog with soft white spines */
  function hoglet(c, x, y, s) {
    c.fillStyle = '#f0d8c0'; ell(c, x, y - s * 0.2, s * 0.38, s * 0.2);
    spines(c, x, y - s * 0.2, s * 0.36, s * 0.2, -Math.PI * 0.95, -Math.PI * 0.15, 12, s * 0.1, -0.5, Math.max(1.2, s * 0.03), '#f8f0e4', '#ffffff');
    c.fillStyle = '#f0d8c0'; ell(c, x + s * 0.36, y - s * 0.14, s * 0.16, s * 0.11);
    c.fillStyle = '#5a3a3a'; circ(c, x + s * 0.5, y - s * 0.12, s * 0.04); circ(c, x + s * 0.36, y - s * 0.18, s * 0.03);
  }

  /* ---------- the board on the right: four windows, one for each ---------- */
  var BG = '#3e4a36';
  var IX = { hh: 238, pc: 284, ec: 330, su: 376 }, IY = 86;
  var WX = { hh: 222, pc: 310, ec: 222, su: 310 }, WY = { hh: 140, pc: 140, ec: 206, su: 206 }, WW = 84, WH = 62;
  /* each window's go lasts 3 seconds; how far through it is, from 0 to 1 */
  function beat(t) { return (((+t || 0) % 3) + 3) % 3 / 3; }
  /* how far along it is: 0, up to 1, held, then back to 0 */
  function swell(t) { var s = beat(t); return s < 0.4 ? ease(s / 0.4) : s < 0.6 ? 1 : ease(clamp((1 - s) / 0.4, 0, 1)); }
  function windowArt(c, k, x, y, t, lit) {
    c.save(); c.beginPath(); c.rect(x, y, WW, WH); c.clip();
    var mx = x + WW / 2, p = lit ? swell(t) : 0;
    if (k === 'su') {
      backdrop(c, x, y, WW, WH, '#5aa8d8', '#2a6a9a'); c.fillStyle = '#d8c890'; c.fillRect(x, y + 50, WW, 12);
      var ux = lit ? x + 20 + beat(t) * 44 : mx;
      urchin(c, ux, y + 54, 9, 'purple', lit ? beat(t) : 0, true);
    } else {
      backdrop(c, x, y, WW, WH, k === 'ec' ? '#f4e4c8' : '#bfe0f4', k === 'ec' ? '#ecd8b0' : '#eef4ec');
      c.fillStyle = k === 'ec' ? '#c8a070' : '#8ab86a'; c.fillRect(x, y + 50, WW, 12);
      if (k === 'hh') hedgehog(c, mx - 4, y + 52, 52, p);
      else if (k === 'pc') porcupine(c, mx - 4, y + 52, 54, p);
      else echidna(c, mx - 4, y + 52, 54, p);
    }
    c.restore();
  }
  var SAY = { hh: 'rolling into a ball', pc: 'raising its quills', ec: 'digging itself in', su: 'walking on tube feet' };
  function board(c, C, e, t) {
    GG.dr.signs(c, SET, 'screen-spinyanimals', BG, 0.6, function (e2) {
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
    c.fillStyle = '#f6f4ea'; c.fillText(kindOf(k).name, 308, 122);
    c.globalAlpha = 1;
  }

  /* the key at the side: a little drawing of each */
  function sign(c, k, x, y) {
    c.save(); c.beginPath(); c.arc(x, y, 15, 0, TAU); c.clip();
    if (k === 'su') { c.fillStyle = '#5aa8d8'; c.fillRect(x - 15, y - 15, 30, 30); urchin(c, x, y + 7, 6.5, 'purple', 0, false); }
    else {
      c.fillStyle = k === 'ec' ? '#f4e4c8' : '#dcecd4'; c.fillRect(x - 15, y - 15, 30, 30);
      if (k === 'hh') hedgehog(c, x - 3, y + 8, 30, 0);
      else if (k === 'pc') porcupine(c, x - 4, y + 9, 30, 0.6);
      else echidna(c, x - 4, y + 7, 30, 0);
    }
    c.restore();
  }
  function icon(c, id, x, y) {
    rect(c, BG, x - 16, y - 16, 32, 32);
    sign(c, id, x, y);
  }
  var effect = GG.dr.keyFx('Which animal is it?', KINDS, icon, [430, 156, 456, 528, 110, [140, 48, 44, 15, 'name', 1]]);

  /* ------------------------------------------------------------------ */
  var SET = GG.SpinyAnimals = GG.dr.kit('spinyanimals', CARDS, KINDS, QS, RUN, HOLD, PER_DAY), order = SET.order, cardOf = SET.cardOf, kindOf = SET.kindOf;
  SET.beat = beat; SET.swell = swell;
  GG.pickTable(SET, {
    key: 'spinyanimals', pre: 'uz', per: PER_DAY, order: order, qs: QS, facts: GG.SPINYANIMALS_FACTS, next: 'nextCard',
    intro: 'Hedgehogs, porcupines, echidnas and sea urchins are four very different kinds of animal, but all four are covered in spines.',
    q: 'Which animal is it?',
    run: 'Off to find out\u2026', more: 'And a question about spiny animals:',
    at: 'the spiny animals board'
  });
  GG.tableBase(SET, { label: ['SPINES', 'spiny animals board'], prompt: ['Tap to look at the spiny animals', 'Tap to look at today\u2019s spiny cards'], spot: [322, -1180, 300, 14, true, 2], key: 'spinyanimals', pre: 'uz', hint: 'Near here there is a spiny animals board. Is each card about a hedgehog, a porcupine, an echidna or a sea urchin?', wait: WAIT, qs: QS, cw: CW, ch: CH,
    /* a little board on a stand, with a hedgehog. Painted once */
    sprite: [50, 54, function (c) {
      GG.dr.stand(c);
      c.fillStyle = '#3e4a36'; c.fillRect(-18, -50, 36, 34);
      c.fillStyle = '#dcecd4'; c.fillRect(-15, -47, 30, 28);
      hedgehog(c, -3, -22, 26, 0);
    }], draw: ['uz-stage', GG.dr.scene(SET, 'screen-spinyanimals', BG, '#f6f4ea', '#faf8f0', '#f6f4ea', paintThing, board, label, SAY), effect, cardOf, order, kindOf, RUN, HOLD, 508, true] });
})(window.GG = window.GG || {});
