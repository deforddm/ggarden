/* Guin's Garden - v1.274: Add, take away or one letter?

   A Roman numeral board: on the left of the card, a Roman numeral carved
   on a stone, with what it counts, like VII for the days in a week, IV
   for the legs on a dog, or C for the years in a century; on the right, a
   board with the numeral's letters on tiles and three little signs along
   the top. Each day three cards come up, one at a time, out of twelve,
   and she says how the numeral is read: its letters added up (a smaller
   letter after a bigger one), a smaller letter taken away (before a
   bigger one), or one letter on its own. Then the tiles show it: a gold +
   between letters that add, a gold - before a letter that takes away, or
   one tile glowing, with the number it makes.
   Every fact was checked (December 2026):
   - Encyclopedia of Mathematics, "Roman numerals": I = 1, X = 10,
     C = 100, M = 1000, and their halves V = 5, L = 50, D = 500; numbers
     are written by repeating these; a letter followed by one of lesser
     value is added, and a smaller one before a larger one is subtracted,
     a rule used to prevent writing the same letter four times in a row;
     Roman numerals are still used for centuries and years.
   - Wolfram MathWorld, "Roman numerals": 4 is IV, 9 is IX and 40 is XL;
     clock faces usually show IIII instead of IV; 1732 is MDCCXXXII; Roman
     numerals appear on the release years of films.
   The numbers the cards count (days in a week, legs on a dog, degrees in
   a right angle, years in a century, metres in a kilometre) are plain
   counts.
   Sparkles: 1 for each day's three, 1 more when all three were right, and
   1 for each of eight questions answered (one a day, after the three).
   Saved: Save.data.romannumerals = { days, right (days with all three right),
   best, day, got (that day's answers: card id -> kind id), gotDay, q,
   qDay, qId, hinted }. */
(function (GG) {
  'use strict';
  var label = GG.dr.pillFn('rgba(36,28,40,0.84)');
  var rect = GG.dr.rect, nib = GG.dr.nib, sline = GG.dr.sline;
  /* a filled shape from a list of [x, y] corners */
  var poly = function (c, P) { GG.dr.poly(c, [].concat.apply([], P)); };
  var clamp = GG.dr.clamp, ease = GG.dr.ease, circ = GG.dr.circ, ell = GG.dr.ell;
  var words = GG.dr.words, arrow = GG.dr.arrowP;
  var WAIT = 6075;
  var CW = 600, CH = 400;
  var PER_DAY = 3;
  var KINDS = [
    { id: 'add', name: 'Add', short: 'Add', secret: 'Big, then small' },
    { id: 'take', name: 'Take away', short: 'Take away', secret: 'Small before big' },
    { id: 'one', name: 'One letter', short: 'One letter', secret: 'Just by itself' }
  ];
  /* n: the numeral; v: what it makes */
  var CARDS = [
    { id: 'week', k: 'add', n: 'VII', v: 7, s: '7', name: 'Days in a week', ask: 'VII, the number of days in a week.',
      says: 'Add! V and I and I make 5 + 1 + 1 = 7.' },
    { id: 'clock', k: 'add', n: 'XII', v: 12, s: '12', name: 'Top of the clock', ask: 'XII, at the top of many clock faces.',
      says: 'Add! X and I and I make 10 + 1 + 1 = 12.' },
    { id: 'insect', k: 'add', n: 'VI', v: 6, s: '6', name: 'Legs on an insect', ask: 'VI, the number of legs on an insect.',
      says: 'Add! V and I make 5 + 1 = 6.' },
    { id: 'year', k: 'add', n: 'MDCCXXXII', v: 1732, s: '1732', name: 'The year 1732', ask: 'MDCCXXXII, the year 1732 written in Roman numerals.',
      says: 'Add! M, D, C, C, X, X, X, I and I add up to 1732.' },
    { id: 'dog', k: 'take', n: 'IV', v: 4, s: '4', name: 'Legs on a dog', ask: 'IV, the number of legs on a dog.',
      says: 'Take away! I before V makes 5 \u2212 1 = 4.' },
    { id: 'cat', k: 'take', n: 'IX', v: 9, s: '9', name: 'A cat\u2019s nine lives', ask: 'IX, the number of lives a cat is said to have.',
      says: 'Take away! I before X makes 10 \u2212 1 = 9.' },
    { id: 'shirt', k: 'take', n: 'XL', v: 40, s: '40', name: 'Not extra large', ask: 'XL, which on a T-shirt label means extra large, but here is a number.',
      says: 'Take away! X before L makes 50 \u2212 10 = 40.' },
    { id: 'angle', k: 'take', n: 'XC', v: 90, s: '90', name: 'A right angle', ask: 'XC, the number of degrees in a right angle.',
      says: 'Take away! X before C makes 100 \u2212 10 = 90.' },
    { id: 'star', k: 'one', n: 'V', v: 5, s: '5', name: 'Points on a star', ask: 'V, the number of points on a star drawn like this one.',
      says: 'One letter! V is 5.' },
    { id: 'bowling', k: 'one', n: 'X', v: 10, s: '10', name: 'Bowling pins', ask: 'X, the number of pins in ten-pin bowling.',
      says: 'One letter! X is 10.' },
    { id: 'century', k: 'one', n: 'C', v: 100, s: '100', name: 'Years in a century', ask: 'C, the number of years in a century.',
      says: 'One letter! C is 100.' },
    { id: 'km', k: 'one', n: 'M', v: 1000, s: '1,000', name: 'Metres in a km', ask: 'M, the number of metres in a kilometre.',
      says: 'One letter! M is 1,000.' }
  ];
  var RUN = 3.6, HOLD = 2.4;
  var QS = [
    { id: 'm', q: 'Which letter stands for a thousand in Roman numerals?',
      opts: ['M', 'T', 'K'], right: 0,
      why: 'M stands for 1,000.' },
    { id: 'd', q: 'What is D in Roman numerals?',
      opts: ['500', '50', '5,000'], right: 0,
      why: 'D is 500, half of M, which is 1,000.' },
    { id: 'clock', q: 'How do many clock faces write four?',
      opts: ['IIII', 'IV', 'VI'], right: 0,
      why: 'Many clock faces show IIII for four, though IV is the usual way.' },
    { id: 'four', q: 'Why is 4 usually written IV, not IIII?',
      opts: ['So no letter is written four times in a row', 'Because the Romans did not like the letter I', 'Because IV is quicker to say'], right: 0,
      why: 'Taking away is used so that the same letter is not written four times in a row.' },
    { id: 'half', q: 'V is half of which letter?',
      opts: ['X', 'L', 'M'], right: 0,
      why: 'V is 5, half of X, which is 10. L is half of C, and D is half of M.' },
    { id: 'year', q: 'Which year is MDCCXXXII?',
      opts: ['1732', '1632', '2732'], right: 0,
      why: 'M is 1000, D is 500, CC is 200, XXX is 30 and II is 2: 1732.' },
    { id: 'where', q: 'Where are Roman numerals still used?',
      opts: ['For years, and on clock faces', 'Only on old coins', 'Nowhere at all'], right: 0,
      why: 'Roman numerals are still used for years and centuries, and on many clock faces.' },
    { id: 'xc', q: 'What number is XC?',
      opts: ['90', '110', '19'], right: 0,
      why: 'X before C is taken away: 100 \u2212 10 = 90.' }
  ];
  GG.ROMAN_NUMERAL_FACTS = [
    'Roman numerals use seven letters: I is 1, V is 5, X is 10, L is 50, C is 100, D is 500 and M is 1,000.',
    'V, L and D are halves: V is half of X, L is half of C, and D is half of M.',
    'When a letter is followed by a smaller one, the values are added: VI is 5 and 1, so 6.',
    'When a smaller letter comes before a bigger one, it is taken away: IV is 1 before 5, so 4.',
    'Taking away is used so that no letter is written four times in a row: 4 is IV, not IIII.',
    '9 is IX, 40 is XL and 90 is XC.',
    'Many clock faces show IIII for 4 instead of IV.',
    'The year 1732 is written MDCCXXXII.',
    'Roman numerals are still used for years and centuries, and on clock faces.',
    'Bigger numbers are written by repeating letters: XXX is 30 and CCC is 300.'
  ];

  /* ---------- the pictures on the left, painted once ---------- */
  var TAU = Math.PI * 2, GOLD = '#ffd84a', WHITE = '#ffffff', INK = '#2a2418';
  var SKY = '#c8dcea', STONE = '#d6cfc0', STONE2 = '#b8ae9a', CUT = '#4a4034', GRASS = '#4f7d3c';
  var CARDBY = {}; CARDS.forEach(function (C) { CARDBY[C.id] = C; });
  /* a stone tablet with the numeral carved in it */
  function tablet(c, n) {
    rect(c, SKY, 18, 54, 184, 248);
    rect(c, GRASS, 18, 250, 184, 52);
    c.fillStyle = STONE2; poly(c, [[34, 248], [34, 92], [44, 78], [176, 78], [186, 92], [186, 248]]);
    c.fillStyle = STONE; poly(c, [[38, 244], [38, 94], [47, 82], [173, 82], [182, 94], [182, 244]]);
    var size = n.length > 6 ? 26 : n.length > 3 ? 40 : 52;
    c.font = '700 ' + size + 'px "Fredoka", "Nunito", sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
    c.fillStyle = CUT; c.fillText(n, 110, 130);
  }
  /* a beetle seen from above, with its six legs */
  function bug(c, x, y) {
    nib(c, '#3a3020', 2.4);
    [-1, 1].forEach(function (s) { for (var l = 0; l < 3; l++) { var ly = y - 8 + l * 9; sline(c, x + s * 8, ly, x + s * 20, ly + (l - 1) * 6); } });
    c.fillStyle = '#3a6a3a'; ell(c, x, y + 1, 11, 15); c.fillStyle = '#2a3020'; circ(c, x, y - 17, 6);
    nib(c, '#2a3020', 1.4); sline(c, x, y - 13, x, y + 16);
  }
  /* a bowling pin, standing */
  function pin(c, x, y) {
    nib(c, '#4a4034', 1.6);
    c.fillStyle = '#ffffff';
    c.beginPath(); c.ellipse(x, y + 4, 4.6, 6, 0, 0, TAU); c.fill(); c.stroke();
    c.beginPath(); c.ellipse(x, y - 5, 2.8, 3.6, 0, 0, TAU); c.fill(); c.stroke();
    c.fillStyle = '#c0392b'; c.fillRect(x - 2.6, y - 2, 5.2, 2);
  }
  function calendar(c, x, y) { rect(c, WHITE, x - 24, y - 18, 48, 38); rect(c, '#c0392b', x - 24, y - 18, 48, 10); nib(c, INK, 1.5); c.strokeRect(x - 24, y - 18, 48, 38); for (var r = 0; r < 3; r++) for (var q = 0; q < 4; q++) rect(c, '#8a8a8a', x - 18 + q * 10, y - 4 + r * 7, 6, 4); }
  function paintThing(c, id) {
    c.lineCap = 'round'; c.lineJoin = 'round';
    var C = CARDBY[id], X = 110;
    tablet(c, C.n);
    /* a small sign of what it counts, under the numeral */
    var y = 196;
    if (id === 'week') { for (var i = 0; i < 7; i++) { rect(c, i < 5 ? '#6a8ac0' : '#c07a5a', 52 + i * 17, y - 8, 13, 16); } }
    else if (id === 'clock') { c.fillStyle = WHITE; circ(c, X, y, 22); nib(c, INK, 2); c.beginPath(); c.arc(X, y, 22, 0, TAU); c.stroke(); sline(c, X, y, X, y - 16); sline(c, X, y, X + 9, y); }
    else if (id === 'insect') { bug(c, X, y); }
    else if (id === 'star') { c.fillStyle = '#f0b830'; var P = []; for (var j = 0; j < 10; j++) { var r = j % 2 ? 10 : 24, a = -Math.PI / 2 + j * Math.PI / 5; P.push([X + r * Math.cos(a), y + 2 + r * Math.sin(a)]); } poly(c, P); }
    else if (id === 'bowling') { [[0, 0], [-1, 1], [1, 1], [-2, 2], [0, 2], [2, 2], [-3, 3], [-1, 3], [1, 3], [3, 3]].forEach(function (q) { pin(c, X + q[0] * 12, y - 24 + q[1] * 14); }); }
    else if (id === 'year' || id === 'century') { calendar(c, X, y); }
    else if (id === 'dog') { c.fillStyle = '#8a6a4a'; ell(c, X, y - 4, 30, 12); circ(c, X + 30, y - 12, 10); nib(c, '#8a6a4a', 5); [X - 20, X - 10, X + 12, X + 22].forEach(function (lx) { sline(c, lx, y + 4, lx, y + 20); }); }
    else if (id === 'cat') { c.fillStyle = '#5a5a6a'; ell(c, X, y + 2, 22, 14); circ(c, X, y - 16, 10); poly(c, [[X - 9, y - 22], [X - 5, y - 32], [X - 2, y - 24]]); poly(c, [[X + 9, y - 22], [X + 5, y - 32], [X + 2, y - 24]]); }
    else if (id === 'shirt') { c.fillStyle = '#5a8ac0'; poly(c, [[X - 16, y - 18], [X - 30, y - 10], [X - 24, y], [X - 16, y - 4], [X - 16, y + 18], [X + 16, y + 18], [X + 16, y - 4], [X + 24, y], [X + 30, y - 10], [X + 16, y - 18], [X + 6, y - 18], [X, y - 12], [X - 6, y - 18]]); }
    else if (id === 'angle') { nib(c, INK, 3); sline(c, X - 24, y + 16, X + 24, y + 16); sline(c, X - 24, y + 16, X - 24, y - 20); nib(c, INK, 2); c.strokeRect(X - 24, y + 6, 10, 10); }
    else { nib(c, INK, 3); sline(c, 50, y, 170, y); sline(c, 50, y - 8, 50, y + 8); sline(c, 170, y - 8, 170, y + 8); }
    words(c, '= ' + C.s, X, 282, 16, WHITE);
  }

  /* ---------- the board on the right ---------- */
  var CX = 308, CY = 206, BG = '#3a2e3e';
  var IX = { add: 252, take: 308, one: 364 }, IY = 86;
  var VAL = { I: 1, V: 5, X: 10, L: 50, C: 100, D: 500, M: 1000 };
  function sign(c, k, x, y) {
    c.fillStyle = '#efe8f2'; circ(c, x, y, 11);
    nib(c, '#3a2e3e', 2.4);
    if (k === 'add') { sline(c, x - 6, y, x + 6, y); sline(c, x, y - 6, x, y + 6); }
    else if (k === 'take') { sline(c, x - 6, y, x + 6, y); }
    else { c.fillStyle = '#3a2e3e'; c.fillRect(x - 5, y - 6, 10, 12); }
  }
  /* the numeral's letters as stone tiles across the board */
  function tiles(c, n, y) {
    var w = Math.min(30, 168 / n.length), x0 = CX - w * n.length / 2, out = [];
    for (var i = 0; i < n.length; i++) {
      var x = x0 + i * w;
      c.fillStyle = '#d6cfc0'; c.fillRect(x + 1, y - 18, w - 2, 36);
      c.font = '700 ' + Math.max(15, Math.round(w * 0.75)) + 'px "Fredoka", "Nunito", sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = '#4a4034';
      c.fillText(n[i], x + w / 2, y + 1);
      out.push(x + w / 2);
    }
    return { xs: out, w: w };
  }
  function board(c, C, e, t) {
    GG.dr.signs(c, RNT, 'screen-romannumerals', BG, 0.6, function (e2) {
      KINDS.forEach(function (K) { sign(e2, K.id, IX[K.id], IY); });
      e2.globalAlpha = 1;
      e2.fillStyle = '#4a3e50'; e2.fillRect(222, 136, 172, 136);
    });
    if (e <= 0) return;
    var k = C.k, g = ease(clamp((e - 0.1) / 0.4, 0, 1)), d = clamp((e - 0.55) / 0.3, 0, 1);
    c.globalAlpha = clamp(e * 3, 0, 1); nib(c, GOLD, 3); c.beginPath(); c.arc(IX[k], IY, 15, 0, TAU); c.stroke();
    /* the letters on tiles, and in gold how they make the number */
    c.globalAlpha = clamp(e * 2, 0, 1);
    var T = tiles(c, C.n, 186), n = C.n;
    c.globalAlpha = g;
    c.font = '800 16px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = GOLD;
    if (n.length === 1) { nib(c, GOLD, 3); c.strokeRect(T.xs[0] - T.w / 2, 168, T.w, 36); }
    else for (var i = 0; i < n.length; i++) {
      var bigger = i + 1 < n.length && VAL[n[i]] < VAL[n[i + 1]];
      if (bigger) c.fillText('\u2212', T.xs[i], 220);
      else if (i > 0 && !(VAL[n[i - 1]] < VAL[n[i]])) c.fillText('+', T.xs[i] - T.w / 2, 220);
    }
    c.globalAlpha = d;
    c.font = '800 22px "Fredoka", "Nunito", sans-serif'; c.fillStyle = '#efe8f2';
    c.fillText('= ' + C.s, CX, 248);
    c.font = '800 15px Nunito, sans-serif'; c.fillStyle = GOLD;
    c.fillText(SAY[k], CX, 282);
    c.fillStyle = '#efe8f2'; c.fillText(kindOf(k).name.toLowerCase(), CX, 122);
    c.globalAlpha = 1;
  }
  var SAY = { add: 'add them up', take: 'take one away', one: 'just by itself' };

  /* the key at the side: the three signs */
  function icon(c, id, x, y) {
    rect(c, BG, x - 16, y - 16, 32, 32);
    sign(c, id, x, y);
  }
  var effect = GG.dr.keyFx('How to read it', KINDS, icon);

  /* ------------------------------------------------------------------ */
  var RNT = GG.RomanNumerals = GG.dr.kit('romannumerals', CARDS, KINDS, QS, RUN, HOLD, PER_DAY), order = RNT.order, cardOf = RNT.cardOf, kindOf = RNT.kindOf;
  GG.pickTable(RNT, {
    key: 'romannumerals', pre: 'rx', per: PER_DAY, order: order, qs: QS, facts: GG.ROMAN_NUMERAL_FACTS, next: 'nextCard',
    intro: 'Roman numerals use seven letters: I, V, X, L, C, D and M. When a smaller letter comes after a bigger one, you add it. When it comes before a bigger one, you take it away. And one letter on its own is just its own number.',
    q: 'Do you add, take away, or is it one letter?',
    run: 'Watch the stones\u2026', more: 'And a question about Roman numerals:',
    at: 'the Roman numeral board'
  });
  GG.tableBase(RNT, { label: ['ROMAN NUMERALS', 'Roman numeral board'], prompt: ['Tap to find out how to read Roman numerals', 'Tap to look at today\u2019s Roman numeral cards'], spot: [201, 1180, 300, 11, true, 2], key: 'romannumerals', pre: 'rx', hint: 'Near here there is a Roman numeral board. Is each card read by adding, by taking away, or is it one letter?', wait: WAIT, qs: QS, cw: CW, ch: CH,
    /* a little stone with XII carved on it, on a stand. Painted once */
    sprite: [50, 54, function (c) {
      GG.dr.stand(c);
      c.fillStyle = '#d6cfc0'; c.fillRect(-18, -46, 36, 30);
      c.fillStyle = '#4a4034'; c.font = '700 14px "Fredoka", "Nunito", sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('XII', 0, -31);
    }], draw: ['rx-stage', GG.dr.scene(RNT, 'screen-romannumerals', BG, '#ece6ee', '#f6f2f8', '#ece6ee', paintThing, board, label, SAY), effect, cardOf, order, kindOf, RUN, HOLD, 508, true] });
})(window.GG = window.GG || {});
