/* Guin's Garden - v1.337: True seal, sea lion, fur seal or walrus?

   A pinnipeds board: on the left of the card, a picture about one of four
   kinds of flippered sea mammal, a true seal with holes for ears, a sea
   lion that barks, a fur seal in its thick coat, or a walrus with its
   tusks; on the right, four windows, one for each, where the card's one
   lights up in gold (the seal wriggles along the sand, the sea lion lifts
   its head and calls, the fur seal swims past, the walrus rocks on its
   floe). Each day three cards come up, one at a time, out of twelve, and
   she says which it is. The garden has boards for whales, sea life and
   adaptations, but none for the seals. Every fact was checked (December
   2026):
   - NOAA Fisheries, "Is It a Seal or a Sea Lion?": true seals (phocids)
     have ear holes but no external ear flap; sea lions and fur seals
     (otariids, eared seals) have external ear flaps; seals move on land on
     their bellies in a caterpillar-like motion, sea lions walk by rotating
     their rear flippers under their bodies; seals swim with their rear
     flippers, sea lions paddle with their front flippers and steer with
     their rear ones like a boat's rudder; seals are mostly quiet, with soft
     grunts, growls or hisses, sea lions can be noisy, with a loud bark.
   - NOAA Fisheries, "14 Seal Secrets": the ancestors of modern seals first
     entered the ocean about 28 to 30 million years ago; grey seal pups are
     very vocal and sometimes sound like a human baby crying; Hawaiian monk
     seals live only in the Pacific Islands, and can hold their breath for
     up to 20 minutes and dive more than 1,800 feet.
   - NOAA Fisheries, California sea lion: grown males have pronounced
     forehead crests crowned with tufts of blonde or lighter hair; it breeds
     mainly from the Channel Islands off southern California to central
     Mexico.
   - NOAA Fisheries, northern fur seal: extremely dense fur (46,500 fibres
     per square centimetre); its flippers are the longest in its family,
     the hind ones up to a quarter of its length; adults spend more than
     300 days a year at sea, and weaned pups nearly two years; about half
     the world's northern fur seals breed on the Pribilof Islands.
   - Alaska Department of Fish and Game, walrus: both males and females
     have two ivory tusks, and use them to help pull themselves onto rocks
     or ice; adult males up to 12 feet long and up to 2 tons, females
     smaller but can weigh more than a ton; sea ice is a drifting platform
     for resting and for having calves.
   Nothing about what any of them catch. Sparkles: 1 for each day's three,
   1 more when all three were right, and 1 for each of eight questions
   answered (one a day, after the three). Saved: Save.data.pinnipeds =
   { days, right (days with all three right), best, day, got (that day's
   answers: card id -> kind id), gotDay, q, qDay, qId, hinted }. */
(function (GG) {
  'use strict';
  var label = GG.dr.pillFn('rgba(20,40,54,0.84)');
  var rect = GG.dr.rect, nib = GG.dr.nib, sline = GG.dr.sline;
  var clamp = GG.dr.clamp, ease = GG.dr.ease, circ = GG.dr.circ;
  var WAIT = 7965;
  var CW = 600, CH = 400;
  var PER_DAY = 3;
  var KINDS = [
    { id: 'seal', name: 'True seal', short: 'Seal', secret: 'No ear flaps' },
    { id: 'lion', name: 'Sea lion', short: 'Sea lion', secret: 'Noisy barks' },
    { id: 'fur', name: 'Fur seal', short: 'Fur seal', secret: 'Very thick fur' },
    { id: 'walrus', name: 'Walrus', short: 'Walrus', secret: 'Ivory tusks' }
  ];
  var CARDS = [
    { id: 'holes', k: 'seal', name: 'Holes for ears', ask: 'It has small holes for ears, but no ear flaps on the outside of its head.',
      says: 'True seal! Sea lions and fur seals have ear flaps.' },
    { id: 'wriggle', k: 'seal', name: 'Like a caterpillar', ask: 'On land it moves along on its belly, in a wriggle like a caterpillar\u2019s.',
      says: 'True seal! In the water it pushes itself along with its back flippers.' },
    { id: 'crying', k: 'seal', name: 'A crying baby?', ask: 'Its pups are very noisy, and can sound just like a human baby crying.',
      says: 'True seal! That is how grey seal pups can sound.' },
    { id: 'bark', k: 'lion', name: 'Noisy on the rocks', ask: 'It can be very noisy, with a loud and easy-to-know bark.',
      says: 'Sea lion! True seals are mostly quiet, with soft grunts and hisses.' },
    { id: 'crest', k: 'lion', name: 'A blonde tuft', ask: 'Grown-up males of the California kind have a crest on the forehead, topped with a tuft of blonde hair.',
      says: 'Sea lion! Females and young ones are blonde to tan all over.' },
    { id: 'rudder', k: 'lion', name: 'Like a rudder', ask: 'It paddles with its big front flippers, and steers with its back ones like a boat\u2019s rudder.',
      says: 'Sea lion! On land it can walk on all four flippers.' },
    { id: 'dense', k: 'fur', name: 'Hairs and more hairs', ask: 'Its coat is extremely thick, with about 46,500 hairs in every square centimetre.',
      says: 'Fur seal! That is the northern fur seal\u2019s coat.' },
    { id: 'longest', k: 'fur', name: 'The longest flippers', ask: 'Its flippers are the longest in all its family.',
      says: 'Fur seal! Its back flippers can be a quarter of its whole length.' },
    { id: 'atsea', k: 'fur', name: '300 days at sea', ask: 'A grown-up spends more than 300 days a year out in the ocean.',
      says: 'Fur seal! Its pups spend nearly two years at sea.' },
    { id: 'tusks', k: 'walrus', name: 'Both have tusks', ask: 'Males and females both have two long tusks of ivory.',
      says: 'Walrus! Its tusks are the first thing anyone notices.' },
    { id: 'pull', k: 'walrus', name: 'Up onto the ice', ask: 'It uses its tusks to help pull itself up onto rocks or ice.',
      says: 'Walrus! Then it can rest on the floating ice.' },
    { id: 'tons', k: 'walrus', name: 'Up to 2 tons', ask: 'A grown-up male can be 12 feet long and weigh up to 2 tons.',
      says: 'Walrus! Females are smaller, but can weigh more than a ton.' }
  ];
  var RUN = 3.6, HOLD = 2.4;
  var QS = [
    { id: 'ears', q: 'Which of these has no ear flaps?',
      opts: ['A true seal', 'A California sea lion', 'A northern fur seal'], right: 0,
      why: 'True seals have ear holes, but no ear flaps on the outside. Sea lions and fur seals are called eared seals.' },
    { id: 'move', q: 'How does a true seal move along on land?',
      opts: ['On its belly, like a caterpillar', 'Walking on its back flippers', 'Hopping on its tail'], right: 0,
      why: 'A true seal wriggles on its belly. Sea lions and fur seals can walk on their flippers.' },
    { id: 'tusks', q: 'Which of them has two long ivory tusks?',
      opts: ['The walrus', 'The grey seal', 'The fur seal'], right: 0,
      why: 'Walruses have two ivory tusks, the males and the females.' },
    { id: 'females', q: 'Do female walruses have tusks?',
      opts: ['Yes, males and females both do', 'No, only the males', 'No, only the pups'], right: 0,
      why: 'Both males and females have tusks, and use them to help pull themselves onto the ice.' },
    { id: 'loud', q: 'Which of them is known for a loud bark?',
      opts: ['The sea lion', 'The harbour seal', 'The monk seal'], right: 0,
      why: 'Sea lions can be noisy, with a loud bark. True seals are mostly quiet.' },
    { id: 'fur', q: 'How thick is a northern fur seal\u2019s coat?',
      opts: ['About 46,500 hairs in each square centimetre', 'About 46 hairs in each square centimetre', 'About 4 hairs in each square centimetre'], right: 0,
      why: 'Its fur is extremely dense, with about 46,500 hairs in each square centimetre.' },
    { id: 'breath', q: 'How long can a Hawaiian monk seal hold its breath?',
      opts: ['Up to 20 minutes', 'Up to 20 seconds', 'Up to 20 days'], right: 0,
      why: 'It can hold its breath for up to 20 minutes, and dive more than 1,800 feet.' },
    { id: 'crest', q: 'What do grown-up male California sea lions have on their heads?',
      opts: ['A crest with a tuft of blonde hair', 'Two short horns', 'A crown of feathers'], right: 0,
      why: 'They have a crest on the forehead, topped with a tuft of blonde or lighter hair.' }
  ];
  GG.PINNIPEDS_FACTS = [
    'Seals, sea lions, fur seals and walruses are all pinnipeds, which means fin-footed. The ancestors of today\u2019s seals first went into the sea about 28 to 30 million years ago.',
    'True seals have holes for ears but no ear flaps. Sea lions and fur seals have ear flaps, so they are called eared seals.',
    'On land, a true seal moves along on its belly in a wriggle like a caterpillar\u2019s. Sea lions and fur seals can turn their back flippers forward under their bodies and walk.',
    'In the water, true seals push themselves along with their back flippers. Sea lions paddle with their big front flippers and steer with their back ones.',
    'True seals are mostly quiet, with soft grunts, growls and hisses. Sea lions can be noisy, with a loud bark.',
    'Grey seal pups are very noisy, and sometimes sound like a human baby crying.',
    'A Hawaiian monk seal can hold its breath for up to 20 minutes and dive more than 1,800 feet. It lives only in the Pacific Islands.',
    'Grown-up male California sea lions have a crest on the forehead, topped with a tuft of blonde or lighter hair.',
    'A northern fur seal\u2019s coat is extremely thick, with about 46,500 hairs in every square centimetre.',
    'Northern fur seals have the longest flippers in their family. A grown-up spends more than 300 days a year at sea.',
    'About half of all the northern fur seals in the world have their pups on the Pribilof Islands, in the Bering Sea.',
    'Both male and female walruses have two ivory tusks, and use them to help pull themselves up onto rocks or ice.',
    'A grown-up male walrus can be 12 feet long and weigh up to 2 tons.',
    'Walruses rest on floating sea ice, and their calves are born on it too.'
  ];

  /* ---------- drawing helpers ---------- */
  var TAU = Math.PI * 2, GOLD = '#ffd84a', INK = '#1e2a30', SEA = '#3a7ab8', SEA2 = '#5a9ad0', SKY = '#cfe6f6', SAND = '#ecd8a8', ROCK = '#8a8a90', ICE = '#eef6fb', ICE2 = '#c8dcea';
  var COL = { seal: '#8a8f98', seal2: '#5e636c', lion: '#b08a5a', lion2: '#7a5a34', fur: '#5a4030', fur2: '#3a2818', walrus: '#b8806a', walrus2: '#8a5a48' };
  function poly(c, P) { c.beginPath(); c.moveTo(P[0], P[1]); for (var i = 2; i < P.length; i += 2) c.lineTo(P[i], P[i + 1]); c.closePath(); c.fill(); }
  function tag(c, txt, x, y) {
    c.font = '800 15px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
    var w = c.measureText(txt).width + 14;
    c.fillStyle = 'rgba(255,255,255,0.92)'; c.fillRect(x - w / 2, y - 12, w, 24);
    c.fillStyle = INK; c.fillText(txt, x, y);
  }
  function rnd(i, k) { var v = Math.sin(i * 12.9898 + k * 78.233) * 43758.5453; return v - Math.floor(v); }
  /* one of the four, seen from the side, facing right; x, y where its belly
     meets the ground; s its size; up how far its front is raised (0 to 1) */
  function animal(c, k, x, y, s, up, o) {
    o = o || {};
    var A = COL[k], B = COL[k + '2'];
    up = up || 0;
    c.save(); c.translate(x, y); c.scale(s, s);
    if (k === 'seal') {
      /* plump and low, with a short neck, little front flippers, spots */
      c.fillStyle = A;
      c.beginPath(); c.moveTo(-46, 0); c.bezierCurveTo(-40, -26, 10, -30 - up * 10, 28, -22 - up * 14);
      c.bezierCurveTo(40, -16 - up * 14, 44, -2, 34, 0); c.closePath(); c.fill();
      c.beginPath(); c.ellipse(34, -20 - up * 14, 13, 11, 0, 0, TAU); c.fill();
      /* back flippers, together like a tail */
      poly(c, [-44, -4, -62, -12, -58, 0, -62, 8, -44, 2]);
      c.fillStyle = B; poly(c, [6, -6, 14, 6, 20, 4, 14, -6]);
      c.fillStyle = B; for (var i = 0; i < 7; i++) circ(c, -30 + rnd(i, 1) * 50, -16 + rnd(i, 2) * 12, 2);
      c.fillStyle = INK; circ(c, 38, -23 - up * 14, 2.4); circ(c, 46, -18 - up * 14, 1.6);
      /* an ear hole, and no flap */
      circ(c, 29, -24 - up * 14, 1.1);
      nib(c, '#d8dce0', 0.8); for (i = 0; i < 3; i++) sline(c, 44, -16 - up * 14 + i * 2, 54, -18 - up * 14 + i * 3);
    } else if (k === 'walrus') {
      /* big and round, wrinkled, with whiskers and two tusks */
      c.fillStyle = A;
      c.beginPath(); c.moveTo(-54, 0); c.bezierCurveTo(-54, -40, 4, -48 - up * 8, 30, -34 - up * 12);
      c.bezierCurveTo(46, -26 - up * 12, 48, -4, 36, 0); c.closePath(); c.fill();
      c.beginPath(); c.ellipse(36, -30 - up * 12, 16, 14, 0, 0, TAU); c.fill();
      poly(c, [-52, -6, -70, -14, -66, 0, -70, 8, -52, 2]);
      c.fillStyle = B; poly(c, [8, -8, 18, 6, 26, 4, 18, -8]);
      nib(c, B, 1.2); for (i = 0; i < 4; i++) { c.beginPath(); c.arc(-20 + i * 12, -20, 9, -0.6, 0.6); c.stroke(); }
      c.fillStyle = '#d8a890'; c.beginPath(); c.ellipse(46, -24 - up * 12, 9, 7, 0, 0, TAU); c.fill();
      c.fillStyle = '#fff8e8'; poly(c, [42, -19 - up * 12, 46, -19 - up * 12, 44, 6 - up * 12, 42, 6 - up * 12]); poly(c, [48, -19 - up * 12, 52, -19 - up * 12, 51, 6 - up * 12, 49, 6 - up * 12]);
      nib(c, '#f4e8d8', 0.8); for (i = 0; i < 4; i++) sline(c, 50, -26 - up * 12 + i * 2, 60, -27 - up * 12 + i * 3);
      c.fillStyle = INK; circ(c, 38, -36 - up * 12, 2.2);
    } else {
      /* a sea lion or a fur seal: sleeker, propped up on long front
         flippers, with a little ear flap */
      var fur = k === 'fur';
      c.fillStyle = A;
      c.beginPath(); c.moveTo(-44, 0); c.bezierCurveTo(-40, -22, -6, -24, 12, -34 - up * 10);
      c.bezierCurveTo(18, -48 - up * 10, 26, -56 - up * 10, 30, -56 - up * 10);
      c.bezierCurveTo(40, -56 - up * 10, 40, -40, 24, -26); c.bezierCurveTo(22, -12, 24, 0, 14, 0); c.closePath(); c.fill();
      c.beginPath(); c.ellipse(32, -56 - up * 10, 11, 8.5, -0.2, 0, TAU); c.fill();
      c.beginPath(); c.ellipse(42, -53 - up * 10, 6, 4.5, 0, 0, TAU); c.fill();
      /* long front flippers, and back ones turned forward to walk on */
      c.fillStyle = B; poly(c, [16, -18, 30, 0, fur ? 46 : 40, 2, 24, -14]);
      poly(c, [-40, -2, -30, 0, -16, 4, -38, 6]);
      if (o.crest) { c.fillStyle = B; c.beginPath(); c.ellipse(30, -63 - up * 10, 9, 5, -0.3, Math.PI, 0); c.fill(); c.fillStyle = '#f0d890'; c.beginPath(); c.ellipse(29, -66 - up * 10, 6, 3, -0.3, 0, TAU); c.fill(); }
      /* the ear flap */
      c.fillStyle = B; poly(c, [23, -60 - up * 10, 21, -54 - up * 10, 25, -55 - up * 10]);
      c.fillStyle = INK; circ(c, 34, -59 - up * 10, 2.2); circ(c, 47, -54 - up * 10, 1.4);
      nib(c, '#e8e0d0', 0.7); for (i = 0; i < 3; i++) sline(c, 44, -51 - up * 10 + i * 2, 54, -53 - up * 10 + i * 3);
      if (fur) { nib(c, B, 1); for (i = 0; i < 16; i++) { var fx = -32 + rnd(i, 3) * 52, fy = -6 - rnd(i, 4) * 14; sline(c, fx, fy, fx + 2, fy - 3); } }
    }
    c.restore();
  }
  function waves(c, x0, y, w, col) { nib(c, col || '#ffffff', 2); for (var x = x0; x < x0 + w; x += 24) { c.beginPath(); c.arc(x + 6, y, 6, Math.PI, TAU); c.stroke(); } }

  /* ---------- the pictures on the left, painted once ---------- */
  function paintThing(c, id) {
    c.lineCap = 'round'; c.lineJoin = 'round';
    c.save(); c.beginPath(); c.rect(18, 54, 184, 248); c.clip();
    c.fillStyle = SKY; c.fillRect(18, 54, 184, 248);
    var i;
    if (id === 'holes') {
      /* a big close look at the head, with its ear hole */
      c.fillStyle = SEA; c.fillRect(18, 230, 184, 72);
      c.fillStyle = COL.seal; c.beginPath(); c.ellipse(96, 178, 66, 58, 0, 0, TAU); c.fill(); c.fillRect(30, 200, 130, 102);
      c.fillStyle = '#a0a6ae'; c.beginPath(); c.ellipse(150, 196, 30, 22, 0, 0, TAU); c.fill();
      c.fillStyle = INK; circ(c, 118, 160, 7); circ(c, 168, 188, 5); circ(c, 160, 196, 3.4);
      c.fillStyle = '#ffffff'; circ(c, 120, 157, 2.2);
      c.fillStyle = INK; circ(c, 62, 156, 3.6);
      nib(c, GOLD, 3); c.beginPath(); c.arc(62, 156, 11, 0, TAU); c.stroke();
      nib(c, '#e8ecf0', 1.4); for (i = 0; i < 4; i++) sline(c, 168, 204 + i * 5, 196, 200 + i * 9);
      tag(c, 'an ear hole', 70, 120);
    } else if (id === 'wriggle') {
      c.fillStyle = SAND; c.fillRect(18, 220, 184, 82);
      animal(c, 'seal', 120, 236, 1.3, 0.3);
      nib(c, '#b89a68', 2); for (i = 0; i < 4; i++) { c.beginPath(); c.arc(40 + i * 10, 250 + (i % 2) * 6, 6, 0, Math.PI); c.stroke(); }
      tag(c, 'on its belly', 110, 280);
    } else if (id === 'crying') {
      /* a fluffy white pup on the rocks, calling */
      c.fillStyle = ROCK; c.beginPath(); c.moveTo(18, 302); c.lineTo(18, 230); c.quadraticCurveTo(100, 206, 202, 236); c.lineTo(202, 302); c.fill();
      c.fillStyle = '#f4f2ee'; c.beginPath(); c.ellipse(96, 214, 48, 30, 0, 0, TAU); c.fill(); c.beginPath(); c.ellipse(140, 196, 24, 22, 0, 0, TAU); c.fill();
      c.fillStyle = INK; circ(c, 146, 190, 4); circ(c, 162, 198, 2.4);
      c.fillStyle = '#c86a70'; c.beginPath(); c.ellipse(156, 208, 5, 3.5, 0, 0, TAU); c.fill();
      nib(c, '#5a6a80', 3); for (i = 0; i < 3; i++) { c.beginPath(); c.arc(168, 196, 14 + i * 10, -0.7, 0.4); c.stroke(); }
      tag(c, 'a pup', 96, 120);
    } else if (id === 'bark') {
      c.fillStyle = SEA; c.fillRect(18, 250, 184, 52); waves(c, 20, 262, 184);
      c.fillStyle = ROCK; c.beginPath(); c.moveTo(18, 260); c.quadraticCurveTo(80, 214, 170, 246); c.lineTo(190, 302); c.lineTo(18, 302); c.fill();
      animal(c, 'lion', 82, 244, 1.1, 0.4);
      nib(c, '#3a4a60', 3); for (i = 0; i < 3; i++) { c.beginPath(); c.arc(138, 168, 12 + i * 11, -0.8, 0.5); c.stroke(); }
      tag(c, 'loud!', 150, 110);
    } else if (id === 'crest') {
      c.fillStyle = SAND; c.fillRect(18, 240, 184, 62);
      animal(c, 'lion', 76, 252, 1.6, 0.3, { crest: true });
      tag(c, 'blonde tuft', 110, 280);
    } else if (id === 'rudder') {
      /* swimming, front flippers out, back ones steering */
      c.fillStyle = SEA; c.fillRect(18, 54, 184, 248);
      c.fillStyle = SEA2; for (i = 0; i < 5; i++) c.fillRect(18, 70 + i * 50, 184, 3);
      c.save(); c.translate(110, 180); c.rotate(-0.1);
      c.fillStyle = COL.lion; c.beginPath(); c.ellipse(0, 0, 60, 18, 0, 0, TAU); c.fill();
      c.beginPath(); c.ellipse(58, -6, 16, 12, 0, 0, TAU); c.fill();
      c.fillStyle = COL.lion2; poly(c, [26, 6, -8, 30, -2, 36, 36, 10]); poly(c, [-56, -2, -82, -18, -76, 0, -82, 16]);
      c.fillStyle = INK; circ(c, 64, -10, 2.4);
      c.restore();
      c.fillStyle = 'rgba(255,255,255,0.6)'; for (i = 0; i < 5; i++) circ(c, 40 + rnd(i, 5) * 20, 140 + rnd(i, 6) * 60, 2 + rnd(i, 7) * 2);
      tag(c, 'steering', 60, 270);
    } else if (id === 'dense') {
      /* a close look at the thick coat */
      c.fillStyle = COL.fur; c.fillRect(18, 54, 184, 248);
      nib(c, COL.fur2, 1.4);
      for (i = 0; i < 260; i++) { var fx = 20 + rnd(i, 8) * 180, fy = 56 + rnd(i, 9) * 244; sline(c, fx, fy, fx + 3, fy - 7); }
      nib(c, '#7a5a44', 1.1);
      for (i = 0; i < 160; i++) { var gx = 20 + rnd(i, 10) * 180, gy = 56 + rnd(i, 11) * 244; sline(c, gx, gy, gx + 2, gy - 6); }
      nib(c, GOLD, 3); c.strokeRect(80, 140, 60, 60);
      tag(c, '1 square cm', 110, 228);
    } else if (id === 'longest') {
      c.fillStyle = ROCK; c.fillRect(18, 250, 184, 52);
      animal(c, 'fur', 92, 258, 1.4, 0.2);
      nib(c, GOLD, 3); sline(c, 30, 280, 160, 280);
      tag(c, 'long flippers', 110, 100);
    } else if (id === 'atsea') {
      c.fillStyle = SEA; c.fillRect(18, 150, 184, 152); waves(c, 20, 162, 184);
      c.fillStyle = COL.fur; c.beginPath(); c.ellipse(110, 168, 30, 8, 0, Math.PI, TAU); c.fill(); c.beginPath(); c.ellipse(138, 160, 10, 8, 0, 0, TAU); c.fill();
      c.fillStyle = INK; circ(c, 142, 158, 1.8);
      c.fillStyle = '#ffffff'; circ(c, 170, 90, 16); circ(c, 186, 92, 12); circ(c, 156, 94, 11);
      tag(c, '300 days', 110, 240);
    } else if (id === 'tusks') {
      /* a big close look at the head and its two tusks */
      c.fillStyle = ICE; c.fillRect(18, 250, 184, 52);
      c.fillStyle = COL.walrus; c.beginPath(); c.ellipse(110, 150, 70, 62, 0, 0, TAU); c.fill();
      c.fillStyle = '#d8a890'; c.beginPath(); c.ellipse(86, 172, 26, 20, 0, 0, TAU); c.fill(); c.beginPath(); c.ellipse(134, 172, 26, 20, 0, 0, TAU); c.fill();
      c.fillStyle = '#fff8e8'; poly(c, [92, 186, 100, 186, 98, 290, 90, 290]); poly(c, [120, 186, 128, 186, 130, 290, 122, 290]);
      c.fillStyle = INK; circ(c, 84, 124, 4); circ(c, 136, 124, 4);
      nib(c, '#f4e8d8', 1.2); for (i = 0; i < 4; i++) { sline(c, 70, 170 + i * 5, 46, 164 + i * 9); sline(c, 150, 170 + i * 5, 174, 164 + i * 9); }
      tag(c, 'ivory', 160, 260);
    } else if (id === 'pull') {
      c.fillStyle = SEA; c.fillRect(18, 200, 184, 102);
      c.fillStyle = ICE; poly(c, [80, 200, 202, 192, 202, 226, 84, 230]); c.fillStyle = ICE2; poly(c, [84, 230, 202, 226, 202, 240, 88, 244]);
      c.save(); c.translate(92, 236); c.rotate(-0.22); animal(c, 'walrus', 0, 0, 0.78, 0.2); c.restore();
      waves(c, 20, 260, 184);
      tag(c, 'up it comes', 110, 110);
    } else if (id === 'tons') {
      c.fillStyle = ICE; c.fillRect(18, 236, 184, 66);
      animal(c, 'walrus', 112, 246, 1.25, 0.1);
      tag(c, '12 feet', 110, 276);
    }
    c.restore();
  }

  /* ---------- the board on the right: four windows, one for each ---------- */
  var BG = '#142836';
  var IX = { seal: 238, lion: 284, fur: 330, walrus: 376 }, IY = 86;
  var WX = { seal: 222, lion: 310, fur: 222, walrus: 310 }, WY = { seal: 140, lion: 140, fur: 206, walrus: 206 }, WW = 84, WH = 62;
  function windowArt(c, k, x, y, t, lit) {
    c.save(); c.beginPath(); c.rect(x, y, WW, WH); c.clip();
    var f = lit ? t : 0;
    c.fillStyle = SKY; c.fillRect(x, y, WW, WH);
    if (k === 'seal') {
      c.fillStyle = SAND; c.fillRect(x, y + 44, WW, 18);
      var sx = x + 40 + (lit ? ((f * 8) % 30) - 10 : 0), hump = lit ? Math.abs(Math.sin(f * 4)) : 0;
      animal(c, 'seal', sx, y + 50, 0.48, hump * 0.6);
    } else if (k === 'lion') {
      c.fillStyle = ROCK; c.fillRect(x, y + 46, WW, 16);
      var lift = lit ? 0.5 + 0.5 * Math.sin(f * 3) : 0.3;
      animal(c, 'lion', x + 34, y + 52, 0.62, lift);
      if (lit && Math.sin(f * 3) > 0.3) { nib(c, '#3a4a60', 2); for (var i = 0; i < 2; i++) { c.beginPath(); c.arc(x + 64, y + 14, 6 + i * 6, -0.8, 0.5); c.stroke(); } }
    } else if (k === 'fur') {
      c.fillStyle = SEA; c.fillRect(x, y, WW, WH);
      c.fillStyle = SEA2; c.fillRect(x, y + 14, WW, 2); c.fillRect(x, y + 40, WW, 2);
      var px = x + (lit ? (f * 30) % (WW + 60) - 30 : 40), py = y + 32 + (lit ? Math.sin(f * 3) * 4 : 0);
      c.fillStyle = COL.fur; c.beginPath(); c.ellipse(px, py, 22, 7, 0, 0, TAU); c.fill(); c.beginPath(); c.ellipse(px + 22, py - 3, 7, 5.5, 0, 0, TAU); c.fill();
      c.fillStyle = COL.fur2; poly(c, [px + 4, py + 3, px - 2, py + 14, px + 6, py + 4]); poly(c, [px - 20, py, px - 30, py - 7, px - 28, py + 6]);
    } else {
      c.fillStyle = SEA; c.fillRect(x, y + 38, WW, 24);
      var rock = lit ? Math.sin(f * 1.6) * 0.06 : 0;
      c.save(); c.translate(x + WW / 2, y + 44); c.rotate(rock);
      c.fillStyle = ICE; poly(c, [-36, -6, 36, -8, 34, 4, -34, 6]);
      animal(c, 'walrus', 2, -6, 0.42, 0.1);
      c.restore();
    }
    c.restore();
  }
  function board(c, C, e, t) {
    GG.dr.signs(c, SET, 'screen-pinnipeds', BG, 0.6, function (e2) {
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
    c.fillStyle = '#eef6fb'; c.fillText(kindOf(k).name, 308, 122);
    c.globalAlpha = 1;
  }
  var SAY = { seal: 'wriggling on the sand', lion: 'calling from a rock', fur: 'swimming far at sea', walrus: 'resting on the ice' };

  /* the key at the side: a little sign of each */
  function sign(c, k, x, y) {
    c.fillStyle = k === 'fur' ? SEA : SKY; circ(c, x, y, 15);
    c.save(); c.beginPath(); c.arc(x, y, 14, 0, TAU); c.clip();
    if (k === 'seal') animal(c, 'seal', x + 1, y + 8, 0.3, 0.3);
    else if (k === 'lion') animal(c, 'lion', x - 2, y + 11, 0.34, 0.3);
    else if (k === 'fur') { c.fillStyle = COL.fur; c.beginPath(); c.ellipse(x - 2, y + 2, 11, 4, 0, 0, TAU); c.fill(); c.beginPath(); c.ellipse(x + 9, y, 4, 3.4, 0, 0, TAU); c.fill(); }
    else animal(c, 'walrus', x - 2, y + 9, 0.3, 0.1);
    c.restore();
  }
  function icon(c, id, x, y) {
    rect(c, BG, x - 16, y - 16, 32, 32);
    sign(c, id, x, y);
  }
  var effect = GG.dr.keyFx('Which one is it?', KINDS, icon, [430, 156, 456, 528, 110, [140, 48, 44, 15, 'name', 1]]);

  /* ------------------------------------------------------------------ */
  var SET = GG.Pinnipeds = GG.dr.kit('pinnipeds', CARDS, KINDS, QS, RUN, HOLD, PER_DAY), order = SET.order, cardOf = SET.cardOf, kindOf = SET.kindOf;
  GG.pickTable(SET, {
    key: 'pinnipeds', pre: 'kq', per: PER_DAY, order: order, qs: QS, facts: GG.PINNIPEDS_FACTS, next: 'nextCard',
    intro: 'Here are four kinds of seal and their cousins, sea mammals with flippers for feet.',
    q: 'Which one is it?',
    run: 'Off to find out\u2026', more: 'And a question about seals and their cousins:',
    at: 'the seals board'
  });
  GG.tableBase(SET, { label: ['SEALS', 'seals board'], prompt: ['Tap to look at four flippered sea mammals', 'Tap to look at today\u2019s seal cards'], spot: [264, -300, -1180, 14, true, 2], key: 'pinnipeds', pre: 'kq', hint: 'Near here there is a seals board. Is each card about a true seal, a sea lion, a fur seal or a walrus?', wait: WAIT, qs: QS, cw: CW, ch: CH,
    /* a little board on a stand, with a seal on it. Painted once */
    sprite: [50, 54, function (c) {
      GG.dr.stand(c);
      c.fillStyle = SKY; c.fillRect(-18, -46, 36, 30);
      animal(c, 'seal', 2, -20, 0.3, 0.2);
    }], draw: ['kq-stage', GG.dr.scene(SET, 'screen-pinnipeds', BG, '#eef6fb', '#f6fafc', '#eef6fb', paintThing, board, label, SAY), effect, cardOf, order, kindOf, RUN, HOLD, 508, true] });
})(window.GG = window.GG || {});
