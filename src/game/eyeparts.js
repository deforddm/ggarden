/* Guin's Garden - v1.217: Cornea, iris, lens or retina?

   An eye model: the front of an eye beside an eye cut in half from the
   side, with light coming in from the left. Each day three cards come up,
   one at a time, out of twelve, each telling what one part of the eye is
   like or does, and she says which part: the cornea, the iris, the lens
   or the retina. Then that part glows on the cut-away eye while the light
   passes through it to the back of the eye and on to the brain.
   Every fact was checked (December 2026):
   - National Eye Institute, "How the Eyes Work": light passes first
     through the cornea, the clear front layer of the eye, which is shaped
     like a dome and bends light to help the eye focus; some of the light
     enters through an opening called the pupil, and the iris, the
     coloured part of the eye, controls how much light the pupil lets in;
     the lens, a clear inner part, works with the cornea to focus light
     correctly on the retina; the retina is a light-sensitive layer of
     tissue at the back of the eye, where cells called photoreceptors turn
     light into electrical signals; the signals travel through the optic
     nerve to the brain, which turns them into the images you see.
   - National Eye Institute, NEI for Kids, "Parts of the Eye": the cornea
     (KOR-nee-uh) is the clear dome covering the front of the eye; the
     iris is the coloured part and adjusts the size of the pupil
     (PYOO-pul), the opening at its centre; the lens is behind the iris
     and lets the eye focus on both far and near objects; the retina
     (REH-tin-uh) lines the back of the eyeball; the optic nerve is a
     bundle of more than 1 million nerve fibres; the sclera (SKLEH-ruh) is
     the white outer coating; vision depends on your brain as much as on
     your eyes.
   Sparkles: 1 for each day's three, 1 more when all three were right, and
   1 for each of eight questions answered (one a day, after the three).
   Saved: Save.data.eyeparts = { days, right (days with all three right),
   best, day, got (that day's answers: card id -> kind id), gotDay, q,
   qDay, qId, hinted }. */
(function (GG) {
  'use strict';
  var label = GG.dr.pillFn('rgba(30,36,52,0.76)');
  var rect = GG.dr.rect, nib = GG.dr.nib, sline = GG.dr.sline;
  var clamp = GG.dr.clamp, ease = GG.dr.ease, circ = GG.dr.circ, ell = GG.dr.ell;
  var TAU = Math.PI * 2;
  var WAIT = 4365;
  var CW = 600, CH = 400;
  var PER_DAY = 3;
  var KINDS = [
    { id: 'cornea', name: 'Cornea', short: 'Cornea', secret: 'Clear dome at the front' },
    { id: 'iris', name: 'Iris', short: 'Iris', secret: 'The coloured part' },
    { id: 'lens', name: 'Lens', short: 'Lens', secret: 'Focuses far and near' },
    { id: 'retina', name: 'Retina', short: 'Retina', secret: 'Lines the back' }
  ];
  var CARDS = [
    { id: 'dome', k: 'cornea', name: 'A clear dome', ask: 'The clear dome covering the very front of your eye.',
      says: 'Cornea! The cornea, said KOR-nee-uh, is the clear dome at the front of the eye.' },
    { id: 'first', k: 'cornea', name: 'Light\u2019s first stop', ask: 'The first part that light passes through as it comes into your eye.',
      says: 'Cornea! Light passes through the cornea first.' },
    { id: 'bend', k: 'cornea', name: 'Bending light', ask: 'A clear, dome-shaped front layer that bends light to help your eye focus.',
      says: 'Cornea! Its dome shape bends the light, helping your eye to focus.' },
    { id: 'colour', k: 'iris', name: 'The coloured part', ask: 'The coloured part of your eye, the ring you see round the dark middle.',
      says: 'Iris! The iris is the coloured part of the eye.' },
    { id: 'amount', k: 'iris', name: 'How much light', ask: 'The part that controls how much light gets into your eye.',
      says: 'Iris! The iris controls how much light the pupil lets in.' },
    { id: 'size', k: 'iris', name: 'Bigger or smaller', ask: 'The part that makes the pupil, the dark opening in the middle, bigger or smaller.',
      says: 'Iris! The iris changes the size of the pupil, said PYOO-pul.' },
    { id: 'behind', k: 'lens', name: 'Behind the iris', ask: 'A clear part of the eye, just behind the iris.',
      says: 'Lens! The lens sits behind the iris and helps focus light on the back of the eye.' },
    { id: 'nearfar', k: 'lens', name: 'Far and near', ask: 'The part that lets your eye focus on things far away and close up.',
      says: 'Lens! The lens lets your eye focus on both far and near things.' },
    { id: 'team', k: 'lens', name: 'Working together', ask: 'The clear part inside that works with the cornea to focus light correctly.',
      says: 'Lens! The lens and the cornea work together to focus the light.' },
    { id: 'back', k: 'retina', name: 'At the back', ask: 'A thin, light-sensitive layer lining the back of the eyeball.',
      says: 'Retina! The retina, said REH-tin-uh, lines the back of the eye.' },
    { id: 'cells', k: 'retina', name: 'Light into signals', ask: 'Where special cells called photoreceptors turn light into electrical signals.',
      says: 'Retina! Its photoreceptor cells turn light into electrical signals.' },
    { id: 'nerve', k: 'retina', name: 'Signals to the brain', ask: 'The layer that sends its signals along the optic nerve to the brain.',
      says: 'Retina! Its signals travel along the optic nerve, and the brain turns them into pictures.' }
  ];
  var RUN = 3.4, HOLD = 2.4;
  var QS = [
    { id: 'first', q: 'Which part does light pass through first?',
      opts: ['The cornea', 'The retina', 'The optic nerve'], right: 0,
      why: 'Light passes first through the cornea, the clear dome at the front.' },
    { id: 'pupil', q: 'What is the pupil?',
      opts: ['The opening in the middle of the iris', 'The white part of the eye', 'A part of the brain'], right: 0,
      why: 'The pupil is the opening in the middle of the iris, and the iris changes its size.' },
    { id: 'sclera', q: 'What is the white outer coating of the eye called?',
      opts: ['The sclera', 'The cornea', 'The retina'], right: 0,
      why: 'The white outer coating is the sclera, said SKLEH-ruh.' },
    { id: 'nerve', q: 'What carries messages from the eye to the brain?',
      opts: ['The optic nerve', 'The eyelashes', 'The pupil'], right: 0,
      why: 'The optic nerve carries the signals from the retina to the brain.' },
    { id: 'fibres', q: 'About how many nerve fibres are in the optic nerve?',
      opts: ['More than 1 million', 'About a hundred and fifty', 'Just twelve'], right: 0,
      why: 'The optic nerve is a bundle of more than a million nerve fibres.' },
    { id: 'brain', q: 'Which part turns the signals into the pictures you see?',
      opts: ['The brain', 'The lens', 'The cornea'], right: 0,
      why: 'The brain turns the signals into pictures, so seeing depends on your brain as much as your eyes.' },
    { id: 'iris', q: 'What does the iris do?',
      opts: ['Controls how much light gets in', 'Makes tears', 'Turns light into signals'], right: 0,
      why: 'The iris controls how much light the pupil lets in.' },
    { id: 'focus', q: 'Which two parts work together to focus light?',
      opts: ['Cornea and lens', 'Iris and eyelid', 'Retina and nerve'], right: 0,
      why: 'The cornea and the lens work together to focus light on the retina.' }
  ];
  GG.EYE_PART_FACTS = [
    'Light comes into your eye through the cornea, the clear dome at the front, said KOR-nee-uh.',
    'The cornea is shaped like a dome, and it bends light to help the eye focus.',
    'The iris is the coloured part of the eye. It controls how much light gets in.',
    'The pupil, said PYOO-pul, is the opening in the middle of the iris. The iris changes its size.',
    'The lens is a clear part behind the iris. It lets your eye focus on things far away and close up.',
    'The lens and the cornea work together to focus light on the retina.',
    'The retina, said REH-tin-uh, lines the back of the eye. Its photoreceptor cells turn light into electrical signals.',
    'The signals travel along the optic nerve, a bundle of more than a million nerve fibres, to the brain.',
    'The brain turns the signals into the pictures you see, so seeing depends on your brain as much as on your eyes.',
    'The white outer coating of the eye is the sclera, said SKLEH-ruh.'
  ];
  var cardOf = GG.dr.finder(CARDS);
  var kindOf = GG.dr.finder(KINDS, true);
  function order() { return GG.dr.dayPick('eyeparts', CARDS, PER_DAY, 'k'); }

  /* ---------- the pieces ---------- */
  var FX = 96, FY = 190, SX = 300, SY = 190, R = 76, IRIS = '#4a82b8', GLOW = '#f0b030';
  var FRONT = SX - R;
  /* the parts of the cut-away eye; k: the colour, or the glow */
  var PARTS = {
    cornea: function (c, k) {
      c.fillStyle = k || 'rgba(190,224,248,0.75)'; c.beginPath(); c.arc(FRONT + 18, SY, 36, Math.PI * 0.68, Math.PI * 1.32); c.closePath(); c.fill();
      nib(c, k || '#7aa8d0', k ? 4 : 2); c.beginPath(); c.arc(FRONT + 18, SY, 36, Math.PI * 0.68, Math.PI * 1.32); c.stroke();
    },
    iris: function (c, k) {
      nib(c, k || IRIS, 6); c.lineCap = 'round';
      sline(c, FRONT + 10, SY - 36, FRONT + 10, SY - 13); sline(c, FRONT + 10, SY + 13, FRONT + 10, SY + 36);
    },
    lens: function (c, k) {
      c.fillStyle = k || '#eef4fa'; ell(c, FRONT + 26, SY, 10, 24);
      nib(c, k ? '#c88a20' : '#9ab0c8', 2); c.beginPath(); c.ellipse(FRONT + 26, SY, 10, 24, 0, 0, TAU); c.stroke();
    },
    retina: function (c, k) {
      nib(c, k || '#e8807a', k ? 8 : 5); c.lineCap = 'round'; c.beginPath(); c.arc(SX, SY, R - 6, -1.15, 1.15); c.stroke();
    }
  };
  /* the still eye: the front view on the left, the cut-away on the right */
  function paintEye(c) {
    /* the front of the eye */
    c.fillStyle = '#fbf8f2'; c.beginPath(); c.moveTo(FX - 72, FY); c.quadraticCurveTo(FX, FY - 62, FX + 72, FY); c.quadraticCurveTo(FX, FY + 62, FX - 72, FY); c.fill();
    nib(c, '#8a7a6a', 3); c.stroke();
    c.fillStyle = IRIS; circ(c, FX, FY, 28);
    nib(c, '#2a4a78', 2); c.beginPath(); c.arc(FX, FY, 28, 0, TAU); c.stroke();
    for (var i = 0; i < 16; i++) { var a = i / 16 * TAU; nib(c, 'rgba(255,255,255,0.25)', 1.5); sline(c, FX + Math.cos(a) * 14, FY + Math.sin(a) * 14, FX + Math.cos(a) * 26, FY + Math.sin(a) * 26); }
    /* the cut-away: white coat, clear inside, optic nerve behind */
    nib(c, '#e8c878', 14); c.lineCap = 'butt'; sline(c, SX + R - 4, SY + 6, SX + R + 34, SY + 22);
    c.fillStyle = '#f6f2f8'; circ(c, SX, SY, R);
    nib(c, '#e4ded2', 8); c.beginPath(); c.arc(SX, SY, R - 2, 0, TAU); c.stroke();
    nib(c, '#9a8e7e', 2); c.beginPath(); c.arc(SX, SY, R + 2, 0, TAU); c.stroke();
    for (var p in PARTS) PARTS[p](c);
  }
  /* light from the left: two rays that the cornea and lens bend to one
     spot on the retina; f runs 0 to 1 along the way */
  var RAYS = [[-24], [24]];
  function rayAt(y0, f) {
    var x0 = 186, x1 = FRONT - 16, x2 = SX + R - 7, m;
    var L1 = x1 - x0, L2 = Math.hypot(x2 - x1, y0), d = f * (L1 + L2);
    if (d < L1) return [x0 + d, SY + y0];
    m = (d - L1) / L2; return [x1 + (x2 - x1) * m, SY + y0 * (1 - m)];
  }

  /* draws a card's picture; t is the time into the run (0 before) */
  function scene(c, C, t, play) {
    GG.dr.frame(c, '#1e2434', '#d6dae4', true);
    var e = play ? ease(clamp((t - 0.4) / 1.1, 0, 1)) : 0, g = play ? 0.6 + 0.4 * Math.sin(t * 6) : 0, i, j;
    GG.dr.backdrop(c, '#f0f2f8', '#e2e6ee');
    GG.dr.still(c, 'screen-eyeparts', 'eye', '', EY._dpr || 1, 16, 100, 394, 190, paintEye);
    /* the pupil grows and shrinks for the iris card that changes it */
    c.fillStyle = '#121218'; circ(c, FX, FY, C.id === 'size' && play ? 10 + 5 * Math.sin(t * 2.5) : 12);
    c.fillStyle = 'rgba(255,255,255,0.8)'; circ(c, FX + 7, FY - 8, 4);
    if (e > 0) {
      /* the part glows, on the front view too where it shows */
      c.save(); c.globalAlpha = e * g; PARTS[C.k](c, GLOW);
      if (C.k === 'iris') { nib(c, GLOW, 6); c.beginPath(); c.arc(FX, FY, 28, 0, TAU); c.stroke(); }
      if (C.k === 'cornea') { c.fillStyle = 'rgba(255,248,220,0.3)'; circ(c, FX, FY, 34); nib(c, GLOW, 3); c.beginPath(); c.arc(FX, FY, 34, 0, TAU); c.stroke(); }
      /* the optic nerve glows too for the card about the signals going to the brain */
      if (C.id === 'nerve') { nib(c, GLOW, 14); c.lineCap = 'butt'; sline(c, SX + R - 4, SY + 6, SX + R + 34, SY + 22); }
      c.restore();
      /* the light rays and spots of light running along them, then on along the optic nerve */
      nib(c, 'rgba(240,190,60,' + 0.5 * e + ')', 2);
      for (i = 0; i < 2; i++) { c.beginPath(); for (j = 0; j <= 20; j++) { var q = rayAt(RAYS[i][0], j / 20); if (j) c.lineTo(q[0], q[1]); else c.moveTo(q[0], q[1]); } c.stroke(); }
      c.fillStyle = '#f0a020';
      for (i = 0; i < 2; i++) for (j = 0; j < 3; j++) { var f = (t * 0.45 + j / 3) % 1, P = rayAt(RAYS[i][0], f); circ(c, P[0], P[1], 4); }
      var n = (t * 0.6) % 1; circ(c, SX + R - 2 + 34 * n, SY + 8 + 14 * n, 3.5);
    }
    if (play) GG.dr.lateLabel(c, label, t, 'the ' + kindOf(C.k).name.toLowerCase(), SX, 312);
    c.restore();
  }

  /* the key at the side: a little drawing of each part */
  function icon(c, id, x, y) {
    c.save();
    rect(c, '#f4f6fa', x - 16, y - 16, 32, 32);
    if (id === 'cornea') { nib(c, '#5a90c8', 4); c.beginPath(); c.arc(x + 8, y, 14, Math.PI * 0.7, Math.PI * 1.3); c.stroke(); }
    else if (id === 'iris') { c.fillStyle = IRIS; circ(c, x, y, 11); c.fillStyle = '#121218'; circ(c, x, y, 4.5); }
    else if (id === 'lens') { c.fillStyle = '#dce8f4'; ell(c, x, y, 6, 12); nib(c, '#7a98b8', 2); c.beginPath(); c.ellipse(x, y, 6, 12, 0, 0, TAU); c.stroke(); }
    else { nib(c, '#e8807a', 4); c.lineCap = 'round'; c.beginPath(); c.arc(x - 6, y, 14, -1, 1); c.stroke(); }
    c.restore();
  }
  function effect(c, C, f) {
    GG.dr.keyPanel(c, f, 'Which part?', kindOf(C.k).secret, function (e) { GG.dr.keyRows(c, e, KINDS, C.k, icon, 430, 156, 456, 528, 110, [140, 48, 44, 15, 'short', 1]); });
  }

  /* ------------------------------------------------------------------ */
  var EY = GG.EyeParts = {
    CARDS: CARDS, KINDS: KINDS, QS: QS, RUN: RUN, HOLD: HOLD, PER_DAY: PER_DAY,
    order: order
  };
  GG.pickTable(EY, {
    key: 'eyeparts', pre: 'ey', per: PER_DAY, order: order, qs: QS, facts: GG.EYE_PART_FACTS, next: 'nextCard',
    intro: 'Light comes into your eye from the front and travels to the back, where your eye turns it into signals for your brain. Each part has its own job.',
    q: 'Is it the cornea, the iris, the lens or the retina?',
    run: 'Watch the light go through the eye\u2026', more: 'And a question about eyes:',
    at: 'the eye model'
  });
  GG.tableBase(EY, { label: ['EYES', 'eye model'], prompt: ['Tap to find out how your eyes work', 'Tap to look at today\u2019s eye cards'], spot: [144, -300, -1180, 5, true, 2], key: 'eyeparts', pre: 'ey', hint: 'Near here there is an eye model. Which part of the eye does each card tell about?', wait: WAIT, qs: QS, cw: CW, ch: CH,
    /* a big blue eye on a stand. Painted once */
    sprite: [50, 54, function (c) {
      GG.dr.stand(c);
      c.fillStyle = '#fbf8f2'; c.beginPath(); c.moveTo(-15, -30); c.quadraticCurveTo(0, -46, 15, -30); c.quadraticCurveTo(0, -14, -15, -30); c.fill();
      c.strokeStyle = '#6a5a4a'; c.lineWidth = 1.5; c.stroke();
      c.fillStyle = '#4a82b8'; c.beginPath(); c.arc(0, -30, 6, 0, Math.PI * 2); c.fill();
      c.fillStyle = '#121218'; c.beginPath(); c.arc(0, -30, 2.5, 0, Math.PI * 2); c.fill();
    }], draw: ['ey-stage', scene, effect, cardOf, order, kindOf, RUN, HOLD, 508, true] });
})(window.GG = window.GG || {});
