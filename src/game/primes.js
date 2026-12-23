/* Guin's Garden - v1.237: Prime, square or neither?

   A numbers board: on the left, a number of things, like a pair of socks,
   the days of a week, a chessboard's squares or a spider's legs; on the
   right, a dark board with three little signs along the top. Each day
   three cards come up, one at a time, out of twelve, and she says whether
   the number is prime, square or neither. Then that many gold tiles are
   laid out on the board: in one long row for a prime (that is the only
   way), in a square for a square number, or in a rectangle of more than one
   row for the rest.
   Every fact was checked (December 2026):
   - OpenStax, Prealgebra, 2.4 Find Multiples and Factors (LibreTexts copy,
     Part 2): a prime number is a counting number greater than 1 whose only
     factors are 1 and itself; a composite number is a counting number that
     is not prime; the number 1 is neither prime nor composite, with only
     one factor, itself; the primes less than 20 are 2, 3, 5, 7, 11, 13, 17
     and 19.
   - Lumen Learning, Prealgebra (from OpenStax), Modeling Squares and
     Finding the Square Root of a Number: a number multiplied by itself is
     its square; a perfect square is the square of a whole number; a square
     with three tiles on each side has nine tiles; the perfect squares
     1, 4, 9, 16, 25, 36, 49, 64, 81, 100.
   - The rest follows from those: 2 is the only even prime, as every other
     even number has 2 as a factor; a prime number of tiles can only be
     laid in one row, as its only factors are 1 and itself.
   Each card's number is said on the card itself (2 socks, 7 days).
   Sparkles: 1 for each day's three, 1 more when all three were right, and
   1 for each of eight questions answered (one a day, after the three).
   Saved: Save.data.primes = { days, right (days with all three right),
   best, day, got (that day's answers: card id -> kind id), gotDay, q,
   qDay, qId, hinted }. */
(function (GG) {
  'use strict';
  var label = GG.dr.pillFn('rgba(24,30,36,0.8)');
  var rect = GG.dr.rect, nib = GG.dr.nib, sline = GG.dr.sline;
  var clamp = GG.dr.clamp, ease = GG.dr.ease, circ = GG.dr.circ, ell = GG.dr.ell;
  var WAIT = 4965;
  var CW = 600, CH = 400;
  var PER_DAY = 3;
  var KINDS = [
    { id: 'prime', name: 'Prime', short: 'Prime', secret: 'Only one row' },
    { id: 'square', name: 'Square', short: 'Square', secret: 'Makes a square' },
    { id: 'neither', name: 'Neither', short: 'Neither', secret: 'Makes a rectangle' }
  ];
  /* n: the number; r, c: the rows and columns its tiles are laid in */
  var CARDS = [
    { id: 'socks', k: 'prime', n: 2, r: 1, c: 2, name: 'A pair of socks', ask: 'A pair of socks: 2 socks.',
      says: 'Prime! 2 has only two factors, 1 and 2. It is the only even prime number.' },
    { id: 'seastar', k: 'prime', n: 5, r: 1, c: 5, name: 'A sea star', ask: 'A sea star with 5 arms.',
      says: 'Prime! 5 tiles can only be laid in one row: its only factors are 1 and 5.' },
    { id: 'week', k: 'prime', n: 7, r: 1, c: 7, name: 'A week', ask: 'A week: 7 days.',
      says: 'Prime! 7 is a prime number, with no factors but 1 and 7.' },
    { id: 'team', k: 'prime', n: 11, r: 1, c: 11, name: 'A football team', ask: 'A football team on the pitch: 11 players.',
      says: 'Prime! 11 players can only stand in one row if every row is the same.' },
    { id: 'table', k: 'square', n: 4, r: 2, c: 2, name: 'A table', ask: 'A table with 4 legs.',
      says: 'Square! 4 is 2 times 2, so 4 tiles make a little square.' },
    { id: 'grid', k: 'square', n: 9, r: 3, c: 3, name: 'Noughts and crosses', ask: 'A noughts and crosses grid: 9 squares.',
      says: 'Square! 9 is 3 times 3: three tiles on each side.' },
    { id: 'chess', k: 'square', n: 64, r: 8, c: 8, name: 'A chessboard', ask: 'A chessboard: 8 rows of 8 squares, 64 in all.',
      says: 'Square! 64 is 8 times 8, a square number.' },
    { id: 'century', k: 'square', n: 100, r: 10, c: 10, name: 'A century', ask: 'A century: 100 years.',
      says: 'Square! 100 is 10 times 10: ten rows of ten.' },
    { id: 'dice', k: 'neither', n: 6, r: 2, c: 3, name: 'A dice', ask: 'An ordinary dice: 6 faces.',
      says: 'Neither! 6 tiles make a rectangle, 2 rows of 3, but not a square.' },
    { id: 'spider', k: 'neither', n: 8, r: 2, c: 4, name: 'A spider', ask: 'A spider\u2019s legs: 8.',
      says: 'Neither! 8 is 2 times 4: a rectangle of two rows, not a square.' },
    { id: 'toes', k: 'neither', n: 10, r: 2, c: 5, name: 'Two feet', ask: 'Two feet with 5 toes each: 10 toes.',
      says: 'Neither! 10 is 2 times 5, so it is not prime, and it is not a square.' },
    { id: 'year', k: 'neither', n: 12, r: 3, c: 4, name: 'A year', ask: 'A year: 12 months.',
      says: 'Neither! 12 tiles make 3 rows of 4, or 2 rows of 6, but never a square.' }
  ];
  var RUN = 3.6, HOLD = 2.4;
  var QS = [
    { id: 'prime', q: 'What is a prime number?',
      opts: ['A number whose only factors are 1 and itself', 'Any odd number', 'A number times itself'], right: 0,
      why: 'A prime number is a counting number greater than 1 whose only factors are 1 and itself.' },
    { id: 'one', q: 'Is 1 a prime number?',
      opts: ['No, it is neither', 'Yes, it is the first prime', 'Yes, because it is odd'], right: 0,
      why: 'The number 1 is neither prime nor composite: its only factor is itself.' },
    { id: 'square', q: 'What is a square number?',
      opts: ['A whole number times itself', 'Any even number', 'A number with four factors'], right: 0,
      why: 'A square number is a whole number multiplied by itself, like 3 times 3.' },
    { id: 'nine', q: 'How many tiles make a square with 3 tiles on each side?',
      opts: ['9', '6', '12'], right: 0,
      why: 'Three rows of three: 9 tiles.' },
    { id: 'even', q: 'Which is the only even prime number?',
      opts: ['2', '4', '10'], right: 0,
      why: '2 is the only even prime: every other even number has 2 as a factor.' },
    { id: 'which', q: 'Which of these is a prime number?',
      opts: ['13', '15', '21'], right: 0,
      why: '13 is prime. 15 is 3 times 5, and 21 is 3 times 7.' },
    { id: 'comp', q: 'A counting number above 1 that is not prime is called what?',
      opts: ['Composite', 'A square number', 'Odd'], right: 0,
      why: 'A counting number greater than 1 that is not prime is a composite number.' },
    { id: 'row', q: 'Why can a prime number of tiles only make one long row?',
      opts: ['Its only factors are 1 and itself', 'Prime numbers are big', 'Tiles do not fit'], right: 0,
      why: 'Its only factors are 1 and itself, so the only equal rows are one row of all of them.' }
  ];
  GG.PRIME_FACTS = [
    'A prime number is a counting number greater than 1 whose only factors are 1 and itself.',
    'The prime numbers less than 20 are 2, 3, 5, 7, 11, 13, 17 and 19.',
    'A counting number greater than 1 that is not prime is called a composite number.',
    'The number 1 is neither prime nor composite. Its only factor is itself.',
    '2 is the only even prime number: every other even number has 2 as a factor.',
    'A square number is a whole number multiplied by itself, like 3 \u00d7 3 = 9.',
    'A square with three tiles on each side has nine tiles in all.',
    'The square numbers up to 100 are 1, 4, 9, 16, 25, 36, 49, 64, 81 and 100.',
    'A prime number of tiles can only be laid in equal rows as one long row, as its only factors are 1 and itself.',
    'A composite number of tiles can be laid in more than one equal row, as a rectangle.'
  ];

  /* ---------- the things on the left, painted once ---------- */
  var TAU = Math.PI * 2, GOLD = '#ffd84a';
  function words(c, t, x, y, px, col) { c.font = '800 ' + px + 'px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = col; c.fillText(t, x, y); }
  function paintThing(c, id) {
    c.lineCap = 'round'; c.lineJoin = 'round';
    var i, j;
    rect(c, '#e8eaf0', 18, 54, 184, 248);
    if (id === 'socks') {
      [[64, '#e8508a'], [136, '#3a8ad0']].forEach(function (S) {
        rect(c, S[1], S[0] - 18, 90, 36, 120); c.fillStyle = S[1]; ell(c, S[0] + 10, 214, 32, 20); rect(c, '#ffffff', S[0] - 18, 90, 36, 14);
        nib(c, 'rgba(255,255,255,0.6)', 4); sline(c, S[0] - 18, 140, S[0] + 18, 140); sline(c, S[0] - 18, 160, S[0] + 18, 160);
      });
    } else if (id === 'seastar') {
      rect(c, '#e8d8a8', 18, 54, 184, 248);
      c.fillStyle = '#e8703a'; c.beginPath();
      for (i = 0; i < 10; i++) { var a = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? 26 : 70; c.lineTo(110 + Math.cos(a) * rr, 178 + Math.sin(a) * rr); }
      c.closePath(); c.fill(); c.fillStyle = '#f8a060'; for (i = 0; i < 5; i++) { var a2 = -Math.PI / 2 + i * TAU / 5; circ(c, 110 + Math.cos(a2) * 34, 178 + Math.sin(a2) * 34, 4); circ(c, 110 + Math.cos(a2) * 50, 178 + Math.sin(a2) * 50, 3); }
    } else if (id === 'week') {
      rect(c, '#ffffff', 28, 120, 164, 110); nib(c, '#8a8a90', 2); c.strokeRect(28, 120, 164, 110);
      ['M', 'T', 'W', 'T', 'F', 'S', 'S'].forEach(function (d, k) { var x = 40 + k * 23.5; rect(c, k > 4 ? '#f8d8d8' : '#e8f0f8', x - 10, 140, 20, 70); words(c, d, x, 175, 15, '#2a2a3e'); });
      words(c, 'WEEK', 110, 104, 18, '#5a5a7a');
    } else if (id === 'team') {
      rect(c, '#5aa04a', 18, 54, 184, 248); nib(c, '#ffffff', 2); c.strokeRect(28, 64, 164, 228); sline(c, 28, 178, 192, 178); c.beginPath(); c.arc(110, 178, 24, 0, TAU); c.stroke();
      [[110, 280], [50, 240], [90, 240], [130, 240], [170, 240], [60, 200], [110, 205], [160, 200], [60, 150], [110, 140], [160, 150]].forEach(function (p, k) { c.fillStyle = k ? '#d0302a' : '#f0c020'; circ(c, p[0], p[1] - 8, 9); });
    } else if (id === 'table') {
      rect(c, '#e6dccc', 18, 54, 184, 248);
      c.fillStyle = '#a8743a'; c.beginPath(); c.moveTo(40, 150); c.lineTo(180, 150); c.lineTo(160, 120); c.lineTo(60, 120); c.closePath(); c.fill();
      rect(c, '#8a5a2a', 40, 150, 140, 12);
      [[48, 162], [168, 162], [66, 150], [150, 150]].forEach(function (p, k) { rect(c, k < 2 ? '#7a4a20' : '#6a3a18', p[0], p[1], 8, k < 2 ? 110 : 92); });
    } else if (id === 'grid') {
      nib(c, '#3a3a4a', 6); for (i = 1; i < 3; i++) { sline(c, 36 + i * 50, 104, 36 + i * 50, 254); sline(c, 36, 104 + i * 50, 186, 104 + i * 50); }
      nib(c, '#d0302a', 6); sline(c, 48, 116, 74, 142); sline(c, 74, 116, 48, 142); sline(c, 148, 216, 174, 242); sline(c, 174, 216, 148, 242);
      nib(c, '#3a6ac8', 6); c.beginPath(); c.arc(111, 179, 14, 0, TAU); c.stroke(); c.beginPath(); c.arc(161, 129, 14, 0, TAU); c.stroke();
    } else if (id === 'chess') {
      for (i = 0; i < 8; i++) for (j = 0; j < 8; j++) rect(c, (i + j) % 2 ? '#6a4a2a' : '#f0e0c0', 30 + i * 20, 98 + j * 20, 20, 20);
      nib(c, '#3a2a1a', 3); c.strokeRect(30, 98, 160, 160);
    } else if (id === 'century') {
      c.fillStyle = '#f0e0b0'; rect(c, '#f0e0b0', 40, 100, 140, 150); c.fillStyle = '#d8c090'; ell(c, 40, 175, 10, 75); ell(c, 180, 175, 10, 75);
      words(c, '100', 110, 160, 48, '#5a3a1a'); words(c, 'YEARS', 110, 206, 20, '#5a3a1a');
    } else if (id === 'dice') {
      /* a dice opened out flat: its six faces */
      [[2, 1], [1, 2], [2, 2], [3, 2], [2, 3], [2, 4]].forEach(function (p, k) {
        var x = 26 + p[0] * 38, y = 60 + p[1] * 44; rect(c, '#fdfdfb', x, y, 36, 36); nib(c, '#8a8a90', 2); c.strokeRect(x, y, 36, 36);
        words(c, String(k + 1), x + 18, y + 19, 18, '#2a2a3e');
      });
    } else if (id === 'spider') {
      rect(c, '#e8eef0', 18, 54, 184, 248); nib(c, '#c8ccd4', 1.5); for (i = 0; i < 8; i++) { var a3 = i * TAU / 8; sline(c, 110, 170, 110 + Math.cos(a3) * 92, 170 + Math.sin(a3) * 92); }
      nib(c, '#2a2a2e', 4); for (i = 0; i < 4; i++) { var dy = -24 + i * 16; c.beginPath(); c.moveTo(102, 174 + dy * 0.4); c.lineTo(66, 150 + dy * 1.6); c.lineTo(48, 176 + dy * 2); c.stroke(); c.beginPath(); c.moveTo(118, 174 + dy * 0.4); c.lineTo(154, 150 + dy * 1.6); c.lineTo(172, 176 + dy * 2); c.stroke(); }
      c.fillStyle = '#2a2a2e'; ell(c, 110, 190, 18, 22); circ(c, 110, 160, 12);
    } else if (id === 'toes') {
      rect(c, '#dcecf8', 18, 54, 184, 248);
      [62, 158].forEach(function (fx, side) {
        c.fillStyle = '#f0c8a0'; ell(c, fx, 210, 32, 56);
        for (i = 0; i < 5; i++) { var tx = fx + (side ? -1 : 1) * (-26 + i * 13), ty = 150 + Math.abs(i - 1) * 3; circ(c, tx, ty, i === 0 ? 9 : 7); }
      });
    } else {
      /* a year's calendar: twelve months */
      for (i = 0; i < 12; i++) { var mx = 32 + (i % 3) * 54, my = 76 + Math.floor(i / 3) * 54; rect(c, '#ffffff', mx, my, 48, 46); rect(c, ['#d0402a', '#3a6ac8', '#3a9a5a', '#e8a030'][Math.floor(i / 3)], mx, my, 48, 12); nib(c, '#9a9aa8', 1.5); c.strokeRect(mx, my, 48, 46); }
    }
  }

  /* ---------- the board on the right ---------- */
  var MX = 308, BG = '#181e24';
  var IX = { prime: 252, square: 308, neither: 364 }, IY = 86;
  function sign(c, k, x, y, s, col) {
    col = col || '#d8dee8';
    c.fillStyle = col; var t = s * 0.42, g = s * 0.12, i, j;
    if (k === 'prime') { for (i = 0; i < 3; i++) c.fillRect(x - s + i * (t + g) * 1.25, y - t / 2, t, t); }
    else if (k === 'square') { for (i = 0; i < 2; i++) for (j = 0; j < 2; j++) c.fillRect(x - t - g / 2 + i * (t + g), y - t - g / 2 + j * (t + g), t, t); }
    else { for (i = 0; i < 3; i++) for (j = 0; j < 2; j++) c.fillRect(x - s * 0.8 + i * (t + g), y - t - g / 2 + j * (t + g), t, t); }
  }
  function board(c, C, e, t) {
    GG.dr.signs(c, PM, 'screen-primes', BG, 0.6, function (e2) { KINDS.forEach(function (K) { sign(e2, K.id, IX[K.id], IY, 13); }); });
    if (e <= 0) return;
    var k = C.k, g = ease(clamp((e - 0.15) / 0.6, 0, 1)), d = clamp((e - 0.5) / 0.3, 0, 1), i;
    c.globalAlpha = clamp(e * 3, 0, 1); nib(c, GOLD, 3); c.beginPath(); c.arc(IX[k], IY, 21, 0, TAU); c.stroke();
    c.globalAlpha = clamp(e * 2.5, 0, 1);
    /* the card's number of tiles, laid one at a time into its rows */
    var sz = Math.min(26, Math.floor(150 / C.c), Math.floor(130 / C.r)), gp = Math.max(1, Math.round(sz / 6)), tw = C.c * sz, th = C.r * sz;
    var x0 = MX - tw / 2, y0 = 200 - th / 2, m = Math.floor(g * C.n + 0.0001);
    for (i = 0; i < m; i++) rect(c, (Math.floor(i / C.c) + i % C.c) % 2 ? '#e8c040' : GOLD, x0 + (i % C.c) * sz + gp / 2, y0 + Math.floor(i / C.c) * sz + gp / 2, sz - gp, sz - gp);
    c.globalAlpha = d;
    c.font = '800 15px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = GOLD;
    c.fillText(C.r === 1 ? C.n + ' in one row' : C.r + ' rows of ' + C.c, MX, 282);
    c.fillStyle = '#d4dae4'; c.fillText(kindOf(k).name.toLowerCase(), MX, 122);
    c.globalAlpha = 1;
  }
  var SAY = { prime: 'only one row', square: 'makes a square', neither: 'makes a rectangle' };

  /* the key at the side: the three signs */
  function icon(c, id, x, y) {
    rect(c, BG, x - 16, y - 16, 32, 32);
    sign(c, id, x, y, 10);
  }
  var effect = GG.dr.keyFx('Prime, square or neither', KINDS, icon);

  /* ------------------------------------------------------------------ */
  var PM = GG.Primes = GG.dr.kit('primes', CARDS, KINDS, QS, RUN, HOLD, PER_DAY), order = PM.order, cardOf = PM.cardOf, kindOf = PM.kindOf;
  GG.pickTable(PM, {
    key: 'primes', pre: 'pm', per: PER_DAY, order: order, qs: QS, facts: GG.PRIME_FACTS, next: 'nextCard',
    intro: 'A prime number has only two factors, 1 and itself, so its tiles only make one long row. A square number is a whole number times itself, so its tiles make a square. Other numbers make a rectangle.',
    q: 'Is the number prime, square or neither?',
    run: 'Watch its tiles laid out\u2026', more: 'And a question about numbers:',
    at: 'the numbers board'
  });
  GG.tableBase(PM, { label: ['NUMBERS', 'numbers board'], prompt: ['Tap to find out about prime and square numbers', 'Tap to look at today\u2019s numbers cards'], spot: [164, -1180, -300, 8, true, 2], key: 'primes', pre: 'pm', hint: 'Near here there is a numbers board. Is each number prime, square or neither?', wait: WAIT, qs: QS, cw: CW, ch: CH,
    /* a board with a gold square of tiles, on a stand. Painted once */
    sprite: [50, 54, function (c) {
      GG.dr.stand(c);
      c.fillStyle = BG; c.fillRect(-18, -46, 36, 30);
      c.fillStyle = GOLD; for (var i = 0; i < 3; i++) for (var j = 0; j < 3; j++) c.fillRect(-10 + i * 7, -41 + j * 7, 6, 6);
    }], draw: ['pm-stage', GG.dr.scene(PM, 'screen-primes', BG, '#e2e6ea', '#f2f4f6', '#e2e6ea', paintThing, board, label, SAY), effect, cardOf, order, kindOf, RUN, HOLD, 508, true] });
})(window.GG = window.GG || {});
