/* Guin's Garden - v1.349: Abacus, Napier’s rods, slide rule or calculator?

   A counting tools board: on the left of the card, a picture about one of
   four tools people have used to work out sums, from the oldest to the
   newest: the abacus (beads, pebbles or discs slid along rods, wires or
   lines), Napier's rods (sticks with a number's times table down each),
   the slide rule (scales that slide past each other) or the electronic
   calculator; on the right, four windows, one for each, where the card's
   one lights up in gold and comes to life. Each day three cards come up,
   one at a time, out of twelve, and she says which tool it is. The number
   boards have numerals, place value and the four operations, but nothing
   on the tools for working them out. Checked (December 2026):
   - Smithsonian National Museum of American History, "The Abacus and the
     Numeral Frame": a computing device on which counters (beads, pebbles
     or flat discs) slide along rods, wires or lines; it may have begun in
     the Middle East before the time of Christ; early users moved small
     stones called calculi along lines drawn in stone or sand; merchants in
     medieval and Renaissance Europe moved counters along lines on a table,
     which is where a shop's counter got its name; special abaci were made
     for blind users in Japan and in the United States; it has now been
     largely superseded by the electronic calculator. Its objects: a
     soroban (one bead above the crosspiece and four below on each rod), a
     suan pan (two above and five below), and a Russian abacus made in
     Moscow in 1958 (ten beads on most of its wires, two blue ones in the
     middle).
   - Royal Museums Greenwich, Napier's bones: John Napier (1550-1617)
     created logarithms in 1614 and published his rods in 1617; on each
     face the multiplication table of a digit; one wooden set, probably for
     use at sea, has a tide table and a perpetual calendar on its box.
     Science Museum Group, Napier's bones: each rod marked with a counting
     number at the top and its multiples down its length; multiplication is
     reduced to addition, and they can also divide and find square roots.
   - Smithsonian, "Slide Rules": analog computing devices marked with
     scales, aligned by moving the slide to multiply or divide, and also for
     roots; from the late 19th century until about 1970 the principal
     calculating instruments for engineers, scientists and students; made
     by the million in the United States, Europe and Japan; in cases on the
     hips of technical students in the 1950s and 1960s.
   - Smithsonian, Handheld Electronic Calculator Prototype, Texas
     Instruments Cal Tech: built by a team led by Jack Kilby, presented on
     March 29, 1967; seventeen keys and a zero bar; a thermal printer with a
     thin strip of paper; it plugs into the wall; about 16 cm long; Kilby
     wanted something roughly the size of a book; it led to the Pocketronic,
     introduced by Canon in Japan in 1970 and in the United States in 1971.
   Sparkles: 1 for each day's three, 1 more when all three were right, and
   1 for each of eight questions answered (one a day, after the three).
   Saved: Save.data.calctools = { days, right (days with all three right),
   best, day, got (that day's answers: card id -> kind id), gotDay, q,
   qDay, qId, hinted }. */
(function (GG) {
  'use strict';
  var label = GG.dr.pillFn('rgba(36,28,22,0.84)');
  var rect = GG.dr.rect, nib = GG.dr.nib, sline = GG.dr.sline;
  var clamp = GG.dr.clamp, ease = GG.dr.ease, circ = GG.dr.circ;
  var WAIT = 8325;
  var CW = 600, CH = 400;
  var PER_DAY = 3;
  var KINDS = [
    { id: 'abc', name: 'Abacus', short: 'Abacus', secret: 'Beads that slide' },
    { id: 'nap', name: 'Napier\u2019s rods', short: 'Napier', secret: 'Numbered sticks' },
    { id: 'sld', name: 'Slide rule', short: 'Slide rule', secret: 'Scales side by side' },
    { id: 'cal', name: 'Calculator', short: 'Calculator', secret: 'Press its keys' }
  ];
  var CARDS = [
    { id: 'stones', k: 'abc', name: 'Little stones', ask: 'Long ago, people worked out sums by moving small stones, called calculi, along lines drawn in sand or stone.',
      says: 'Abacus! Later ones had beads that slide along wires.' },
    { id: 'soroban', k: 'abc', name: 'One bead above', ask: 'A Japanese one, called a soroban, has one bead above the bar and four below in each column.',
      says: 'Abacus! A Chinese one, called a suan pan, has two above and five below.' },
    { id: 'counter', k: 'abc', name: 'The shop counter', ask: 'In Europe long ago, merchants did their sums by moving counters along lines drawn on a table.',
      says: 'Abacus! That is how the counter in a shop got its name.' },
    { id: 'book', k: 'nap', name: 'Book of 1617', ask: 'John Napier wrote about these in a book in 1617, three years after he worked out logarithms.',
      says: 'Napier\u2019s rods! He lived from 1550 to 1617.' },
    { id: 'top', k: 'nap', name: 'Number at the top', ask: 'Each stick has a counting number at the top, and its times table down its length.',
      says: 'Napier\u2019s rods! Lay them side by side, and multiplying becomes adding.' },
    { id: 'tide', k: 'nap', name: 'A tide table', ask: 'One wooden set has a table of the tides on its box, so it was probably used at sea.',
      says: 'Napier\u2019s rods! Its box also has a calendar that works for any year.' },
    { id: 'line', k: 'sld', name: 'Line up the scales', ask: 'Slide its middle part along, and line up its scales, to multiply or divide two numbers.',
      says: 'Slide rule! It can work out square roots too.' },
    { id: 'until', k: 'sld', name: 'Until about 1970', ask: 'From the late 1800s until about 1970, engineers and scientists used this more than anything else to work out sums.',
      says: 'Slide rule! Then electronic calculators took its place.' },
    { id: 'belt', k: 'sld', name: 'Hooked on a belt', ask: 'In the 1950s and 1960s, many students carried one in a case hooked onto their belt.',
      says: 'Slide rule! Millions were made in the United States, Europe and Japan.' },
    { id: 'printed', k: 'cal', name: 'Printed answers', ask: 'An early electronic one, made in 1967, printed its answers on a thin strip of paper.',
      says: 'Calculator! A team at Texas Instruments, led by Jack Kilby, built it.' },
    { id: 'keys', k: 'cal', name: 'Seventeen keys', ask: 'That 1967 one had seventeen keys and a long zero bar, and it plugged into the wall.',
      says: 'Calculator! Jack Kilby wanted one about the size of a book.' },
    { id: 'pocket', k: 'cal', name: 'The Pocketronic', ask: 'One called the Pocketronic went on sale in Japan in 1970, and in the United States in 1971.',
      says: 'Calculator! It grew out of the one built at Texas Instruments in 1967.' }
  ];
  var RUN = 3.6, HOLD = 2.4;
  var QS = [
    { id: 'calculi', q: 'What were the small stones that people once moved to work out sums called?',
      opts: ['Calculi', 'Dominoes', 'Marbles'], right: 0,
      why: 'They were called calculi, and they were moved along lines drawn in sand or stone.' },
    { id: 'soroban', q: 'How many beads does a soroban have above the bar in each column?',
      opts: ['One', 'Three', 'Ten'], right: 0,
      why: 'It has one bead above the bar and four below.' },
    { id: 'counter', q: 'Which part of a shop got its name from counting on a table?',
      opts: ['The counter', 'The shelf', 'The doorway'], right: 0,
      why: 'Merchants moved counters along lines on a table, so the counter in a shop got its name.' },
    { id: 'logs', q: 'What did John Napier work out in 1614, three years before his rods?',
      opts: ['Logarithms', 'Fractions', 'Zero'], right: 0,
      why: 'He worked out logarithms in 1614, and wrote about his rods in 1617.' },
    { id: 'adding', q: 'With Napier\u2019s rods, multiplying turns into which easier sum?',
      opts: ['Adding', 'Dividing', 'Guessing'], right: 0,
      why: 'You read the numbers off the rods and add them up.' },
    { id: 'belt', q: 'Where did many students carry their slide rules in the 1950s and 1960s?',
      opts: ['In cases on their belts', 'Under their hats', 'In their shoes'], right: 0,
      why: 'They carried them in cases hooked onto their belts.' },
    { id: 'paper', q: 'How did the 1967 calculator from Texas Instruments show its answers?',
      opts: ['On a strip of paper', 'By ringing a bell', 'With flags'], right: 0,
      why: 'It printed its answers on a thin strip of paper.' },
    { id: 'blind', q: 'Who were some special abacuses made for, in Japan and in the United States?',
      opts: ['Blind people', 'Sailors at sea', 'Kings'], right: 0,
      why: 'Special abacuses were made for blind people to use.' }
  ];
  GG.CALCTOOLS_FACTS = [
    'An abacus is a tool for working out sums by sliding beads, pebbles or flat discs along rods, wires or lines. It may have begun in the Middle East more than 2,000 years ago.',
    'Long ago, people worked out sums by moving small stones, called calculi, along lines drawn in sand or stone.',
    'A Japanese abacus, the soroban, has one bead above the bar and four below in each column. A Chinese abacus, the suan pan, has two above and five below.',
    'One Russian abacus, made in Moscow in 1958, has ten beads on most of its wires, with two blue ones in the middle.',
    'Special abacuses were made for blind people, in Japan and in the United States.',
    'John Napier wrote about his rods in 1617. Each rod has a counting number at the top and its times table down its length, so multiplying becomes adding.',
    'A slide rule has scales that slide past each other, to multiply and divide. From the late 1800s until about 1970, it was the main tool engineers, scientists and students used to work out sums.',
    'In 1967, a team at Texas Instruments led by Jack Kilby built an early electronic calculator. It printed its answers on a thin strip of paper.',
    'For most people, the electronic calculator has now taken the place of the abacus.'
  ];

  /* ---------- drawing helpers ---------- */
  var TAU = Math.PI * 2, GOLD = '#ffd84a', INK = '#241c16', PAPER = '#f4efe2', WOOD = '#9a6a3a', DARK = '#5a3a20';
  function rnd(i, k) { var v = Math.sin(i * 12.9898 + k * 78.233) * 43758.5453; return v - Math.floor(v); }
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
  function txt(c, s, x, y, col, size) {
    c.font = '800 ' + (size || 15) + 'px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
    c.fillStyle = col; c.fillText(s, x, y);
  }
  /* an abacus: x, y its top left, w and h, n columns; up and down beads in
     each column, sl (0-1) how far the counted beads have slid */
  function abacus(c, x, y, w, h, n, up, down, sl, bead) {
    c.fillStyle = DARK; c.fillRect(x, y, w, h);
    c.fillStyle = '#e8d8b8'; c.fillRect(x + 5, y + 5, w - 10, h - 10);
    var bar = y + 5 + (h - 10) * 0.34;
    c.fillStyle = DARK; c.fillRect(x + 5, bar - 2, w - 10, 4);
    var dx = (w - 10) / n, br = Math.min(dx * 0.42, 7), i, j;
    for (i = 0; i < n; i++) {
      var cx = x + 5 + dx * (i + 0.5);
      nib(c, '#7a5a3a', 1.5); sline(c, cx, y + 5, cx, y + h - 5);
      var lit = i === n - 2;
      for (j = 0; j < up; j++) {
        var yu = y + 5 + br * 1.1 + j * br * 1.9 + (lit ? sl * ((bar - 2 - br * 1.1) - (y + 5 + br * 1.1 + (up - 1) * br * 1.9)) : 0);
        c.fillStyle = bead; c.beginPath(); c.ellipse(cx, yu, br, br * 0.75, 0, 0, TAU); c.fill();
      }
      for (j = 0; j < down; j++) {
        var yd = y + h - 5 - br * 1.1 - (down - 1 - j) * br * 1.9 - (lit && j === 0 ? sl * ((y + h - 5 - br * 1.1 - (down - 1) * br * 1.9) - (bar + 2 + br * 1.1)) : 0);
        c.fillStyle = bead; c.beginPath(); c.ellipse(cx, yd, br, br * 0.75, 0, 0, TAU); c.fill();
      }
    }
  }
  /* a Napier's rod: top left x, y, width w, its number d, shown rows */
  function rod(c, x, y, w, d, rows, col) {
    var h = 18 * rows + 22;
    c.fillStyle = col || '#efe0bc'; c.fillRect(x, y, w, h);
    nib(c, '#8a6a3a', 1.2); c.strokeRect(x, y, w, h);
    txt(c, String(d), x + w / 2, y + 11, INK, 15);
    for (var r = 1; r <= rows; r++) {
      var yy = y + 22 + (r - 1) * 18;
      sline(c, x, yy, x + w, yy);
      sline(c, x + w, yy, x, yy + 18);
    }
  }
  /* a slide rule, x, y its top left, w its length, off how far the slide has moved */
  function sliderule(c, x, y, w, off) {
    c.fillStyle = '#f4f0e4'; c.fillRect(x, y, w, 12); c.fillRect(x, y + 28, w, 12);
    c.fillStyle = '#e6dcc4'; c.fillRect(x + off, y + 13, w, 14);
    nib(c, '#5a5040', 1);
    var i, lx;
    for (i = 1; i <= 10; i++) {
      lx = x + 4 + (w - 8) * Math.log(i) / Math.log(10);
      sline(c, lx, y + 12, lx, y + (i === 1 || i === 10 ? 4 : 7));
      sline(c, lx, y + 28, lx, y + (i === 1 || i === 10 ? 36 : 33));
      var sx = lx + off;
      if (sx < x + w) sline(c, sx, y + 13, sx, y + 19);
    }
    nib(c, 'rgba(90,80,64,0.5)', 1); c.strokeRect(x, y, w, 40);
  }
  /* an early calculator: box at x, y, w by h, paper strip n px long */
  /* seventeen keys and a zero bar, as on the 1967 one; sw, the paper's width */
  function calc(c, x, y, w, h, n, lit, sw) {
    sw = sw || 18;
    c.fillStyle = '#fbf8f0'; c.fillRect(x + 8, y - n, sw, n + 4);
    nib(c, '#b8b0a0', 1); for (var p = 8; p < n; p += 8) sline(c, x + 11, y - p, x + 5 + sw, y - p);
    c.fillStyle = '#26262c'; c.fillRect(x, y, w, h);
    var kw = (w - 16) / 4, kh = (h - 24) / 5, i, j, k = 0;
    for (j = 0; j < 4; j++) for (i = 0; i < 4; i++) {
      c.fillStyle = lit === k ? GOLD : '#d8d4cc'; c.fillRect(x + 8 + i * kw + 2, y + 12 + j * kh + 2, kw - 4, kh - 4); k++;
    }
    c.fillStyle = lit === 16 ? GOLD : '#d8d4cc'; c.fillRect(x + 8 + 3 * kw + 2, y + 12 + 4 * kh + 2, kw - 4, kh - 4);
    c.fillStyle = '#d8d4cc'; c.fillRect(x + 10, y + 12 + 4 * kh + 2, 3 * kw - 4, kh - 4);
  }

  /* ---------- the pictures on the left, painted once ---------- */
  function paintThing(c, id) {
    c.lineCap = 'round'; c.lineJoin = 'round';
    c.save(); c.beginPath(); c.rect(18, 54, 184, 248); c.clip();
    var i;
    if (id === 'stones') {
      backdrop(c, 18, 54, 184, 248, '#ecd6a4', '#d8bc84');
      nib(c, '#a8864e', 2.5); for (i = 0; i < 4; i++) sline(c, 34, 100 + i * 36, 186, 100 + i * 36);
      var counts = [3, 1, 4, 2];
      for (i = 0; i < 4; i++) for (var s = 0; s < counts[i]; s++) {
        c.fillStyle = ['#8a8a90', '#b0a090', '#7a7068'][s % 3]; c.beginPath(); c.ellipse(60 + s * 22 + rnd(i, s) * 4, 100 + i * 36, 8, 6, 0.3, 0, TAU); c.fill();
      }
      tag(c, 'small stones on lines', 110, 268);
    } else if (id === 'soroban') {
      backdrop(c, 18, 54, 184, 248, '#d8e4ec', '#bccbd8');
      abacus(c, 30, 92, 160, 120, 6, 1, 4, 0, '#8a4a2a');
      tag(c, 'one above, four below', 110, 254);
    } else if (id === 'counter') {
      backdrop(c, 18, 54, 184, 248, '#6a4a30', '#4a3020');
      c.fillStyle = '#c89a5a'; c.beginPath(); c.moveTo(40, 110); c.lineTo(180, 110); c.lineTo(200, 230); c.lineTo(20, 230); c.closePath(); c.fill();
      nib(c, '#7a5a30', 2); for (i = 0; i < 4; i++) { var ly = 126 + i * 28, t0 = (ly - 110) / 120; sline(c, 40 - 20 * t0, ly, 180 + 20 * t0, ly); }
      c.fillStyle = '#e8c860'; for (i = 0; i < 7; i++) { c.beginPath(); c.ellipse(70 + (i % 4) * 26 + (i > 3 ? 10 : 0), i > 3 ? 154 : 126, 7, 4, 0, 0, TAU); c.fill(); }
      tag(c, 'counting on a table', 110, 268);
    } else if (id === 'book') {
      backdrop(c, 18, 54, 184, 248, '#3a2c24', '#2a1e18');
      c.fillStyle = '#e8dcc0'; c.fillRect(32, 96, 76, 120); c.fillRect(112, 96, 76, 120);
      c.fillStyle = '#5a3a20'; c.fillRect(107, 92, 6, 128);
      nib(c, '#9a8a6a', 1.5); for (i = 0; i < 7; i++) sline(c, 40, 112 + i * 12, 100, 112 + i * 12);
      rod(c, 124, 104, 22, 4, 4); rod(c, 152, 104, 22, 7, 4);
      tag(c, 'written in 1617', 110, 258);
    } else if (id === 'top') {
      backdrop(c, 18, 54, 184, 248, '#e8e2d4', '#d4cab4');
      rod(c, 44, 72, 34, 3, 9); rod(c, 92, 72, 34, 7, 9); rod(c, 140, 72, 34, 5, 9);
      c.fillStyle = 'rgba(255,216,74,0.35)'; c.fillRect(44, 72, 130, 22);
      tag(c, 'a number at the top', 110, 280);
    } else if (id === 'tide') {
      backdrop(c, 18, 54, 184, 248, '#a8c8e0', '#6a98c0');
      c.fillStyle = '#2a5a8a'; c.fillRect(18, 220, 184, 82);
      nib(c, '#cfe4f4', 2); c.beginPath(); for (i = 0; i <= 184; i += 4) c.lineTo(18 + i, 222 + Math.sin(i / 14) * 4); c.stroke();
      c.fillStyle = WOOD; c.fillRect(46, 110, 128, 90);
      c.fillStyle = '#b8844a'; c.fillRect(52, 116, 116, 78);
      c.fillStyle = '#6a4a24'; c.fillRect(46, 104, 128, 6);
      c.fillStyle = '#e0b040'; c.fillRect(104, 104, 12, 10);
      nib(c, '#2a4a7a', 3); c.beginPath(); for (i = 0; i <= 100; i += 2) c.lineTo(60 + i, 156 + Math.sin(i / 100 * TAU * 2) * 18); c.stroke();
      tag(c, 'tides on the box', 110, 84);
    } else if (id === 'line') {
      backdrop(c, 18, 54, 184, 248, '#dfe6ea', '#c4ced6');
      sliderule(c, 28, 140, 170, 34);
      nib(c, '#c0392b', 2); sline(c, 98, 128, 98, 192);
      tag(c, 'line up the marks', 110, 246);
    } else if (id === 'until') {
      backdrop(c, 18, 54, 184, 248, '#26303e', '#1a222c');
      /* a drawing board with plans, and the tool lying across it */
      c.fillStyle = '#e8eef4'; c.fillRect(34, 88, 152, 120);
      nib(c, '#6a8ab0', 1.5); c.strokeRect(54, 104, 60, 40); sline(c, 54, 104, 114, 144); c.beginPath(); c.arc(150, 130, 20, 0, TAU); c.stroke();
      sliderule(c, 30, 170, 160, 12);
      tag(c, 'the engineer\u2019s tool', 110, 250);
    } else if (id === 'belt') {
      backdrop(c, 18, 54, 184, 248, '#c8d8b8', '#aac094');
      c.fillStyle = '#4a5a7a'; c.fillRect(18, 54, 184, 248);
      c.fillStyle = '#5a3a20'; c.fillRect(18, 110, 184, 20);
      c.fillStyle = '#c8a040'; c.fillRect(96, 108, 26, 24); c.fillStyle = '#5a3a20'; c.fillRect(102, 114, 14, 12);
      /* the long leather case, hooked over the belt, with the rule's end showing */
      c.fillStyle = '#f4f0e4'; c.fillRect(144, 78, 18, 30);
      nib(c, '#5a5040', 1); for (i = 0; i < 5; i++) sline(c, 144, 82 + i * 5, 150, 82 + i * 5);
      c.fillStyle = '#8a5a30'; GG.roundRect(c, 140, 100, 26, 160, 8); c.fill();
      c.fillStyle = '#6a4220'; c.fillRect(140, 100, 26, 10); c.fillRect(146, 96, 14, 40);
      nib(c, '#c89a60', 1.5); c.setLineDash([3, 3]); GG.roundRect(c, 143, 112, 20, 144, 6); c.stroke(); c.setLineDash([]);
      tag(c, 'carried on a belt', 90, 270);
    } else if (id === 'printed') {
      backdrop(c, 18, 54, 184, 248, '#e4e0d8', '#c8c2b6');
      calc(c, 60, 156, 100, 100, 92, -1, 44);
      c.fillStyle = '#fbf8f0'; c.fillRect(68, 74, 44, 70);
      txt(c, '12', 96, 88, '#4a4a52', 15); txt(c, '+30', 92, 106, '#4a4a52', 15); txt(c, '42', 96, 128, '#4a4a52', 15);
      nib(c, '#4a4a52', 1.5); sline(c, 76, 117, 108, 117);
      tag(c, 'answers on paper', 110, 276);
    } else if (id === 'keys') {
      backdrop(c, 18, 54, 184, 248, '#e4e0d8', '#c8c2b6');
      calc(c, 40, 84, 140, 160, 0, -1);
      tag(c, 'seventeen keys', 110, 270);
    } else if (id === 'pocket') {
      backdrop(c, 18, 54, 184, 248, '#f0e6d2', '#ddcfb2');
      c.fillStyle = '#c8a060'; c.fillRect(58, 74, 104, 186); c.fillStyle = '#a07a40'; c.fillRect(64, 80, 92, 174);
      calc(c, 72, 140, 76, 96, 40, -1);
      tag(c, 'on sale in 1970', 110, 282);
    }
    c.restore();
  }

  /* ---------- the board on the right: four windows, one for each ---------- */
  var BG = '#241c16';
  var IX = { abc: 238, nap: 284, sld: 330, cal: 376 }, IY = 86;
  var WX = { abc: 222, nap: 310, sld: 222, cal: 310 }, WY = { abc: 140, nap: 140, sld: 206, cal: 206 }, WW = 84, WH = 62;
  function windowArt(c, k, x, y, t, lit) {
    c.save(); c.beginPath(); c.rect(x, y, WW, WH); c.clip();
    var m = lit ? 0.5 + 0.5 * Math.sin(t * 2) : 0;
    if (k === 'abc') {
      backdrop(c, x, y, WW, WH, '#d8e4ec', '#bccbd8');
      abacus(c, x + 6, y + 5, WW - 12, WH - 10, 5, 1, 4, m, '#8a4a2a');
    } else if (k === 'nap') {
      backdrop(c, x, y, WW, WH, '#e8e2d4', '#d4cab4');
      var sh = lit ? (1 - m) * 26 : 0;
      c.save(); c.translate(0, -18); rod(c, x + 14, y + 22, 18, 3, 2); rod(c, x + 34, y + 22 + sh, 18, 7, 2); rod(c, x + 54, y + 22, 18, 5, 2); c.restore();
    } else if (k === 'sld') {
      backdrop(c, x, y, WW, WH, '#dfe6ea', '#c4ced6');
      sliderule(c, x + 4, y + 11, WW - 8, lit ? m * 24 : 10);
    } else {
      backdrop(c, x, y, WW, WH, '#e4e0d8', '#c8c2b6');
      c.save(); c.translate(x + 22, y + 18); c.scale(0.4, 0.4);
      calc(c, 0, 0, 100, 100, lit ? 10 + m * 30 : 16, lit ? Math.floor(t * 3) % 17 : -1, 30);
      c.restore();
    }
    c.restore();
  }
  function board(c, C, e, t) {
    GG.dr.signs(c, SET, 'screen-calctools', BG, 0.6, function (e2) {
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
  var SAY = { abc: 'beads slide on wires', nap: 'times tables in a row', sld: 'scales that slide', cal: 'press the keys' };

  /* the key at the side: beads, a rod, a slide rule, a calculator */
  function sign(c, k, x, y) {
    c.fillStyle = '#e8e2d4'; circ(c, x, y, 15);
    c.save(); c.beginPath(); c.arc(x, y, 14, 0, TAU); c.clip();
    if (k === 'abc') { nib(c, DARK, 1.5); sline(c, x - 12, y - 5, x + 12, y - 5); sline(c, x - 12, y + 5, x + 12, y + 5); c.fillStyle = '#8a4a2a'; for (var i = 0; i < 3; i++) { circ(c, x - 6 + i * 6, y - 5, 2.6); circ(c, x - 3 + i * 6, y + 5, 2.6); } }
    else if (k === 'nap') { c.fillStyle = '#efe0bc'; c.fillRect(x - 5, y - 13, 10, 26); nib(c, '#8a6a3a', 1); c.strokeRect(x - 5, y - 13, 10, 26); sline(c, x + 5, y - 3, x - 5, y + 5); txt(c, '7', x, y - 7, INK, 9); }
    else if (k === 'sld') { c.fillStyle = '#f4f0e4'; c.fillRect(x - 13, y - 6, 26, 12); c.fillStyle = '#d8ccb0'; c.fillRect(x - 9, y - 2, 22, 4); nib(c, '#5a5040', 0.8); for (var j = 0; j < 6; j++) sline(c, x - 11 + j * 4, y - 6, x - 11 + j * 4, y - 3); }
    else { c.fillStyle = '#26262c'; c.fillRect(x - 8, y - 11, 16, 22); c.fillStyle = '#d8d4cc'; for (var a = 0; a < 3; a++) for (var b = 0; b < 3; b++) c.fillRect(x - 6 + a * 4.5, y - 5 + b * 4.5, 3, 3); }
    c.restore();
  }
  function icon(c, id, x, y) {
    rect(c, BG, x - 16, y - 16, 32, 32);
    sign(c, id, x, y);
  }
  var effect = GG.dr.keyFx('Which tool is it?', KINDS, icon, [430, 156, 456, 528, 110, [140, 48, 44, 15, 'name', 1]]);

  /* ------------------------------------------------------------------ */
  var SET = GG.CalcTools = GG.dr.kit('calctools', CARDS, KINDS, QS, RUN, HOLD, PER_DAY), order = SET.order, cardOf = SET.cardOf, kindOf = SET.kindOf;
  GG.pickTable(SET, {
    key: 'calctools', pre: 'xk', per: PER_DAY, order: order, qs: QS, facts: GG.CALCTOOLS_FACTS, next: 'nextCard',
    intro: 'Here are four tools people have used to work out sums, from long ago to now.',
    q: 'Which tool is it?',
    run: 'Off to find out\u2026', more: 'And a question about counting tools:',
    at: 'the counting tools board'
  });
  GG.tableBase(SET, { label: ['TOOLS', 'counting tools board'], prompt: ['Tap to look at the counting tools', 'Tap to look at today\u2019s counting tool cards'], spot: [276, -300, -1180, 14, true, 2], key: 'calctools', pre: 'xk', hint: 'Near here there is a counting tools board. Is each card about an abacus, Napier\u2019s rods, a slide rule or a calculator?', wait: WAIT, qs: QS, cw: CW, ch: CH,
    /* a little board on a stand, with an abacus on it. Painted once */
    sprite: [50, 54, function (c) {
      GG.dr.stand(c);
      abacus(c, -18, -46, 36, 30, 4, 1, 3, 0, '#8a4a2a');
    }], draw: ['xk-stage', GG.dr.scene(SET, 'screen-calctools', BG, '#f6f4ea', '#faf8f0', '#f6f4ea', paintThing, board, label, SAY), effect, cardOf, order, kindOf, RUN, HOLD, 508, true] });
})(window.GG = window.GG || {});
