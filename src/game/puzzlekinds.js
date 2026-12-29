/* Guin's Garden - v1.397: Magic square, sudoku, tangram or jigsaw?

   A puzzles board, four famous kinds of puzzle: on the left of the card,
   a picture of something about one of them: a magic square (in the oldest
   famous one, 3 by 3, every row, column and diagonal adds up to 15; a
   story says its pattern was first seen on a turtle's shell, from the Lo
   River; an artist hid the year 1514 in the bottom row of the one in his
   picture), a sudoku (first printed in 1979 in an American puzzle
   magazine, as Number Place; its Japanese name is short for the digits
   must be single; to have only one answer it needs at least 17 numbers
   to start with), a tangram (five of its seven pieces are triangles; its
   pieces can make only 13 shapes with no dents; probably invented in
   China in the late 1700s and carried to America and Europe by ship) or
   a jigsaw (the first ones, made in London around 1760, were maps glued to
   wood and cut up country by country; the knobs on its pieces are tabs and
   the gaps are blanks; many have 500 or 1,000 pieces); on the right, four
   little windows, where the card's one lights up in gold and comes to
   life: the lines of a magic square add up to 15 one after another, a
   sudoku's row fills with 1 to 9, the seven tans slide together into a
   square, and the last piece of a jigsaw drops in. Each day three cards
   come up, one at a time, out of twelve, and she says which it is. The
   number boards have patterns, sequences and the people behind
   mathematics, but none on puzzles.
   Checked (December 2026):
   - Wikipedia, Magic square: a square grid of numbers in which the sums
     of each row, each column and both main diagonals are the same, the
     magic constant; the number along one side is its order; the 3 by 3
     Lo Shu square has a magic constant of 15, and in the legend a turtle
     came out of the Lo River with the pattern on its shell; apart from
     rotations and reflections there is just one normal 3 by 3 magic
     square; in his 1514 engraving Melencolia I an artist put a 4 by 4
     magic square, magic constant 34, with the year 1514 in the two middle
     cells of its bottom row.
   - Wikipedia, Sudoku: fill a 9 by 9 grid with the digits 1 to 9 so that
     each row, each column and each of the nine 3 by 3 boxes holds every
     digit once; most likely designed by Howard Garns, and first published
     in 1979 by Dell Magazines in the United States as Number Place; the
     puzzle company Nikoli brought it to Japan in 1984; the name, given in
     1986, is short for a Japanese phrase meaning the digits must be
     single; a proper sudoku needs at least 17 clues to have one answer;
     The Times in London first printed it on 12 November 2004.
   - Wikipedia, Tangram: a dissection puzzle of seven flat polygons, called
     tans: two large right triangles, one medium, two small, a square and
     a parallelogram; all seven are used, with none overlapping; all seven
     make a square; probably invented in China in the late 1700s, then
     carried to America and Europe by trading ships; the first known set
     in America reached a collector in 1802; in 1942 it was proved that
     only 13 convex shapes can be made.
   - Wikipedia, Jigsaw puzzle: interlocking, oddly shaped pieces, each
     showing part of a picture; John Spilsbury, a London mapmaker, is
     thought to have made the first around 1760, maps mounted on wood with
     each country cut out, to teach geography, called dissected maps;
     named after the saws used to cut the pieces, a name linked to the
     puzzles around 1880; the knobs are tabs and the gaps blanks; many
     puzzles for grown-ups have 500 or 1,000 pieces, and some for very
     young children as few as 4 to 9; the one with the most pieces, put
     together in Vietnam in 2011, had 551,232.
   Sparkles: 1 for each day's three, 1 more when all three were right, and
   1 for each of eight questions answered (one a day, after the three).
   Saved: Save.data.puzzlekinds = { days, right (days with all three
   right), best, day, got (that day's answers: card id -> kind id), gotDay,
   q, qDay, qId, hinted }. */
(function (GG) {
  'use strict';
  var label = GG.dr.pillFn('rgba(58,58,94,0.84)');
  var rect = GG.dr.rect, nib = GG.dr.nib, sline = GG.dr.sline;
  var clamp = GG.dr.clamp, ease = GG.dr.ease, circ = GG.dr.circ;
  var WAIT = 9765;
  var CW = 600, CH = 400;
  var PER_DAY = 3;
  var KINDS = [
    { id: 'ms', name: 'Magic square', short: 'Magic square', secret: 'Same total every way' },
    { id: 'sd', name: 'Sudoku', short: 'Sudoku', secret: '1 to 9 in every row' },
    { id: 'tg', name: 'Tangram', short: 'Tangram', secret: 'Seven flat pieces' },
    { id: 'jg', name: 'Jigsaw', short: 'Jigsaw', secret: 'Interlocking pieces' }
  ];
  var CARDS = [
    { id: 'fifteen', k: 'ms', name: 'Fifteen every way', ask: 'In the oldest famous one, 3 by 3, every row, every column and both diagonals add up to 15.',
      says: 'Magic square! It is called the Lo Shu square.' },
    { id: 'turtle', k: 'ms', name: 'On a turtle\u2019s shell', ask: 'An old story says its pattern was first seen on the shell of a turtle that came out of the Lo River.',
      says: 'Magic square! The story comes from China.' },
    { id: 'year1514', k: 'ms', name: 'The year 1514', ask: 'An artist hid the year 1514 in the bottom row of the one he put in his picture.',
      says: 'Magic square! It is 4 by 4, and every line adds up to 34.' },
    { id: 'numberplace', k: 'sd', name: 'Number Place', ask: 'It was first printed in 1979, in an American puzzle magazine, under the name Number Place.',
      says: 'Sudoku! It was most likely made up by Howard Garns.' },
    { id: 'single', k: 'sd', name: 'Digits are single', ask: 'Its Japanese name is a short way of saying the digits must be single.',
      says: 'Sudoku! It was given that name in 1986.' },
    { id: 'seventeen', k: 'sd', name: 'Seventeen to start', ask: 'To have only one answer, it needs at least 17 numbers filled in at the start.',
      says: 'Sudoku! Every row, column and box of 9 ends up with each digit once.' },
    { id: 'triangles', k: 'tg', name: 'Five triangles', ask: 'Five of its pieces are triangles: two big ones, one middle-sized and two small.',
      says: 'Tangram! The other two pieces are a square and a parallelogram.' },
    { id: 'thirteen', k: 'tg', name: 'Only 13 shapes', ask: 'Mathematicians proved in 1942 that its pieces can make only 13 shapes with no dents in them.',
      says: 'Tangram! A shape with no dents in its outline is called convex.' },
    { id: 'byship', k: 'tg', name: 'By ship from China', ask: 'It was probably invented in China in the late 1700s, then carried to America and Europe by ship.',
      says: 'Tangram! The first set known in America arrived in 1802.' },
    { id: 'maps', k: 'jg', name: 'Maps cut up', ask: 'The first ones, made in London around 1760, were maps glued to wood and cut up country by country.',
      says: 'Jigsaw! A mapmaker, John Spilsbury, made them to teach geography.' },
    { id: 'tabs', k: 'jg', name: 'Tabs and blanks', ask: 'The round knobs on its pieces are called tabs, and the gaps they fit into are called blanks.',
      says: 'Jigsaw! Each piece shows a small part of the picture.' },
    { id: 'thousand', k: 'jg', name: 'A thousand pieces', ask: 'Many made for grown-ups have 500 or 1,000 pieces, and the biggest ever had 551,232.',
      says: 'Jigsaw! That biggest one was put together in Vietnam in 2011.' }
  ];
  var RUN = 3.6, HOLD = 2.4;
  var QS = [
    { id: 'loshuq', q: 'In the Lo Shu magic square, what does every line add up to?',
      opts: ['15', '10', '9'], right: 0,
      why: 'In the Lo Shu square, every row, column and diagonal adds up to 15.' },
    { id: 'linesq', q: 'In a magic square, which lines add up to the same total?',
      opts: ['Rows, columns and both diagonals', 'Only the top row', 'Only the four corners'], right: 0,
      why: 'Every row, every column and both diagonals of a magic square add up to the same total.' },
    { id: 'digitsq', q: 'Which digits go in every row of a sudoku?',
      opts: ['1 to 9', '0 to 5', '1 to 20'], right: 0,
      why: 'Every row, column and box of a sudoku has each digit from 1 to 9 once.' },
    { id: 'firstq', q: 'Where was sudoku first printed, in 1979?',
      opts: ['In an American magazine', 'In a Japanese newspaper', 'In a French comic'], right: 0,
      why: 'Sudoku was first printed in 1979, in an American puzzle magazine, as Number Place.' },
    { id: 'tansq', q: 'How many pieces does a tangram have?',
      opts: ['Seven', 'Twelve', 'Four'], right: 0,
      why: 'A tangram has seven pieces, called tans.' },
    { id: 'shapeq', q: 'Which piece of a tangram is not a triangle or a square?',
      opts: ['The parallelogram', 'The circle', 'The hexagon'], right: 0,
      why: 'A tangram has five triangles, a square and a parallelogram.' },
    { id: 'whoq', q: 'Who made the first jigsaw puzzles, around 1760?',
      opts: ['A mapmaker in London', 'A baker in Paris', 'A clockmaker in Geneva'], right: 0,
      why: 'John Spilsbury, a mapmaker in London, made the first jigsaw puzzles from maps.' },
    { id: 'knobq', q: 'What are the round knobs on jigsaw pieces called?',
      opts: ['Tabs', 'Blanks', 'Corners'], right: 0,
      why: 'The knobs are called tabs, and the gaps they fit into are called blanks.' }
  ];
  GG.PUZZLEKINDS_FACTS = [
    'The total that every row, column and diagonal of a magic square adds up to is called its magic constant.',
    'Apart from turning it round or flipping it over, there is only one 3 by 3 magic square that uses the numbers 1 to 9.',
    'The number of squares along one side of a magic square is called its order.',
    'In a sudoku, each of the nine 3 by 3 boxes must hold every digit from 1 to 9 once.',
    'A puzzle company called Nikoli brought sudoku to Japan in 1984.',
    'The Times newspaper in London first printed sudoku on 12 November 2004.',
    'The pieces of a tangram are called tans.',
    'All seven pieces of a tangram fit together to make a square.',
    'In a tangram puzzle, you must use all seven pieces, and none may lie on top of another.',
    'Jigsaw puzzles are named after the thin saws used to cut out their pieces, a name that stuck around 1880.',
    'Some jigsaw puzzles for very young children have as few as 4 big pieces.',
    'Each piece of a jigsaw puzzle shows a small part of the whole picture.'
  ];

  /* ---------- drawing helpers ---------- */
  var TAU = Math.PI * 2, GOLD = '#ffd84a', INK = '#2e3440';
  function tag(c, txt, x, y) {
    c.font = '800 15px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
    var w = c.measureText(txt).width + 14;
    c.fillStyle = 'rgba(255,255,255,0.92)'; c.fillRect(x - w / 2, y - 12, w, 24);
    c.fillStyle = INK; c.fillText(txt, x, y);
  }
  function backdrop(c, x, y, w, h, col0, col1) {
    var g = c.createLinearGradient(0, y, 0, y + h);
    g.addColorStop(0, col0); g.addColorStop(1, col1);
    c.fillStyle = g; c.fillRect(x, y, w, h);
  }
  function ell(c, x, y, rx, ry, a) { c.beginPath(); c.ellipse(x, y, Math.max(0.1, rx), Math.max(0.1, ry), a || 0, 0, TAU); c.fill(); }
  function poly(c, pts, col) { c.fillStyle = col; c.beginPath(); c.moveTo(pts[0], pts[1]); for (var i = 2; i < pts.length; i += 2) c.lineTo(pts[i], pts[i + 1]); c.closePath(); c.fill(); }
  function words(c, txt, x, y, size, col) {
    c.font = '800 ' + (size || 18) + 'px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
    c.fillStyle = col || INK; c.fillText(txt, x, y);
  }
  function box(c, txt, x, y, w) { c.fillStyle = '#ffffff'; c.fillRect(x - w / 2, y - 15, w, 30); words(c, txt, x, y, 18, INK); }
  /* a grid of numbers, n by n, its top left at (x,y), each cell s across; nums row by row ('' for empty); hi marks cells to light */
  function grid(c, x, y, n, s, nums, size, hi, thick) {
    c.fillStyle = '#ffffff'; c.fillRect(x, y, n * s, n * s);
    if (hi) for (var h = 0; h < hi.length; h++) { c.fillStyle = '#ffe08a'; c.fillRect(x + (hi[h] % n) * s, y + Math.floor(hi[h] / n) * s, s, s); }
    nib(c, '#9aa0b4', 1);
    for (var i = 0; i <= n; i++) { sline(c, x + i * s, y, x + i * s, y + n * s); sline(c, x, y + i * s, x + n * s, y + i * s); }
    if (thick) { nib(c, '#3a3a5e', 2.2); for (var j = 0; j <= n; j += thick) { sline(c, x + j * s, y, x + j * s, y + n * s); sline(c, x, y + j * s, x + n * s, y + j * s); } }
    else { nib(c, '#3a3a5e', 2); c.strokeRect(x, y, n * s, n * s); }
    for (var k = 0; k < nums.length; k++) if (nums[k] !== '' && nums[k] != null) words(c, String(nums[k]), x + (k % n + 0.5) * s, y + (Math.floor(k / n) + 0.5) * s + 1, size, '#2e3440');
  }
  var LOSHU = [4, 9, 2, 3, 5, 7, 8, 1, 6];
  var DURER = [16, 3, 2, 13, 5, 10, 11, 8, 9, 6, 7, 12, 4, 15, 14, 1];
  /* a finished sudoku, row by row, and which cells show at the start of the 17-clue picture */
  var SUDOKU = [5, 3, 4, 6, 7, 8, 9, 1, 2, 6, 7, 2, 1, 9, 5, 3, 4, 8, 1, 9, 8, 3, 4, 2, 5, 6, 7, 8, 5, 9, 7, 6, 1, 4, 2, 3, 4, 2, 6, 8, 5, 3, 7, 9, 1, 7, 1, 3, 9, 2, 4, 8, 5, 6, 9, 6, 1, 5, 3, 7, 2, 8, 4, 2, 8, 7, 4, 1, 9, 6, 3, 5, 3, 4, 5, 2, 8, 6, 1, 7, 9];
  var CLUES = [1, 6, 11, 17, 21, 26, 30, 33, 40, 44, 48, 53, 58, 63, 67, 72, 79];
  /* the seven tans in a unit square: two big triangles, a middle one, two small, a square and a parallelogram, with their colours */
  var TANS = [
    { p: [0, 0, 1, 0, 0.5, 0.5], col: '#e86a6a' }, { p: [0, 0, 0, 1, 0.5, 0.5], col: '#5a9ad8' },
    { p: [1, 0.5, 1, 1, 0.5, 1], col: '#f0b43a' }, { p: [0.5, 0.5, 0.75, 0.25, 0.75, 0.75], col: '#6ac07a' },
    { p: [0, 1, 0.25, 0.75, 0.5, 1], col: '#a06ad0' }, { p: [0.5, 0.5, 0.75, 0.75, 0.5, 1, 0.25, 0.75], col: '#f088b8' },
    { p: [0.75, 0.25, 1, 0, 1, 0.5, 0.75, 0.75], col: '#4ac0c0' }
  ];
  function tanAt(c, T, x, y, L, dx, dy, rot) {
    var cx = 0, cy = 0, n = T.p.length / 2, i;
    for (i = 0; i < n; i++) { cx += T.p[i * 2] / n; cy += T.p[i * 2 + 1] / n; }
    c.save(); c.translate(x + (cx * L) + (dx || 0), y + (cy * L) + (dy || 0)); c.rotate(rot || 0);
    c.fillStyle = T.col; c.beginPath();
    for (i = 0; i < n; i++) { var px = (T.p[i * 2] - cx) * L, py = (T.p[i * 2 + 1] - cy) * L; if (i) c.lineTo(px, py); else c.moveTo(px, py); }
    c.closePath(); c.fill(); nib(c, '#ffffff', Math.max(1, L * 0.02)); c.stroke();
    c.restore();
  }
  /* one jigsaw piece, s across, its top left at (x,y); e = [top, right, bottom, left]: 1 a tab out, -1 a blank in, 0 a flat edge */
  function piecePath(c, x, y, s, e) {
    var r = s * 0.17, d = s * 0.16, nk = s * 0.1;
    c.beginPath(); c.moveTo(x, y);
    function side(x0, y0, x1, y1, k, nx, ny) {
      if (k) {
        var ux = (x1 - x0) / s, uy = (y1 - y0) / s, mx = (x0 + x1) / 2, my = (y0 + y1) / 2;
        var ax = mx - ux * nk, ay = my - uy * nk, bx = mx + ux * nk, by = my + uy * nk, cx = mx + nx * k * d, cy = my + ny * k * d;
        var a0 = Math.atan2(ay - cy, ax - cx), a1 = Math.atan2(by - cy, bx - cx), an = Math.atan2(ny * k, nx * k);
        var d1 = ((an - a0) % TAU + TAU) % TAU, d2 = ((a1 - a0) % TAU + TAU) % TAU;
        c.lineTo(ax, ay); c.arc(cx, cy, r, a0, a1, !(d1 < d2)); c.lineTo(bx, by);
      }
      c.lineTo(x1, y1);
    }
    side(x, y, x + s, y, e[0], 0, -1);
    side(x + s, y, x + s, y + s, e[1], 1, 0);
    side(x + s, y + s, x, y + s, e[2], 0, 1);
    side(x, y + s, x, y, e[3], -1, 0);
    c.closePath();
  }
  function piece(c, x, y, s, e, col, line) { piecePath(c, x, y, s, e); c.fillStyle = col; c.fill(); nib(c, line || 'rgba(0,0,0,0.35)', 1.5); c.stroke(); }

  /* ---------- the pictures on the left, painted once ---------- */
  function table(c) { backdrop(c, 18, 54, 184, 248, '#e8e4f4', '#d8d2ec'); }
  function paintThing(c, id) {
    c.lineCap = 'round'; c.lineJoin = 'round';
    c.save(); c.beginPath(); c.rect(18, 54, 184, 248); c.clip();
    if (id === 'fifteen') {
      table(c);
      grid(c, 44, 100, 3, 44, LOSHU, 22, null);
      words(c, '15', 186, 122, 16, '#3a3a5e'); words(c, '15', 186, 166, 16, '#3a3a5e'); words(c, '15', 186, 210, 16, '#3a3a5e');
      words(c, '15', 66, 84, 16, '#3a3a5e'); words(c, '15', 110, 84, 16, '#3a3a5e'); words(c, '15', 154, 84, 16, '#3a3a5e');
      tag(c, 'fifteen every way', 110, 282);
    } else if (id === 'turtle') {
      backdrop(c, 18, 54, 184, 248, '#c8e4f4', '#e4f0e8');
      c.fillStyle = '#5aa8d8'; c.fillRect(18, 210, 184, 92);
      nib(c, '#8ac8ec', 2); for (var w = 0; w < 4; w++) sline(c, 30 + w * 44, 226 + (w % 2) * 14, 56 + w * 44, 226 + (w % 2) * 14);
      turtleArt(c, 110, 176, 1);
      tag(c, 'on a turtle\u2019s shell', 110, 282);
    } else if (id === 'year1514') {
      table(c);
      c.fillStyle = '#c8b090'; c.fillRect(30, 76, 160, 172);
      grid(c, 40, 86, 4, 35, DURER, 17, [13, 14]);
      tag(c, 'the year 1514', 110, 282);
    } else if (id === 'numberplace') {
      table(c);
      c.fillStyle = '#f4f0e0'; c.fillRect(38, 66, 144, 196); c.fillStyle = '#4a6ab8'; c.fillRect(38, 66, 144, 44);
      words(c, 'NUMBER PLACE', 110, 88, 16, '#ffffff');
      grid(c, 56, 124, 9, 12, [], 10, null, 3);
      box(c, '1979', 110, 246, 70);
      tag(c, 'Number Place', 110, 282);
    } else if (id === 'single') {
      table(c);
      for (var d = 0; d < 9; d++) { var dx = 32 + (d % 3) * 54, dy = 82 + Math.floor(d / 3) * 54; c.fillStyle = '#ffffff'; c.fillRect(dx, dy, 46, 46); nib(c, '#3a3a5e', 2); c.strokeRect(dx, dy, 46, 46); words(c, String(d + 1), dx + 23, dy + 24, 24, '#3a3a5e'); }
      tag(c, 'digits are single', 110, 282);
    } else if (id === 'seventeen') {
      table(c);
      var cl = SUDOKU.map(function (v, i) { return CLUES.indexOf(i) >= 0 ? v : ''; });
      grid(c, 29, 70, 9, 18, cl, 14, null, 3);
      box(c, '17', 110, 250, 50);
      tag(c, 'seventeen to start', 110, 282);
    } else if (id === 'triangles') {
      table(c);
      TANS.forEach(function (T, i) { tanAt(c, T, 40, 84, 140, 0, 0, 0); });
      tag(c, 'five triangles', 110, 282);
    } else if (id === 'thirteen') {
      table(c);
      poly(c, [30, 160, 110, 80, 190, 160], '#f0b43a');
      c.fillStyle = '#5a9ad8'; c.fillRect(40, 176, 56, 56);
      c.fillStyle = '#6ac07a'; c.fillRect(110, 186, 80, 40);
      nib(c, '#ffffff', 2); c.beginPath(); c.moveTo(30, 160); c.lineTo(110, 80); c.lineTo(190, 160); c.closePath(); c.stroke(); c.strokeRect(40, 176, 56, 56); c.strokeRect(110, 186, 80, 40);
      box(c, '13', 110, 136, 50);
      tag(c, 'only 13 shapes', 110, 282);
    } else if (id === 'byship') {
      backdrop(c, 18, 54, 184, 248, '#c8e4f4', '#e8f2f8');
      c.fillStyle = '#4a8ac8'; c.fillRect(18, 222, 184, 80);
      poly(c, [50, 214, 170, 214, 156, 234, 64, 234], '#8a5a32');
      nib(c, '#5a3a22', 3); sline(c, 110, 214, 110, 110);
      poly(c, [112, 114, 112, 204, 160, 204], '#fff8e8'); poly(c, [108, 120, 108, 204, 66, 204], '#f4ecd8');
      c.fillStyle = '#c84a4a'; c.fillRect(110, 104, 18, 10);
      box(c, '1802', 158, 80, 62);
      TANS.forEach(function (T) { tanAt(c, T, 40, 66, 44, 0, 0, 0); });
      tag(c, 'by ship from China', 110, 282);
    } else if (id === 'maps') {
      table(c);
      c.fillStyle = '#b8864a'; c.fillRect(30, 80, 160, 140);
      var MC = ['#e8a8a8', '#a8d0a0', '#f0d890', '#a8c4e8', '#d8b0e0', '#f0c0a0'];
      c.fillStyle = '#9ac8e8'; c.fillRect(36, 86, 148, 128);
      poly(c, [44, 94, 104, 92, 110, 140, 70, 150, 44, 130], MC[0]);
      poly(c, [104, 92, 176, 96, 172, 132, 110, 140], MC[1]);
      poly(c, [44, 130, 70, 150, 66, 204, 44, 204], MC[2]);
      poly(c, [70, 150, 110, 140, 120, 200, 66, 204], MC[3]);
      poly(c, [110, 140, 172, 132, 176, 204, 120, 200], MC[4]);
      c.save(); c.translate(134, 236); c.rotate(-0.2); poly(c, [-20, -14, 18, -18, 22, 12, -16, 16], MC[5]); nib(c, '#8a6a3a', 1.5); c.stroke(); c.restore();
      c.fillStyle = '#7ab0d8'; c.fillRect(120, 160, 40, 30);
      tag(c, 'maps cut up', 110, 282);
    } else if (id === 'tabs') {
      table(c);
      piece(c, 36, 110, 70, [0, 1, 0, 0], '#8ac0e8');
      piece(c, 120, 110, 70, [0, 0, 0, -1], '#f0b4a0');
      nib(c, GOLD, 3); c.beginPath(); c.arc(117, 145, 18, 0, TAU); c.stroke();
      tag(c, 'tabs and blanks', 110, 282);
    } else if (id === 'thousand') {
      table(c);
      c.fillStyle = '#4a6ab8'; c.fillRect(36, 74, 148, 100); c.fillStyle = '#f4d070'; c.fillRect(46, 84, 128, 60);
      c.fillStyle = '#8ac87a'; c.fillRect(46, 120, 128, 24); c.fillStyle = '#ffffff'; circ(c, 150, 100, 10);
      words(c, '1,000', 110, 160, 18, '#ffffff');
      piece(c, 44, 196, 38, [0, 1, -1, 0], '#f0b4a0'); piece(c, 96, 206, 38, [1, 0, 0, -1], '#8ac0e8'); piece(c, 146, 192, 38, [-1, 1, 0, 1], '#a8d890');
      tag(c, 'a thousand pieces', 110, 282);
    }
    c.restore();
  }
  /* a turtle seen from above, coming out of the water, with the Lo Shu dots on its shell */
  function turtleArt(c, x, y, s) {
    c.save(); c.translate(x, y); c.scale(s, s);
    c.fillStyle = '#7aa04a'; ell(c, 0, -62, 14, 16); ell(c, -50, -30, 16, 10, -0.6); ell(c, 50, -30, 16, 10, 0.6); ell(c, -48, 32, 14, 9, 0.6); ell(c, 48, 32, 14, 9, -0.6); ell(c, 0, 52, 6, 10);
    c.fillStyle = '#2a2a22'; circ(c, -6, -66, 2.2); circ(c, 6, -66, 2.2);
    c.fillStyle = '#5a7a3a'; ell(c, 0, 0, 52, 54);
    c.fillStyle = '#8aa85a'; ell(c, 0, 0, 46, 48);
    /* the dots, in the Lo Shu pattern: black for even numbers, white for odd */
    var at = [[0, -30], [-28, -24], [28, -24], [-30, 0], [0, 0], [30, 0], [-28, 24], [0, 30], [28, 24]], n = [9, 4, 2, 3, 5, 7, 8, 1, 6];
    for (var i = 0; i < 9; i++) {
      var m = n[i], col = m % 2 ? '#ffffff' : '#1e1e22';
      for (var k = 0; k < m; k++) { var a = k / m * TAU, rr = m > 1 ? 5 + m * 0.4 : 0; c.fillStyle = col; circ(c, at[i][0] + Math.cos(a) * rr, at[i][1] + Math.sin(a) * rr, 2.2); }
    }
    c.restore();
  }

  /* ---------- the board on the right: four windows, one for each ---------- */
  var BG = '#3a3a5e';
  var IX = { ms: 238, sd: 284, tg: 330, jg: 376 }, IY = 86;
  var WX = { ms: 222, sd: 310, tg: 222, jg: 310 }, WY = { ms: 140, sd: 140, tg: 206, jg: 206 }, WW = 84, WH = 62;
  /* each window's go lasts 3 seconds; how far through it is, from 0 to 1 */
  function beat(t) { return (((+t || 0) % 3) + 3) % 3 / 3; }
  /* how far along it is: 0, up to 1, held, then back to 0 */
  function swell(t) { var s = beat(t); return s < 0.4 ? ease(s / 0.4) : s < 0.75 ? 1 : ease(clamp((1 - s) / 0.25, 0, 1)); }
  /* the eight lines of the Lo Shu square, as cells */
  var LINES = [[0, 1, 2], [3, 4, 5], [6, 7, 8], [0, 3, 6], [1, 4, 7], [2, 5, 8], [0, 4, 8], [2, 4, 6]];
  var SCATTER = [[-16, -9, -0.6], [-18, 6, 0.5], [14, 10, 0.8], [16, -9, -0.9], [-11, 11, 1.1], [10, 12, -0.7], [18, -3, 0.6]];
  function windowArt(c, k, x, y, t, lit) {
    c.save(); c.beginPath(); c.rect(x, y, WW, WH); c.clip();
    c.fillStyle = '#e8e4f4'; c.fillRect(x, y, WW, WH);
    var b = lit ? beat(t) : 0, i;
    if (k === 'ms') {
      var line = lit ? LINES[Math.min(7, Math.floor(b * 8))] : null;
      grid(c, x + 4, y + 4, 3, 18, LOSHU, 13, line);
      words(c, '15', x + 72, y + 31, 15, lit ? '#c8642a' : '#3a3a5e');
    } else if (k === 'sd') {
      /* one box of a sudoku fills with 1 to 9, each once; beside it, the whole grid with that box lit */
      var shown = lit ? Math.min(9, Math.floor(b * 11)) : 9, ORDER = [4, 0, 8, 2, 6, 1, 7, 3, 5];
      var cells = ['', '', '', '', '', '', '', '', ''];
      for (i = 0; i < shown; i++) cells[ORDER[i]] = SUDOKU[Math.floor(ORDER[i] / 3) * 9 + ORDER[i] % 3];
      grid(c, x + 5, y + 4, 3, 18, cells, 15, null, 3);
      c.fillStyle = '#ffffff'; c.fillRect(x + 63, y + 19, 18, 18); c.fillStyle = '#ffe08a'; c.fillRect(x + 63, y + 19, 6, 6);
      nib(c, '#9aa0b4', 0.5); for (i = 0; i <= 9; i++) { sline(c, x + 63 + i * 2, y + 19, x + 63 + i * 2, y + 37); sline(c, x + 63, y + 19 + i * 2, x + 81, y + 19 + i * 2); }
      nib(c, '#3a3a5e', 1); for (i = 0; i <= 3; i++) { sline(c, x + 63 + i * 6, y + 19, x + 63 + i * 6, y + 37); sline(c, x + 63, y + 19 + i * 6, x + 81, y + 19 + i * 6); }
    } else if (k === 'tg') {
      var p = lit ? swell(t) : 1;
      TANS.forEach(function (T, j) { var S = SCATTER[j]; tanAt(c, T, x + 22, y + 11, 40, S[0] * (1 - p), S[1] * (1 - p), S[2] * (1 - p)); });
    } else {
      var q = lit ? ease(clamp(b / 0.6, 0, 1)) : 1;
      var cols = ['#8ac0e8', '#f0b4a0', '#a8d890', '#f0d070'];
      piece(c, x + 14, y + 6, 26, [0, 1, -1, 0], cols[0]); piece(c, x + 40, y + 6, 26, [0, 0, 1, -1], cols[1]);
      piece(c, x + 14, y + 32, 26, [1, -1, 0, 0], cols[2]);
      nib(c, 'rgba(0,0,0,0.25)', 1); piecePath(c, x + 40, y + 32, 26, [-1, 0, 0, 1]); c.stroke();
      piece(c, x + 40, y + 32 - (1 - q) * 30, 26, [-1, 0, 0, 1], cols[3]);
    }
    c.restore();
  }
  var SAY = { ms: 'adding up to fifteen', sd: 'filling in 1 to 9', tg: 'making a square', jg: 'the last piece goes in' };
  function board(c, C, e, t) {
    GG.dr.signs(c, SET, 'screen-puzzlekinds', BG, 0.6, function (e2) {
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

  /* the key at the side: a little drawing of each */
  function sign(c, k, x, y) {
    c.save(); c.beginPath(); c.arc(x, y, 15, 0, TAU); c.clip();
    c.fillStyle = '#e8e4f4'; c.fillRect(x - 15, y - 15, 30, 30);
    if (k === 'ms') words(c, '15', x, y + 1, 15, '#c8642a');
    else if (k === 'sd') { grid(c, x - 11, y - 11, 3, 7.3, [], 6, null, 3); words(c, '9', x, y + 1, 15, '#3a3a5e'); }
    else if (k === 'tg') TANS.forEach(function (T) { tanAt(c, T, x - 10, y - 10, 20, 0, 0, 0); });
    else piece(c, x - 9, y - 8, 15, [1, 1, -1, -1], '#8ac0e8');
    c.restore();
  }
  function icon(c, id, x, y) {
    rect(c, BG, x - 16, y - 16, 32, 32);
    sign(c, id, x, y);
  }
  var effect = GG.dr.keyFx('Which puzzle is it?', KINDS, icon, [430, 156, 456, 528, 110, [140, 48, 44, 15, 'name', 1]]);

  /* ------------------------------------------------------------------ */
  var SET = GG.PuzzleKinds = GG.dr.kit('puzzlekinds', CARDS, KINDS, QS, RUN, HOLD, PER_DAY), order = SET.order, cardOf = SET.cardOf, kindOf = SET.kindOf;
  SET.beat = beat; SET.swell = swell;
  GG.pickTable(SET, {
    key: 'puzzlekinds', pre: 'vb', per: PER_DAY, order: order, qs: QS, facts: GG.PUZZLEKINDS_FACTS, next: 'nextCard',
    intro: 'Magic squares and sudoku are puzzles of numbers, and tangrams and jigsaws are puzzles of shapes. People have been solving all four for a long time.',
    q: 'Which puzzle is it?',
    run: 'Off to find out\u2026', more: 'And a question about puzzles:',
    at: 'the puzzles board'
  });
  GG.tableBase(SET, { label: ['PUZZLES', 'puzzles board'], prompt: ['Tap to look at the puzzles', 'Tap to look at today\u2019s puzzle cards'], spot: [324, -300, -1180, 14, true, 2], key: 'puzzlekinds', pre: 'vb', hint: 'Near here there is a puzzles board. Is each card about a magic square, a sudoku, a tangram or a jigsaw?', wait: WAIT, qs: QS, cw: CW, ch: CH,
    /* a little board on a stand, with a tangram. Painted once */
    sprite: [50, 54, function (c) {
      GG.dr.stand(c);
      c.fillStyle = '#3a3a5e'; c.fillRect(-18, -50, 36, 34);
      c.fillStyle = '#e8e4f4'; c.fillRect(-15, -47, 30, 28);
      TANS.forEach(function (T) { tanAt(c, T, -11, -44, 22, 0, 0, 0); });
    }], draw: ['vb-stage', GG.dr.scene(SET, 'screen-puzzlekinds', BG, '#f6f4ea', '#faf8f0', '#f6f4ea', paintThing, board, label, SAY), effect, cardOf, order, kindOf, RUN, HOLD, 508, true] });
})(window.GG = window.GG || {});
