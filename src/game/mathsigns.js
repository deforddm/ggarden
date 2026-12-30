/* Guin's Garden - v1.451: Equals, plus, times or division sign?

   A board of four signs we use in sums, and where each one came from:
   the equals sign, the plus sign, the times sign and the division sign.
   Each day three cards come up, each about one of them, and she says
   which it is about. On the board on the right, the card's one comes to
   life in its little window: a long, wide equals sign, like the first
   ever printed, slides in to the size we use today, the letters et turn
   into a plus sign, tiles are laid in two rows of three by a times sign,
   or six pebbles are shared out fairly, three each, under a division
   sign.

   Sources (Wikipedia, Equals sign, Plus and minus signs, Multiplication
   sign and Obelus):
   - the equals sign: invented in 1557 by the Welsh mathematician Robert
     Recorde, and first seen in his book The Whetstone of Witte; to avoid
     writing is equal to again and again, he used two parallel lines,
     because no 2 things can be more equal; the first one was much wider
     than the one used now; before the 16th century there was no common
     sign for equality, and it was usually said with a word; it was not
     printed again until 1618;
   - the plus sign: a simplification of the Latin et, and, much as the
     ampersand came from et too; Nicole Oresme's manuscripts from the 14th
     century show what may be one of its earliest uses; in 1489 Johannes
     Widmann wrote + and - (calling them mer and minus) for a surplus and
     a deficit, not yet for adding and taking away; that use is first
     seen in a 1518 book by Henricus Grammateus;
   - the multiplication sign, also called the times sign or the
     dimension sign: its earliest known use is in an anonymous appendix
     to the 1618 edition of a book by John Napier, thought to be by
     William Oughtred, who used the same sign in his 1631 book on
     algebra, Clavis Mathematicae; between two lengths it is read as by,
     as in a room 10 feet by 12 feet; it is used in the names of some
     plants that are a cross of two kinds (botanical hybrids);
   - the obelus: from the Ancient Greek word for a sharpened stick or a
     pointed pillar; in old hand-written books a mark of this kind showed
     words that were wrong or doubtful; first used for division by the
     Swiss mathematician Johann Rahn in his book Teutsche Algebra in 1659;
     the same shape has been used as a minus sign in parts of Europe,
     including Norway and, until fairly recently, Denmark; the standard
     ISO 80000-2 advises using only a slash or a fraction bar for
     division, and not this sign.

   The signs are always drawn as shapes, never written as letters, as the
   game's fonts may not have the division sign.

   Other files: index.html (#screen-mathsigns), css/style.css (#yg-stage),
   src/data/changelog.js and the notebook's topic list (Numbers and data,
   with the signs in sums). */
(function (GG) {
  'use strict';
  var label = GG.dr.pillFn('rgba(74,68,102,0.84)');
  var rect = GG.dr.rect, nib = GG.dr.nib, sline = GG.dr.sline;
  var clamp = GG.dr.clamp, ease = GG.dr.ease, circ = GG.dr.circ;
  var WAIT = 11385;
  var CW = 600, CH = 400;
  var PER_DAY = 3;
  var KINDS = [
    { id: 'equ', name: 'Equals sign', short: 'Equals sign', secret: 'From 1557' },
    { id: 'plu', name: 'Plus sign', short: 'Plus sign', secret: 'From Latin' },
    { id: 'tim', name: 'Times sign', short: 'Times sign', secret: 'From 1618' },
    { id: 'div', name: 'Division sign', short: 'Division sign', secret: 'From 1659' }
  ];
  var CARDS = [
    { id: 'recorde', k: 'equ', name: 'Robert Recorde', ask: 'It was invented in 1557 by Robert Recorde, a mathematician from Wales.',
      says: 'Equals sign! It first came out in his book The Whetstone of Witte.' },
    { id: 'nomoreequal', k: 'equ', name: 'No two more equal', ask: 'Its maker chose two lines side by side because, he wrote, no two things can be more equal.',
      says: 'Equals sign! It saved him from writing is equal to again and again.' },
    { id: 'widerfirst', k: 'equ', name: 'Wider at first', ask: 'The very first one was much wider than the one we use today.',
      says: 'Equals sign! Before it, people wrote out a word to say that two things were the same.' },
    { id: 'latinand', k: 'plu', name: 'Latin for and', ask: 'It began as a quick way to write et, the Latin word for and.',
      says: 'Plus sign! The sign & grew out of et in much the same way.' },
    { id: 'oresme', k: 'plu', name: 'Nicole Oresme', ask: 'Notes written by Nicole Oresme in the 1300s may show one of the first times it was ever used.',
      says: 'Plus sign! Today we use it to show adding.' },
    { id: 'surplus1489', k: 'plu', name: 'Surplus in 1489', ask: 'In 1489 Johannes Widmann wrote it to show a surplus, or extra, but not yet for adding.',
      says: 'Plus sign! A book from 1518 is the first known to use it for adding.' },
    { id: 'oughtred', k: 'tim', name: 'William Oughtred', ask: 'William Oughtred used it in his book on algebra in 1631.',
      says: 'Times sign! His book was called Clavis Mathematicae.' },
    { id: 'appendix1618', k: 'tim', name: 'A 1618 appendix', ask: 'Its first known use is in 1618, in some extra pages at the back of a book by John Napier.',
      says: 'Times sign! It is also called the dimension sign.' },
    { id: 'readasby', k: 'tim', name: 'Read as by', ask: 'Between two lengths it is read as by, as in a room 10 feet by 12 feet.',
      says: 'Times sign! It is also used in the names of some plants that are a cross of two kinds.' },
    { id: 'rahn', k: 'div', name: 'Johann Rahn', ask: 'Johann Rahn, a mathematician from Switzerland, put it in his book Teutsche Algebra in 1659.',
      says: 'Division sign! It is a short line with a dot above it and a dot below.' },
    { id: 'pointedpillar', k: 'div', name: 'A pointed pillar', ask: 'Its other name, obelus, comes from an old Greek word for a sharpened stick or a pointed pillar.',
      says: 'Division sign! In old hand-written books, a mark like it showed words that might be wrong.' },
    { id: 'minusnorway', k: 'div', name: 'A minus in Norway', ask: 'In Norway it has been used to mean take away, and in Denmark too, until fairly recently.',
      says: 'Division sign! A standard for writing maths now says to use a slash or a fraction bar for dividing instead.' }
  ];
  var RUN = 3.6, HOLD = 2.4;
  var QS = [
    { id: 'recq', q: 'Who invented the equals sign, in 1557?',
      opts: ['Robert Recorde', 'Isaac Newton', 'Ada Lovelace'], right: 0,
      why: 'Robert Recorde, a mathematician from Wales, invented the equals sign in 1557.' },
    { id: 'linesq', q: 'Why did Robert Recorde make the equals sign from two lines side by side?',
      opts: ['No two things can be more equal', 'They were quick to cut in wood', 'Two was his lucky number'], right: 0,
      why: 'Robert Recorde chose two lines side by side because, he wrote, no two things can be more equal.' },
    { id: 'etq', q: 'The plus sign began as a quick way to write which Latin word?',
      opts: ['Et, meaning and', 'Ex, meaning out', 'Ad, meaning to'], right: 0,
      why: 'The plus sign began as a quick way to write et, the Latin word for and.' },
    { id: 'widq', q: 'In 1489, what did Johannes Widmann use the plus sign to show?',
      opts: ['A surplus, or extra', 'The time of day', 'A place on a map'], right: 0,
      why: 'In 1489 Johannes Widmann used the plus sign to show a surplus, or extra, but not yet for adding.' },
    { id: 'timesq', q: 'Who used the times sign in his book on algebra in 1631?',
      opts: ['William Oughtred', 'Robert Recorde', 'Johann Rahn'], right: 0,
      why: 'William Oughtred used the times sign in his book on algebra, Clavis Mathematicae, in 1631.' },
    { id: 'byq', q: 'Between two lengths, as in the size of a room, how is the times sign read?',
      opts: ['By', 'And', 'Over'], right: 0,
      why: 'Between two lengths the times sign is read as by, as in a room 10 feet by 12 feet.' },
    { id: 'rahnq', q: 'In which year did Johann Rahn first use the division sign?',
      opts: ['1659', '1066', '1969'], right: 0,
      why: 'Johann Rahn first used the division sign in his book Teutsche Algebra, in 1659.' },
    { id: 'obelq', q: 'What is another name for the division sign?',
      opts: ['Obelus', 'Ampersand', 'Caret'], right: 0,
      why: 'The division sign is also called the obelus, from an old Greek word for a sharpened stick or a pointed pillar.' }
  ];
  GG.MATHSIGNS_FACTS = [
    'The equals sign was invented in 1557 by Robert Recorde, a mathematician from Wales, in his book The Whetstone of Witte.',
    'Robert Recorde made the equals sign from two lines side by side because, he wrote, no two things can be more equal.',
    'The first equals sign was much wider than the one we use today. Before it, people wrote out a word instead.',
    'After Robert Recorde\u2019s book, the equals sign was not printed again until 1618.',
    'The plus sign began as a quick way to write et, the Latin word for and. The sign & came from et as well.',
    'In 1489 Johannes Widmann wrote the plus and minus signs to show a surplus and a shortfall, not yet for adding and taking away.',
    'The times sign is also called the multiplication sign or the dimension sign.',
    'The first known use of the times sign is in 1618, in some extra pages at the back of a book by John Napier.',
    'William Oughtred used the times sign in his book on algebra, Clavis Mathematicae, in 1631.',
    'Between two lengths the times sign is read as by, as in a room 10 feet by 12 feet.',
    'Johann Rahn, a mathematician from Switzerland, first used the division sign in his book Teutsche Algebra in 1659.',
    'The division sign is also called the obelus. In Norway the same shape has been used to mean take away.'
  ];
  /* ---------- drawing helpers ---------- */
  var TAU = Math.PI * 2, GOLD = '#ffd84a', INK = '#2e3440';
  var PAPER = '#f6f0dc', PAPERD = '#e6dcc0', OLD = '#ecdcb4', OLDD = '#d4c08e', BROWN = '#8a6a4a', BROWND = '#6a4e34',
    RED = '#d8504a', BLUE = '#3a78c8', GREEN = '#3e9a5a', PURPLE = '#8a52b8', STONE = '#a8a49c', STONED = '#88847c', SKY = '#cfe6f6';
  /* each sign's own colour */
  var COL = { equ: BLUE, plu: RED, tim: GREEN, div: PURPLE };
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
  function words(c, txt, x, y, size, col, font) {
    c.font = (font || '800 ' + (size || 18) + 'px Nunito, sans-serif'); c.textAlign = 'center'; c.textBaseline = 'middle';
    c.fillStyle = col || INK; c.fillText(txt, x, y);
  }
  function box(c, txt, x, y, w) { c.fillStyle = '#ffffff'; c.fillRect(x - w / 2, y - 15, w, 30); words(c, txt, x, y, 18, INK); }
  /* a little steady wobble, the same each time, from a number */
  function jit(n) { var s = Math.sin(n * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); }
  function rr(c, x, y, w, h, r) {
    r = Math.min(r, w / 2, h / 2);
    c.beginPath(); c.moveTo(x + r, y); c.lineTo(x + w - r, y); c.quadraticCurveTo(x + w, y, x + w, y + r);
    c.lineTo(x + w, y + h - r); c.quadraticCurveTo(x + w, y + h, x + w - r, y + h); c.lineTo(x + r, y + h);
    c.quadraticCurveTo(x, y + h, x, y + h - r); c.lineTo(x, y + r); c.quadraticCurveTo(x, y, x + r, y); c.closePath();
  }
  /* the four signs, drawn as shapes: centred on (x, y), s big (s = 1 is
     about 20 px across), in the colour col */
  function bar(c, x, y, w, h, col) { c.fillStyle = col; rr(c, x - w / 2, y - h / 2, w, h, h / 2); c.fill(); }
  function equalsSign(c, x, y, s, col, wide) {
    var w = (wide || 20) * s, h = 3.6 * s;
    bar(c, x, y - 4 * s, w, h, col); bar(c, x, y + 4 * s, w, h, col);
  }
  function plusSign(c, x, y, s, col) { bar(c, x, y, 20 * s, 3.8 * s, col); bar(c, x, y, 3.8 * s, 20 * s, col); }
  function timesSign(c, x, y, s, col) {
    c.save(); c.translate(x, y); c.rotate(Math.PI / 4);
    bar(c, 0, 0, 18 * s, 3.6 * s, col); bar(c, 0, 0, 3.6 * s, 18 * s, col);
    c.restore();
  }
  function divisionSign(c, x, y, s, col) {
    bar(c, x, y, 20 * s, 3.6 * s, col);
    c.fillStyle = col; circ(c, x, y - 6.5 * s, 2.4 * s); circ(c, x, y + 6.5 * s, 2.4 * s);
  }
  function minusSign(c, x, y, s, col) { bar(c, x, y, 20 * s, 3.8 * s, col); }
  /* an old book lying open, its pages spread from x to x + w, h tall */
  function openBook(c, x, y, w, h, page) {
    c.fillStyle = BROWND; rr(c, x - 6, y - 4, w + 12, h + 10, 6); c.fill();
    c.fillStyle = page || OLD;
    c.beginPath(); c.moveTo(x, y + 4); c.quadraticCurveTo(x + w / 4, y - 4, x + w / 2, y + 4); c.lineTo(x + w / 2, y + h); c.quadraticCurveTo(x + w / 4, y + h - 6, x, y + h); c.closePath(); c.fill();
    c.beginPath(); c.moveTo(x + w / 2, y + 4); c.quadraticCurveTo(x + w * 3 / 4, y - 4, x + w, y + 4); c.lineTo(x + w, y + h); c.quadraticCurveTo(x + w * 3 / 4, y + h - 6, x + w / 2, y + h); c.closePath(); c.fill();
    nib(c, 'rgba(120,96,60,0.5)', 1.4); sline(c, x + w / 2, y + 4, x + w / 2, y + h);
  }
  /* faint lines of hand-writing across a page */
  function scribble(c, x, y, w, rows, gap, seed) {
    nib(c, 'rgba(90,70,50,0.45)', 1.6);
    for (var r = 0; r < rows; r++) {
      var yy = y + r * gap, xx = x, end = x + w * (0.75 + 0.25 * jit(seed + r));
      c.beginPath(); c.moveTo(xx, yy);
      while (xx < end) { xx += 4 + jit(seed + r * 7 + xx) * 5; c.lineTo(Math.min(xx, end), yy + (jit(xx + r) - 0.5) * 2.4); }
      c.stroke();
    }
  }
  /* a book closed, standing, its cover w by h, with its spine at the left */
  function closedBook(c, x, y, w, h, col) {
    c.fillStyle = OLD; c.fillRect(x + 4, y + 3, w - 4, h - 3);
    c.fillStyle = col; rr(c, x, y, w - 4, h, 4); c.fill();
    c.fillStyle = 'rgba(0,0,0,0.15)'; c.fillRect(x, y, 8, h);
  }
  /* a round pebble, r big */
  function pebble(c, x, y, r, n) {
    c.fillStyle = jit(n) > 0.5 ? STONE : STONED; ell(c, x, y, r, r * 0.72);
    c.fillStyle = 'rgba(255,255,255,0.3)'; ell(c, x - r * 0.3, y - r * 0.25, r * 0.35, r * 0.2);
  }
  /* a tall stone pillar with a pointed top, like an obelisk: its foot at
     (x, y), h tall */
  function pillar(c, x, y, h) {
    var bw = h * 0.13, tw = h * 0.085, cap = h * 0.1;
    c.fillStyle = '#d8c8a0'; c.beginPath(); c.moveTo(x - bw, y); c.lineTo(x - tw, y - h + cap); c.lineTo(x, y - h); c.lineTo(x + tw, y - h + cap); c.lineTo(x + bw, y); c.closePath(); c.fill();
    c.fillStyle = 'rgba(120,96,60,0.25)'; c.beginPath(); c.moveTo(x, y); c.lineTo(x, y - h); c.lineTo(x + tw, y - h + cap); c.lineTo(x + bw, y); c.closePath(); c.fill();
    c.fillStyle = '#b8a47a'; c.fillRect(x - bw - 6, y - 2, bw * 2 + 12, 8);
  }
  /* a floor tile, a square s across, its top left at (x, y) */
  function tile(c, x, y, s, col) {
    c.fillStyle = col; rr(c, x, y, s, s, 2); c.fill();
    c.fillStyle = 'rgba(255,255,255,0.25)'; c.fillRect(x + 2, y + 2, s - 4, 2);
  }
  /* ---------- the pictures on the left, painted once ---------- */
  function paintThing(c, id) {
    c.lineCap = 'round'; c.lineJoin = 'round';
    c.save(); c.beginPath(); c.rect(18, 54, 184, 248); c.clip();
    var i;
    backdrop(c, 18, 54, 184, 248, PAPER, PAPERD);
    if (id === 'recorde') {
      /* his old book lying open, with a long equals sign on its page */
      openBook(c, 30, 128, 160, 104);
      scribble(c, 40, 150, 60, 5, 14, 3);
      equalsSign(c, 150, 180, 1.4, INK, 44);
      scribble(c, 122, 214, 56, 1, 14, 9);
      box(c, '1557', 110, 92, 80);
      tag(c, 'Robert Recorde', 110, 282);
    } else if (id === 'nomoreequal') {
      /* two lines side by side, exactly the same length */
      equalsSign(c, 110, 150, 6, BLUE, 26);
      nib(c, 'rgba(46,52,64,0.35)', 1.4); c.setLineDash([4, 4]);
      sline(c, 32, 112, 32, 188); sline(c, 188, 112, 188, 188);
      c.setLineDash([]);
      box(c, 'just the same', 110, 226, 150);
      tag(c, 'no two more equal', 110, 282);
    } else if (id === 'widerfirst') {
      /* the very first, long and wide, and the one we write today */
      words(c, 'then', 110, 84, 18, INK);
      equalsSign(c, 110, 128, 2.2, INK, 76);
      words(c, 'now', 110, 178, 18, INK);
      equalsSign(c, 110, 216, 2.2, BLUE, 16);
      tag(c, 'wider at first', 110, 282);
    } else if (id === 'latinand') {
      /* the word et, and the plus sign that came from it */
      words(c, 'et', 64, 150, 0, INK, 'italic 700 64px Georgia, serif');
      plusSign(c, 156, 154, 2.6, RED);
      box(c, 'and', 110, 226, 80);
      tag(c, 'Latin for and', 110, 282);
    } else if (id === 'oresme') {
      /* an old hand-written page from the 1300s, with a plus sign in it */
      c.fillStyle = OLD; rr(c, 44, 70, 132, 180, 6); c.fill();
      c.fillStyle = 'rgba(160,130,80,0.25)'; c.fillRect(44, 70, 132, 10);
      scribble(c, 56, 96, 110, 3, 16, 5);
      scribble(c, 56, 144, 40, 1, 16, 21); plusSign(c, 112, 144, 0.8, RED); scribble(c, 126, 144, 40, 1, 16, 31);
      scribble(c, 56, 176, 110, 3, 16, 41);
      box(c, 'the 1300s', 110, 232, 110);
      tag(c, 'Nicole Oresme', 110, 282);
    } else if (id === 'surplus1489') {
      /* two piles of stones: one with some over, and one a little short */
      for (i = 0; i < 9; i++) { var row = i < 4 ? 0 : i < 7 ? 1 : 2, col = row === 0 ? i : row === 1 ? i - 4 : i - 7; pebble(c, 40 + col * 15 + row * 7.5, 214 - row * 11, 8, i); }
      for (i = 0; i < 5; i++) { var row2 = i < 3 ? 0 : 1, col2 = row2 === 0 ? i : i - 3; pebble(c, 138 + col2 * 15 + row2 * 7.5, 214 - row2 * 11, 8, i + 20); }
      plusSign(c, 64, 150, 1.4, RED); minusSign(c, 160, 150, 1.4, INK);
      box(c, '1489', 110, 92, 80);
      tag(c, 'a surplus in 1489', 110, 282);
    } else if (id === 'oughtred') {
      /* his book on algebra, with a times sign on its cover */
      closedBook(c, 60, 84, 100, 144, '#3e6a8a');
      timesSign(c, 108, 140, 2.6, '#ffffff');
      box(c, '1631', 108, 196, 80);
      tag(c, 'William Oughtred', 110, 282);
    } else if (id === 'appendix1618') {
      /* a book with some extra pages at the back, and a times sign on them */
      closedBook(c, 40, 92, 96, 140, '#7a4a3a');
      c.fillStyle = '#fbf6e8'; rr(c, 118, 104, 64, 116, 4); c.fill();
      nib(c, 'rgba(120,96,60,0.4)', 1.2); c.strokeRect(118, 104, 64, 116);
      timesSign(c, 150, 136, 1.2, GREEN);
      scribble(c, 126, 170, 48, 3, 14, 13);
      box(c, '1618', 110, 76, 80);
      tag(c, 'a 1618 appendix', 110, 282);
    } else if (id === 'readasby') {
      /* the floor of a room, seen from above, with a rug: 10 feet by 12 */
      c.fillStyle = '#e8d2a8'; c.fillRect(40, 108, 140, 116);
      c.fillStyle = 'rgba(200,120,90,0.35)'; rr(c, 66, 132, 88, 68, 10); c.fill();
      nib(c, BROWN, 4); c.strokeRect(40, 108, 140, 116);
      words(c, '12 feet', 110, 92, 16, INK);
      c.save(); c.translate(196, 166); c.rotate(Math.PI / 2); words(c, '10 feet', 0, 0, 16, INK); c.restore();
      timesSign(c, 110, 166, 1.6, GREEN);
      box(c, '10 by 12', 110, 246, 110);
      tag(c, 'read as by', 110, 282);
    } else if (id === 'rahn') {
      /* his book, with a division sign on its cover */
      closedBook(c, 60, 84, 100, 144, '#5a4a7a');
      divisionSign(c, 108, 140, 2.4, '#ffffff');
      box(c, '1659', 108, 196, 80);
      tag(c, 'Johann Rahn', 110, 282);
    } else if (id === 'pointedpillar') {
      /* a tall pointed stone pillar under the sky, and the sign named after it */
      backdrop(c, 18, 54, 184, 200, SKY, '#eef6fa');
      c.fillStyle = '#d8c89a'; c.fillRect(18, 254, 184, 48);
      pillar(c, 70, 254, 180);
      divisionSign(c, 152, 150, 2.2, PURPLE);
      box(c, 'obelus', 152, 212, 84);
      tag(c, 'a pointed pillar', 110, 282);
    } else if (id === 'minusnorway') {
      /* 7, the sign, 2, then 5: here the sign means take away */
      words(c, '7', 40, 150, 34, INK); divisionSign(c, 76, 150, 1.2, PURPLE); words(c, '2', 112, 150, 34, INK);
      equalsSign(c, 146, 150, 1.2, INK); words(c, '5', 180, 150, 34, INK);
      box(c, 'take away', 110, 214, 120);
      tag(c, 'a minus in Norway', 110, 282);
    }
    c.restore();
  }
  /* ---------- the board on the right: four windows, one for each ---------- */
  var BG = '#4a4466';
  var IX = { equ: 238, plu: 284, tim: 330, div: 376 }, IY = 86;
  var WX = { equ: 222, plu: 310, tim: 222, div: 310 }, WY = { equ: 140, plu: 140, tim: 206, div: 206 }, WW = 84, WH = 62;
  /* each window's go lasts 4 seconds; how far through it is, from 0 to 1 */
  function beat(t) { return (((+t || 0) % 4) + 4) % 4 / 4; }
  /* the long, wide first equals sign sliding in to today's size: how far,
     0 (as wide as the first) to 1 (as we write it now) */
  function narrowing(f) { var u = clamp(+f || 0, 0, 1); return ease(clamp((u - 0.15) / 0.55, 0, 1)); }
  /* the letters et turning into a plus sign: how far, 0 to 1 */
  function joining(f) { var u = clamp(+f || 0, 0, 1); return ease(clamp((u - 0.15) / 0.5, 0, 1)); }
  /* tiles laid in two rows of three by the times sign: how many are down,
     0 to 6 */
  function tiling(f) { var u = clamp(+f || 0, 0, 1); return Math.min(6, Math.floor(6 * clamp((u - 0.1) / 0.66, 0, 1) + 1e-9)); }
  /* six pebbles shared out fairly, three each: how far, 0 to 1 */
  function sharing(f) { var u = clamp(+f || 0, 0, 1); return ease(clamp((u - 0.2) / 0.5, 0, 1)); }
  function windowArt(c, k, x, y, t, lit) {
    c.save(); c.beginPath(); c.rect(x, y, WW, WH); c.clip();
    var f = lit ? beat(t) : 0.99, i;
    c.lineCap = 'round'; c.lineJoin = 'round';
    backdrop(c, x, y, WW, WH, PAPER, PAPERD);
    if (k === 'equ') {
      var n = lit ? narrowing(f) : 1, w = 74 - n * 50;
      equalsSign(c, x + WW / 2, y + WH / 2, 1.5, BLUE, w / 1.5);
    } else if (k === 'plu') {
      var j = lit ? joining(f) : 1;
      if (j < 1) { c.globalAlpha *= 1 - j; words(c, 'et', x + WW / 2, y + WH / 2 - 2, 0, INK, 'italic 700 34px Georgia, serif'); c.globalAlpha /= Math.max(0.001, 1 - j); }
      if (j > 0) { var a0 = c.globalAlpha; c.globalAlpha = a0 * j; plusSign(c, x + WW / 2, y + WH / 2, 0.6 + 0.8 * j, RED); c.globalAlpha = a0; }
    } else if (k === 'tim') {
      timesSign(c, x + 14, y + WH / 2, 0.8, GREEN);
      var tn = lit ? tiling(f) : 6;
      for (i = 0; i < tn; i++) tile(c, x + 30 + (i % 3) * 17, y + 14 + Math.floor(i / 3) * 18, 15, i % 2 ? '#e8a84a' : '#d8804a');
    } else {
      divisionSign(c, x + WW / 2, y + 12, 0.7, PURPLE);
      var s = lit ? sharing(f) : 1;
      c.fillStyle = 'rgba(138,106,74,0.3)'; rr(c, x + 6, y + 46, 32, 10, 4); c.fill(); rr(c, x + 46, y + 46, 32, 10, 4); c.fill();
      for (i = 0; i < 6; i++) {
        var sx = x + 12 + i * 12, sy = y + 30, side = i < 3 ? 0 : 1, ex = x + 12 + (i % 3) * 10 + side * 40, ey = y + 47;
        pebble(c, sx + (ex - sx) * s, sy + (ey - sy) * s, 5, i);
      }
    }
    c.restore();
  }
  var SAY = { equ: 'both sides the same', plu: 'more is added', tim: 'rows of the same', div: 'shared out fairly' };
  function board(c, C, e, t) {
    GG.dr.signs(c, SET, 'screen-mathsigns', BG, 0.6, function (e2) {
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

  /* the key at the side: each sign on a little round of paper */
  function sign(c, k, x, y) {
    c.save(); c.beginPath(); c.arc(x, y, 15, 0, TAU); c.clip();
    c.fillStyle = PAPER; c.fillRect(x - 15, y - 15, 30, 30);
    if (k === 'equ') equalsSign(c, x, y, 0.8, COL.equ);
    else if (k === 'plu') plusSign(c, x, y, 0.8, COL.plu);
    else if (k === 'tim') timesSign(c, x, y, 0.85, COL.tim);
    else divisionSign(c, x, y, 0.8, COL.div);
    c.restore();
  }
  function icon(c, id, x, y) {
    rect(c, BG, x - 16, y - 16, 32, 32);
    sign(c, id, x, y);
  }
  var effect = GG.dr.keyFx('Which sign is it?', KINDS, icon, [430, 156, 456, 528, 110, [140, 48, 44, 15, 'short', 1]]);

  /* ------------------------------------------------------------------ */
  var SET = GG.MathSigns = GG.dr.kit('mathsigns', CARDS, KINDS, QS, RUN, HOLD, PER_DAY), order = SET.order, cardOf = SET.cardOf, kindOf = SET.kindOf;
  SET.beat = beat; SET.narrowing = narrowing; SET.joining = joining; SET.tiling = tiling; SET.sharing = sharing;
  GG.pickTable(SET, {
    key: 'mathsigns', pre: 'yg', per: PER_DAY, order: order, qs: QS, facts: GG.MATHSIGNS_FACTS, next: 'nextCard',
    intro: 'The equals sign, the plus sign, the times sign and the division sign are four signs we use in sums, and each one has its own story.',
    q: 'Which sign is it?',
    run: 'Off to find out\u2026', more: 'And a question about the signs in sums:',
    at: 'the signs board'
  });
  GG.tableBase(SET, { label: ['SIGNS', 'signs board'], prompt: ['Tap to look at the signs board', 'Tap to look at today\u2019s signs cards'], spot: [378, -300, -1180, 14, true, 2], key: 'mathsigns', pre: 'yg', hint: 'Near here there is a signs board. Is each card about the equals sign, the plus sign, the times sign or the division sign?', wait: WAIT, qs: QS, cw: CW, ch: CH,
    /* a little board on a stand, with an equals sign and a plus sign on a sheet of paper. Painted once */
    sprite: [50, 54, function (c) {
      GG.dr.stand(c);
      c.fillStyle = BG; c.fillRect(-18, -50, 36, 34);
      c.fillStyle = PAPER; c.fillRect(-14, -47, 28, 28);
      equalsSign(c, -6, -33, 0.42, BLUE); plusSign(c, 6, -33, 0.42, RED);
    }], draw: ['yg-stage', GG.dr.scene(SET, 'screen-mathsigns', BG, '#f6f4ea', '#faf8f0', '#f6f4ea', paintThing, board, label, SAY), effect, cardOf, order, kindOf, RUN, HOLD, 508, true] });
})(window.GG = window.GG || {});
