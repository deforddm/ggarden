/* Guin's Garden - v1.374: Hiccup, yawn, shiver or goosebumps?

   A board of things the body does all by itself: on the left of the card,
   a picture about one of four of them: a hiccup (the big breathing muscle
   under the lungs pulls down suddenly, and the throat snaps shut with a
   hic; babies hiccup much more than grown-ups), a yawn (it can be caught
   by seeing, hearing or even reading about one; dogs catch them from
   their owners; one idea is that it cools the brain), a shiver (muscles
   tightening fast, over and over, to make heat; all mammals can shiver,
   and birds too) or goosebumps (tiny muscles in the skin make the hairs
   stand up; a furry animal fluffs up its fur to trap warm air; moving
   music can bring them on); on the right, four little windows, where the
   card's one lights up in gold and comes to life. Each day three cards
   come up, one at a time, out of twelve, and she says which it is. The
   body boards have reflexes, glands, muscles and sleep, but nothing on
   these.
   Checked (December 2026):
   - Scientific American, "What's the Science Behind Why We Hiccup?": the
     diaphragm, below the lungs, moves down to pull air in; in a hiccup it
     moves down more forcefully than normal, air is sucked into the back
     of the throat, and the area near the vocal cords snaps closed with a
     hic.
   - National Geographic, "The ongoing mystery of hiccups" (Alejandra
     Borunda, 2023): hiccups are common among mammals, from dogs to horses
     to rabbits; babies hiccup much more often than adults.
   - Ask A Biologist (Arizona State University), "Why do we yawn?": the
     jaw drops and the eyes may squeeze shut with a deep breath; seeing,
     hearing or even reading about someone yawning can make you yawn,
     more from friends and family than strangers; dogs can catch yawns
     from their owners; one idea is that yawning cools the brain; most
     people yawn up to 28 times a day.
   - The Conversation, "Curious Kids: why do we shiver when we feel cold?"
     (Charlotte Phelps and Christian Moro, Bond University, 2024): rapid
     contractions of the muscles, over and over, release heat; sensors
     throughout the body pick up the cold and the brain tells the muscles
     to shiver; our bodies like to be around 37 degrees C; all mammals can
     shiver, and even birds.
   - Harvard Health, "Wondering about goosebumps?" (Robert Shmerling,
     2020): tiny muscles in the skin make the hair follicles rise and the
     hairs stand up; the medical name comes from the Latin for skin and
     goose; cold, moving music or art, awe, pride and excitement can bring
     them on; hairs standing up trap a layer of air and hold body heat.
   - Smithsonian Human Origins Program, "Why do we get goose bumps?": the
     hair of all mammals stands up when cold, making a fluffy layer of
     warmth; we have so little body hair that we see only the bumps.
   Sparkles: 1 for each day's three, 1 more when all three were right, and
   1 for each of eight questions answered (one a day, after the three).
   Saved: Save.data.bodyactions = { days, right (days with all three
   right), best, day, got (that day's answers: card id -> kind id), gotDay,
   q, qDay, qId, hinted }. */
(function (GG) {
  'use strict';
  var label = GG.dr.pillFn('rgba(38,48,64,0.84)');
  var rect = GG.dr.rect, nib = GG.dr.nib, sline = GG.dr.sline;
  var clamp = GG.dr.clamp, ease = GG.dr.ease, circ = GG.dr.circ;
  var WAIT = 9075;
  var CW = 600, CH = 400;
  var PER_DAY = 3;
  var KINDS = [
    { id: 'hic', name: 'Hiccup', short: 'Hiccup', secret: 'The diaphragm jumps' },
    { id: 'yaw', name: 'Yawn', short: 'Yawn', secret: 'A big, deep breath' },
    { id: 'shi', name: 'Shiver', short: 'Shiver', secret: 'Shaking to warm up' },
    { id: 'goo', name: 'Goosebumps', short: 'Goosebumps', secret: 'Hairs stand up' }
  ];
  var CARDS = [
    { id: 'hicsound', k: 'hic', name: 'The hic sound', ask: 'Air rushes into your throat, and the part near your vocal cords snaps shut with a little sound.',
      says: 'Hiccup! That snap is the hic.' },
    { id: 'diaphragm', k: 'hic', name: 'A muscle pulls down', ask: 'The big muscle just below your lungs suddenly pulls down harder than it does for an ordinary breath.',
      says: 'Hiccup! That muscle is called the diaphragm.' },
    { id: 'babies', k: 'hic', name: 'Babies do it most', ask: 'Babies do this much more often than grown-ups do.',
      says: 'Hiccup! Many mammals hiccup, from dogs to horses to rabbits.' },
    { id: 'catching', k: 'yaw', name: 'Catching one', ask: 'Seeing, hearing or even reading about someone doing this can make you do it too.',
      says: 'Yawn! You catch them most from friends and family.' },
    { id: 'dogs', k: 'yaw', name: 'Dogs catch them too', ask: 'Dogs can catch this from their owners, once they are old enough to read people\u2019s feelings.',
      says: 'Yawn! People and many other animals yawn.' },
    { id: 'cooling', k: 'yaw', name: 'A cooler brain', ask: 'Your jaw drops and your eyes may squeeze shut, and one idea is that it helps to cool your brain.',
      says: 'Yawn! Most people yawn up to 28 times a day.' },
    { id: 'rapid', k: 'shi', name: 'Over and over', ask: 'Your muscles tighten again and again, very fast, without moving you much, and that warms you up.',
      says: 'Shiver! The quick tightening makes heat.' },
    { id: 'sensors', k: 'shi', name: 'Sensors for cold', ask: 'Sensors all over your body notice when you are chilly, and your brain tells your muscles to start.',
      says: 'Shiver! Our bodies like to be about 37\u00b0C.' },
    { id: 'birds', k: 'shi', name: 'Even birds', ask: 'All mammals can do this when they are cold, so your cat might too, and even birds do.',
      says: 'Shiver! It helps them warm up too.' },
    { id: 'goose', k: 'goo', name: 'Goose skin', ask: 'The name doctors give this comes from the Latin words for skin and goose.',
      says: 'Goosebumps! Tiny muscles in your skin make them.' },
    { id: 'fluffy', k: 'goo', name: 'A fluffy coat', ask: 'When a furry animal is cold, its fur fluffs up into a warm layer of trapped air.',
      says: 'Goosebumps! We have so little hair that we just see the bumps.' },
    { id: 'music', k: 'goo', name: 'Moving music', ask: 'Music that moves you, a wonderful picture, or feeling proud or excited can bring these on.',
      says: 'Goosebumps! The cold can bring them on too.' }
  ];
  var RUN = 3.6, HOLD = 2.4;
  var QS = [
    { id: 'muscle', q: 'Which muscle pulls down suddenly in a hiccup?',
      opts: ['The diaphragm', 'The heart', 'The tongue'], right: 0,
      why: 'The diaphragm, the big muscle under your lungs, pulls down.' },
    { id: 'hicwho', q: 'Who hiccups much more often?',
      opts: ['Babies', 'Grown-ups', 'Nobody'], right: 0,
      why: 'Babies hiccup much more often than grown-ups.' },
    { id: 'catchq', q: 'What can make you yawn?',
      opts: ['Seeing someone else yawn', 'Clapping', 'A sneeze'], right: 0,
      why: 'Seeing, hearing or even reading about a yawn can make you yawn.' },
    { id: 'dogq', q: 'Who can catch a yawn from their owner?',
      opts: ['A dog', 'A goldfish', 'A snail'], right: 0,
      why: 'Dogs can catch yawns from their owners.' },
    { id: 'warm', q: 'What does shivering make, to warm you up?',
      opts: ['Heat', 'Ice', 'Sound'], right: 0,
      why: 'Your muscles tightening fast, over and over, make heat.' },
    { id: 'temp', q: 'About how warm do our bodies like to be?',
      opts: ['About 37\u00b0C', 'About 10\u00b0C', 'About 90\u00b0C'], right: 0,
      why: 'Our bodies like to be about 37\u00b0C.' },
    { id: 'fur', q: 'What does fur do when a furry animal is cold?',
      opts: ['It fluffs up', 'It gets shorter', 'It turns blue'], right: 0,
      why: 'It fluffs up, and traps a warm layer of air.' },
    { id: 'goosename', q: 'Which animal is in the name of goosebumps?',
      opts: ['A goose', 'A duck', 'A swan'], right: 0,
      why: 'A goose: their name in medicine means goose skin.' }
  ];
  GG.BODYACTIONS_FACTS = [
    'In a hiccup, the big muscle under your lungs, the diaphragm, suddenly pulls down harder than usual.',
    'Then the part of your throat near your vocal cords snaps shut, and that makes the hic sound.',
    'Babies hiccup much more often than grown-ups, and many mammals hiccup, from dogs to horses to rabbits.',
    'In a yawn, your jaw drops, your eyes may squeeze shut and you take a deep breath.',
    'Seeing, hearing or even reading about someone yawning can make you yawn too.',
    'Dogs can catch yawns from their owners.',
    'Most people yawn up to 28 times a day. One idea is that yawning helps to cool the brain.',
    'Shivering is your muscles tightening fast, over and over, which makes heat and warms you up.',
    'Our bodies like to be about 37\u00b0C, and sensors all over the body tell the brain when we are cold.',
    'All mammals can shiver, and so can birds.',
    'Goosebumps come when tiny muscles in the skin make the hairs stand up.',
    'When a furry animal is cold, its fur fluffs up and traps a warm layer of air.',
    'Moving music, a wonderful picture, or feeling proud or excited can give you goosebumps.'
  ];

  /* ---------- drawing helpers ---------- */
  var TAU = Math.PI * 2, GOLD = '#ffd84a', INK = '#263040';
  var SKINS = ['#f0c8a0', '#c89060', '#8a5a3a'], HAIR = '#3a2a22', LUNG = '#f0a0a8', MUSCLE = '#c8504a';
  function tag(c, txt, x, y) {
    c.font = '800 15px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
    var w = c.measureText(txt).width + 14;
    c.fillStyle = 'rgba(255,255,255,0.92)'; c.fillRect(x - w / 2, y - 12, w, 24);
    c.fillStyle = INK; c.fillText(txt, x, y);
  }
  function word(c, txt, x, y, col, size) {
    c.font = '800 ' + (size || 16) + 'px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
    c.fillStyle = col || INK; c.fillText(txt, x, y);
  }
  function backdrop(c, x, y, w, h, col0, col1) {
    var g = c.createLinearGradient(0, y, 0, y + h);
    g.addColorStop(0, col0); g.addColorStop(1, col1);
    c.fillStyle = g; c.fillRect(x, y, w, h);
  }
  function ell(c, x, y, rx, ry, a) { c.beginPath(); c.ellipse(x, y, Math.max(0.1, rx), Math.max(0.1, ry), a || 0, 0, TAU); c.fill(); }
  function rr(c, x, y, w, h, r) { GG.roundRect(c, x, y, w, h, r); c.fill(); }
  /* a face: mood is 'smile', 'o' (a little open mouth), or 'yawn' with
     open (0 to 1) how wide; shut closes the eyes */
  function face(c, x, y, r, skin, mood, open, shut, baby) {
    c.fillStyle = skin; circ(c, x, y, r);
    if (baby) { nib(c, HAIR, Math.max(1.5, r * 0.08)); c.beginPath(); c.arc(x + r * 0.08, y - r * 0.86, r * 0.16, Math.PI * 0.2, Math.PI * 1.9); c.stroke(); }
    else { c.fillStyle = HAIR; c.beginPath(); c.arc(x, y - r * 0.1, r * 1.02, Math.PI * 1.05, Math.PI * 1.95); c.closePath(); c.fill(); }
    if (shut) { nib(c, INK, Math.max(1, r * 0.08)); sline(c, x - r * 0.5, y + r * 0.05, x - r * 0.2, y + r * 0.05); sline(c, x + r * 0.2, y + r * 0.05, x + r * 0.5, y + r * 0.05); }
    else { c.fillStyle = INK; circ(c, x - r * 0.35, y, r * 0.1); circ(c, x + r * 0.35, y, r * 0.1); }
    c.fillStyle = '#7a2a2a';
    if (mood === 'yawn') ell(c, x, y + r * 0.5, r * 0.22, r * (0.08 + 0.3 * (open == null ? 1 : open)));
    else if (mood === 'o') ell(c, x, y + r * 0.48, r * 0.12, r * 0.12);
    else { nib(c, '#7a2a2a', Math.max(1, r * 0.08)); c.beginPath(); c.arc(x, y + r * 0.3, r * 0.3, 0.2 * Math.PI, 0.8 * Math.PI); c.stroke(); }
  }
  /* a chest with two lungs and the dome of the diaphragm under them,
     pulled down by drop */
  function chest(c, x, y, s, drop) {
    /* the body from the neck down, with its shoulders */
    c.fillStyle = '#f4e4d4';
    c.beginPath(); c.moveTo(x - 10 * s, y - 56 * s); c.lineTo(x + 10 * s, y - 56 * s); c.lineTo(x + 12 * s, y - 46 * s);
    c.quadraticCurveTo(x + 42 * s, y - 44 * s, x + 44 * s, y - 28 * s); c.lineTo(x + 40 * s, y + 50 * s); c.lineTo(x - 40 * s, y + 50 * s); c.lineTo(x - 44 * s, y - 28 * s);
    c.quadraticCurveTo(x - 42 * s, y - 44 * s, x - 12 * s, y - 46 * s); c.closePath(); c.fill();
    /* the lungs, with the windpipe branching into them */
    c.fillStyle = LUNG;
    c.beginPath(); c.moveTo(x - 6 * s, y - 34 * s); c.quadraticCurveTo(x - 32 * s, y - 34 * s, x - 32 * s, y + 4 * s); c.quadraticCurveTo(x - 32 * s, y + 22 * s, x - 6 * s, y + 18 * s); c.closePath(); c.fill();
    c.beginPath(); c.moveTo(x + 6 * s, y - 34 * s); c.quadraticCurveTo(x + 32 * s, y - 34 * s, x + 32 * s, y + 4 * s); c.quadraticCurveTo(x + 32 * s, y + 22 * s, x + 6 * s, y + 18 * s); c.closePath(); c.fill();
    nib(c, '#c8a8a0', 4 * s); c.beginPath(); c.moveTo(x, y - 56 * s); c.lineTo(x, y - 26 * s); c.moveTo(x, y - 26 * s); c.lineTo(x - 12 * s, y - 16 * s); c.moveTo(x, y - 26 * s); c.lineTo(x + 12 * s, y - 16 * s); c.stroke();
    /* ribs, faintly, over the lungs */
    nib(c, 'rgba(200,170,150,0.55)', 2 * s);
    for (var i = 0; i < 3; i++) { var ry = y - 22 * s + i * 13 * s; c.beginPath(); c.moveTo(x - 4 * s, ry); c.quadraticCurveTo(x - 30 * s, ry - 6 * s, x - 38 * s, ry + 8 * s); c.moveTo(x + 4 * s, ry); c.quadraticCurveTo(x + 30 * s, ry - 6 * s, x + 38 * s, ry + 8 * s); c.stroke(); }
    /* the diaphragm, a dome under the lungs, pulled down by drop */
    nib(c, MUSCLE, 5 * s); c.beginPath(); c.moveTo(x - 40 * s, y + 32 * s + drop * s); c.quadraticCurveTo(x, y + 4 * s + drop * s, x + 40 * s, y + 32 * s + drop * s); c.stroke();
  }
  /* a patch of skin with hairs, standing up by up (0 lying flat, 1
     standing), and bumps rising with them */
  function skin(c, x, y, w, h, up, tone) {
    c.fillStyle = tone; c.fillRect(x, y, w, h);
    var i, n = Math.floor(w / 14), u = clamp(up, 0, 1);
    for (i = 0; i < n; i++) {
      var hx = x + 7 + i * 14, hy = y + h * 0.55;
      c.fillStyle = 'rgba(255,255,255,0.35)'; ell(c, hx, hy, 4 + u * 2, 1 + u * 3.4);
      var a = -0.25 - u * (Math.PI / 2 - 0.4), L = h * 0.38;
      nib(c, HAIR, 1.4); sline(c, hx, hy, hx + Math.cos(a) * L, hy + Math.sin(a) * L);
    }
  }
  function note(c, x, y, s, col) { c.fillStyle = col; ell(c, x, y, 7 * s, 5 * s, -0.4); c.fillRect(x + 5 * s, y - 30 * s, 2.6 * s, 30 * s); c.fillRect(x + 5 * s, y - 30 * s, 12 * s, 4 * s); }
  function flake(c, x, y, r) { nib(c, '#ffffff', 1.4); for (var i = 0; i < 3; i++) { var a = i * Math.PI / 3; sline(c, x - Math.cos(a) * r, y - Math.sin(a) * r, x + Math.cos(a) * r, y + Math.sin(a) * r); } }
  function wobble(c, x, y, h) { nib(c, '#8aa0c0', 2); for (var k = 0; k < 2; k++) { c.beginPath(); for (var i = 0; i <= 6; i++) c.lineTo(x + k * 7 + (i % 2 ? 3 : -3), y + i * h / 6); c.stroke(); } }

  /* ---------- the pictures on the left, painted once ---------- */
  function paintThing(c, id) {
    c.lineCap = 'round'; c.lineJoin = 'round';
    c.save(); c.beginPath(); c.rect(18, 54, 184, 248); c.clip();
    var i;
    backdrop(c, 18, 54, 184, 248, '#eaf0f8', '#dfe8f2');
    if (id === 'hicsound') {
      face(c, 92, 170, 50, SKINS[0], 'o', 0, false);
      c.fillStyle = '#ffffff'; rr(c, 130, 78, 64, 40, 14);
      c.beginPath(); c.moveTo(140, 116); c.lineTo(132, 130); c.lineTo(154, 116); c.closePath(); c.fill();
      word(c, 'hic!', 162, 98, INK, 22);
      tag(c, 'a little snap', 110, 282);
    } else if (id === 'diaphragm') {
      chest(c, 110, 172, 1.45, 8);
      tag(c, 'under the lungs', 110, 282);
    } else if (id === 'babies') {
      face(c, 110, 170, 54, SKINS[1], 'o', 0, false, true);
      c.fillStyle = '#ffd8e0'; ell(c, 76, 188, 9, 6); ell(c, 144, 188, 9, 6);
      c.fillStyle = '#ffffff'; rr(c, 140, 70, 56, 36, 12); word(c, 'hic', 168, 88, INK, 20);
      tag(c, 'babies do it most', 110, 282);
    } else if (id === 'catching') {
      face(c, 66, 170, 38, SKINS[0], 'yawn', 1, true);
      face(c, 156, 176, 34, SKINS[2], 'yawn', 0.4, false);
      tag(c, 'catching one', 110, 282);
    } else if (id === 'dogs') {
      face(c, 62, 166, 36, SKINS[1], 'yawn', 1, true);
      /* a dog, yawning too */
      c.fillStyle = '#c8945a'; ell(c, 150, 180, 34, 30);
      c.fillStyle = '#8a5a30'; ell(c, 122, 166, 10, 22, 0.3); ell(c, 178, 166, 10, 22, -0.3);
      c.fillStyle = '#e8c8a0'; ell(c, 150, 196, 18, 14);
      c.fillStyle = '#7a2a2a'; ell(c, 150, 204, 9, 10);
      nib(c, INK, 2.2); sline(c, 136, 172, 144, 172); sline(c, 156, 172, 164, 172);
      c.fillStyle = INK; ell(c, 150, 186, 5, 4);
      tag(c, 'a dog does it too', 110, 282);
    } else if (id === 'cooling') {
      face(c, 96, 172, 52, SKINS[2], 'yawn', 1, true);
      /* a thermometer, cooling */
      c.fillStyle = '#ffffff'; rr(c, 164, 86, 18, 110, 9);
      c.fillStyle = '#4a8ad8'; rr(c, 168, 150, 10, 40, 5); circ(c, 173, 196, 12);
      tag(c, 'a cooler brain', 110, 282);
    } else if (id === 'rapid') {
      c.fillStyle = '#f4f8fc'; c.fillRect(18, 234, 184, 70);
      face(c, 110, 160, 46, SKINS[0], 'o', 0, false);
      c.fillStyle = '#4a8ad8'; rr(c, 72, 202, 76, 40, 14);
      wobble(c, 46, 130, 70); wobble(c, 160, 130, 70);
      for (i = 0; i < 9; i++) flake(c, 30 + (i * 53) % 170, 70 + (i * 37) % 60, 5);
      tag(c, 'over and over', 110, 282);
    } else if (id === 'sensors') {
      face(c, 110, 150, 46, SKINS[1], 'o', 0, false);
      c.fillStyle = '#4a8ad8'; rr(c, 72, 192, 76, 50, 14);
      c.fillStyle = '#9adcff'; for (i = 0; i < 10; i++) circ(c, 60 + (i * 29) % 100, 120 + (i * 41) % 120, 4);
      for (i = 0; i < 6; i++) flake(c, 30 + (i * 61) % 170, 70 + (i * 29) % 40, 5);
      tag(c, 'sensors for cold', 110, 282);
    } else if (id === 'birds') {
      c.fillStyle = '#f4f8fc'; c.fillRect(18, 230, 184, 70);
      /* a little round bird, fluffed up on a twig */
      nib(c, '#6a4a2a', 4); sline(c, 40, 226, 180, 226);
      c.fillStyle = '#8a6a4a'; ell(c, 110, 190, 40, 34);
      c.fillStyle = '#e8a060'; ell(c, 116, 202, 24, 20);
      c.fillStyle = '#8a6a4a'; circ(c, 132, 162, 18);
      c.fillStyle = INK; circ(c, 138, 158, 3);
      c.fillStyle = '#e8b040'; c.beginPath(); c.moveTo(148, 162); c.lineTo(160, 166); c.lineTo(148, 170); c.closePath(); c.fill();
      wobble(c, 54, 160, 50); wobble(c, 160, 186, 40);
      for (i = 0; i < 7; i++) flake(c, 30 + (i * 47) % 170, 70 + (i * 31) % 60, 5);
      tag(c, 'even birds', 110, 282);
    } else if (id === 'goose') {
      /* a goose beside a patch of bumpy skin */
      c.fillStyle = '#f4f4f0'; ell(c, 70, 190, 36, 26);
      c.fillStyle = '#f4f4f0'; rr(c, 82, 110, 14, 80, 7); circ(c, 92, 110, 14);
      c.fillStyle = '#f0a030'; c.beginPath(); c.moveTo(104, 106); c.lineTo(120, 112); c.lineTo(104, 118); c.closePath(); c.fill();
      c.fillStyle = INK; circ(c, 96, 106, 2.6);
      skin(c, 128, 150, 70, 70, 1, SKINS[0]);
      tag(c, 'skin and goose', 110, 282);
    } else if (id === 'fluffy') {
      c.fillStyle = '#f4f8fc'; c.fillRect(18, 236, 184, 70);
      /* a cat with its fur fluffed up all round */
      c.fillStyle = '#9a9aa2';
      for (i = 0; i < 24; i++) { var a = i / 24 * TAU; ell(c, 110 + Math.cos(a) * 46, 186 + Math.sin(a) * 36, 12, 8, a); }
      ell(c, 110, 186, 48, 38);
      circ(c, 110, 132, 30);
      c.beginPath(); c.moveTo(84, 120); c.lineTo(90, 92); c.lineTo(104, 108); c.closePath(); c.fill();
      c.beginPath(); c.moveTo(136, 120); c.lineTo(130, 92); c.lineTo(116, 108); c.closePath(); c.fill();
      c.fillStyle = INK; circ(c, 100, 130, 3); circ(c, 120, 130, 3);
      c.fillStyle = '#f0a0a8'; ell(c, 110, 140, 4, 3);
      for (i = 0; i < 6; i++) flake(c, 30 + (i * 59) % 170, 72 + (i * 23) % 30, 5);
      tag(c, 'a fluffy coat', 110, 282);
    } else if (id === 'music') {
      note(c, 54, 134, 1.3, '#6a4aa8'); note(c, 92, 110, 1.1, '#4a8ad8');
      skin(c, 40, 170, 140, 70, 1, SKINS[1]);
      tag(c, 'moving music', 110, 282);
    }
    c.restore();
  }

  /* ---------- the board on the right: four windows, one for each ---------- */
  var BG = '#263040';
  var IX = { hic: 238, yaw: 284, shi: 330, goo: 376 }, IY = 86;
  var WX = { hic: 222, yaw: 310, shi: 222, goo: 310 }, WY = { hic: 140, yaw: 140, shi: 206, goo: 206 }, WW = 84, WH = 62;
  /* each window's go lasts 3 seconds; how far through it is, from 0 to 1 */
  function phase(t) { return (((t % 3) + 3) % 3) / 3; }
  /* the hiccup: how far the diaphragm has dropped (0 to 1), fast down at
     the hic and slowly back */
  function jump(t) { var p = phase(t); return p < 0.3 ? 0 : p < 0.36 ? (p - 0.3) / 0.06 : clamp(1 - (p - 0.36) / 0.4, 0, 1); }
  /* the yawn: how wide the mouth is open */
  function mouth(t) { var p = phase(t); return p < 0.15 ? 0 : p < 0.55 ? ease((p - 0.15) / 0.4) : p < 0.75 ? 1 : clamp(1 - (p - 0.75) / 0.2, 0, 1); }
  /* the shiver: how far the body is shaken to one side, quick and small */
  function shake(t) { return Math.sin((+t || 0) * TAU * 9) * 1.6; }
  /* the goosebumps: how far the hairs stand up */
  function stand(t) { var p = phase(t); return p < 0.15 ? 0 : p < 0.5 ? ease((p - 0.15) / 0.35) : p < 0.8 ? 1 : clamp(1 - (p - 0.8) / 0.2, 0, 1); }
  function windowArt(c, k, x, y, t, lit) {
    c.save(); c.beginPath(); c.rect(x, y, WW, WH); c.clip();
    backdrop(c, x, y, WW, WH, '#eaf0f8', '#dfe8f2');
    if (k === 'hic') {
      var j = lit ? jump(t) : 0;
      chest(c, x + 30, y + 30, 0.5, j * 10);
      if (lit && j > 0.2) word(c, 'hic', x + 66, y + 18, INK, 15);
    } else if (k === 'yaw') {
      var o = lit ? mouth(t) : 0;
      face(c, x + 42, y + 34, 22, SKINS[0], 'yawn', o, o > 0.5);
    } else if (k === 'shi') {
      var dx = lit ? shake(t) : 0;
      face(c, x + 42 + dx, y + 30, 18, SKINS[2], 'o', 0, false);
      c.fillStyle = '#4a8ad8'; rr(c, x + 26 + dx, y + 46, 32, 20, 8);
      if (lit) { wobble(c, x + 10, y + 16, 34); wobble(c, x + 64, y + 16, 34); }
      flake(c, x + 12, y + 8, 3); flake(c, x + 74, y + 10, 3);
    } else {
      skin(c, x, y + 16, WW, 46, lit ? stand(t) : 0, SKINS[1]);
    }
    c.restore();
  }
  var SAY = { hic: 'a jump, then a snap', yaw: 'a big, wide stretch', shi: 'shaking to make heat', goo: 'hairs standing up' };
  function board(c, C, e, t) {
    GG.dr.signs(c, SET, 'screen-bodyactions', BG, 0.6, function (e2) {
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
    c.fillStyle = '#eaf0f8'; circ(c, x, y, 15);
    c.lineCap = 'round';
    if (k === 'hic') { nib(c, MUSCLE, 3); c.beginPath(); c.moveTo(x - 9, y + 4); c.quadraticCurveTo(x, y - 6, x + 9, y + 4); c.stroke(); c.fillStyle = LUNG; ell(c, x - 4, y - 5, 3, 4); ell(c, x + 4, y - 5, 3, 4); }
    else if (k === 'yaw') { c.fillStyle = '#7a2a2a'; ell(c, x, y + 2, 5, 7); nib(c, INK, 2); sline(c, x - 8, y - 7, x - 3, y - 7); sline(c, x + 3, y - 7, x + 8, y - 7); }
    else if (k === 'shi') { wobble(c, x - 5, y - 8, 16); }
    else { c.fillStyle = '#c89060'; c.fillRect(x - 11, y + 2, 22, 7); nib(c, HAIR, 1.6); sline(c, x - 6, y + 2, x - 6, y - 8); sline(c, x, y + 2, x, y - 9); sline(c, x + 6, y + 2, x + 6, y - 8); }
  }
  function icon(c, id, x, y) {
    rect(c, BG, x - 16, y - 16, 32, 32);
    sign(c, id, x, y);
  }
  var effect = GG.dr.keyFx('What is happening?', KINDS, icon, [430, 156, 456, 528, 110, [140, 48, 44, 15, 'name', 1]]);

  /* ------------------------------------------------------------------ */
  var SET = GG.BodyActions = GG.dr.kit('bodyactions', CARDS, KINDS, QS, RUN, HOLD, PER_DAY), order = SET.order, cardOf = SET.cardOf, kindOf = SET.kindOf;
  SET.phase = phase; SET.jump = jump; SET.mouth = mouth; SET.shake = shake; SET.stand = stand;
  GG.pickTable(SET, {
    key: 'bodyactions', pre: 'uc', per: PER_DAY, order: order, qs: QS, facts: GG.BODYACTIONS_FACTS, next: 'nextCard',
    intro: 'Here are four things your body does all by itself.',
    q: 'Which is it?',
    run: 'Off to find out\u2026', more: 'And a question about what your body does by itself:',
    at: 'the hiccup or yawn board'
  });
  GG.tableBase(SET, { label: ['HICCUP OR YAWN', 'hiccup or yawn board'], prompt: ['Tap to look at what your body does by itself', 'Tap to look at today\u2019s hiccup or yawn cards'], spot: [301, 1180, -300, 14, true, 2], key: 'bodyactions', pre: 'uc', hint: 'Near here there is a hiccup or yawn board. Is each card about a hiccup, a yawn, a shiver or goosebumps?', wait: WAIT, qs: QS, cw: CW, ch: CH,
    /* a little board on a stand, with a gold yawning face on it. Painted once */
    sprite: [50, 54, function (c) {
      GG.dr.stand(c);
      c.fillStyle = '#263040'; c.fillRect(-18, -50, 36, 34);
      c.strokeStyle = '#ffd84a'; c.lineWidth = 2.4; c.beginPath(); c.arc(0, -33, 11, 0, TAU); c.stroke();
      c.fillStyle = '#ffd84a'; c.beginPath(); c.ellipse(0, -29, 3.4, 4.6, 0, 0, TAU); c.fill();
    }], draw: ['uc-stage', GG.dr.scene(SET, 'screen-bodyactions', BG, '#f6f4ea', '#faf8f0', '#f6f4ea', paintThing, board, label, SAY), effect, cardOf, order, kindOf, RUN, HOLD, 508, true] });
})(window.GG = window.GG || {});
