/* Guin's Garden - v1.301: Add, subtract, multiply or divide?

   A number story board: on the left of the card, a picture of a little
   story from the garden, like shells in two pails, leaves blown off the
   path, rows of seedlings or conkers shared out among friends; on the
   right, a dark counting tray. Each day three cards come up, one at a
   time, out of twelve, and she says which of the four ways of working
   with numbers the story needs: adding (putting numbers together),
   subtracting (taking one away from another, or finding how much more),
   multiplying (equal groups, added) or dividing (splitting a number into
   equal groups). Then the story is counted out on the tray in gold, dot
   by dot, and its answer is written under it.
   It goes with the number pattern board (v1.241, add, take away or
   double), which is about how a pattern grows, and the place value, prime
   and fraction boards; none of them asks which way of working a story
   needs. Division is never written with its sign: the game's fonts do not
   have one, so it is said in words.
   Every fact was checked (December 2026):
   - OpenStax, Prealgebra 2e (Marecek, Anthony-Smith and Honeycutt Mathis),
     chapter 1 "Key concepts": the sum of 3 and 4, the difference of 7 and
     3, the product of 3 and 8, the quotient of 12 and 4; changing the
     order of the addends does not change their sum; changing the order
     of the factors does not change their product; the product of any
     number and 1 is the number; the product of any number and 0 is 0;
     dividing a number by zero is undefined.
   - OpenStax, Prealgebra 2e, 1.4 "Multiply whole numbers" (as on
     LibreTexts): multiplication is a way to represent repeated addition;
     each number being multiplied is a factor and the result the product.
   - OpenStax, Prealgebra 2e, 1.5 "Divide whole numbers": the operation of
     division helps us organise items into equal groups; addition and
     subtraction are inverse operations because one undoes the other, and
     division is the inverse operation of multiplication.
   Sparkles: 1 for each day's three, 1 more when all three were right, and
   1 for each of eight questions answered (one a day, after the three).
   Saved: Save.data.fourops = { days, right (days with all three right),
   best, day, got (that day's answers: card id -> kind id), gotDay, q,
   qDay, qId, hinted }. */
(function (GG) {
  'use strict';
  var label = GG.dr.pillFn('rgba(20,26,36,0.84)');
  var rect = GG.dr.rect, nib = GG.dr.nib, sline = GG.dr.sline;
  var clamp = GG.dr.clamp, ease = GG.dr.ease, circ = GG.dr.circ, ell = GG.dr.ell;
  var WAIT = 6885;
  var CW = 600, CH = 400;
  var PER_DAY = 3;
  var KINDS = [
    { id: 'add', name: 'Add', short: 'Add', secret: 'Put together' },
    { id: 'sub', name: 'Subtract', short: 'Subtract', secret: 'Take away' },
    { id: 'mul', name: 'Multiply', short: 'Multiply', secret: 'Equal groups, added' },
    { id: 'div', name: 'Divide', short: 'Divide', secret: 'Split into groups' }
  ];
  /* n: the numbers counted out on the tray. add [a, b]; sub [a, b], a less
     b; mul [rows, in each row]; div [total, groups, in each group] */
  var CARDS = [
    { id: 'shells', k: 'add', name: 'Shells in two pails', n: [9, 6], eq: '9 + 6 = 15',
      ask: 'There are 9 shells in one pail and 6 in another, and you want to know how many there are in all.',
      says: 'Add! 9 + 6 = 15 shells in all.' },
    { id: 'beetles', k: 'add', name: 'Five more beetles', n: [8, 5], eq: '8 + 5 = 13',
      ask: '8 beetles are resting under a log, and then 5 more crawl in beside them.',
      says: 'Add! 8 + 5 = 13 beetles under the log now.' },
    { id: 'pages', k: 'add', name: 'Two days of reading', n: [12, 15], eq: '12 + 15 = 27',
      ask: 'She reads 12 pages on Monday and 15 on Tuesday, and wants to know the total for the two days.',
      says: 'Add! 12 + 15 = 27 pages in the two days.' },
    { id: 'leaves', k: 'sub', name: 'Blown off the path', n: [20, 7], eq: '20 \u2212 7 = 13',
      ask: 'There are 20 leaves on the path, and then the wind blows 7 of them away.',
      says: 'Subtract! 20 \u2212 7 = 13 leaves are left on the path.' },
    { id: 'snails', k: 'sub', name: 'A snail race', n: [31, 24], eq: '31 \u2212 24 = 7',
      ask: 'One snail crawls 31 cm and the other 24 cm, and you want to know how much further the first one went.',
      says: 'Subtract! 31 \u2212 24 = 7, so the first snail went 7 cm further.' },
    { id: 'hat', k: 'sub', name: 'Saving for a hat', n: [25, 17], eq: '25 \u2212 17 = 8',
      ask: 'She has 17 sparkles, and wants to know how many more she needs for a hat that costs 25.',
      says: 'Subtract! 25 \u2212 17 = 8 more sparkles for the hat.' },
    { id: 'seedlings', k: 'mul', name: 'Rows of seedlings', n: [5, 4], eq: '5 \u00d7 4 = 20',
      ask: 'There are 5 rows of seedlings in the bed, with 4 seedlings in each row.',
      says: 'Multiply! 5 \u00d7 4 = 20 seedlings in the bed.' },
    { id: 'spiders', k: 'mul', name: 'Three spiders\u2019 legs', n: [3, 8], eq: '3 \u00d7 8 = 24',
      ask: 'Each spider has 8 legs, and there are 3 spiders on the fence.',
      says: 'Multiply! 3 \u00d7 8 = 24 legs on the three spiders.' },
    { id: 'tree', k: 'mul', name: 'Five times as tall', n: [5, 2], eq: '5 \u00d7 2 = 10',
      ask: 'The fence is 2 m tall, and the tree beside it is five times as tall as the fence.',
      says: 'Multiply! 5 \u00d7 2 = 10, so the tree is 10 m tall.' },
    { id: 'conkers', k: 'div', name: 'Conkers shared out', n: [20, 4, 5], eq: '20 shared by 4: 5 each',
      ask: '20 conkers are shared out equally among 4 friends, so that each friend has the same.',
      says: 'Divide! 20 divided by 4 is 5, so each friend has 5 conkers.' },
    { id: 'bags', k: 'div', name: 'Bags of five', n: [35, 7, 5], eq: '35 in fives: 7 bags',
      ask: '35 marbles are put into little bags, with 5 marbles in each bag.',
      says: 'Divide! 35 divided by 5 is 7, so 7 bags are filled.' },
    { id: 'teams', k: 'div', name: 'Three equal teams', n: [18, 3, 6], eq: '18 in 3 teams: 6 each',
      ask: '18 children make 3 teams for a game, all the teams the same size.',
      says: 'Divide! 18 divided by 3 is 6, so there are 6 children in each team.' }
  ];
  var RUN = 3.6, HOLD = 2.4;
  var QS = [
    { id: 'sum', q: 'What is the answer to an adding sum called?',
      opts: ['The sum', 'The product', 'The quotient'], right: 0,
      why: 'The answer when you add is called the sum, like 15 in 9 + 6 = 15.' },
    { id: 'product', q: 'What is the answer when you multiply called?',
      opts: ['The product', 'The difference', 'The sum'], right: 0,
      why: 'The answer when you multiply is called the product, like 20 in 5 \u00d7 4 = 20.' },
    { id: 'repeat', q: 'Which is the same as 4 \u00d7 3?',
      opts: ['3 + 3 + 3 + 3', '4 + 3', '4 \u2212 3'], right: 0,
      why: 'Multiplying is a way to show repeated addition: four threes added together make 12.' },
    { id: 'undo', q: 'Which way of working undoes multiplying?',
      opts: ['Dividing', 'Adding', 'Subtracting'], right: 0,
      why: 'Dividing undoes multiplying: 4 \u00d7 5 = 20, and 20 divided by 4 is 5.' },
    { id: 'zero', q: 'What is 6 \u00d7 0?',
      opts: ['0', '6', '60'], right: 0,
      why: 'Any number multiplied by zero is zero.' },
    { id: 'order', q: 'Are 3 + 5 and 5 + 3 the same?',
      opts: ['Yes, both are 8', 'No, 5 + 3 is more', 'No, 3 + 5 is more'], right: 0,
      why: 'Changing the order of the numbers you add does not change their sum.' },
    { id: 'quotient', q: 'What is the answer when you divide called?',
      opts: ['The quotient', 'The sum', 'The product'], right: 0,
      why: 'The answer when you divide is called the quotient.' },
    { id: 'share', q: 'If 20 is shared equally among 4, how many does each get?',
      opts: ['5', '4', '80'], right: 0,
      why: 'Each gets 5, because 4 \u00d7 5 = 20.' }
  ];
  GG.FOUROPS_FACTS = [
    'Adding puts numbers together. The answer is called the sum: in 9 + 6 = 15, the sum is 15.',
    'Subtracting takes one number away from another. The answer is called the difference: in 20 \u2212 7 = 13, it is 13.',
    'Multiplying is a way to show repeated addition: 4 \u00d7 3 is the same as 3 + 3 + 3 + 3. The answer is called the product.',
    'Dividing puts things into equal groups. The answer is called the quotient: 20 divided by 4 is 5.',
    'Adding and subtracting undo each other: 9 + 6 = 15, so 15 \u2212 6 = 9.',
    'Multiplying and dividing undo each other too: 4 \u00d7 5 = 20, so 20 divided by 4 is 5.',
    'You can add two numbers in either order: 3 + 5 and 5 + 3 are both 8. Multiplying works the same way.',
    'Any number multiplied by 1 stays the same, and any number multiplied by 0 is 0.',
    'No number can be divided by zero. Mathematicians say the answer is undefined.'
  ];

  /* ---------- small drawings ---------- */
  var TAU = Math.PI * 2, GOLD = '#ffd84a';
  function poly(c, pts, col) { c.fillStyle = col; c.beginPath(); c.moveTo(pts[0], pts[1]); for (var i = 2; i < pts.length; i += 2) c.lineTo(pts[i], pts[i + 1]); c.closePath(); c.fill(); }
  function person(c, x, y, col, s) {
    s = s || 1;
    c.fillStyle = '#f0c8a0'; circ(c, x, y - 22 * s, 7 * s);
    c.fillStyle = col; c.beginPath(); c.moveTo(x - 9 * s, y + 4 * s); c.lineTo(x - 7 * s, y - 13 * s); c.lineTo(x + 7 * s, y - 13 * s); c.lineTo(x + 9 * s, y + 4 * s); c.closePath(); c.fill();
    nib(c, '#3a3040', 3 * s); sline(c, x - 4 * s, y + 4 * s, x - 4 * s, y + 16 * s); sline(c, x + 4 * s, y + 4 * s, x + 4 * s, y + 16 * s);
  }
  /* a scallop shell: a fan with its hinge at the bottom */
  function shell(c, x, y, s, col) {
    var r = 10 * s, hy = y + r * 0.9;
    c.fillStyle = col; c.beginPath(); c.moveTo(x, hy); c.lineTo(x - r, y); c.arc(x, y, r, Math.PI, 0); c.closePath(); c.fill();
    c.fillRect(x - r * 0.45, hy - r * 0.25, r * 0.9, r * 0.35);
    nib(c, 'rgba(150,80,60,0.9)', 1.3); c.beginPath(); c.moveTo(x, hy); c.lineTo(x - r, y); c.arc(x, y, r, Math.PI, 0); c.closePath(); c.stroke();
    for (var i = 1; i < 5; i++) { var a = Math.PI + i * Math.PI / 5; sline(c, x, hy, x + Math.cos(a) * r * 0.95, y + Math.sin(a) * r * 0.95); }
  }
  function beetle(c, x, y, a) {
    c.save(); c.translate(x, y); c.rotate(a);
    nib(c, '#201818', 1.6); for (var i = -1; i <= 1; i++) { sline(c, -7, i * 4, -12, i * 5 + 2); sline(c, 7, i * 4, 12, i * 5 + 2); }
    c.fillStyle = '#2a6a3a'; ell(c, 0, 1, 7, 9); c.fillStyle = '#183a20'; circ(c, 0, -9, 4);
    nib(c, '#183a20', 1); sline(c, 0, -7, 0, 9); c.restore();
  }
  function leaf(c, x, y, a, col) {
    c.save(); c.translate(x, y); c.rotate(a);
    c.fillStyle = col; c.beginPath(); c.moveTo(-10, 0); c.quadraticCurveTo(0, -8, 10, 0); c.quadraticCurveTo(0, 8, -10, 0); c.fill();
    nib(c, 'rgba(90,50,20,0.6)', 1); sline(c, -10, 0, 10, 0); c.restore();
  }
  function snail(c, x, y, col) {
    c.fillStyle = '#c8b090'; c.beginPath(); c.moveTo(x - 16, y); c.lineTo(x + 18, y); c.quadraticCurveTo(x + 22, y - 6, x + 16, y - 8); c.lineTo(x - 14, y - 4); c.closePath(); c.fill();
    nib(c, '#c8b090', 1.6); sline(c, x + 14, y - 8, x + 17, y - 16); sline(c, x + 17, y - 8, x + 22, y - 14);
    c.fillStyle = col; circ(c, x - 2, y - 12, 11); nib(c, 'rgba(80,50,30,0.6)', 1.6); c.beginPath(); c.arc(x - 2, y - 12, 6, 0, TAU * 0.8); c.stroke();
  }
  function seedling(c, x, y) {
    nib(c, '#5a9a3a', 2); sline(c, x, y, x, y - 12);
    c.fillStyle = '#7ac24a'; ell(c, x - 5, y - 13, 5, 3); ell(c, x + 5, y - 14, 5, 3);
  }
  function spider(c, x, y) {
    nib(c, '#2a2230', 1.8);
    for (var i = 0; i < 4; i++) { var dy = -6 + i * 4; sline(c, x - 5, y + dy * 0.5, x - 14, y + dy - 4); sline(c, x - 14, y + dy - 4, x - 18, y + dy + 4); sline(c, x + 5, y + dy * 0.5, x + 14, y + dy - 4); sline(c, x + 14, y + dy - 4, x + 18, y + dy + 4); }
    c.fillStyle = '#3a3040'; ell(c, x, y + 4, 6, 7); circ(c, x, y - 5, 4);
  }
  function conker(c, x, y, r) {
    c.fillStyle = '#7a3a1a'; circ(c, x, y, r);
    c.fillStyle = '#d8b890'; ell(c, x, y + r * 0.45, r * 0.55, r * 0.35);
    c.fillStyle = 'rgba(255,240,220,0.35)'; circ(c, x - r * 0.35, y - r * 0.35, r * 0.25);
  }
  function marble(c, x, y, col) { c.fillStyle = col; circ(c, x, y, 5); c.fillStyle = 'rgba(255,255,255,0.6)'; circ(c, x - 1.6, y - 1.6, 1.6); }
  var LOOK = {
    shells: '#e8dcc0', beetles: '#5a7a4a', pages: '#e8e0f0', leaves: '#c8b890', snails: '#8aa070', hat: '#e0d8ec',
    seedlings: '#a8c8e8', spiders: '#d8e4ec', tree: '#bcdcf0', conkers: '#cfe0c0', bags: '#e8dcd0', teams: '#9ccc80'
  };

  /* ---------- the pictures on the left, painted once ---------- */
  function paintThing(c, id) {
    c.lineCap = 'round'; c.lineJoin = 'round';
    c.save(); c.beginPath(); c.rect(18, 54, 184, 248); c.clip();
    c.fillStyle = LOOK[id]; c.fillRect(18, 54, 184, 248);
    var i, j, x, y;
    if (id === 'shells') {
      /* two pails, one with 9 shells, one with 6 */
      [[62, 9], [158, 6]].forEach(function (P, n) {
        c.fillStyle = n ? '#4a8ad8' : '#e0504a';
        c.beginPath(); c.moveTo(P[0] - 34, 200); c.lineTo(P[0] + 34, 200); c.lineTo(P[0] + 26, 270); c.lineTo(P[0] - 26, 270); c.closePath(); c.fill();
        nib(c, '#5a5a6a', 2.5); c.beginPath(); c.arc(P[0], 200, 34, Math.PI, TAU); c.stroke();
        for (i = 0; i < P[1]; i++) shell(c, P[0] - 22 + (i % 3) * 22, 186 - Math.floor(i / 3) * 20, 1.05, ['#f8c0a0', '#fff4dc', '#f4c8dc'][i % 3]);
      });
    } else if (id === 'beetles') {
      c.fillStyle = '#7a5a3a'; c.fillRect(18, 250, 184, 52);
      c.fillStyle = '#8a5a32'; c.beginPath(); c.moveTo(30, 200); c.lineTo(160, 190); c.quadraticCurveTo(178, 205, 160, 222); c.lineTo(30, 226); c.closePath(); c.fill();
      c.fillStyle = '#b07a4a'; ell(c, 160, 206, 10, 16); nib(c, '#6a4020', 1.5); c.beginPath(); c.arc(160, 206, 6, 0, TAU); c.stroke();
      for (i = 0; i < 8; i++) beetle(c, 40 + (i % 4) * 30, 240 + Math.floor(i / 4) * 22, 0.3 * (i % 3 - 1));
      for (i = 0; i < 5; i++) beetle(c, 60 + i * 26, 110 + (i % 2) * 22, Math.PI * 0.95);
    } else if (id === 'pages') {
      /* two open books, a thin one and a thicker one */
      [[110, 120, 12], [110, 220, 15]].forEach(function (B) {
        c.fillStyle = '#5a4a8a'; c.fillRect(B[0] - 70, B[1] - 34, 140, 66);
        c.fillStyle = '#fffaf0'; poly(c, [B[0] - 64, B[1] - 30, B[0] - 2, B[1] - 24, B[0] - 2, B[1] + 28, B[0] - 64, B[1] + 24], '#fffaf0');
        poly(c, [B[0] + 64, B[1] - 30, B[0] + 2, B[1] - 24, B[0] + 2, B[1] + 28, B[0] + 64, B[1] + 24], '#fffaf0');
        nib(c, 'rgba(90,80,110,0.4)', 1.5); for (j = 0; j < 4; j++) { sline(c, B[0] - 56, B[1] - 16 + j * 10, B[0] - 10, B[1] - 12 + j * 10); sline(c, B[0] + 10, B[1] - 12 + j * 10, B[0] + 56, B[1] - 16 + j * 10); }
      });
    } else if (id === 'leaves') {
      c.fillStyle = '#9a8a70'; c.fillRect(18, 200, 184, 102);
      for (i = 0; i < 13; i++) leaf(c, 34 + (i % 5) * 34, 222 + Math.floor(i / 5) * 24, i * 0.7, ['#e07a2a', '#d8a828', '#c84a2a'][i % 3]);
      for (i = 0; i < 7; i++) leaf(c, 60 + i * 20, 90 + (i % 3) * 26, i * 1.1, ['#e07a2a', '#d8a828', '#c84a2a'][i % 3]);
      nib(c, 'rgba(255,255,255,0.8)', 3); for (i = 0; i < 3; i++) { c.beginPath(); c.moveTo(30, 100 + i * 28); c.quadraticCurveTo(70, 86 + i * 28, 110, 102 + i * 28); c.stroke(); }
    } else if (id === 'snails') {
      /* two snails and the trails behind them, one longer */
      nib(c, 'rgba(255,255,255,0.75)', 5); sline(c, 26, 150, 170, 150); sline(c, 26, 240, 130, 240);
      snail(c, 172, 150, '#c87a4a'); snail(c, 132, 240, '#a85a8a');
      c.fillStyle = '#fff'; c.fillRect(24, 120, 4, 140);
    } else if (id === 'hat') {
      /* a sun hat, and a little heap of sparkles beside it */
      c.fillStyle = '#d8a848'; ell(c, 104, 150, 70, 18); c.fillStyle = '#e8c060'; c.beginPath(); c.ellipse(104, 140, 38, 30, 0, Math.PI, TAU); c.fill();
      c.fillStyle = '#c8404a'; c.fillRect(66, 132, 76, 9);
      for (i = 0; i < 17; i++) { x = 50 + (i % 6) * 22; y = 228 + Math.floor(i / 6) * 22; c.fillStyle = '#c89a10'; c.beginPath(); for (j = 0; j < 8; j++) { var a = -Math.PI / 2 + j * Math.PI / 4, r = j % 2 ? 3 : 9; c.lineTo(x + Math.cos(a) * r, y + Math.sin(a) * r); } c.closePath(); c.fill(); }
    } else if (id === 'seedlings') {
      c.fillStyle = '#7a5a3a'; c.fillRect(30, 96, 160, 186);
      for (i = 0; i < 5; i++) for (j = 0; j < 4; j++) seedling(c, 56 + j * 36, 130 + i * 34);
    } else if (id === 'spiders') {
      nib(c, '#8a6a4a', 10); sline(c, 18, 120, 202, 120); sline(c, 18, 200, 202, 200);
      c.fillStyle = '#8a6a4a'; c.fillRect(46, 96, 14, 200); c.fillRect(158, 96, 14, 200);
      spider(c, 66, 160); spider(c, 112, 236); spider(c, 150, 160);
    } else if (id === 'tree') {
      c.fillStyle = '#7ab05a'; c.fillRect(18, 270, 184, 32);
      c.fillStyle = '#8a5a32'; c.fillRect(66, 150, 14, 122);
      c.fillStyle = '#3a8a3a'; circ(c, 73, 120, 40); circ(c, 50, 150, 26); circ(c, 96, 150, 26);
      /* the tree's top is about 190 px above the ground, and the fence 38 */
      c.fillStyle = '#d8c8a8'; for (i = 0; i < 5; i++) c.fillRect(118 + i * 15, 232, 9, 38); c.fillRect(114, 240, 82, 6); c.fillRect(114, 256, 82, 6);
    } else if (id === 'conkers') {
      for (i = 0; i < 4; i++) person(c, 40 + i * 46, 270, ['#e0504a', '#4a8ad8', '#e8b030', '#8a5ac8'][i], 0.9);
      for (i = 0; i < 20; i++) conker(c, 50 + (i % 6) * 24, 112 + Math.floor(i / 6) * 22, 9);
    } else if (id === 'bags') {
      for (i = 0; i < 35; i++) marble(c, 34 + (i % 10) * 16, 92 + Math.floor(i / 10) * 15, ['#4a8ad8', '#e0504a', '#3aa060', '#e8b030', '#8a5ac8'][i % 5]);
      for (i = 0; i < 3; i++) {
        x = 54 + i * 56; c.fillStyle = '#a87a4a'; c.beginPath(); c.moveTo(x - 20, 210); c.lineTo(x + 20, 210); c.lineTo(x + 24, 268); c.lineTo(x - 24, 268); c.closePath(); c.fill();
        nib(c, '#6a4a2a', 2.5); sline(c, x - 14, 214, x + 14, 214);
      }
    } else if (id === 'teams') {
      for (i = 0; i < 18; i++) person(c, 34 + (i % 6) * 30, 120 + Math.floor(i / 6) * 64, ['#e0504a', '#4a8ad8', '#e8b030', '#3aa060', '#8a5ac8', '#e07ab0'][(i * 5) % 6], 0.8);
    }
    c.restore();
  }

  /* ---------- the board on the right: a counting tray ---------- */
  var BG = '#141a24';
  var IX = { add: 238, sub: 284, mul: 330, div: 376 }, IY = 86;
  function sign(c, k, x, y) {
    c.fillStyle = '#0a0e14'; circ(c, x, y, 15);
    nib(c, '#f0f4ff', 3.2);
    if (k === 'add') { sline(c, x - 8, y, x + 8, y); sline(c, x, y - 8, x, y + 8); }
    else if (k === 'sub') sline(c, x - 8, y, x + 8, y);
    else if (k === 'mul') { sline(c, x - 6, y - 6, x + 6, y + 6); sline(c, x - 6, y + 6, x + 6, y - 6); }
    else { sline(c, x - 8, y, x + 8, y); c.fillStyle = '#f0f4ff'; circ(c, x, y - 6, 2.2); circ(c, x, y + 6, 2.2); }
  }
  var TX = 226, TY = 142, TW = 164, TH = 102;
  function board(c, C, e, t) {
    GG.dr.signs(c, SET, 'screen-fourops', BG, 0.6, function (e2) {
      KINDS.forEach(function (K) { sign(e2, K.id, IX[K.id], IY); });
      e2.globalAlpha = 1;
      e2.fillStyle = '#202838'; e2.fillRect(TX, TY, TW, TH);
      nib(e2, 'rgba(160,180,220,0.35)', 2); e2.strokeRect(TX, TY, TW, TH);
    });
    if (e <= 0) return;
    var k = C.k, N = C.n, g = clamp((e - 0.05) / 0.5, 0, 1), d = clamp((e - 0.5) / 0.3, 0, 1), i, j, x, y, n;
    c.globalAlpha = clamp(e * 3, 0, 1); nib(c, GOLD, 3); c.beginPath(); c.arc(IX[k], IY, 17, 0, TAU); c.stroke();
    c.globalAlpha = 1;
    var DIM = 'rgba(220,228,244,0.8)';
    function dot(x, y, col, r) { c.fillStyle = col; circ(c, x, y, r || 5); }
    /* rows of ten, as on a counting tray */
    function at(i, cols, step, x0, y0) { return [x0 + (i % cols) * step, y0 + Math.floor(i / cols) * step]; }
    if (k === 'add') {
      /* the first number in white, then the second joins it, dot by dot, in gold */
      var tot = N[0] + N[1], shown = N[0] + Math.round(N[1] * g);
      for (i = 0; i < shown; i++) { var p = at(i, 10, 15, TX + 14, TY + 16); dot(p[0], p[1], i < N[0] ? DIM : GOLD); }
    } else if (k === 'sub') {
      /* the first number, and the second taken away from its end */
      var gone = Math.round(N[1] * g);
      for (i = 0; i < N[0]; i++) {
        var q = at(i, 10, 15, TX + 14, TY + 16), off = i >= N[0] - gone;
        if (off) { c.globalAlpha = 0.35; dot(q[0], q[1], DIM); c.globalAlpha = 1; nib(c, '#ff8a6a', 2); sline(c, q[0] - 4, q[1] - 4, q[0] + 4, q[1] + 4); }
        else dot(q[0], q[1], g >= 1 ? GOLD : DIM);
      }
    } else if (k === 'mul') {
      /* rows of the same size, lighting up one row at a time */
      var rows = N[0], per = N[1], st = Math.min(18, Math.floor(150 / per)), lit = g * rows;
      var x0 = TX + (TW - (per - 1) * st) / 2, y0 = TY + (TH - (rows - 1) * 17) / 2;
      for (i = 0; i < rows; i++) for (j = 0; j < per; j++) dot(x0 + j * st, y0 + i * 17, i < lit ? GOLD : DIM);
    } else {
      /* the dots move out of their heap into equal groups */
      var G = N[1], per2 = N[2], gw = Math.min(40, Math.floor(TW / G)), ex = g >= 1 ? 1 : ease(g);
      var gx0 = TX + (TW - G * gw) / 2;
      for (i = 0; i < G; i++) { nib(c, 'rgba(255,216,74,' + (0.25 + 0.5 * ex) + ')', 2); c.strokeRect(gx0 + i * gw + 3, TY + 6, gw - 6, TH - 12); }
      for (n = 0; n < N[0]; n++) {
        var h = at(n, 10, 15, TX + 14, TY + 16), gi = n % G, gj = Math.floor(n / G);
        var tx = gx0 + gi * gw + gw / 2 + (per2 > 6 ? (gj % 2 ? 6 : -6) : 0), ty = TY + 18 + (per2 > 6 ? Math.floor(gj / 2) : gj) * 14;
        dot(h[0] + (tx - h[0]) * ex, h[1] + (ty - h[1]) * ex, g >= 1 ? GOLD : DIM, 4.5);
      }
    }
    c.globalAlpha = d;
    c.font = '800 16px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
    c.fillStyle = GOLD; c.fillText(C.eq, 308, 258);
    c.font = '800 15px Nunito, sans-serif';
    c.fillText(SAY[k], 308, 288);
    c.fillStyle = '#f0f4ff'; c.fillText(kindOf(k).name, 308, 122);
    c.globalAlpha = 1;
  }
  var SAY = { add: 'the sum', sub: 'the difference', mul: 'the product', div: 'the quotient' };

  /* the key at the side: the four signs */
  function icon(c, id, x, y) {
    rect(c, BG, x - 16, y - 16, 32, 32);
    sign(c, id, x, y);
  }
  var effect = GG.dr.keyFx('Which one?', KINDS, icon, [430, 156, 456, 528, 110, [140, 48, 44, 15, 'name', 1]]);

  /* ------------------------------------------------------------------ */
  var SET = GG.FourOps = GG.dr.kit('fourops', CARDS, KINDS, QS, RUN, HOLD, PER_DAY), order = SET.order, cardOf = SET.cardOf, kindOf = SET.kindOf;
  GG.pickTable(SET, {
    key: 'fourops', pre: 'ca', per: PER_DAY, order: order, qs: QS, facts: GG.FOUROPS_FACTS, next: 'nextCard',
    intro: 'Every number story needs one of four ways of working: adding puts numbers together, subtracting takes one away, multiplying adds equal groups, and dividing splits a number into equal groups.',
    q: 'Which does the story need?',
    run: 'Count it out\u2026', more: 'And a question about numbers:',
    at: 'the number story board'
  });
  GG.tableBase(SET, { label: ['NUMBER STORIES', 'number story board'], prompt: ['Tap to work out some number stories', 'Tap to look at today\u2019s number story cards'], spot: [228, -300, -1180, 13, true, 2], key: 'fourops', pre: 'ca', hint: 'Near here there is a number story board. Does each story need you to add, subtract, multiply or divide?', wait: WAIT, qs: QS, cw: CW, ch: CH,
    /* a little dark board on a stand, with the four signs on it. Painted once */
    sprite: [50, 54, function (c) {
      GG.dr.stand(c);
      c.fillStyle = '#141a24'; c.fillRect(-18, -46, 36, 30);
      nib(c, '#f0f4ff', 2);
      sline(c, -12, -38, -4, -38); sline(c, -8, -42, -8, -34);
      sline(c, 4, -38, 12, -38);
      sline(c, -11, -28, -5, -22); sline(c, -11, -22, -5, -28);
      sline(c, 4, -25, 12, -25); c.fillStyle = '#f0f4ff'; circ(c, 8, -29, 1.3); circ(c, 8, -21, 1.3);
    }], draw: ['ca-stage', GG.dr.scene(SET, 'screen-fourops', BG, '#f0f4ff', '#f6f8fc', '#f0f4ff', paintThing, board, label, SAY), effect, cardOf, order, kindOf, RUN, HOLD, 508, true] });
})(window.GG = window.GG || {});
