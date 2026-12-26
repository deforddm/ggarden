/* Guin's Garden - v1.249: Nebula, red giant or white dwarf?

   A star board: on the left of the card, a picture of one part of a
   star's life, like the Pillars of Creation, the Sun swelling one day, or
   a white dwarf beside the Earth; on the right, a dark board with three
   little signs along the top. Each day three cards come up, one at a
   time, out of twelve, and she says whether it is a nebula, a red giant
   or a white dwarf. Then gold knots in a cloud light up as new stars, a
   little yellow star swells into a big red one, or a red giant's outer
   layers drift away as a gold ring, leaving a tiny white core.
   Every fact was checked (December 2026):
   - NASA Science, The Lives, Times and Deaths of Stars: all stars are
     born in clouds of dust and gas like the Pillars of Creation in the
     Eagle Nebula (M16), which are part of an active star-forming region
     and hide newborn stars in their wispy columns; in these stellar
     nurseries clumps of gas form, pulling in more and more mass; when the
     core is hot and dense enough, hydrogen nuclei squish together into
     helium, which heats the star and pushes against its gravity; a
     low-mass star, eight times the Sun's mass or less, can burn steadily
     for billions of years, and a high-mass star may only live for
     millions; at the end of its life its core runs out of hydrogen, and
     its atmosphere expands a lot, turning it into a red giant (several
     billion years away for our Sun); red giants become unstable and
     pulsate, ejecting some of their atmospheres; all the outer layers
     blow away as an expanding cloud of dust and gas misleadingly called a
     planetary nebula (there are no planets involved); all that is left is
     the core, a white dwarf, a roughly Earth-sized stellar cinder that
     gradually cools over billions of years, and a teaspoon of it would
     weigh more than a pickup truck; a high-mass star's core collapses and
     triggers a supernova.
   - NASA Imagine the Universe, Stars: stars begin with the collapse of
     material in a giant molecular cloud of gas and dust; knots in it
     collapse under their own gravity, each into a hot core called a
     protostar, so these clouds are called stellar nurseries; a star on
     the main sequence fuses hydrogen into helium in its core, the longest
     phase of its life, and the Sun will spend about 10 billion years
     there; when the core runs out of hydrogen it is squeezed and the
     outer layers expand until the star is a few hundred times bigger, a
     red giant; in a medium-sized star (up to about 7 times the Sun's
     mass) the core gets hot enough to fuse helium into carbon; once the
     helium is gone the star sheds most of its mass as a planetary nebula,
     like IC 418, the Spirograph Nebula, and the core cools and shrinks
     into a small, hot ball, a white dwarf.
   - ESA Kids, Stars: stars are born in huge, cold clouds of gas and dust
     known as nebulas; when the Sun becomes a red giant it will be big
     enough to reach the planets Mercury and Venus, in about 5 billion
     years; over billions of years a white dwarf cools and becomes
     invisible.
   Sparkles: 1 for each day's three, 1 more when all three were right, and
   1 for each of eight questions answered (one a day, after the three).
   Saved: Save.data.starlife = { days, right (days with all three right),
   best, day, got (that day's answers: card id -> kind id), gotDay, q, qDay,
   qId, hinted }. */
(function (GG) {
  'use strict';
  var label = GG.dr.pillFn('rgba(20,24,40,0.8)');
  var rect = GG.dr.rect, nib = GG.dr.nib, sline = GG.dr.sline, poly = GG.dr.poly;
  var clamp = GG.dr.clamp, ease = GG.dr.ease, circ = GG.dr.circ, ell = GG.dr.ell;
  var WAIT = 5325;
  var CW = 600, CH = 400;
  var PER_DAY = 3;
  var KINDS = [
    { id: 'neb', name: 'Nebula', short: 'Nebula', secret: 'Gas and dust cloud' },
    { id: 'red', name: 'Red giant', short: 'Red giant', secret: 'An old star swells' },
    { id: 'white', name: 'White dwarf', short: 'White dwarf', secret: 'The hot core left' }
  ];
  var CARDS = [
    { id: 'pillars', k: 'neb', name: 'Pillars of Creation', ask: 'Tall columns of dust and gas in the Eagle Nebula, with newborn stars hidden inside them.',
      says: 'Nebula! The Pillars of Creation are part of a place in the Eagle Nebula where new stars are forming.' },
    { id: 'nursery', k: 'neb', name: 'A star nursery', ask: 'A huge cloud where many stars form, each one from its own knot of gas and dust.',
      says: 'Nebula! Knots in the cloud collapse under their own gravity, and each one can become a star.' },
    { id: 'cold', k: 'neb', name: 'Huge and cold', ask: 'A huge, cold cloud of gas and dust: the kind of place where stars are born.',
      says: 'Nebula! Stars are born in huge, cold clouds of gas and dust called nebulae.' },
    { id: 'spiro', k: 'neb', name: 'Spirograph Nebula', ask: 'IC 418, a glowing cloud of gas that an old star has puffed away.',
      says: 'Nebula! It is a planetary nebula, the gas an old star sheds. Its name is misleading: there are no planets in it.' },
    { id: 'sun', k: 'red', name: 'Our Sun one day', ask: 'What our Sun will swell into in about 5 billion years.',
      says: 'Red giant! In about 5 billion years the Sun will swell into a red giant, big enough to reach Mercury and Venus.' },
    { id: 'empty', k: 'red', name: 'Out of hydrogen', ask: 'An old star whose core has run out of hydrogen to turn into helium.',
      says: 'Red giant! With no hydrogen left in its core, the core is squeezed and the star\u2019s outer layers swell out.' },
    { id: 'hundreds', k: 'red', name: 'Hundreds of times', ask: 'A star swelling until it is a few hundred times bigger than it has ever been.',
      says: 'Red giant! As its core is squeezed, its outer layers spread out until the star is a few hundred times bigger.' },
    { id: 'helium', k: 'red', name: 'Helium into carbon', ask: 'A swollen old star whose core is now hot enough to turn helium into carbon.',
      says: 'Red giant! In a medium-sized red giant, the core gets hot enough to turn helium into carbon.' },
    { id: 'core', k: 'white', name: 'Only the core left', ask: 'What is left once an old star like the Sun has blown all its outer layers away.',
      says: 'White dwarf! Once the outer layers blow away, only the star\u2019s core is left: a white dwarf.' },
    { id: 'earth', k: 'white', name: 'The size of Earth', ask: 'A leftover star core only about as big as the Earth.',
      says: 'White dwarf! A white dwarf is roughly the size of Earth, though it was once the middle of a star.' },
    { id: 'spoon', k: 'white', name: 'A heavy teaspoon', ask: 'Something packed so tightly that a teaspoonful would weigh more than a pickup truck.',
      says: 'White dwarf! A white dwarf is so dense that a teaspoon of it would weigh more than a pickup truck.' },
    { id: 'fading', k: 'white', name: 'Slowly fading', ask: 'A small, hot ball that cools down over billions of years until it can no longer be seen.',
      says: 'White dwarf! A white dwarf slowly cools over billions of years, and in the end it cannot be seen.' }
  ];
  var RUN = 3.6, HOLD = 2.4;
  var QS = [
    { id: 'born', q: 'Where are stars born?',
      opts: ['In clouds of gas and dust', 'Inside planets', 'In the oceans'], right: 0,
      why: 'Stars are born in huge, cold clouds of gas and dust called nebulae.' },
    { id: 'fuel', q: 'What does a star like the Sun turn into helium in its core?',
      opts: ['Hydrogen', 'Iron', 'Melted rock'], right: 0,
      why: 'A star fuses hydrogen into helium in its core. That is the longest part of its life, called the main sequence.' },
    { id: 'sunlife', q: 'About how long will the Sun spend turning hydrogen into helium?',
      opts: ['About 10 billion years', 'About 10 years', 'About 10,000 years'], right: 0,
      why: 'The Sun will spend about 10 billion years on the main sequence.' },
    { id: 'planets', q: 'Are there planets in a planetary nebula?',
      opts: ['No, none at all', 'Yes, lots of them', 'Only one'], right: 0,
      why: 'Its name is misleading. A planetary nebula is the cloud of gas an old star sheds, with no planets in it.' },
    { id: 'long', q: 'Which shines for longer, a star like the Sun or a very big star?',
      opts: ['A star like the Sun', 'A very big star', 'They last just as long'], right: 0,
      why: 'A big star uses its fuel faster. Stars like the Sun shine for billions of years; the biggest may last only millions.' },
    { id: 'giant', q: 'When a star swells into a red giant, about how much bigger can it get?',
      opts: ['A few hundred times', 'Twice as big', 'It shrinks instead'], right: 0,
      why: 'Its outer layers spread out until the star is a few hundred times bigger than it has ever been.' },
    { id: 'heavy', q: 'A teaspoon of white dwarf would weigh more than what?',
      opts: ['A pickup truck', 'A feather', 'A grain of sand'], right: 0,
      why: 'A white dwarf is so dense that a teaspoon of it would weigh more than a pickup truck.' },
    { id: 'proto', q: 'What is the hot core that forms in a collapsing cloud, before it is a star, called?',
      opts: ['A protostar', 'A shooting star', 'A moon'], right: 0,
      why: 'A knot of gas and dust collapses into a hot core called a protostar, which becomes a star.' }
  ];
  GG.STARLIFE_FACTS = [
    'Stars are born in huge, cold clouds of gas and dust called nebulae. Clouds where many stars form are called stellar nurseries.',
    'Knots in the cloud collapse under their own gravity. The hot core that forms is a protostar, and it becomes a star.',
    'A star shines by fusing hydrogen into helium in its core. This is the longest part of its life, called the main sequence.',
    'Our Sun will spend about 10 billion years on the main sequence.',
    'When a star\u2019s core runs out of hydrogen, the core is squeezed and the outer layers swell out. The star becomes a red giant, a few hundred times bigger.',
    'In about 5 billion years the Sun will become a red giant, big enough to reach Mercury and Venus.',
    'Big stars use their fuel faster. Stars like the Sun shine for billions of years, but the biggest stars may last only millions.',
    'An old star like the Sun sheds its outer layers as a planetary nebula. The name is misleading: there are no planets in it.',
    'What is left is the star\u2019s core, a white dwarf, roughly the size of Earth.',
    'A white dwarf is so dense that a teaspoon of it would weigh more than a pickup truck.',
    'A white dwarf slowly cools over billions of years.',
    'Stars more than about eight times the mass of the Sun end in a huge explosion called a supernova.'
  ];

  /* ---------- the pictures on the left, painted once ---------- */
  var TAU = Math.PI * 2, GOLD = '#ffd84a';
  function words(c, t, x, y, px, col) { c.font = '800 ' + px + 'px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = col; c.fillText(t, x, y); }
  function ring(c, x, y, r, col, w) { nib(c, col, w); c.beginPath(); c.arc(x, y, r, 0, TAU); c.stroke(); }
  /* a little scatter of faint stars in the dark */
  function speckle(c, n, seed) {
    c.fillStyle = 'rgba(255,255,255,0.55)'; c.beginPath();
    for (var i = 0; i < n; i++) { var x = 24 + ((i * 67 + seed * 31) % 172), y = 60 + ((i * 41 + seed * 17) % 236); GG.dr.dot(c, x, y, 1.1, 1.1); }
    c.fill();
  }
  /* a soft glow: rings of fading colour */
  function glow(c, x, y, r, col) {
    for (var i = 4; i >= 1; i--) { c.globalAlpha = 0.12; c.fillStyle = col; circ(c, x, y, r * i / 2); }
    c.globalAlpha = 1;
  }
  function star(c, x, y, r, col, g) { glow(c, x, y, r * (g || 1.6), col); c.fillStyle = col; circ(c, x, y, r); }
  function arrow(c, x0, y0, x1, y1, col) {
    nib(c, col, 4); sline(c, x0, y0, x1, y1);
    var a = Math.atan2(y1 - y0, x1 - x0);
    c.fillStyle = col; poly(c, [x1 + Math.cos(a) * 8, y1 + Math.sin(a) * 8, x1 + Math.cos(a + 2.4) * 10, y1 + Math.sin(a + 2.4) * 10, x1 + Math.cos(a - 2.4) * 10, y1 + Math.sin(a - 2.4) * 10]);
  }
  /* a cloud of gas: overlapping soft blobs */
  function cloud(c, B, col, a) {
    c.globalAlpha = a; c.fillStyle = col;
    for (var i = 0; i < B.length; i++) ell(c, B[i][0], B[i][1], B[i][2], B[i][3]);
    c.globalAlpha = 1;
  }
  function paintThing(c, id) {
    c.lineCap = 'round'; c.lineJoin = 'round';
    var i, a, x, y;
    rect(c, '#0c1020', 18, 54, 184, 248);
    if (id === 'pillars') {
      speckle(c, 26, 1);
      cloud(c, [[110, 120, 90, 50], [70, 90, 50, 30]], '#3a5a7a', 0.5);
      /* three columns of dust, the tallest on the left */
      var P = [[62, 300, 26, 96], [112, 300, 20, 150], [160, 300, 16, 196]];
      for (i = 0; i < 3; i++) {
        x = P[i][0]; y = P[i][3];
        c.fillStyle = '#7a4a2a'; poly(c, [x - P[i][2], 302, x - P[i][2] * 0.5, y + 30, x - 6, y + 4, x + 4, y, x + P[i][2] * 0.4, y + 24, x + P[i][2], 302]);
        c.fillStyle = 'rgba(240,170,90,0.6)'; poly(c, [x - 6, y + 4, x + 4, y, x + P[i][2] * 0.4, y + 24, x - 2, y + 18]);
        star(c, x, y + 10, 2.6, '#fff4d0');
      }
    } else if (id === 'nursery') {
      speckle(c, 20, 2);
      cloud(c, [[110, 170, 84, 70], [70, 130, 46, 40], [150, 210, 50, 44], [96, 230, 40, 30]], '#c84a8a', 0.35);
      cloud(c, [[110, 176, 56, 46], [140, 140, 34, 26]], '#e88ab8', 0.35);
      /* knots of gas, each turning into a little star */
      var K = [[78, 140], [132, 128], [104, 186], [150, 214], [70, 226]];
      for (i = 0; i < K.length; i++) star(c, K[i][0], K[i][1], 3.4 + (i % 2), '#fffaf0');
    } else if (id === 'cold') {
      speckle(c, 34, 3);
      cloud(c, [[100, 170, 86, 74], [150, 140, 44, 40], [70, 220, 50, 40], [130, 230, 54, 36]], '#5a7aa8', 0.45);
      cloud(c, [[104, 178, 52, 46]], '#2a3a5a', 0.6);
      /* a thermometer, almost empty */
      rect(c, '#e8eef6', 172, 76, 14, 92); c.fillStyle = '#e8eef6'; circ(c, 179, 176, 13);
      rect(c, '#3a8ad8', 176, 150, 6, 22); c.fillStyle = '#3a8ad8'; circ(c, 179, 176, 9);
      words(c, 'very cold', 110, 282, 18, '#cfe0f4');
    } else if (id === 'spiro') {
      speckle(c, 22, 4);
      /* loops round and round a small white star, like a drawing toy's */
      nib(c, 'rgba(90,210,230,0.8)', 1.6); c.beginPath();
      for (i = 0; i <= 360; i++) {
        a = i * TAU / 120;
        x = 110 + 44 * Math.cos(a) + 30 * Math.cos(a * 7 / 3); y = 172 + 44 * Math.sin(a) - 30 * Math.sin(a * 7 / 3);
        if (i) c.lineTo(x, y); else c.moveTo(x, y);
      }
      c.stroke();
      ring(c, 110, 172, 70, 'rgba(240,140,80,0.6)', 5);
      star(c, 110, 172, 5, '#ffffff');
    } else if (id === 'sun') {
      speckle(c, 18, 5);
      star(c, 52, 130, 12, '#ffd040');
      words(c, 'now', 52, 162, 16, '#ffe9a0');
      arrow(c, 70, 130, 100, 130, '#e8eef6');
      c.fillStyle = '#d8482a'; circ(c, 214, 206, 88);
      c.fillStyle = 'rgba(255,140,80,0.35)'; circ(c, 214, 206, 66);
      words(c, 'in 5 billion', 70, 250, 16, '#ffd8c0'); words(c, 'years', 70, 272, 16, '#ffd8c0');
    } else if (id === 'empty') {
      speckle(c, 16, 6);
      c.fillStyle = '#c8402a'; circ(c, 110, 178, 74);
      c.fillStyle = 'rgba(255,140,80,0.4)'; circ(c, 110, 178, 56);
      c.fillStyle = '#fff4d0'; circ(c, 110, 178, 14);
      for (i = 0; i < 8; i++) { a = i * TAU / 8 + 0.3; arrow(c, 110 + Math.cos(a) * 80, 178 + Math.sin(a) * 80, 110 + Math.cos(a) * 92, 178 + Math.sin(a) * 92, '#ffd8c0'); }
      words(c, 'no hydrogen', 110, 76, 17, '#ffe9a0');
    } else if (id === 'hundreds') {
      c.fillStyle = '#c8402a'; circ(c, 230, 178, 150);
      c.fillStyle = 'rgba(255,140,80,0.3)'; circ(c, 230, 178, 118);
      star(c, 44, 178, 3, '#ffd040');
      words(c, 'before', 46, 154, 16, '#ffe9a0');
      words(c, 'after', 150, 178, 18, '#ffffff');
    } else if (id === 'helium') {
      speckle(c, 16, 7);
      c.fillStyle = '#c8402a'; circ(c, 110, 178, 80);
      c.fillStyle = 'rgba(255,140,80,0.4)'; circ(c, 110, 178, 60);
      c.fillStyle = '#fff4d0'; circ(c, 110, 178, 34);
      words(c, 'He', 94, 178, 18, '#8a3a1a'); words(c, 'C', 130, 178, 18, '#3a2a2a');
      nib(c, '#8a3a1a', 2.5); sline(c, 106, 178, 118, 178); c.fillStyle = '#8a3a1a'; poly(c, [122, 178, 116, 174, 116, 182]);
    } else if (id === 'core') {
      speckle(c, 24, 8);
      ring(c, 110, 178, 78, 'rgba(90,210,190,0.35)', 18);
      ring(c, 110, 178, 52, 'rgba(240,120,150,0.3)', 12);
      star(c, 110, 178, 4, '#ffffff');
    } else if (id === 'earth') {
      speckle(c, 22, 9);
      star(c, 66, 160, 24, '#f4f8ff', 0.6);
      c.fillStyle = '#2a6ac8'; circ(c, 154, 160, 24);
      c.fillStyle = '#4aa84a'; ell(c, 146, 152, 9, 12); ell(c, 162, 170, 7, 6);
      words(c, 'white dwarf', 66, 210, 16, '#e8eef6'); words(c, 'Earth', 154, 210, 16, '#e8eef6');
    } else if (id === 'spoon') {
      rect(c, '#1a2030', 18, 54, 184, 248);
      /* a balance: the teaspoon pulls its side right down */
      nib(c, '#a8b0bc', 5); sline(c, 112, 290, 112, 152);
      nib(c, '#c8ccd4', 4); sline(c, 52, 182, 172, 122);
      c.fillStyle = '#c8ccd4'; circ(c, 112, 152, 6);
      nib(c, '#a8b0bc', 2); sline(c, 52, 182, 52, 216); sline(c, 172, 122, 172, 152);
      rect(c, '#8a929e', 28, 216, 48, 5); rect(c, '#8a929e', 148, 152, 48, 5);
      /* the teaspoon, heaped with glowing white dwarf */
      c.fillStyle = '#d8dce4'; ell(c, 46, 207, 16, 8); rect(c, '#d8dce4', 58, 204, 18, 4);
      star(c, 46, 202, 6, '#ffffff', 1.1);
      /* a pickup truck, light as anything beside it */
      rect(c, '#c84a3a', 150, 130, 44, 14); rect(c, '#c84a3a', 172, 118, 18, 14); rect(c, '#bfe0f4', 176, 121, 10, 8);
      c.fillStyle = '#2a2a30'; circ(c, 160, 146, 5); circ(c, 184, 146, 5);
      words(c, 'teaspoon', 62, 246, 16, '#e8eef6'); words(c, 'truck', 172, 98, 16, '#e8eef6');
    } else {
      speckle(c, 20, 10);
      star(c, 54, 160, 10, '#ffffff', 1.2);
      c.fillStyle = '#9aa4b4'; circ(c, 110, 160, 10);
      c.fillStyle = '#3a4250'; circ(c, 166, 160, 10);
      arrow(c, 58, 196, 158, 196, '#cfd8e6');
      words(c, 'billions of', 110, 232, 17, '#cfd8e6'); words(c, 'years', 110, 254, 17, '#cfd8e6');
    }
  }

  /* ---------- the board on the right ---------- */
  var CX = 308, CY = 200, BG = '#141a2c';
  var IX = { neb: 252, red: 308, white: 364 }, IY = 86;
  function sign(c, k, x, y, col) {
    if (k === 'neb') { c.fillStyle = col || '#c88ab8'; circ(c, x - 6, y + 2, 8); circ(c, x + 5, y - 2, 9); circ(c, x + 7, y + 6, 6); return; }
    if (k === 'red') { c.fillStyle = col || '#d8482a'; circ(c, x, y, 12); return; }
    ring(c, x, y, 11, col || 'rgba(220,230,250,0.5)', 2); c.fillStyle = col || '#ffffff'; circ(c, x, y, 4);
  }
  var KNOTS = [[268, 176], [330, 160], [300, 222], [350, 214]];
  function board(c, C, e, t) {
    GG.dr.signs(c, SL, 'screen-starlife', BG, 0.6, function (e2) {
      KINDS.forEach(function (K) { sign(e2, K.id, IX[K.id], IY); });
    });
    if (e <= 0) return;
    var k = C.k, g = ease(clamp((e - 0.1) / 0.4, 0, 1)), d = clamp((e - 0.55) / 0.3, 0, 1), i, r;
    c.globalAlpha = clamp(e * 3, 0, 1); nib(c, GOLD, 3); c.beginPath(); c.arc(IX[k], IY, 21, 0, TAU); c.stroke();
    c.globalAlpha = g;
    if (k === 'neb') {
      /* a gold cloud, its knots lighting up one by one as new stars */
      c.globalAlpha = g * 0.35; c.fillStyle = GOLD;
      ell(c, CX, CY, 70 + Math.sin(t * 1.5) * 3, 46); ell(c, CX - 34, CY - 14, 34, 26); ell(c, CX + 36, CY + 10, 36, 28);
      for (i = 0; i < KNOTS.length; i++) {
        var on = clamp(g * 5 - i - 0.5, 0, 1);
        c.globalAlpha = on; c.fillStyle = '#ffffff'; circ(c, KNOTS[i][0], KNOTS[i][1], 3 + on * (1.5 + Math.sin(t * 4 + i)));
      }
    } else if (k === 'red') {
      /* a little yellow star swells into a big red one, then pulses */
      r = 12 + 50 * g + (g >= 1 ? Math.sin(t * 2.4) * 3 : 0);
      c.fillStyle = g < 0.5 ? '#ffd040' : '#e8603a'; circ(c, CX, CY, r);
      c.globalAlpha = g * 0.5; c.fillStyle = '#c8402a'; circ(c, CX, CY, r * 0.8);
      c.globalAlpha = g; c.fillStyle = GOLD; circ(c, CX, CY, 6);
    } else {
      /* a red giant's outer layers drift away as a gold ring, leaving its tiny core */
      r = 40 + 46 * g;
      c.globalAlpha = 1 - g * 0.6; c.fillStyle = '#c8402a'; circ(c, CX, CY, 40 * (1 - g));
      c.globalAlpha = (1 - g) * 0.7 + 0.3; nib(c, GOLD, 6); c.beginPath(); c.arc(CX, CY, Math.min(r, 70), 0, TAU); c.stroke();
      c.globalAlpha = 1; c.fillStyle = 'rgba(255,255,255,0.25)'; circ(c, CX, CY, 9 + Math.sin(t * 3)); c.fillStyle = '#ffffff'; circ(c, CX, CY, 5);
    }
    c.globalAlpha = d;
    c.font = '800 15px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = GOLD;
    c.fillText(SAY[k], CX, 282);
    c.fillStyle = '#d4dae4'; c.fillText(kindOf(k).name.toLowerCase(), CX, 122);
    c.globalAlpha = 1;
  }
  var SAY = { neb: 'where stars are born', red: 'an old star swells up', white: 'the hot core left behind' };

  /* the key at the side: the three signs */
  function icon(c, id, x, y) {
    rect(c, BG, x - 16, y - 16, 32, 32);
    sign(c, id, x, y);
  }
  var effect = GG.dr.keyFx('Which stage', KINDS, icon);

  /* ------------------------------------------------------------------ */
  var SL = GG.StarLife = GG.dr.kit('starlife', CARDS, KINDS, QS, RUN, HOLD, PER_DAY), order = SL.order, cardOf = SL.cardOf, kindOf = SL.kindOf;
  GG.pickTable(SL, {
    key: 'starlife', pre: 'ys', per: PER_DAY, order: order, qs: QS, facts: GG.STARLIFE_FACTS, next: 'nextCard',
    intro: 'Stars are born in clouds of gas and dust called nebulae. Billions of years later a star like the Sun swells into a red giant, then blows its outer layers away, leaving its hot core: a white dwarf.',
    q: 'Is it a nebula, a red giant or a white dwarf?',
    run: 'Watch the star\u2026', more: 'And a question about the lives of stars:',
    at: 'the star board'
  });
  GG.tableBase(SL, { label: ['STAR LIFE', 'star board'], prompt: ['Tap to find out how a star lives', 'Tap to look at today\u2019s star cards'], spot: [176, -1180, -300, 8, true, 2], key: 'starlife', pre: 'ys', hint: 'Near here there is a star board. Is each one a nebula, a red giant or a white dwarf?', wait: WAIT, qs: QS, cw: CW, ch: CH,
    /* a dark board with a red giant and a tiny white dwarf, on a stand. Painted once */
    sprite: [50, 54, function (c) {
      GG.dr.stand(c);
      c.fillStyle = BG; c.fillRect(-18, -46, 36, 30);
      c.fillStyle = '#d8482a'; c.beginPath(); c.arc(-5, -31, 9, 0, Math.PI * 2); c.fill();
      c.fillStyle = '#ffffff'; c.beginPath(); c.arc(10, -36, 2.5, 0, Math.PI * 2); c.fill();
      c.fillStyle = GOLD; c.beginPath(); c.arc(9, -22, 1.6, 0, Math.PI * 2); c.fill();
    }], draw: ['ys-stage', GG.dr.scene(SL, 'screen-starlife', BG, '#e2e6ea', '#f2f4f6', '#e2e6ea', paintThing, board, label, SAY), effect, cardOf, order, kindOf, RUN, HOLD, 508, true] });
})(window.GG = window.GG || {});
