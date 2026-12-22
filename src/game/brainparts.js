/* Guin's Garden - v1.202: Cerebrum, cerebellum or brain stem?

   A brain model on a stand: a pink brain with its three main parts, the
   big cerebrum on top, the little cerebellum at the back and the brain
   stem below. Each day three cards come up, one at a time, out of twelve:
   reading a book, seeing a picture, hearing a song, knowing a friend's
   face, balancing on a beam, playing the piano, hitting a tennis ball,
   catching a ball, breathing, the heartbeat, blinking and passing messages
   down to the spinal cord. She says which part of the brain does it. Then
   that part lights up, and little sparks run between it and the picture.
   Every fact was checked (December 2026):
   - National Institute of Neurological Disorders and Stroke (NIH), "Brain
     Basics: Know Your Brain": the brain is a three-pound organ; the
     cerebrum sits at the topmost part of the brain, holds your memories
     and allows you to plan, imagine and think, to recognise friends, read
     and play games; it is split into two halves, and the right half
     mostly controls the left side of the body and the left half the right
     side; most of the brain's work on information takes place in the
     cerebral cortex; the frontal lobes lie behind the forehead (planning,
     imagining); the parietal lobes support reading and arithmetic and
     take in touch and temperature; the occipital lobes at the back work
     on images from the eyes; the top of each temporal lobe takes in
     information from the ears; the cerebellum coordinates movement and is
     involved in learned movements, and playing the piano or hitting a
     tennis ball uses it; the hindbrain controls breathing and heart rate.
   - Nemours KidsHealth, "Your Brain & Nervous System": the cerebrum is
     the biggest part of the brain, with two halves and many folds and
     grooves that give it more surface; its outer layer is the cortex,
     also called grey matter; the temporal lobe, near the ears, lets us
     understand sounds and language and recognise faces; the occipital
     lobe, at the back, works on what we see; the cerebellum, also called
     the little brain, is responsible for balance, movement and
     coordination; the brain stem, at the base of the brain, connects to
     the spinal cord, takes in, sends out and coordinates the brain's
     messages, and controls automatic things like breathing, heart rate,
     blood pressure and blinking.
   - The organ model's sources (src/game/organs.js).
   Sparkles: 1 for each day's three, 1 more when all three were right, and
   1 for each of eight questions answered (one a day, after the three).
   Saved: Save.data.brainparts = { days, right (days with all three right),
   best, day, got (that day's answers: card id -> kind id), gotDay, q,
   qDay, qId, hinted }. */
(function (GG) {
  'use strict';
  var label = GG.dr.pillFn('rgba(30,20,40,0.72)');
  var rect = GG.dr.rect, cfont = GG.dr.cfont, nib = GG.dr.nib, sline = GG.dr.sline;
  var clamp = GG.dr.clamp, ease = GG.dr.ease, circ = GG.dr.circ, ell = GG.dr.ell, poly = GG.dr.poly;
  var TAU = Math.PI * 2;
  var WAIT = 3915;
  var CW = 600, CH = 400;
  var PER_DAY = 3;
  var KINDS = [
    { id: 'cerebrum', name: 'Cerebrum', short: 'Cerebrum', secret: 'The big top part' },
    { id: 'cerebellum', name: 'Cerebellum', short: 'Cerebellum', secret: 'The little brain' },
    { id: 'stem', name: 'Brain stem', short: 'Brain stem', secret: 'The stalk below' }
  ];
  var CARDS = [
    { id: 'read', k: 'cerebrum', name: 'Reading a book', look: 'read', ask: 'Reading the words in a book and understanding what they say.',
      says: 'Cerebrum! The cerebrum lets you read, think and remember. Its parietal lobes help with reading and sums.' },
    { id: 'see', k: 'cerebrum', name: 'Seeing a picture', look: 'see', ask: 'Knowing what you are looking at when your eyes see a picture.',
      says: 'Cerebrum! The occipital lobes, at the back of the cerebrum, work on what your eyes see.' },
    { id: 'hear', k: 'cerebrum', name: 'Hearing a song', look: 'hear', ask: 'Hearing a song and understanding the words in it.',
      says: 'Cerebrum! The temporal lobes of the cerebrum, near your ears, help you understand sounds and words.' },
    { id: 'face', k: 'cerebrum', name: 'A friend\u2019s face', look: 'face', ask: 'Knowing a friend\u2019s face when you see them in a crowd.',
      says: 'Cerebrum! The cerebrum lets you recognise your friends. Its temporal lobes help you know faces.' },
    { id: 'beam', k: 'cerebellum', name: 'Balancing on a beam', look: 'beam', ask: 'Keeping your balance as you walk along a narrow beam.',
      says: 'Cerebellum! The cerebellum keeps your balance and makes your movements smooth.' },
    { id: 'piano', k: 'cerebellum', name: 'Playing the piano', look: 'piano', ask: 'Playing a tune you have learned on the piano, your fingers moving smoothly.',
      says: 'Cerebellum! The cerebellum works on movements you have learned, like playing the piano.' },
    { id: 'tennis', k: 'cerebellum', name: 'Hitting a ball', look: 'tennis', ask: 'Swinging a tennis racket at just the right moment to hit the ball.',
      says: 'Cerebellum! Hitting a tennis ball puts your cerebellum to work, fitting your movements together.' },
    { id: 'catch', k: 'cerebellum', name: 'Catching a ball', look: 'catch', ask: 'Moving your hands together in time to catch a ball.',
      says: 'Cerebellum! The cerebellum helps your movements work together, which is called coordination.' },
    { id: 'breathe', k: 'stem', name: 'Breathing', look: 'breathe', ask: 'Breathing in and out all night while you are fast asleep.',
      says: 'Brain stem! The brain stem keeps you breathing without you having to think about it.' },
    { id: 'heart', k: 'stem', name: 'Your heartbeat', look: 'heart', ask: 'Keeping your heart beating, all day and all night.',
      says: 'Brain stem! The brain stem looks after things that happen on their own, like your heartbeat.' },
    { id: 'blink', k: 'stem', name: 'Blinking', look: 'blink', ask: 'Blinking your eyes over and over without thinking about it.',
      says: 'Brain stem! Blinking without thinking is one of the automatic jobs of the brain stem.' },
    { id: 'spine', k: 'stem', name: 'Messages down', look: 'spine', ask: 'Passing messages from the brain down into the spinal cord, and back up again.',
      says: 'Brain stem! The brain stem joins the brain to the spinal cord and passes its messages along.' }
  ];
  var RUN = 3.6, HOLD = 2.4;
  var QS = [
    { id: 'big', q: 'Which is the biggest part of the brain?',
      opts: ['The cerebrum', 'The cerebellum', 'The brain stem'], right: 0,
      why: 'The cerebrum is the biggest part of the brain, with two halves and lots of folds.' },
    { id: 'little', q: 'What does the cerebellum help you do?',
      opts: ['Balance and move smoothly', 'Breathe while you sleep', 'See colours'], right: 0,
      why: 'The cerebellum, the little brain, helps you balance and makes your movements smooth.' },
    { id: 'breath', q: 'Which part keeps you breathing without thinking about it?',
      opts: ['The brain stem', 'The cerebellum', 'The cerebrum'], right: 0,
      why: 'The brain stem runs things that happen on their own, like breathing and your heartbeat.' },
    { id: 'sides', q: 'Which half of your brain moves your right hand?',
      opts: ['The left half', 'The right half', 'Both halves the same'], right: 0,
      why: 'The left half of the brain moves the right side of the body, and the right half moves the left side.' },
    { id: 'cortex', q: 'What is the wrinkly outer layer of the cerebrum called?',
      opts: ['The cortex', 'The skull', 'The brain stem'], right: 0,
      why: 'The outer layer of the cerebrum is the cortex, also called grey matter. Most of the brain\u2019s work on information happens there.' },
    { id: 'see', q: 'Which part of the cerebrum works on what your eyes see?',
      opts: ['The occipital lobes, at the back', 'The frontal lobes', 'The cerebellum'], right: 0,
      why: 'The occipital lobes, at the back of the cerebrum, work on what your eyes see.' },
    { id: 'joins', q: 'What does the brain stem join the brain to?',
      opts: ['The spinal cord', 'The top of the skull', 'The nose'], right: 0,
      why: 'The brain stem, at the bottom of the brain, joins it to the spinal cord.' },
    { id: 'weight', q: 'How heavy is a grown-up\u2019s brain?',
      opts: ['About 1.4 kilograms (3 pounds)', 'About 14 kilograms', 'About 14 grams'], right: 0,
      why: 'A grown-up\u2019s brain weighs about 1.4 kilograms, which is about 3 pounds.' }
  ];
  GG.BRAIN_PART_FACTS = [
    'Three big parts of the brain are the cerebrum at the top, the cerebellum at the back and the brain stem at the bottom.',
    'The cerebrum is the biggest part of the brain. It holds your memories and lets you think, plan and imagine.',
    'The cerebrum has two halves. The left half moves the right side of your body, and the right half moves the left side.',
    'The wrinkly outer layer of the cerebrum is the cortex, also called grey matter. Its folds give it more room.',
    'The frontal lobes, behind your forehead, do much of the work of planning, imagining and deciding.',
    'The occipital lobes, at the back of the cerebrum, work on what your eyes see.',
    'The temporal lobes, near your ears, help you understand sounds and words and know faces.',
    'The cerebellum, sometimes called the little brain, helps you balance and makes your movements smooth.',
    'When you play the piano or hit a tennis ball, your cerebellum is at work.',
    'The brain stem joins the brain to the spinal cord and passes messages up and down.',
    'The brain stem runs things that happen without you thinking, like breathing, your heartbeat and blinking.',
    'A grown-up\u2019s brain weighs about 1.4 kilograms, which is about 3 pounds.'
  ];
  var cardOf = GG.dr.finder(CARDS);
  var kindOf = GG.dr.finder(KINDS, true);
  function order() { return GG.dr.dayPick('brainparts', CARDS, PER_DAY, 'k'); }

  /* ---------- the pieces ---------- */
  var L = 10, R = 410, TOP = 40, BOT = 336;
  var GLOW = '#ffd84a', SKIN = '#e8b896';
  /* the brain side on, facing left: the cerebrum's middle, the
     cerebellum's middle and the brain stem's top */
  var CX = 300, CY = 132, KX = 352, KY = 204, SX = 306, SY = 186;
  /* where each part's sparks start */
  var FROM = { cerebrum: [CX - 10, CY], cerebellum: [KX, KY], stem: [SX, SY + 44] };
  /* and, for the cerebrum, the lobe that does it */
  var LOBE = { read: [322, 88, 'parietal lobe', 322, 62], see: [374, 140, 'occipital lobe', 344, 168], hear: [292, 170, 'temporal lobe', 270, 196], face: [292, 170, 'temporal lobe', 270, 196] };
  function back(c) {
    var g = c.createLinearGradient(0, TOP, 0, BOT);
    g.addColorStop(0, '#f2eef8'); g.addColorStop(1, '#e2dcf0');
    c.fillStyle = g; c.fillRect(L, TOP, R - L, BOT - TOP);
  }
  function cerebrumPath(c) {
    c.beginPath();
    c.moveTo(212, 150);
    c.bezierCurveTo(196, 96, 240, 56, 300, 58);
    c.bezierCurveTo(362, 58, 398, 100, 392, 150);
    c.bezierCurveTo(388, 178, 360, 186, 330, 184);
    c.bezierCurveTo(300, 196, 258, 196, 236, 180);
    c.bezierCurveTo(220, 172, 214, 162, 212, 150);
    c.closePath();
  }
  function brain(c, lit, e, lobe, t) {
    var i;
    /* the brain stem, down from under the middle */
    c.fillStyle = '#d88a96'; poly(c, [SX - 12, SY - 4, SX + 14, SY - 4, SX + 10, SY + 70, SX - 6, SY + 70]);
    /* the cerebellum, striped */
    c.fillStyle = '#c8708a'; ell(c, KX, KY, 38, 24, 0.15);
    c.save(); c.beginPath(); c.ellipse(KX, KY, 38, 24, 0.15, 0, TAU); c.clip();
    nib(c, 'rgba(120,40,60,0.45)', 2); for (i = -3; i <= 3; i++) sline(c, KX - 40, KY + i * 7 - 4, KX + 40, KY + i * 7 + 6);
    c.restore();
    /* the cerebrum, with its folds */
    c.fillStyle = '#f0a8b4'; cerebrumPath(c); c.fill();
    nib(c, '#c8707e', 3); c.stroke();
    c.save(); cerebrumPath(c); c.clip();
    nib(c, 'rgba(170,70,90,0.55)', 2.5); c.lineCap = 'round';
    var F = [[226, 120, 250, 96, 276, 110], [252, 140, 270, 120, 296, 132], [290, 80, 312, 96, 336, 78], [318, 118, 344, 100, 366, 118], [340, 152, 362, 136, 384, 152], [262, 168, 288, 156, 314, 170], [236, 150, 248, 160, 262, 150], [300, 104, 300, 128, 320, 140]];
    for (i = 0; i < F.length; i++) { c.beginPath(); c.moveTo(F[i][0], F[i][1]); c.quadraticCurveTo(F[i][2], F[i][3], F[i][4], F[i][5]); c.stroke(); }
    c.restore();
    if (lit && e > 0) {
      c.save(); c.globalAlpha = 0.5 * e; c.fillStyle = GLOW;
      if (lit === 'cerebrum') { cerebrumPath(c); c.fill(); }
      else if (lit === 'cerebellum') ell(c, KX, KY, 40, 26, 0.15);
      else poly(c, [SX - 14, SY - 6, SX + 16, SY - 6, SX + 12, SY + 72, SX - 8, SY + 72]);
      c.restore();
      if (lobe) {
        c.save(); c.globalAlpha = e * (0.6 + 0.4 * Math.sin(t * 6)); c.fillStyle = '#ff9a2a'; ell(c, lobe[0], lobe[1], 24, 16); c.restore();
      }
      c.save(); c.globalAlpha = e;
      words(c, 'cerebrum', CX - 30, CY - 8, lit === 'cerebrum');
      words(c, 'cerebellum', KX + 2, KY + 40, lit === 'cerebellum');
      words(c, 'brain stem', SX - 56, SY + 56, lit === 'stem');
      if (lobe) words(c, lobe[2], lobe[3], lobe[4], true);
      c.restore();
    }
  }
  function words(c, s, x, y, on) {
    cfont(c, (on ? '900' : '700') + ' 15px Nunito, sans-serif');
    c.fillStyle = on ? '#6a3a00' : 'rgba(60,50,70,0.75)'; c.fillText(s, x, y, 120);
  }
  /* little sparks running between the lit part and the picture */
  function sparks(c, from, to, t, e) {
    if (e <= 0) return;
    c.save(); c.globalAlpha = e;
    nib(c, 'rgba(255,200,60,0.5)', 2); c.setLineDash([4, 6]); sline(c, from[0], from[1], to[0], to[1]); c.setLineDash([]);
    c.fillStyle = '#ffb820';
    for (var i = 0; i < 3; i++) { var f = (t * 0.7 + i / 3) % 1; circ(c, from[0] + (to[0] - from[0]) * f, from[1] + (to[1] - from[1]) * f, 5); }
    c.restore();
  }

  /* ---------- the twelve pictures, on the left, each moving with t ---------- */
  var PX = 100, PY = 150;
  function kid(c, x, y, s) {
    c.fillStyle = SKIN; circ(c, x, y - 52 * s, 12 * s);
    c.fillStyle = '#5a3a22'; c.beginPath(); c.arc(x, y - 54 * s, 12 * s, Math.PI, TAU); c.fill();
    rect(c, '#8a6ad8', x - 9 * s, y - 40 * s, 18 * s, 26 * s);
  }
  var PICS = {
    read: function (c, t) {
      c.fillStyle = '#ffffff'; poly(c, [40, 110, 100, 120, 100, 200, 40, 190]); poly(c, [100, 120, 160, 110, 160, 190, 100, 200]);
      nib(c, '#8a7a9a', 2); c.beginPath(); c.moveTo(100, 120); c.lineTo(100, 200); c.stroke();
      nib(c, '#5a5a6a', 2.5);
      for (var i = 0; i < 6; i++) { sline(c, 48, 126 + i * 11, 92, 134 + i * 11); sline(c, 108, 134 + i * 11, 152, 126 + i * 11); }
      c.fillStyle = '#8a6ad8'; poly(c, [36, 106, 100, 116, 100, 122, 36, 112]); poly(c, [100, 116, 164, 106, 164, 112, 100, 122]);
    },
    see: function (c, t) {
      rect(c, '#a87a4a', 34, 88, 132, 100); rect(c, '#bfe2f8', 42, 96, 116, 84);
      c.fillStyle = '#7ac85a'; c.fillRect(42, 152, 116, 28);
      c.fillStyle = '#ffd84a'; circ(c, 132, 118, 12);
      c.fillStyle = '#e8507a'; circ(c, 76, 146, 9); nib(c, '#3a8a2a', 3); sline(c, 76, 155, 76, 172);
      /* an eye looking at it */
      c.fillStyle = '#ffffff'; ell(c, 100, 222, 30, 15); c.fillStyle = '#5a8ac8'; circ(c, 100, 220, 11); c.fillStyle = '#1a1a2a'; circ(c, 100, 220, 5);
    },
    hear: function (c, t) {
      c.fillStyle = SKIN; ell(c, 70, 160, 28, 42);
      nib(c, '#c88a6a', 5); c.beginPath(); c.arc(72, 156, 16, -2.2, 1.6); c.stroke();
      for (var i = 0; i < 3; i++) {
        var f = (t * 0.5 + i / 3) % 1, x = 170 - f * 60, y = 110 + i * 34 - Math.sin(f * 6) * 6;
        c.save(); c.globalAlpha = 1 - f * 0.6; c.fillStyle = '#5a4aa8'; ell(c, x, y, 8, 6, -0.4); nib(c, '#5a4aa8', 3); sline(c, x + 7, y, x + 7, y - 26); c.restore();
      }
    },
    face: function (c, t) {
      c.fillStyle = SKIN; circ(c, 100, 150, 54);
      c.fillStyle = '#3a2a1a'; c.beginPath(); c.arc(100, 140, 56, Math.PI * 1.05, Math.PI * 1.95); c.fill();
      c.fillStyle = '#2a2a2a'; circ(c, 80, 150, 6); circ(c, 120, 150, 6);
      nib(c, '#a8505a', 4); c.lineCap = 'round'; c.beginPath(); c.arc(100, 164, 20, 0.3, Math.PI - 0.3); c.stroke();
      c.fillStyle = 'rgba(232,110,120,0.4)'; circ(c, 70, 168, 8); circ(c, 130, 168, 8);
    },
    beam: function (c, t) {
      rect(c, '#a87a4a', 24, 212, 152, 12); rect(c, '#8a5a30', 40, 224, 8, 24); rect(c, '#8a5a30', 152, 224, 8, 24);
      var w = Math.sin(t * 3) * 0.08;
      c.save(); c.translate(100, 212); c.rotate(w);
      nib(c, '#3a3a5a', 6); c.lineCap = 'round'; sline(c, -4, 0, 0, -40); sline(c, 4, 0, 0, -40);
      kid(c, 0, -14, 1);
      nib(c, SKIN, 5); sline(c, -6, -48, -46, -58); sline(c, 6, -48, 46, -58);
      c.restore();
    },
    piano: function (c, t) {
      rect(c, '#2a2a30', 26, 128, 148, 74); rect(c, '#ffffff', 30, 150, 140, 48);
      nib(c, '#5a5a6a', 1.5); for (var i = 1; i < 10; i++) sline(c, 30 + i * 14, 150, 30 + i * 14, 198);
      c.fillStyle = '#1a1a1a'; for (i = 0; i < 9; i++) if (i % 7 !== 2 && i % 7 !== 6) c.fillRect(39 + i * 14, 150, 9, 28);
      var k = Math.floor(t * 4) % 9;
      c.fillStyle = 'rgba(255,200,60,0.6)'; c.fillRect(30 + k * 14, 150, 14, 48);
      c.fillStyle = SKIN; ell(c, 37 + k * 14, 142, 14, 10);
    },
    tennis: function (c, t) {
      var a = -0.5 + 1.0 * ((t * 0.6) % 1);
      c.save(); c.translate(84, 230); c.rotate(a);
      nib(c, '#5a3a22', 7); c.lineCap = 'round'; sline(c, 0, 0, 0, -60);
      nib(c, '#2a6ad8', 5); c.beginPath(); c.ellipse(0, -92, 26, 34, 0, 0, TAU); c.stroke();
      nib(c, 'rgba(60,60,80,0.4)', 1); for (var i = -2; i <= 2; i++) { sline(c, i * 9, -122, i * 9, -62); sline(c, -24, -92 + i * 11, 24, -92 + i * 11); }
      c.restore();
      c.fillStyle = '#d8e83a'; circ(c, 170 - 40 * ((t * 0.6) % 1), 100, 11);
    },
    catch: function (c, t) {
      var f = (t * 0.5) % 1;
      c.fillStyle = '#e8502e'; circ(c, 170 - 70 * f, 90 + 60 * f - 50 * Math.sin(f * Math.PI), 14);
      c.fillStyle = SKIN; ell(c, 86, 192, 20, 14, 0.5); ell(c, 120, 192, 20, 14, -0.5);
      rect(c, '#8a6ad8', 70, 202, 22, 40); rect(c, '#8a6ad8', 116, 202, 22, 40);
    },
    breathe: function (c, t) {
      var s = 1 + 0.08 * Math.sin(t * 2.4);
      nib(c, '#c86a7a', 6); c.lineCap = 'round'; sline(c, 100, 80, 100, 120); sline(c, 100, 120, 80, 136); sline(c, 100, 120, 120, 136);
      c.fillStyle = '#e88a9a'; ell(c, 70, 160, 28 * s, 50 * s); ell(c, 130, 160, 28 * s, 50 * s);
      c.fillStyle = 'rgba(255,255,255,0.3)'; ell(c, 62, 146, 8, 18); ell(c, 122, 146, 8, 18);
      cfont(c, '800 22px Nunito, sans-serif'); c.fillStyle = '#5a4aa8'; c.fillText('z z', 150, 84);
    },
    heart: function (c, t) {
      var b = 1 + 0.12 * Math.max(0, Math.sin(t * 7));
      c.save(); c.translate(100, 150); c.scale(b, b);
      c.fillStyle = '#e8384a'; c.beginPath(); c.moveTo(0, 40); c.bezierCurveTo(-60, 0, -40, -50, 0, -22); c.bezierCurveTo(40, -50, 60, 0, 0, 40); c.fill();
      c.restore();
      nib(c, '#e8384a', 3); c.beginPath(); c.moveTo(24, 230); c.lineTo(70, 230); c.lineTo(82, 210); c.lineTo(94, 248); c.lineTo(106, 230); c.lineTo(176, 230); c.stroke();
    },
    blink: function (c, t) {
      var o = Math.abs(Math.sin(t * 1.6));
      o = o > 0.25 ? 1 : o * 4;
      c.fillStyle = SKIN; ell(c, 100, 150, 70, 44);
      c.save(); c.beginPath(); c.ellipse(100, 150, 56, 30 * o + 0.5, 0, 0, TAU); c.clip();
      c.fillStyle = '#ffffff'; ell(c, 100, 150, 56, 30); c.fillStyle = '#5a8a4a'; circ(c, 100, 150, 20); c.fillStyle = '#1a1a2a'; circ(c, 100, 150, 9);
      c.restore();
      nib(c, '#3a2a1a', 3); c.beginPath(); c.ellipse(100, 150, 56, 30 * o + 0.5, 0, Math.PI, TAU); c.stroke();
    },
    spine: function (c, t) {
      for (var i = 0; i < 8; i++) { c.fillStyle = '#f0e4cc'; GG.dr.qbox(c, 80, 76 + i * 22, 40, 16, 5); c.fill(); }
      rect(c, '#e8c070', 97, 70, 6, 186);
      nib(c, '#e8c070', 3); for (i = 0; i < 4; i++) { sline(c, 100, 96 + i * 44, 50, 110 + i * 44); sline(c, 100, 96 + i * 44, 150, 110 + i * 44); }
      var f = (t * 0.6) % 1;
      c.fillStyle = '#ffb820'; circ(c, 100, 76 + 170 * f, 7); circ(c, 100, 246 - 170 * f, 5);
    }
  };
  var SAYS = { cerebrum: 'the cerebrum does it', cerebellum: 'the cerebellum does it', stem: 'the brain stem does it' };

  /* draws a card's picture; t is the time into the run (0 before) */
  function scene(c, C, t, play) {
    c.fillStyle = '#3a3048'; c.fillRect(0, 0, CW, CH);
    rect(c, '#c8ccd8', 2, 32, 416, 312);
    c.save(); c.beginPath(); c.rect(L, TOP, R - L, BOT - TOP); c.clip();
    c.textAlign = 'center'; c.textBaseline = 'middle';
    var e = play ? ease(clamp((t - 0.3) / 1.2, 0, 1)) : 0;
    back(c);
    /* the pictures and the brain sit a little below the top */
    c.save(); c.translate(0, 18);
    PICS[C.look](c, play ? t : 0.8);
    brain(c, play ? C.k : null, e, C.k === 'cerebrum' ? LOBE[C.look] : null, t);
    if (play) {
      var fr = C.k === 'cerebrum' && LOBE[C.look] ? LOBE[C.look] : FROM[C.k];
      sparks(c, fr, [PX + 60, PY], t, clamp((t - 0.8) / 0.5, 0, 1));
    }
    c.restore();
    if (play) {
      c.save(); c.globalAlpha = clamp((t - 1.4) / 0.6, 0, 1);
      label(c, SAYS[C.k], 210, 314);
      c.restore();
    }
    c.restore();
  }

  /* the key at the side: a little brain with that part filled in */
  function icon(c, id, x, y) {
    c.save();
    c.fillStyle = '#f2eef8'; c.fillRect(x - 16, y - 16, 32, 32);
    var on = function (k) { return k === id ? '#e8a020' : '#b8a0b0'; };
    c.fillStyle = on('stem'); poly(c, [x + 1, y + 3, x + 6, y + 3, x + 5, y + 14, x + 2, y + 14]);
    c.fillStyle = on('cerebellum'); ell(c, x + 9, y + 6, 6, 4);
    c.fillStyle = on('cerebrum'); ell(c, x - 1, y - 3, 13, 9);
    c.restore();
  }
  function effect(c, C, f) {
    GG.dr.keyPanel(c, f, 'Which part does it?', kindOf(C.k).secret, function (e) { GG.dr.keyRows(c, e, KINDS, C.k, icon, 428, 160, 452, 528, 110); });
  }

  /* ------------------------------------------------------------------ */
  var BS = GG.BrainParts = {
    CARDS: CARDS, KINDS: KINDS, QS: QS, RUN: RUN, HOLD: HOLD, PER_DAY: PER_DAY,
    order: order,
    /* ---------- where it is ---------- */
    spot: function () { return GG.tableSpot(this, 129, 1180, 300, 5, true, 2); },
    labelOf: function () { return ['BRAIN', 'brain model']; },
    promptOf: function () {
      return this.canStart() ? 'Tap to find which part of the brain does each thing' : 'Tap to look at today\u2019s brain cards';
    },

    /* ---------- in the world ---------- */
    /* a pink brain model on a stand. Painted once */
    sprite: function () {
      return GG.dr.sprite(this, 50, 54, function (c) {
        GG.dr.stand(c);
        c.fillStyle = '#d88a96'; c.fillRect(1, -20, 4, 7);
        c.fillStyle = '#c8708a'; c.beginPath(); c.ellipse(8, -19, 6, 4, 0.15, 0, Math.PI * 2); c.fill();
        c.fillStyle = '#f0a8b4'; c.beginPath(); c.ellipse(0, -27, 15, 10, 0, 0, Math.PI * 2); c.fill();
        GG.dr.nib(c, '#c8707e', 1.2); c.stroke();
        c.beginPath(); c.moveTo(-9, -28); c.quadraticCurveTo(-5, -33, -1, -29); c.moveTo(2, -30); c.quadraticCurveTo(6, -24, 10, -29); c.moveTo(-6, -22); c.quadraticCurveTo(0, -25, 4, -22); c.stroke();
      });
    },
    draw: function () { GG.dr.cardDraw(this, 'bs-stage', scene, effect, cardOf, order, kindOf, RUN, HOLD, 508, true); }
  };
  GG.pickTable(BS, {
    key: 'brainparts', pre: 'bs', per: PER_DAY, order: order, qs: QS, facts: GG.BRAIN_PART_FACTS, next: 'nextCard',
    ask: function (n, T) {
      return (n === 1 ? 'Three big parts of your brain are the cerebrum on top, the cerebellum at the back and the brain stem below. ' : '') +
        'Card ' + n + ' of 3: ' + T.ask + ' Is it the cerebrum, the cerebellum or the brain stem?';
    },
    run: 'Watch the brain\u2026', more: 'And a question about the brain:',
    at: 'the brain model'
  });
  GG.tableBase(BS, { key: 'brainparts', pre: 'bs', hint: 'Near here there is a brain model. Which part of the brain does each thing on the cards?', wait: WAIT, qs: QS, cw: CW, ch: CH });
})(window.GG = window.GG || {});
