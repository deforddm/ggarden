/* Guin's Garden - v1.218: Outer, middle or inner ear?

   An ear model: an ear cut open from the side, with the flap she can see
   on the left, the way in, the three tiny bones and the snail-shaped
   cochlea with its balance tubes on the right. Each day three cards come
   up, one at a time, out of twelve, each telling about one part of the
   ear, and she says where it is: the outer ear, the middle ear or the
   inner ear. Then that part of the ear glows while a sound runs in along
   the ear canal, across the tiny bones and round the cochlea to the
   nerve (or, for the balance cards, the fluid runs round the tubes).
   Every fact was checked (December 2026):
   - National Institute on Deafness and Other Communication Disorders
     (NIH), "How Do We Hear?": sound waves enter the outer ear and travel
     through a narrow passageway called the ear canal, which leads to the
     eardrum; the eardrum vibrates from the incoming sound waves and sends
     these vibrations to three tiny bones in the middle ear, called the
     malleus, incus and stapes; the bones in the middle ear amplify, or
     increase, the sound vibrations and send them to the cochlea, a
     snail-shaped structure filled with fluid, in the inner ear; the fluid
     ripples and a travelling wave forms; hair cells ride the wave and
     make an electrical signal; the auditory nerve carries this signal to
     the brain, which turns it into a sound that we recognise and
     understand.
   - Nemours KidsHealth, "Your Ears": the outer ear is made up of the
     pinna, also called the auricle (OR-ih-kul), and the ear canal; the
     pinna is the part you see on the side of your head, made of tough
     cartilage covered by skin; its main job is to gather sounds and
     funnel them to the ear canal; glands in the skin lining the ear canal
     make earwax, which protects the canal by cleaning out dirt and
     helping to prevent infections; the eardrum is a thin piece of tissue
     stretched tight across the ear canal; sounds hit the eardrum and make
     it move, which leads to vibrations of three very small bones in the
     middle ear: the malleus (hammer), attached to the eardrum, the incus
     (IN-kus, anvil) and the stapes (STAY-peez, stirrup), the smallest bone
     in the body; the inner ear includes the cochlea (KOH-klee-uh) and the
     semicircular canals; the cochlea changes the vibrations into nerve
     signals, which travel to the brain along the cochlear nerve, also
     known as the auditory nerve; the semicircular canals look like three
     tiny connected tubes, filled with fluid and lined with tiny hairs;
     when your head moves, the fluid sloshes around, moving the hairs,
     which send signals to the brain, and the brain helps keep you
     balanced.
   Sparkles: 1 for each day's three, 1 more when all three were right, and
   1 for each of eight questions answered (one a day, after the three).
   Saved: Save.data.earparts = { days, right (days with all three right),
   best, day, got (that day's answers: card id -> kind id), gotDay, q,
   qDay, qId, hinted }. */
(function (GG) {
  'use strict';
  var label = GG.dr.pillFn('rgba(52,36,40,0.76)');
  var rect = GG.dr.rect, nib = GG.dr.nib, sline = GG.dr.sline;
  var clamp = GG.dr.clamp, ease = GG.dr.ease, circ = GG.dr.circ, ell = GG.dr.ell;
  var TAU = Math.PI * 2;
  var WAIT = 4395;
  var CW = 600, CH = 400;
  var PER_DAY = 3;
  var KINDS = [
    { id: 'outer', name: 'Outer ear', short: 'Outer', secret: 'Flap and ear canal' },
    { id: 'middle', name: 'Middle ear', short: 'Middle', secret: 'Three tiny bones' },
    { id: 'inner', name: 'Inner ear', short: 'Inner', secret: 'Snail and balance' }
  ];
  var CARDS = [
    { id: 'flap', k: 'outer', name: 'The part you see', ask: 'The curved flap of cartilage and skin you can see on the side of your head.',
      says: 'Outer ear! It is the pinna, also called the auricle, said OR-ih-kul. It is made of tough cartilage covered by skin.' },
    { id: 'gather', k: 'outer', name: 'Catching sounds', ask: 'The part whose main job is to gather sounds and funnel them into your ear.',
      says: 'Outer ear! The pinna gathers sounds and funnels them into the ear canal.' },
    { id: 'canal', k: 'outer', name: 'The way in', ask: 'The narrow passageway that sound travels along to reach the eardrum.',
      says: 'Outer ear! The ear canal leads in to the eardrum.' },
    { id: 'wax', k: 'outer', name: 'Earwax', ask: 'Where earwax is made, which cleans out dirt and helps to stop infections.',
      says: 'Outer ear! Glands in the skin lining the ear canal make earwax.' },
    { id: 'bones', k: 'middle', name: 'Three tiny bones', ask: 'Three tiny bones that the eardrum passes its vibrations on to.',
      says: 'Middle ear! The eardrum sends its vibrations to the three tiny bones of the middle ear.' },
    { id: 'louder', k: 'middle', name: 'Making it bigger', ask: 'Where the vibrations are made bigger before they go on to the cochlea.',
      says: 'Middle ear! Its three bones amplify the vibrations, which means they make them bigger, and send them on to the cochlea.' },
    { id: 'stirrup', k: 'middle', name: 'The smallest bone', ask: 'The home of the stapes, or stirrup, the smallest bone in your body.',
      says: 'Middle ear! The stapes, said STAY-peez, is the smallest bone in your body.' },
    { id: 'hammer', k: 'middle', name: 'The hammer', ask: 'The home of the malleus, or hammer, a tiny bone attached to the eardrum.',
      says: 'Middle ear! The malleus, or hammer, is attached to the eardrum.' },
    { id: 'snail', k: 'inner', name: 'Shaped like a snail', ask: 'A snail-shaped part filled with fluid.',
      says: 'Inner ear! The cochlea, said KOH-klee-uh, is shaped like a snail and filled with fluid.' },
    { id: 'hairs', k: 'inner', name: 'Hair cells', ask: 'Where tiny hair cells ride a wave in the fluid and make electrical signals.',
      says: 'Inner ear! The hair cells in the cochlea make electrical signals, and the auditory nerve carries them to the brain.' },
    { id: 'balance', k: 'inner', name: 'Keeping your balance', ask: 'Three tiny connected tubes that help you keep your balance.',
      says: 'Inner ear! The semicircular canals help you keep your balance.' },
    { id: 'slosh', k: 'inner', name: 'Sloshing fluid', ask: 'Tubes filled with fluid that sloshes around when your head moves.',
      says: 'Inner ear! When your head moves, the fluid in the semicircular canals sloshes around and moves tiny hairs, which send signals to your brain.' }
  ];
  var RUN = 3.4, HOLD = 2.4;
  var QS = [
    { id: 'pinna', q: 'What is the part of the ear you can see on the side of your head called?',
      opts: ['The pinna', 'The cochlea', 'The stapes'], right: 0,
      why: 'The part you can see is the pinna, also called the auricle.' },
    { id: 'three', q: 'How many tiny bones are in the middle ear?',
      opts: ['Three', 'Twelve', 'One'], right: 0,
      why: 'There are three: the malleus, the incus and the stapes.' },
    { id: 'smallest', q: 'Which is the smallest bone in your body?',
      opts: ['The stapes, or stirrup', 'The thigh bone', 'A rib'], right: 0,
      why: 'The stapes, in the middle ear, is the smallest bone in your body.' },
    { id: 'shape', q: 'What shape is the cochlea?',
      opts: ['Snail-shaped', 'Star-shaped', 'Shaped like a cube'], right: 0,
      why: 'The cochlea is shaped like a snail, and it is filled with fluid.' },
    { id: 'nerve', q: 'What carries the signals from the cochlea to the brain?',
      opts: ['The auditory nerve', 'The ear canal', 'Earwax'], right: 0,
      why: 'The auditory nerve, also called the cochlear nerve, carries the signals to the brain.' },
    { id: 'wax', q: 'What does earwax do?',
      opts: ['Cleans out dirt and helps stop infections', 'Makes sounds louder', 'Turns sound into signals'], right: 0,
      why: 'Earwax protects the ear canal by cleaning out dirt and helping to prevent infections.' },
    { id: 'balance', q: 'What do the semicircular canals help you do?',
      opts: ['Keep your balance', 'See colours in the dark', 'Smell'], right: 0,
      why: 'The semicircular canals in the inner ear help you keep your balance.' },
    { id: 'brain', q: 'Which part turns the signals into sounds we recognise?',
      opts: ['The brain', 'The pinna', 'The eardrum'], right: 0,
      why: 'The brain turns the signals into sounds that we recognise and understand.' }
  ];
  GG.EAR_PART_FACTS = [
    'The outer ear is the pinna, the part you can see on the side of your head, and the ear canal.',
    'The pinna, also called the auricle, is made of tough cartilage covered by skin. It gathers sounds and funnels them into the ear canal.',
    'Glands in the skin lining the ear canal make earwax, which cleans out dirt and helps to prevent infections.',
    'Sound travels along the ear canal to the eardrum, a thin piece of tissue stretched tight across it, and makes it vibrate.',
    'The eardrum sends its vibrations to three tiny bones in the middle ear: the malleus (hammer), the incus (anvil) and the stapes (stirrup).',
    'The stapes, said STAY-peez, is the smallest bone in your body.',
    'The middle ear bones make the vibrations bigger and send them on to the cochlea in the inner ear.',
    'The cochlea, said KOH-klee-uh, is shaped like a snail and filled with fluid. Tiny hair cells inside it make electrical signals.',
    'The auditory nerve carries the signals to the brain, which turns them into sounds that we recognise and understand.',
    'The semicircular canals in the inner ear are three tiny connected tubes filled with fluid. They help you keep your balance.'
  ];
  var cardOf = GG.dr.finder(CARDS);
  var kindOf = GG.dr.finder(KINDS, true);
  function order() { return GG.dr.dayPick('earparts', CARDS, PER_DAY, 'k'); }

  /* ---------- the pieces ---------- */
  var GLOW = '#f0b030', SKIN = '#eec4a8', EDGE = '#a87a5c', BONE = '#f6f0e2', BEDGE = '#8a7a60', PINK = '#e8a89a';
  var CX = 304, CY = 232;
  /* the cochlea's spiral: from its outer edge, 2.4 turns in */
  function spiralAt(f) { var a = -0.4 + f * 2.4 * TAU, r = 26 - 21 * f; return [CX + Math.cos(a) * r, CY + Math.sin(a) * r]; }
  /* the three balance tubes: middle, half-widths, turn */
  var LOOPS = [[280, 150, 13, 22, -0.25], [310, 146, 20, 12, 0.15], [300, 176, 15, 9, -0.6]];
  /* the parts of the ear; k: the colour, or the glow */
  var PARTS = {
    pinna: function (c, k) {
      c.beginPath(); c.moveTo(104, 116); c.quadraticCurveTo(30, 98, 30, 172); c.quadraticCurveTo(30, 238, 64, 262);
      c.quadraticCurveTo(78, 286, 104, 280); c.closePath();
      if (!k) { c.fillStyle = SKIN; c.fill(); }
      nib(c, k || EDGE, k ? 5 : 2); c.stroke();
      nib(c, k || 'rgba(168,122,92,0.6)', k ? 4 : 2); c.beginPath(); c.moveTo(92, 128); c.quadraticCurveTo(50, 124, 50, 172); c.quadraticCurveTo(50, 214, 76, 236); c.stroke();
    },
    canal: function (c, k) {
      if (!k) { c.fillStyle = '#f6f2ee'; c.beginPath(); c.moveTo(96, 188); c.lineTo(206, 180); c.lineTo(210, 222); c.lineTo(96, 214); c.closePath(); c.fill(); }
      nib(c, k || EDGE, k ? 4 : 2); sline(c, 96, 188, 206, 180); sline(c, 96, 214, 210, 222);
    },
    drum: function (c, k) { nib(c, k || '#c06a5a', 3); sline(c, 206, 180, 210, 222); },
    cavity: function (c, k) {
      if (!k) { c.fillStyle = '#e6edf6'; c.beginPath(); c.roundRect ? c.roundRect(210, 162, 54, 76, 14) : c.rect(210, 162, 54, 76); c.fill(); }
      nib(c, k || '#b0a48c', k ? 4 : 1.5); c.beginPath(); c.roundRect ? c.roundRect(210, 162, 54, 76, 14) : c.rect(210, 162, 54, 76); c.stroke();
    },
    malleus: function (c, k) {
      nib(c, k || BEDGE, 7); c.lineCap = 'round'; sline(c, 211, 204, 224, 178);
      nib(c, k || BONE, 4); sline(c, 211, 204, 224, 178);
      c.fillStyle = k || BONE; circ(c, 227, 175, 6); nib(c, k || BEDGE, 1.5); c.beginPath(); c.arc(227, 175, 6, 0, TAU); c.stroke();
    },
    incus: function (c, k) {
      c.fillStyle = k || BONE; circ(c, 238, 178, 5.5); nib(c, k || BEDGE, 1.5); c.beginPath(); c.arc(238, 178, 5.5, 0, TAU); c.stroke();
      nib(c, k || BEDGE, 6); c.lineCap = 'round'; sline(c, 239, 181, 243, 200);
      nib(c, k || BONE, 3); sline(c, 239, 181, 243, 200);
    },
    stapes: function (c, k) {
      nib(c, k || BEDGE, k ? 4 : 2.5); c.lineCap = 'round';
      c.beginPath(); c.moveTo(245, 200); c.quadraticCurveTo(254, 189, 263, 193); c.stroke();
      c.beginPath(); c.moveTo(245, 202); c.quadraticCurveTo(254, 213, 263, 209); c.stroke();
      nib(c, k || BEDGE, 4); sline(c, 263, 190, 263, 212);
    },
    vestibule: function (c, k) { c.fillStyle = k || PINK; ell(c, 278, 202, 13, 15); },
    loops: function (c, k) {
      nib(c, k || PINK, k ? 7 : 5);
      for (var i = 0; i < 3; i++) { var L = LOOPS[i]; c.beginPath(); c.ellipse(L[0], L[1], L[2], L[3], L[4], 0, TAU); c.stroke(); }
    },
    cochlea: function (c, k) {
      if (!k) { c.fillStyle = '#f8e2da'; circ(c, CX, CY, 31); }
      nib(c, k || '#c8786a', k ? 6 : 4); c.lineCap = 'round'; c.beginPath();
      for (var j = 0; j <= 60; j++) { var P = spiralAt(j / 60); if (j) c.lineTo(P[0], P[1]); else c.moveTo(P[0], P[1]); }
      c.stroke();
    },
    nerve: function (c, k) { nib(c, k || '#e8c878', 12); c.lineCap = 'butt'; sline(c, 330, 240, 398, 266); }
  };
  /* which parts glow for each part of the ear, and which card shows which part most */
  var ZONE = { outer: ['pinna', 'canal'], middle: ['cavity', 'malleus', 'incus', 'stapes'], inner: ['vestibule', 'loops', 'cochlea'] };
  var FOCUS = { flap: ['pinna'], gather: ['pinna'], canal: ['canal'], wax: ['canal'], bones: ['malleus', 'incus', 'stapes'],
    louder: ['malleus', 'incus', 'stapes'], stirrup: ['stapes'], hammer: ['malleus'], snail: ['cochlea'], hairs: ['cochlea', 'nerve'],
    balance: ['loops'], slosh: ['loops'] };
  /* the still ear: the head around it, then every part */
  function paintEar(c) {
    c.fillStyle = '#f2dcc8'; c.beginPath(); c.roundRect ? c.roundRect(92, 106, 314, 186, 18) : c.rect(92, 106, 314, 186); c.fill();
    c.fillStyle = '#ece2d0'; ell(c, 306, 204, 96, 82);
    PARTS.nerve(c);
    PARTS.canal(c); PARTS.cavity(c); PARTS.drum(c);
    PARTS.vestibule(c); PARTS.loops(c); PARTS.cochlea(c);
    PARTS.malleus(c); PARTS.incus(c); PARTS.stapes(c);
    PARTS.pinna(c);
  }
  /* the way a sound goes: in along the canal, across the bones, round the
     cochlea and out along the nerve; f runs 0 to 1 */
  function soundAt(f) {
    if (f < 0.36) { var a = f / 0.36; return [64 + 142 * a, 201]; }
    if (f < 0.52) { var b = (f - 0.36) / 0.16; return [212 + 52 * b, 196 + 4 * b]; }
    if (f < 0.84) return spiralAt((f - 0.52) / 0.32);
    var d = (f - 0.84) / 0.16; return [330 + 68 * d, 240 + 26 * d];
  }

  /* draws a card's picture; t is the time into the run (0 before) */
  function scene(c, C, t, play) {
    GG.dr.frame(c, '#2a1e22', '#e4d6d0', true);
    var e = play ? ease(clamp((t - 0.4) / 1.1, 0, 1)) : 0, g = play ? 0.6 + 0.4 * Math.sin(t * 6) : 0, i, j, Z, F;
    GG.dr.backdrop(c, '#f6f2f0', '#ece4e0');
    GG.dr.still(c, 'screen-earparts', 'ear', '', EA._dpr || 1, 16, 96, 394, 204, paintEar);
    if (e > 0) {
      /* the part of the ear glows, and the card's own part most */
      c.save(); Z = ZONE[C.k]; F = FOCUS[C.id] || [];
      c.globalAlpha = e * g * 0.7; for (i = 0; i < Z.length; i++) PARTS[Z[i]](c, GLOW);
      c.globalAlpha = e; for (i = 0; i < F.length; i++) PARTS[F[i]](c, GLOW);
      c.restore();
      c.fillStyle = '#e0602a';
      if (C.id === 'balance' || C.id === 'slosh') {
        /* the fluid runs round the balance tubes */
        for (i = 0; i < 3; i++) for (j = 0; j < 2; j++) {
          var L = LOOPS[i], a = t * 1.6 + j * Math.PI + i, ca = Math.cos(L[4]), sa = Math.sin(L[4]), x = Math.cos(a) * L[2], y = Math.sin(a) * L[3];
          circ(c, L[0] + x * ca - y * sa, L[1] + x * sa + y * ca, 3.5);
        }
      } else {
        /* a sound runs in along the canal, over the bones, round the cochlea and on along the nerve */
        for (j = 0; j < 3; j++) { var P = soundAt((t * 0.32 + j / 3) % 1); circ(c, P[0], P[1], 4); }
      }
    }
    if (play) GG.dr.lateLabel(c, label, t, 'the ' + kindOf(C.k).name.toLowerCase(), 250, 316);
    c.restore();
  }

  /* the key at the side: a little drawing of each part */
  function icon(c, id, x, y) {
    c.save();
    rect(c, '#f8f4f2', x - 16, y - 16, 32, 32);
    if (id === 'outer') {
      c.fillStyle = SKIN; c.beginPath(); c.moveTo(x + 6, y - 13); c.quadraticCurveTo(x - 14, y - 14, x - 12, y); c.quadraticCurveTo(x - 10, y + 12, x + 6, y + 13); c.closePath(); c.fill();
      nib(c, EDGE, 1.5); c.stroke();
    } else if (id === 'middle') {
      nib(c, BEDGE, 3); c.lineCap = 'round'; sline(c, x - 10, y + 8, x - 4, y - 6); sline(c, x, y - 6, x + 2, y + 6);
      c.beginPath(); c.moveTo(x + 4, y + 2); c.quadraticCurveTo(x + 9, y - 4, x + 12, y); c.stroke();
    } else {
      nib(c, '#c8786a', 2.5); c.beginPath();
      for (var j = 0; j <= 30; j++) { var a = j / 30 * 2.2 * TAU, r = 12 - 10 * j / 30; if (j) c.lineTo(x + Math.cos(a) * r, y + Math.sin(a) * r); else c.moveTo(x + r, y); }
      c.stroke();
    }
    c.restore();
  }
  var effect = GG.dr.keyFx('Where is it?', KINDS, icon);

  /* ------------------------------------------------------------------ */
  var EA = GG.EarParts = {
    CARDS: CARDS, KINDS: KINDS, QS: QS, RUN: RUN, HOLD: HOLD, PER_DAY: PER_DAY,
    order: order
  };
  GG.pickTable(EA, {
    key: 'earparts', pre: 'ea', per: PER_DAY, order: order, qs: QS, facts: GG.EAR_PART_FACTS, next: 'nextCard',
    intro: 'Your ear has three parts. The outer ear catches sounds, the middle ear passes them on with three tiny bones, and the inner ear turns them into signals for your brain and helps you balance.',
    q: 'Is it in the outer ear, the middle ear or the inner ear?',
    run: 'Watch the sound go through the ear\u2026', more: 'And a question about ears:',
    at: 'the ear model'
  });
  GG.tableBase(EA, { label: ['EARS', 'ear model'], prompt: ['Tap to find out how your ears work', 'Tap to look at today\u2019s ear cards'], spot: [145, 1180, -300, 5, true, 2], key: 'earparts', pre: 'ea', hint: 'Near here there is an ear model. Is each part in the outer, middle or inner ear?', wait: WAIT, qs: QS, cw: CW, ch: CH,
    /* a pink ear on a stand. Painted once */
    sprite: [50, 54, function (c) {
      GG.dr.stand(c);
      c.fillStyle = '#f4f6fa'; c.fillRect(-16, -46, 32, 32);
      c.fillStyle = '#eec4a8'; c.beginPath(); c.moveTo(4, -43); c.quadraticCurveTo(-14, -44, -12, -30); c.quadraticCurveTo(-10, -18, 4, -17); c.closePath(); c.fill();
      c.strokeStyle = '#a87a5c'; c.lineWidth = 1.5; c.stroke();
      c.strokeStyle = '#c8786a'; c.lineWidth = 2; c.beginPath(); c.arc(9, -30, 4, 0, Math.PI * 1.6); c.stroke();
    }], draw: ['ea-stage', scene, effect, cardOf, order, kindOf, RUN, HOLD, 508, true] });
})(window.GG = window.GG || {});
