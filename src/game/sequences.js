/* Guin's Garden - v1.338: Triangular, cube, Fibonacci or doubling?

   A number lists board: on the left of the card, a picture about one of
   four famous lists of numbers, the triangular numbers (dots that make a
   triangle), the cube numbers (blocks that make a bigger block), the
   Fibonacci numbers (each the two before added together) or the doubling
   numbers (each twice the one before); on the right, four windows, one for
   each, where the card's one lights up in gold (a triangle of dots grows a
   row at a time, a block is built of blocks, squares curl into a spiral,
   bars double in height). Each day three cards come up, one at a time,
   out of twelve, and she says which list it is. The garden has boards for
   prime and square numbers, patterns and big numbers, but none for these
   lists. The sums are plain arithmetic (1 + 2 + 3 + 4 = 10, 3 x 3 x 3 =
   27, 13 + 21 = 34, ten 2s multiplied make 1,024, five folds make 32
   layers, and 1 is in all four lists: 1, 1 x 1 x 1, the first Fibonacci
   number and 2 to the power 0). The rest was checked (December 2026):
   - MacTutor, University of St Andrews, "Leonardo Pisano Fibonacci": Liber
     abaci (1202) asks how many pairs of rabbits one pair produces in a
     year, if every month each pair begets a new pair which from the second
     month on becomes productive; the answer gives 1, 1, 2, 3, 5, 8, 13, 21,
     34, 55, in which each number is the sum of the two before; Fibonacci
     was Leonardo Pisano, Leonard of Pisa.
   - University of Manchester, "Turing's Sunflowers" (2016): over 500
     sunflowers, grown by families, schools and growers as well as
     scientists, were analysed; their seed spirals often conform to a
     Fibonacci number, and some show other patterns.
   - United States Bowling Congress, Equipment Specifications: 10 pin spots
     on the pin deck, spaced 12 inches apart in an equilateral triangle.
   - World Professional Billiards and Snooker Association, Rules: at the
     start of each frame the 15 reds are placed in the form of a
     tightly-packed equilateral triangle.
   Sparkles: 1 for each day's three, 1 more when all three were right, and
   1 for each of eight questions answered (one a day, after the three).
   Saved: Save.data.sequences = { days, right (days with all three right),
   best, day, got (that day's answers: card id -> kind id), gotDay, q,
   qDay, qId, hinted }. */
(function (GG) {
  'use strict';
  var label = GG.dr.pillFn('rgba(30,42,30,0.84)');
  var rect = GG.dr.rect, nib = GG.dr.nib, sline = GG.dr.sline;
  var clamp = GG.dr.clamp, ease = GG.dr.ease, circ = GG.dr.circ;
  var WAIT = 7995;
  var CW = 600, CH = 400;
  var PER_DAY = 3;
  var KINDS = [
    { id: 'tri', name: 'Triangular', short: 'Triangular', secret: 'Dots in a triangle' },
    { id: 'cube', name: 'Cube', short: 'Cube', secret: 'Times itself twice' },
    { id: 'fib', name: 'Fibonacci', short: 'Fibonacci', secret: 'Add the last two' },
    { id: 'dbl', name: 'Doubling', short: 'Doubling', secret: 'Twice the one before' }
  ];
  var CARDS = [
    { id: 'pins', k: 'tri', name: 'Ten pins', ask: 'Ten bowling pins stand 12 inches apart, in rows of 1, 2, 3 and 4.',
      says: 'Triangular! 10 is 1 + 2 + 3 + 4.' },
    { id: 'reds', k: 'tri', name: 'Fifteen reds', ask: 'A game of snooker starts with 15 red balls packed tightly together, in rows of 1 to 5.',
      says: 'Triangular! 15 is 1 + 2 + 3 + 4 + 5.' },
    { id: 'next', k: 'tri', name: 'Add the next one', ask: '1, 3, 6, 10, 15: each time, add on the next counting number.',
      says: 'Triangular! 1 + 2 = 3, then 3 + 3 = 6, then 6 + 4 = 10.' },
    { id: 'eight', k: 'cube', name: 'Eight little blocks', ask: '8 little blocks, 2 along each edge, build one bigger block.',
      says: 'Cube! 2 \u00d7 2 \u00d7 2 = 8.' },
    { id: 'seven', k: 'cube', name: 'Twenty-seven', ask: '27 little blocks build a bigger block, 3 along every edge.',
      says: 'Cube! 3 \u00d7 3 \u00d7 3 = 27.' },
    { id: 'thousand', k: 'cube', name: 'A thousand blocks', ask: '1,000 little blocks build a big block with 10 along every edge.',
      says: 'Cube! 10 \u00d7 10 \u00d7 10 = 1,000.' },
    { id: 'rabbits', k: 'fib', name: 'Rabbits in 1202', ask: 'A puzzle from 1202 counted pairs of rabbits, month by month: 1, 1, 2, 3, 5, 8.',
      says: 'Fibonacci! Leonardo of Pisa set the puzzle in his book Liber abaci.' },
    { id: 'sunflower', k: 'fib', name: 'Sunflower spirals', ask: 'In 2016, a study of over 500 sunflowers found that their seed spirals often come in these numbers.',
      says: 'Fibonacci! Families, schools and scientists grew the sunflowers.' },
    { id: 'twomake', k: 'fib', name: 'Two make the next', ask: '1, 1, 2, 3, 5, 8, 13, 21: each number is the two before it added together.',
      says: 'Fibonacci! 8 + 13 = 21, and 13 + 21 = 34 comes next.' },
    { id: 'fold', k: 'dbl', name: 'Folding paper', ask: 'Fold a sheet of paper in half 5 times, and it is 32 layers thick.',
      says: 'Doubling! 2, 4, 8, 16, 32: each fold doubles the layers.' },
    { id: 'again', k: 'dbl', name: 'Again and again', ask: '1, 2, 4, 8, 16, 32, 64: each number is the one before it added to itself.',
      says: 'Doubling! These are also called the powers of two.' },
    { id: 'tentwos', k: 'dbl', name: 'Ten 2s make 1,024', ask: 'Start at 1 and keep doing the same thing ten times, and you reach 1,024.',
      says: 'Doubling! Ten 2s multiplied together make 1,024.' }
  ];
  var RUN = 3.6, HOLD = 2.4;
  var QS = [
    { id: 'tri', q: 'Which of these is a triangular number?',
      opts: ['10', '12', '14'], right: 0,
      why: '10 dots make a triangle with rows of 1, 2, 3 and 4.' },
    { id: 'reds', q: 'How many red balls start a game of snooker?',
      opts: ['15', '10', '21'], right: 0,
      why: 'The 15 reds are packed in a triangle, with rows of 1, 2, 3, 4 and 5.' },
    { id: 'cube', q: 'What is 3 \u00d7 3 \u00d7 3?',
      opts: ['27', '9', '33'], right: 0,
      why: '3 \u00d7 3 = 9, and 9 \u00d7 3 = 27. So 27 is a cube number.' },
    { id: 'fibnext', q: 'Which comes next after 1, 1, 2, 3, 5, 8 and 13?',
      opts: ['21', '16', '15'], right: 0,
      why: 'Add the last two: 8 + 13 = 21.' },
    { id: 'who', q: 'Who set the rabbit puzzle in 1202?',
      opts: ['Leonardo of Pisa', 'Isaac Newton', 'Ada Lovelace'], right: 0,
      why: 'Leonardo of Pisa, called Fibonacci, put it in his book Liber abaci.' },
    { id: 'double', q: 'If you double 32, what do you get?',
      opts: ['64', '34', '48'], right: 0,
      why: '32 + 32 = 64, the next doubling number.' },
    { id: 'pins', q: 'How far apart are the pins in ten-pin bowling?',
      opts: ['12 inches', '120 inches', '2 inches'], right: 0,
      why: 'The 10 pins stand 12 inches apart, in a triangle.' },
    { id: 'sun', q: 'What did the 2016 sunflower study find?',
      opts: ['Seed spirals often in Fibonacci numbers', 'Always exactly 100 seeds', 'Seeds in square rows'], right: 0,
      why: 'Their seed spirals often come in Fibonacci numbers.' }
  ];
  GG.SEQUENCES_FACTS = [
    'The triangular numbers are 1, 3, 6, 10, 15, 21 and so on. Each of them is a number of dots that can be set out as a triangle.',
    'To get the next triangular number, add on the next counting number: 1 + 2 = 3, 3 + 3 = 6, 6 + 4 = 10.',
    'In ten-pin bowling, the 10 pins stand in a triangle, 12 inches apart.',
    'A game of snooker starts with its 15 red balls packed tightly in a triangle.',
    'A cube number is a number multiplied by itself, and by itself again: 2 \u00d7 2 \u00d7 2 = 8.',
    'The cube numbers start 1, 8, 27, 64, 125. 27 little blocks build a bigger block 3 along each edge.',
    'In the Fibonacci numbers, 1, 1, 2, 3, 5, 8, 13, 21, each number is the two before it added together.',
    'They are named after Leonardo of Pisa, called Fibonacci, who put a puzzle about pairs of rabbits in his book Liber abaci in 1202.',
    'In 2016, a study of over 500 sunflowers, grown by families, schools and scientists, found that their seed spirals often come in Fibonacci numbers.',
    'The doubling numbers go 1, 2, 4, 8, 16, 32, 64. Each is twice the one before. They are also called the powers of two.',
    'Ten 2s multiplied together make 1,024.',
    'Each time you fold a sheet of paper in half, the layers double: 2, 4, 8, 16, 32.',
    'The number 1 is in all four lists: it is triangular, a cube, a Fibonacci number and a doubling number.'
  ];

  /* ---------- drawing helpers ---------- */
  var TAU = Math.PI * 2, GOLD = '#ffd84a', INK = '#1e2a1e', PAPER = '#f6f4ea', GREEN = '#3a9a5a', RED = '#d8403a', BLUE = '#4a7ad0', ORANGE = '#e8903a';
  function poly(c, P) { c.beginPath(); c.moveTo(P[0], P[1]); for (var i = 2; i < P.length; i += 2) c.lineTo(P[i], P[i + 1]); c.closePath(); c.fill(); }
  function tag(c, txt, x, y) {
    c.font = '800 15px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
    var w = c.measureText(txt).width + 14;
    c.fillStyle = 'rgba(255,255,255,0.92)'; c.fillRect(x - w / 2, y - 12, w, 24);
    c.fillStyle = INK; c.fillText(txt, x, y);
  }
  /* rows of dots or balls in a triangle, point at the top: n rows, gap d */
  function triangle(c, x, y, n, d, r, col, upTo) {
    var k = 0;
    for (var row = 0; row < n; row++) for (var i = 0; i <= row; i++) {
      if (upTo != null && k >= upTo) return; k++;
      c.fillStyle = col; circ(c, x + (i - row / 2) * d, y + row * d * 0.87, r);
    }
  }
  /* one little block, seen from a corner: x, y its front bottom corner, s its size */
  function block(c, x, y, s, top, left, right) {
    var h = s * 0.5;
    c.fillStyle = left; poly(c, [x, y, x - s * 0.87, y - h, x - s * 0.87, y - h - s, x, y - s]);
    c.fillStyle = right; poly(c, [x, y, x + s * 0.87, y - h, x + s * 0.87, y - h - s, x, y - s]);
    c.fillStyle = top; poly(c, [x, y - s, x - s * 0.87, y - h - s, x, y - 2 * h - s, x + s * 0.87, y - h - s]);
    /* its edges, so each little block shows */
    c.strokeStyle = 'rgba(20,50,90,0.55)'; c.lineWidth = Math.max(0.6, s / 22); c.lineJoin = 'round';
    c.beginPath(); c.moveTo(x, y); c.lineTo(x - s * 0.87, y - h); c.lineTo(x - s * 0.87, y - h - s); c.lineTo(x, y - 2 * h - s); c.lineTo(x + s * 0.87, y - h - s); c.lineTo(x + s * 0.87, y - h); c.closePath();
    c.moveTo(x, y); c.lineTo(x, y - s); c.lineTo(x - s * 0.87, y - h - s); c.moveTo(x, y - s); c.lineTo(x + s * 0.87, y - h - s); c.stroke();
  }
  /* a big block n little blocks along each edge, drawn back to front */
  function bigBlock(c, x, y, n, s, count) {
    var k = 0, i, j, l, list = [];
    for (l = 0; l < n; l++) for (i = n - 1; i >= 0; i--) for (j = n - 1; j >= 0; j--) list.push([i, j, l]);
    list.sort(function (a, b) { return (a[2] - b[2]) || ((b[0] + b[1]) - (a[0] + a[1])); });
    for (k = 0; k < list.length; k++) {
      if (count != null && k >= count) break;
      var p = list[k];
      var bx = x + (p[0] - p[1]) * s * 0.87, by = y - (p[0] + p[1]) * s * 0.5 - p[2] * s;
      block(c, bx, by, s, '#8ad0f0', '#4a8ac0', '#2a6aa0');
    }
  }
  function bunny(c, x, y, s, col) {
    c.fillStyle = col || '#f4ece0';
    c.beginPath(); c.ellipse(x, y, 9 * s, 7 * s, 0, 0, TAU); c.fill();
    c.beginPath(); c.ellipse(x + 8 * s, y - 6 * s, 5 * s, 4.5 * s, 0, 0, TAU); c.fill();
    c.beginPath(); c.ellipse(x + 6 * s, y - 14 * s, 1.8 * s, 6 * s, -0.2, 0, TAU); c.fill();
    c.beginPath(); c.ellipse(x + 10 * s, y - 14 * s, 1.8 * s, 6 * s, 0.2, 0, TAU); c.fill();
    c.fillStyle = '#ffffff'; circ(c, x - 9 * s, y - 1 * s, 3 * s);
    c.fillStyle = INK; circ(c, x + 10 * s, y - 7 * s, 1 * s);
  }

  /* ---------- the pictures on the left, painted once ---------- */
  function paintThing(c, id) {
    c.lineCap = 'round'; c.lineJoin = 'round';
    c.save(); c.beginPath(); c.rect(18, 54, 184, 248); c.clip();
    c.fillStyle = PAPER; c.fillRect(18, 54, 184, 248);
    var i;
    if (id === 'pins') {
      /* ten pins from above, in their triangle */
      c.fillStyle = '#e8c890'; c.fillRect(40, 54, 140, 248);
      nib(c, '#c8a870', 1.4); for (i = 0; i < 6; i++) sline(c, 40 + i * 28, 54, 40 + i * 28, 302);
      for (var row = 0; row < 4; row++) for (i = 0; i <= row; i++) {
        var px = 110 + (i - row / 2) * 34, py = 230 - row * 30;
        c.fillStyle = '#ffffff'; circ(c, px, py, 11); c.fillStyle = RED; circ(c, px, py, 4);
      }
      c.fillStyle = '#3a3a4a'; circ(c, 110, 284, 14);
      tag(c, '1 + 2 + 3 + 4', 110, 86);
    } else if (id === 'reds') {
      c.fillStyle = '#2a7a4a'; c.fillRect(18, 54, 184, 248);
      triangle(c, 110, 120, 5, 26, 12, RED);
      c.fillStyle = '#f080a0'; circ(c, 110, 100, 11);
      c.fillStyle = '#ffffff'; circ(c, 110, 270, 11);
      c.fillStyle = 'rgba(255,255,255,0.5)';
      for (row = 0; row < 5; row++) for (i = 0; i <= row; i++) circ(c, 110 + (i - row / 2) * 26 - 4, 120 + row * 22.6 - 4, 3);
      tag(c, '15 reds', 110, 300 - 52);
    } else if (id === 'next') {
      for (var n = 1; n <= 4; n++) {
        var tx = [36, 68, 110, 164][n - 1], cnt = n * (n + 1) / 2;
        triangle(c, tx, 200 - n * 12, n, 12, 5, GREEN);
        c.font = '800 16px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = INK; c.fillText(String(cnt), tx, 230);
      }
      tag(c, '+2  +3  +4', 110, 110);
    } else if (id === 'eight') {
      bigBlock(c, 110, 250, 2, 34);
      tag(c, '2 \u00d7 2 \u00d7 2', 110, 90);
    } else if (id === 'seven') {
      bigBlock(c, 110, 262, 3, 25);
      tag(c, '3 along each edge', 110, 90);
    } else if (id === 'thousand') {
      /* a big block, its faces ruled in tens */
      var S = 70, X = 110, Y = 262, h = S * 0.5;
      c.fillStyle = '#4a8ac0'; poly(c, [X, Y, X - S * 0.87 * 1.2, Y - h * 1.2, X - S * 0.87 * 1.2, Y - h * 1.2 - S * 1.2, X, Y - S * 1.2]);
      c.fillStyle = '#2a6aa0'; poly(c, [X, Y, X + S * 0.87 * 1.2, Y - h * 1.2, X + S * 0.87 * 1.2, Y - h * 1.2 - S * 1.2, X, Y - S * 1.2]);
      c.fillStyle = '#8ad0f0'; poly(c, [X, Y - S * 1.2, X - S * 0.87 * 1.2, Y - h * 1.2 - S * 1.2, X, Y - 2 * h * 1.2 - S * 1.2, X + S * 0.87 * 1.2, Y - h * 1.2 - S * 1.2]);
      nib(c, 'rgba(255,255,255,0.45)', 1);
      var L = S * 1.2, dx = L * 0.87 / 10, dy = L * 0.5 / 10, dz = L / 10;
      for (i = 1; i < 10; i++) {
        sline(c, X - dx * i, Y - dy * i, X - dx * i, Y - dy * i - L); sline(c, X, Y - dz * i, X - L * 0.87, Y - dz * i - L * 0.5);
        sline(c, X + dx * i, Y - dy * i, X + dx * i, Y - dy * i - L); sline(c, X, Y - dz * i, X + L * 0.87, Y - dz * i - L * 0.5);
      }
      tag(c, '10 along each edge', 110, 80);
    } else if (id === 'rabbits') {
      /* pairs of rabbits in rows: 1, 1, 2, 3, on the grass */
      c.fillStyle = '#cfe8b0'; c.fillRect(18, 54, 184, 248);
      var rows = [1, 1, 2, 3];
      for (var r2 = 0; r2 < 4; r2++) {
        for (i = 0; i < rows[r2]; i++) { bunny(c, 52 + i * 48, 96 + r2 * 52, 0.9); bunny(c, 70 + i * 48, 100 + r2 * 52, 0.9, '#c8a070'); }
        c.font = '800 16px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = INK; c.fillText(String(rows[r2]), 30, 96 + r2 * 52);
      }
      tag(c, 'pairs, month by month', 110, 290);
    } else if (id === 'sunflower') {
      c.fillStyle = '#cfe6f6'; c.fillRect(18, 54, 184, 248);
      c.fillStyle = '#5a9a3a'; c.fillRect(106, 220, 8, 90);
      c.fillStyle = '#f8c820';
      for (i = 0; i < 18; i++) { var a = i / 18 * TAU; c.beginPath(); c.ellipse(110 + Math.cos(a) * 62, 160 + Math.sin(a) * 62, 22, 9, a, 0, TAU); c.fill(); }
      c.fillStyle = '#6a3a1a'; circ(c, 110, 160, 56);
      /* seeds on a golden-angle spiral */
      c.fillStyle = '#3a2010';
      for (i = 1; i < 200; i++) { var ga = i * 2.39996, rr = 3.9 * Math.sqrt(i); if (rr > 53) break; circ(c, 110 + Math.cos(ga) * rr, 160 + Math.sin(ga) * rr, 1.9); }
      tag(c, 'seed spirals', 110, 270);
    } else if (id === 'twomake') {
      /* squares of 1, 1, 2, 3, 5 and 8 fitted together, with the curl */
      var u = 12, ox = 64, oy = 150;
      var SQ = [[0, 0, 1], [1, 0, 1], [0, 1, 2], [-3, -0, 3], [-3, -5, 5], [2, -5, 8]];
      var COLS = ['#f4c8a0', '#a0d0f4', '#c8e8a0', '#f4e0a0', '#d0b8f0', '#f0b0c0'];
      SQ.forEach(function (q, k) { c.fillStyle = COLS[k]; c.fillRect(ox + q[0] * u, oy + q[1] * u, q[2] * u, q[2] * u); nib(c, '#ffffff', 2); c.strokeRect(ox + q[0] * u, oy + q[1] * u, q[2] * u, q[2] * u);
        c.font = '800 15px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = INK; if (q[2] > 1) c.fillText(String(q[2]), ox + (q[0] + q[2] / 2) * u, oy + (q[1] + q[2] / 2) * u); });
      tag(c, '5 + 8 = 13', 110, 270);
    } else if (id === 'fold') {
      /* the sheet folded five times: a thick little pad, its 32 layers
         showing along the front edge */
      c.fillStyle = '#ffffff'; poly(c, [54, 150, 150, 150, 176, 124, 80, 124]);
      nib(c, '#c8c4b8', 1.2); c.beginPath(); c.moveTo(54, 150); c.lineTo(150, 150); c.lineTo(176, 124); c.lineTo(80, 124); c.closePath(); c.stroke();
      for (i = 0; i < 32; i++) { c.fillStyle = i % 2 ? '#d8d4c8' : '#ffffff'; c.fillRect(54, 150 + i * 2, 96, 2); }
      c.fillStyle = '#ece8dc'; poly(c, [150, 150, 176, 124, 176, 188, 150, 214]);
      nib(c, '#9a9488', 1.2); c.strokeRect(54, 150, 96, 64);
      tag(c, '5 folds', 110, 96); tag(c, '32 layers', 110, 250);
    } else if (id === 'again') {
      var V = [1, 2, 4, 8, 16, 32];
      for (i = 0; i < 6; i++) {
        var bh = V[i] * 5.4, bx2 = 32 + i * 28;
        c.fillStyle = i === 5 ? ORANGE : '#f0b870'; c.fillRect(bx2, 266 - bh, 20, bh);
        c.font = '800 15px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = INK; c.fillText(String(V[i]), bx2 + 10, 284);
      }
      tag(c, 'twice as tall', 110, 80);
    } else if (id === 'tentwos') {
      /* a long sum of 2s, wrapped over three lines */
      c.font = '800 18px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = INK;
      c.fillText('2 \u00d7 2 \u00d7 2 \u00d7 2', 110, 110);
      c.fillText('\u00d7 2 \u00d7 2 \u00d7 2', 110, 140);
      c.fillText('\u00d7 2 \u00d7 2 \u00d7 2', 110, 170);
      c.fillStyle = '#b05a14'; c.font = '800 30px Nunito, sans-serif'; c.fillText('= 1,024', 110, 220);
      tag(c, 'ten of them', 110, 276);
    }
    c.restore();
  }

  /* ---------- the board on the right: four windows, one for each ---------- */
  var BG = '#1e2a1e';
  var IX = { tri: 238, cube: 284, fib: 330, dbl: 376 }, IY = 86;
  var WX = { tri: 222, cube: 310, fib: 222, dbl: 310 }, WY = { tri: 140, cube: 140, fib: 206, dbl: 206 }, WW = 84, WH = 62;
  function windowArt(c, k, x, y, t, lit) {
    c.save(); c.beginPath(); c.rect(x, y, WW, WH); c.clip();
    c.fillStyle = PAPER; c.fillRect(x, y, WW, WH);
    var f = lit ? t : 0, i;
    if (k === 'tri') {
      var shown = lit ? Math.min(15, 1 + Math.floor((f * 3) % 18)) : 15;
      triangle(c, x + WW / 2, y + 10, 5, 10.5, 4, GREEN, shown);
    } else if (k === 'cube') {
      var built = lit ? Math.min(27, 1 + Math.floor((f * 6) % 34)) : 27;
      bigBlock(c, x + WW / 2, y + 58, 3, 9, built);
    } else if (k === 'fib') {
      var u = 4.4, ox = x + 34, oy = y + 30;
      var SQ = [[0, 0, 1], [1, 0, 1], [0, 1, 2], [-3, 0, 3], [-3, -5, 5], [2, -5, 8]];
      var COLS = ['#f4c8a0', '#a0d0f4', '#c8e8a0', '#f4e0a0', '#d0b8f0', '#f0b0c0'];
      var nsq = lit ? 1 + Math.floor((f * 1.5) % 7) : 6;
      for (i = 0; i < Math.min(6, nsq); i++) { var q = SQ[i]; c.fillStyle = COLS[i]; c.fillRect(ox + q[0] * u, oy + q[1] * u, q[2] * u, q[2] * u); nib(c, '#ffffff', 1); c.strokeRect(ox + q[0] * u, oy + q[1] * u, q[2] * u, q[2] * u); }
    } else {
      var V = [1, 2, 4, 8, 16, 32], nb = lit ? 1 + Math.floor((f * 2) % 7) : 6;
      for (i = 0; i < Math.min(6, nb); i++) { var bh = V[i] * 1.6; c.fillStyle = i === Math.min(6, nb) - 1 && lit ? ORANGE : '#f0b870'; c.fillRect(x + 8 + i * 12, y + 58 - bh, 9, bh); }
    }
    c.restore();
  }
  function board(c, C, e, t) {
    GG.dr.signs(c, SET, 'screen-sequences', BG, 0.6, function (e2) {
      KINDS.forEach(function (K) { sign(e2, K.id, IX[K.id], IY); });
      e2.globalAlpha = 0.6;
      KINDS.forEach(function (K) { windowArt(e2, K.id, WX[K.id], WY[K.id], 0, false); });
      e2.globalAlpha = 1;
    });
    if (e <= 0) return;
    var k = C.k, g = ease(clamp((e - 0.05) / 0.4, 0, 1)), d = clamp((e - 0.5) / 0.3, 0, 1);
    c.globalAlpha = clamp(e * 3, 0, 1); nib(c, GOLD, 3); c.beginPath(); c.arc(IX[k], IY, 17, 0, TAU); c.stroke();
    c.globalAlpha = g;
    windowArt(c, k, WX[k], WY[k], t, true);
    nib(c, GOLD, 3); c.strokeRect(WX[k] - 1.5, WY[k] - 1.5, WW + 3, WH + 3);
    c.globalAlpha = d;
    c.font = '800 15px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
    c.fillStyle = GOLD; c.fillText(SAY[k], 308, 288);
    c.fillStyle = '#f6f4ea'; c.fillText(kindOf(k).name, 308, 122);
    c.globalAlpha = 1;
  }
  var SAY = { tri: '1, 3, 6, 10, 15', cube: '1, 8, 27, 64', fib: '1, 1, 2, 3, 5, 8', dbl: '1, 2, 4, 8, 16, 32' };

  /* the key at the side: a little sign of each */
  function sign(c, k, x, y) {
    c.fillStyle = PAPER; circ(c, x, y, 15);
    c.save(); c.beginPath(); c.arc(x, y, 14, 0, TAU); c.clip();
    if (k === 'tri') triangle(c, x, y - 7, 3, 8, 3, GREEN);
    else if (k === 'cube') bigBlock(c, x, y + 10, 2, 6);
    else if (k === 'fib') { var u = 3; [[0, 0, 1], [1, 0, 1], [0, 1, 2], [-3, 0, 3], [-3, -5, 5]].forEach(function (q, i) { c.fillStyle = ['#f4c8a0', '#a0d0f4', '#c8e8a0', '#f4e0a0', '#d0b8f0'][i]; c.fillRect(x + 1 + q[0] * u, y + 2 + q[1] * u, q[2] * u, q[2] * u); }); }
    else { [1, 2, 4, 8].forEach(function (v, i) { c.fillStyle = i === 3 ? ORANGE : '#f0b870'; c.fillRect(x - 10 + i * 6, y + 9 - v * 2.2, 5, v * 2.2); }); }
    c.restore();
  }
  function icon(c, id, x, y) {
    rect(c, BG, x - 16, y - 16, 32, 32);
    sign(c, id, x, y);
  }
  var effect = GG.dr.keyFx('Which list is it?', KINDS, icon, [430, 156, 456, 528, 110, [140, 48, 44, 15, 'name', 1]]);

  /* ------------------------------------------------------------------ */
  var SET = GG.Sequences = GG.dr.kit('sequences', CARDS, KINDS, QS, RUN, HOLD, PER_DAY), order = SET.order, cardOf = SET.cardOf, kindOf = SET.kindOf;
  GG.pickTable(SET, {
    key: 'sequences', pre: 'zv', per: PER_DAY, order: order, qs: QS, facts: GG.SEQUENCES_FACTS, next: 'nextCard',
    intro: 'Here are four famous lists of numbers, each made by its own rule.',
    q: 'Which list is it?',
    run: 'Off to find out\u2026', more: 'And a question about lists of numbers:',
    at: 'the number lists board'
  });
  GG.tableBase(SET, { label: ['LISTS', 'number lists board'], prompt: ['Tap to look at four lists of numbers', 'Tap to look at today\u2019s number cards'], spot: [265, 1180, -300, 14, true, 2], key: 'sequences', pre: 'zv', hint: 'Near here there is a number lists board. Is each card about triangular, cube, Fibonacci or doubling numbers?', wait: WAIT, qs: QS, cw: CW, ch: CH,
    /* a little board on a stand, with a triangle of dots on it. Painted once */
    sprite: [50, 54, function (c) {
      GG.dr.stand(c);
      c.fillStyle = PAPER; c.fillRect(-18, -46, 36, 30);
      triangle(c, 0, -42, 3, 9, 3, GREEN);
    }], draw: ['zv-stage', GG.dr.scene(SET, 'screen-sequences', BG, '#f6f4ea', '#faf8f0', '#f6f4ea', paintThing, board, label, SAY), effect, cardOf, order, kindOf, RUN, HOLD, 508, true] });
})(window.GG = window.GG || {});
