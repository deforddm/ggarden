/* Guin's Garden - v1.239: Hundreds, tens or ones?

   A place value board: on the left of the card, a picture with a number in
   it, like a spider's 8 legs, 60 minutes in an hour, 365 days in a year or a
   jigsaw of 500 pieces, with one of its digits in gold; on the right, a
   dark board with three little signs along the top, the base ten blocks for
   a hundred, a ten and a one. Each day three cards come up, one at a time,
   out of twelve, and she says whether the gold digit is in the hundreds,
   tens or ones place. Then the number drops into the place value chart,
   and that digit's blocks are laid out under it: so many hundred squares,
   ten rods or single blocks.
   Every fact was checked (December 2026):
   - OpenStax, Prealgebra, 1.1 Introduction to Whole Numbers (LibreTexts
     copy, Part 1): the value of a digit depends on its position, or place,
     in a number, so our number system is called a place value system; the
     value of each place is ten times the value of the place to its right;
     the places are named ones, tens, hundreds, thousands and so on; in
     5,278,194 the 9 is in the tens place, worth 90, the 1 in the hundreds
     place, worth 100, and the 4 in the ones place, worth 4; base ten blocks:
     a single block represents 1, a rod 10 and a square 100, the tens rod is
     made up of 10 ones and the hundreds square of 10 tens; the counting
     numbers start with 1 and go on, and the whole numbers are the counting
     numbers and zero.
   - The numbers on the cards are the garden's own: a pack of 52 cards (the
     chances board), 365 days in a year (the sky clock; a leap year has 366),
     24 hours in a day (the day and night globe), 60 minutes in an hour.
   Each card's number is said on the card itself, with its gold digit.
   Sparkles: 1 for each day's three, 1 more when all three were right, and
   1 for each of eight questions answered (one a day, after the three).
   Saved: Save.data.placevalue = { days, right (days with all three
   right), best, day, got (that day's answers: card id -> kind id), gotDay,
   q, qDay, qId, hinted }. */
(function (GG) {
  'use strict';
  var label = GG.dr.pillFn('rgba(24,30,40,0.8)');
  var rect = GG.dr.rect, nib = GG.dr.nib, sline = GG.dr.sline, poly = GG.dr.poly;
  var clamp = GG.dr.clamp, ease = GG.dr.ease, circ = GG.dr.circ, ell = GG.dr.ell;
  var WAIT = 5025;
  var CW = 600, CH = 400;
  var PER_DAY = 3;
  var KINDS = [
    { id: 'hund', name: 'Hundreds', short: 'Hundreds', secret: 'Worth hundreds' },
    { id: 'tens', name: 'Tens', short: 'Tens', secret: 'Worth tens' },
    { id: 'ones', name: 'Ones', short: 'Ones', secret: 'Worth ones' }
  ];
  /* n: the number as written; d: which of its digits is gold, from the left */
  var CARDS = [
    { id: 'spider', k: 'ones', n: '8', d: 0, name: 'A spider', ask: 'A spider\u2019s 8 legs: the 8.',
      says: 'Ones! 8 has just one digit, so it is in the ones place. It is worth 8.' },
    { id: 'hours', k: 'ones', n: '24', d: 1, name: 'A day', ask: '24 hours in a day: the 4.',
      says: 'Ones! In 24 the 4 is in the ones place, worth 4. The 2 is in the tens place, worth 20.' },
    { id: 'months', k: 'ones', n: '12', d: 1, name: 'A year', ask: '12 months in a year: the 2.',
      says: 'Ones! In 12 the 2 is on the right, in the ones place. The 1 is worth 10.' },
    { id: 'week', k: 'ones', n: '7', d: 0, name: 'A week', ask: '7 days in a week: the 7.',
      says: 'Ones! 7 has just one digit, in the ones place.' },
    { id: 'minutes', k: 'tens', n: '60', d: 0, name: 'An hour', ask: '60 minutes in an hour: the 6.',
      says: 'Tens! In 60 the 6 is in the tens place, so it is worth 60: six tens.' },
    { id: 'cards', k: 'tens', n: '52', d: 0, name: 'A pack of cards', ask: 'A full pack of 52 playing cards: the 5.',
      says: 'Tens! In 52 the 5 is in the tens place: five tens, worth 50.' },
    { id: 'class', k: 'tens', n: '30', d: 0, name: 'A class', ask: 'A class of 30 children: the 3.',
      says: 'Tens! The 3 in 30 is in the tens place, worth 30. The 0 holds the ones place.' },
    { id: 'days6', k: 'tens', n: '365', d: 1, name: '365, the 6', ask: '365 days in a year: the 6.',
      says: 'Tens! In 365 the 6 is in the middle, the tens place. It is worth 60.' },
    { id: 'days3', k: 'hund', n: '365', d: 0, name: '365, the 3', ask: '365 days in a year: the 3.',
      says: 'Hundreds! In 365 the 3 is in the hundreds place, so it is worth 300.' },
    { id: 'century', k: 'hund', n: '100', d: 0, name: 'A century', ask: '100 years in a century: the 1.',
      says: 'Hundreds! In 100 the 1 is in the hundreds place, worth 100. The zeros hold the tens and ones places.' },
    { id: 'book', k: 'hund', n: '250', d: 0, name: 'A book', ask: 'A book with 250 pages: the 2.',
      says: 'Hundreds! The 2 in 250 is in the hundreds place: two hundreds, worth 200.' },
    { id: 'jigsaw', k: 'hund', n: '500', d: 0, name: 'A jigsaw', ask: 'A jigsaw puzzle of 500 pieces: the 5.',
      says: 'Hundreds! The 5 in 500 is worth 500: five hundreds.' }
  ];
  var RUN = 3.6, HOLD = 2.4;
  var QS = [
    { id: 'value', q: 'What is the 6 in 365 worth?',
      opts: ['60', '6', '600'], right: 0,
      why: 'The 6 in 365 is in the tens place, so it is worth 6 tens: 60.' },
    { id: 'place', q: 'In 248, which digit is in the tens place?',
      opts: ['4', '2', '8'], right: 0,
      why: 'In 248 the 2 is in the hundreds place, the 4 in the tens place and the 8 in the ones place.' },
    { id: 'ten', q: 'How many ones make one ten?',
      opts: ['10', '100', '5'], right: 0,
      why: 'A ten is made up of 10 ones, as a tens rod is made of 10 single blocks.' },
    { id: 'hundred', q: 'How many tens make one hundred?',
      opts: ['10', '100', '20'], right: 0,
      why: 'A hundred is made up of 10 tens, as a hundreds square is made of 10 rods.' },
    { id: 'times', q: 'Each place is worth how much more than the place to its right?',
      opts: ['Ten times as much', 'Twice as much', 'The same'], right: 0,
      why: 'Each place is worth ten times the place to its right.' },
    { id: 'zero', q: 'In 305, what does the 0 show?',
      opts: ['There are no tens', 'There are no hundreds', 'There is nothing at all'], right: 0,
      why: 'In 305 the 0 is in the tens place: there are 3 hundreds, no tens and 5 ones.' },
    { id: 'right', q: 'In a whole number, which place is the digit on the far right in?',
      opts: ['The ones place', 'The tens place', 'The hundreds place'], right: 0,
      why: 'The digit on the far right is in the ones place. Then come the tens, the hundreds and the thousands.' },
    { id: 'big', q: 'Which number has a 7 that is worth 700?',
      opts: ['742', '274', '427'], right: 0,
      why: 'In 742 the 7 is in the hundreds place, so it is worth 700.' }
  ];
  GG.PLACE_FACTS = [
    'The value of a digit depends on its place in a number. That is why our way of writing numbers is called a place value system.',
    'Each place is worth ten times the place to its right: ten ones make a ten, and ten tens make a hundred.',
    'The places, starting on the right, are ones, tens, hundreds, then thousands, and so on.',
    'In 5,278,194 the 4 is in the ones place and is worth 4, the 9 is in the tens place and is worth 90, and the 1 is in the hundreds place and is worth 100.',
    'Base ten blocks show place value: a single block is 1, a rod is 10 and a square is 100.',
    'A tens rod is made of 10 single blocks, and a hundreds square is made of 10 rods.',
    'A zero holds a place that has nothing in it: 305 has 3 hundreds, no tens and 5 ones.',
    'The counting numbers start with 1 and go on and on. The whole numbers are the counting numbers and zero.'
  ];

  /* ---------- the pictures on the left, painted once ---------- */
  var TAU = Math.PI * 2, GOLD = '#ffd84a', DGOLD = '#c89a10';
  function words(c, t, x, y, px, col) { c.font = '800 ' + px + 'px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = col; c.fillText(t, x, y); }
  /* the card's number in a white box at the foot of the picture, its gold digit gold */
  function numberBox(c, C) {
    var n = C.n, w = 26 * n.length + 24, x0 = 110 - w / 2;
    rect(c, '#ffffff', x0, 250, w, 44); nib(c, '#5a6070', 2); c.strokeRect(x0, 250, w, 44);
    for (var i = 0; i < n.length; i++) {
      var x = x0 + 12 + 26 * i + 13;
      if (i === C.d) rect(c, GOLD, x - 12, 254, 24, 36);
      words(c, n[i], x, 273, 30, i === C.d ? '#3a2a08' : '#3a3e4a');
    }
  }
  function paintThing(c, C) {
    c.lineCap = 'round'; c.lineJoin = 'round';
    var id = C.id, i, j;
    rect(c, '#e8eef4', 18, 54, 184, 248);
    if (id === 'spider') {
      nib(c, '#c8ccd4', 1.5); for (i = 0; i < 8; i++) { var a3 = i * TAU / 8; sline(c, 110, 150, 110 + Math.cos(a3) * 84, 150 + Math.sin(a3) * 84); }
      nib(c, '#2a2a2e', 4); for (i = 0; i < 4; i++) { var dy = -24 + i * 16; c.beginPath(); c.moveTo(102, 154 + dy * 0.4); c.lineTo(66, 130 + dy * 1.6); c.lineTo(48, 156 + dy * 2); c.stroke(); c.beginPath(); c.moveTo(118, 154 + dy * 0.4); c.lineTo(154, 130 + dy * 1.6); c.lineTo(172, 156 + dy * 2); c.stroke(); }
      c.fillStyle = '#2a2a2e'; ell(c, 110, 168, 18, 22); circ(c, 110, 140, 12);
    } else if (id === 'hours') {
      /* a day: half sunny, half starry */
      c.fillStyle = '#9ccbea'; c.beginPath(); c.arc(110, 150, 70, Math.PI / 2, Math.PI * 1.5); c.fill();
      c.fillStyle = '#1c2a4a'; c.beginPath(); c.arc(110, 150, 70, -Math.PI / 2, Math.PI / 2); c.fill();
      c.fillStyle = '#ffcc30'; circ(c, 80, 150, 20); c.fillStyle = '#f4f0d8'; circ(c, 140, 140, 15); c.fillStyle = '#1c2a4a'; circ(c, 147, 135, 13);
      c.fillStyle = '#ffffff'; circ(c, 158, 176, 2); circ(c, 128, 182, 2); circ(c, 162, 120, 2);
    } else if (id === 'months' || id === 'days6' || id === 'days3') {
      for (i = 0; i < 12; i++) { var mx = 36 + (i % 4) * 38, my = 70 + Math.floor(i / 4) * 54; rect(c, '#ffffff', mx, my, 34, 46); rect(c, ['#d0402a', '#3a6ac8', '#3a9a5a'][Math.floor(i / 4)], mx, my, 34, 10); nib(c, '#9a9aa8', 1.5); c.strokeRect(mx, my, 34, 46);
        if (id !== 'months') { c.fillStyle = '#b8bcc8'; for (j = 0; j < 12; j++) c.fillRect(mx + 4 + (j % 4) * 7.5, my + 15 + Math.floor(j / 4) * 9, 5, 5); } }
    } else if (id === 'week') {
      rect(c, '#ffffff', 28, 100, 164, 110); nib(c, '#8a8a90', 2); c.strokeRect(28, 100, 164, 110);
      ['M', 'T', 'W', 'T', 'F', 'S', 'S'].forEach(function (dn, k) { var x = 40 + k * 23.5; rect(c, k > 4 ? '#f8d8d8' : '#e8f0f8', x - 10, 120, 20, 70); words(c, dn, x, 155, 15, '#2a2a3e'); });
    } else if (id === 'minutes') {
      c.fillStyle = '#ffffff'; circ(c, 110, 150, 76); nib(c, '#3a3e4a', 4); c.beginPath(); c.arc(110, 150, 76, 0, TAU); c.stroke();
      for (i = 0; i < 60; i++) { var a = i * TAU / 60, r0 = i % 5 ? 68 : 60; nib(c, '#3a3e4a', i % 5 ? 1.5 : 3.5); sline(c, 110 + Math.cos(a) * r0, 150 + Math.sin(a) * r0, 110 + Math.cos(a) * 73, 150 + Math.sin(a) * 73); }
      nib(c, '#2a2a3e', 5); sline(c, 110, 150, 110, 98); nib(c, '#d0302a', 2.5); sline(c, 110, 150, 152, 150);
      c.fillStyle = '#2a2a3e'; circ(c, 110, 150, 5);
    } else if (id === 'cards') {
      rect(c, '#3a8a4a', 18, 54, 184, 248);
      for (i = 0; i < 5; i++) {
        c.save(); c.translate(110, 220); c.rotate((i - 2) * 0.22); rect(c, '#fdfdfb', -30, -136, 60, 88); nib(c, '#8a8a90', 1.5); c.strokeRect(-30, -136, 60, 88);
        c.fillStyle = i % 2 ? '#d0302a' : '#2a2a3e'; words(c, ['A', 'K', 'Q', 'J', '10'][i], -16, -122, 15, i % 2 ? '#d0302a' : '#2a2a3e');
        c.restore();
      }
    } else if (id === 'class') {
      rect(c, '#f0e6d4', 18, 54, 184, 248);
      for (i = 0; i < 30; i++) { var px = 36 + (i % 6) * 30, py = 80 + Math.floor(i / 6) * 32; c.fillStyle = ['#e8508a', '#3a8ad0', '#f0a030', '#5aa04a', '#8a5ac8'][i % 5]; circ(c, px, py, 8); c.fillStyle = '#f0c8a0'; circ(c, px, py - 10, 6); }
    } else if (id === 'century') {
      rect(c, '#f0e0b0', 40, 80, 140, 150); c.fillStyle = '#d8c090'; ell(c, 40, 155, 10, 75); ell(c, 180, 155, 10, 75);
      words(c, 'YEARS', 110, 155, 24, '#5a3a1a');
    } else if (id === 'book') {
      c.fillStyle = '#3a6ac8'; poly(c, [40, 90, 106, 80, 106, 220, 40, 230]); c.fillStyle = '#2a5ab8'; poly(c, [114, 80, 180, 90, 180, 230, 114, 220]);
      rect(c, '#f4f0e4', 100, 84, 20, 136);
      nib(c, '#c8ccd8', 1.5); for (i = 0; i < 6; i++) { sline(c, 52, 110 + i * 18, 96, 106 + i * 18); sline(c, 124, 106 + i * 18, 168, 110 + i * 18); }
    } else {
      /* a jigsaw, a few pieces still to go in */
      for (i = 0; i < 5; i++) for (j = 0; j < 5; j++) {
        if ((i === 3 && j === 1) || (i === 4 && j === 3)) continue;
        rect(c, ['#e8a040', '#d08a30', '#78b0d8', '#5a98c8'][(i + j) % 4], 30 + i * 32, 72 + j * 32, 31, 31);
      }
      nib(c, 'rgba(60,40,20,0.35)', 1.5); for (i = 0; i <= 5; i++) { sline(c, 30 + i * 32, 72, 30 + i * 32, 232); sline(c, 30, 72 + i * 32, 190, 72 + i * 32); }
    }
    numberBox(c, C);
  }

  /* ---------- the board on the right ---------- */
  var MX = 308, BG = '#1e2426';
  var IX = { hund: 252, tens: 308, ones: 364 }, IY = 86, COL = ['hund', 'tens', 'ones'];
  /* the base ten blocks: a square, a rod or a single block, s its size */
  function block(c, k, x, y, s, col) {
    var u = s / 10, i;
    c.fillStyle = col || '#d8dee8';
    if (k === 'hund') { c.fillRect(x - s / 2, y - s / 2, s, s); nib(c, 'rgba(0,0,0,0.3)', 1); for (i = 1; i < 10; i++) { sline(c, x - s / 2 + i * u, y - s / 2, x - s / 2 + i * u, y + s / 2); sline(c, x - s / 2, y - s / 2 + i * u, x + s / 2, y - s / 2 + i * u); } }
    else if (k === 'tens') { c.fillRect(x - u / 2, y - s / 2, u, s); nib(c, 'rgba(0,0,0,0.3)', 1); for (i = 1; i < 10; i++) sline(c, x - u / 2, y - s / 2 + i * u, x + u / 2, y - s / 2 + i * u); }
    else c.fillRect(x - u / 2, y - u / 2, u, u);
  }
  function sign(c, k, x, y, col) {
    if (k === 'hund') block(c, k, x, y, 24, col);
    else if (k === 'tens') block(c, k, x, y, 30, col);
    else block(c, k, x, y, 140, col);
  }
  function board(c, C, e, t) {
    GG.dr.signs(c, PV, 'screen-placevalue', BG, 0.6, function (e2) {
      KINDS.forEach(function (K) { sign(e2, K.id, IX[K.id], IY); });
      /* the place value chart: three columns */
      nib(e2, 'rgba(216,222,232,0.35)', 1.5); sline(e2, 280, 134, 280, 172); sline(e2, 336, 134, 336, 172);
      sline(e2, 226, 172, 390, 172);
    });
    if (e <= 0) return;
    var k = C.k, n = C.n, g = ease(clamp((e - 0.1) / 0.3, 0, 1)), h = clamp((e - 0.35) / 0.4, 0, 1), d = clamp((e - 0.6) / 0.3, 0, 1), i;
    c.globalAlpha = clamp(e * 3, 0, 1); nib(c, GOLD, 3); c.beginPath(); c.arc(IX[k], IY, 21, 0, TAU); c.stroke();
    /* the digits drop into their columns, the last one in the ones */
    c.globalAlpha = g; c.font = '800 28px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
    for (i = 0; i < n.length; i++) {
      var col = COL[3 - n.length + i], x = IX[col];
      if (i === C.d) rect(c, 'rgba(255,216,74,0.25)', x - 22, 134, 44, 36);
      c.fillStyle = i === C.d ? GOLD : '#9aa4b4'; c.fillText(n[i], x, 154 - (1 - g) * 20);
    }
    /* that digit's blocks, laid out one by one */
    var m = +n[C.d], shown = Math.floor(h * m + 0.0001), sz = k === 'hund' ? 30 : (k === 'tens' ? 64 : 80), gap = k === 'hund' ? 34 : (k === 'tens' ? 12 : 14);
    var per = k === 'hund' ? 5 : (k === 'tens' ? 10 : 5), rows = Math.ceil(m / per), cols = Math.min(m, per);
    c.globalAlpha = 1;
    for (i = 0; i < shown; i++) {
      var r = Math.floor(i / per), q = i % per, bx = MX - (cols - 1) * gap / 2 + q * gap, by = (k === 'tens' ? 222 : 222 - (rows - 1) * 9 + r * 18);
      block(c, k, bx, by, sz, GOLD);
    }
    c.globalAlpha = d;
    c.font = '800 15px Nunito, sans-serif'; c.fillStyle = GOLD;
    var nm = kindOf(k).name.toLowerCase();
    c.fillText(m + ' ' + (m === 1 ? nm.replace(/s$/, '') : nm) + ' = ' + (m * (k === 'hund' ? 100 : (k === 'tens' ? 10 : 1))), MX, 282);
    c.fillStyle = '#d4dae4'; c.fillText(nm, MX, 122);
    c.globalAlpha = 1;
  }
  var SAY = { hund: 'worth hundreds', tens: 'worth tens', ones: 'worth ones' };

  /* the key at the side: the three blocks */
  function icon(c, id, x, y) {
    rect(c, BG, x - 16, y - 16, 32, 32);
    if (id === 'hund') block(c, id, x, y, 22); else if (id === 'tens') block(c, id, x, y, 26); else block(c, id, x, y, 110);
  }
  var effect = GG.dr.keyFx('Hundreds, tens or ones', KINDS, icon);

  /* ------------------------------------------------------------------ */
  var PV = GG.PlaceValue = GG.dr.kit('placevalue', CARDS, KINDS, QS, RUN, HOLD, PER_DAY), order = PV.order, cardOf = PV.cardOf, kindOf = PV.kindOf;
  GG.pickTable(PV, {
    key: 'placevalue', pre: 'hu', per: PER_DAY, order: order, qs: QS, facts: GG.PLACE_FACTS, next: 'nextCard',
    intro: 'The value of a digit depends on its place in a number. Starting on the right come the ones, then the tens, then the hundreds, and each place is worth ten times the place to its right.',
    q: 'Is the gold digit in the hundreds, tens or ones place?',
    run: 'Watch the number go into the chart\u2026', more: 'And a question about place value:',
    at: 'the place value board'
  });
  GG.tableBase(PV, { label: ['PLACE VALUE', 'place value board'], prompt: ['Tap to find out what each digit of a number is worth', 'Tap to look at today\u2019s place value cards'], spot: [166, -1180, 300, 8, true, 2], key: 'placevalue', pre: 'hu', hint: 'Near here there is a place value board. Is each gold digit in the hundreds, tens or ones place?', wait: WAIT, qs: QS, cw: CW, ch: CH,
    /* a board with a gold hundreds square, a rod and a block, on a stand.
       Painted once */
    sprite: [50, 54, function (c) {
      GG.dr.stand(c);
      c.fillStyle = BG; c.fillRect(-18, -46, 36, 30);
      c.fillStyle = GOLD; c.fillRect(-14, -40, 14, 14); c.fillRect(4, -40, 3, 14); c.fillRect(11, -30, 3, 3);
    }], draw: ['hu-stage', GG.dr.scene(PV, 'screen-placevalue', BG, '#e2e6ea', '#f2f4f6', '#e2e6ea', paintThing, board, label, SAY, true), effect, cardOf, order, kindOf, RUN, HOLD, 508, true] });
})(window.GG = window.GG || {});
