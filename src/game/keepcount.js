/* Guin's Garden - v1.443: Tally, quipu, counting rods or clay tokens?

   A board of four old ways people kept count: tally sticks, quipus,
   counting rods and clay tokens. Each day three cards come up, each about
   one of them, and she says which it is about. On the board on the right,
   the card's one keeps a count in its little window: notches are cut one
   by one into a stick, which then splits in two; knots are tied one by one
   on a cord; little rods slide into place to make a number; or clay
   tokens drop into a clay bowl, which closes into a ball and has marks
   pressed on its outside.

   Sources (Wikipedia, Tally stick, Quipu, Counting rods and History of
   ancient numeral systems):
   - tally sticks: an ancient memory aid used to record numbers,
     quantities and messages; a long piece of bone, ivory, wood or stone
     marked with notches; a split tally gave each party one half, both
     bearing the same record, the longer half the stock and the shorter
     the foil, and only the original two halves fit back together; in
     England from around 1100, in continuous use until 1826; typically of
     squared hazelwood;
   - quipus: record-keeping devices of knotted cords, the word from a
     Quechua word meaning knot; knot clusters stand for digits in a base
     ten system, and a figure-eight knot for 1 in the ones place; zero is
     shown by the absence of a knot in its place; from a few to several
     thousand cords; read by officials called quipucamayocs;
   - counting rods: small bars, typically 3 to 14 centimetres long, used
     for calculation in China for well over two thousand years; red rods
     for positive numbers and black for negative; one rod laid crosswise
     stands for five; the Book of Han says they were of bamboo, in a
     six-sided bundle of 271 pieces;
   - clay tokens: small clay tokens of different sizes and shapes, used to
     record numbers; placed inside hollow clay balls called bullae, with
     tokens pressed into the outside before sealing; the earliest known
     writing for record keeping grew out of this; the earliest tokens
     claimed come from sites in Syria and Iran.
   (The old numerals board has the ways numbers were written, and the
   counting tools board has the abacus; no board has these four, so this
   board keeps to them.)

   Other files: index.html (#screen-keepcount), css/style.css (#xy-stage),
   src/data/changelog.js and the notebook's topic list (Numbers and data,
   with tally marks). */
(function (GG) {
  'use strict';
  var label = GG.dr.pillFn('rgba(60,78,74,0.84)');
  var rect = GG.dr.rect, nib = GG.dr.nib, sline = GG.dr.sline;
  var clamp = GG.dr.clamp, ease = GG.dr.ease, circ = GG.dr.circ;
  var WAIT = 11145;
  var CW = 600, CH = 400;
  var PER_DAY = 3;
  var KINDS = [
    { id: 'tal', name: 'Tally stick', short: 'Tally stick', secret: 'Notches cut in wood' },
    { id: 'qui', name: 'Quipu', short: 'Quipu', secret: 'Knots on cords' },
    { id: 'rod', name: 'Counting rods', short: 'Rods', secret: 'Bars laid out to count' },
    { id: 'tok', name: 'Clay tokens', short: 'Tokens', secret: 'Shapes made of clay' }
  ];
  var CARDS = [
    { id: 'notchstick', k: 'tal', name: 'Notches in a stick', ask: 'It is a long piece of wood or stone with notches cut into it, to help someone remember a number.',
      says: 'Tally stick! It was a way to keep count and remember.' },
    { id: 'splitin2', k: 'tal', name: 'Split in two', ask: 'It could be split in two, so that two people each kept one half, with the same notches on both.',
      says: 'Tally stick! Only the two real halves fitted back together.' },
    { id: 'until1826', k: 'tal', name: 'Used until 1826', ask: 'In England these were used to keep records of money from about 1100 until 1826.',
      says: 'Tally stick! They were usually made of hazelwood.' },
    { id: 'knotname', k: 'qui', name: 'Its name means knot', ask: 'Its name comes from the word for knot in Quechua, a language spoken in the Andes.',
      says: 'Quipu! It is made of cords with knots tied in them.' },
    { id: 'tensknots', k: 'qui', name: 'Knots in tens', ask: 'Groups of knots on its cords stand for digits, in a base ten number system like the one we use.',
      says: 'Quipu! A figure-eight knot stands for 1 in the ones place.' },
    { id: 'noknot', k: 'qui', name: 'No knot for zero', ask: 'A space with no knot at all, in the right place on a cord, stands for zero.',
      says: 'Quipu! Some have thousands of cords.' },
    { id: 'littlebars', k: 'rod', name: 'Little bars', ask: 'They are small bars, usually 3 to 14 centimetres long, laid out to show numbers and work out sums.',
      says: 'Counting rods! They were used in China for over two thousand years.' },
    { id: 'redblack', k: 'rod', name: 'Red and black', ask: 'Red ones stood for positive numbers, and black ones for negative numbers.',
      says: 'Counting rods! The Book of Han says they were made of bamboo.' },
    { id: 'bundle271', k: 'rod', name: 'A bundle of 271', ask: 'An old Chinese book, the Book of Han, says they were kept in a six-sided bundle of 271 pieces.',
      says: 'Counting rods! One laid crosswise stands for five.' },
    { id: 'clayshapes', k: 'tok', name: 'Little clay shapes', ask: 'They are small pieces of clay in different shapes and sizes, used to keep count of things before writing began.',
      says: 'Clay tokens! Some of the oldest were found in Syria and Iran.' },
    { id: 'hollowball', k: 'tok', name: 'In a hollow ball', ask: 'They were sealed inside hollow balls of clay, called bullae, a little like envelopes.',
      says: 'Clay tokens! Marks pressed on the outside showed what was inside.' },
    { id: 'firstwriting', k: 'tok', name: 'How writing began', ask: 'The earliest known writing, used for keeping records, grew out of counting with these.',
      says: 'Clay tokens! In time, marks on clay tablets took their place.' }
  ];
  var RUN = 3.6, HOLD = 2.4;
  var QS = [
    { id: 'notchq', q: 'What was cut into a tally stick to keep count?',
      opts: ['Notches', 'Holes', 'Knots'], right: 0,
      why: 'A tally stick had notches cut into it, to help someone remember a number.' },
    { id: 'englandq', q: 'Until which year were tally sticks used in England to keep records of money?',
      opts: ['1826', '1066', '1969'], right: 0,
      why: 'Tally sticks were used in England from about 1100 until 1826.' },
    { id: 'quipuq', q: 'What does the word quipu mean, in Quechua?',
      opts: ['Knot', 'Rope', 'Count'], right: 0,
      why: 'Quipu comes from the word for knot in Quechua.' },
    { id: 'zeroq', q: 'How does a quipu show the digit zero?',
      opts: ['With no knot', 'With a red knot', 'With a long knot'], right: 0,
      why: 'A space with no knot, in the right place on a cord, stands for zero.' },
    { id: 'redq', q: 'What did red counting rods stand for?',
      opts: ['Positive numbers', 'Negative numbers', 'Big numbers'], right: 0,
      why: 'Red rods stood for positive numbers, and black ones for negative numbers.' },
    { id: 'chinaq', q: 'In which country were counting rods used for over two thousand years?',
      opts: ['China', 'Peru', 'Egypt'], right: 0,
      why: 'Counting rods were used in China for well over two thousand years.' },
    { id: 'tokenq', q: 'What were clay tokens sealed inside?',
      opts: ['Hollow clay balls', 'Wooden boxes', 'Glass jars'], right: 0,
      why: 'Clay tokens were sealed inside hollow clay balls called bullae.' },
    { id: 'writeq', q: 'What grew out of counting with clay tokens?',
      opts: ['The earliest writing', 'The first maps', 'Paper'], right: 0,
      why: 'The earliest known writing, used for keeping records, grew out of counting with clay tokens.' }
  ];
  GG.KEEPCOUNT_FACTS = [
    'Tally sticks, quipus, counting rods and clay tokens are old ways people kept count.',
    'A tally stick is a long piece of wood or stone with notches cut into it, to help someone remember a number.',
    'A tally stick could be split in two, so that two people each kept a half with the same notches, and only the two real halves fitted together.',
    'In England, tally sticks, usually of hazelwood, were used to keep records of money from about 1100 until 1826.',
    'A quipu is made of knotted cords, and its name comes from the word for knot in Quechua, a language spoken in the Andes.',
    'On a quipu, groups of knots stand for digits in a base ten system, and a space with no knot stands for zero.',
    'Some quipus have thousands of cords, and they were read by officials called quipucamayocs.',
    'Counting rods are small bars, usually 3 to 14 centimetres long, used in China for over two thousand years to work out sums.',
    'Red counting rods stood for positive numbers and black ones for negative numbers, and one rod laid crosswise stands for five.',
    'The Book of Han, an old Chinese book, says counting rods were made of bamboo and kept in a six-sided bundle of 271 pieces.',
    'Clay tokens were small pieces of clay in different shapes and sizes, sealed inside hollow clay balls called bullae.',
    'The earliest known writing, used for keeping records, grew out of counting with clay tokens.'
  ];
  /* ---------- drawing helpers ---------- */
  var TAU = Math.PI * 2, GOLD = '#ffd84a', INK = '#2e3440';
  var PAPER0 = '#ece2cc', PAPER1 = '#d8c8a8', WOOD = '#a8865e', WOODD = '#6a4e34', WOODL = '#c6a880',
    CORD = '#ece0c4', CORDD = '#b4a280', KNOT = '#d2b07a', KNOTD = '#9a7a48', BLUE = '#4a86c0', GREEN = '#5aa060', YELLOW = '#e2b440',
    ROD = '#e4cc7c', RODD = '#a88a44', RODRED = '#c8503e', RODREDD = '#8e3226', RODBLK = '#34363e', RODBLKL = '#5a5c66',
    CLOTH0 = '#4e7a68', CLOTH1 = '#3e6656', CLAY = '#c2ae94', CLAYD = '#94806a', CLAYL = '#d6c6ae';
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
  function words(c, txt, x, y, size, col) {
    c.font = '800 ' + (size || 18) + 'px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
    c.fillStyle = col || INK; c.fillText(txt, x, y);
  }
  function box(c, txt, x, y, w) { c.fillStyle = '#ffffff'; c.fillRect(x - w / 2, y - 15, w, 30); words(c, txt, x, y, 18, INK); }
  /* a little steady wobble, the same each time, from a number */
  function jit(n) { var s = Math.sin(n * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); }
  /* a rounded box from (x, y), w by h, its corners r round */
  function rbox(c, x, y, w, h, r) {
    c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r);
    c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath();
  }
  /* one piece of a tally stick, from (x, y), w long and h deep, with
     notches cut into its top edge where the whole stick (from X, W long)
     has them: n of them (a part notch fades in for the last), out of M */
  function piece(c, x, y, w, h, n, M, X, W, pale) {
    var r = Math.max(1, h * 0.08), i;
    c.fillStyle = WOODD; rbox(c, x, y, w, h, r); c.fill();
    c.fillStyle = pale ? '#b89470' : WOOD; rbox(c, x + 1.2, y + 1.2, w - 2.4, h - 2.4, r * 0.8); c.fill();
    c.fillStyle = WOODL; c.fillRect(x + r, y + h * 0.12, w - 2 * r, Math.max(1, h * 0.1));
    c.fillStyle = 'rgba(80,60,40,0.18)'; c.fillRect(x + 1.2, y + h * 0.72, w - 2.4, h * 0.26);
    nib(c, 'rgba(138,98,54,0.45)', Math.max(0.8, h * 0.05));
    sline(c, x + r, y + h * 0.6, x + w * 0.62, y + h * 0.6); sline(c, x + w * 0.38, y + h * 0.78, x + w - r, y + h * 0.78);
    for (i = 0; i < Math.ceil(n); i++) {
      var px = X + W * 0.86 * (i + 1) / (M + 1), a = clamp(n - i, 0, 1);
      if (px < x + r || px > x + w - r) continue;
      c.save(); c.globalAlpha *= a;
      /* a narrow cut across the upper part of the stick, a little slanted,
         with a small nick where it meets the top edge */
      nib(c, WOODD, Math.max(1.2, h * 0.08)); sline(c, px, y + 0.5, px, y + h * 0.55);
      c.fillStyle = WOODD; c.beginPath(); c.moveTo(px - h * 0.16, y); c.lineTo(px, y + h * 0.22); c.lineTo(px + h * 0.16, y); c.closePath(); c.fill();
      c.restore();
    }
  }
  /* a tally stick from (x, y), w long and h deep, with n notches cut
     into its top edge, out of max; split (0 to 1) lifts the shorter half,
     the foil, up and away from the longer half, the stock, each with the
     same notches */
  function stick(c, x, y, w, h, n, split, max) {
    var M = max || 5, sp = split || 0;
    if (sp > 0) piece(c, x, y - sp * h * 1.4, w * 0.9, h, n, M, x, w, true);
    piece(c, x, y, w, h, n, M, x, w, false);
  }
  /* a knot on a cord: a little bump, wide for a long knot */
  function knot(c, x, y, s, long) {
    var rx = 3.2 * s, ry = (long ? 4.4 : 2.6) * s;
    c.fillStyle = KNOTD; ell(c, x, y + 0.6 * s, rx + 0.7 * s, ry + 0.6 * s);
    c.fillStyle = KNOT; ell(c, x, y, rx, ry);
    nib(c, KNOTD, Math.max(0.6, 0.7 * s)); sline(c, x - rx * 0.8, y - ry * 0.2, x + rx * 0.8, y + ry * 0.2);
  }
  /* a cord hanging from (x, y), len long, in col; tens and ones knots
     tied on it, as many as show (counting tens first) */
  function cord(c, x, y, len, col, tens, ones, s, show) {
    var S = s || 1, sh = show === undefined ? tens + ones : show;
    nib(c, CORDD, 3.4 * S); sline(c, x, y, x + len * 0.03, y + len);
    nib(c, col || CORD, 2.2 * S); sline(c, x, y, x + len * 0.03, y + len);
    for (var i = 0; i < tens + ones && i < sh; i++) { var fr = kfr(i, tens, S, len); knot(c, x + len * 0.03 * fr, y + len * fr, S, false); }
  }
  /* how far down a cord, len long, its i-th knot sits: the tens knots in
     a group high up, the ones knots in a group lower down */
  function kfr(i, tens, S, len) { return i < tens ? 0.26 + i * 7 * S / len : 0.6 + (i - tens) * 7 * S / len; }
  /* the main cord of a quipu, from (x, y), w across */
  function topCord(c, x, y, w, s) {
    var S = s || 1;
    nib(c, CORDD, 5 * S); sline(c, x, y, x + w, y);
    nib(c, CORD, 3.4 * S); sline(c, x, y, x + w, y);
    nib(c, 'rgba(255,255,255,0.5)', 1 * S); sline(c, x + 2, y - 1 * S, x + w - 2, y - 1 * S);
  }
  /* a counting rod, its middle at (x, y), L long, standing up or lying
     across, in plain bamboo, red or black */
  function rod(c, x, y, L, up, col) {
    var C = col === 'red' ? [RODREDD, RODRED, '#e8806e'] : col === 'black' ? ['#1e2026', RODBLK, RODBLKL] : [RODD, ROD, '#f4e4a8'];
    var dx = up ? 0 : L / 2, dy = up ? L / 2 : 0, t = Math.max(2.4, L * 0.08);
    c.save(); c.lineCap = 'butt';
    nib(c, C[0], t + 1.6); sline(c, x - dx, y - dy, x + dx, y + dy);
    nib(c, C[1], t); sline(c, x - dx, y - dy, x + dx, y + dy);
    nib(c, C[2], Math.max(0.8, t * 0.3)); sline(c, x - dx * 0.85 - (up ? t * 0.22 : 0), y - dy * 0.85 - (up ? 0 : t * 0.22), x + dx * 0.85 - (up ? t * 0.22 : 0), y + dy * 0.85 - (up ? 0 : t * 0.22));
    c.restore();
  }
  /* where the rods of 27 lie, round (x, y), sized by s: the tens digit 2
     as two rods lying across, then the ones digit 7 as one rod across
     for five with two standing below */
  function rods27(s) {
    var L = 22 * s;
    return [[-L * 0.7, -L * 0.22, false], [-L * 0.7, L * 0.22, false], [L * 0.62, -L * 0.42, false], [L * 0.44, L * 0.18, true], [L * 0.8, L * 0.18, true]];
  }
  /* a clay token: 0 a cone, 1 a flat disc, 2 a little cylinder, 3 a
     four-sided pyramid */
  function token(c, kind, x, y, s) {
    var S = s || 1;
    c.fillStyle = 'rgba(60,40,24,0.22)'; ell(c, x, y + 6 * S, 7 * S, 2 * S);
    if (kind === 0) {
      c.fillStyle = CLAYD; c.beginPath(); c.moveTo(x, y - 8 * S); c.lineTo(x + 6 * S, y + 6 * S); c.lineTo(x - 6 * S, y + 6 * S); c.closePath(); c.fill();
      c.fillStyle = CLAY; c.beginPath(); c.moveTo(x, y - 8 * S); c.lineTo(x + 2 * S, y + 6 * S); c.lineTo(x - 6 * S, y + 6 * S); c.closePath(); c.fill();
    } else if (kind === 1) {
      c.fillStyle = CLAYD; ell(c, x, y + 2 * S, 7 * S, 3.4 * S);
      c.fillStyle = CLAY; ell(c, x, y, 7 * S, 3.4 * S);
      c.fillStyle = CLAYL; ell(c, x - 2 * S, y - 1 * S, 3 * S, 1.2 * S);
    } else if (kind === 2) {
      c.fillStyle = CLAYD; c.fillRect(x - 4 * S, y - 5 * S, 8 * S, 10 * S); ell(c, x, y + 5 * S, 4 * S, 1.6 * S);
      c.fillStyle = CLAY; c.fillRect(x - 4 * S, y - 5 * S, 5 * S, 10 * S);
      c.fillStyle = CLAYL; ell(c, x, y - 5 * S, 4 * S, 1.6 * S);
    } else {
      c.fillStyle = CLAYD; c.beginPath(); c.moveTo(x, y - 7 * S); c.lineTo(x + 7 * S, y + 5 * S); c.lineTo(x - 1 * S, y + 6 * S); c.closePath(); c.fill();
      c.fillStyle = CLAY; c.beginPath(); c.moveTo(x, y - 7 * S); c.lineTo(x - 1 * S, y + 6 * S); c.lineTo(x - 7 * S, y + 4 * S); c.closePath(); c.fill();
    }
  }
  /* a hollow clay ball, r across, at (x, y): open is 1 for an open bowl
     with its top half lifted away, 0 for closed; marks pressed on its
     outside show as far as m (0 to 1) */
  function bulla(c, x, y, r, open, m, inside) {
    var lift = (open || 0) * r * 1.5;
    c.fillStyle = CLAYD; c.beginPath(); c.arc(x, y, r, 0, Math.PI); c.closePath(); c.fill();
    if (open > 0.02) { c.fillStyle = '#8c6c48'; ell(c, x, y, r * 0.92, r * 0.28); if (inside) inside(); }
    c.fillStyle = CLAY; c.beginPath(); c.arc(x, y + 0.5, r - 1.5, 0.15, Math.PI - 0.15); c.closePath(); c.fill();
    c.save(); c.translate(0, -lift);
    c.fillStyle = CLAYD; c.beginPath(); c.arc(x, y, r, Math.PI, TAU); c.closePath(); c.fill();
    c.fillStyle = CLAY; c.beginPath(); c.arc(x - 1, y - 1, r - 2, Math.PI + 0.1, TAU - 0.1); c.closePath(); c.fill();
    c.fillStyle = 'rgba(255,255,255,0.18)'; ell(c, x - r * 0.35, y - r * 0.5, r * 0.3, r * 0.16, -0.4);
    c.restore();
    if (m > 0) {
      c.save(); c.globalAlpha *= clamp(m, 0, 1);
      [[-0.45, -0.25, 0.3], [0.05, -0.45, -0.2], [0.4, 0.15, 0.1], [-0.15, 0.3, -0.4]].forEach(function (q, i) {
        if (m * 4 < i + 0.5) return;
        var px = x + q[0] * r, py = y + q[1] * r - (q[1] < 0 ? lift : 0), a = q[2], L = r * 0.26;
        c.fillStyle = '#8c6c48'; c.beginPath();
        c.moveTo(px + Math.cos(a) * L, py + Math.sin(a) * L);
        c.lineTo(px + Math.cos(a + 2.85) * L * 0.6, py + Math.sin(a + 2.85) * L * 0.6);
        c.lineTo(px + Math.cos(a - 2.85) * L * 0.6, py + Math.sin(a - 2.85) * L * 0.6);
        c.closePath(); c.fill();
      });
      c.restore();
    }
  }
  /* a clay tablet with rows of wedge marks, from (x, y), w by h: in each
     row, little groups of upright wedges, as numbers were first written,
     and now and then one lying down */
  function tablet(c, x, y, w, h) {
    c.fillStyle = CLAYD; c.fillRect(x + 2, y + 3, w, h);
    c.fillStyle = CLAYL; c.fillRect(x, y, w, h);
    c.fillStyle = 'rgba(255,255,255,0.18)'; c.fillRect(x + 3, y + 3, w - 6, 4);
    c.fillStyle = '#6e5a46';
    var rows = Math.floor((h - 12) / 26);
    for (var r = 0; r < rows; r++) {
      var px = x + 14, py = y + 18 + r * 26, g = 0;
      while (px < x + w - 20 && g < 4) {
        var n = 1 + Math.floor(jit(r * 9 + g * 4) * 4);
        if (jit(r * 5 + g * 7) < 0.25) { c.beginPath(); c.moveTo(px, py - 2.5); c.lineTo(px, py + 2.5); c.lineTo(px + 13, py); c.closePath(); c.fill(); px += 24; }
        else {
          for (var k = 0; k < n && px < x + w - 12; k++) { c.beginPath(); c.moveTo(px - 2.5, py - 6); c.lineTo(px + 2.5, py - 6); c.lineTo(px, py + 7); c.closePath(); c.fill(); px += 7; }
          px += 14;
        }
        g++;
      }
    }
  }

  /* ---------- the pictures on the left, painted once ---------- */
  function quipu(c, x, y, w, len, s, set) {
    var cols = [CORD, BLUE, YELLOW, GREEN, CORD, BLUE];
    var n = set.length;
    set.forEach(function (q, i) { cord(c, x + w * (i + 0.5) / n, y, len * (0.86 + jit(i * 3.3) * 0.14), cols[i % cols.length], q[0], q[1], s); });
    topCord(c, x - 6 * s, y, w + 12 * s, s);
  }
  function paintThing(c, id) {
    c.lineCap = 'round'; c.lineJoin = 'round';
    c.save(); c.beginPath(); c.rect(18, 54, 184, 248); c.clip();
    var i, P;
    if (id === 'notchstick') {
      backdrop(c, 18, 54, 184, 248, PAPER0, PAPER1);
      c.save(); c.translate(110, 160); c.rotate(-0.12); stick(c, -80, -16, 160, 32, 5, 0, 6); c.restore();
      tag(c, 'notches in a stick', 110, 282);
    } else if (id === 'splitin2') {
      backdrop(c, 18, 54, 184, 248, PAPER0, PAPER1);
      stick(c, 30, 170, 160, 36, 4, 1, 5);
      tag(c, 'split in two', 110, 282);
    } else if (id === 'until1826') {
      backdrop(c, 18, 54, 184, 248, PAPER0, PAPER1);
      stick(c, 30, 176, 160, 30, 6, 0, 7);
      box(c, '1826', 110, 112, 80);
      tag(c, 'used until 1826', 110, 282);
    } else if (id === 'knotname') {
      backdrop(c, 18, 54, 184, 248, PAPER0, PAPER1);
      quipu(c, 40, 80, 140, 170, 1.4, [[1, 3], [2, 1], [3, 2], [1, 4], [2, 2]]);
      tag(c, 'its name means knot', 110, 282);
    } else if (id === 'tensknots') {
      backdrop(c, 18, 54, 184, 248, PAPER0, PAPER1);
      topCord(c, 30, 74, 160, 1.4);
      cord(c, 86, 74, 186, BLUE, 2, 3, 1.6);
      box(c, '2 tens', 156, 132, 76);
      box(c, '3 ones', 156, 204, 76);
      tag(c, 'knots in tens', 110, 282);
    } else if (id === 'noknot') {
      backdrop(c, 18, 54, 184, 248, PAPER0, PAPER1);
      topCord(c, 30, 74, 160, 1.4);
      cord(c, 86, 74, 186, YELLOW, 3, 0, 1.6);
      nib(c, GOLD, 3); c.setLineDash([6, 5]); c.strokeRect(68, 184, 40, 64); c.setLineDash([]);
      box(c, '0 ones', 156, 216, 76);
      tag(c, 'no knot for zero', 110, 282);
    } else if (id === 'littlebars') {
      backdrop(c, 18, 54, 184, 248, CLOTH0, CLOTH1);
      P = rods27(2.4);
      P.forEach(function (p) { rod(c, 110 + p[0], 150 + p[1], 52, p[2]); });
      box(c, '3 to 14 cm', 110, 236, 120);
      tag(c, 'little bars', 110, 282);
    } else if (id === 'redblack') {
      backdrop(c, 18, 54, 184, 248, CLOTH0, CLOTH1);
      for (i = 0; i < 3; i++) rod(c, 62, 112 + i * 34, 64, false, 'red');
      for (i = 0; i < 3; i++) rod(c, 158, 112 + i * 34, 64, false, 'black');
      box(c, '+', 62, 230, 40); box(c, '-', 158, 230, 40);
      tag(c, 'red and black', 110, 282);
    } else if (id === 'bundle271') {
      backdrop(c, 18, 54, 184, 248, PAPER0, PAPER1);
      /* a six-sided bundle of rods lying on its side, tied twice, its end
         towards us */
      var hx = 58, hy = 150, hr = 46, V = [], k;
      for (k = 0; k < 6; k++) V.push([hx + Math.cos(k / 6 * TAU) * hr * 0.55, hy + Math.sin(k / 6 * TAU) * hr]);
      c.fillStyle = RODD; c.beginPath(); c.moveTo(V[4][0], V[4][1]); c.lineTo(V[4][0] + 100, V[4][1]); c.lineTo(V[5][0] + 100, V[5][1]); c.lineTo(V[0][0] + 100, V[0][1]);
      c.lineTo(V[1][0] + 100, V[1][1]); c.lineTo(V[1][0], V[1][1]); c.closePath(); c.fill();
      c.fillStyle = ROD; c.beginPath(); c.moveTo(V[4][0], V[4][1]); c.lineTo(V[4][0] + 100, V[4][1]); c.lineTo(V[5][0] + 100, V[5][1]); c.lineTo(V[5][0], V[5][1]); c.closePath(); c.fill();
      nib(c, 'rgba(120,96,40,0.35)', 1.2);
      for (k = 1; k < 7; k++) { var ly = V[4][1] + (V[1][1] - V[4][1]) * k / 7; sline(c, hx + 10, ly, hx + 112, ly); }
      [hx + 50, hx + 94].forEach(function (tx) { nib(c, CORDD, 7); sline(c, tx, V[4][1] - 1, tx, V[1][1] + 1); nib(c, CORD, 4.6); sline(c, tx, V[4][1] - 1, tx, V[1][1] + 1); });
      c.fillStyle = RODD; c.beginPath(); V.forEach(function (v, n) { if (!n) c.moveTo(v[0], v[1]); else c.lineTo(v[0], v[1]); }); c.closePath(); c.fill();
      c.fillStyle = '#ead69a'; c.beginPath(); V.forEach(function (v, n) { var u = [hx + (v[0] - hx) * 0.9, hy + (v[1] - hy) * 0.9]; if (!n) c.moveTo(u[0], u[1]); else c.lineTo(u[0], u[1]); }); c.closePath(); c.fill();
      box(c, '271', 110, 240, 64);
      tag(c, 'a bundle of 271', 110, 282);
    } else if (id === 'clayshapes') {
      backdrop(c, 18, 54, 184, 248, PAPER0, PAPER1);
      token(c, 0, 62, 120, 3); token(c, 1, 150, 128, 3); token(c, 2, 70, 206, 3); token(c, 3, 152, 206, 3);
      tag(c, 'little clay shapes', 110, 282);
    } else if (id === 'hollowball') {
      backdrop(c, 18, 54, 184, 248, PAPER0, PAPER1);
      bulla(c, 110, 172, 64, 0.55, 0, function () {
        token(c, 0, 86, 168, 1.8); token(c, 1, 112, 172, 1.8); token(c, 3, 136, 168, 1.8);
      });
      tag(c, 'in a hollow ball', 110, 282);
    } else if (id === 'firstwriting') {
      backdrop(c, 18, 54, 184, 248, PAPER0, PAPER1);
      tablet(c, 40, 78, 140, 170);
      tag(c, 'how writing began', 110, 282);
    }
    c.restore();
  }
  /* ---------- the board on the right: four windows, one for each ---------- */
  var BG = '#3c4e4a';
  var IX = { tal: 238, qui: 284, rod: 330, tok: 376 }, IY = 86;
  var WX = { tal: 222, qui: 310, rod: 222, tok: 310 }, WY = { tal: 140, qui: 140, rod: 206, tok: 206 }, WW = 84, WH = 62;
  /* each window's go lasts 4 seconds; how far through it is, from 0 to 1 */
  function beat(t) { return (((+t || 0) % 4) + 4) % 4 / 4; }
  /* notches cut into a stick one by one, then the stick split in two:
     [how many notches, 0 to 5; how far apart the halves are, 0 to 1] */
  function notching(f) { var u = +f || 0; return [5 * clamp(u / 0.55, 0, 1), ease(clamp((u - 0.62) / 0.22, 0, 1))]; }
  /* knots tied on a cord one by one, two tens then three ones: how many
     are tied, 0 to 5 */
  function knotting(f) { return 5 * clamp((+f || 0) / 0.7, 0, 1); }
  /* rods sliding into place one by one to make 27: how many are in place,
     0 to 5 */
  function laying(f) { return 5 * clamp((+f || 0) / 0.72, 0, 1); }
  /* tokens dropping into a clay bowl, which closes and has marks pressed
     on it: [how far the tokens have dropped, 0 to 1; how open the ball
     is, 1 to 0; how many marks, 0 to 1] */
  function sealing(f) { var u = +f || 0; return [ease(clamp(u / 0.3, 0, 1)), 1 - ease(clamp((u - 0.35) / 0.2, 0, 1)), clamp((u - 0.6) / 0.25, 0, 1)]; }
  function windowArt(c, k, x, y, t, lit) {
    c.save(); c.beginPath(); c.rect(x, y, WW, WH); c.clip();
    var f = lit ? beat(t) : 0, q, i;
    c.lineCap = 'round'; c.lineJoin = 'round';
    if (k === 'tal') {
      q = lit ? notching(f) : [5, 0];
      backdrop(c, x, y, WW, WH, PAPER0, PAPER1);
      stick(c, x + 8, y + 32, 68, 16, q[0], q[1], 5);
    } else if (k === 'qui') {
      q = lit ? knotting(f) : 5;
      backdrop(c, x, y, WW, WH, PAPER0, PAPER1);
      cord(c, x + 18, y + 8, 50, BLUE, 1, 2, 0.75);
      cord(c, x + 66, y + 8, 50, GREEN, 3, 1, 0.75);
      cord(c, x + 42, y + 8, 52, YELLOW, 2, 3, 0.75, Math.floor(q + 0.001));
      if (lit && q < 5 && q % 1 > 0.5) {
        var nk = Math.floor(q), fr = kfr(nk, 2, 0.75, 52);
        c.save(); c.globalAlpha *= (q % 1 - 0.5) * 2; knot(c, x + 42 + 52 * 0.03 * fr, y + 8 + 52 * fr, 0.75, false); c.restore();
      }
      topCord(c, x + 6, y + 8, 72, 0.7);
    } else if (k === 'rod') {
      q = lit ? laying(f) : 5;
      backdrop(c, x, y, WW, WH, CLOTH0, CLOTH1);
      rods27(1.1).forEach(function (p, j) {
        var u = clamp(q - j, 0, 1);
        if (u <= 0) return;
        rod(c, x + 42 + p[0] + (1 - ease(u)) * 60, y + 31 + p[1], 22, p[2]);
      });
    } else {
      q = lit ? sealing(f) : [1, 0, 1];
      backdrop(c, x, y, WW, WH, PAPER0, PAPER1);
      bulla(c, x + 42, y + 40, 18, q[1], q[2], function () {
        if (q[1] <= 0.05) return;
        [[0, -10], [1, 0], [3, 10]].forEach(function (p, j) {
          var dy = (1 - clamp(q[0] * 1.4 - j * 0.2, 0, 1)) * 40;
          token(c, p[0], x + 42 + p[1], y + 38 - dy, 0.75);
        });
      });
    }
    c.restore();
  }
  var SAY = { tal: 'a notch for each', qui: 'knots stand for digits', rod: 'rods make a number', tok: 'tokens sealed in clay' };
  function board(c, C, e, t) {
    GG.dr.signs(c, SET, 'screen-keepcount', BG, 0.6, function (e2) {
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

  /* the key at the side: a little picture of each */
  function sign(c, k, x, y) {
    c.save(); c.beginPath(); c.arc(x, y, 15, 0, TAU); c.clip();
    c.lineCap = 'round'; c.lineJoin = 'round';
    if (k === 'tal') { backdrop(c, x - 15, y - 15, 30, 30, PAPER0, PAPER1); stick(c, x - 13, y - 5, 26, 10, 3, 0, 3); }
    else if (k === 'qui') { backdrop(c, x - 15, y - 15, 30, 30, PAPER0, PAPER1); cord(c, x - 5, y - 9, 22, BLUE, 1, 2, 0.6); cord(c, x + 5, y - 9, 22, YELLOW, 2, 1, 0.6); topCord(c, x - 13, y - 9, 26, 0.5); }
    else if (k === 'rod') { backdrop(c, x - 15, y - 15, 30, 30, CLOTH0, CLOTH1); rod(c, x, y - 6, 20, false); rod(c, x - 5, y + 4, 14, true); rod(c, x + 5, y + 4, 14, true); }
    else { backdrop(c, x - 15, y - 15, 30, 30, PAPER0, PAPER1); bulla(c, x, y + 1, 11, 0, 1); }
    c.restore();
  }
  function icon(c, id, x, y) {
    rect(c, BG, x - 16, y - 16, 32, 32);
    sign(c, id, x, y);
  }
  var effect = GG.dr.keyFx('How was it counted?', KINDS, icon, [430, 156, 456, 528, 110, [140, 48, 44, 15, 'short', 1]]);

  /* ------------------------------------------------------------------ */
  var SET = GG.KeepCount = GG.dr.kit('keepcount', CARDS, KINDS, QS, RUN, HOLD, PER_DAY), order = SET.order, cardOf = SET.cardOf, kindOf = SET.kindOf;
  SET.beat = beat; SET.notching = notching; SET.knotting = knotting; SET.laying = laying; SET.sealing = sealing;
  GG.pickTable(SET, {
    key: 'keepcount', pre: 'xy', per: PER_DAY, order: order, qs: QS, facts: GG.KEEPCOUNT_FACTS, next: 'nextCard',
    intro: 'Tally sticks, quipus, counting rods and clay tokens are old ways people kept count.',
    q: 'How was it counted?',
    run: 'Off to find out\u2026', more: 'And a question about keeping count:',
    at: 'the keeping count board'
  });
  GG.tableBase(SET, { label: ['KEEPING COUNT', 'keeping count board'], prompt: ['Tap to look at the keeping count board', 'Tap to look at today\u2019s keeping count cards'], spot: [370, -1180, 300, 14, true, 2], key: 'keepcount', pre: 'xy', hint: 'Near here there is a keeping count board. Is each card about a tally stick, a quipu, counting rods or clay tokens?', wait: WAIT, qs: QS, cw: CW, ch: CH,
    /* a little board on a stand, with a notched tally stick on it. Painted once */
    sprite: [50, 54, function (c) {
      GG.dr.stand(c);
      c.fillStyle = BG; c.fillRect(-18, -50, 36, 34);
      c.lineCap = 'round'; c.lineJoin = 'round';
      c.fillStyle = PAPER0; c.fillRect(-15, -47, 30, 28);
      stick(c, -13, -38, 26, 10, 3, 0, 3);
    }], draw: ['xy-stage', GG.dr.scene(SET, 'screen-keepcount', BG, '#f6f4ea', '#faf8f0', '#f6f4ea', paintThing, board, label, SAY), effect, cardOf, order, kindOf, RUN, HOLD, 508, true] });
})(window.GG = window.GG || {});
