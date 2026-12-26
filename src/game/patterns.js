/* Guin's Garden - v1.241: Add, take away or double?

   A number pattern board: on the left of the card, a pattern of four
   numbers from everyday things, like rows of tulips, the Mondays in a month,
   a rocket's countdown or a sheet of paper folded again and again; on the
   right, a dark board with three little signs along the top. Each day
   three cards come up, one at a time, out of twelve, and she says whether
   the pattern adds the same number each time, takes away the same number
   each time, or doubles. Then the four numbers rise on the board as gold
   bars, one at a time, and a fifth bar shows the number that comes next.
   Every fact was checked (December 2026):
   - OpenStax, Intermediate Algebra 2e, 12.2 Arithmetic Sequences and the
     chapter 12 key terms: an arithmetic sequence is a sequence where the
     difference between consecutive terms is constant, the common
     difference; it may be negative (10, 3, -4, -11 has a common difference
     of -7); each term is found by adding the common difference to the one
     before. A geometric sequence is a sequence where the ratio between
     consecutive terms is always the same, the common ratio.
   - OpenStax, Biology 2e, chapter 10 key terms: the cell cycle is an
     ordered series of events involving cell growth and cell division that
     produces two new daughter cells.
   - The rest is counting: a week has 7 days (as on the prime number board),
     a spider has 8 legs (as on the place value board), each fold of a
     sheet doubles its layers, everyone has two parents, 2 doubled ten times
     from 1 is 1,024.
   Sparkles: 1 for each day's three, 1 more when all three were right, and
   1 for each of eight questions answered (one a day, after the three).
   Saved: Save.data.patterns = { days, right (days with all three right),
   best, day, got (that day's answers: card id -> kind id), gotDay, q,
   qDay, qId, hinted }. */
(function (GG) {
  'use strict';
  var label = GG.dr.pillFn('rgba(28,32,44,0.8)');
  var rect = GG.dr.rect, nib = GG.dr.nib, sline = GG.dr.sline;
  var clamp = GG.dr.clamp, ease = GG.dr.ease, circ = GG.dr.circ, ell = GG.dr.ell;
  var WAIT = 5085;
  var CW = 600, CH = 400;
  var PER_DAY = 3;
  var KINDS = [
    { id: 'add', name: 'Add', short: 'Add', secret: 'Up by the same' },
    { id: 'take', name: 'Take away', short: 'Take away', secret: 'Down by the same' },
    { id: 'double', name: 'Double', short: 'Double', secret: 'Two times as many' }
  ];
  /* s: the pattern's four numbers and the next one; step: said under the bars */
  var CARDS = [
    { id: 'tulips', k: 'add', s: [3, 6, 9, 12, 15], step: '+3 each time', name: 'Rows of tulips', ask: 'Rows of 3 tulips: one row has 3, then there are 6, 9 and 12 tulips.',
      says: 'Add! Each new row adds 3 more tulips: 3, 6, 9, 12, and next 15.' },
    { id: 'spiders', k: 'add', s: [8, 16, 24, 32, 40], step: '+8 each time', name: 'Spiders\u2019 legs', ask: 'Spiders\u2019 legs: 8 for one spider, 16 for two, then 24 and 32.',
      says: 'Add! Each spider adds 8 more legs. 8 to 16 looks like doubling, but 16 to 24 is adding 8 again. Next comes 40.' },
    { id: 'mondays', k: 'add', s: [1, 8, 15, 22, 29], step: '+7 each time', name: 'The Mondays', ask: 'If the 1st of a month is a Monday, the Mondays are the 1st, 8th, 15th and 22nd.',
      says: 'Add! A week has 7 days, so each Monday is 7 days after the one before. Next: the 29th.' },
    { id: 'tens', k: 'add', s: [10, 20, 30, 40, 50], step: '+10 each time', name: 'Bundles of ten', ask: 'Counting bundles of ten sticks: 10, 20, 30, 40.',
      says: 'Add! Each bundle adds 10 more sticks. Next comes 50.' },
    { id: 'countdown', k: 'take', s: [10, 9, 8, 7, 6], step: '-1 each time', name: 'A countdown', ask: 'A rocket\u2019s countdown: 10, 9, 8, 7.',
      says: 'Take away! A countdown takes away 1 each time, all the way down to 0.' },
    { id: 'seeds', k: 'take', s: [25, 20, 15, 10, 5], step: '-5 each time', name: 'A seed packet', ask: 'A packet of 25 seeds, with 5 planted each day: 25, 20, 15, then 10 left.',
      says: 'Take away! 5 seeds go each day. Next there are 5 left.' },
    { id: 'pages', k: 'take', s: [50, 40, 30, 20, 10], step: '-10 each time', name: 'A book', ask: 'A 50 page book, with 10 pages read each day: 50, 40, 30, then 20 pages to go.',
      says: 'Take away! 10 fewer pages each day. Next, 10 to go.' },
    { id: 'month', k: 'take', s: [30, 23, 16, 9, 2], step: '-7 each time', name: 'Days left in a month', ask: 'Days left in a 30 day month as each week goes by: 30, 23, 16, 9.',
      says: 'Take away! A week of 7 days goes by each time. After the next week, 2 days are left.' },
    { id: 'fold', k: 'double', s: [1, 2, 4, 8, 16], step: 'doubles each time', name: 'A folded sheet', ask: 'Folding a sheet of paper in half, again and again: 1, 2, 4, then 8 layers.',
      says: 'Double! Each fold doubles the layers. One more fold makes 16.' },
    { id: 'cells', k: 'double', s: [1, 2, 4, 8, 16], step: 'doubles each time', name: 'Dividing cells', ask: 'One cell divides into two, then each of those divides: 1, 2, 4, 8 cells.',
      says: 'Double! Each cell divides into two new cells, so the number doubles. Next: 16.' },
    { id: 'family', k: 'double', s: [2, 4, 8, 16, 32], step: 'doubles each time', name: 'A family tree', ask: 'Parents, grandparents, great-grandparents and great-great-grandparents: 2, 4, 8, 16.',
      says: 'Double! Everyone has two parents, so each step back there are twice as many. Next: 32.' },
    { id: 'stickers', k: 'double', s: [3, 6, 12, 24, 48], step: 'doubles each time', name: 'A sticker collection', ask: 'A sticker collection that doubles every week: 3, 6, 12, 24 stickers.',
      says: 'Double! Each week there are two times as many stickers. Next week: 48.' }
  ];
  var RUN = 3.6, HOLD = 2.4;
  var QS = [
    { id: 'next', q: 'What comes next: 5, 10, 15, 20?',
      opts: ['25', '30', '40'], right: 0,
      why: 'The pattern adds 5 each time, so 20 and 5 more makes 25.' },
    { id: 'down', q: 'What comes next: 20, 17, 14, 11?',
      opts: ['8', '9', '10'], right: 0,
      why: 'The pattern takes away 3 each time, so 11 take away 3 is 8.' },
    { id: 'dbl', q: 'What comes next: 3, 6, 12, 24?',
      opts: ['48', '27', '36'], right: 0,
      why: 'Each number is double the one before, so after 24 comes 48.' },
    { id: 'rule', q: 'What is the rule in 2, 4, 8, 16?',
      opts: ['Double each time', 'Add 2 each time', 'Add 4 each time'], right: 0,
      why: '2 to 4 could be adding 2, but 4 to 8 adds 4: it doubles each time.' },
    { id: 'diff', q: 'In 4, 7, 10, 13, the 3 added each time is called what?',
      opts: ['The common difference', 'The total', 'The answer'], right: 0,
      why: 'When the gap between one number and the next is always the same, it is called the common difference.' },
    { id: 'fold', q: 'How many layers does a sheet of paper have after three folds in half?',
      opts: ['8', '6', '3'], right: 0,
      why: 'Each fold doubles the layers: 2, then 4, then 8.' },
    { id: 'week', q: 'If the 2nd of a month is a Tuesday, which date is the next Tuesday?',
      opts: ['The 9th', 'The 8th', 'The 10th'], right: 0,
      why: 'A week has 7 days, and 2 and 7 more makes the 9th.' },
    { id: 'cell', q: 'When a cell divides, how many new cells does it make?',
      opts: ['Two', 'One', 'Ten'], right: 0,
      why: 'Cell division makes two new cells, called daughter cells.' }
  ];
  GG.PATTERN_FACTS = [
    'In some number patterns the same number is added each time, like 3, 6, 9, 12.',
    'In others the same number is taken away each time, like 20, 15, 10, 5.',
    'When the gap between one number and the next is always the same, that gap is called the common difference.',
    'In a doubling pattern each number is two times the one before, like 1, 2, 4, 8.',
    'When each number is the one before multiplied by the same amount, that amount is called the common ratio. For doubling it is 2.',
    'Doubling grows faster and faster: start at 1 and double it ten times, and you reach 1,024.',
    'A week has 7 days, so the same day of the week comes round every 7 days, like the 1st, 8th, 15th, 22nd and 29th.',
    'Each time you fold a sheet of paper in half, its layers double: 2, then 4, then 8.',
    'When a cell divides, it makes two new cells, called daughter cells.',
    'Everyone has 2 parents, 4 grandparents and 8 great-grandparents.'
  ];

  /* ---------- the pictures on the left, painted once ---------- */
  var TAU = Math.PI * 2, GOLD = '#ffd84a';
  function words(c, t, x, y, px, col) { c.font = '800 ' + px + 'px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = col; c.fillText(t, x, y); }
  /* the pattern's four numbers on a strip along the bottom */
  function strip(c, C) {
    rect(c, '#ffffff', 26, 252, 168, 40); nib(c, '#8a8e98', 2); c.strokeRect(26, 252, 168, 40);
    words(c, C.s.slice(0, 4).join(', '), 110, 273, 22, '#2a2a3e');
  }
  function tulip(c, x, y, col) {
    nib(c, '#3a8a3a', 3); sline(c, x, y, x, y + 26);
    c.fillStyle = col; c.beginPath(); c.moveTo(x - 9, y - 12); c.lineTo(x - 4, y - 4); c.lineTo(x, y - 13); c.lineTo(x + 4, y - 4); c.lineTo(x + 9, y - 12); c.quadraticCurveTo(x + 10, y + 4, x, y + 4); c.quadraticCurveTo(x - 10, y + 4, x - 9, y - 12); c.fill();
  }
  function spider(c, x, y, s) {
    c.save(); c.translate(x, y); c.scale(s, s); nib(c, '#2a2a2e', 2.2);
    for (var i = 0; i < 4; i++) { var dy = -9 + i * 6; sline(c, -4, dy * 0.4, -14, dy - 4); sline(c, -14, dy - 4, -20, dy + 6); sline(c, 4, dy * 0.4, 14, dy - 4); sline(c, 14, dy - 4, 20, dy + 6); }
    c.fillStyle = '#2a2a2e'; ell(c, 0, 4, 7, 9); circ(c, 0, -7, 5);
    c.restore();
  }
  function cal(c, days, first, mark, cross) {
    var cw = 23, ch = 28, x0 = 29, y0 = 92, i;
    ['M', 'T', 'W', 'T', 'F', 'S', 'S'].forEach(function (d, k) { words(c, d, x0 + k * cw + cw / 2, 78, 15, '#5a5a7a'); });
    for (i = 0; i < days; i++) {
      var p = i + first, x = x0 + (p % 7) * cw, y = y0 + Math.floor(p / 7) * ch;
      rect(c, '#ffffff', x + 1, y + 1, cw - 2, ch - 2);
      if (mark && (p % 7) === 0) { c.fillStyle = 'rgba(232,176,32,0.45)'; circ(c, x + cw / 2, y + ch / 2, 11); }
      words(c, String(i + 1), x + cw / 2, y + ch / 2 + 1, 15, '#2a2a3e');
      if (cross && i < cross) { nib(c, 'rgba(208,48,42,0.8)', 2.5); sline(c, x + 4, y + 4, x + cw - 4, y + ch - 4); }
    }
  }
  function paintThing(c, id) {
    c.lineCap = 'round'; c.lineJoin = 'round';
    var C = byId[id], i, j;
    rect(c, '#eef0f4', 18, 54, 184, 248);
    if (id === 'tulips') {
      rect(c, '#bfe0f4', 18, 54, 184, 120); rect(c, '#8a6040', 18, 174, 184, 70);
      var TC = ['#e8406a', '#f0a020', '#c040c0', '#e8406a'];
      for (i = 0; i < 4; i++) for (j = 0; j < 3; j++) tulip(c, 60 + j * 50 - i * 4, 104 + i * 30, TC[i]);
    } else if (id === 'spiders') {
      for (i = 0; i < 4; i++) { var spx = 66 + (i % 2) * 88, spy = 118 + Math.floor(i / 2) * 84; nib(c, '#c8ccd4', 1.2); sline(c, spx, Math.floor(i / 2) ? 140 : 54, spx, spy - 12); spider(c, spx, spy, 1.5); }
    } else if (id === 'mondays') {
      cal(c, 31, 0, true, 0);
    } else if (id === 'tens') {
      for (i = 0; i < 4; i++) {
        var bx = 42 + i * 46;
        for (j = 0; j < 10; j++) { nib(c, j % 2 ? '#c89048' : '#b07a38', 3); sline(c, bx - 12 + j * 2.6, 100, bx - 12 + j * 2.6, 230); }
        nib(c, '#d0302a', 4); sline(c, bx - 16, 150, bx + 16, 150); sline(c, bx - 16, 186, bx + 16, 186);
      }
    } else if (id === 'countdown') {
      rect(c, '#1a2040', 18, 54, 184, 198);
      c.fillStyle = 'rgba(255,255,255,0.8)'; for (i = 0; i < 18; i++) c.fillRect(24 + (i * 47) % 170, 60 + (i * 31) % 130, 1.6, 1.6);
      rect(c, '#e8eaf0', 98, 110, 24, 96); c.fillStyle = '#d0302a'; c.beginPath(); c.moveTo(98, 110); c.lineTo(110, 78); c.lineTo(122, 110); c.fill();
      c.beginPath(); c.moveTo(98, 180); c.lineTo(84, 210); c.lineTo(98, 206); c.fill(); c.beginPath(); c.moveTo(122, 180); c.lineTo(136, 210); c.lineTo(122, 206); c.fill();
      c.fillStyle = '#3a8ad0'; circ(c, 110, 136, 7); rect(c, '#8a8e98', 60, 210, 100, 10);
      rect(c, '#2a2e3a', 140, 70, 52, 34); words(c, '10', 166, 88, 20, GOLD);
    } else if (id === 'seeds') {
      c.fillStyle = '#e8c868'; c.fillRect(54, 74, 112, 150); rect(c, '#f8f0d8', 64, 84, 92, 60);
      tulip(c, 110, 108, '#e8406a'); words(c, 'SEEDS', 110, 172, 20, '#5a3a1a');
      c.fillStyle = '#6a4a2a'; for (i = 0; i < 9; i++) ell(c, 40 + i * 18, 236 + (i % 2) * 6, 4, 2.6);
    } else if (id === 'pages') {
      c.fillStyle = '#ffffff'; c.beginPath(); c.moveTo(110, 110); c.quadraticCurveTo(70, 92, 30, 104); c.lineTo(30, 222); c.quadraticCurveTo(70, 210, 110, 228); c.quadraticCurveTo(150, 210, 190, 222); c.lineTo(190, 104); c.quadraticCurveTo(150, 92, 110, 110); c.fill();
      nib(c, '#8a8e98', 2); sline(c, 110, 110, 110, 228);
      nib(c, '#c8ccd4', 2); for (i = 0; i < 6; i++) { sline(c, 42, 124 + i * 16, 98, 124 + i * 16 + 2); sline(c, 122, 124 + i * 16 + 2, 178, 124 + i * 16); }
    } else if (id === 'month') {
      cal(c, 30, 0, false, 21);
    } else if (id === 'fold') {
      for (i = 0; i < 4; i++) {
        var w = [52, 40, 30, 22][i], h = [72, 54, 40, 30][i], fx = [50, 100, 146, 184][i] - w / 2, fy = 150 - h / 2;
        rect(c, '#ffffff', fx, fy, w, h); nib(c, '#8a8e98', 1.5); c.strokeRect(fx, fy, w, h);
        for (j = 1; j < Math.pow(2, i); j++) sline(c, fx + 2, fy + h + j * 2.4 - 1, fx + w - 2, fy + h + j * 2.4 - 1);
      }
    } else if (id === 'cells') {
      for (i = 0; i < 4; i++) {
        var n = Math.pow(2, i), r = 14 - i * 2.5, rowW = n * (2 * r + 3);
        for (j = 0; j < n; j++) { var cx = 110 - rowW / 2 + r + 1.5 + j * (2 * r + 3), cy = 78 + i * 44; c.fillStyle = '#a8d878'; circ(c, cx, cy, r); c.fillStyle = '#5a9a3a'; circ(c, cx, cy, r * 0.4); }
      }
    } else if (id === 'family') {
      for (i = 0; i < 4; i++) {
        var m = Math.pow(2, i + 1), sp = 170 / m;
        for (j = 0; j < m; j++) {
          var px = 25 + sp / 2 + j * sp, py = 226 - i * 46;
          if (i < 3) { nib(c, '#8a8e98', 1.5); sline(c, px, py - 8, 25 + sp / 4 + (2 * j) * sp / 2, py - 38); sline(c, px, py - 8, 25 + sp / 4 + (2 * j + 1) * sp / 2, py - 38); }
          c.fillStyle = j % 2 ? '#3a6ac8' : '#d0508a'; circ(c, px, py, Math.max(3.5, 9 - i * 1.8));
        }
      }
    } else {
      rect(c, '#fdf6e0', 30, 66, 160, 172);
      var SC = ['#e8406a', '#3a8ad0', '#3a9a5a', '#f0a020', '#c040c0', '#e8703a'];
      for (i = 0; i < 24; i++) {
        var sx = 46 + (i % 6) * 26, sy = 84 + Math.floor(i / 6) * 38;
        c.fillStyle = SC[i % 6]; c.beginPath();
        for (j = 0; j < 10; j++) { var a = -Math.PI / 2 + j * Math.PI / 5, rr = j % 2 ? 4.5 : 10; c.lineTo(sx + Math.cos(a) * rr, sy + Math.sin(a) * rr); }
        c.closePath(); c.fill();
      }
    }
    strip(c, C);
  }

  /* ---------- the board on the right ---------- */
  var MX = 308, BG = '#20242e';
  var IX = { add: 252, take: 308, double: 364 }, IY = 86;
  function sign(c, k, x, y, col) {
    col = col || '#d8dee8'; c.fillStyle = col;
    if (k === 'add') { c.fillRect(x - 10, y - 2.5, 20, 5); c.fillRect(x - 2.5, y - 10, 5, 20); }
    else if (k === 'take') { c.fillRect(x - 10, y - 2.5, 20, 5); }
    else { c.font = '800 19px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('x2', x, y + 1); }
  }
  var BX = [238, 272, 306, 340, 374], BASE = 262, TALL = 104, BW = 26;
  function board(c, C, e, t) {
    GG.dr.signs(c, NP, 'screen-patterns', BG, 0.6, function (e2) {
      KINDS.forEach(function (K) { sign(e2, K.id, IX[K.id], IY); });
      e2.fillStyle = 'rgba(255,255,255,0.18)'; e2.fillRect(224, BASE, 164, 2);
    });
    if (e <= 0) return;
    var k = C.k, g = clamp((e - 0.1) / 0.55, 0, 1), d = clamp((e - 0.62) / 0.25, 0, 1), i;
    c.globalAlpha = clamp(e * 3, 0, 1); nib(c, GOLD, 3); c.beginPath(); c.arc(IX[k], IY, 21, 0, TAU); c.stroke();
    c.globalAlpha = 1;
    var top = Math.max.apply(null, C.s), sc = TALL / top;
    c.font = '800 15px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
    /* the four numbers rise one at a time, then the next one, outlined */
    for (i = 0; i < 5; i++) {
      var p = i < 4 ? clamp(g * 4 - i, 0, 1) : d;
      if (p <= 0) continue;
      var h = Math.max(3, C.s[i] * sc) * ease(p), x = BX[i] - BW / 2;
      c.globalAlpha = i < 4 ? 1 : d;
      if (i < 4) rect(c, i % 2 ? '#e8c040' : GOLD, x, BASE - h, BW, h);
      else { c.fillStyle = 'rgba(255,216,74,0.25)'; c.fillRect(x, BASE - h, BW, h); nib(c, GOLD, 2); c.setLineDash([4, 3]); c.strokeRect(x + 1, BASE - h + 1, BW - 2, h - 2); c.setLineDash([]); }
      c.fillStyle = i < 4 ? '#e8ecf2' : GOLD; c.fillText(String(C.s[i]), BX[i], BASE - h - 11);
    }
    c.globalAlpha = d;
    c.fillStyle = GOLD; c.fillText(C.step, MX, 282);
    c.fillStyle = '#d4dae4'; c.fillText(kindOf(k).name.toLowerCase(), MX, 122);
    c.globalAlpha = 1;
  }
  var SAY = { add: 'adds the same', take: 'takes away the same', double: 'doubles' };

  /* the key at the side: the three signs */
  function icon(c, id, x, y) {
    rect(c, BG, x - 16, y - 16, 32, 32);
    sign(c, id, x, y);
  }
  var effect = GG.dr.keyFx('Add, take away or double', KINDS, icon);

  /* ------------------------------------------------------------------ */
  var byId = {}; CARDS.forEach(function (C) { byId[C.id] = C; });
  var NP = GG.Patterns = GG.dr.kit('patterns', CARDS, KINDS, QS, RUN, HOLD, PER_DAY), order = NP.order, cardOf = NP.cardOf, kindOf = NP.kindOf;
  GG.pickTable(NP, {
    key: 'patterns', pre: 'nu', per: PER_DAY, order: order, qs: QS, facts: GG.PATTERN_FACTS, next: 'nextCard',
    intro: 'Number patterns follow a rule. Some add the same number each time, some take away the same number each time, and some double each time.',
    q: 'Does the pattern add, take away or double?',
    run: 'Watch the pattern grow\u2026', more: 'And a question about number patterns:',
    at: 'the number pattern board'
  });
  GG.tableBase(NP, { label: ['PATTERNS', 'number pattern board'], prompt: ['Tap to find out about number patterns', 'Tap to look at today\u2019s number patterns'], spot: [168, -300, -1180, 8, true, 2], key: 'patterns', pre: 'nu', hint: 'Near here there is a number pattern board. Does each pattern add, take away or double?', wait: WAIT, qs: QS, cw: CW, ch: CH,
    /* a dark board with four gold bars rising, on a stand. Painted once */
    sprite: [50, 54, function (c) {
      GG.dr.stand(c);
      c.fillStyle = BG; c.fillRect(-18, -46, 36, 30);
      c.fillStyle = GOLD; c.fillRect(-14, -22, 6, 4); c.fillRect(-6, -26, 6, 8); c.fillRect(2, -32, 6, 14); c.fillRect(10, -42, 6, 24);
    }], draw: ['nu-stage', GG.dr.scene(NP, 'screen-patterns', BG, '#e2e6ea', '#f2f4f6', '#e2e6ea', paintThing, board, label, SAY), effect, cardOf, order, kindOf, RUN, HOLD, 508, true] });
})(window.GG = window.GG || {});
