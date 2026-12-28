/* Guin's Garden - v1.329: Egyptian, Babylonian, Maya or Hindu-Arabic?

   A numerals board: on the left of the card, a picture about one of four
   ways people have written numbers, like a lotus flower for a thousand,
   wedges pressed into clay, a shell for zero or the nine signs that came
   from India; on the right, four windows, one for each, showing seven its
   own way, where the card's one lights up in gold and counts from one to
   nine. Each day three cards come up, one at a time, out of twelve, and
   she says which way of writing numbers the card is about. The garden has
   a Roman numeral board and a place value board; this one is about four
   other systems, three of them very old, and the one we use. Every fact
   was checked (December 2026):
   - Cynthia J. Huffman, "An Ancient Egyptian Mathematical Photo Album -
     Hieroglyph Numerals and More" (Mathematical Association of America,
     Convergence): a stroke or tally mark for 1, the hobble for 10, the
     coil of rope for 100, the lotus flower for 1000, the bent finger for
     10,000, a tadpole for 100,000 and the god Heh for one million.
   - MacTutor History of Mathematics (University of St Andrews), "Egyptian
     numerals": a base 10 system of hieroglyphs, from around 3000 BC;
     additive, with symbols repeated, not positional.
   - MacTutor, "Babylonian numerals": a base 60 positional system needing
     only two symbols, a unit and a ten, for the 59 numbers in each place;
     at first no zero for an empty place, and later Babylonian
     civilisations invented a symbol to show one.
   - Institute for the Study of the Ancient World, New York University,
     "Before Pythagoras" (exhibition pamphlet): counting in groups of 60
     "has come down to us in the form of our division of hours (and angular
     degrees) into 60 minutes and 3600 seconds"; clay tablets the main
     writing medium in Mesopotamia; the stylus a reed with a bevelled end;
     cuneiform from the Latin for "wedge shaped".
   - MacTutor, "Mayan mathematics": a base twenty system; in the merchants'
     system a dot for one and a horizontal bar for five; zero "denoted by a
     shell for reasons we cannot explain"; a date at Palenque with a zero in
     it, 603 AD; the Dresden Codex, an astronomy text whose surviving copy
     was made around the eleventh century.
   - MacTutor, "The Arabic numeral system": in 662 AD the bishop Severus
     Sebokht wrote that the Indians' computation "is done by means of nine
     signs"; the Codex Vigilanus, copied by a monk in Spain in 976, the
     first surviving European document with them; Fibonacci's Liber abaci,
     published in Pisa in 1202, after he learned "the art of the Indians'
     nine symbols" at Bugia, where his father ran a customs post.
   Sparkles: 1 for each day's three, 1 more when all three were right, and
   1 for each of eight questions answered (one a day, after the three).
   Saved: Save.data.numerals = { days, right (days with all three right),
   best, day, got (that day's answers: card id -> kind id), gotDay, q,
   qDay, qId, hinted }. */
(function (GG) {
  'use strict';
  var label = GG.dr.pillFn('rgba(40,32,22,0.84)');
  var rect = GG.dr.rect, nib = GG.dr.nib, sline = GG.dr.sline;
  var clamp = GG.dr.clamp, ease = GG.dr.ease, circ = GG.dr.circ, ell = GG.dr.ell;
  var WAIT = 7725;
  var CW = 600, CH = 400;
  var PER_DAY = 3;
  var KINDS = [
    { id: 'egypt', name: 'Egyptian', short: 'Egyptian', secret: 'Base ten pictures' },
    { id: 'babylon', name: 'Babylonian', short: 'Babylonian', secret: 'Base sixty' },
    { id: 'maya', name: 'Maya', short: 'Maya', secret: 'Base twenty' },
    { id: 'hindu', name: 'Hindu-Arabic', short: 'Hindu-Arabic', secret: 'The digits we use' }
  ];
  var CARDS = [
    { id: 'lotus', k: 'egypt', name: 'A lotus for 1,000', ask: 'It wrote a thousand as a lotus flower, a hundred as a coil of rope and one as a single stroke.',
      says: 'Egyptian! Its signs go back to around 3000 BC.' },
    { id: 'tadpole', k: 'egypt', name: 'Tadpole: 100,000', ask: 'A tadpole stood for a hundred thousand, and a god with his arms raised up for a million.',
      says: 'Egyptian! The god was called Heh.' },
    { id: 'added', k: 'egypt', name: 'Signs added up', ask: 'It had no place value: to write 300, you drew the sign for a hundred three times.',
      says: 'Egyptian! You just added up all the signs.' },
    { id: 'sixty', k: 'babylon', name: 'Groups of sixty', ask: 'It counted in groups of 60, and that is why an hour has 60 minutes and 3,600 seconds today.',
      says: 'Babylonian! A degree of angle has 60 minutes too.' },
    { id: 'clay', k: 'babylon', name: 'Pressed into clay', ask: 'Scribes pressed its numbers into wet clay tablets with the cut end of a reed.',
      says: 'Babylonian! The writing is called cuneiform, meaning wedge shaped.' },
    { id: 'twosigns', k: 'babylon', name: 'Just two signs', ask: 'It needed only two signs, one for a unit and one for ten, to write any number at all.',
      says: 'Babylonian! Each place could hold any number up to 59.' },
    { id: 'dots', k: 'maya', name: 'Dots and bars', ask: 'It wrote one as a dot and five as a bar, so seven was a bar with two dots.',
      says: 'Maya! The Maya counted in twenties.' },
    { id: 'shell', k: 'maya', name: 'A shell for zero', ask: 'Its zero was drawn as a shell, and nobody can explain why.',
      says: 'Maya! A date carved at Palenque in 603 AD has a zero in it.' },
    { id: 'codex', k: 'maya', name: 'Counting in twenties', ask: 'It counted in twenties, and a book of star tables written with it, the Dresden Codex, survives.',
      says: 'Maya! The copy we have was made around the eleventh century.' },
    { id: 'nine', k: 'hindu', name: 'Nine signs, 662', ask: 'In 662, a bishop called Severus Sebokht wrote that the people of India did their sums with nine signs.',
      says: 'Hindu-Arabic! These are the numbers we use today.' },
    { id: 'monk', k: 'hindu', name: 'A monk in Spain', ask: 'The oldest European book known to use it was copied by a monk in Spain, in the year 976.',
      says: 'Hindu-Arabic! The book is called the Codex Vigilanus.' },
    { id: 'fib', k: 'hindu', name: 'Fibonacci, 1202', ask: 'A man from Pisa called Fibonacci learned it where his father worked, and wrote a book about it in 1202.',
      says: 'Hindu-Arabic! His book was called Liber abaci.' }
  ];
  var RUN = 3.6, HOLD = 2.4;
  var QS = [
    { id: 'base', q: 'What did the Babylonians count in groups of?',
      opts: ['Sixty', 'Ten', 'Two'], right: 0,
      why: 'The Babylonians counted in groups of 60.' },
    { id: 'lotus', q: 'What did the Egyptians draw for one thousand?',
      opts: ['A lotus flower', 'A tadpole', 'A coil of rope'], right: 0,
      why: 'A lotus flower stood for 1,000. A coil of rope was 100, and a tadpole 100,000.' },
    { id: 'zero', q: 'What did the Maya draw for zero?',
      opts: ['A shell', 'A crescent moon', 'A flower'], right: 0,
      why: 'The Maya drew zero as a shell.' },
    { id: 'five', q: 'What did the Maya draw for five?',
      opts: ['A bar', 'A dot', 'A circle with a cross'], right: 0,
      why: 'Five was a bar, and one was a dot.' },
    { id: 'hour', q: 'Why does an hour have 60 minutes?',
      opts: ['The Babylonians counted in sixties', 'Clocks were first made with 60 gears', 'It is how many breaths you take'], right: 0,
      why: 'Counting in groups of 60 came down to us from the Babylonians.' },
    { id: 'clay', q: 'What did Babylonian scribes write their numbers on?',
      opts: ['Clay tablets', 'Sheets of paper', 'Panes of glass'], right: 0,
      why: 'They pressed their numbers into clay tablets with a reed.' },
    { id: 'fib', q: 'In what year did Fibonacci write his book Liber abaci?',
      opts: ['1202', '2002', '202'], right: 0,
      why: 'Fibonacci wrote Liber abaci in Pisa in 1202.' },
    { id: 'three', q: 'How did the Egyptians write 300?',
      opts: ['The sign for 100, three times', 'A 3 and two zeros', 'Three lotus flowers'], right: 0,
      why: 'Egyptian numbers had no place value, so 300 was the sign for 100 three times.' }
  ];
  GG.NUMERALS_FACTS = [
    'The ancient Egyptians counted in tens, with a picture for each: a stroke for 1, a hobble for 10, a coil of rope for 100 and a lotus flower for 1,000.',
    'Egyptian numerals had a bent finger for 10,000, a tadpole for 100,000 and the god Heh for a million.',
    'Egyptian hieroglyph numbers had no place value: to write 300, you drew the coil of rope three times. The hieroglyphs go back to around 3000 BC.',
    'Babylonian scribes counted in groups of 60. It has come down to us in the 60 minutes and 3,600 seconds of an hour, and the minutes of a degree.',
    'Clay tablets were the main writing material in Mesopotamia. Scribes pressed signs into the clay with a reed, so the writing is called cuneiform, from the Latin for wedge shaped.',
    'The Babylonians needed only two signs, one for a unit and one for ten, to write any number, as each place held any number up to 59.',
    'For a long time Babylonian numbers had no zero, so an empty place was hard to show. Later Babylonian scribes made a sign for an empty place.',
    'The Maya counted in twenties. In one way of writing numbers, a dot stood for one and a bar for five.',
    'The Maya drew zero as a shell, and nobody can explain why. A date carved at Palenque in 603 AD has a zero in it.',
    'The Dresden Codex, a Maya book of astronomy, still survives. The copy we have was made around the eleventh century.',
    'The numbers we use came from India. In 662, a bishop called Severus Sebokht wrote that the people of India did their sums with nine signs.',
    'The oldest known European book with these numbers, the Codex Vigilanus, was copied by a monk in Spain in 976.',
    'In 1202 Leonardo of Pisa, called Fibonacci, wrote Liber abaci, about the nine signs of the Indians, which he learned at Bugia, where his father ran a customs post.'
  ];

  /* ---------- drawing helpers ---------- */
  var TAU = Math.PI * 2, GOLD = '#ffd84a', STONE = '#e8d8b0', INK = '#2a6a9a', CLAY = '#c8a070', CLAY2 = '#8a6440', PAGE = '#f4ecd8', MAYA = '#2a2a2a';
  function poly(c, P) { c.beginPath(); c.moveTo(P[0], P[1]); for (var i = 2; i < P.length; i += 2) c.lineTo(P[i], P[i + 1]); c.closePath(); c.fill(); }
  function tag(c, txt, x, y) {
    c.font = '800 15px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
    var w = c.measureText(txt).width + 14;
    c.fillStyle = 'rgba(255,255,255,0.92)'; c.fillRect(x - w / 2, y - 12, w, 24);
    c.fillStyle = '#2a2016'; c.fillText(txt, x, y);
  }
  /* Egyptian signs, s times their own size (s 1 is about 30 px tall) */
  function stroke1(c, x, y, s) { nib(c, INK, 3 * s); sline(c, x, y - 14 * s, x, y + 14 * s); }
  function hobble(c, x, y, s) { nib(c, INK, 3 * s); c.beginPath(); c.moveTo(x - 9 * s, y + 14 * s); c.lineTo(x - 9 * s, y - 4 * s); c.quadraticCurveTo(x, y - 18 * s, x + 9 * s, y - 4 * s); c.lineTo(x + 9 * s, y + 14 * s); c.stroke(); }
  function rope(c, x, y, s) {
    nib(c, INK, 3 * s); c.beginPath();
    for (var a = 0; a < Math.PI * 5; a += 0.2) { var r = 2 * s + a * 1.6 * s, px = x + Math.cos(a) * r, py = y + Math.sin(a) * r; if (a === 0) c.moveTo(px, py); else c.lineTo(px, py); }
    c.stroke(); sline(c, x + 10 * s, y - 6 * s, x + 12 * s, y - 16 * s);
  }
  function lotus(c, x, y, s) {
    nib(c, INK, 3 * s); sline(c, x, y + 16 * s, x, y - 2 * s); c.beginPath(); c.moveTo(x - 6 * s, y + 16 * s); c.lineTo(x + 6 * s, y + 16 * s); c.stroke();
    c.fillStyle = INK; c.beginPath(); c.moveTo(x, y - 2 * s); c.quadraticCurveTo(x - 12 * s, y - 8 * s, x - 7 * s, y - 18 * s); c.quadraticCurveTo(x, y - 10 * s, x, y - 18 * s); c.quadraticCurveTo(x, y - 10 * s, x + 7 * s, y - 18 * s); c.quadraticCurveTo(x + 12 * s, y - 8 * s, x, y - 2 * s); c.fill();
  }
  function tadpole(c, x, y, s) {
    c.fillStyle = INK; ell(c, x - 4 * s, y, 8 * s, 6 * s);
    nib(c, INK, 3 * s); c.beginPath(); c.moveTo(x + 3 * s, y); c.quadraticCurveTo(x + 10 * s, y - 6 * s, x + 16 * s, y + 2 * s); c.stroke();
    c.fillStyle = '#ffffff'; circ(c, x - 8 * s, y - 2 * s, 1.6 * s);
  }
  function heh(c, x, y, s) {
    c.fillStyle = INK; circ(c, x, y - 12 * s, 5 * s);
    nib(c, INK, 3.4 * s); sline(c, x, y - 7 * s, x, y + 8 * s); sline(c, x, y + 8 * s, x - 8 * s, y + 16 * s); sline(c, x - 8 * s, y + 16 * s, x + 6 * s, y + 16 * s);
    sline(c, x, y - 4 * s, x - 10 * s, y - 10 * s); sline(c, x - 10 * s, y - 10 * s, x - 10 * s, y - 20 * s);
    sline(c, x, y - 4 * s, x + 10 * s, y - 10 * s); sline(c, x + 10 * s, y - 10 * s, x + 10 * s, y - 20 * s);
  }
  /* Babylonian signs: the unit, an upright wedge, and the ten, a wedge on its side */
  function unitW(c, x, y, s, col) { c.fillStyle = col || CLAY2; poly(c, [x - 5 * s, y - 10 * s, x + 5 * s, y - 10 * s, x, y - 4 * s]); nib(c, col || CLAY2, 2.4 * s); sline(c, x, y - 6 * s, x, y + 10 * s); }
  function tenW(c, x, y, s, col) { c.fillStyle = col || CLAY2; poly(c, [x - 8 * s, y, x + 6 * s, y - 8 * s, x + 2 * s, y]); poly(c, [x - 8 * s, y, x + 6 * s, y + 8 * s, x + 2 * s, y]); }
  /* Maya signs: a dot for one, a bar for five, a shell for zero */
  function mayaNum(c, n, x, y, s, col) {
    c.fillStyle = col || MAYA;
    var bars = Math.floor(n / 5), dots = n % 5, i;
    for (i = 0; i < bars; i++) c.fillRect(x - 16 * s, y - i * 8 * s - 5 * s, 32 * s, 5 * s);
    var dy = y - bars * 8 * s - 4 * s;
    for (i = 0; i < dots; i++) circ(c, x + (i - (dots - 1) / 2) * 8 * s, dy, 2.8 * s);
  }
  function shell(c, x, y, s) {
    c.fillStyle = '#f4f0e4'; ell(c, x, y, 18 * s, 10 * s);
    nib(c, MAYA, 2 * s); c.beginPath(); c.ellipse(x, y, 18 * s, 10 * s, 0, 0, TAU); c.stroke();
    sline(c, x - 12 * s, y, x + 12 * s, y); sline(c, x - 8 * s, y - 6 * s, x - 4 * s, y + 6 * s); sline(c, x + 2 * s, y - 7 * s, x + 6 * s, y + 7 * s);
  }
  function digits(c, txt, x, y, px, col) { c.font = '900 ' + px + 'px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = col || '#3a2a1a'; c.fillText(txt, x, y); }

  /* ---------- the pictures on the left, painted once ---------- */
  var LOOK = { lotus: STONE, tadpole: STONE, added: STONE, sixty: '#dfe8f0', clay: '#e8dcc8', twosigns: CLAY, dots: '#d8e8c8', shell: '#d8e8c8', codex: '#d8e8c8', nine: PAGE, monk: '#e8dcc8', fib: PAGE };
  function paintThing(c, id) {
    c.lineCap = 'round'; c.lineJoin = 'round';
    c.save(); c.beginPath(); c.rect(18, 54, 184, 248); c.clip();
    c.fillStyle = LOOK[id]; c.fillRect(18, 54, 184, 248);
    var i, x, y;
    if (id === 'lotus') {
      lotus(c, 58, 170, 2); rope(c, 160, 176, 1.25); stroke1(c, 106, 180, 0.9);
      digits(c, '1,000', 58, 228, 20, '#5a4a2a'); digits(c, '1', 106, 228, 20, '#5a4a2a'); digits(c, '100', 160, 228, 20, '#5a4a2a');
      tag(c, 'flower and rope', 110, 84);
    } else if (id === 'tadpole') {
      tadpole(c, 62, 170, 2); heh(c, 152, 176, 1.7);
      digits(c, '100,000', 62, 236, 18, '#5a4a2a'); digits(c, '1,000,000', 150, 236, 16, '#5a4a2a');
      tag(c, 'a god for a million', 110, 84);
    } else if (id === 'added') {
      for (i = 0; i < 3; i++) rope(c, 52 + i * 58, 176, 1.4);
      digits(c, '100 + 100 + 100', 110, 236, 18, '#5a4a2a');
      tag(c, 'it makes 300', 110, 84);
    } else if (id === 'sixty') {
      c.fillStyle = '#ffffff'; circ(c, 110, 182, 70);
      nib(c, '#3a3a3a', 3); c.beginPath(); c.arc(110, 182, 70, 0, TAU); c.stroke();
      for (i = 0; i < 60; i++) { var a = i / 60 * TAU, r1 = i % 5 ? 62 : 56; nib(c, '#3a3a3a', i % 5 ? 1.2 : 2.6); sline(c, 110 + Math.cos(a) * r1, 182 + Math.sin(a) * r1, 110 + Math.cos(a) * 67, 182 + Math.sin(a) * 67); }
      nib(c, '#3a3a3a', 4); sline(c, 110, 182, 110, 136); nib(c, '#c83a2a', 2); sline(c, 110, 182, 150, 196);
      tag(c, '60 minutes', 110, 282);
    } else if (id === 'clay') {
      c.fillStyle = CLAY; c.beginPath(); GG.roundRect(c, 40, 100, 120, 160, 14); c.fill();
      for (i = 0; i < 12; i++) { x = 58 + (i % 4) * 26; y = 130 + Math.floor(i / 4) * 40; if (i % 3 === 1) tenW(c, x, y, 1); else unitW(c, x, y, 1); }
      /* the reed, its end cut on a slant */
      c.fillStyle = '#b8a060'; poly(c, [168, 90, 178, 86, 196, 220, 186, 226]);
      c.fillStyle = '#8a7a40'; poly(c, [186, 226, 196, 220, 194, 236]);
      tag(c, 'a reed in wet clay', 110, 282);
    } else if (id === 'twosigns') {
      unitW(c, 70, 180, 3, '#5a3a1e'); tenW(c, 150, 180, 3, '#5a3a1e');
      digits(c, '1', 70, 250, 26, '#2a1a0e'); digits(c, '10', 150, 250, 26, '#2a1a0e');
      tag(c, 'one and ten', 110, 84);
    } else if (id === 'dots') {
      mayaNum(c, 7, 110, 210, 2.4);
      digits(c, '= 7', 110, 252, 26, '#2a3a1a');
      tag(c, 'a bar and two dots', 110, 84);
    } else if (id === 'shell') {
      shell(c, 110, 180, 3);
      digits(c, '0', 110, 252, 30, '#2a3a1a');
      tag(c, 'nobody knows why', 110, 84);
    } else if (id === 'codex') {
      /* a folded book of bark paper, its pages painted with numbers */
      for (i = 0; i < 3; i++) {
        x = 34 + i * 52; c.fillStyle = i % 2 ? '#f0e6cc' : '#e8dcbc'; c.fillRect(x, 100, 50, 170);
        c.fillStyle = '#c84a3a'; c.fillRect(x + 4, 104, 42, 6);
        mayaNum(c, [13, 8, 19][i], x + 25, 170, 0.7); mayaNum(c, [4, 11, 6][i], x + 25, 240, 0.7);
      }
      tag(c, 'the Dresden Codex', 110, 84);
    } else if (id === 'nine') {
      c.fillStyle = '#ffffff'; c.fillRect(30, 110, 160, 130);
      for (i = 1; i <= 9; i++) digits(c, String(i), 52 + ((i - 1) % 3) * 58, 134 + Math.floor((i - 1) / 3) * 40, 30, INK);
      tag(c, 'nine signs, in 662', 110, 282);
    } else if (id === 'monk') {
      /* a page of an old book, written by hand, with the numbers along it */
      c.fillStyle = PAGE; c.fillRect(34, 96, 152, 176);
      nib(c, '#8a6a4a', 2); c.strokeRect(34, 96, 152, 176);
      nib(c, '#b0a080', 1.5); for (i = 0; i < 4; i++) sline(c, 48, 116 + i * 14, 172, 116 + i * 14);
      digits(c, '9 8 7 6 5', 110, 192, 24, '#7a2a2a'); digits(c, '4 3 2 1', 110, 228, 24, '#7a2a2a');
      tag(c, 'Spain, 976', 110, 286);
    } else if (id === 'fib') {
      c.fillStyle = '#8a3a2a'; c.fillRect(44, 100, 132, 166);
      c.fillStyle = PAGE; c.fillRect(52, 108, 116, 150);
      digits(c, 'Liber', 110, 140, 20, '#3a2a1a'); digits(c, 'abaci', 110, 166, 20, '#3a2a1a');
      digits(c, '1202', 110, 214, 30, '#7a2a2a');
      tag(c, 'written in Pisa', 110, 84);
    }
    c.restore();
  }

  /* ---------- the board on the right: four windows, one for each ---------- */
  var BG = '#28201a';
  var IX = { egypt: 238, babylon: 284, maya: 330, hindu: 376 }, IY = 86;
  var WX = { egypt: 222, babylon: 310, maya: 222, hindu: 310 }, WY = { egypt: 140, babylon: 140, maya: 206, hindu: 206 }, WW = 84, WH = 62;
  var WBG = { egypt: STONE, babylon: CLAY, maya: '#d8e8c8', hindu: PAGE };
  /* each window writes one number its own way: seven while it rests, and
     counting from one to nine while it is lit */
  function windowArt(c, k, x, y, t, lit) {
    c.save(); c.beginPath(); c.rect(x, y, WW, WH); c.clip();
    c.fillStyle = WBG[k]; c.fillRect(x, y, WW, WH);
    var n = lit ? 1 + Math.floor(t * 1.2) % 9 : 7, i, cx = x + WW / 2, cy = y + WH / 2;
    if (k === 'egypt') {
      /* strokes in rows, up to five a row */
      var r1 = Math.min(n, 5), r2 = n - r1;
      for (i = 0; i < r1; i++) stroke1(c, cx + (i - (r1 - 1) / 2) * 11, cy - (r2 ? 12 : 0), 0.6);
      for (i = 0; i < r2; i++) stroke1(c, cx + (i - (r2 - 1) / 2) * 11, cy + 12, 0.6);
    } else if (k === 'babylon') {
      for (i = 0; i < n; i++) unitW(c, cx + ((i % 3) - 1) * 14, y + 16 + Math.floor(i / 3) * 18, 0.7);
    } else if (k === 'maya') {
      mayaNum(c, n, cx, cy + 14, 1);
    } else {
      digits(c, String(n), cx, cy + 2, 40, '#3a2a1a');
    }
    c.restore();
  }
  function board(c, C, e, t) {
    GG.dr.signs(c, SET, 'screen-numerals', BG, 0.6, function (e2) {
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
    c.fillStyle = '#f6efe6'; c.fillText(kindOf(k).name, 308, 122);
    c.globalAlpha = 1;
  }
  var SAY = { egypt: 'strokes, ropes, flowers', babylon: 'wedges in clay', maya: 'dots, bars and a shell', hindu: 'ten digits, 0 to 9' };

  /* the key at the side: a little sign of each */
  function sign(c, k, x, y) {
    c.fillStyle = WBG[k]; circ(c, x, y, 15);
    c.save(); c.beginPath(); c.arc(x, y, 14, 0, TAU); c.clip();
    if (k === 'egypt') lotus(c, x, y + 2, 0.7);
    else if (k === 'babylon') { unitW(c, x - 5, y + 1, 0.8); tenW(c, x + 6, y + 1, 0.7); }
    else if (k === 'maya') mayaNum(c, 7, x, y + 6, 0.55);
    else digits(c, '7', x, y + 1, 20, '#3a2a1a');
    c.restore();
  }
  function icon(c, id, x, y) {
    rect(c, BG, x - 16, y - 16, 32, 32);
    sign(c, id, x, y);
  }
  var effect = GG.dr.keyFx('Which one?', KINDS, icon, [430, 156, 456, 528, 110, [140, 48, 44, 15, 'name', 1]]);

  /* ------------------------------------------------------------------ */
  var SET = GG.Numerals = GG.dr.kit('numerals', CARDS, KINDS, QS, RUN, HOLD, PER_DAY), order = SET.order, cardOf = SET.cardOf, kindOf = SET.kindOf;
  GG.pickTable(SET, {
    key: 'numerals', pre: 'dz', per: PER_DAY, order: order, qs: QS, facts: GG.NUMERALS_FACTS, next: 'nextCard',
    intro: 'Here are four ways people have written numbers: three from long ago, and the one we use today.',
    q: 'Which way of writing numbers is the card about?',
    run: 'Off to look\u2026', more: 'And a question about numerals:',
    at: 'the numerals board'
  });
  GG.tableBase(SET, { label: ['NUMERALS', 'numerals board'], prompt: ['Tap to look at old ways of writing numbers', 'Tap to look at today\u2019s numerals cards'], spot: [256, -1180, 300, 14, true, 2], key: 'numerals', pre: 'dz', hint: 'Near here there is a numerals board. Is each card about Egyptian, Babylonian, Maya or Hindu-Arabic numbers?', wait: WAIT, qs: QS, cw: CW, ch: CH,
    /* a little board on a stand, with a lotus on it. Painted once */
    sprite: [50, 54, function (c) {
      GG.dr.stand(c);
      c.fillStyle = STONE; c.fillRect(-18, -46, 36, 30);
      lotus(c, 0, -31, 0.7);
    }], draw: ['dz-stage', GG.dr.scene(SET, 'screen-numerals', BG, '#f6efe6', '#faf6f0', '#f6efe6', paintThing, board, label, SAY), effect, cardOf, order, kindOf, RUN, HOLD, 508, true] });

  /* ---------- v1.329.1: any number written the old ways ----------
     For her notebook's garden in numbers: her days in the garden in Roman
     numerals, and drawn in Egyptian, Babylonian and Maya numbers. */
  var ROM = [[1000, 'M'], [900, 'CM'], [500, 'D'], [400, 'CD'], [100, 'C'], [90, 'XC'], [50, 'L'], [40, 'XL'], [10, 'X'], [9, 'IX'], [5, 'V'], [4, 'IV'], [1, 'I']];
  /* Roman numerals, from 1 to 3,999 ('' for any other number) */
  SET.roman = function (n) {
    n = Math.floor(n); if (!(n >= 1 && n <= 3999)) return '';
    var out = '';
    for (var i = 0; i < ROM.length; i++) while (n >= ROM[i][0]) { out += ROM[i][1]; n -= ROM[i][0]; }
    return out;
  };
  /* how many of each Egyptian sign, from the lotus (1,000) down to the
     stroke (1): [lotuses, ropes, hobbles, strokes], for 1 to 9,999 */
  SET.egyptCount = function (n) { n = Math.floor(n); return [Math.floor(n / 1000) % 10, Math.floor(n / 100) % 10, Math.floor(n / 10) % 10, n % 10]; };
  /* the places of a number counted in groups of b (60 or 20), biggest first */
  SET.places = function (n, b) { n = Math.floor(n); var out = []; do { out.unshift(n % b); n = Math.floor(n / b); } while (n > 0); return out; };
  var EG = [lotus, rope, hobble, stroke1], EGW = [28, 58, 24, 10], EGH = [38, 58, 34, 32];   // each sign's width and height at its own size
  function egyptWay(c, n, x, y, w, h) {
    /* each kind of sign in lines of up to five, the biggest first */
    var G = SET.egyptCount(n), lines = [], i, j, k;
    for (i = 0; i < 4; i++) for (k = G[i]; k > 0; k -= 5) lines.push([EG[i], Math.min(5, k), EGW[i], EGH[i]]);
    var wide = 0, tall = 0;
    lines.forEach(function (L) { if (L[1] * L[2] > wide) wide = L[1] * L[2]; tall += L[3]; });
    var s = Math.min(0.5, (h - 4) / tall, (w - 6) / wide), ly = y + (h - tall * s) / 2;
    for (i = 0; i < lines.length; i++) {
      var L = lines[i], cy = ly + L[3] * s / 2;
      for (j = 0; j < L[1]; j++) L[0](c, x + w / 2 + (j - (L[1] - 1) / 2) * L[2] * s, cy, s);
      ly += L[3] * s;
    }
  }
  function babylonWay(c, n, x, y, w, h) {
    var P = SET.places(n, 60), widths = [], total = 0, i, j;
    for (i = 0; i < P.length; i++) { var t = Math.floor(P[i] / 10), u = P[i] % 10, wd = Math.ceil(t / 3) * 16 + Math.ceil(u / 3) * 12 + 4; widths.push(wd); total += wd + (i ? 14 : 0); }
    var s = Math.min(0.8, (w - 8) / total, (h - 6) / 66), px = x + (w - total * s) / 2, cy = y + h / 2;
    for (i = 0; i < P.length; i++) {
      if (i) px += 14 * s;
      var tn = Math.floor(P[i] / 10), un = P[i] % 10, qx = px;
      for (j = 0; j < tn; j++) tenW(c, qx + (Math.floor(j / 3) * 16 + 9) * s, cy + ((j % 3) - 1) * 20 * s, s);
      qx += Math.ceil(tn / 3) * 16 * s;
      for (j = 0; j < un; j++) unitW(c, qx + (Math.floor(j / 3) * 12 + 7) * s, cy + ((j % 3) - 1) * 20 * s, s);
      px += widths[i] * s;
    }
  }
  function mayaWay(c, n, x, y, w, h) {
    var P = SET.places(n, 20), hs = [], total = 0, i;
    for (i = 0; i < P.length; i++) { var hh = P[i] ? Math.floor(P[i] / 5) * 8 + (P[i] % 5 ? 8 : 0) : 12; hs.push(hh); total += hh + (i ? 16 : 0); }
    var s = Math.min(1, (h - 6) / total, (w - 8) / 36), py = y + (h - total * s) / 2;
    for (i = 0; i < P.length; i++) {
      if (i) py += 16 * s;
      if (P[i]) mayaNum(c, P[i], x + w / 2, py + hs[i] * s, s);
      else shell(c, x + w / 2, py + 6 * s, s * 0.6);
      py += hs[i] * s;
    }
  }
  /* the three drawings side by side, each with its name over it, in a
     canvas wd by ht (css px); only for 1 to 9,999 */
  SET.paintWays = function (c, n, wd, ht) {
    if (!(n >= 1 && n <= 9999)) return false;
    c.lineCap = 'round'; c.lineJoin = 'round';
    var cw = wd / 3, names = ['Egyptian', 'Babylonian', 'Maya'], fns = [egyptWay, babylonWay, mayaWay], bgs = [STONE, CLAY, '#d8e8c8'];
    for (var i = 0; i < 3; i++) {
      var x = i * cw + 3;
      c.fillStyle = bgs[i]; c.beginPath(); GG.roundRect(c, x, 0, cw - 6, ht, 8); c.fill();
      c.font = '800 15px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = '#3a2a1a';
      c.fillText(names[i], x + (cw - 6) / 2, 14);
      fns[i](c, n, x + 2, 28, cw - 10, ht - 32);
    }
    return true;
  };
})(window.GG = window.GG || {});
