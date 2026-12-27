/* Guin's Garden - v1.302: Ape, monkey, lemur or tarsier?

   A primate board: on the left of the card, a picture of one of the
   primates, like a gibbon swinging arm over arm, a spider monkey hanging
   by its tail, ring-tailed lemurs sunbathing or a tarsier with its
   enormous eyes; on the right, a dark board with the four groups side by
   side on a branch. Each day three cards come up, one at a time, out of
   twelve, and she says which group the card is about: an ape, a monkey,
   a lemur or a tarsier. Then that one lights up on the board in gold,
   with the thing that marks it out: an ape's long arms and no tail, a
   monkey's tail, a lemur's striped tail held up, or a tarsier's eyes.
   No other table is about the primates.
   Every fact was checked (December 2026):
   - Perth Zoo, "Is it a monkey or an ape?": monkeys have tails, apes do
     not; apes are usually bigger, with broad chests and naked faces, and
     have a larger brain-to-body ratio than monkeys; apes can walk upright
     on two feet; monkey tails help them balance and swing through the
     trees; gibbons and orangutans are apes; lemurs are prosimians, with
     tails and hairy faces.
   - Smithsonian's National Zoo, "How long are a gibbon's arms? And more
     gibbon facts": gibbons are small apes with no visible tail; their
     arms are 1.5 times longer than their legs; they swing arm over arm,
     which is called brachiation; their loud calls can echo for miles;
     they live in the rainforests of southern Asia.
   - National Geographic Kids, "Spider monkey": a prehensile tail, which
     can grasp and can be used like a fifth limb; spider monkeys hang
     upside down from their tails; there are 300 different types of
     monkeys in the world.
   - Duke Lemur Center, "Overview: Madagascar conservation programs": the
     more than 100 species of lemurs found in Madagascar exist naturally
     nowhere else on Earth; and "Ring-tailed lemur": ring-tails bask in
     the sun in groups, warmed through their less dense belly fur; they
     keep their tails raised like flags as they travel, to keep the group
     together; females are dominant over all males.
   - Animal Diversity Web (Dewey and Myers), "Tarsiidae": tarsiers are
     found only on islands in south-east Asia; one eye weighs nearly as
     much as the brain; they can turn their heads over 180 degrees and
     leap up to 45 times their body length; they are nocturnal or
     crepuscular; body lengths are up to 10 cm.
   Sparkles: 1 for each day's three, 1 more when all three were right, and
   1 for each of eight questions answered (one a day, after the three).
   Saved: Save.data.primates = { days, right (days with all three right),
   best, day, got (that day's answers: card id -> kind id), gotDay, q,
   qDay, qId, hinted }. */
(function (GG) {
  'use strict';
  var label = GG.dr.pillFn('rgba(24,30,20,0.84)');
  var rect = GG.dr.rect, nib = GG.dr.nib, sline = GG.dr.sline;
  var clamp = GG.dr.clamp, ease = GG.dr.ease, circ = GG.dr.circ, ell = GG.dr.ell;
  var WAIT = 6915;
  var CW = 600, CH = 400;
  var PER_DAY = 3;
  var KINDS = [
    { id: 'ape', name: 'Ape', short: 'Ape', secret: 'No tail at all' },
    { id: 'monkey', name: 'Monkey', short: 'Monkey', secret: 'Has a tail' },
    { id: 'lemur', name: 'Lemur', short: 'Lemur', secret: 'Only in Madagascar' },
    { id: 'tarsier', name: 'Tarsier', short: 'Tarsier', secret: 'Huge eyes, at night' }
  ];
  var CARDS = [
    { id: 'swing', k: 'ape', name: 'Arm over arm', ask: 'It swings through the rainforest arm over arm, its arms one and a half times as long as its legs.',
      says: 'Ape! Gibbons are small apes that swing arm over arm, which is called brachiation.' },
    { id: 'upright', k: 'ape', name: 'Upright on two feet', ask: 'It has a broad chest and no tail, and it can walk upright on two feet.',
      says: 'Ape! Apes have no tail, and they can walk upright on two feet.' },
    { id: 'calls', k: 'ape', name: 'Calls that echo', ask: 'Its loud calls can echo for miles across the rainforests of southern Asia.',
      says: 'Ape! Gibbons are small apes, and their loud calls can echo for miles.' },
    { id: 'grip', k: 'monkey', name: 'A tail that grips', ask: 'It can hang upside down by its tail, which grasps like a fifth limb.',
      says: 'Monkey! A spider monkey\u2019s tail can grasp, so it is used like a fifth limb.' },
    { id: 'branches', k: 'monkey', name: 'Along the branches', ask: 'It runs along the branches on all fours, with a long tail to help it balance.',
      says: 'Monkey! Monkeys have tails, which help them balance and swing through the trees.' },
    { id: 'kinds', k: 'monkey', name: 'Three hundred kinds', ask: 'There are 300 different kinds of this animal in the world, all with tails.',
      says: 'Monkey! There are 300 different kinds of monkey in the world.' },
    { id: 'island', k: 'lemur', name: 'One island only', ask: 'More than 100 kinds of it live wild on one island, and nowhere else on Earth.',
      says: 'Lemur! Lemurs live wild only on Madagascar, and nowhere else on Earth.' },
    { id: 'flag', k: 'lemur', name: 'Tail up like a flag', ask: 'As its group travels, each one holds its striped tail up in the air like a flag.',
      says: 'Lemur! Ring-tailed lemurs hold their tails up like flags, to keep the group together.' },
    { id: 'sun', k: 'lemur', name: 'Sunbathing together', ask: 'In the morning a group sits together in the sun, warming their thinly furred bellies.',
      says: 'Lemur! Ring-tailed lemurs sunbathe in groups, warming their bellies.' },
    { id: 'eyes', k: 'tarsier', name: 'Enormous eyes', ask: 'Each of its eyes weighs nearly as much as its brain.',
      says: 'Tarsier! A tarsier\u2019s eyes are enormous: each one weighs nearly as much as its brain.' },
    { id: 'behind', k: 'tarsier', name: 'Looking behind', ask: 'It can turn its head round more than halfway, to look right behind it.',
      says: 'Tarsier! A tarsier can turn its head round more than 180 degrees.' },
    { id: 'leap', k: 'tarsier', name: 'A giant leap', ask: 'Only about 10 cm long, it can leap as far as 45 times the length of its body.',
      says: 'Tarsier! Tarsiers can leap up to 45 times their own body length.' }
  ];
  var RUN = 3.6, HOLD = 2.4;
  var QS = [
    { id: 'where', q: 'Where do lemurs live in the wild?',
      opts: ['Only on Madagascar', 'All over Africa', 'In South America'], right: 0,
      why: 'More than 100 kinds of lemur live wild on Madagascar, and nowhere else on Earth.' },
    { id: 'which', q: 'Which of these is an ape?',
      opts: ['A gibbon', 'A spider monkey', 'A lemur'], right: 0,
      why: 'Gibbons are small apes, with no tail. Spider monkeys are monkeys, and lemurs are lemurs.' },
    { id: 'grip', q: 'What can a spider monkey\u2019s tail do?',
      opts: ['Grip like a fifth limb', 'Sting', 'Glow in the dark'], right: 0,
      why: 'A spider monkey\u2019s tail can grasp, so it can hang by it, like a fifth limb.' },
    { id: 'tails', q: 'Do apes have tails?',
      opts: ['No', 'Yes, long ones', 'Yes, short ones'], right: 0,
      why: 'Apes have no tails, and monkeys do.' },
    { id: 'head', q: 'How far round can a tarsier turn its head?',
      opts: ['Over 180 degrees', 'Not at all', 'A tiny bit'], right: 0,
      why: 'A tarsier can turn its head round more than 180 degrees, to look behind it.' },
    { id: 'swing', q: 'How do gibbons move through the trees?',
      opts: ['Arm over arm', 'By their tails', 'On all fours'], right: 0,
      why: 'Gibbons swing arm over arm, which is called brachiation. They have no tails.' },
    { id: 'night', q: 'When are tarsiers busy?',
      opts: ['At night', 'Only at noon', 'In winter only'], right: 0,
      why: 'Tarsiers are active at night, or at dawn and dusk.' },
    { id: 'charge', q: 'In a group of ring-tailed lemurs, who is in charge?',
      opts: ['The females', 'The males', 'The youngest'], right: 0,
      why: 'Female ring-tailed lemurs are in charge of all the males.' }
  ];
  GG.PRIMATE_FACTS = [
    'Apes, monkeys, lemurs and tarsiers are all primates.',
    'Monkeys have tails, and apes do not. Apes are usually bigger, with broad chests, and they can walk upright on two feet.',
    'Gibbons are small apes from the rainforests of southern Asia. They swing arm over arm through the trees, which is called brachiation.',
    'A spider monkey\u2019s tail can grasp, so it can be used like a fifth limb. There are 300 different kinds of monkey.',
    'More than 100 kinds of lemur live wild on Madagascar, and nowhere else on Earth.',
    'Ring-tailed lemurs hold their tails up like flags as they travel, and the females are in charge of the group.',
    'Tarsiers live only on islands in south-east Asia. Each of their eyes weighs nearly as much as their brain.',
    'A tarsier can turn its head round more than 180 degrees, and leap up to 45 times its own body length.',
    'Tarsiers are active at night, or at dawn and dusk.'
  ];

  /* ---------- small drawings ---------- */
  var TAU = Math.PI * 2, GOLD = '#ffd84a';
  function limb(c, col, w, x1, y1, x2, y2, x3, y3) { nib(c, col, w); c.beginPath(); c.moveTo(x1, y1); c.quadraticCurveTo(x2, y2, x3, y3); c.stroke(); }
  /* an ape standing: s is its size, about 1 for 80 px tall; no tail */
  function ape(c, x, y, s, fur, face) {
    var u = s * 10;
    limb(c, fur, 2.2 * u * 0.55, x - 2.2 * u, y - 4.2 * u, x - 3.6 * u, y - 2 * u, x - 3.2 * u, y - 0.4 * u);
    limb(c, fur, 2.2 * u * 0.55, x + 2.2 * u, y - 4.2 * u, x + 3.6 * u, y - 2 * u, x + 3.2 * u, y - 0.4 * u);
    limb(c, fur, 1.6 * u * 0.7, x - 1.1 * u, y - 1.6 * u, x - 1.6 * u, y - 0.6 * u, x - 1.4 * u, y + 0.6 * u);
    limb(c, fur, 1.6 * u * 0.7, x + 1.1 * u, y - 1.6 * u, x + 1.6 * u, y - 0.6 * u, x + 1.4 * u, y + 0.6 * u);
    c.fillStyle = fur; ell(c, x, y - 3.2 * u, 2.4 * u, 2.2 * u);
    circ(c, x, y - 6.2 * u, 1.5 * u);
    c.fillStyle = face; ell(c, x, y - 6 * u, 1.0 * u, 1.0 * u);
    c.fillStyle = '#201814'; circ(c, x - 0.4 * u, y - 6.3 * u, 0.2 * u); circ(c, x + 0.4 * u, y - 6.3 * u, 0.2 * u);
  }
  /* a monkey on all fours, facing right, with a long curling tail */
  function monkey(c, x, y, s, fur, face, tailCol) {
    var u = s * 10;
    nib(c, fur, 0.9 * u); sline(c, x - 1.6 * u, y - 1.2 * u, x - 1.9 * u, y + 0.6 * u); sline(c, x - 0.8 * u, y - 1.2 * u, x - 0.6 * u, y + 0.6 * u);
    sline(c, x + 1.4 * u, y - 1.2 * u, x + 1.2 * u, y + 0.6 * u); sline(c, x + 2.0 * u, y - 1.2 * u, x + 2.3 * u, y + 0.6 * u);
    limb(c, tailCol || fur, 0.6 * u, x - 2.2 * u, y - 1.8 * u, x - 5 * u, y - 1.4 * u, x - 4.4 * u, y - 4.4 * u);
    nib(c, tailCol || fur, 0.6 * u); c.beginPath(); c.arc(x - 3.6 * u, y - 4.4 * u, 0.8 * u, Math.PI, TAU * 0.9); c.stroke();
    c.fillStyle = fur; ell(c, x, y - 1.8 * u, 2.6 * u, 1.2 * u); circ(c, x + 2.8 * u, y - 2.6 * u, 1.1 * u);
    c.fillStyle = face; ell(c, x + 3.1 * u, y - 2.5 * u, 0.7 * u, 0.7 * u);
    c.fillStyle = '#201814'; circ(c, x + 3.3 * u, y - 2.8 * u, 0.18 * u);
  }
  /* a ring-tailed lemur sitting, facing left, its striped tail up */
  function lemur(c, x, y, s, tailUp, gold) {
    var u = s * 10, i, a, n = 9;
    for (i = 0; i < n; i++) {
      a = i / (n - 1);
      var tx = tailUp ? x + 1.6 * u + Math.sin(a * 1.6) * 2.2 * u : x + 1.8 * u + a * 4.6 * u,
          ty = tailUp ? y - 1 * u - a * 6.6 * u : y + 0.2 * u - Math.sin(a * 3) * 0.8 * u;
      c.fillStyle = gold ? (i % 2 ? GOLD : '#1a1208') : (i % 2 ? '#f4f0ea' : '#2a2420'); circ(c, tx, ty, 0.62 * u);
    }
    c.fillStyle = '#b8b0a8'; ell(c, x, y - 1.6 * u, 1.9 * u, 2.2 * u);
    c.fillStyle = '#e8e2da'; ell(c, x - 0.4 * u, y - 1.3 * u, 1.0 * u, 1.6 * u);
    c.fillStyle = '#b8b0a8'; circ(c, x - 0.4 * u, y - 4.4 * u, 1.2 * u);
    c.fillStyle = '#f0ebe4'; c.beginPath(); c.moveTo(x - 1.2 * u, y - 4.6 * u); c.lineTo(x - 2.8 * u, y - 4.0 * u); c.lineTo(x - 1.2 * u, y - 3.6 * u); c.closePath(); c.fill();
    c.fillStyle = '#2a2420'; circ(c, x - 2.8 * u, y - 4.0 * u, 0.25 * u); ell(c, x - 0.9 * u, y - 4.7 * u, 0.4 * u, 0.32 * u);
    c.fillStyle = '#ffb020'; circ(c, x - 0.9 * u, y - 4.7 * u, 0.17 * u);
    c.fillStyle = '#b8b0a8'; c.beginPath(); c.moveTo(x - 0.2 * u, y - 5.4 * u); c.lineTo(x + 0.1 * u, y - 6.2 * u); c.lineTo(x + 0.5 * u, y - 5.2 * u); c.fill();
  }
  /* a tarsier clinging to an upright stem, its huge eyes facing out */
  function tarsier(c, x, y, s, eyeGold) {
    var u = s * 10;
    nib(c, '#6a5a40', 1.6 * u * 0.5); sline(c, x + 1.6 * u, y - 8 * u, x + 1.6 * u, y + 2 * u);
    limb(c, '#a88a60', 0.25 * u * 2, x + 0.6 * u, y + 0.4 * u, x - 0.4 * u, y + 3 * u, x - 0.2 * u, y + 5 * u);
    c.fillStyle = '#b09068'; ell(c, x, y - 1.4 * u, 1.5 * u, 2.2 * u);
    nib(c, '#a88a60', 0.5 * u); sline(c, x + 0.6 * u, y - 2 * u, x + 1.6 * u, y - 2.6 * u); sline(c, x + 0.6 * u, y + 0.2 * u, x + 1.6 * u, y + 0.4 * u);
    c.fillStyle = '#b09068'; circ(c, x - 0.1 * u, y - 4.6 * u, 1.9 * u);
    c.fillStyle = '#c0a078'; ell(c, x - 1.6 * u, y - 6.2 * u, 0.6 * u, 0.8 * u); ell(c, x + 1.4 * u, y - 6.2 * u, 0.6 * u, 0.8 * u);
    c.fillStyle = eyeGold ? GOLD : '#d8a830'; circ(c, x - 0.95 * u, y - 4.8 * u, 0.95 * u); circ(c, x + 0.85 * u, y - 4.8 * u, 0.95 * u);
    c.fillStyle = '#100c08'; circ(c, x - 0.95 * u, y - 4.8 * u, 0.55 * u); circ(c, x + 0.85 * u, y - 4.8 * u, 0.55 * u);
    c.fillStyle = 'rgba(255,255,255,0.8)'; circ(c, x - 1.15 * u, y - 5.0 * u, 0.15 * u); circ(c, x + 0.65 * u, y - 5.0 * u, 0.15 * u);
  }
  function leafy(c, x, y, r, col) { c.fillStyle = col; circ(c, x, y, r); circ(c, x - r * 0.8, y + r * 0.3, r * 0.7); circ(c, x + r * 0.8, y + r * 0.3, r * 0.7); }
  var LOOK = {
    swing: '#9cc890', upright: '#a8c4a0', calls: '#8ab888', grip: '#7aac70', branches: '#a0c890', kinds: '#c8dcc0',
    island: '#7ab8e0', flag: '#d8c8a0', sun: '#f0d890', eyes: '#283040', behind: '#303a48', leap: '#2a3442'
  };

  /* ---------- the pictures on the left, painted once ---------- */
  function paintThing(c, id) {
    c.lineCap = 'round'; c.lineJoin = 'round';
    c.save(); c.beginPath(); c.rect(18, 54, 184, 248); c.clip();
    c.fillStyle = LOOK[id]; c.fillRect(18, 54, 184, 248);
    var i, x, y;
    if (id === 'swing') {
      /* a gibbon swinging from one branch to the next, arm over arm */
      nib(c, '#6a4a2a', 7); sline(c, 18, 96, 202, 92);
      leafy(c, 40, 84, 16, '#4a8a3a'); leafy(c, 170, 80, 16, '#4a8a3a');
      var u = 10;
      limb(c, '#4a3a2a', 7, 96, 98, 92, 130, 104, 160);
      limb(c, '#4a3a2a', 7, 140, 96, 150, 130, 124, 162);
      c.fillStyle = '#4a3a2a'; ell(c, 114, 178, 20, 24); circ(c, 114, 148, 13);
      c.fillStyle = '#d8c8b0'; ell(c, 114, 150, 8, 8);
      c.fillStyle = '#201814'; circ(c, 111, 148, 1.8); circ(c, 117, 148, 1.8);
      limb(c, '#4a3a2a', 6, 104, 196, 92, 214, 96, 232); limb(c, '#4a3a2a', 6, 124, 196, 136, 214, 132, 232);
    } else if (id === 'upright') {
      c.fillStyle = '#7a9a5a'; c.fillRect(18, 270, 184, 32);
      leafy(c, 40, 110, 22, '#5a8a4a'); leafy(c, 178, 130, 24, '#5a8a4a');
      ape(c, 110, 268, 2.2, '#3a3030', '#8a7a70');
    } else if (id === 'calls') {
      leafy(c, 60, 120, 30, '#4a8a3a'); leafy(c, 150, 104, 28, '#3a7a32');
      nib(c, '#6a4a2a', 8); sline(c, 18, 220, 202, 214);
      ape(c, 92, 214, 1.3, '#5a4a3a', '#d8c8b0');
      c.fillStyle = '#201814'; ell(c, 92, 138, 3, 4);
      nib(c, 'rgba(255,255,255,0.85)', 3); for (i = 0; i < 3; i++) { c.beginPath(); c.arc(100, 136, 18 + i * 14, -0.7, 0.5); c.stroke(); }
    } else if (id === 'grip') {
      /* a spider monkey hanging upside down by its tail */
      nib(c, '#6a4a2a', 8); sline(c, 18, 84, 202, 80);
      leafy(c, 170, 72, 18, '#4a8a3a');
      limb(c, '#3a2a22', 5, 110, 86, 92, 100, 104, 128);
      nib(c, '#3a2a22', 5); c.beginPath(); c.arc(110, 80, 7, 0, TAU * 0.75); c.stroke();
      c.fillStyle = '#3a2a22'; ell(c, 106, 160, 15, 30);
      limb(c, '#3a2a22', 5, 96, 140, 84, 120, 80, 104); limb(c, '#3a2a22', 5, 116, 140, 128, 122, 132, 106);
      limb(c, '#3a2a22', 5, 98, 180, 84, 210, 82, 236); limb(c, '#3a2a22', 5, 114, 180, 128, 210, 130, 236);
      c.fillStyle = '#3a2a22'; circ(c, 106, 202, 12); c.fillStyle = '#c8a890'; ell(c, 106, 204, 7, 7);
      c.fillStyle = '#201814'; circ(c, 103, 206, 1.6); circ(c, 109, 206, 1.6);
    } else if (id === 'branches') {
      nib(c, '#6a4a2a', 10); sline(c, 18, 206, 202, 196);
      leafy(c, 40, 120, 26, '#4a8a3a'); leafy(c, 180, 110, 24, '#4a8a3a');
      monkey(c, 120, 198, 1.8, '#8a6a4a', '#e0c8b0');
    } else if (id === 'kinds') {
      /* many different monkey faces */
      var F = [['#8a6a4a', '#e0c8b0'], ['#3a3030', '#f0e8e0'], ['#c8a060', '#f0d8b8'], ['#6a6a6a', '#e8a0a0'], ['#a05a2a', '#e8c0a0'], ['#e8e0d0', '#303030']];
      for (i = 0; i < 12; i++) { x = 52 + (i % 3) * 58; y = 92 + Math.floor(i / 3) * 56; var f = F[i % 6];
        c.fillStyle = f[0]; circ(c, x, y, 19); circ(c, x - 18, y, 6); circ(c, x + 18, y, 6);
        c.fillStyle = f[1]; ell(c, x, y + 3, 12, 11); c.fillStyle = '#201814'; circ(c, x - 5, y, 2); circ(c, x + 5, y, 2); }
    } else if (id === 'island') {
      /* an island in a blue sea, with a lemur on it */
      c.fillStyle = '#e8d8a0'; c.beginPath(); c.moveTo(130, 70); c.quadraticCurveTo(156, 110, 150, 160); c.quadraticCurveTo(140, 240, 96, 288); c.quadraticCurveTo(70, 270, 74, 220); c.quadraticCurveTo(84, 150, 110, 110); c.closePath(); c.fill();
      c.fillStyle = '#7ab060'; c.beginPath(); c.moveTo(128, 82); c.quadraticCurveTo(148, 112, 142, 160); c.quadraticCurveTo(132, 232, 98, 276); c.quadraticCurveTo(80, 262, 84, 220); c.quadraticCurveTo(92, 156, 114, 116); c.closePath(); c.fill();
      lemur(c, 114, 214, 1.0, true);
      nib(c, 'rgba(255,255,255,0.6)', 2); for (i = 0; i < 4; i++) { sline(c, 30, 100 + i * 50, 50, 100 + i * 50); sline(c, 168, 120 + i * 46, 190, 120 + i * 46); }
    } else if (id === 'flag') {
      c.fillStyle = '#b0a070'; c.fillRect(18, 262, 184, 40);
      lemur(c, 66, 262, 1.5, true); lemur(c, 140, 262, 1.5, true);
    } else if (id === 'sun') {
      c.fillStyle = '#ffd040'; circ(c, 170, 90, 22); nib(c, '#ffd040', 3); for (i = 0; i < 8; i++) { var a = i * TAU / 8; sline(c, 170 + Math.cos(a) * 28, 90 + Math.sin(a) * 28, 170 + Math.cos(a) * 36, 90 + Math.sin(a) * 36); }
      c.fillStyle = '#c0a060'; c.fillRect(18, 262, 184, 40);
      /* sitting up with arms out, bellies to the sun */
      [[60, 262], [124, 262]].forEach(function (L) {
        lemur(c, L[0], L[1], 1.3, false);
        nib(c, '#8a827a', 6); sline(c, L[0] - 16, L[1] - 34, L[0] - 30, L[1] - 50); sline(c, L[0] + 14, L[1] - 34, L[0] + 28, L[1] - 50);
      });
    } else if (id === 'eyes') {
      c.fillStyle = 'rgba(255,255,240,0.8)'; circ(c, 46, 78, 2); circ(c, 180, 100, 1.6); circ(c, 150, 70, 1.4);
      tarsier(c, 100, 236, 2.6, false);
    } else if (id === 'behind') {
      /* its back to us, its face turned right round */
      nib(c, '#6a5a40', 7); sline(c, 150, 54, 150, 302);
      c.fillStyle = '#b09068'; ell(c, 118, 214, 22, 34);
      tarsier(c, 118, 190, 2.0, false);
      nib(c, 'rgba(255,255,255,0.8)', 3); c.beginPath(); c.arc(118, 120, 46, Math.PI * 0.15, Math.PI * 0.85); c.stroke();
      c.fillStyle = 'rgba(255,255,255,0.8)'; c.beginPath(); c.moveTo(82, 150); c.lineTo(78, 136); c.lineTo(92, 142); c.fill();
    } else if (id === 'leap') {
      nib(c, '#6a5a40', 6); sline(c, 40, 120, 40, 302); sline(c, 186, 120, 186, 302);
      nib(c, 'rgba(255,255,255,0.7)', 3); c.setLineDash([6, 8]); c.beginPath(); c.moveTo(46, 220); c.quadraticCurveTo(110, 120, 176, 200); c.stroke(); c.setLineDash([]);
      c.save(); c.translate(120, 156); c.rotate(0.5); tarsier(c, 0, 0, 1.3, false); c.restore();
    }
    c.restore();
  }

  /* ---------- the board on the right: the four groups on a branch ---------- */
  var BG = '#18201a';
  var IX = { ape: 238, monkey: 284, lemur: 330, tarsier: 376 }, IY = 86;
  function sign(c, k, x, y, gold) {
    c.fillStyle = '#0a0e0a'; circ(c, x, y, 15);
    c.save(); c.beginPath(); c.arc(x, y, 14, 0, TAU); c.clip();
    if (k === 'ape') ape(c, x, y + 12, 0.42, gold ? GOLD : '#6a5a4a', '#d8c8b0');
    else if (k === 'monkey') monkey(c, x + 2, y + 8, 0.42, gold ? GOLD : '#8a6a4a', '#e0c8b0');
    else if (k === 'lemur') lemur(c, x - 3, y + 11, 0.42, true, gold);
    else tarsier(c, x - 1, y + 9, 0.42, gold);
    c.restore();
  }
  var SPOT = { ape: [252, 226], monkey: [298, 228], lemur: [340, 228], tarsier: [380, 226] };
  function board(c, C, e, t) {
    GG.dr.signs(c, SET, 'screen-primates', BG, 0.6, function (e2) {
      KINDS.forEach(function (K) { sign(e2, K.id, IX[K.id], IY); });
      e2.globalAlpha = 1;
      nib(e2, '#5a4430', 8); sline(e2, 220, 230, 396, 226);
      ape(e2, SPOT.ape[0], SPOT.ape[1], 0.8, '#5a4a40', '#a89888');
      monkey(e2, SPOT.monkey[0], SPOT.monkey[1], 0.75, '#7a6048', '#c8b098');
      lemur(e2, SPOT.lemur[0], SPOT.lemur[1], 0.75, true);
      tarsier(e2, SPOT.tarsier[0], SPOT.tarsier[1] - 6, 0.75, false);
      e2.fillStyle = 'rgba(24,32,26,0.45)'; e2.fillRect(218, 136, 180, 136);
    });
    if (e <= 0) return;
    var k = C.k, g = ease(clamp((e - 0.05) / 0.4, 0, 1)), d = clamp((e - 0.5) / 0.3, 0, 1), P = SPOT[k];
    c.globalAlpha = clamp(e * 3, 0, 1); nib(c, GOLD, 3); c.beginPath(); c.arc(IX[k], IY, 17, 0, TAU); c.stroke();
    c.globalAlpha = g;
    /* the card's group, bright, with what marks it out in gold */
    c.fillStyle = 'rgba(255,216,74,0.18)'; circ(c, P[0], P[1] - 34, 40 + 4 * Math.sin(t * 3));
    if (k === 'ape') {
      ape(c, P[0], P[1], 0.8, GOLD, '#f4e8c0');
      nib(c, '#18201a', 2); sline(c, P[0] - 6, P[1] - 18, P[0] + 6, P[1] - 18);
    } else if (k === 'monkey') {
      monkey(c, P[0], P[1], 0.75, '#c8a078', '#f0e0c8', GOLD);
    } else if (k === 'lemur') {
      lemur(c, P[0], P[1], 0.75, true, true);
    } else {
      tarsier(c, P[0], P[1] - 6, 0.75, true);
      nib(c, GOLD, 2); c.beginPath(); c.arc(P[0] - 0.1 * 7.5, P[1] - 6 - 4.8 * 7.5, 15, 0, TAU); c.stroke();
    }
    c.globalAlpha = d;
    c.font = '800 15px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
    c.fillStyle = GOLD; c.fillText(SAY[k], 308, 288);
    c.fillStyle = '#f0f6ee'; c.fillText(kindOf(k).name, 308, 122);
    c.globalAlpha = 1;
  }
  var SAY = { ape: 'no tail, long arms', monkey: 'a tail to balance', lemur: 'from Madagascar', tarsier: 'enormous eyes' };

  /* the key at the side: the four groups */
  function icon(c, id, x, y) {
    rect(c, BG, x - 16, y - 16, 32, 32);
    sign(c, id, x, y);
  }
  var effect = GG.dr.keyFx('Which one?', KINDS, icon, [430, 156, 456, 528, 110, [140, 48, 44, 15, 'name', 1]]);

  /* ------------------------------------------------------------------ */
  var SET = GG.Primates = GG.dr.kit('primates', CARDS, KINDS, QS, RUN, HOLD, PER_DAY), order = SET.order, cardOf = SET.cardOf, kindOf = SET.kindOf;
  GG.pickTable(SET, {
    key: 'primates', pre: 'gb', per: PER_DAY, order: order, qs: QS, facts: GG.PRIMATE_FACTS, next: 'nextCard',
    intro: 'Apes, monkeys, lemurs and tarsiers are all primates. Apes have no tails, monkeys do, lemurs live wild only on Madagascar, and tarsiers have enormous eyes.',
    q: 'Which primate is the card about?',
    run: 'Watch the board\u2026', more: 'And a question about primates:',
    at: 'the primate board'
  });
  GG.tableBase(SET, { label: ['PRIMATES', 'primate board'], prompt: ['Tap to meet some primates', 'Tap to look at today\u2019s primate cards'], spot: [229, 1180, -300, 13, true, 2], key: 'primates', pre: 'gb', hint: 'Near here there is a primate board. Is each card about an ape, a monkey, a lemur or a tarsier?', wait: WAIT, qs: QS, cw: CW, ch: CH,
    /* a little dark board on a stand, with a striped tail on it. Painted once */
    sprite: [50, 54, function (c) {
      GG.dr.stand(c);
      c.fillStyle = '#18201a'; c.fillRect(-18, -46, 36, 30);
      for (var i = 0; i < 6; i++) { c.fillStyle = i % 2 ? '#f4f0ea' : '#2a2420'; circ(c, -6 + Math.sin(i * 0.4) * 6, -22 - i * 4, 2.6); }
      c.fillStyle = '#d8a830'; circ(c, 8, -32, 3.4); circ(c, 14, -32, 3.4); c.fillStyle = '#100c08'; circ(c, 8, -32, 1.8); circ(c, 14, -32, 1.8);
    }], draw: ['gb-stage', GG.dr.scene(SET, 'screen-primates', BG, '#f0f6ee', '#f6faf4', '#f0f6ee', paintThing, board, label, SAY), effect, cardOf, order, kindOf, RUN, HOLD, 508, true] });
})(window.GG = window.GG || {});
