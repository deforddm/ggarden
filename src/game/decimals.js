/* Guin's Garden - v1.245: Tenths, hundredths or thousandths?

   A decimal board: on the left of the card, a picture with a decimal in
   it, like a decimetre on a metre stick, a penny, a rain gauge or a
   millimetre on a ruler, with one of its digits after the decimal point in
   gold; on the right, a dark board with three little signs along the top,
   0.1, 0.01 and 0.001. Each day three cards come up, one at a time, out of
   twelve, and she says whether the gold digit is in the tenths, hundredths
   or thousandths place. Then the number drops into a decimal place value
   chart, and that digit is shown: so many tenths of a bar, so many
   hundredths of a square, or so many thousandths, slivers of one of a
   square's hundred little squares.
   Every fact was checked (December 2026):
   - OpenStax, Prealgebra, 5.1 Decimals: the tenths place is the first
     place to the right of the decimal point; 0.1 is one tenth, 0.01 one
     hundredth, 0.001 one thousandth and 0.0001 one ten-thousandth; we use
     the word and for the decimal point, so 5.03 is read five and three
     hundredths; the number of zeros in the denominator is the same as the
     number of decimal places; one penny is written $0.01, since 0.01 is
     1/100, and each penny is worth 1/100 of a dollar; a gas station might
     post the price of unleaded gas at $3.279 per gallon.
   - OpenStax, Prealgebra 2e, 7.5 Systems of Measurement: in the metric
     system, units are related by powers of 10; 1 millimetre is 0.001 m,
     1 centimetre 0.01 m and 1 decimetre 0.1 m; 1 milligram is 0.001 g and
     1 millilitre 0.001 L.
   - One half is five tenths, 0.5. The other cards' numbers (a rain gauge,
     a stopwatch, a price tag, a sack of seeds) are the garden's own.
   Each card's number is said on the card itself, with its gold digit.
   Sparkles: 1 for each day's three, 1 more when all three were right, and
   1 for each of eight questions answered (one a day, after the three).
   Saved: Save.data.decimals = { days, right (days with all three right),
   best, day, got (that day's answers: card id -> kind id), gotDay, q, qDay,
   qId, hinted }. */
(function (GG) {
  'use strict';
  var label = GG.dr.pillFn('rgba(24,30,40,0.8)');
  var rect = GG.dr.rect, nib = GG.dr.nib, sline = GG.dr.sline, poly = GG.dr.poly;
  var clamp = GG.dr.clamp, ease = GG.dr.ease, circ = GG.dr.circ, ell = GG.dr.ell;
  var WAIT = 5205;
  var CW = 600, CH = 400;
  var PER_DAY = 3;
  var KINDS = [
    { id: 'tenth', name: 'Tenths', short: 'Tenths', secret: 'First after the point' },
    { id: 'hund', name: 'Hundredths', short: 'Hundredths', secret: 'Second after the point' },
    { id: 'thou', name: 'Thousandths', short: 'Thousandths', secret: 'Third after the point' }
  ];
  /* n: the number as written; d: which of its characters is gold, from the left */
  var CARDS = [
    { id: 'dm', k: 'tenth', n: '0.1', d: 2, name: 'A decimetre', ask: 'A decimetre is 0.1 of a metre: the 1.',
      says: 'Tenths! The 1 is the first digit after the decimal point, so a decimetre is one tenth of a metre.' },
    { id: 'jug', k: 'tenth', n: '0.5', d: 2, name: 'Half a litre', ask: 'Half a litre of water in a jug, 0.5 litres: the 5.',
      says: 'Tenths! 0.5 is five tenths, the same as one half.' },
    { id: 'rain', k: 'tenth', n: '2.4', d: 2, name: 'A rain gauge', ask: 'A rain gauge holding 2.4 centimetres of rain: the 4.',
      says: 'Tenths! In 2.4 the 4 comes just after the decimal point: four tenths of a centimetre.' },
    { id: 'watch', k: 'tenth', n: '8.36', d: 2, name: 'A stopwatch', ask: 'A stopwatch stopped at 8.36 seconds: the 3.',
      says: 'Tenths! The 3 is the first digit after the point, so it stands for three tenths of a second.' },
    { id: 'penny', k: 'hund', n: '0.01', d: 3, name: 'A penny', ask: 'One penny written in dollars, $0.01: the 1.',
      says: 'Hundredths! A penny is one hundredth of a dollar, so it is written $0.01.' },
    { id: 'cm', k: 'hund', n: '0.07', d: 3, name: 'Seven centimetres', ask: 'Seven centimetres written in metres, 0.07 m: the 7.',
      says: 'Hundredths! A centimetre is 0.01 of a metre, so 7 centimetres are seven hundredths of a metre.' },
    { id: 'price', k: 'hund', n: '2.49', d: 3, name: 'A price tag', ask: 'A notebook priced at $2.49: the 9.',
      says: 'Hundredths! In 2.49 the 9 is two places after the point: nine hundredths of a dollar.' },
    { id: 'seeds', k: 'hund', n: '1.256', d: 3, name: 'A sack of seeds', ask: 'A sack of seeds weighing 1.256 kilograms: the 5.',
      says: 'Hundredths! The 5 is the second digit after the point, so it stands for five hundredths of a kilogram.' },
    { id: 'mm', k: 'thou', n: '0.001', d: 4, name: 'A millimetre', ask: 'A millimetre is 0.001 of a metre: the 1.',
      says: 'Thousandths! The 1 is three places after the point. A millimetre is one thousandth of a metre.' },
    { id: 'spoon', k: 'thou', n: '0.005', d: 4, name: 'A spoonful', ask: 'A spoonful of 5 millilitres written in litres, 0.005 L: the 5.',
      says: 'Thousandths! A millilitre is 0.001 of a litre, so 5 millilitres are five thousandths of a litre.' },
    { id: 'mg', k: 'thou', n: '0.002', d: 4, name: 'Two milligrams', ask: 'Two milligrams written in grams, 0.002 g: the 2.',
      says: 'Thousandths! A milligram is 0.001 of a gram, so 2 milligrams are two thousandths of a gram.' },
    { id: 'fuel', k: 'thou', n: '3.279', d: 4, name: 'A fuel price', ask: 'Fuel at $3.279 a gallon, as a filling station sign can show it: the 9.',
      says: 'Thousandths! The 9 is three places after the point: nine thousandths of a dollar.' }
  ];
  var RUN = 3.6, HOLD = 2.4;
  var QS = [
    { id: 'first', q: 'Which place comes first after the decimal point?',
      opts: ['Tenths', 'Hundredths', 'Ones'], right: 0,
      why: 'The tenths place is the first place to the right of the decimal point.' },
    { id: 'penny', q: 'How do we write one penny in dollars?',
      opts: ['$0.01', '$0.10', '$1.00'], right: 0,
      why: 'A penny is one hundredth of a dollar, so it is written $0.01.' },
    { id: 'mm', q: 'What part of a metre is a millimetre?',
      opts: ['A thousandth', 'A hundredth', 'A tenth'], right: 0,
      why: 'A millimetre is 0.001 of a metre: one thousandth.' },
    { id: 'cm', q: 'What part of a metre is a centimetre?',
      opts: ['A hundredth', 'A thousandth', 'A tenth'], right: 0,
      why: 'A centimetre is 0.01 of a metre: one hundredth.' },
    { id: 'and', q: 'Which word do we say for the decimal point when we read a decimal?',
      opts: ['And', 'Plus', 'Or'], right: 0,
      why: 'We say and for the decimal point: 5.03 is five and three hundredths.' },
    { id: 'read', q: 'How do we read 5.03?',
      opts: ['Five and three hundredths', 'Five and three tenths', 'Fifty-three'], right: 0,
      why: 'In 5.03 the 3 is in the hundredths place, so it is five and three hundredths.' },
    { id: 'half', q: 'Which decimal is the same as one half?',
      opts: ['0.5', '0.2', '0.05'], right: 0,
      why: 'One half is five tenths: 0.5.' },
    { id: 'places', q: 'How many decimal places does one thousandth, 0.001, have?',
      opts: ['3', '2', '1'], right: 0,
      why: 'One thousandth is 1/1000. Its denominator has three zeros, so 0.001 has three decimal places.' }
  ];
  GG.DECIMAL_FACTS = [
    'The first place after the decimal point is the tenths place. Then come the hundredths and the thousandths.',
    '0.1 is one tenth, 0.01 is one hundredth and 0.001 is one thousandth.',
    'Ten thousandths make one hundredth, and ten hundredths make one tenth.',
    'When we read a decimal, we say and for the decimal point: 5.03 is five and three hundredths.',
    'The number of zeros in a fraction\u2019s denominator is the same as the number of decimal places: 1/100 is 0.01.',
    'A penny is one hundredth of a dollar, so we write it as $0.01.',
    'In the metric system, units are related by powers of ten.',
    'A decimetre is 0.1 of a metre, a centimetre 0.01 of a metre and a millimetre 0.001 of a metre.',
    'A milligram is 0.001 of a gram, and a millilitre is 0.001 of a litre.',
    'A filling station sign can show a price to a thousandth of a dollar, like $3.279 a gallon.'
  ];

  /* ---------- the pictures on the left, painted once ---------- */
  var TAU = Math.PI * 2, GOLD = '#ffd84a';
  function words(c, t, x, y, px, col) { c.font = '800 ' + px + 'px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = col; c.fillText(t, x, y); }
  /* the card's number in a white box at the foot of the picture, its gold digit gold */
  function numberBox(c, C) {
    var n = C.n, i, w = 24, ws = [];
    for (i = 0; i < n.length; i++) { ws.push(n[i] === '.' ? 12 : 26); w += ws[i]; }
    var x = 110 - w / 2;
    rect(c, '#ffffff', x, 250, w, 44); nib(c, '#5a6070', 2); c.strokeRect(x, 250, w, 44);
    x += 12;
    for (i = 0; i < n.length; i++) {
      var cx = x + ws[i] / 2;
      if (i === C.d) rect(c, GOLD, cx - 12, 254, 24, 36);
      words(c, n[i], cx, 273, 30, i === C.d ? '#3a2a08' : '#3a3e4a');
      x += ws[i];
    }
  }
  /* a ruler from x0 to x1 at y, with a tick every step px and a longer one every ten */
  function ruler(c, x0, x1, y, h, step, col) {
    rect(c, col || '#f2d27a', x0, y, x1 - x0, h); nib(c, '#5a4a20', 1.5); c.strokeRect(x0, y, x1 - x0, h);
    for (var i = 0, x = x0; x <= x1 + 0.1; i++, x += step) sline(c, x, y, x, y + (i % 10 ? (i % 5 ? h * 0.28 : h * 0.45) : h * 0.7));
  }
  function paintThing(c, C) {
    c.lineCap = 'round'; c.lineJoin = 'round';
    var id = C.id, i;
    rect(c, '#e8eef4', 18, 54, 184, 248);
    if (id === 'dm') {
      /* a metre stick in ten parts, one part gold */
      for (i = 0; i < 10; i++) rect(c, i === 0 ? GOLD : (i % 2 ? '#f4f0e4' : '#e0d8c4'), 30, 72 + i * 17, 46, 17);
      nib(c, '#5a4a20', 2); c.strokeRect(30, 72, 46, 170);
      words(c, '1 m', 130, 160, 22, '#3a3e4a'); nib(c, '#5a6070', 2); sline(c, 96, 74, 96, 240); sline(c, 90, 74, 102, 74); sline(c, 90, 240, 102, 240);
      words(c, '0.1 m', 136, 82, 18, '#8a6a10');
    } else if (id === 'jug') {
      c.fillStyle = 'rgba(200,225,245,0.6)'; poly(c, [60, 80, 160, 80, 150, 236, 70, 236]);
      c.fillStyle = '#5aa0e0'; poly(c, [65, 158, 155, 158, 150, 236, 70, 236]);
      nib(c, '#5a6a80', 3); c.beginPath(); c.moveTo(60, 80); c.lineTo(70, 236); c.lineTo(150, 236); c.lineTo(160, 80); c.stroke();
      c.beginPath(); c.moveTo(160, 100); c.quadraticCurveTo(190, 110, 184, 150); c.quadraticCurveTo(178, 186, 155, 190); c.stroke();
      nib(c, '#3a4a60', 2); for (i = 1; i < 4; i++) sline(c, 68, 236 - i * 39, 86, 236 - i * 39);
    } else if (id === 'rain') {
      rect(c, '#bfe0f4', 18, 54, 184, 190); rect(c, '#6aa84a', 18, 226, 184, 20);
      c.fillStyle = 'rgba(230,240,250,0.9)'; rect(c, 'rgba(230,240,250,0.9)', 92, 96, 36, 140);
      c.fillStyle = '#4a90d8'; rect(c, '#4a90d8', 94, 190, 32, 44);
      nib(c, '#5a6a80', 2.5); c.strokeRect(92, 96, 36, 140); poly(c, [80, 84, 140, 84, 128, 96, 92, 96]);
      nib(c, '#3a4a60', 1.5); for (i = 0; i < 12; i++) sline(c, 92, 232 - i * 11, i % 5 ? 100 : 106, 232 - i * 11);
      nib(c, '#5a90c8', 2); for (i = 0; i < 6; i++) sline(c, 40 + i * 28, 62 + (i % 2) * 10, 34 + i * 28, 76 + (i % 2) * 10);
    } else if (id === 'watch') {
      c.fillStyle = '#c8ccd4'; rect(c, '#9aa0aa', 102, 58, 16, 14);
      c.fillStyle = '#ffffff'; circ(c, 110, 150, 72); nib(c, '#3a3e4a', 5); c.beginPath(); c.arc(110, 150, 72, 0, TAU); c.stroke();
      for (i = 0; i < 60; i++) { var a = i * TAU / 60 - Math.PI / 2, r0 = i % 5 ? 64 : 56; nib(c, '#3a3e4a', i % 5 ? 1.5 : 3); sline(c, 110 + Math.cos(a) * r0, 150 + Math.sin(a) * r0, 110 + Math.cos(a) * 68, 150 + Math.sin(a) * 68); }
      var ah = 8.36 / 60 * TAU - Math.PI / 2; nib(c, '#d0302a', 3); sline(c, 110, 150, 110 + Math.cos(ah) * 60, 150 + Math.sin(ah) * 60);
      c.fillStyle = '#2a2a3e'; circ(c, 110, 150, 5);
    } else if (id === 'penny') {
      c.fillStyle = '#a8602a'; circ(c, 110, 150, 66); c.fillStyle = '#c87a3a'; circ(c, 110, 150, 58);
      nib(c, '#9a5422', 2); c.beginPath(); c.arc(110, 150, 50, 0, TAU); c.stroke();
      words(c, '1', 110, 150, 48, '#8a4a1a');
    } else if (id === 'cm') {
      /* a ruler of 10 centimetres, the first 7 marked in gold */
      rect(c, '#f4f0e4', 26, 130, 168, 50); nib(c, '#5a4a20', 1.5); c.strokeRect(26, 130, 168, 50);
      for (i = 0; i <= 20; i++) sline(c, 26 + i * 8.4, 130, 26 + i * 8.4, 130 + (i % 2 ? 12 : 24));
      c.fillStyle = 'rgba(255,216,74,0.45)'; c.fillRect(26, 130, 7 * 16.8, 50);
      nib(c, '#c89a10', 4); sline(c, 26, 118, 26 + 7 * 16.8, 118); sline(c, 26, 110, 26, 126); sline(c, 26 + 7 * 16.8, 110, 26 + 7 * 16.8, 126);
      words(c, '7 cm', 85, 96, 20, '#8a6a10');
      words(c, '10 cm', 110, 212, 18, '#3a3e4a');
    } else if (id === 'price') {
      c.fillStyle = '#3a8ad0'; poly(c, [40, 80, 150, 70, 160, 220, 50, 230]); nib(c, '#2a6ab0', 3); sline(c, 50, 82, 60, 228);
      c.fillStyle = '#ffffff'; poly(c, [128, 150, 186, 140, 192, 176, 134, 186]); c.fillStyle = '#e8eef4'; circ(c, 138, 166, 4);
      nib(c, '#8a8a90', 2); sline(c, 138, 166, 120, 140);
    } else if (id === 'seeds') {
      c.fillStyle = '#c8a46a'; poly(c, [50, 110, 170, 110, 182, 236, 38, 236]);
      c.fillStyle = '#b08a50'; ell(c, 110, 108, 62, 14);
      nib(c, '#7a5a2a', 3); sline(c, 70, 104, 150, 104);
      c.fillStyle = '#8a6a3a'; for (i = 0; i < 9; i++) ell(c, 80 + (i % 5) * 15, 100 + Math.floor(i / 5) * 6, 4, 2.5);
      rect(c, '#f4ecd8', 76, 150, 68, 40); words(c, 'SEEDS', 110, 170, 16, '#5a3a1a');
    } else if (id === 'mm') {
      ruler(c, 26, 194, 96, 70, 16.8);
      c.fillStyle = 'rgba(255,216,74,0.75)'; c.fillRect(26 + 16.8 * 4, 96, 16.8, 70);
      nib(c, '#c89a10', 3); sline(c, 26 + 16.8 * 4, 190, 26 + 16.8 * 5, 190); words(c, '1 mm', 26 + 16.8 * 4.5, 212, 18, '#8a6a10');
    } else if (id === 'spoon') {
      c.fillStyle = '#b8bcc4'; c.save(); c.translate(110, 150); c.rotate(-0.5); rect(c, '#a8acb4', 20, -6, 90, 12); c.fillStyle = '#c8ccd4'; ell(c, -10, 0, 44, 30); c.fillStyle = '#7ac0e8'; ell(c, -10, 0, 36, 22); c.restore();
      words(c, '5 mL', 70, 228, 20, '#3a4a60');
    } else if (id === 'mg') {
      rect(c, '#8a8e98', 50, 210, 120, 20); rect(c, '#6a6e78', 104, 140, 12, 70);
      nib(c, '#5a5e68', 4); sline(c, 46, 140, 174, 140);
      nib(c, '#8a8e98', 2); sline(c, 52, 140, 40, 176); sline(c, 52, 140, 64, 176); sline(c, 168, 140, 156, 176); sline(c, 168, 140, 180, 176);
      c.fillStyle = '#c8ccd4'; ell(c, 52, 178, 22, 6); ell(c, 168, 178, 22, 6);
      c.fillStyle = '#5a4a3a'; circ(c, 52, 172, 3);
      words(c, '2 mg', 110, 104, 20, '#3a4a60');
    } else {
      /* a filling station price sign */
      rect(c, '#5a5e68', 104, 200, 12, 46);
      rect(c, '#2a2e3a', 34, 74, 152, 126); rect(c, '#d0302a', 34, 74, 152, 26);
      words(c, 'FUEL', 110, 87, 16, '#ffffff');
      c.font = '800 30px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = '#ffcc30'; c.fillText('3.279', 110, 140);
      words(c, 'a gallon', 110, 178, 15, '#d8dee8');
    }
    numberBox(c, C);
  }

  /* ---------- the board on the right ---------- */
  var MX = 308, BG = '#1e2430';
  var IX = { tenth: 252, hund: 308, thou: 364 }, IY = 86;
  /* the chart: the ones, the point, then the three decimal places */
  var CX = [234, 254, 282, 328, 374], HEAD = ['1', '', '0.1', '0.01', '0.001'];
  function sign(c, k, x, y, col) { words(c, k === 'tenth' ? '0.1' : (k === 'hund' ? '0.01' : '0.001'), x, y, 15, col || '#d8dee8'); }
  /* a square of 10 by 10 at (x, y), s across, the first m little squares lit */
  function grid(c, x, y, s, m, lit) {
    var u = s / 10, i;
    rect(c, '#3a4252', x, y, s, s);
    c.fillStyle = lit; for (i = 0; i < m; i++) c.fillRect(x + (i % 10) * u, y + Math.floor(i / 10) * u, u, u);
    nib(c, 'rgba(216,222,232,0.45)', 1); for (i = 0; i <= 10; i++) { sline(c, x + i * u, y, x + i * u, y + s); sline(c, x, y + i * u, x + s, y + i * u); }
  }
  function board(c, C, e, t) {
    GG.dr.signs(c, DC, 'screen-decimals', BG, 0.6, function (e2) {
      KINDS.forEach(function (K) { sign(e2, K.id, IX[K.id], IY); });
      HEAD.forEach(function (h, i) { if (h) words(e2, h, CX[i], 142, 15, '#8a94a4'); });
      nib(e2, 'rgba(216,222,232,0.35)', 1.5); sline(e2, 222, 182, 394, 182);
      e2.fillStyle = '#d8dee8'; circ(e2, CX[1], 176, 3);
    });
    if (e <= 0) return;
    var k = C.k, n = C.n, g = ease(clamp((e - 0.1) / 0.3, 0, 1)), h = clamp((e - 0.35) / 0.4, 0, 1), d = clamp((e - 0.6) / 0.3, 0, 1), i, j = 0;
    c.globalAlpha = clamp(e * 3, 0, 1); nib(c, GOLD, 3); c.beginPath(); c.arc(IX[k], IY, 24, 0, TAU); c.stroke();
    /* the digits drop into their columns, the point on the point */
    c.globalAlpha = g; c.font = '800 28px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
    for (i = 0; i < n.length; i++) {
      if (n[i] === '.') continue;
      var x = CX[j === 0 ? 0 : j + 1];
      if (i === C.d) rect(c, 'rgba(255,216,74,0.25)', x - 20, 150, 40, 30);
      c.fillStyle = i === C.d ? GOLD : '#9aa4b4'; c.fillText(n[i], x, 166 - (1 - g) * 20);
      j++;
    }
    /* what that digit is worth */
    var m = +n[C.d], shown = Math.floor(h * m + 0.0001);
    c.globalAlpha = clamp(e * 2.5, 0, 1);
    if (k === 'tenth') {
      /* a bar in ten parts, so many lit */
      for (i = 0; i < 10; i++) rect(c, i < shown ? GOLD : '#3a4252', 233 + i * 15, 212, 14, 26);
    } else if (k === 'hund') {
      grid(c, 273, 194, 70, shown, GOLD);
    } else {
      /* one little square of a hundred, opened out into ten slivers */
      grid(c, 232, 200, 60, 0, GOLD);
      c.fillStyle = GOLD; c.fillRect(232, 200, 6, 6);
      nib(c, 'rgba(255,216,74,0.6)', 1.5); sline(c, 238, 200, 324, 196); sline(c, 238, 206, 324, 256);
      rect(c, '#3a4252', 324, 196, 60, 60);
      c.fillStyle = GOLD; for (i = 0; i < shown; i++) c.fillRect(324 + i * 6, 196, 6, 60);
      nib(c, 'rgba(216,222,232,0.45)', 1); for (i = 0; i <= 10; i++) sline(c, 324 + i * 6, 196, 324 + i * 6, 256); c.strokeRect(324, 196, 60, 60);
    }
    c.globalAlpha = d;
    var nm = kindOf(k).name.toLowerCase(), z = k === 'tenth' ? '0.' : (k === 'hund' ? '0.0' : '0.00');
    words(c, m + ' ' + (m === 1 ? nm.replace(/s$/, '') : nm) + ' = ' + z + m, MX, 282, 15, GOLD);
    words(c, nm, MX, 122, 15, '#d4dae4');
    c.globalAlpha = 1;
  }
  var SAY = { tenth: 'first after the point', hund: 'second after the point', thou: 'third after the point' };

  /* the key at the side: the three signs */
  function icon(c, id, x, y) {
    rect(c, BG, x - 22, y - 16, 44, 32);
    sign(c, id, x, y);
  }
  var effect = GG.dr.keyFx('Which decimal place', KINDS, icon);

  /* ------------------------------------------------------------------ */
  var DC = GG.Decimals = GG.dr.kit('decimals', CARDS, KINDS, QS, RUN, HOLD, PER_DAY), order = DC.order, cardOf = DC.cardOf, kindOf = DC.kindOf;
  GG.pickTable(DC, {
    key: 'decimals', pre: 'dc', per: PER_DAY, order: order, qs: QS, facts: GG.DECIMAL_FACTS, next: 'nextCard',
    intro: 'After the decimal point come the tenths, then the hundredths, then the thousandths. Each place is a tenth the size of the one before it: ten thousandths make a hundredth, and ten hundredths make a tenth.',
    q: 'Is the gold digit in the tenths, hundredths or thousandths place?',
    run: 'Watch the number go into the chart\u2026', more: 'And a question about decimals:',
    at: 'the decimal board'
  });
  GG.tableBase(DC, { label: ['DECIMALS', 'decimal board'], prompt: ['Tap to find out what digits after a decimal point are worth', 'Tap to look at today\u2019s decimal cards'], spot: [172, -1180, 300, 8, true, 2], key: 'decimals', pre: 'dc', hint: 'Near here there is a decimal board. Is each gold digit in the tenths, hundredths or thousandths place?', wait: WAIT, qs: QS, cw: CW, ch: CH,
    /* a board with a gold decimal point and a bar of tenths, on a stand.
       Painted once */
    sprite: [50, 54, function (c) {
      GG.dr.stand(c);
      c.fillStyle = BG; c.fillRect(-18, -46, 36, 30);
      for (var i = 0; i < 10; i++) { c.fillStyle = i < 3 ? GOLD : '#4a5262'; c.fillRect(-15 + i * 3, -28, 2.4, 8); }
      c.fillStyle = GOLD; c.beginPath(); c.arc(0, -38, 3, 0, Math.PI * 2); c.fill();
    }], draw: ['dc-stage', GG.dr.scene(DC, 'screen-decimals', BG, '#e2e6ea', '#f2f4f6', '#e2e6ea', paintThing, board, label, SAY, true), effect, cardOf, order, kindOf, RUN, HOLD, 508, true] });
})(window.GG = window.GG || {});
