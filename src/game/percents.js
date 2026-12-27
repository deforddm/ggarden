/* Guin's Garden - v1.286: 10%, 25%, 50% or 75%?

   A percentage board: on the left of the card, a picture of part of
   something, like one gold flower in a row of ten, a coin that could land
   heads or tails, a measuring jug with 500 millilitres in it, or a battery
   with three of its four bars lit; on the right, a dark board with a
   hundred square. Each day three cards come up, one at a time, out of
   twelve, and she says which per cent it shows: 10% (a tenth), 25% (a
   quarter), 50% (a half) or 75% (three quarters). Then the hundred square
   fills in that part of itself in gold, square by square: one column of
   ten, a block of 25, the left half or all but one corner, and the board
   says what that means out of a hundred.
   It goes with the fraction board (v1.231) and the decimal board (v1.245),
   which show tenths, quarters and halves; neither says per cent.
   Every fact was checked (December 2026):
   - OpenStax, Prealgebra, 6.1 "Understand Percent": a percent is a ratio
     whose denominator is 100; it is really two words, "per cent", and
     means per one hundred; there are 100 cents in a dollar; out of the 100
     squares on a grid, the shaded ones are written as a ratio over 100;
     100% means 1 whole; 25% is 25/100, which is 1/4 or 0.25, and 75% is
     3/4 or 0.75.
   - Newcastle University, Academic Skills Kit, "Percentages": percent
     means "out of 100" and is shown by the symbol %; 75% is 3/4, 50% is
     1/2, 25% is 1/4 and 10% is 1/10; 10% of a number is found by dividing
     by 10, and 50% by dividing by 2.
   - Oak National Academy, "Use knowledge of calculating 50%, 10% and 1%
     of a number": to find 50% of a number, halve it; to find 10%, divide
     it by 10; to find 1%, divide it by 100.
   - Online Etymology Dictionary, "percent": from Modern Latin per centum,
     "by the hundred"; per cent is first recorded in English in the 1560s.
   - The rest is counting: a metre is 100 centimetres and a litre 1,000
     millilitres (as on the measuring board), an hour is 60 minutes, a
     whole turn is 360 degrees (as on the angle board), a coin has two
     sides (as on the chances board), a chessboard has 64 squares (as on
     the prime number board), and a pound is 100 pence.
   Sparkles: 1 for each day's three, 1 more when all three were right, and
   1 for each of eight questions answered (one a day, after the three).
   Saved: Save.data.percents = { days, right (days with all three right),
   best, day, got (that day's answers: card id -> kind id), gotDay, q,
   qDay, qId, hinted }. */
(function (GG) {
  'use strict';
  var label = GG.dr.pillFn('rgba(24,30,40,0.84)');
  var rect = GG.dr.rect, nib = GG.dr.nib, sline = GG.dr.sline, words = GG.dr.words;
  var clamp = GG.dr.clamp, ease = GG.dr.ease, circ = GG.dr.circ, ell = GG.dr.ell;
  var WAIT = 6435;
  var CW = 600, CH = 400;
  var PER_DAY = 3;
  var KINDS = [
    { id: 'ten', name: '10%', short: '10%', secret: 'One tenth' },
    { id: 'quarter', name: '25%', short: '25%', secret: 'One quarter' },
    { id: 'half', name: '50%', short: '50%', secret: 'One half' },
    { id: 'three', name: '75%', short: '75%', secret: 'Three quarters' }
  ];
  var FRAC = { ten: 0.1, quarter: 0.25, half: 0.5, three: 0.75 };
  var CARDS = [
    { id: 'flower', k: 'ten', name: 'One gold flower', ask: 'Ten flowers in a bed, and just one of them is gold.',
      says: '10%! One out of every ten is the same as 10 out of every hundred.' },
    { id: 'metre', k: 'ten', name: 'Ten centimetres', ask: 'Ten centimetres marked on a metre stick, which is 100 centimetres long.',
      says: '10%! Ten centimetres is 10 of the 100 centimetres in a metre.' },
    { id: 'five', k: 'ten', name: 'Five of fifty', ask: 'A jar of fifty sparkles, and five of them are glowing.',
      says: '10%! To find 10% of 50, divide it by 10, which gives 5.' },
    { id: 'turn', k: 'quarter', name: 'Turned 90\u00b0', ask: 'An arrow turns from pointing up to pointing right: 90\u00b0 of a whole 360\u00b0 turn.',
      says: '25%! 90\u00b0 is a quarter of the 360\u00b0 in a whole turn.' },
    { id: 'season', k: 'quarter', name: 'One season of four', ask: 'Winter coloured in on a wheel cut into the year\u2019s four seasons.',
      says: '25%! One of the wheel\u2019s four equal parts is a quarter, 25 out of every 100.' },
    { id: 'grid', k: 'quarter', name: '25 squares of 100', ask: 'A hundred square with twenty-five of its squares coloured in, here and there.',
      says: '25%! Per cent means for each hundred, so 25 out of 100 is 25%.' },
    { id: 'coin', k: 'half', name: 'Heads or tails', ask: 'The chance that a coin, tossed once, lands heads.',
      says: '50%! A coin is as likely to land heads as tails, so heads is 1 out of 2.' },
    { id: 'jug', k: 'half', name: '500 ml of a litre', ask: 'A one-litre measuring jug, filled up to 500 millilitres.',
      says: '50%! A litre is 1,000 millilitres, and 500 is a half of that.' },
    { id: 'chess', k: 'half', name: 'The black squares', ask: 'The black squares on a chessboard: 32 of its 64.',
      says: '50%! 32 out of 64 is a half, the same as 50 out of 100.' },
    { id: 'battery', k: 'three', name: 'Three bars of four', ask: 'A battery showing three of its four bars lit.',
      says: '75%! Three out of four is three quarters, the same as 75 out of 100.' },
    { id: 'clock', k: 'three', name: 'Forty-five minutes', ask: 'Forty-five minutes of an hour coloured in on a clock face.',
      says: '75%! 45 of the 60 minutes in an hour is three quarters of it.' },
    { id: 'quiz', k: 'three', name: '15 out of 20', ask: 'Fifteen right answers on a quiz of twenty questions.',
      says: '75%! 15 out of 20 is the same as 75 out of 100.' }
  ];
  var RUN = 3.6, HOLD = 2.4;
  var QS = [
    { id: 'means', q: 'What does per cent mean?',
      opts: ['For each hundred', 'For each ten', 'For each thousand'], right: 0,
      why: 'Per cent means for each hundred, so 7% is 7 out of every 100.' },
    { id: 'quarter', q: 'Which is the same as 25%?',
      opts: ['A quarter', 'A half', 'A tenth'], right: 0,
      why: '25% is 25 out of 100, which is a quarter, or 0.25.' },
    { id: 'tenth', q: 'How can you find 10% of a number?',
      opts: ['Divide it by 10', 'Divide it by 2', 'Multiply it by 10'], right: 0,
      why: 'To find 10% of a number, divide it by 10: 10% of 70 is 7.' },
    { id: 'forty', q: 'What is 50% of 40?',
      opts: ['20', '10', '4'], right: 0,
      why: '50% is a half, so 50% of 40 is 40 divided by 2, which is 20.' },
    { id: 'whole', q: 'How much of something is 100% of it?',
      opts: ['All of it', 'Half of it', 'None of it'], right: 0,
      why: '100% is the whole of something: 100 out of every 100.' },
    { id: 'latin', q: 'The word per cent comes from which language?',
      opts: ['Latin', 'Greek', 'Old Norse'], right: 0,
      why: 'It comes from the Latin per centum, which means by the hundred.' },
    { id: 'three', q: 'Which is the same as 75%?',
      opts: ['Three quarters', 'Seven tenths', 'Three tenths'], right: 0,
      why: '75% is 75 out of 100, which is three quarters, or 0.75.' },
    { id: 'one', q: 'How can you find 1% of a number?',
      opts: ['Divide it by 100', 'Divide it by 10', 'Take away 1'], right: 0,
      why: 'To find 1% of a number, divide it by 100: 1% of 300 is 3.' }
  ];
  GG.PERCENT_FACTS = [
    'Per cent means for each hundred, so 25% is 25 out of every 100. The sign for per cent is %.',
    'The word comes from the Latin per centum, which means by the hundred. Per cent was first written in English in the 1560s.',
    '100% is the whole of something, and 50% is a half of it.',
    '25% is a quarter, or 0.25 as a decimal, and 75% is three quarters, or 0.75.',
    '10% is a tenth. To find 10% of a number, divide it by 10: 10% of 50 is 5.',
    'To find 50% of a number, halve it. To find 1% of a number, divide it by 100.',
    'There are 100 cents in a dollar and 100 pence in a pound, so a penny is 1% of a pound.',
    'A whole turn is 360\u00b0, so a quarter turn of 90\u00b0 is 25% of a turn, and a half turn of 180\u00b0 is 50%.',
    'A tossed coin is as likely to land heads as tails, so the chance of heads is 50%.'
  ];

  var TAU = Math.PI * 2, INK = '#2a2620', GOLD = '#ffd84a';
  /* a pie: a circle at (x, y) with the part f of it, from the top round to
     the right, filled in */
  function pie(c, x, y, r, f, bg, fg) {
    c.fillStyle = bg; circ(c, x, y, r);
    c.fillStyle = fg; c.beginPath(); c.moveTo(x, y); c.arc(x, y, r, -Math.PI / 2, -Math.PI / 2 + TAU * f); c.closePath(); c.fill();
  }
  function flower(c, x, y, petal, mid) {
    nib(c, '#3a8a3a', 3); sline(c, x, y + 6, x, y + 40);
    c.fillStyle = '#4aa04a'; ell(c, x + 7, y + 28, 7, 3, -0.5);
    c.fillStyle = petal;
    for (var i = 0; i < 5; i++) { var a = i / 5 * TAU - Math.PI / 2; circ(c, x + Math.cos(a) * 8, y + Math.sin(a) * 8, 7); }
    c.fillStyle = mid; circ(c, x, y, 5);
  }
  function star(c, x, y, r) {
    c.beginPath();
    for (var i = 0; i < 10; i++) { var a = i / 10 * TAU - Math.PI / 2, rr = i % 2 ? r * 0.45 : r; c.lineTo(x + Math.cos(a) * rr, y + Math.sin(a) * rr); }
    c.closePath(); c.fill();
  }
  function snowflake(c, x, y, r) {
    for (var i = 0; i < 6; i++) { var a = i / 6 * TAU; sline(c, x, y, x + Math.cos(a) * r, y + Math.sin(a) * r); }
  }
  function tick(c, x, y) { nib(c, '#2a9a3a', 3.5); c.beginPath(); c.moveTo(x - 6, y); c.lineTo(x - 2, y + 5); c.lineTo(x + 7, y - 6); c.stroke(); }
  function cross(c, x, y) { nib(c, '#d0403a', 3.5); sline(c, x - 5, y - 5, x + 5, y + 5); sline(c, x + 5, y - 5, x - 5, y + 5); }

  /* ---------- the pictures on the left, painted once ---------- */
  function paintThing(c, id) {
    c.lineCap = 'round'; c.lineJoin = 'round';
    c.save(); c.beginPath(); c.rect(18, 54, 184, 248); c.clip();
    var i, j, x, y;
    if (id === 'flower') {
      rect(c, '#bfe2f4', 18, 54, 184, 248);
      rect(c, '#7ac25a', 18, 120, 184, 182);
      c.fillStyle = '#8a6a4a'; ell(c, 110, 288, 104, 22);
      for (j = 0; j < 2; j++) for (i = 0; i < 5; i++) {
        var gold = j === 1 && i === 3;
        x = 38 + i * 36; y = 150 + j * 82;
        if (gold) { c.fillStyle = 'rgba(255,240,150,0.55)'; circ(c, x, y, 20); }
        flower(c, x, y, gold ? GOLD : '#f49ac0', gold ? '#c8901a' : '#fff0a0');
      }
    } else if (id === 'metre') {
      rect(c, '#efe6d6', 18, 54, 184, 248);
      c.fillStyle = 'rgba(0,0,0,0.12)'; c.fillRect(28, 158, 168, 34);
      rect(c, '#e8c070', 26, 154, 168, 32);
      rect(c, GOLD, 26, 154, 16.8, 32);
      nib(c, '#6a4a1a', 1.5);
      for (i = 0; i <= 20; i++) { x = 26 + i * 8.4; sline(c, x, 154, x, 154 + (i % 2 ? 8 : 14)); }
      nib(c, '#c0402a', 3); c.strokeRect(26, 154, 16.8, 32);
      nib(c, '#6a4a1a', 2); c.strokeRect(26, 154, 168, 32);
      words(c, '0', 27, 204, 16, '#3a2a1a');
      words(c, '50', 110, 204, 16, '#3a2a1a');
      words(c, '100 cm', 170, 204, 16, '#3a2a1a');
      words(c, '10 cm', 44, 128, 17, '#c0402a');
      nib(c, '#c0402a', 2.5); sline(c, 34, 138, 34, 148);
      words(c, 'A metre stick', 110, 262, 17, '#3a2a1a');
    } else if (id === 'five') {
      rect(c, '#24304a', 18, 54, 184, 248);
      c.fillStyle = 'rgba(200,225,255,0.18)'; c.beginPath(); c.moveTo(52, 96); c.lineTo(168, 96); c.quadraticCurveTo(178, 96, 178, 112); c.lineTo(178, 276); c.quadraticCurveTo(178, 292, 162, 292); c.lineTo(58, 292); c.quadraticCurveTo(42, 292, 42, 276); c.lineTo(42, 112); c.quadraticCurveTo(42, 96, 52, 96); c.fill();
      nib(c, 'rgba(220,235,255,0.75)', 2.5); c.stroke();
      rect(c, '#a87a4a', 50, 80, 120, 18);
      var LIT = { 7: 1, 16: 1, 23: 1, 34: 1, 41: 1 };
      for (i = 0; i < 50; i++) {
        x = 64 + (i % 5) * 23; y = 116 + Math.floor(i / 5) * 17;
        if (LIT[i]) { c.fillStyle = 'rgba(255,230,120,0.4)'; circ(c, x, y, 11); c.fillStyle = GOLD; star(c, x, y, 8); }
        else { c.fillStyle = '#8a96b4'; star(c, x, y, 6); }
      }
    } else if (id === 'turn') {
      rect(c, '#eaf4fb', 18, 54, 184, 248);
      x = 110; y = 186;
      c.fillStyle = '#ffffff'; circ(c, x, y, 74);
      nib(c, '#9ab0c4', 2); c.beginPath(); c.arc(x, y, 74, 0, TAU); c.stroke();
      c.fillStyle = 'rgba(255,200,60,0.55)'; c.beginPath(); c.moveTo(x, y); c.arc(x, y, 74, -Math.PI / 2, 0); c.closePath(); c.fill();
      c.setLineDash([6, 5]); nib(c, '#7a8a9a', 3); sline(c, x, y, x, y - 62); c.setLineDash([]);
      GG.dr.arrowP(c, x, y, x + 60, y, '#2a4a8a', 5);
      nib(c, '#c0402a', 3); c.beginPath(); c.arc(x, y, 42, -Math.PI / 2 + 0.12, -0.2); c.stroke();
      c.fillStyle = '#c0402a'; GG.dr.poly(c, [x + 42 * Math.cos(-0.05), y + 42 * Math.sin(-0.05), x + 34, y - 18, x + 49, y - 16]);
      c.fillStyle = '#2a4a8a'; circ(c, x, y, 6);
      words(c, '90\u00b0', x + 30, y - 52, 18, '#3a2a1a');
    } else if (id === 'season') {
      rect(c, '#f4f0e6', 18, 54, 184, 248);
      x = 110; y = 180;
      var Q = [['#cfe9b8', -Math.PI / 2], ['#fbe6a0', 0], ['#f6c8a0', Math.PI / 2], ['#5aa8e0', Math.PI]];
      for (i = 0; i < 4; i++) { c.fillStyle = Q[i][0]; c.beginPath(); c.moveTo(x, y); c.arc(x, y, 80, Q[i][1], Q[i][1] + Math.PI / 2); c.closePath(); c.fill(); }
      nib(c, '#ffffff', 4); sline(c, x - 80, y, x + 80, y); sline(c, x, y - 80, x, y + 80);
      nib(c, '#ffffff', 3); snowflake(c, x - 40, y - 40, 18);
      c.fillStyle = '#f49ac0'; for (i = 0; i < 5; i++) { var a = i / 5 * TAU; circ(c, x + 40 + Math.cos(a) * 7, y - 40 + Math.sin(a) * 7, 6); } c.fillStyle = '#f4d04a'; circ(c, x + 40, y - 40, 4);
      c.fillStyle = '#f4b42a'; circ(c, x + 40, y + 40, 12); nib(c, '#f4b42a', 3); for (i = 0; i < 8; i++) { var b = i / 8 * TAU; sline(c, x + 40 + Math.cos(b) * 16, y + 40 + Math.sin(b) * 16, x + 40 + Math.cos(b) * 22, y + 40 + Math.sin(b) * 22); }
      c.fillStyle = '#d0702a'; ell(c, x - 40, y + 40, 15, 8, -0.6); nib(c, '#8a4a1a', 2); sline(c, x - 52, y + 50, x - 28, y + 30);
      nib(c, GOLD, 4); c.beginPath(); c.moveTo(x, y); c.arc(x, y, 80, Math.PI, Math.PI * 1.5); c.closePath(); c.stroke();
      words(c, 'Winter', x - 44, y - 92, 17, '#2a4a7a');
    } else if (id === 'grid') {
      rect(c, '#e6ecf2', 18, 54, 184, 248);
      rect(c, '#ffffff', 28, 96, 164, 164);
      var ON = [2, 5, 9, 11, 14, 18, 23, 27, 30, 36, 41, 44, 48, 52, 57, 60, 63, 69, 71, 75, 78, 84, 86, 92, 97], set = {};
      for (i = 0; i < ON.length; i++) set[ON[i]] = 1;
      for (i = 0; i < 100; i++) { x = 30 + (i % 10) * 16; y = 98 + Math.floor(i / 10) * 16; rect(c, set[i] ? '#3a8ad8' : '#eef2f8', x + 1, y + 1, 14, 14); }
      nib(c, '#8a9ab0', 1.5); c.strokeRect(29, 97, 162, 162);
      words(c, 'A hundred square', 110, 76, 17, '#2a3a5a');
    } else if (id === 'coin') {
      rect(c, '#f2eadc', 18, 54, 184, 248);
      for (i = 0; i < 2; i++) {
        x = 56 + i * 108; y = 170;
        c.fillStyle = '#a8802a'; circ(c, x, y + 3, 34);
        c.fillStyle = '#d8b04a'; circ(c, x, y, 34);
        nib(c, '#a8802a', 2.5); c.beginPath(); c.arc(x, y, 27, 0, TAU); c.stroke();
        c.fillStyle = '#5a3c0a';
        if (i === 0) { ell(c, x + 2, y - 5, 10, 13); c.beginPath(); c.moveTo(x - 14, y + 19); c.quadraticCurveTo(x, y + 3, x + 16, y + 19); c.closePath(); c.fill(); ell(c, x + 11, y - 3, 3.5, 2.5); }
        else words(c, '1', x, y, 30, '#5a3c0a');
        words(c, i ? 'tails' : 'heads', x, y + 58, 18, '#3a2a1a');
      }
      words(c, 'or', 110, 172, 18, '#5a4a2a');
    } else if (id === 'jug') {
      rect(c, '#eef4f8', 18, 54, 184, 248);
      c.save(); c.beginPath(); c.moveTo(56, 92); c.lineTo(156, 92); c.lineTo(150, 284); c.lineTo(62, 284); c.closePath(); c.clip();
      c.fillStyle = 'rgba(255,255,255,0.7)'; c.fillRect(50, 90, 110, 200);
      c.fillStyle = 'rgba(80,170,230,0.6)'; c.fillRect(50, 188, 110, 100);
      c.restore();
      nib(c, '#7a9ab4', 3); c.beginPath(); c.moveTo(48, 86); c.lineTo(56, 92); c.lineTo(62, 284); c.lineTo(150, 284); c.lineTo(156, 92); c.stroke();
      c.beginPath(); c.moveTo(154, 120); c.quadraticCurveTo(190, 124, 186, 170); c.quadraticCurveTo(182, 214, 152, 220); c.stroke();
      nib(c, '#2a4a6a', 2.5);
      for (i = 1; i <= 4; i++) { y = 284 - i * 48; sline(c, 62 + (284 - y) * 0.03, y, 82, y); }
      words(c, '1 litre', 110, 98 + 12, 15, '#2a4a6a');
      words(c, '500 ml', 112, 176, 16, '#2a4a6a');
    } else if (id === 'chess') {
      rect(c, '#e4dccc', 18, 54, 184, 248);
      rect(c, '#7a4a24', 22, 90, 176, 176);
      for (j = 0; j < 8; j++) for (i = 0; i < 8; i++) rect(c, (i + j) % 2 ? '#2a2018' : '#f0dcb0', 30 + i * 20, 98 + j * 20, 20, 20);
    } else if (id === 'battery') {
      rect(c, '#e8eef4', 18, 54, 184, 248);
      c.fillStyle = '#3a4a5a'; c.beginPath(); c.moveTo(34, 138); c.lineTo(170, 138); c.quadraticCurveTo(178, 138, 178, 146); c.lineTo(178, 206); c.quadraticCurveTo(178, 214, 170, 214); c.lineTo(34, 214); c.quadraticCurveTo(26, 214, 26, 206); c.lineTo(26, 146); c.quadraticCurveTo(26, 138, 34, 138); c.fill();
      rect(c, '#3a4a5a', 178, 160, 12, 32);
      rect(c, '#ffffff', 34, 146, 136, 60);
      for (i = 0; i < 4; i++) rect(c, i < 3 ? '#4ab84a' : '#dde2e8', 39 + i * 33, 151, 28, 50);
    } else if (id === 'clock') {
      rect(c, '#f2ece2', 18, 54, 184, 248);
      x = 110; y = 180;
      c.fillStyle = '#5a4a3a'; circ(c, x, y, 82);
      c.fillStyle = '#ffffff'; circ(c, x, y, 76);
      c.fillStyle = 'rgba(255,170,60,0.6)'; c.beginPath(); c.moveTo(x, y); c.arc(x, y, 76, -Math.PI / 2, Math.PI); c.closePath(); c.fill();
      nib(c, '#3a2a1a', 2);
      for (i = 0; i < 60; i++) { var t = i / 60 * TAU; var r0 = i % 5 ? 70 : 64; sline(c, x + Math.cos(t) * r0, y + Math.sin(t) * r0, x + Math.cos(t) * 75, y + Math.sin(t) * 75); }
      words(c, '12', x, y - 52, 17, '#3a2a1a'); words(c, '3', x + 54, y, 17, '#3a2a1a'); words(c, '6', x, y + 54, 17, '#3a2a1a'); words(c, '9', x - 54, y, 17, '#3a2a1a');
      nib(c, '#2a2a3a', 5); sline(c, x, y, x - 44, y);
      var hA = -Math.PI / 2 + (2.75 / 12) * TAU; nib(c, '#2a2a3a', 7); sline(c, x, y, x + Math.cos(hA) * 38, y + Math.sin(hA) * 38);
      c.fillStyle = '#c0402a'; circ(c, x, y, 5);
    } else if (id === 'quiz') {
      rect(c, '#dfe6ee', 18, 54, 184, 248);
      c.fillStyle = 'rgba(0,0,0,0.12)'; c.fillRect(42, 66, 144, 236);
      rect(c, '#ffffff', 38, 62, 144, 236);
      var X = { 3: 1, 8: 1, 11: 1, 16: 1, 19: 1 };
      for (i = 0; i < 20; i++) {
        var col = i < 10 ? 0 : 1, row = i % 10;
        x = 48 + col * 68; y = 80 + row * 21;
        nib(c, '#c4ccd6', 2.5); sline(c, x, y + 4, x + 34, y + 4);
        if (X[i]) cross(c, x + 48, y); else tick(c, x + 48, y);
      }
    }
    c.restore();
  }

  /* ---------- the board on the right: a hundred square ---------- */
  var BG = '#141a2a';
  var IX = { ten: 238, quarter: 284, half: 330, three: 376 }, IY = 86;
  var SX = 218, SY = 136, SW = 180, SH = 136, GX = 248, GY = 144, CELL = 12;
  /* the squares each per cent fills in, in the order they fill: a column,
     the top left block, the left half, or all but the bottom right block */
  function inPart(k, col, row) {
    if (k === 'ten') return col === 0;
    if (k === 'quarter') return col < 5 && row < 5;
    if (k === 'half') return col < 5;
    return col < 5 || row < 5;
  }
  var PART = {};
  KINDS.forEach(function (K) {
    var L = [];
    for (var row = 0; row < 10; row++) for (var col = 0; col < 10; col++) if (inPart(K.id, col, row)) L.push([col, row]);
    PART[K.id] = L;
  });
  function outline(c, k) {
    c.beginPath();
    if (k === 'ten') c.rect(GX, GY, CELL, CELL * 10);
    else if (k === 'quarter') c.rect(GX, GY, CELL * 5, CELL * 5);
    else if (k === 'half') c.rect(GX, GY, CELL * 5, CELL * 10);
    else { c.moveTo(GX, GY); c.lineTo(GX + CELL * 10, GY); c.lineTo(GX + CELL * 10, GY + CELL * 5); c.lineTo(GX + CELL * 5, GY + CELL * 5); c.lineTo(GX + CELL * 5, GY + CELL * 10); c.lineTo(GX, GY + CELL * 10); c.closePath(); }
    c.stroke();
  }
  function sign(c, k, x, y) {
    c.fillStyle = '#0c1220'; circ(c, x, y, 15);
    pie(c, x, y, 11, FRAC[k], '#3a4868', '#e8ecf8');
  }
  function board(c, C, e, t) {
    GG.dr.signs(c, SET, 'screen-percents', BG, 0.6, function (e2) {
      KINDS.forEach(function (K) { sign(e2, K.id, IX[K.id], IY); });
      e2.globalAlpha = 1;
      e2.fillStyle = '#1e2740'; e2.fillRect(SX, SY, SW, SH);
      for (var i = 0; i < 100; i++) { e2.fillStyle = '#34405e'; e2.fillRect(GX + (i % 10) * CELL + 1, GY + Math.floor(i / 10) * CELL + 1, CELL - 2, CELL - 2); }
    });
    if (e <= 0) return;
    var k = C.k, P = PART[k], g = clamp((e - 0.05) / 0.55, 0, 1), m = ease(clamp((e - 0.6) / 0.15, 0, 1)), d = clamp((e - 0.6) / 0.25, 0, 1), i;
    c.globalAlpha = clamp(e * 3, 0, 1); nib(c, GOLD, 3); c.beginPath(); c.arc(IX[k], IY, 17, 0, TAU); c.stroke();
    c.globalAlpha = 1;
    var n = Math.round(P.length * g);
    c.fillStyle = GOLD;
    for (i = 0; i < n; i++) c.fillRect(GX + P[i][0] * CELL + 1, GY + P[i][1] * CELL + 1, CELL - 2, CELL - 2);
    if (m > 0) { c.globalAlpha = m; nib(c, '#fff4c0', 2.5); outline(c, k); }
    c.globalAlpha = d;
    c.font = '800 15px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
    c.fillStyle = GOLD; c.fillText(SAY[k], 308, 288);
    c.fillStyle = '#eef0ff'; c.fillText(kindOf(k).name, 308, 122);
    c.globalAlpha = 1;
  }
  var SAY = { ten: '1 in 10 = 10 in 100', quarter: '1 in 4 = 25 in 100', half: '1 in 2 = 50 in 100', three: '3 in 4 = 75 in 100' };

  /* the key at the side: the four pies */
  function icon(c, id, x, y) {
    rect(c, BG, x - 16, y - 16, 32, 32);
    sign(c, id, x, y);
  }
  var effect = GG.dr.keyFx('Which per cent?', KINDS, icon, [430, 156, 456, 528, 110, [140, 48, 44, 15, 'short', 1]]);

  /* ------------------------------------------------------------------ */
  var SET = GG.Percents = GG.dr.kit('percents', CARDS, KINDS, QS, RUN, HOLD, PER_DAY), order = SET.order, cardOf = SET.cardOf, kindOf = SET.kindOf;
  GG.pickTable(SET, {
    key: 'percents', pre: 'pc', per: PER_DAY, order: order, qs: QS, facts: GG.PERCENT_FACTS, next: 'nextCard',
    intro: 'Per cent means for each hundred. 10% is a tenth of something, 25% is a quarter, 50% is a half and 75% is three quarters.',
    q: 'Which per cent is it?',
    run: 'Watch the hundred square\u2026', more: 'And a question about percentages:',
    at: 'the percentage board'
  });
  GG.tableBase(SET, { label: ['PER CENT', 'percentage board'], prompt: ['Tap to find the per cent', 'Tap to look at today\u2019s per cent cards'], spot: [213, 1180, 300, 12, true, 2], key: 'percents', pre: 'pc', hint: 'Near here there is a percentage board. Is each card about 10%, 25%, 50% or 75% of something?', wait: WAIT, qs: QS, cw: CW, ch: CH,
    /* a little dark board on a stand, with a pie three quarters filled
       in. Painted once */
    sprite: [50, 54, function (c) {
      GG.dr.stand(c);
      c.fillStyle = '#141a2a'; c.fillRect(-18, -46, 36, 30);
      pie(c, 0, -31, 11, 0.75, '#3a4868', GOLD);
    }], draw: ['pc-stage', GG.dr.scene(SET, 'screen-percents', BG, '#eef0ff', '#f6f8ff', '#eef0ff', paintThing, board, label, SAY), effect, cardOf, order, kindOf, RUN, HOLD, 508, true] });
})(window.GG = window.GG || {});
