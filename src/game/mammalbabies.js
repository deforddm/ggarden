/* Guin's Garden - v1.226: Monotreme, marsupial or placental?

   A mammal board: on the left, a mammal where it lives, like a platypus
   in a river, a kangaroo with a joey or a whale with her calf; on the
   right, three little signs for how a mammal's baby starts: an egg, a
   pouch or a placenta. Each day three cards come up, one at a time, out
   of twelve, and she says which of the three groups of mammal it is in.
   Then the board shows it: an egg cracks open and a tiny baby hatches, a
   newborn no bigger than a jellybean climbs up into the pouch, or a baby
   grows inside its mother while the placenta passes it what it needs.
   Every fact was checked (December 2026):
   - OpenStax, Biology 2e, 29.6 Mammals: mammals have hair and mammary
     glands, which make milk for their newborns; there are very few living
     species of monotremes, the platypus and four species of echidnas;
     monotremes are unique among mammals because they lay eggs, with a
     leathery shell similar to reptile eggs; the echidna has long hairs
     modified into spines; the platypus and one species of echidna are
     found in Australia, the other echidnas in New Guinea; over 2/3 of
     the approximately 330 living species of marsupials are found in
     Australia, New Guinea and surrounding islands, the rest nearly all
     opossums in the Americas; marsupial young are effectively fetal at
     birth, and most but not all marsupials have a pouch; eutherians
     (placentals) are the most widespread and numerous mammals, found
     throughout the world, all with a placenta connecting the fetus to the
     mother; there are about 6,000 species of placental mammals, and the
     two largest orders are the rodents (about 2,000 species, including
     squirrels) and bats (about 1,400 species).
   - Australian Museum, "What is a monotreme?": monotremes lay eggs and
     have no teats; the milk comes from many pores on the female's belly;
     the short-beaked echidna is the only echidna in Australia, and there
     are three species of long-beaked echidnas in New Guinea; the female
     echidna lays a single egg into a pouch on its belly.
   - Australian Museum, "Platypus": a female lays 1 to 3 eggs (usually 2)
     in a nest in a long burrow; the platypus depends on rivers, streams
     and fresh water, and its bill is its main sense organ.
   - Australian Museum, "Short-beaked Echidna": sharp spines, short legs
     and a long snout; it lays one egg at a time, which hatches after
     about 10 days; the hatchling is blind and hairless and holds on to
     hairs inside the mother's pouch for two or three months; once it is
     too prickly she moves it out of her pouch to a burrow.
   - Australian Museum, "What is a marsupial?": a marsupial is born in a
     very incomplete state, and uses claws on its front legs to make its
     way to the pouch; not all marsupials have pouches, and in some the
     pouch is just a fold.
   - Australian Museum, "Red Kangaroo": the largest living marsupial; a
     joey is the size of a jellybean at birth, climbs into its mother's
     pouch, and leaves it for good at around 235 days old.
   - Australian Museum, "Koala": it lives in eucalypt forests; a joey has
     six months in the pouch; its closest relatives are wombats.
   - CSIRO, "10 things about wombats" (2022): wombats are marsupials; the
     pouch faces backwards, likely so it does not fill with soil when
     digging; a baby spends about eight months in the pouch.
   - Smithsonian's National Zoo, "Virginia opossum": the only marsupial
     found north of Mexico; each young is about the size of a kidney bean
     when born, and they climb into the pouch right after birth.
   - US National Park Service, Yellowstone, "Bats": bats are the only
     mammals capable of sustained, flapping flight, and they roost upside
     down.
   - NOAA Fisheries, "Blue Whale": the largest animal on Earth; the
     pregnancy is about 10 to 12 months.
   - Smithsonian's National Zoo, "Asian elephant FAQs": a pregnancy lasts
     18 to 22 months, the longest of any animal.
   - US National Institute of Child Health and Human Development, "The
     Placenta": a temporary organ linking mother and baby, which brings
     nutrients and oxygen and moves waste away.
   Sparkles: 1 for each day's three, 1 more when all three were right, and
   1 for each of eight questions answered (one a day, after the three).
   Saved: Save.data.mammalbabies = { days, right (days with all three
   right), best, day, got (that day's answers: card id -> kind id),
   gotDay, q, qDay, qId, hinted }. */
(function (GG) {
  'use strict';
  var label = GG.dr.pillFn('rgba(40,28,44,0.8)');
  var rect = GG.dr.rect, nib = GG.dr.nib, sline = GG.dr.sline;
  var clamp = GG.dr.clamp, ease = GG.dr.ease, circ = GG.dr.circ, ell = GG.dr.ell;
  var WAIT = 4635;
  var CW = 600, CH = 400;
  var PER_DAY = 3;
  var KINDS = [
    { id: 'egg', name: 'Monotreme', short: 'Monotreme', secret: 'Lays eggs' },
    { id: 'pouch', name: 'Marsupial', short: 'Marsupial', secret: 'Born very tiny' },
    { id: 'womb', name: 'Placental', short: 'Placental', secret: 'Has a placenta' }
  ];
  var CARDS = [
    { id: 'platypus', k: 'egg', name: 'A platypus', ask: 'A platypus swimming in an Australian river.',
      says: 'Monotreme! A mother platypus lays eggs, usually two, in a nest at the end of a long burrow.' },
    { id: 'echidna', k: 'egg', name: 'An echidna', ask: 'A short-beaked echidna with sharp spines, short legs and a long snout.',
      says: 'Monotreme! A mother echidna lays one egg at a time, straight into a pouch on her belly.' },
    { id: 'longbeak', k: 'egg', name: 'Long-beaked echidna', ask: 'A long-beaked echidna in a forest in New Guinea.',
      says: 'Monotreme! There are three kinds of long-beaked echidna, all in New Guinea, and like every echidna they lay eggs.' },
    { id: 'hatch', k: 'egg', name: 'A baby echidna', ask: 'A blind, hairless baby holding on inside its mother\u2019s pouch, ten days after she laid an egg.',
      says: 'Monotreme! It hatched from that egg after about 10 days. When its spines grow and it gets too prickly, its mother moves it to a burrow.' },
    { id: 'kangaroo', k: 'pouch', name: 'A red kangaroo', ask: 'A red kangaroo with a joey peeping out of her pouch.',
      says: 'Marsupial! Its joey was born the size of a jellybean and climbed into the pouch. It leaves for good at about 235 days old.' },
    { id: 'koala', k: 'pouch', name: 'A koala', ask: 'A koala holding on to a branch in a eucalypt forest.',
      says: 'Marsupial! A koala joey spends about six months in its mother\u2019s pouch. Its closest living relatives are wombats.' },
    { id: 'opossum', k: 'pouch', name: 'A Virginia opossum', ask: 'A Virginia opossum climbing a tree in the United States.',
      says: 'Marsupial! It is the only marsupial found north of Mexico. Each baby is born about the size of a kidney bean.' },
    { id: 'wombat', k: 'pouch', name: 'A wombat', ask: 'A wombat digging a burrow.',
      says: 'Marsupial! Its pouch faces backwards, which most likely keeps the soil out while it digs.' },
    { id: 'bat', k: 'womb', name: 'A bat', ask: 'A bat hanging upside down in a cave.',
      says: 'Placental! Bats are the only mammals that can keep flying by flapping, and there are about 1,400 kinds.' },
    { id: 'whale', k: 'womb', name: 'A blue whale', ask: 'A blue whale and her calf swimming in the ocean.',
      says: 'Placental! The blue whale is the largest animal on Earth. A calf grows inside its mother for about 10 to 12 months.' },
    { id: 'elephant', k: 'womb', name: 'An Asian elephant', ask: 'An Asian elephant with her calf.',
      says: 'Placental! A calf grows inside its mother for 18 to 22 months, longer than any other animal.' },
    { id: 'squirrel', k: 'womb', name: 'A squirrel', ask: 'A squirrel running along a branch.',
      says: 'Placental! Squirrels are rodents, the biggest group of placental mammals, with about 2,000 kinds.' }
  ];
  var RUN = 3.6, HOLD = 2.4;
  var QS = [
    { id: 'eggs', q: 'Which mammals lay eggs?',
      opts: ['Monotremes', 'Marsupials', 'Placental mammals'], right: 0,
      why: 'Monotremes, the platypus and the echidnas, are the only mammals that lay eggs.' },
    { id: 'five', q: 'How many kinds of monotreme are alive today?',
      opts: ['Five', 'About 330', 'About 6,000'], right: 0,
      why: 'Only five: the platypus and four kinds of echidna.' },
    { id: 'shell', q: 'What is a monotreme egg\u2019s shell like?',
      opts: ['Leathery, like a reptile\u2019s', 'Hard, like a hen\u2019s', 'It has no shell'], right: 0,
      why: 'Monotreme eggs have a leathery shell, like the eggs of reptiles.' },
    { id: 'bean', q: 'How big is a red kangaroo joey when it is born?',
      opts: ['The size of a jellybean', 'The size of a cat', 'The size of a football'], right: 0,
      why: 'A red kangaroo joey is born the size of a jellybean, and climbs straight into the pouch.' },
    { id: 'where', q: 'Where do most marsupials live?',
      opts: ['Australia and New Guinea', 'Antarctica and the Arctic', 'Europe'], right: 0,
      why: 'Over two thirds of the 330 or so kinds of marsupial live in Australia, New Guinea and nearby islands.' },
    { id: 'most', q: 'Which group has the most kinds of mammal?',
      opts: ['Placental', 'Marsupial', 'Monotreme'], right: 0,
      why: 'There are about 6,000 kinds of placental mammal, and they live all over the world.' },
    { id: 'placenta', q: 'What does the placenta bring to a growing baby?',
      opts: ['Oxygen and nutrients', 'Sunlight', 'Feathers'], right: 0,
      why: 'The placenta links a mother and her unborn baby. It brings nutrients and oxygen and takes waste away.' },
    { id: 'wombat', q: 'Which way does a wombat\u2019s pouch face?',
      opts: ['Backwards', 'Upwards', 'Sideways'], right: 0,
      why: 'A wombat\u2019s pouch faces backwards, most likely so it does not fill with soil when the wombat digs.' }
  ];
  GG.MAMMALBABIES_FACTS = [
    'Mammals come in three groups: monotremes, which lay eggs, marsupials, whose babies are born tiny, and placental mammals.',
    'Monotremes are the only mammals that lay eggs. Their eggs have a leathery shell, like a reptile\u2019s.',
    'Only five kinds of monotreme are alive today: the platypus and four kinds of echidna.',
    'The platypus and the short-beaked echidna live in Australia. The three kinds of long-beaked echidna live in New Guinea.',
    'Monotremes have no teats. Their milk comes out of many tiny pores on the mother\u2019s belly.',
    'An echidna\u2019s spines are hairs that have changed into sharp spikes.',
    'There are about 330 kinds of marsupial. Over two thirds of them live in Australia, New Guinea and nearby islands.',
    'A marsupial is born very small and not fully formed. It uses the claws on its front legs to make its way to the pouch.',
    'Not all marsupials have a pouch. In some kinds it is just a fold of skin.',
    'The red kangaroo is the largest marsupial alive.',
    'There are about 6,000 kinds of placental mammal. Rodents (about 2,000 kinds) and bats (about 1,400 kinds) are the two biggest groups.',
    'An Asian elephant\u2019s pregnancy lasts 18 to 22 months, the longest of any animal.'
  ];

  /* ---------- the mammals, each in its own place, painted once ---------- */
  var TAU = Math.PI * 2, GOLD = '#ffd84a', PINK = '#f0a8a0';
  function sky(c, top, bot, y1) { var g = c.createLinearGradient(0, 54, 0, y1); g.addColorStop(0, top); g.addColorStop(1, bot); c.fillStyle = g; c.fillRect(18, 54, 184, y1 - 54); }
  function eye(c, x, y, r) { c.fillStyle = '#111111'; circ(c, x, y, r); c.fillStyle = '#ffffff'; circ(c, x + r * 0.35, y - r * 0.35, r * 0.35); }
  /* spines over a dome: n of them along the top, l long */
  function spines(c, x, y, rx, ry, n, l, col) {
    var p = new Path2D(), i, j;
    for (j = 0; j < 3; j++) for (i = 0; i < n; i++) {
      var a = Math.PI * (1.08 + 0.84 * (i + (j % 2) * 0.5) / n), r = 1 - j * 0.22, px = x + Math.cos(a) * rx * r, py = y + Math.sin(a) * ry * r;
      p.moveTo(px, py); p.lineTo(px + Math.cos(a) * l, py + Math.sin(a) * l);
    }
    nib(c, col, 3); c.lineCap = 'round'; c.stroke(p);
    nib(c, '#2a2018', 3); c.save(); c.setLineDash([2, l + 6]); c.lineDashOffset = -l; c.stroke(p); c.restore();
  }
  function trunk(c, x) { rect(c, '#6a5038', x - 16, 54, 32, 248); nib(c, '#5a4230', 2); for (var y = 70; y < 300; y += 26) sline(c, x - 10, y, x - 4, y + 12); }
  function paintThing(c, id) {
    c.lineCap = 'round'; c.lineJoin = 'round';
    if (id === 'platypus') {
      sky(c, '#cfe6dc', '#eef6ee', 190); rect(c, '#4a7a6a', 18, 190, 184, 112);
      nib(c, '#6a8a4a', 3); sline(c, 30, 190, 24, 150); sline(c, 186, 190, 194, 140);
      c.fillStyle = '#5a3c26'; ell(c, 60, 214, 24, 9, 0.12);
      c.fillStyle = '#7a5434'; ell(c, 110, 210, 44, 17);
      c.fillStyle = '#8a6040'; ell(c, 148, 204, 14, 12);
      c.fillStyle = '#3a3634'; ell(c, 172, 206, 17, 6.5, 0.1);
      eye(c, 150, 199, 2.2);
      c.fillStyle = 'rgba(40,90,80,0.55)'; c.fillRect(18, 212, 184, 90);
      c.fillStyle = '#4a3a2c'; ell(c, 132, 224, 9, 4, 0.4); ell(c, 82, 226, 9, 4, -0.4);
      nib(c, 'rgba(255,255,255,0.55)', 2); sline(c, 30, 212, 54, 212); sline(c, 160, 214, 196, 214);
    } else if (id === 'echidna' || id === 'longbeak') {
      var lb = id === 'longbeak';
      if (lb) { sky(c, '#3a5a3a', '#6a8a5a', 250); c.fillStyle = '#2a4a2a'; ell(c, 40, 100, 40, 50); ell(c, 180, 90, 36, 46); rect(c, '#4a3a2a', 36, 140, 8, 110); rect(c, '#4a3a2a', 176, 130, 8, 120); rect(c, '#5a4a30', 18, 250, 184, 52); }
      else { sky(c, '#cce4f0', '#eef4e8', 250); rect(c, '#9a8a50', 18, 250, 184, 52); nib(c, '#7a8a40', 2); for (var i = 0; i < 9; i++) sline(c, 26 + i * 21, 252, 30 + i * 21, 240); }
      c.fillStyle = '#2a2018'; ell(c, 84, 262, 6, 9); ell(c, 132, 262, 6, 9);
      c.fillStyle = lb ? '#2a2420' : '#4a3828'; ell(c, 108, 236, 50, 30);
      spines(c, 108, 236, 50, 30, lb ? 7 : 11, lb ? 8 : 14, lb ? '#c8b890' : '#ece2c4');
      nib(c, lb ? '#2a2420' : '#3a2c20', 8);
      c.beginPath(); c.moveTo(150, 244); if (lb) c.quadraticCurveTo(178, 246, 192, 268); else c.lineTo(184, 254); c.stroke();
      eye(c, 148, 236, 2);
    } else if (id === 'hatch') {
      /* close up: the mother's belly fur, her pouch, and the tiny baby in it */
      rect(c, '#5a4232', 18, 54, 184, 248);
      nib(c, '#6a5040', 2); for (var a = 0; a < 40; a++) { var fx = 24 + (a * 37) % 172, fy = 62 + (a * 53) % 230; sline(c, fx, fy, fx + 5, fy + 8); }
      c.fillStyle = '#3a2a20'; ell(c, 110, 196, 64, 56);
      c.fillStyle = '#2a1c16'; ell(c, 110, 206, 54, 44);
      c.fillStyle = '#f0e2c0'; c.beginPath(); c.arc(70, 236, 10, Math.PI * 0.9, Math.PI * 1.9); c.closePath(); c.fill();
      c.fillStyle = PINK; ell(c, 112, 206, 22, 14, -0.3); circ(c, 92, 196, 11);
      c.fillStyle = '#d88a84'; ell(c, 86, 204, 4, 3); ell(c, 100, 214, 4, 3);
      nib(c, '#a86a64', 1.5); sline(c, 88, 193, 94, 193);
      nib(c, '#6a5040', 3); for (var h = 0; h < 6; h++) sline(c, 66 + h * 18, 166, 70 + h * 18, 180);
    } else if (id === 'kangaroo') {
      sky(c, '#bfe0f0', '#f4e4cc', 250); rect(c, '#c8784a', 18, 250, 184, 52);
      c.fillStyle = '#9a4a2a'; c.beginPath(); c.moveTo(80, 236); c.quadraticCurveTo(40, 262, 22, 284); c.lineTo(34, 290); c.quadraticCurveTo(60, 266, 92, 252); c.closePath(); c.fill();
      c.fillStyle = '#b05a34'; ell(c, 104, 212, 30, 46, 0.2);
      c.fillStyle = '#e8c8a8'; ell(c, 114, 220, 15, 30, 0.2);
      c.fillStyle = '#9a4a2a'; ell(c, 92, 254, 22, 14, -0.3); rect(c, '#7a3a22', 92, 262, 48, 10);
      c.fillStyle = '#b05a34'; ell(c, 124, 150, 15, 13, 0.3); ell(c, 142, 160, 10, 7, 0.4);
      c.beginPath(); c.moveTo(114, 142); c.lineTo(108, 118); c.lineTo(122, 138); c.closePath(); c.fill();
      c.beginPath(); c.moveTo(122, 140); c.lineTo(122, 116); c.lineTo(130, 140); c.closePath(); c.fill();
      eye(c, 128, 147, 2.2); c.fillStyle = '#2a1a14'; circ(c, 151, 162, 2.5);
      nib(c, '#9a4a2a', 6); sline(c, 120, 186, 136, 206);
      /* the joey peeping out of the pouch */
      c.fillStyle = '#c86a40'; ell(c, 122, 226, 9, 8, 0.3); c.beginPath(); c.moveTo(117, 220); c.lineTo(114, 208); c.lineTo(121, 218); c.closePath(); c.fill();
      eye(c, 125, 224, 1.6);
      nib(c, '#d8b090', 3); c.beginPath(); c.arc(116, 232, 14, 0.1, 1.6); c.stroke();
    } else if (id === 'koala') {
      sky(c, '#d4e8e0', '#eef4ec', 302);
      nib(c, '#8a7a6a', 14); sline(c, 18, 290, 202, 120);
      nib(c, '#8aa89a', 3); [[40, 120, 70, 150], [170, 80, 150, 112], [176, 90, 196, 118], [30, 160, 58, 170]].forEach(function (q) { c.fillStyle = '#9ab8a8'; ell(c, (q[0] + q[2]) / 2, (q[1] + q[3]) / 2, 18, 4, Math.atan2(q[3] - q[1], q[2] - q[0])); });
      c.fillStyle = '#8a8a8e'; ell(c, 108, 214, 36, 40, -0.3);
      c.fillStyle = '#d8d6d2'; ell(c, 116, 222, 18, 26, -0.3);
      c.fillStyle = '#8a8a8e'; circ(c, 116, 158, 26);
      c.fillStyle = '#9a9a9e'; circ(c, 92, 140, 15); circ(c, 140, 138, 15);
      c.fillStyle = '#e8e6e2'; circ(c, 92, 140, 9); circ(c, 140, 138, 9);
      c.fillStyle = '#2a2628'; ell(c, 118, 166, 8, 11);
      eye(c, 106, 154, 2.4); eye(c, 130, 152, 2.4);
      c.fillStyle = '#6a6a6e'; ell(c, 140, 196, 9, 6, -0.6); ell(c, 82, 244, 9, 6, -0.6);
    } else if (id === 'opossum') {
      sky(c, '#c8dce8', '#e8eee8', 302); trunk(c, 150);
      nib(c, '#e8b8b0', 5); c.beginPath(); c.moveTo(118, 250); c.quadraticCurveTo(90, 290, 60, 270); c.stroke();
      c.fillStyle = '#9a9aa0'; ell(c, 120, 200, 24, 54, -0.1);
      c.fillStyle = '#5a5a60'; ell(c, 108, 180, 10, 8); ell(c, 120, 250, 10, 8);
      c.fillStyle = '#5a5a60'; c.fillRect(132, 166, 16, 7); c.fillRect(132, 230, 16, 7);
      c.fillStyle = '#f2f0ea'; ell(c, 126, 136, 14, 20, 0.1);
      c.beginPath(); c.moveTo(118, 140); c.lineTo(128, 106); c.lineTo(136, 140); c.closePath(); c.fill();
      c.fillStyle = '#2a2a2e'; circ(c, 114, 124, 7); circ(c, 138, 124, 7);
      c.fillStyle = '#e89a9a'; circ(c, 129, 104, 3);
      eye(c, 122, 122, 1.8); eye(c, 134, 122, 1.8);
    } else if (id === 'wombat') {
      sky(c, '#cfe4ec', '#eef2e8', 200);
      c.fillStyle = '#8a6a48'; c.beginPath(); c.moveTo(18, 200); c.quadraticCurveTo(110, 170, 202, 196); c.lineTo(202, 302); c.lineTo(18, 302); c.closePath(); c.fill();
      c.fillStyle = '#2a1a10'; ell(c, 156, 238, 34, 26);
      c.fillStyle = '#6a5a4a'; ell(c, 98, 246, 50, 30);
      c.fillStyle = '#5a4a3c'; ell(c, 138, 240, 20, 18);
      c.fillStyle = '#4a3c30'; circ(c, 132, 222, 6); ell(c, 154, 246, 7, 6);
      c.fillStyle = '#5a4a3c'; ell(c, 70, 272, 10, 8); ell(c, 122, 274, 10, 8);
      eye(c, 140, 234, 2);
      c.fillStyle = '#7a5a3a'; [[52, 214, 5], [40, 228, 4], [60, 200, 3], [30, 210, 3]].forEach(function (p) { circ(c, p[0], p[1], p[2]); });
    } else if (id === 'bat') {
      rect(c, '#2a2420', 18, 54, 184, 248);
      c.fillStyle = '#4a3c34'; c.beginPath(); c.moveTo(18, 54); c.lineTo(202, 54); c.lineTo(202, 84); c.quadraticCurveTo(110, 100, 18, 80); c.closePath(); c.fill();
      c.fillStyle = '#3a3230'; [[40, 300, 26], [180, 302, 36]].forEach(function (p) { c.beginPath(); c.moveTo(p[0] - 10, 302); c.lineTo(p[0], 302 - p[2] * 2); c.lineTo(p[0] + 10, 302); c.closePath(); c.fill(); });
      nib(c, '#1a1410', 2); sline(c, 104, 92, 104, 104); sline(c, 116, 92, 116, 104);
      c.fillStyle = '#5a4436'; ell(c, 110, 150, 26, 46);
      nib(c, '#3a2c24', 2); for (var w = 0; w < 4; w++) { c.beginPath(); c.moveTo(86 + w * 2, 112 + w * 18); c.quadraticCurveTo(110, 120 + w * 18, 134 - w * 2, 112 + w * 18); c.stroke(); }
      c.fillStyle = '#6a5040'; circ(c, 110, 206, 15);
      c.beginPath(); c.moveTo(100, 214); c.lineTo(94, 236); c.lineTo(106, 218); c.closePath(); c.fill();
      c.beginPath(); c.moveTo(120, 214); c.lineTo(126, 236); c.lineTo(114, 218); c.closePath(); c.fill();
      eye(c, 104, 202, 2); eye(c, 116, 202, 2);
    } else if (id === 'whale') {
      var g = c.createLinearGradient(0, 54, 0, 302); g.addColorStop(0, '#5aa0c8'); g.addColorStop(1, '#1a4a72'); c.fillStyle = g; c.fillRect(18, 54, 184, 248);
      nib(c, 'rgba(255,255,255,0.25)', 3); sline(c, 18, 70, 202, 64);
      [[100, 160, 1], [130, 240, 0.45]].forEach(function (W) {
        var x = W[0], y = W[1], s = W[2];
        c.save(); c.translate(x, y); c.scale(s, s);
        c.fillStyle = '#5a7a94'; c.beginPath(); c.moveTo(96, -6); c.quadraticCurveTo(90, -26, 20, -24); c.quadraticCurveTo(-60, -20, -94, 0); c.quadraticCurveTo(-60, 18, 20, 22); c.quadraticCurveTo(84, 22, 96, -6); c.closePath(); c.fill();
        c.beginPath(); c.moveTo(-90, 0); c.lineTo(-118, -18); c.lineTo(-112, 0); c.lineTo(-118, 18); c.closePath(); c.fill();
        c.fillStyle = '#7a98b0'; ell(c, -10, -8, 6, 3); ell(c, 20, -14, 5, 2.5); ell(c, -40, -6, 5, 2.5);
        c.fillStyle = '#4a6a84'; ell(c, 30, 20, 16, 5, 0.4);
        nib(c, '#4a6a84', 2); sline(c, 60, 8, 92, 2);
        eye(c, 68, -4, 2.5);
        c.restore();
      });
    } else if (id === 'elephant') {
      sky(c, '#cfe4ec', '#eef0e0', 250); rect(c, '#a89a68', 18, 250, 184, 52);
      [[96, 196, 1], [158, 246, 0.5]].forEach(function (E) {
        c.save(); c.translate(E[0], E[1]); c.scale(E[2], E[2]);
        c.fillStyle = '#7a7a80';
        c.fillRect(-48, 20, 16, 50); c.fillRect(-20, 20, 16, 50); c.fillRect(12, 20, 16, 50); c.fillRect(34, 22, 14, 46);
        ell(c, -4, 0, 60, 40);
        c.fillStyle = '#86868c'; circ(c, 54, -14, 26); circ(c, 48, -34, 16);
        c.fillStyle = '#6a6a70'; ell(c, 42, -4, 14, 20, 0.2);
        nib(c, '#7a7a80', 13); c.beginPath(); c.moveTo(70, -4); c.quadraticCurveTo(84, 30, 76, 64); c.stroke();
        eye(c, 64, -18, 2.4);
        c.restore();
      });
    } else {
      sky(c, '#cfe6f0', '#eef4ec', 302);
      nib(c, '#6a5038', 12); sline(c, 18, 230, 202, 200); nib(c, '#6a5038', 6); sline(c, 150, 206, 190, 150);
      c.fillStyle = '#6aa04a'; ell(c, 192, 146, 12, 7, -0.8); ell(c, 40, 120, 30, 20); ell(c, 180, 90, 26, 18);
      c.fillStyle = '#8a8a8e'; c.beginPath(); c.moveTo(72, 206); c.quadraticCurveTo(30, 200, 34, 150); c.quadraticCurveTo(40, 110, 70, 130); c.quadraticCurveTo(56, 160, 84, 196); c.closePath(); c.fill();
      c.fillStyle = '#9a9a9e'; ell(c, 104, 202, 30, 15, -0.1);
      c.fillStyle = '#e8e4dc'; ell(c, 108, 210, 16, 6, -0.1);
      c.fillStyle = '#9a9a9e'; circ(c, 136, 192, 12); c.beginPath(); c.moveTo(130, 184); c.lineTo(132, 172); c.lineTo(138, 182); c.closePath(); c.fill();
      c.fillStyle = '#7a7a7e'; ell(c, 90, 214, 6, 4); ell(c, 124, 214, 6, 4);
      eye(c, 140, 189, 2); c.fillStyle = '#4a3a3a'; circ(c, 148, 195, 1.8);
    }
  }

  /* ---------- the board on the right ---------- */
  var BX0 = 214, BX1 = 402, BY0 = 56, BY1 = 300, MX = 308, MY = 210, BG = '#2a2430';
  var IX = { egg: 252, pouch: 308, womb: 364 }, IY = 86;
  /* the three little signs: an egg, a pouch, a baby inside */
  function sign(c, id, x, y, s) {
    c.save(); c.translate(x, y); c.scale(s, s);
    if (id === 'egg') { c.fillStyle = '#f0e2c0'; ell(c, 0, 0, 10, 13); nib(c, '#c8b48a', 1.5); c.beginPath(); c.moveTo(-9, -1); c.lineTo(-4, -5); c.lineTo(0, 0); c.lineTo(4, -5); c.lineTo(9, -1); c.stroke(); }
    else if (id === 'pouch') { c.fillStyle = '#9a6a48'; ell(c, 0, 0, 14, 12); c.fillStyle = '#4a3020'; ell(c, 0, -3, 9, 3.5); c.fillStyle = PINK; ell(c, 0, -5, 4, 2.6); }
    else { c.fillStyle = '#d87a84'; circ(c, 0, 0, 14); c.fillStyle = '#f4c4c0'; circ(c, 0, 0, 11); c.fillStyle = PINK; circ(c, -3, -3, 4); ell(c, 2, 2, 5, 3.5, 0.7); }
    c.restore();
  }
  function egg(c, e, t) {
    /* the egg rocks, cracks and opens, and the tiny baby is there */
    var rk = e < 0.45 ? Math.sin(t * 14) * 0.14 * clamp(e * 4, 0, 1) : 0, op = ease(clamp((e - 0.5) / 0.3, 0, 1));
    c.save(); c.translate(MX, MY + 30);
    c.fillStyle = 'rgba(0,0,0,0.25)'; ell(c, 0, 4, 44, 9);
    c.rotate(rk);
    c.fillStyle = '#f0e2c0'; c.beginPath(); c.moveTo(-38, -40); c.lineTo(-24, -48); c.lineTo(-12, -40); c.lineTo(0, -50); c.lineTo(12, -40); c.lineTo(24, -48); c.lineTo(38, -40); c.quadraticCurveTo(40, 0, 0, 2); c.quadraticCurveTo(-40, 0, -38, -40); c.closePath(); c.fill();
    c.save(); c.translate(-30 * op, -48 - 30 * op); c.rotate(-0.9 * op);
    c.beginPath(); c.moveTo(-38, 8); c.lineTo(-24, 0); c.lineTo(-12, 8); c.lineTo(0, -2); c.lineTo(12, 8); c.lineTo(24, 0); c.lineTo(38, 8); c.quadraticCurveTo(36, -46, 0, -48); c.quadraticCurveTo(-36, -46, -38, 8); c.closePath(); c.fill();
    c.restore();
    /* the hatchling, blind and pink, sitting up in the bottom of its shell */
    if (op > 0) { c.fillStyle = PINK; ell(c, 4, -40 - 4 * op, 24 * op, 15 * op, -0.2); circ(c, -18 * op, -52 * op, 12 * op); c.fillStyle = '#d88a84'; ell(c, -4 * op, -32 * op, 5 * op, 3 * op); nib(c, '#a86a64', 1.5); sline(c, -23 * op, -55 * op, -16 * op, -55 * op); }
    if (e > 0.3 && op < 1) { nib(c, '#a8946a', 2); c.beginPath(); c.moveTo(-38, -40); c.lineTo(-24, -48); c.lineTo(-12, -40); c.lineTo(0, -50); c.lineTo(12, -40); c.lineTo(24, -48); c.lineTo(38, -40); c.stroke(); }
    c.restore();
  }
  function pouch(c, e, t) {
    /* a newborn no bigger than a jellybean climbs up through the fur and into the pouch */
    var py = MY - 4;
    c.fillStyle = '#9a6a48'; c.beginPath(); c.moveTo(BX1, 118); c.quadraticCurveTo(250, 160, 236, BY1); c.lineTo(BX1, BY1); c.closePath(); c.fill();
    nib(c, '#8a5a3a', 2); c.beginPath(); for (var i = 0; i < 14; i++) { var fx = 270 + (i * 29) % 120, fy = 150 + (i * 47) % 140; c.moveTo(fx, fy); c.lineTo(fx + 4, fy + 7); } c.stroke();
    c.fillStyle = '#4a3020'; ell(c, MX + 30, py, 40, 12);
    c.fillStyle = '#9a6a48'; ell(c, MX + 30, py + 9, 44, 12);
    var k = ease(clamp(e / 0.8, 0, 1)), x = 256 + (MX + 22 - 256) * k, y = 286 + (py - 4 - 286) * k - Math.sin(k * Math.PI) * 30;
    if (k < 0.97) {
      c.fillStyle = PINK; ell(c, x, y, 7, 4, -0.9 + Math.sin(t * 10) * 0.2);
      nib(c, '#d88a84', 2); sline(c, x + 3, y - 4, x + 7, y - 8 + Math.sin(t * 12) * 2);
      if (e > 0.1) { c.fillStyle = 'rgba(255,216,74,0.6)'; c.beginPath(); for (var j = 1; j < 4; j++) { var kk = Math.max(0, k - j * 0.08), xx = 256 + (MX + 22 - 256) * kk, yy = 286 + (py - 4 - 286) * kk - Math.sin(kk * Math.PI) * 30; c.moveTo(xx + 2, yy); c.arc(xx, yy, 2, 0, TAU); } c.fill(); }
    } else {
      /* later, a joey's head looks out */
      var u = ease(clamp((e - 0.85) / 0.15, 0, 1));
      c.save(); c.beginPath(); c.rect(BX0, BY0, BX1 - BX0, py - BY0); c.clip();
      c.fillStyle = '#c86a40'; ell(c, MX + 30, py + 16 - 22 * u, 12, 11); c.beginPath(); c.moveTo(MX + 22, py + 8 - 22 * u); c.lineTo(MX + 18, py - 6 - 22 * u); c.lineTo(MX + 28, py + 4 - 22 * u); c.closePath(); c.fill();
      eye(c, MX + 34, py + 14 - 22 * u, 2);
      c.restore();
    }
  }
  function womb(c, e, t) {
    /* a baby growing inside, joined by its cord to the placenta, which passes it oxygen and nutrients */
    var a = clamp(e * 3, 0, 1), gs = 0.75 + 0.25 * ease(e), px = MX + 40, py = MY - 46;
    c.fillStyle = 'rgba(216,122,132,' + a + ')'; circ(c, MX, MY, 78);
    c.fillStyle = 'rgba(244,196,192,' + a + ')'; circ(c, MX, MY, 70);
    c.globalAlpha = a;
    c.fillStyle = '#a83a48'; ell(c, px, py, 26, 13, 0.6);
    c.save(); c.translate(MX - 8, MY + 10); c.scale(gs, gs);
    c.fillStyle = PINK; circ(c, -14, -22, 17); ell(c, 6, 6, 24, 18, 0.7); ell(c, 18, 24, 10, 6, -0.4); ell(c, -6, 20, 8, 5, 0.6);
    eye(c, -18, -24, 1.6);
    c.restore();
    var bx = MX - 4, by = MY + 12, mx2 = MX + 40, my2 = MY + 6;
    nib(c, '#c86a7a', 5); c.beginPath(); c.moveTo(px, py + 8); c.quadraticCurveTo(mx2, my2, bx, by); c.stroke();
    if (e > 0.3) {
      c.fillStyle = GOLD; c.beginPath();
      for (var i = 0; i < 4; i++) { var u = (t * 0.6 + i / 4) % 1, v = 1 - u, x = v * v * px + 2 * v * u * mx2 + u * u * bx, y = v * v * (py + 8) + 2 * v * u * my2 + u * u * by; c.moveTo(x + 3, y); c.arc(x, y, 3, 0, TAU); }
      c.fill();
    }
    c.globalAlpha = 1;
  }
  function board(c, C, e, t) {
    /* the board and its three signs, painted once */
    GG.dr.still(c, 'screen-mammalbabies', 'board', 'signs', MB._dpr || 1, BX0, BY0, BX1 - BX0, BY1 - BY0, function (e2) {
      rect(e2, BG, BX0, BY0, BX1 - BX0, BY1 - BY0);
      e2.fillStyle = 'rgba(255,255,255,0.07)'; e2.fillRect(BX0 + 10, IY - 24, BX1 - BX0 - 20, 48);
      e2.globalAlpha = 0.55; KINDS.forEach(function (K) { sign(e2, K.id, IX[K.id], IY, 1.2); });
    });
    if (e <= 0) return;
    var k = C.k;
    c.save();
    c.beginPath(); c.rect(BX0, BY0 + 60, BX1 - BX0, BY1 - BY0 - 60); c.clip();
    if (k === 'egg') egg(c, e, t); else if (k === 'pouch') pouch(c, e, t); else womb(c, e, t);
    c.restore();
    /* its sign lights up */
    c.globalAlpha = clamp(e * 3, 0, 1);
    nib(c, GOLD, 3); c.beginPath(); c.arc(IX[k], IY, 21, 0, TAU); c.stroke();
    sign(c, k, IX[k], IY, 1.2);
    c.globalAlpha = 1;
  }

  /* draws a card's picture; t is the time into the run (0 before) */
  var SAY = { egg: 'hatches from an egg', pouch: 'grows in a pouch', womb: 'grows inside its mother' };
  function scene(c, C, t, play) {
    GG.dr.frame(c, BG, '#ece2ee', true);
    GG.dr.backdrop(c, '#f4eef4', '#e6dce8');
    GG.dr.still(c, 'screen-mammalbabies', 'thing', C.id, MB._dpr || 1, 18, 54, 184, 248, function (e2) { paintThing(e2, C.id); });
    board(c, C, play ? clamp((t - 0.4) / 2.2, 0, 1) : 0, t);
    if (play) GG.dr.lateLabel(c, label, t, SAY[C.k], 110, 318);
    c.restore();
  }

  /* the key at the side: an egg, a pouch, a baby inside */
  function icon(c, id, x, y) {
    rect(c, BG, x - 16, y - 16, 32, 32);
    sign(c, id, x, y, 0.95);
  }
  var effect = GG.dr.keyFx('How it starts', KINDS, icon);

  /* ------------------------------------------------------------------ */
  var MB = GG.MammalBabies = GG.dr.kit('mammalbabies', CARDS, KINDS, QS, RUN, HOLD, PER_DAY), order = MB.order, cardOf = MB.cardOf, kindOf = MB.kindOf;
  GG.pickTable(MB, {
    key: 'mammalbabies', pre: 'mb', per: PER_DAY, order: order, qs: QS, facts: GG.MAMMALBABIES_FACTS, next: 'nextCard',
    intro: 'Every mammal makes milk for its babies, but a baby can start in three ways. Monotremes hatch from eggs, marsupials are born tiny and most grow on in a pouch, and placental mammals grow inside their mother.',
    q: 'Is it a monotreme, a marsupial or a placental mammal?',
    run: 'Watch how its baby starts\u2026', more: 'And a question about mammals:',
    at: 'the mammal board'
  });
  GG.tableBase(MB, { label: ['MAMMALS', 'mammal board'], prompt: ['Tap to find out about mammal babies', 'Tap to look at today\u2019s mammal cards'], spot: [153, 1180, 300, 7, true, 2], key: 'mammalbabies', pre: 'mb', hint: 'Near here there is a mammal board. Is each mammal a monotreme, a marsupial or a placental mammal?', wait: WAIT, qs: QS, cw: CW, ch: CH,
    /* an egg and a pouch on a board on a stand. Painted once */
    sprite: [50, 54, function (c) {
      GG.dr.stand(c);
      c.fillStyle = BG; c.fillRect(-18, -46, 36, 30);
      c.fillStyle = '#f0e2c0'; c.beginPath(); c.ellipse(-7, -31, 6, 8, 0, 0, TAU); c.fill();
      c.fillStyle = '#9a6a48'; c.beginPath(); c.ellipse(8, -29, 7, 6, 0, 0, TAU); c.fill();
      c.fillStyle = '#4a3020'; c.beginPath(); c.ellipse(8, -31, 4.5, 2, 0, 0, TAU); c.fill();
    }], draw: ['mb-stage', scene, effect, cardOf, order, kindOf, RUN, HOLD, 508, true] });
})(window.GG = window.GG || {});
