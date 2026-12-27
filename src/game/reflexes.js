/* Guin's Garden - v1.294: Reflex, baby reflex or on purpose?

   A reflex board: on the left of the card, a picture of something a body
   does, like a leg kicking out when a doctor taps below the knee, a
   newborn baby gripping a finger, or a child blowing bubbles; on the
   right, a dark board with a child drawn in outline, with the brain and
   the spinal cord. Each day three cards come up, one at a time, out of
   twelve, and she says which it is: a reflex (a quick movement the body
   makes without thinking, which stays all through life), a baby reflex
   (one that newborn babies have, and that goes away as they grow) or
   something done on purpose. Then the message's path lights up in gold:
   for a reflex, from the skin to the spinal cord and straight back out to
   the muscle, the brain hearing of it only afterwards; for a baby reflex
   the same, on a baby, with the months it lasts fading along a bar; and
   for something done on purpose, from the brain, down the spinal cord and
   out to the arm, which waves.
   It goes with the brain board (v1.203), which says which part of the
   brain does each thing, and the nerve and muscle boards; none of them
   asks whether the body does a thing by itself or on purpose.
   Every fact was checked (December 2026):
   - Cleveland Clinic, "Reflexes": a reflex is a quick, automatic movement
     your body makes, without thinking about it; nerve endings in the skin,
     muscles or tendons detect a change, a sensory neuron carries the
     message to the spinal cord (or brainstem), where it connects to a
     motor neuron that carries a message out to the muscle; this skips the
     thinking part of the brain, which is why it is so quick, and the
     brain gets the message only after the response; the knee-jerk test is
     the most common reflex test: a tap just below the kneecap, and the leg
     kicks out; touching something hot, you quickly pull your hand back;
     the pupils get smaller in bright light to protect the eyes; some
     reflexes go away in babyhood and some stay all through life.
   - Cleveland Clinic, "Blinking": spontaneous blinking is the commonest
     kind and happens without thinking, like breathing; voluntary blinking
     is blinking on purpose; most adults blink about 14 to 17 times a
     minute; blinking spreads tears across the eyes and protects them.
   - American Academy of Pediatrics, HealthyChildren.org, "Newborn
     reflexes": stroke a newborn's palm and it grips your finger (palmar
     grasp; it goes at 5 to 6 months); startled by something loud, a baby
     extends its arms, legs and neck and then brings its arms together
     (Moro reflex; it starts to go after about 2 months); held upright with
     its soles on a flat surface, a baby puts one foot in front of the
     other (stepping; it goes after 2 months); when its head turns to one
     side, that arm straightens and the other bends (tonic neck reflex, the
     fencing posture; it goes at 5 to 7 months).
   - OpenStax, Anatomy and Physiology 2e, 22.3 "The process of breathing":
     breathing usually occurs without thought, although at times you can
     consciously control it, such as when you swim under water, sing a
     song or blow bubbles.
   - American Lung Association, "Learn about cough": coughing is an
     important reflex that helps protect the airway and lungs against
     irritants such as dust, germs and mucus.
   Sparkles: 1 for each day's three, 1 more when all three were right, and
   1 for each of eight questions answered (one a day, after the three).
   Saved: Save.data.reflexes = { days, right (days with all three right),
   best, day, got (that day's answers: card id -> kind id), gotDay, q,
   qDay, qId, hinted }. */
(function (GG) {
  'use strict';
  var label = GG.dr.pillFn('rgba(28,26,38,0.84)');
  var rect = GG.dr.rect, nib = GG.dr.nib, sline = GG.dr.sline;
  var clamp = GG.dr.clamp, ease = GG.dr.ease, circ = GG.dr.circ, ell = GG.dr.ell;
  var WAIT = 6675;
  var CW = 600, CH = 400;
  var PER_DAY = 3;
  var KINDS = [
    { id: 'reflex', name: 'Reflex', short: 'Reflex', secret: 'Quick, no thinking' },
    { id: 'baby', name: 'Baby reflex', short: 'Baby reflex', secret: 'Goes as babies grow' },
    { id: 'purpose', name: 'On purpose', short: 'On purpose', secret: 'You decide to' }
  ];
  var CARDS = [
    { id: 'knee', k: 'reflex', name: 'A tap below the knee', ask: 'A doctor taps just below your kneecap, and your leg kicks out at once.',
      says: 'Reflex! The knee-jerk test is the most common test of a reflex.' },
    { id: 'hot', k: 'reflex', name: 'Too hot to touch', ask: 'You touch something hot, and your hand pulls back before you have even thought about it.',
      says: 'Reflex! The message goes to your spinal cord and straight back to your arm; your brain hears of it afterwards.' },
    { id: 'pupil', k: 'reflex', name: 'Into bright sunshine', ask: 'You step out into bright sunshine, and the black circles in the middle of your eyes get smaller.',
      says: 'Reflex! Your pupils get smaller in bright light, to protect your eyes.' },
    { id: 'dust', k: 'reflex', name: 'Dust in your throat', ask: 'Dust tickles your throat, and out comes a cough to clear it.',
      says: 'Reflex! Coughing is a reflex that helps protect your airway and lungs.' },
    { id: 'grip', k: 'baby', name: 'A tiny tight grip', ask: 'Stroke a newborn baby\u2019s palm, and its hand grips your finger at once, very tightly.',
      says: 'Baby reflex! This grip, the palmar grasp, goes away at about 5 to 6 months.' },
    { id: 'startle', k: 'baby', name: 'Arms flung out', ask: 'A sudden loud bang, and a newborn baby flings out its arms and legs, then brings its arms together.',
      says: 'Baby reflex! The Moro, or startle, reflex starts to go away after about 2 months.' },
    { id: 'step', k: 'baby', name: 'Steps on a table', ask: 'Held upright with its feet on a table, a newborn baby puts one foot in front of the other.',
      says: 'Baby reflex! The stepping reflex goes away after about 2 months, long before real walking.' },
    { id: 'fence', k: 'baby', name: 'Like a fencer', ask: 'When a newborn baby turns its head to one side, the arm on that side straightens and the other one bends.',
      says: 'Baby reflex! The tonic neck reflex goes away at about 5 to 7 months.' },
    { id: 'bubbles', k: 'purpose', name: 'Blowing bubbles', ask: 'You take a deep breath and blow slowly and gently through a bubble wand.',
      says: 'On purpose! Breathing happens without thinking, but you can take charge of it, as when you blow bubbles.' },
    { id: 'wink', k: 'purpose', name: 'A cheeky wink', ask: 'You shut one eye at a friend for a moment, just to make them laugh.',
      says: 'On purpose! Most blinking happens without thinking, but you can blink on purpose too.' },
    { id: 'kick', k: 'purpose', name: 'A goal kick', ask: 'You look at the goal, choose a corner and kick the ball towards it.',
      says: 'On purpose! You decide to kick, and where the ball should go.' },
    { id: 'swim', k: 'purpose', name: 'Under the water', ask: 'In the pool, you take a big breath and hold it, then swim along under the water.',
      says: 'On purpose! You can take charge of your breathing when you swim under water.' }
  ];
  var RUN = 3.6, HOLD = 2.4;
  var QS = [
    { id: 'what', q: 'What is a reflex?',
      opts: ['Quick and automatic', 'Planned and slow', 'Learned from a book'], right: 0,
      why: 'A reflex is a quick, automatic movement your body makes without thinking about it.' },
    { id: 'cord', q: 'In a reflex, where does the message from your skin go?',
      opts: ['To your spinal cord', 'To your heart', 'To the top of your head'], right: 0,
      why: 'The message goes to your spinal cord and straight back out to a muscle, so your brain hears of it only afterwards.' },
    { id: 'pupils', q: 'What do your pupils do in bright light?',
      opts: ['Get smaller', 'Get bigger', 'Change colour'], right: 0,
      why: 'Your pupils get smaller in bright light, to protect your eyes.' },
    { id: 'knee', q: 'Where does a doctor tap for the knee-jerk test?',
      opts: ['Below the kneecap', 'On top of the foot', 'On the side of the hip'], right: 0,
      why: 'The doctor taps just below the kneecap, and the leg kicks out.' },
    { id: 'grasp', q: 'About when does a baby\u2019s gripping reflex go away?',
      opts: ['At 5 to 6 months', 'When they are 5 years old', 'It never goes away'], right: 0,
      why: 'The palmar grasp, a newborn\u2019s grip, goes away at about 5 to 6 months.' },
    { id: 'startle', q: 'What does a newborn do in the startle reflex?',
      opts: ['Flings out its arms', 'Falls fast asleep', 'Starts to crawl'], right: 0,
      why: 'In the startle reflex a newborn flings out its arms and legs, then brings its arms together.' },
    { id: 'breath', q: 'Which of these can you take charge of when you want to?',
      opts: ['Your breathing', 'Your pupils', 'Your knee jerk'], right: 0,
      why: 'Breathing happens without thinking, but you can take charge of it when you swim, sing or blow bubbles.' },
    { id: 'blinks', q: 'About how many times a minute do most grown-ups blink?',
      opts: ['14 to 17 times', 'Once', 'A thousand times'], right: 0,
      why: 'Most grown-ups blink about 14 to 17 times a minute, mostly without thinking.' }
  ];
  GG.REFLEX_FACTS = [
    'A reflex is a quick, automatic movement your body makes without thinking about it.',
    'In a reflex, the message from your skin or muscle goes to your spinal cord and straight back out to a muscle. Your brain gets the message only afterwards.',
    'The most common reflex test is the knee-jerk test: a tap just below the kneecap, and the leg kicks out.',
    'In bright light your pupils get smaller, to protect your eyes.',
    'Coughing is a reflex that helps protect your airway and lungs from things like dust and germs.',
    'Stroke a newborn baby\u2019s palm and it grips your finger. This reflex, the palmar grasp, goes away at about 5 to 6 months.',
    'In the startle reflex, a newborn flings out its arms and legs, then brings its arms together. It starts to go away after about 2 months.',
    'Held upright with its feet on a flat surface, a newborn puts one foot in front of the other. This stepping reflex goes away after about 2 months.',
    'Breathing usually happens without thinking, but you can take charge of it, as when you swim under water, sing a song or blow bubbles.',
    'Most grown-ups blink about 14 to 17 times a minute, mostly without thinking, but you can blink on purpose too.'
  ];

  var TAU = Math.PI * 2, GOLD = '#ffd84a', SKIN = '#f2c8a0', SKIN2 = '#d8a47a', HAIR = '#5a3a22';
  function sky(c, top, bot) {
    var g = c.createLinearGradient(0, 54, 0, 302);
    g.addColorStop(0, top); g.addColorStop(1, bot);
    c.fillStyle = g; c.fillRect(18, 54, 184, 248);
  }
  /* a limb: a thick round-ended line */
  function limb(c, col, w, P) {
    nib(c, col, w); c.lineCap = 'round'; c.lineJoin = 'round';
    c.beginPath(); c.moveTo(P[0], P[1]); for (var i = 2; i < P.length; i += 2) c.lineTo(P[i], P[i + 1]); c.stroke();
  }
  /* a face seen from the front: eyes 'open', 'shut', 'wink' or 'squeeze' */
  function face(c, x, y, r, eyes, mouth) {
    c.fillStyle = SKIN; circ(c, x, y, r);
    c.fillStyle = HAIR; c.beginPath(); c.arc(x, y - r * 0.08, r * 1.02, Math.PI * 1.02, Math.PI * 1.98); c.fill();
    var ex = r * 0.38, ey = y + r * 0.02;
    for (var sd = -1; sd <= 1; sd += 2) {
      var shut = eyes === 'shut' || eyes === 'squeeze' || (eyes === 'wink' && sd > 0);
      if (shut) { nib(c, '#3a2a1a', Math.max(2, r * 0.07)); c.beginPath(); if (eyes === 'squeeze') { c.moveTo(x + sd * ex + sd * r * 0.16, ey - r * 0.1); c.lineTo(x + sd * ex - sd * r * 0.16, ey); c.lineTo(x + sd * ex + sd * r * 0.16, ey + r * 0.1); } else c.arc(x + sd * ex, ey, r * 0.14, 0.2, Math.PI - 0.2); c.stroke(); }
      else { c.fillStyle = '#ffffff'; ell(c, x + sd * ex, ey, r * 0.15, r * 0.18); c.fillStyle = '#3a2a1a'; circ(c, x + sd * ex, ey + r * 0.02, r * 0.09); }
    }
    c.fillStyle = 'rgba(232,110,120,0.35)'; circ(c, x - r * 0.6, y + r * 0.35, r * 0.15); circ(c, x + r * 0.6, y + r * 0.35, r * 0.15);
    if (mouth === 'o') { c.fillStyle = '#8a3a3a'; ell(c, x, y + r * 0.5, r * 0.16, r * 0.2); }
    else if (mouth === 'puff') { c.fillStyle = '#c8605a'; ell(c, x, y + r * 0.5, r * 0.1, r * 0.06); c.fillStyle = 'rgba(232,120,110,0.4)'; circ(c, x - r * 0.55, y + r * 0.42, r * 0.22); circ(c, x + r * 0.55, y + r * 0.42, r * 0.22); }
    else { nib(c, '#a8505a', Math.max(2, r * 0.07)); c.beginPath(); c.arc(x, y + r * 0.3, r * 0.3, 0.3, Math.PI - 0.3); c.stroke(); }
  }
  /* a baby, lying or held: head at (x, y), its body below; arms and legs
     are given as end points; a pale onesie */
  function baby(c, x, y, s, arms, legs, turn) {
    var bx = x, by = y + 34 * s;
    limb(c, '#f4f0f8', 9 * s, [bx - 7 * s, by + 14 * s, legs[0], legs[1]]);
    limb(c, '#f4f0f8', 9 * s, [bx + 7 * s, by + 14 * s, legs[2], legs[3]]);
    c.fillStyle = SKIN; circ(c, legs[0], legs[1], 5 * s); circ(c, legs[2], legs[3], 5 * s);
    limb(c, '#f4f0f8', 8 * s, arms[0]); limb(c, '#f4f0f8', 8 * s, arms[1]);
    c.fillStyle = SKIN; var a0 = arms[0], a1 = arms[1];
    circ(c, a0[a0.length - 2], a0[a0.length - 1], 5 * s); circ(c, a1[a1.length - 2], a1[a1.length - 1], 5 * s);
    c.fillStyle = '#f4f0f8'; ell(c, bx, by, 15 * s, 21 * s);
    c.fillStyle = 'rgba(160,180,220,0.5)'; ell(c, bx, by + 2 * s, 6 * s, 9 * s);
    c.fillStyle = SKIN; circ(c, x, y, 17 * s);
    c.fillStyle = HAIR; c.beginPath(); c.arc(x + (turn || 0) * 4 * s, y - 15 * s, 4 * s, Math.PI, TAU); c.fill();
    var fx = x + (turn || 0) * 7 * s;
    c.fillStyle = '#3a2a1a'; if (turn) circ(c, fx + turn * 2 * s, y - 1 * s, 2 * s); else { circ(c, x - 6 * s, y - 1 * s, 2 * s); circ(c, x + 6 * s, y - 1 * s, 2 * s); }
    c.fillStyle = 'rgba(232,110,120,0.4)'; circ(c, fx + (turn ? turn * 4 * s : -9 * s), y + 6 * s, 3 * s); if (!turn) circ(c, x + 9 * s, y + 6 * s, 3 * s);
    nib(c, '#a8505a', Math.max(1.5, 1.6 * s)); c.beginPath(); c.arc(fx + (turn || 0) * 3 * s, y + 6 * s, 4 * s, 0.4, Math.PI - 0.4); c.stroke();
  }

  /* ---------- the pictures on the left, painted once ---------- */
  function paintThing(c, id) {
    c.lineCap = 'round'; c.lineJoin = 'round';
    c.save(); c.beginPath(); c.rect(18, 54, 184, 248); c.clip();
    var i, a;
    if (id === 'knee') {
      rect(c, '#dfeaf2', 18, 54, 184, 248);
      rect(c, '#8a5a34', 18, 150, 70, 16); rect(c, '#6a4428', 26, 166, 10, 136);
      limb(c, '#4a6ab8', 26, [30, 138, 104, 140]);
      limb(c, SKIN, 18, [106, 146, 150, 214]);
      c.fillStyle = SKIN; ell(c, 160, 222, 16, 9, 0.9);
      c.fillStyle = '#e8b88a'; circ(c, 108, 140, 11);
      nib(c, 'rgba(70,90,130,0.55)', 3);
      for (i = 0; i < 3; i++) { c.beginPath(); c.arc(106, 146, 96 + i * 12, 0.68, 1.08); c.stroke(); }
      limb(c, '#8a8a92', 6, [186, 96, 132, 150]);
      c.save(); c.translate(128, 156); c.rotate(-0.8); c.fillStyle = '#d83a3a'; c.beginPath(); c.moveTo(-14, -6); c.lineTo(14, -6); c.lineTo(0, 10); c.closePath(); c.fill(); c.restore();
    } else if (id === 'hot') {
      rect(c, '#e8e0d4', 18, 54, 184, 248);
      rect(c, '#3a3a40', 18, 236, 184, 66);
      c.fillStyle = '#ff6a2a'; ell(c, 92, 236, 50, 8);
      c.fillStyle = '#5a5a64'; c.beginPath(); c.moveTo(42, 196); c.lineTo(142, 196); c.lineTo(134, 232); c.lineTo(50, 232); c.closePath(); c.fill();
      rect(c, '#2a2a30', 142, 200, 52, 9);
      nib(c, 'rgba(255,255,255,0.8)', 3);
      for (i = 0; i < 3; i++) { c.beginPath(); c.moveTo(66 + i * 26, 186); c.bezierCurveTo(56 + i * 26, 166, 78 + i * 26, 150, 66 + i * 26, 128); c.stroke(); }
      c.save(); c.translate(150, 120); c.rotate(-0.5);
      c.fillStyle = SKIN; ell(c, 0, 0, 22, 16); for (i = 0; i < 4; i++) ell(c, -16 + i * 9, 16, 4, 10);
      c.restore();
      limb(c, SKIN, 16, [168, 110, 210, 70]);
      nib(c, '#3a5aa8', 3); for (i = 0; i < 3; i++) sline(c, 112 + i * 6, 150 + i * 10, 128 + i * 6, 140 + i * 10);
    } else if (id === 'pupil') {
      sky(c, '#ffe9a0', '#fff6d8');
      c.fillStyle = '#ffcf3a'; circ(c, 176, 78, 22);
      nib(c, '#ffcf3a', 4); for (i = 0; i < 8; i++) { a = i / 8 * TAU; sline(c, 176 + Math.cos(a) * 28, 78 + Math.sin(a) * 28, 176 + Math.cos(a) * 40, 78 + Math.sin(a) * 40); }
      c.fillStyle = SKIN; ell(c, 104, 190, 86, 56);
      c.fillStyle = '#ffffff'; ell(c, 104, 190, 66, 34);
      c.fillStyle = '#4a8ac8'; circ(c, 104, 190, 30);
      c.fillStyle = '#2a5a90'; circ(c, 104, 190, 22);
      c.fillStyle = '#10141c'; circ(c, 104, 190, 7);
      c.fillStyle = 'rgba(255,255,255,0.85)'; circ(c, 114, 180, 5);
      nib(c, '#3a2a1a', 3); c.beginPath(); c.ellipse(104, 190, 66, 34, 0, Math.PI, TAU); c.stroke();
      for (i = 0; i < 7; i++) { a = Math.PI + 0.3 + i * 0.42; sline(c, 104 + Math.cos(a) * 66, 190 + Math.sin(a) * 34, 104 + Math.cos(a) * 76, 190 + Math.sin(a) * 44); }
    } else if (id === 'dust') {
      rect(c, '#c8b8a0', 18, 54, 184, 248);
      c.fillStyle = 'rgba(255,240,190,0.5)'; c.beginPath(); c.moveTo(18, 54); c.lineTo(90, 54); c.lineTo(202, 240); c.lineTo(202, 302); c.lineTo(150, 302); c.closePath(); c.fill();
      c.fillStyle = 'rgba(120,96,70,0.7)'; for (i = 0; i < 28; i++) circ(c, 40 + (i * 53) % 150, 70 + (i * 37) % 200, 1.6 + (i % 3) * 0.6);
      face(c, 92, 190, 48, 'squeeze', 'o');
      c.fillStyle = 'rgba(255,255,255,0.75)'; circ(c, 152, 222, 9); circ(c, 166, 210, 7); circ(c, 172, 230, 6);
      limb(c, SKIN, 14, [60, 300, 70, 240]); c.fillStyle = SKIN; ell(c, 74, 232, 12, 9);
    } else if (id === 'grip') {
      rect(c, '#f6e4ea', 18, 54, 184, 248);
      c.fillStyle = SKIN2; GG.dr.qbox(c, 10, 156, 156, 32, 16); c.fill();
      c.fillStyle = '#e8c0a0'; ell(c, 156, 172, 10, 13);
      c.fillStyle = SKIN; ell(c, 104, 196, 26, 20);
      for (i = 0; i < 4; i++) { c.fillStyle = SKIN; ell(c, 88 + i * 11, 160, 5, 9); c.strokeStyle = 'rgba(150,100,80,0.5)'; c.lineWidth = 1.2; c.beginPath(); c.ellipse(88 + i * 11, 160, 5, 9, 0, 0, TAU); c.stroke(); }
      c.fillStyle = SKIN; ell(c, 128, 186, 7, 11, -0.6);
      limb(c, '#f4f0f8', 26, [104, 222, 96, 300]);
    } else if (id === 'startle') {
      rect(c, '#e4ecf8', 18, 54, 184, 248);
      c.fillStyle = '#f8d8e4'; GG.dr.qbox(c, 34, 100, 152, 190, 18); c.fill();
      baby(c, 110, 136, 1.2, [[96, 166, 48, 132], [124, 166, 172, 132]], [64, 268, 156, 268]);
      nib(c, '#e8a020', 3); for (i = 0; i < 7; i++) { a = -2.6 + i * 0.12; sline(c, 40 + Math.cos(a) * 6, 76 + Math.sin(a) * 6, 40 + Math.cos(a + 0.3) * 30 + 20, 76 + Math.sin(a + 0.3) * 30 + 18); }
      nib(c, '#e8a020', 3); for (i = 0; i < 5; i++) { a = i / 5 * TAU; sline(c, 46 + Math.cos(a) * 8, 78 + Math.sin(a) * 8, 46 + Math.cos(a) * 18, 78 + Math.sin(a) * 18); }
    } else if (id === 'step') {
      rect(c, '#eef2e4', 18, 54, 184, 248);
      rect(c, '#b8865a', 18, 266, 184, 36); rect(c, '#9a6a40', 18, 266, 184, 6);
      baby(c, 110, 150, 1.05, [[97, 180, 88, 198], [123, 180, 132, 198]], [98, 262, 130, 252]);
      limb(c, SKIN2, 16, [22, 96, 80, 176]); limb(c, SKIN2, 16, [198, 96, 140, 176]);
      c.fillStyle = SKIN2; ell(c, 88, 184, 13, 10, 0.6); ell(c, 132, 184, 13, 10, -0.6);
    } else if (id === 'fence') {
      rect(c, '#dfe8d4', 18, 54, 184, 248);
      c.fillStyle = '#f2e6b8'; GG.dr.qbox(c, 28, 70, 164, 220, 16); c.fill();
      baby(c, 110, 116, 1.1, [[124, 146, 186, 146], [96, 146, 70, 124, 84, 98]], [86, 258, 134, 258], 1);
    } else if (id === 'bubbles') {
      sky(c, '#a8d8f4', '#e8f6fc');
      rect(c, '#7ab85a', 18, 276, 184, 26);
      face(c, 50, 190, 40, 'open', 'puff');
      limb(c, '#e85a9a', 4, [88, 250, 104, 196]); nib(c, '#e85a9a', 4); c.beginPath(); c.arc(108, 184, 13, 0, TAU); c.stroke();
      for (i = 0; i < 6; i++) { var bx = 128 + i * 12, by = 160 - i * 16 - (i % 2) * 8, br = 8 + (i % 3) * 4; c.fillStyle = 'rgba(255,255,255,0.35)'; circ(c, bx, by, br); nib(c, 'rgba(180,120,220,0.75)', 2); c.beginPath(); c.arc(bx, by, br, 0, TAU); c.stroke(); c.fillStyle = 'rgba(255,255,255,0.9)'; circ(c, bx - br * 0.35, by - br * 0.35, br * 0.22); }
    } else if (id === 'wink') {
      rect(c, '#fbe8c8', 18, 54, 184, 248);
      face(c, 110, 178, 64, 'wink', 'smile');
      nib(c, '#e8a020', 3); sline(c, 162, 128, 178, 112); sline(c, 168, 136, 190, 130); sline(c, 160, 120, 162, 100);
    } else if (id === 'kick') {
      sky(c, '#a8d4ee', '#dceef8');
      rect(c, '#5aa04a', 18, 238, 184, 64);
      nib(c, '#ffffff', 5); c.beginPath(); c.moveTo(112, 238); c.lineTo(112, 130); c.lineTo(202, 130); c.stroke();
      nib(c, 'rgba(255,255,255,0.5)', 1.5); for (i = 1; i < 7; i++) sline(c, 112 + i * 14, 130, 112 + i * 14, 238); for (i = 1; i < 8; i++) sline(c, 112, 130 + i * 14, 202, 130 + i * 14);
      limb(c, '#3a5aa8', 16, [36, 160, 58, 226]); limb(c, SKIN, 12, [58, 226, 70, 250]);
      c.fillStyle = '#2a2a2a'; ell(c, 78, 254, 16, 8, 0.3);
      c.fillStyle = '#ffffff'; circ(c, 102, 248, 13); c.fillStyle = '#2a2a2a'; circ(c, 102, 248, 4); circ(c, 94, 242, 3); circ(c, 110, 252, 3);
      nib(c, '#3a7a2a', 3); sline(c, 80, 270, 92, 262); sline(c, 70, 274, 84, 270);
    } else if (id === 'swim') {
      var g = c.createLinearGradient(0, 54, 0, 302); g.addColorStop(0, '#5ac0e8'); g.addColorStop(1, '#1a6aa8');
      c.fillStyle = g; c.fillRect(18, 54, 184, 248);
      nib(c, 'rgba(255,255,255,0.7)', 3); c.beginPath(); for (i = 0; i <= 10; i++) { var wx = 18 + i * 19; if (i) c.lineTo(wx, 84 + Math.sin(i * 1.7) * 5); else c.moveTo(wx, 84); } c.stroke();
      limb(c, '#e8503a', 22, [104, 196, 186, 216]);
      limb(c, SKIN, 10, [84, 176, 30, 160]); limb(c, SKIN, 10, [130, 200, 170, 176]);
      face(c, 92, 192, 34, 'open', 'puff');
      c.fillStyle = 'rgba(40,40,60,0.75)'; GG.dr.qbox(c, 66, 182, 52, 14, 6); c.fill();
      c.fillStyle = 'rgba(170,230,255,0.8)'; circ(c, 80, 189, 5); circ(c, 104, 189, 5);
      nib(c, 'rgba(255,255,255,0.35)', 2); for (i = 0; i < 4; i++) sline(c, 30 + i * 44, 250 + (i % 2) * 14, 52 + i * 44, 246 + (i % 2) * 14);
    }
    c.restore();
  }

  /* ---------- the board on the right: a message's path ---------- */
  var BG = '#1a1c28';
  var IX = { reflex: 252, baby: 308, purpose: 364 }, IY = 86;
  var SX = 218, SY = 136, SW = 180, SH = 136;
  var DIM = '#6a6a80', NERVE = '#a8a0c8';
  /* the child's outline, with its brain and spinal cord: grown (big) or
     a baby; returns the points the paths use */
  function figure(c, big) {
    var x = 290, P;
    if (big) {
      P = { head: [x, 156, 14], neck: [x, 170], cord: [x, 228], shoulder: [x + 12, 180], elbow: [x + 34, 194], hand: [x + 52, 206], mid: [x, 194] };
      c.fillStyle = '#2e3046'; GG.dr.qbox(c, x - 16, 172, 32, 58, 10); c.fill();
      limb(c, '#2e3046', 10, [x - 12, 180, x - 30, 206, x - 40, 222]);
      limb(c, '#2e3046', 10, [P.shoulder[0], P.shoulder[1], P.elbow[0], P.elbow[1], P.hand[0], P.hand[1]]);
      limb(c, '#2e3046', 11, [x - 8, 228, x - 12, 266]); limb(c, '#2e3046', 11, [x + 8, 228, x + 12, 266]);
    } else {
      P = { head: [x, 176, 17], neck: [x, 193], cord: [x, 226], shoulder: [x + 10, 200], elbow: [x + 26, 210], hand: [x + 40, 220], mid: [x, 208] };
      c.fillStyle = '#2e3046'; ell(c, x, 212, 15, 20);
      limb(c, '#2e3046', 8, [x - 10, 200, x - 26, 210, x - 38, 220]);
      limb(c, '#2e3046', 8, [P.shoulder[0], P.shoulder[1], P.elbow[0], P.elbow[1], P.hand[0], P.hand[1]]);
      limb(c, '#2e3046', 9, [x - 7, 228, x - 12, 244]); limb(c, '#2e3046', 9, [x + 7, 228, x + 12, 244]);
    }
    c.fillStyle = '#2e3046'; circ(c, P.head[0], P.head[1], P.head[2]);
    nib(c, '#4a4c66', 2); c.beginPath(); c.arc(P.head[0], P.head[1], P.head[2], 0, TAU); c.stroke();
    return P;
  }
  function brainShape(c, P, col) {
    c.fillStyle = col; ell(c, P.head[0], P.head[1] - P.head[2] * 0.15, P.head[2] * 0.72, P.head[2] * 0.55);
    nib(c, 'rgba(0,0,0,0.25)', 1.2); c.beginPath(); c.moveTo(P.head[0] - P.head[2] * 0.4, P.head[1] - P.head[2] * 0.2); c.quadraticCurveTo(P.head[0], P.head[1] - P.head[2] * 0.6, P.head[0] + P.head[2] * 0.4, P.head[1] - P.head[2] * 0.1); c.stroke();
  }
  /* the first f (0 to 1) of a path through the points, and a dot at its end */
  function part(c, pts, f, col, w) {
    var L = [], tot = 0, i;
    for (i = 2; i < pts.length; i += 2) { var d = Math.hypot(pts[i] - pts[i - 2], pts[i + 1] - pts[i - 1]); L.push(d); tot += d; }
    var want = tot * clamp(f, 0, 1), ex = pts[0], ey = pts[1];
    nib(c, col, w); c.beginPath(); c.moveTo(pts[0], pts[1]);
    for (i = 0; i < L.length; i++) {
      if (want <= 0) break;
      var u = Math.min(1, want / L[i]);
      ex = pts[i * 2] + (pts[i * 2 + 2] - pts[i * 2]) * u; ey = pts[i * 2 + 1] + (pts[i * 2 + 3] - pts[i * 2 + 1]) * u;
      c.lineTo(ex, ey); want -= L[i];
    }
    c.stroke();
    if (f > 0 && f < 1) { c.fillStyle = '#ffffff'; circ(c, ex, ey, w * 0.9); }
  }
  function sign(c, k, x, y) {
    c.fillStyle = '#0e0f18'; circ(c, x, y, 15);
    if (k === 'reflex') {
      nib(c, '#d8d0f0', 3); c.beginPath(); c.moveTo(x - 7, y + 8); c.lineTo(x - 7, y - 3); c.arc(x, y - 3, 7, Math.PI, 0); c.lineTo(x + 7, y + 4); c.stroke();
      c.fillStyle = '#d8d0f0'; c.beginPath(); c.moveTo(x + 2, y + 3); c.lineTo(x + 12, y + 3); c.lineTo(x + 7, y + 10); c.closePath(); c.fill();
    } else if (k === 'baby') {
      c.fillStyle = SKIN; circ(c, x, y + 1, 10);
      c.fillStyle = HAIR; c.beginPath(); c.arc(x, y - 8, 3, Math.PI, TAU); c.fill();
      c.fillStyle = '#3a2a1a'; circ(c, x - 3.5, y, 1.5); circ(c, x + 3.5, y, 1.5);
      nib(c, '#a8505a', 1.4); c.beginPath(); c.arc(x, y + 3.5, 3, 0.4, Math.PI - 0.4); c.stroke();
    } else {
      c.fillStyle = '#f0a8c0'; ell(c, x, y, 11, 8.5);
      nib(c, '#a85a78', 1.6); c.beginPath(); c.moveTo(x - 6, y - 2); c.quadraticCurveTo(x - 2, y - 7, x + 1, y - 1); c.quadraticCurveTo(x + 4, y + 4, x + 7, y - 2); c.stroke();
      sline(c, x - 5, y + 3, x + 1, y + 5);
    }
  }
  function board(c, C, e, t) {
    GG.dr.signs(c, SET, 'screen-reflexes', BG, 0.6, function (e2) {
      KINDS.forEach(function (K) { sign(e2, K.id, IX[K.id], IY); });
      e2.globalAlpha = 1;
      e2.fillStyle = '#242638'; e2.fillRect(SX, SY, SW, SH);
    });
    if (e <= 0) return;
    var k = C.k, g = ease(clamp((e - 0.05) / 0.35, 0, 1)), m = clamp((e - 0.35) / 0.5, 0, 1), d = clamp((e - 0.6) / 0.25, 0, 1);
    c.globalAlpha = clamp(e * 3, 0, 1); nib(c, GOLD, 3); c.beginPath(); c.arc(IX[k], IY, 17, 0, TAU); c.stroke();
    c.save(); c.beginPath(); c.rect(SX, SY, SW, SH); c.clip();
    c.globalAlpha = g;
    var P = figure(c, k !== 'baby');
    var lit = k === 'purpose' ? m > 0.02 : m > 0.92;
    brainShape(c, P, lit ? (k === 'purpose' ? GOLD : '#c8a860') : DIM);
    nib(c, NERVE, 3); sline(c, P.neck[0], P.neck[1], P.cord[0], P.cord[1]);
    var H = P.hand, E = P.elbow, S = P.shoulder, M = P.mid;
    if (k === 'purpose') {
      /* from the brain, down the cord and out to the arm */
      part(c, [P.head[0], P.head[1] + 2, P.neck[0], P.neck[1], M[0], M[1], S[0], S[1], E[0], E[1], H[0], H[1]], m * 1.1, GOLD, 3.5);
      if (m >= 0.9) { var wv = Math.sin(t * 6) * 6; c.fillStyle = GOLD; circ(c, H[0] + 4 + wv * 0.4, H[1] - 10 + wv, 6); }
    } else {
      /* the hand feels it; in to the cord and straight back out, two
         lines side by side, and only then up to the brain */
      c.fillStyle = '#ff6a3a'; circ(c, H[0] + 6, H[1] + 2, 5);
      var inn = [H[0], H[1] + 3, E[0], E[1] + 3, S[0], S[1] + 3, M[0] + 2, M[1] + 3];
      var out = [M[0] + 2, M[1] - 3, S[0], S[1] - 3, E[0], E[1] - 3, H[0], H[1] - 3];
      part(c, inn, m * 2.2, GOLD, 3);
      if (m > 0.45) part(c, out, (m - 0.45) * 2.4, GOLD, 3);
      if (m > 0.85) part(c, [M[0], M[1], P.neck[0], P.neck[1]], (m - 0.85) * 6.6, 'rgba(255,216,74,0.55)', 2.5);
      if (k === 'baby') {
        /* the months it lasts, fading along a bar */
        var bg = c.createLinearGradient(236, 0, 380, 0); bg.addColorStop(0, GOLD); bg.addColorStop(1, 'rgba(255,216,74,0)');
        c.fillStyle = bg; GG.dr.qbox(c, 236, 254, 144 * clamp(m * 1.3, 0, 1), 9, 4); c.fill();
        nib(c, 'rgba(255,255,255,0.5)', 1.5); for (var i = 0; i <= 7; i++) sline(c, 236 + i * 20, 252, 236 + i * 20, 266);
      }
    }
    c.restore();
    c.globalAlpha = d;
    c.font = '800 15px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
    c.fillStyle = GOLD; c.fillText(SAY[k], 308, 288);
    c.fillStyle = '#eef0ff'; c.fillText(kindOf(k).name, 308, 122);
    c.globalAlpha = 1;
  }
  var SAY = { reflex: 'quick, no thinking', baby: 'goes as babies grow', purpose: 'you decide to do it' };

  /* the key at the side: the three signs */
  function icon(c, id, x, y) {
    rect(c, BG, x - 16, y - 16, 32, 32);
    sign(c, id, x, y);
  }
  var effect = GG.dr.keyFx('Which one?', KINDS, icon);

  /* ------------------------------------------------------------------ */
  var SET = GG.Reflexes = GG.dr.kit('reflexes', CARDS, KINDS, QS, RUN, HOLD, PER_DAY), order = SET.order, cardOf = SET.cardOf, kindOf = SET.kindOf;
  GG.pickTable(SET, {
    key: 'reflexes', pre: 'ry', per: PER_DAY, order: order, qs: QS, facts: GG.REFLEX_FACTS, next: 'nextCard',
    intro: 'A reflex is a quick movement your body makes without thinking, and it stays all your life. Newborn babies have some reflexes of their own, which go away as they grow. Other things you do on purpose, because you decide to.',
    q: 'Reflex, baby reflex or on purpose?',
    run: 'Watch the message go\u2026', more: 'And a question about reflexes:',
    at: 'the reflex board'
  });
  GG.tableBase(SET, { label: ['REFLEXES', 'reflex board'], prompt: ['Tap to sort reflexes from things done on purpose', 'Tap to look at today\u2019s reflex cards'], spot: [221, 300, -1180, 13, true, 2], key: 'reflexes', pre: 'ry', hint: 'Near here there is a reflex board. Is each card about a reflex, a baby reflex, or something done on purpose?', wait: WAIT, qs: QS, cw: CW, ch: CH,
    /* a little dark board on a stand, with a child's outline on it. Painted once */
    sprite: [50, 54, function (c) {
      GG.dr.stand(c);
      c.fillStyle = '#1a1c28'; c.fillRect(-18, -46, 36, 30);
      c.fillStyle = '#f0a8c0'; circ(c, 0, -38, 5);
      nib(c, '#ffd84a', 2); sline(c, 0, -33, 0, -20); sline(c, 0, -28, 8, -22);
    }], draw: ['ry-stage', GG.dr.scene(SET, 'screen-reflexes', BG, '#eef0ff', '#f6f8ff', '#eef0ff', paintThing, board, label, SAY), effect, cardOf, order, kindOf, RUN, HOLD, 508, true] });
})(window.GG = window.GG || {});
