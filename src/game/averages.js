/* Guin's Garden - v1.243: Mean, median or mode?

   A tally board: on the left of the card, a few numbers from everyday
   things, like marbles in three bags, five friends' heights, shoe sizes or
   dice rolls; on the right, a dark board with three little signs along the
   top. Each day three cards come up, one at a time, out of twelve, and she
   says whether the question on the card is asking for the mean (share it
   all out equally), the median (the middle one in order) or the mode (the
   one that comes up most often). Then the numbers stand up as gold bars:
   they level out to the mean, line up in order with the middle one lit, or
   stack up as dots with the tallest stack lit.
   Every fact was checked (December 2026):
   - OpenStax, Contemporary Mathematics, 8.3 Mean, Median, and Mode: the
     mean of a dataset is the sum of all the data values, divided by the
     number of values; the median is the middle value (with an even number
     of values, pick the two closest to the middle and choose the number
     exactly between them, so it may not be one of the values); the mode is
     the value that appears most often; with two modes the data are
     bimodal; the mean is sensitive to extreme values, while the median
     isn't; for data that are really categories, the mode is probably the
     best choice.
   - The rest is adding and counting, written out on each card.
   Sparkles: 1 for each day's three, 1 more when all three were right, and
   1 for each of eight questions answered (one a day, after the three).
   Saved: Save.data.averages = { days, right (days with all three right),
   best, day, got (that day's answers: card id -> kind id), gotDay, q, qDay,
   qId, hinted }. */
(function (GG) {
  'use strict';
  var label = GG.dr.pillFn('rgba(26,30,38,0.8)');
  var rect = GG.dr.rect, nib = GG.dr.nib, sline = GG.dr.sline;
  var clamp = GG.dr.clamp, ease = GG.dr.ease, circ = GG.dr.circ, ell = GG.dr.ell;
  var WAIT = 5145;
  var CW = 600, CH = 400;
  var PER_DAY = 3;
  var KINDS = [
    { id: 'mean', name: 'Mean', short: 'Mean', secret: 'Share it out equally' },
    { id: 'median', name: 'Median', short: 'Median', secret: 'The middle one' },
    { id: 'mode', name: 'Mode', short: 'Mode', secret: 'The most common' }
  ];
  /* d: the numbers (or, with cats, which of the cats each one is); ans: said
     under the board */
  var CARDS = [
    { id: 'marbles', k: 'mean', d: [2, 4, 9], ans: 'all level: 5 each', name: 'Bags of marbles', ask: 'The number in each bag if three bags of 2, 4 and 9 marbles were shared out equally.',
      says: 'Mean! 2 + 4 + 9 = 15, and 15 shared between 3 bags is 5 each.' },
    { id: 'coins', k: 'mean', d: [1, 2, 6], ans: 'all level: 3 each', name: 'Saving coins', ask: 'Coins saved a week, if 1, 2 and 6 coins over three weeks had been the same every week.',
      says: 'Mean! 1 + 2 + 6 = 9 coins, and 9 shared by 3 weeks is 3 a week.' },
    { id: 'points', k: 'mean', d: [4, 6, 8, 10], ans: 'all level: 7 each', name: 'Points in four games', ask: 'Points in four games, 4, 6, 8 and 10, added up and shared between the four games.',
      says: 'Mean! 4 + 6 + 8 + 10 = 28, and 28 divided by 4 is 7 points a game.' },
    { id: 'rain', k: 'mean', d: [1, 3, 4, 4], ans: 'all level: 3 mm each', name: 'Four rainy days', ask: 'Rain a day, if 1, 3, 4 and 4 mm over four days had been the same every day.',
      says: 'Mean! 1 + 3 + 4 + 4 = 12 mm, and 12 shared by 4 days is 3 mm a day.' },
    { id: 'heights', k: 'median', d: [131, 120, 140, 125, 138], ans: 'the middle: 131 cm', name: 'Five friends', ask: 'The friend in the middle when five friends line up by height: 120, 125, 131, 138 and 140 cm.',
      says: 'Median! In order, the middle one of five is the third: 131 cm.' },
    { id: 'race', k: 'median', d: [12, 9, 40, 10, 15], ans: 'the middle: 12 seconds', name: 'A running race', ask: 'The middle time of 9, 10, 12, 15 and 40 seconds, which one slow runner hardly changes.',
      says: 'Median! In order the middle time is 12 seconds, however slow the slowest runner is.' },
    { id: 'cards', k: 'median', d: [3, 8, 1, 6, 4], ans: 'the middle: 4', name: 'Number cards', ask: 'The card in the middle when 3, 8, 1, 6 and 4 are put in order.',
      says: 'Median! In order they are 1, 3, 4, 6, 8, so 4 is in the middle.' },
    { id: 'even', k: 'median', d: [2, 4, 6, 10], ans: 'halfway: 5', name: 'An even number', ask: 'The number halfway between the middle two of 2, 4, 6 and 10.',
      says: 'Median! With four numbers, it is halfway between the middle two, 4 and 6: that is 5.' },
    { id: 'shoes', k: 'mode', d: [3, 2, 3, 4, 3, 5], ans: 'most often: size 3', name: 'Shoe sizes', ask: 'The shoe size sold most often today: 3, 2, 3, 4, 3 and 5.',
      says: 'Mode! Size 3 was sold three times, more than any other size.' },
    { id: 'dice', k: 'mode', d: [6, 2, 6, 3, 6, 1], ans: 'most often: 6', name: 'Dice rolls', ask: 'The number that came up most often in six rolls of a dice: 6, 2, 6, 3, 6 and 1.',
      says: 'Mode! 6 came up three times, more than any other number.' },
    { id: 'colours', k: 'mode', cats: [['blue', '#3a7ad0'], ['red', '#d0302a'], ['green', '#3a9a4a']], d: [0, 1, 0, 2, 0], ans: 'most often: blue', name: 'Favourite colours', ask: 'The most popular of five friends\u2019 favourite colours: blue, red, blue, green and blue.',
      says: 'Mode! Blue was chosen three times. Colours are not numbers, so the mode is the one to use.' },
    { id: 'birds', k: 'mode', cats: [['robin', '#e0603a'], ['sparrow', '#9a7450']], d: [0, 1, 1, 0, 1], ans: 'most often: sparrow', name: 'Birds at the feeder', ask: 'The bird seen most often at the feeder: robin, sparrow, sparrow, robin and sparrow.',
      says: 'Mode! Sparrows came three times and robins twice.' }
  ];
  var RUN = 3.6, HOLD = 2.4;
  var QS = [
    { id: 'mean', q: 'How do you find the mean of some numbers?',
      opts: ['Add them up and divide by how many there are', 'Pick the middle one', 'Pick the most common one'], right: 0,
      why: 'The mean is all the numbers added up, then divided by how many numbers there are.' },
    { id: 'median', q: 'What is the median of 3, 7 and 9?',
      opts: ['7', '9', '3'], right: 0,
      why: 'In order, 7 is the middle one of the three.' },
    { id: 'mode', q: 'What is the mode of 2, 5, 5 and 8?',
      opts: ['5', '2', '8'], right: 0,
      why: '5 appears twice, more often than any other number.' },
    { id: 'meanq', q: 'What is the mean of 2, 4 and 6?',
      opts: ['4', '6', '12'], right: 0,
      why: '2 + 4 + 6 = 12, and 12 divided by 3 is 4.' },
    { id: 'even', q: 'What is the median of 2, 4, 6 and 8?',
      opts: ['5', '4', '6'], right: 0,
      why: 'With four numbers, it is halfway between the middle two, 4 and 6: that is 5.' },
    { id: 'cat', q: 'Which one works for favourite colours, which are not numbers?',
      opts: ['The mode', 'The mean', 'The median'], right: 0,
      why: 'You cannot add up or put colours in order, but you can count which is most common: the mode.' },
    { id: 'outlier', q: 'Which one hardly changes when one number is very big?',
      opts: ['The median', 'The mean', 'Neither'], right: 0,
      why: 'One very big number pulls the mean up a lot, but the median stays in the middle.' },
    { id: 'two', q: 'What are numbers with two modes called?',
      opts: ['Bimodal', 'Median', 'Even'], right: 0,
      why: 'When there are two modes, the numbers are called bimodal.' }
  ];
  GG.AVERAGE_FACTS = [
    'The mean is all the values added up, then divided by how many values there are.',
    'The mean is how many each would get if everything were shared out equally.',
    'The median is the middle value when the values are put in order.',
    'When there is an even number of values, the median is exactly halfway between the two middle ones.',
    'The mode is the value that appears most often.',
    'If there are two modes, the values are called bimodal.',
    'One very big or very small value changes the mean a lot, but hardly changes the median.',
    'For things that are not numbers, like favourite colours, the mode is the one to use.',
    'The median of 1, 3, 4, 6 and 8 is 4: two values are below it and two above.',
    'The mean of 2, 4 and 9 is 5: they add up to 15, and 15 shared by 3 is 5.'
  ];

  /* ---------- the pictures on the left, painted once ---------- */
  var TAU = Math.PI * 2, GOLD = '#ffd84a';
  function words(c, t, x, y, px, col) { c.font = '800 ' + px + 'px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = col; c.fillText(t, x, y); }
  function strip(c, C) {
    rect(c, '#ffffff', 22, 252, 176, 40); nib(c, '#8a8e98', 2); c.strokeRect(22, 252, 176, 40);
    /* as big as fits, but never under 15 px */
    var t = C.d.join(', '), px = 22;
    for (; px > 15; px--) { c.font = '800 ' + px + 'px Nunito, sans-serif'; if (c.measureText(t).width <= 164) break; }
    words(c, t, 110, 273, px, '#2a2a3e');
  }
  function card(c, x, y, n) { rect(c, '#ffffff', x - 15, y - 21, 30, 42); nib(c, '#8a8e98', 1.5); c.strokeRect(x - 15, y - 21, 30, 42); words(c, String(n), x, y + 1, 20, '#2a2a3e'); }
  function pip(c, x, y, n) {
    rect(c, '#fdfdfb', x - 14, y - 14, 28, 28); nib(c, '#8a8e98', 1.5); c.strokeRect(x - 14, y - 14, 28, 28);
    var P = { 1: [[0, 0]], 2: [[-1, -1], [1, 1]], 3: [[-1, -1], [0, 0], [1, 1]], 6: [[-1, -1], [-1, 0], [-1, 1], [1, -1], [1, 0], [1, 1]] }[n];
    c.fillStyle = '#2a2a3e'; P.forEach(function (p) { circ(c, x + p[0] * 7, y + p[1] * 7, 2.6); });
  }
  function bird(c, x, y, robin) {
    c.fillStyle = '#9a7450'; ell(c, x, y, 13, 10); circ(c, x + 10, y - 7, 7);
    if (robin) { c.fillStyle = '#e0603a'; ell(c, x + 6, y - 1, 7, 7); }
    c.fillStyle = '#6a5038'; c.beginPath(); c.moveTo(x - 10, y - 2); c.lineTo(x - 22, y - 8); c.lineTo(x - 20, y + 2); c.fill();
    c.fillStyle = '#e8b040'; c.beginPath(); c.moveTo(x + 16, y - 8); c.lineTo(x + 22, y - 6); c.lineTo(x + 16, y - 4); c.fill();
    c.fillStyle = '#1a1a1a'; circ(c, x + 12, y - 8, 1.6);
  }
  function paintThing(c, id) {
    c.lineCap = 'round'; c.lineJoin = 'round';
    var C = byId[id], i, j;
    rect(c, '#eef0f4', 18, 54, 184, 248);
    if (id === 'marbles') {
      var MC = ['#3a7ad0', '#d0302a', '#3a9a4a', '#e8a030', '#9a4ac8'];
      C.d.forEach(function (n, b) {
        var bx = 46 + b * 64; c.fillStyle = '#d8c8a8'; ell(c, bx, 200, 26, 34); c.fillStyle = '#c8b898'; ell(c, bx, 172, 18, 6);
        for (j = 0; j < n; j++) { c.fillStyle = MC[j % 5]; circ(c, bx - 12 + (j % 3) * 12, 222 - Math.floor(j / 3) * 13, 5.5); }
      });
    } else if (id === 'coins') {
      C.d.forEach(function (n, b) { var bx = 50 + b * 60; for (j = 0; j < n; j++) { c.fillStyle = j % 2 ? '#d8a830' : '#e8c048'; ell(c, bx, 232 - j * 12, 22, 7); } words(c, 'Week ' + (b + 1), bx, 110, 15, '#5a5a7a'); });
    } else if (id === 'points') {
      rect(c, '#2a3a2a', 30, 80, 160, 150);
      C.d.forEach(function (n, b) { rect(c, '#e8eaee', 40 + b * 38, 110, 30, 40); words(c, String(n), 55 + b * 38, 131, 18, '#2a2a3e'); words(c, 'G' + (b + 1), 55 + b * 38, 175, 15, '#c8d8c8'); });
    } else if (id === 'rain') {
      C.d.forEach(function (n, b) {
        var bx = 44 + b * 44; rect(c, 'rgba(200,220,240,0.9)', bx - 12, 110, 24, 120); nib(c, '#8a8e98', 1.5); c.strokeRect(bx - 12, 110, 24, 120);
        rect(c, '#3a8ad0', bx - 11, 229 - n * 22, 22, n * 22);
        for (j = 1; j < 5; j++) sline(c, bx - 12, 230 - j * 22, bx - 6, 230 - j * 22);
      });
    } else if (id === 'heights') {
      C.d.forEach(function (h, b) {
        var bx = 38 + b * 36, top = 240 - (h - 100) * 3.6; c.fillStyle = ['#3a7ad0', '#d0508a', '#3a9a4a', '#e8a030', '#9a4ac8'][b];
        circ(c, bx, top, 9); rect(c, c.fillStyle, bx - 9, top + 10, 18, 232 - top - 10);
      });
      rect(c, '#8a8e98', 18, 240, 184, 4);
    } else if (id === 'race') {
      c.fillStyle = '#d8dce4'; circ(c, 110, 160, 62); c.fillStyle = '#ffffff'; circ(c, 110, 160, 54); rect(c, '#8a8e98', 102, 88, 16, 12);
      nib(c, '#2a2a3e', 4); sline(c, 110, 160, 110, 118); nib(c, '#d0302a', 3); sline(c, 110, 160, 140, 170);
      nib(c, '#8a8e98', 2); for (i = 0; i < 12; i++) { var a = i * TAU / 12; sline(c, 110 + Math.cos(a) * 46, 160 + Math.sin(a) * 46, 110 + Math.cos(a) * 52, 160 + Math.sin(a) * 52); }
    } else if (id === 'cards') {
      C.d.forEach(function (n, b) { card(c, 42 + b * 34, 160 + (b % 2) * 18, n); });
    } else if (id === 'even') {
      C.d.forEach(function (n, b) { card(c, 50 + b * 40, 170, n); });
    } else if (id === 'shoes') {
      C.d.forEach(function (n, b) {
        var bx = 40 + (b % 3) * 56, by = 126 + Math.floor(b / 3) * 66;
        c.fillStyle = ['#d0302a', '#3a7ad0', '#d0302a', '#3a9a4a', '#d0302a', '#e8a030'][b]; ell(c, bx + 6, by + 8, 22, 9); rect(c, c.fillStyle, bx - 16, by - 12, 14, 20);
        words(c, String(n), bx + 4, by - 16, 16, '#2a2a3e');
      });
    } else if (id === 'dice') {
      C.d.forEach(function (n, b) { pip(c, 48 + (b % 3) * 62, 130 + Math.floor(b / 3) * 70, n); });
    } else if (id === 'colours') {
      C.d.forEach(function (k, b) {
        var bx = 34 + b * 38; c.fillStyle = C.cats[k][1]; rect(c, '#c8ccd4', bx - 14, 150, 28, 46); rect(c, C.cats[k][1], bx - 14, 150, 28, 14); c.fillStyle = C.cats[k][1]; ell(c, bx, 150, 14, 5);
        words(c, C.cats[k][0], bx, 220 + (b % 2) * 18, 15, '#2a2a3e');
      });
    } else {
      rect(c, '#bfe0f4', 18, 54, 184, 248); nib(c, '#7a5030', 6); sline(c, 18, 196, 202, 186);
      C.d.forEach(function (k, b) { bird(c, 36 + b * 36, 178 - b * 2, k === 0); });
      words(c, 'robin, sparrow,', 110, 274, 15, '#5a5a7a'); words(c, 'sparrow, robin, sparrow', 110, 292, 15, '#5a5a7a');
    }
    if (!C.cats) strip(c, C);
    else if (id === 'colours') words(c, '3 blue, 1 red, 1 green', 110, 276, 15, '#5a5a7a');
  }

  /* ---------- the board on the right ---------- */
  var MX = 308, BG = '#1e2228';
  var IX = { mean: 252, median: 308, mode: 364 }, IY = 86;
  function sign(c, k, x, y, col) {
    col = col || '#d8dee8'; c.fillStyle = col;
    if (k === 'mean') { c.fillRect(x - 12, y - 2, 6, 10); c.fillRect(x - 4, y - 2, 6, 10); c.fillRect(x + 4, y - 2, 6, 10); nib(c, col, 2); sline(c, x - 14, y - 6, x + 12, y - 6); }
    else if (k === 'median') { c.globalAlpha *= 0.55; c.fillRect(x - 12, y + 2, 6, 6); c.fillRect(x + 6, y - 8, 6, 16); c.globalAlpha /= 0.55; c.fillRect(x - 3, y - 3, 6, 11); }
    else { circ(c, x - 8, y + 6, 3); circ(c, x, y + 6, 3); circ(c, x, y - 1, 3); circ(c, x, y - 8, 3); circ(c, x + 8, y + 6, 3); }
  }
  var BASE = 262, TALL = 100;
  function board(c, C, e, t) {
    GG.dr.signs(c, AV, 'screen-averages', BG, 0.6, function (e2) {
      KINDS.forEach(function (K) { sign(e2, K.id, IX[K.id], IY); });
      e2.fillStyle = 'rgba(255,255,255,0.18)'; e2.fillRect(224, BASE, 164, 2);
    });
    if (e <= 0) return;
    var k = C.k, g = clamp((e - 0.1) / 0.3, 0, 1), m = ease(clamp((e - 0.45) / 0.3, 0, 1)), d = clamp((e - 0.6) / 0.25, 0, 1), i, n = C.d.length;
    c.globalAlpha = clamp(e * 3, 0, 1); nib(c, GOLD, 3); c.beginPath(); c.arc(IX[k], IY, 21, 0, TAU); c.stroke();
    c.globalAlpha = 1;
    c.font = '800 15px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
    var sp = Math.min(34, 160 / n), BW = sp - 8, x0 = MX - sp * (n - 1) / 2;
    if (k === 'mode') {
      /* the values stack up as dots, one stack for each value */
      var keys = [], cnt = {};
      C.d.forEach(function (v) { if (!(v in cnt)) { cnt[v] = 0; keys.push(v); } });
      if (!C.cats) keys.sort(function (a, b) { return a - b; });
      var shown = Math.floor(g * n + 0.0001), top = 0, best = null, s2 = Math.min(40, 160 / keys.length), kx0 = MX - s2 * (keys.length - 1) / 2;
      for (i = 0; i < shown; i++) cnt[C.d[i]]++;
      keys.forEach(function (v) { if (cnt[v] > top) { top = cnt[v]; best = v; } });
      keys.forEach(function (v, j) {
        var x = kx0 + j * s2, lit = d > 0 && v === best;
        for (var q = 0; q < cnt[v]; q++) { c.fillStyle = lit ? GOLD : (C.cats ? C.cats[v][1] : '#8a92a8'); circ(c, x, BASE - 12 - q * 22, 9); }
        c.fillStyle = lit ? GOLD : '#d4dae4'; c.fillText(C.cats ? C.cats[v][0] : String(v), x, BASE - 10 - Math.max(cnt[v], 1) * 22);
      });
    } else {
      var vals = C.d.slice(), mean = vals.reduce(function (a, b) { return a + b; }, 0) / n;
      if (k === 'median') vals.sort(function (a, b) { return a - b; });
      var top2 = Math.max.apply(null, vals), sc = TALL / top2;
      for (i = 0; i < n; i++) {
        var p = clamp(g * n - i, 0, 1); if (p <= 0) continue;
        var v = k === 'mean' ? vals[i] + (mean - vals[i]) * m : vals[i], h = Math.max(3, v * sc) * ease(p), x = x0 + i * sp - BW / 2;
        var mid = k === 'median' && (n % 2 ? i === (n - 1) / 2 : i === n / 2 - 1 || i === n / 2);
        rect(c, mid && d > 0 ? GOLD : (k === 'mean' ? (i % 2 ? '#e8c040' : GOLD) : '#8a92a8'), x, BASE - h, BW, h);
        c.fillStyle = mid && d > 0 ? GOLD : '#e8ecf2';
        var lab = k === 'mean' && m > 0.98 ? (Math.round(mean * 10) / 10) : vals[i];
        c.fillText(String(lab), x0 + i * sp, BASE - h - 11);
      }
      if (k === 'mean' && m > 0) { nib(c, GOLD, 2); c.setLineDash([5, 4]); c.globalAlpha = m; sline(c, 226, BASE - mean * sc, 390, BASE - mean * sc); c.setLineDash([]); c.globalAlpha = 1; }
      if (k === 'median' && n % 2 === 0 && d > 0) { var hx = x0 + (n / 2 - 0.5) * sp; c.globalAlpha = d; c.fillStyle = GOLD; c.beginPath(); c.moveTo(hx, BASE + 4); c.lineTo(hx - 6, BASE + 13); c.lineTo(hx + 6, BASE + 13); c.fill(); c.globalAlpha = 1; }
    }
    c.globalAlpha = d;
    c.fillStyle = GOLD; c.fillText(C.ans, MX, 282);
    c.fillStyle = '#d4dae4'; c.fillText(kindOf(k).name.toLowerCase(), MX, 122);
    c.globalAlpha = 1;
  }
  var SAY = { mean: 'share out equally', median: 'the middle value', mode: 'the most common' };

  /* the key at the side: the three signs */
  function icon(c, id, x, y) {
    rect(c, BG, x - 16, y - 16, 32, 32);
    sign(c, id, x, y);
  }
  var effect = GG.dr.keyFx('Mean, median or mode', KINDS, icon);

  /* ------------------------------------------------------------------ */
  var byId = {}; CARDS.forEach(function (C) { byId[C.id] = C; });
  var AV = GG.Averages = GG.dr.kit('averages', CARDS, KINDS, QS, RUN, HOLD, PER_DAY), order = AV.order, cardOf = AV.cardOf, kindOf = AV.kindOf;
  GG.pickTable(AV, {
    key: 'averages', pre: 'av', per: PER_DAY, order: order, qs: QS, facts: GG.AVERAGE_FACTS, next: 'nextCard',
    intro: 'There are three ways to find a number that stands for a whole set. The mean shares everything out equally, the median is the middle one in order, and the mode is the one that comes up most often.',
    q: 'Does the question ask for the mean, the median or the mode?',
    run: 'Watch the numbers\u2026', more: 'And a question about mean, median and mode:',
    at: 'the tally board'
  });
  GG.tableBase(AV, { label: ['AVERAGES', 'tally board'], prompt: ['Tap to find out about mean, median and mode', 'Tap to look at today\u2019s tally cards'], spot: [170, -1180, -300, 8, true, 2], key: 'averages', pre: 'av', hint: 'Near here there is a tally board. Does each question ask for the mean, the median or the mode?', wait: WAIT, qs: QS, cw: CW, ch: CH,
    /* a dark board with gold bars levelled under a dashed line, on a stand. Painted once */
    sprite: [50, 54, function (c) {
      GG.dr.stand(c);
      c.fillStyle = BG; c.fillRect(-18, -46, 36, 30);
      c.fillStyle = GOLD; c.fillRect(-13, -30, 7, 12); c.fillRect(-3, -30, 7, 12); c.fillRect(7, -30, 7, 12);
      c.fillStyle = '#ffffff'; c.fillRect(-15, -34, 4, 1.5); c.fillRect(-8, -34, 4, 1.5); c.fillRect(-1, -34, 4, 1.5); c.fillRect(6, -34, 4, 1.5); c.fillRect(13, -34, 3, 1.5);
    }], draw: ['av-stage', GG.dr.scene(AV, 'screen-averages', BG, '#e2e6ea', '#f2f4f6', '#e2e6ea', paintThing, board, label, SAY), effect, cardOf, order, kindOf, RUN, HOLD, 508, true] });
})(window.GG = window.GG || {});
